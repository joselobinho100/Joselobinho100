# System Optimizer · Diagnostic de volume

Lancer `python lab/system_report.py .` sous Windows ou Linux. Le rapport JSON contient la capacité totale, l’espace utilisé et l’espace disponible du volume qui héberge le chemin demandé. La commande fonctionne en lecture seule.

`python -m unittest discover -s lab` vérifie la lecture d’un volume temporaire et la gestion d’un chemin absent.

