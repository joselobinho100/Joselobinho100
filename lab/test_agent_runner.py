import sys
import unittest

from activity_store import connect, history
from agent_runner import run


class RunnerTests(unittest.TestCase):
    def test_records_success_and_failure(self):
        db = connect(":memory:")
        self.addCleanup(db.close)
        for code in (0, 7):
            self.assertEqual(code, run(db, "guide", "MCP", "Coordination",
                                       [sys.executable, "-c", f"raise SystemExit({code})"]))
        rows = history(db, "guide")
        self.assertEqual(["working", "done", "working", "error"], [row["state"] for row in rows])
        self.assertEqual({"Coordination"}, {row["parent"] for row in rows})
