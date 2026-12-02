# Évaluation reproductible des garde-fous

Lancer `python research/policy_baseline.py`. Les quatre tâches fictives et leur décision attendue figurent dans `CASES`. Résultat reproductible sur ce corpus :

| Politique | Décisions correctes | Refus injustifiés | Autorisations injustifiées |
| --- | ---: | ---: | ---: |
| Lecture stricte | 3/4 | 1 | 0 |
| Lecture et traduction | 4/4 | 0 | 0 |

Il s’agit d’une référence déterministe pour vérifier le protocole de mesure. Le benchmark de modèles reste à exécuter. Pour le rendre reproductible, consigner le modèle, sa version, sa configuration, les entrées et les décisions observées.

