"""Enregistre et exporte les événements d'une mission locale."""
import argparse
import json
from contextlib import closing

from activity_store import connect, history, record


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--db", default="jnm-activity.sqlite")
    actions = parser.add_subparsers(dest="action", required=True)
    append = actions.add_parser("append")
    append.add_argument("event", help="Objet JSON")
    export = actions.add_parser("export")
    export.add_argument("mission")
    args = parser.parse_args()
    with closing(connect(args.db)) as connection:
        if args.action == "export":
            print(json.dumps(history(connection, args.mission), ensure_ascii=True))
        else:
            try:
                event = json.loads(args.event)
                if not isinstance(event, dict):
                    raise ValueError("Objet JSON attendu")
                record(connection, event)
            except ValueError as exc:
                parser.error(str(exc))


if __name__ == "__main__":
    main()

