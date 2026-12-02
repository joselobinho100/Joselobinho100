"""Génère un plan local de rangement à partir d'un inventaire."""
import argparse
import json
from pathlib import Path, PurePosixPath

from file_inventory import inventory


def plan(path):
    root = Path(path).resolve(strict=True)
    records = inventory(root)
    occupied = {item.name.casefold() for item in root.iterdir()}
    folder = "classement"
    if folder in occupied:
        raise ValueError("Le dossier classement existe déjà.")
    return [
        {"source": event["name"],
         "destination": str(PurePosixPath(folder, event["category"], event["name"]))}
        for event in records
    ]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("path")
    try:
        print(json.dumps(plan(parser.parse_args().path), indent=2))
    except (OSError, ValueError) as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    main()

