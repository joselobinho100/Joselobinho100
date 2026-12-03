import json
import unittest

from codex_watch import translate


class CodexWatchTests(unittest.TestCase):
    def test_records_only_lifecycle(self):
        line = json.dumps({"type": "event_msg", "payload": {
            "type": "task_started", "sensitive_value": "example",
        }})
        event = translate(line, "session-j")
        self.assertEqual("working", event["state"])
        self.assertEqual("session-j", event["mission"])
        self.assertNotIn("example", str(event))

    def test_skips_other_lines(self):
        for line in (b"{", b'{"type":"response_item"}', b'{"type":"event_msg","payload":{"type":[]}}'):
            self.assertIsNone(translate(line, "session-j"))
