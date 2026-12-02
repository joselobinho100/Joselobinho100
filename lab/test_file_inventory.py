import tempfile
import unittest
from pathlib import Path

from file_inventory import inventory


class InventoryTests(unittest.TestCase):
    def test_inventory_and_filter(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "Guide.TXT").write_bytes(b"abc")
            (root / "image.png").touch()
            (root / "sub").mkdir()
            (root / "sub" / "hidden.txt").touch()
            self.assertEqual(["Guide.TXT", "image.png"], [r["name"] for r in inventory(root)])
            self.assertEqual([dict(name="Guide.TXT", bytes=3, category="txt")], inventory(root, "GUIDE"))

