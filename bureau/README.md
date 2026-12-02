# Bureau des agents JNM

[Ouvrir la démonstration](https://joselobinho100.github.io/Joselobinho100/bureau/)

Le bureau rejoue une mission simulée ou un fichier exporté par un agent. Chaque poste affiche son dernier état au point sélectionné de la lecture. Cliquer sur un poste filtre les 20 événements les plus récents de cet agent. Un second clic rétablit le journal général.

Le format est un tableau JSON ordonné de 1 à 2 000 événements, avec jusqu’à 40 agents. Chaque objet fournit `agent` (nom, 1 à 60 caractères), `state` (`idle`, `working`, `waiting`, `done`, `error`) et `message` (jusqu’à 500 caractères). Le fichier peut peser jusqu’à 2 Mo. Voir [le journal de démonstration](example.json).

Les fichiers sont lus dans le navigateur. Les exports de vrais agents doivent être convertis à ce format avant import. Un connecteur temps réel reste à développer.

