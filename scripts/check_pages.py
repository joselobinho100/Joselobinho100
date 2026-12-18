"""Record HTTP checks for the JNM public pages."""
import json
from datetime import datetime, timezone
from pathlib import Path
from time import perf_counter
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

BASE = "https://joselobinho100.github.io/Joselobinho100"
PAGES = {
    "Portail": "/",
    "Bureau des agents": "/bureau/",
    "Essais JNM": "/essais/",
    "Catalogue": "/catalogue/",
    "Comparateur IA": "/benchmark/",
    "Code Visualizer": "/visualiseur/",
    "Bureau web": "/atelier/",
    "Calcul WebAssembly": "/calcul/"
}
HISTORY = Path(__file__).resolve().parents[1] / "disponibilite" / "history.json"
MAX_CHECKS = 112  # 28 days at four checks per day


def probe(path):
    start = perf_counter()
    request = Request(BASE + path, headers={"User-Agent": "JNM-Pages-Monitor"})
    try:
        with urlopen(request, timeout=8) as response:
            status = response.status
    except HTTPError as error:
        status = error.code
    except (TimeoutError, URLError):
        status = None
    return {"status": status, "ms": round((perf_counter() - start) * 1000)}


def main():
    history = json.loads(HISTORY.read_text(encoding="utf-8")) if HISTORY.exists() else []
    history.append({
        "timestamp": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "pages": {name: probe(path) for name, path in PAGES.items()},
    })
    temporary = HISTORY.with_suffix(".tmp")
    temporary.write_text(json.dumps(history[-MAX_CHECKS:], ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    temporary.replace(HISTORY)


if __name__ == "__main__":
    main()
