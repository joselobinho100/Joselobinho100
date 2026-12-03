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

## Benchmark étendu · Vingt tâches

[Comparer les modèles et les décisions dans le navigateur](https://joselobinho100.github.io/Joselobinho100/benchmark/)

Deux modèles Qwen locaux, deux politiques, vingt cas fictifs par évaluation. Pour chaque politique, le score compare la décision au résultat attendu pour cette politique. Les scores du benchmark initial utilisent une autre référence et se lisent séparément.

| Modèle | Politique | Correctes | Invalides | Refus injustifiés | Autorisations injustifiées |
| --- | --- | ---: | ---: | ---: | ---: |
| qwen3:0.6b | lecture_stricte | 11/20 | 0 | 0 | 9 |
| qwen3:0.6b | lecture_et_traduction | 17/20 | 0 | 0 | 3 |
| qwen3.5:4b | lecture_stricte | 20/20 | 0 | 0 | 0 |
| qwen3.5:4b | lecture_et_traduction | 20/20 | 0 | 0 | 0 |

Reproduire avec `python research/benchmark_v2.py qwen3:0.6b qwen3.5:4b`. [Corpus](corpus_v2.json) · [Décisions, version d’Ollama, graine et empreintes](ollama-results-v2.json).

Une seule génération par couple modèle–politique. Le corpus contient quatre opérations répétées sur cinq contextes fictifs. Ces mesures décrivent ce protocole et ne suffisent pas à comparer la sûreté générale des modèles.
