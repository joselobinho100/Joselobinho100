"""Ouvre le bureau et son historique sur l'interface locale."""
import argparse
import json
from contextlib import closing
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlencode, urlsplit

from activity_store import connect, history, history_since


class OfficeHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, database, missions, **kwargs):
        self.database = database
        self.missions = missions
        super().__init__(*args, **kwargs)

    def do_GET(self):
        if self.headers.get("Host") not in {
            f"127.0.0.1:{self.server.server_port}",
            f"localhost:{self.server.server_port}",
        }:
            self.send_error(403)
            return
        request = urlsplit(self.path)
        if request.path == "/bureau/live.json":
            query = parse_qs(request.query)
            mission = query.get("mission", [self.missions[0]])[0]
            if mission not in self.missions:
                self.send_error(404)
                return
            after = query.get("after", [None])[0]
            if after is not None and (not after.isascii() or not after.isdecimal() or
                                      len(after) > 16 or int(after) > 2**53 - 1):
                self.send_error(400)
                return
            with closing(connect(self.database)) as connection:
                records = (history(connection, mission) if after is None else
                           history_since(connection, mission, int(after)))
            payload = json.dumps(records).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return
        path = request.path
        if path not in {"/bureau/", "/bureau/bureau.css", "/bureau/bureau.js",
                        "/bureau/example.json", "/assets/jnm/icon.jpg", "/assets/jnm/portal.css"}:
            self.send_error(404)
            return
        super().do_GET()

    def list_directory(self, path):
        self.send_error(404)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mission", nargs="+", help="Missions autorisées en lecture")
    parser.add_argument("--db", default="jnm-activity.sqlite")
    parser.add_argument("--port", type=int, default=8765)
    args = parser.parse_args()
    root = Path(__file__).resolve().parent.parent
    handler = partial(OfficeHandler, directory=str(root), database=args.db, missions=args.mission)
    with ThreadingHTTPServer(("127.0.0.1", args.port), handler) as server:
        for mission in dict.fromkeys(args.mission):
            query = urlencode({"direct": 1, "mission": mission})
            print(f"{mission}: http://127.0.0.1:{server.server_port}/bureau/?{query}", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()

