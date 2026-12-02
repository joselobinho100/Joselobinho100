"""Ouvre le bureau et son historique sur l'interface locale."""
import argparse
import json
from contextlib import closing
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from activity_store import connect, history


class OfficeHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, database, mission, **kwargs):
        self.database = database
        self.mission = mission
        super().__init__(*args, **kwargs)

    def do_GET(self):
        if self.headers.get("Host") not in {
            f"127.0.0.1:{self.server.server_port}",
            f"localhost:{self.server.server_port}",
        }:
            self.send_error(403)
            return
        if self.path == "/bureau/live.json":
            with closing(connect(self.database)) as connection:
                payload = json.dumps(history(connection, self.mission)).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return
        path = self.path.partition("?")[0]
        if path not in {"/bureau/", "/bureau/bureau.css", "/bureau/bureau.js",
                        "/bureau/example.json", "/assets/jnm/icon.jpg", "/assets/jnm/portal.css"}:
            self.send_error(404)
            return
        super().do_GET()

    def list_directory(self, path):
        self.send_error(404)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mission")
    parser.add_argument("--db", default="jnm-activity.sqlite")
    parser.add_argument("--port", type=int, default=8765)
    args = parser.parse_args()
    root = Path(__file__).resolve().parent.parent
    handler = partial(OfficeHandler, directory=str(root), database=args.db, mission=args.mission)
    with ThreadingHTTPServer(("127.0.0.1", args.port), handler) as server:
        print(f"http://127.0.0.1:{server.server_port}/bureau/?direct=1", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()

