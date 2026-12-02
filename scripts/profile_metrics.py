"""Génère un aperçu des statistiques publiques du dépôt pour le profil."""
import json
import os
import subprocess
from collections import Counter
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]


def git(*args):
    return subprocess.check_output(["git", "-C", str(ROOT), *args], text=True)


def repository_stats():
    headers = {"Accept": "application/vnd.github+json"}
    if token := os.environ.get("GITHUB_TOKEN"):
        headers["Authorization"] = f"Bearer {token}"
    request = Request("https://api.github.com/repos/joselobinho100/Joselobinho100", headers=headers)
    with urlopen(request, timeout=15) as result:
        return json.load(result)


def render(stats, days):
    points = sorted(days.items())[-6:]
    peak = max((value for _, value in points), default=1)
    labels = [("Étoiles", stats["stargazers_count"]), ("Forks", stats["forks_count"]),
              ("Commits", sum(days.values()))]
    panel = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="720" height="300" viewBox="0 0 720 300" role="img">',
        '<title>Statistiques publiques et activité du dépôt JNM</title>',
        '<rect width="720" height="300" rx="18" fill="#101b32"/>',
        '<g font-family="system-ui,sans-serif" fill="#e1edff">',
        '<text x="26" y="35" font-size="21">Activité du dépôt JNM</text>',
    ]
    for index, (label, value) in enumerate(labels):
        x = 26 + index * 227
        panel.append(f'<text x="{x}" y="73" font-size="14">{label}</text>')
        panel.append(f'<text x="{x}" y="105" font-size="25" fill="#92c4ff">{value}</text>')
    panel.append('<text x="26" y="139" font-size="14">Commits par jour actif · 6 dates récentes au maximum</text>')
    for row, (day, count) in enumerate(points):
        y = 164 + row * 20
        width = 400 * count / peak
        panel.append(f'<text x="26" y="{y}" font-size="12">{day}</text>')
        panel.append(f'<rect x="144" y="{y-11}" width="{width:.1f}" height="12" rx="4" fill="#5594ff"/>')
        panel.append(f'<text x="{152+width:.1f}" y="{y}" font-size="12">{count}</text>')
    panel.append('</g></svg>')
    return "\n".join(panel) + "\n"


def main():
    days = Counter()
    for line in git("log", "--first-parent", "--format=%as%x09%s").splitlines():
        day, _, title = line.partition("\t")
        if title != "chore: refresh JNM metrics":
            days[day] += 1
    stats = repository_stats()
    (ROOT / "assets/jnm/activity.svg").write_text(render(stats, days), encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
