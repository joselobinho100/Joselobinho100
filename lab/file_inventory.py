"""Inventorie les fichiers d'un dossier et propose un classement en lecture seule."""
import argparse
import json
from pathlib import Path


def inventory(path, query=""):
    root = Path(path).resolve(strict=True)
    records = []
    for item in sorted(root.iterdir(), key=lambda entry: (entry.name.casefold(), entry.name)):
        if query.casefold() not in item.name.casefold() or item.is_symlink() or getattr(item, "is_junction", lambda: False)():
            continue
        if item.is_file():
            suffix = item.suffix.removeprefix(".").lower()
            category = suffix if suffix.isascii() and suffix.isalnum() else "divers"
            records.append(dict(name=item.name, bytes=item.stat().st_size, category=category))
    return records


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("path")
    parser.add_argument("--query", default="")
    args = parser.parse_args()
    try:
        print(json.dumps(inventory(args.path, args.query), indent=2))
    except OSError as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    main()

