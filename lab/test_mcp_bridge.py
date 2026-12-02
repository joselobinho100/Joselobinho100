import json
import subprocess
import sys
import unittest
from pathlib import Path


class BridgeTests(unittest.TestCase):
    def test_stdio_session(self):
        requests = [
            {"id": 1, "method": "initialize", "params": {"protocolVersion": "2025-11-25"}},
            {"method": "notifications/initialized"},
            {"id": 2, "method": "tools/list"},
            {"id": 3, "method": "tools/call", "params": {
                "name": "count_words", "arguments": {"text": "bonjour le monde"},
            }},
            {"id": 4, "method": "tools/call", "params": {
                "name": "count_words", "arguments": {"text": 42},
            }},
        ]
        lines = "\n".join(json.dumps(dict(packet, jsonrpc="2.0")) for packet in requests)
        run = subprocess.run(
            [sys.executable, str(Path(__file__).with_name("mcp_bridge.py"))],
            input=lines, text=True, capture_output=True, timeout=10, check=True,
        )
        initial, listing, invocation, invalid = map(json.loads, run.stdout.splitlines())
        self.assertEqual("2025-11-25", initial["result"]["protocolVersion"])
        self.assertEqual("count_words", listing["result"]["tools"][0]["name"])
        self.assertEqual(3, json.loads(invocation["result"]["content"][0]["text"])["words"])
        self.assertEqual(-32602, invalid["error"]["code"])

