# Historique local des agents

Python 3.10 ou plus récent. La commande `append` reçoit un événement JSON produit par le client. Le champ `mission` identifie le journal à exporter et `parent` identifie éventuellement l’agent qui a lancé le sous-agent. L’export conserve les 2 000 derniers événements dans l’ordre et peut être importé dans le Bureau JNM.

```bash
python lab/activity.py append '{"mission":"guide","agent":"assistant","state":"working","message":"Ouverture"}'
python lab/activity.py export guide > guide.json
python -m unittest discover -s lab
```

```mermaid
flowchart LR
  A[Agent instrumenté] --> B[Commande append]
  B --> C[(Historique SQLite local)]
  C --> D[Export JSON]
  D --> E[Bureau JNM]
```

Les clients appellent explicitement la commande. L’intégration automatique nécessite un adaptateur propre à chaque client.

## Suivre des missions en direct sur le PC

Lancer `python lab/local_office.py guide`, puis ouvrir l’adresse affichée. Le bureau lit les nouvelles séquences toutes les deux secondes et conserve le dernier événement reçu pendant une coupure. Pour suivre deux missions, lancer `python lab/local_office.py guide autre-mission` et ouvrir les deux URL affichées. Quand un agent ajoute un événement avec `append`, son état apparaît au prochain rafraîchissement. Les données restent accessibles uniquement via le serveur local.

## Inventaire de fichiers

`python lab/file_inventory.py . --query guide` liste les fichiers du dossier et propose une catégorie selon l’extension. Le prototype fonctionne en lecture seule.

[Suivre les transitions d’une session Codex](CODEX.md).

## Suivre d’autres agents en ligne de commande

```powershell
python lab/agent_runner.py --mission guide --agent "Qwen local" -- ollama run qwen3.5:4b "Reponds en un mot : bonjour"
python lab/local_office.py guide
```

Le lanceur préserve les entrées et sorties du processus dans le terminal. SQLite reçoit uniquement des messages fixes sur son démarrage et sa fin. Utiliser `--parent Coordination` pour identifier l’agent parent. L’instrumentation suit le cycle du processus, avec les états de fin, d’interruption et d’erreur.

[Contrat JSON et exemples pour les événements d’agents](EVENTS.md).
