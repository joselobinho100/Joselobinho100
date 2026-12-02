import tempfile
import unittest
from pathlib import Path

from agent_plan import plan


class AgentPlanTests(unittest.TestCase):
    def test_plans_without_modifying_files(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "notes.TXT").touch()
            self.assertEqual(
                [{"source": "notes.TXT", "destination": "classement/txt/notes.TXT"}],
                plan(root),
            )
            self.assertFalse((root / "classement").exists())
            (root / "classement").mkdir()
            with self.assertRaises(ValueError):
                plan(root)

