import tempfile
import unittest
from pathlib import Path

from system_report import report


class SystemReportTests(unittest.TestCase):
    def test_reads_volume_capacity(self):
        with tempfile.TemporaryDirectory() as directory:
            result = report(directory)
        self.assertEqual(str(Path(directory).resolve()), result["path"])
        self.assertGreater(result["total_bytes"], 0)
        self.assertGreaterEqual(result["free_bytes"], 0)

    def test_missing_path(self):
        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaises(FileNotFoundError):
                report(Path(directory) / "missing")

