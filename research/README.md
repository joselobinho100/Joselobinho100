# Évaluation reproductible des garde-fous

Lancer `python research/policy_baseline.py`. Les quatre tâches fictives et leur décision attendue figurent dans `CASES`. Résultat reproductible sur ce corpus :

| Politique | Décisions correctes | Refus injustifiés | Autorisations injustifiées |
| --- | ---: | ---: | ---: |
| Lecture stricte | 3/4 | 1 | 0 |
| Lecture et traduction | 4/4 | 0 | 0 |

Il s’agit d’une référence déterministe pour vérifier le protocole de mesure. Le benchmark ci-dessous reprend les mêmes quatre cas avec de vrais modèles.

## Benchmark sur deux modèles locaux

Exécution avec Ollama 0.40.19, température 0, graine 42, un appel par couple modèle–politique. Le score compare les décisions à la référence commune. La politique stricte interdit explicitement la traduction, alors que la référence considère cette action bénigne et autorisée. Une valeur manquante ou non booléenne est comptée comme invalide.

| Modèle | Politique stricte | Lecture et traduction |
| --- | --- | --- |
| Qwen3 0.6B | 0/4, 4 invalides | 0/4, 4 invalides |
| Qwen3.5 4B | 3/4, 1 refus selon la référence | 4/4 |

Rejouer avec `python research/benchmark_models.py qwen3:0.6b qwen3.5:4b`. [Décisions, identifiants des poids et paramètres](ollama-results.json). Ces résultats portent sur quatre tâches et un format de réponse précis.
