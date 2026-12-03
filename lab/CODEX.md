# Suivre une session Codex dans le bureau JNM

Depuis le dépôt, démarrer l’adaptateur avec Python 3.10+ :

```powershell
$journal = Get-ChildItem "$env:USERPROFILE/.codex/sessions" -Recurse -Filter *.jsonl |
  Sort-Object LastWriteTime -Descending | Select-Object -First 1
python lab/codex_watch.py $journal.FullName
```

Dans un deuxième terminal, exécuter la commande `local_office.py` affichée puis ouvrir son adresse locale. Quand Codex commence ou termine un tour, le bureau reçoit la transition. Le suivi s’arrête avec Ctrl+C. Le mode normal prend les nouvelles lignes à partir du démarrage. `--replay` relit aussi les transitions précédentes et doit être utilisé avec une base neuve pour éviter les doublons.

L’adaptateur conserve des messages prédéfinis pour les débuts, fins et interruptions de tour. Le texte des échanges et les résultats des outils ne sont pas copiés dans SQLite. Le format JSONL provient de la session locale observée et peut évoluer. Le suivi doit être redémarré pour une autre session.
