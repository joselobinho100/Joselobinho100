import unittest

from activity_store import connect, history, record


class ActivityTests(unittest.TestCase):
    def setUp(self):
        self.db = connect(":memory:")
        self.addCleanup(self.db.close)
        self.event = dict(mission="guide", agent="assistant", state="working", message="Ouverture")

    def test_orders_events_and_filters_missions(self):
        record(self.db, self.event)
        record(self.db, dict(self.event, mission="autre"))
        record(self.db, dict(self.event, agent="relecture", parent="assistant", state="done"))
        rows = history(self.db, "guide")
        self.assertEqual(["assistant", "relecture"], [row["agent"] for row in rows])
        self.assertEqual("assistant", rows[1]["parent"])
        self.assertEqual([rows[1]], history(self.db, "guide", limit=1))

    def test_rejects_self_parent_and_unknown_status(self):
        for event in (dict(self.event, parent="assistant"), dict(self.event, state="surprise")):
            with self.assertRaises(ValueError):
                record(self.db, event)
        self.assertEqual([], history(self.db, "guide"))


if __name__ == "__main__":
    unittest.main()

