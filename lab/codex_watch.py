"""Suit un journal Codex local et enregistre uniquement les transitions de tour."""
import argparse
import hashlib
import json
import time
from contextlib import closing
from pathlib import Path

from activity_store import connect, record

TRANSITIONS = {
    "task_started": ("working", "Codex a commencé un tour."),
    "task_complete": ("done", "Codex a terminé un tour."),
    "turn_aborted": ("idle", "Le tour a été interrompu."),
}


def translate(line, mission):
    try:
        envelope = json.loads(line)
    except (ValueError, UnicodeError):
        return None
    if not isinstance(envelope, dict) or envelope.get("type") != "event_msg":
        return None
    payload = envelope.get("payload")
    event_type = payload.get("type") if isinstance(payload, dict) else None
    if not isinstance(event_type, str) or event_type not in TRANSITIONS:
        return None
    state, message = TRANSITIONS[event_type]
    return dict(mission=mission, agent="Codex", state=state, message=message)


def follow(stream, connection, mission, replay):
    if not replay:
        stream.seek(0, 2)
    while True:
        offset = stream.tell()
        line = stream.readline()
        if not line.endswith(b"\n"):
            stream.seek(0, 2)
            if stream.tell() < offset:
                raise RuntimeError("Le journal a été tronqué. Relancer le suivi.")
            stream.seek(offset)
            time.sleep(0.5)
            continue
        if event := translate(line, mission):
            record(connection, event)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("journal", type=Path, help="Fichier JSONL de la session à suivre")
    parser.add_argument("--db", default="jnm-activity.sqlite")
    parser.add_argument("--replay", action="store_true", help="Relire aussi les événements existants")
    args = parser.parse_args()
    journal = args.journal.resolve()
    mission = "codex-" + hashlib.sha256(str(journal).encode()).hexdigest()[:12]
    try:
        with journal.open("rb") as stream, closing(connect(args.db)) as connection:
            print(f"Mission : {mission}", flush=True)
            print(f"Dans un autre terminal : python lab/local_office.py {mission}", flush=True)
            follow(stream, connection, mission, args.replay)
    except KeyboardInterrupt:
        pass
    except (OSError, RuntimeError) as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    main()
