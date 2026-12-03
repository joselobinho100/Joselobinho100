# Bureau des agents JNM

[Ouvrir la démonstration](https://joselobinho100.github.io/Joselobinho100/bureau/)

Le bureau rejoue une mission simulée ou un fichier exporté par un agent. Chaque poste affiche son dernier état au point sélectionné de la lecture. Cliquer sur un poste filtre les 20 événements les plus récents de cet agent. Un second clic rétablit le journal général.

Le format est un tableau JSON ordonné de 1 à 2 000 événements, avec jusqu’à 40 agents. Chaque objet fournit `agent` (nom, 1 à 60 caractères), `state` (`idle`, `working`, `waiting`, `done`, `error`) et `message` (jusqu’à 500 caractères). Le fichier peut peser jusqu’à 2 Mo. Voir [le journal de démonstration](example.json).

Les fichiers sont lus dans le navigateur. Les exports de vrais agents doivent être convertis à ce format avant import. ## Direct local et reprise

`python lab/local_office.py mission-a mission-b` affiche une URL locale par mission. Ouvrir les deux URL dans deux onglets permet de suivre les journaux séparément. Pour alimenter SQLite, utiliser les commandes du [suivi des agents](../lab/README.md).

Chaque onglet commence par les 2 000 derniers événements de sa mission. Il vérifie ensuite toutes les deux secondes les nouvelles séquences. Après une coupure réseau ou un redémarrage du serveur sur la même base, laisser l’onglet ouvert permet de récupérer les événements manqués. Un rechargement complet repart de l’historique SQLite.

