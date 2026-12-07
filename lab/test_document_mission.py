import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from document_mission import approve, choose_excerpts, digest, prepare


class DocumentMissionTest(unittest.TestCase):
    def test_prepare_then_approve_with_recovery(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            reports = root / "reports"
            reports.mkdir()
            sources = root / "sources"
            sources.mkdir()
            (sources / "notes.txt").write_text("Mardi : revue des ventes.", encoding="utf-8")
            states = []

            def emit(state, message):
                states.append(state)

            draft = prepare(sources, reports, None, "Identifier les dates", emit)
            self.assertIn(b"notes.txt, ligne 1", draft)
            with self.assertRaises(ValueError):
                approve(reports, "incorrect", emit)
            self.assertFalse((reports / "rapport.md").exists())
            result = approve(reports, digest(draft), emit)
            self.assertEqual(approve(reports, digest(draft), emit), result)
            self.assertEqual(result.read_bytes(), draft)
            self.assertEqual(states, ["working", "working", "waiting", "done", "done"])

    @patch("document_mission.ollama_request")
    def test_rejects_nonexistent_citation_and_remote_model(self, request):
        request.side_effect = [{}, {"response": '{"ids": [2]}'}]
        with self.assertRaisesRegex(ValueError, "sélection invalide"):
            choose_excerpts([("source.txt", 1, "Bonjour")], "model", "objectif")
        request.reset_mock(side_effect=True)
        request.return_value = {"remote_host": "example.org"}
        with self.assertRaisesRegex(ValueError, "distant"):
            choose_excerpts([("source.txt", 1, "Bonjour")], "model", "objectif")
        self.assertEqual(request.call_count, 1)
