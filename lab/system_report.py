"""Rapport de capacité des volumes, en lecture seule."""
import argparse
import json
import shutil
from pathlib import Path


def report(path):
    resolved = Path(path).resolve(strict=True)
    total, used, free = shutil.disk_usage(resolved)
    return dict(path=str(resolved), total_bytes=total, used_bytes=used, free_bytes=free)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("path", nargs="?", default=".")
    try:
        print(json.dumps(report(parser.parse_args().path), indent=2))
    except OSError as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    main()

