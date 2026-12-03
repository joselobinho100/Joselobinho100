import json
import tempfile
import threading
import unittest
from contextlib import closing, contextmanager
from functools import partial
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import urlopen

from activity_store import connect, record
from local_office import OfficeHandler, ThreadingHTTPServer


@contextmanager
def serve(database, port=0):
    handler = partial(OfficeHandler, database=database, missions=["alpha", "beta"])
    with ThreadingHTTPServer(("127.0.0.1", port), handler) as server:
        thread = threading.Thread(target=server.serve_forever, kwargs={"poll_interval": 0.02})
        thread.start()
        try:
            yield server.server_port
        finally:
            server.shutdown()
            thread.join()


def read(port, query):
    with urlopen(f"http://127.0.0.1:{port}/bureau/live.json?{query}", timeout=2) as response:
        return json.load(response)


class LiveOfficeTest(unittest.TestCase):
    def test_two_missions_resume_after_server_restart(self):
        with tempfile.TemporaryDirectory() as folder:
            database = Path(folder) / "office.sqlite"
            with closing(connect(database)) as connection:
                def emit(mission, message):
                    record(connection, {"mission": mission, "agent": "Agent",
                                        "state": "working", "message": message})

                emit("alpha", "Alpha avant")
                emit("beta", "Beta avant")
                with serve(database) as port:
                    alpha = read(port, "mission=alpha")[0]["sequence"]
                    beta = read(port, "mission=beta")[0]["sequence"]
                    self.assertEqual(read(port, f"mission=alpha&after={alpha}"), [])

                with self.assertRaises((URLError, OSError)):
                    read(port, f"mission=alpha&after={alpha}")
                emit("beta", "Beta pendant")
                emit("alpha", "Alpha pendant")
                emit("gamma", "Mission non exposée")

                with serve(database, port):
                    for mission, cursor, message in (
                        ("alpha", alpha, "Alpha pendant"), ("beta", beta, "Beta pendant"),
                    ):
                        events = read(port, f"mission={mission}&after={cursor}")
                        self.assertEqual([event["message"] for event in events], [message])
                        self.assertEqual(read(port, f"mission={mission}&after={events[0]['sequence']}"), [])
                    with self.assertRaises(HTTPError) as forbidden:
                        read(port, "mission=gamma")
                    self.assertEqual(forbidden.exception.code, 404)
                    with self.assertRaises(HTTPError) as malformed:
                        read(port, "mission=alpha&after=-1")
                    self.assertEqual(malformed.exception.code, 400)
