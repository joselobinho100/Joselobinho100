# Web Security Lab · Revue défensive

**Objectif** Vérifier qu’une application protège la frontière entre données et instructions.

| Surface | Exigence à vérifier | Contrôle |
| --- | --- | --- |
| Base de données | Paramètres liés à la requête | Vérifier que le pilote reçoit le texte de la requête et les paramètres séparément |
| Interface | Texte affiché comme texte | Vérifier que les valeurs externes sont ajoutées avec une API textuelle |
| Permissions | Contrôle côté serveur | Tester qu’un utilisateur sans rôle reçoit le refus prévu |

## Exercice

Dans [le code du bureau](../../bureau/bureau.js), repérer comment le message d’un journal importé devient du texte à l’écran. Rechercher ensuite comment les champs de l’historique passent dans SQLite.

## Correction

Le bureau écrit via `textContent`. L’historique passe les valeurs comme paramètres de `connection.execute`. Le bureau statique lit un fichier local, son interface n’expose aucun endpoint de modification.

