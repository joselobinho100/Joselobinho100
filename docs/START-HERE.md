# Explorer les projets JNM

[Ouvrir l’index visuel](https://joselobinho100.github.io/Joselobinho100/explorer/) · [Voir le statut des projets](PROJECTS.md)

| Réalisation | Usage | Ressources |
| --- | --- | --- |
| Bureau des agents | Suivre une mission pas à pas, filtrer les événements par agent et rejouer un journal JSON. | [Ouvrir la démo](https://joselobinho100.github.io/Joselobinho100/bureau/) · [Lancer le suivi local](https://github.com/joselobinho100/Joselobinho100/blob/main/lab/README.md) · [Connecter Codex](https://github.com/joselobinho100/Joselobinho100/blob/main/lab/CODEX.md) |
| JNM File Manager | Parcourir un dossier, rechercher par nom et consulter taille et catégorie. | [Télécharger le .exe](https://github.com/joselobinho100/Joselobinho100/releases/tag/file-manager-v0.1.0) · [Vérifier le SHA-256](https://github.com/joselobinho100/Joselobinho100/blob/main/docs/WINDOWS.md) · [Lire le code](https://github.com/joselobinho100/Joselobinho100/blob/main/lab/file_manager.py) |
| Universal MCP Bridge | Négocier une session STDIO et appeler l’outil de comptage de texte. | [Configurer le serveur](https://github.com/joselobinho100/Joselobinho100/blob/main/lab/MCP.md) · [Voir le test de protocole](https://github.com/joselobinho100/Joselobinho100/blob/main/lab/test_mcp_bridge.py) |
| JNM Agent | Générer un plan de classement JSON à partir d’un inventaire local. | [Lancer le planificateur](https://github.com/joselobinho100/Joselobinho100/blob/main/lab/AGENT-PLAN.md) · [Voir les cas testés](https://github.com/joselobinho100/Joselobinho100/blob/main/lab/test_agent_plan.py) |
| System Optimizer | Mesurer l’espace utilisé, libre et total du volume qui héberge un dossier. | [Lancer le diagnostic](https://github.com/joselobinho100/Joselobinho100/blob/main/lab/SYSTEM-REPORT.md) · [Obtenir l’archive](https://github.com/joselobinho100/Joselobinho100/releases/tag/windows-preview-v0.1.0) |
| Benchmark Qwen | Comparer deux modèles locaux sur quatre tâches et analyser les erreurs de format. | [Lire le protocole](https://github.com/joselobinho100/Joselobinho100/tree/main/research) · [Consulter les décisions](https://github.com/joselobinho100/Joselobinho100/blob/main/research/ollama-results.json) |
| Web Security Lab | Repérer les contrôles sur le rendu de texte, les requêtes SQLite et les permissions. | [Faire l’exercice](https://github.com/joselobinho100/Joselobinho100/blob/main/docs/academy/securite-web.md) |
| Advanced Python Techniques | Apprendre à écrire et tester un générateur avec un journal d’événements. | [Lire le chapitre](https://github.com/joselobinho100/Joselobinho100/blob/main/docs/academy/python.md) |
| Galerie JNM | Explorer 23 distinctions et consulter les attestations liées à leurs preuves. | [Ouvrir la galerie](https://joselobinho100.github.io/Joselobinho100/trophees/) |

## Architecture du portail et du bureau

```mermaid
flowchart LR
  A[GitHub Pages] --> B[Portail et catalogue]
  A --> C[Bureau interactif]
  D[Agent local] --> E[Journal SQLite]
  E --> F[Serveur local]
  F --> C
  E --> G[Export JSON]
  G --> C
```

[Organisation et dépôts](https://github.com/orgs/JNM-Technology/repositories) · [Feuille de route](../ROADMAP.md) · [Vérifications GitHub Actions](https://github.com/joselobinho100/Joselobinho100/actions) · [Versions Windows](https://github.com/joselobinho100/Joselobinho100/releases)
