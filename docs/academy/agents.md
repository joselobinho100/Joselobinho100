# Exercice · Suivre une mission d’agents en local

**Objectif** Reconstruire l’état de deux agents à partir d’événements ordonnés. Il faut Python 3.10+ et un navigateur.

1. Lire [le format du bureau](../../bureau/README.md).
2. Enregistrer un événement `working` pour l’agent `coordination` et un événement `waiting` pour l’agent `relecture` dans la même mission.
3. Donner à `relecture` le parent `coordination` et exporter la mission.
4. Importer l’export dans le bureau, avancer de deux événements et filtrer le journal sur `relecture`.

**Résultat attendu** Les deux postes ont des états différents. Le poste de relecture affiche son agent parent. Le filtre affiche uniquement l’événement de relecture.

Pour aller plus loin, envoyer un événement `done` pendant que [le suivi local](../../lab/README.md) est ouvert. L’état doit changer au prochain rafraîchissement.
