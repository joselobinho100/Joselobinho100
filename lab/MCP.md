# Universal MCP Bridge

Prototype STDIO en Python 3.10+. Depuis un client MCP, ajouter un serveur dont la commande est `python` et dont le premier argument est le chemin absolu de `lab/mcp_bridge.py`. Le serveur expose `count_words`, qui retourne le nombre de mots et de caractères du texte fourni. Il fonctionne sans dépendance Python externe.

Le test de bout en bout démarre un processus, négocie une version, découvre l’outil et vérifie les réponses valides et invalides. Depuis la racine : `python -m unittest discover -s lab`.

Références : [transport STDIO](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports#stdio) et [outils MCP](https://modelcontextprotocol.io/specification/2025-11-25/server/tools).

