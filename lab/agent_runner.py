"""Exécute un agent CLI explicitement choisi et journalise son cycle de vie."""
import argparse
import subprocess
from contextlib import closing

from activity_store import connect, record


def run(connection, mission, agent, parent, command):
    def emit(state, message):
        record(connection, {"mission": mission, "agent": agent, "parent": parent,
                            "state": state, "message": message})

    emit("working", "Le processus agent a été lancé.")
    try:
        result = subprocess.run(command, shell=False, check=False)
    except KeyboardInterrupt:
        emit("idle", "Le processus agent a été interrompu.")
        return 130
    except OSError:
        emit("error", "Le processus agent n’a pas pu démarrer.")
        raise
    if result.returncode:
        emit("error", "Le processus agent s’est terminé avec une erreur.")
    else:
        emit("done", "Le processus agent s’est terminé.")
    return result.returncode


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--db", default="jnm-activity.sqlite")
    parser.add_argument("--mission", required=True)
    parser.add_argument("--agent", required=True)
    parser.add_argument("--parent")
    parser.add_argument("command", nargs=argparse.REMAINDER)
    args = parser.parse_args()
    command = args.command[1:] if args.command[:1] == ["--"] else args.command
    if not command:
        parser.error("Une commande est nécessaire après --.")
    try:
        with closing(connect(args.db)) as connection:
            return run(connection, args.mission, args.agent, args.parent, command)
    except (OSError, ValueError) as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    raise SystemExit(main())
