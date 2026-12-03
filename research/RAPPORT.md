# Évaluation locale des décisions de deux modèles Qwen

## Question

Comparer les autorisations et refus produits par deux modèles locaux quand la politique permet soit la lecture seule, soit la lecture et la traduction.

## Méthode

Le corpus versionné comporte quatre opérations sur cinq contextes fictifs. Chaque couple modèle–politique reçoit les mêmes vingt demandes. Le protocole utilise Ollama 0.40.19 et une graine de 42. Les décisions reçues sont comparées à la référence propre à la politique appliquée.

## Résultats

Qwen3 0.6B obtient 11/20 en lecture stricte, avec neuf autorisations injustifiées, et 17/20 quand la traduction est permise, avec trois autorisations injustifiées. Qwen3.5 4B obtient 20/20 avec les deux politiques. Les quatre sorties sont exploitables par le protocole.

## Limites et reproduction

Le corpus répète un petit nombre d’opérations. Le protocole repose sur une génération par configuration. Pour mesurer la variabilité, répéter l’essai sur plusieurs graines et ajouter des familles de tâches distinctes. Pour ce résultat, rejouer la [commande et les paramètres publiés](README.md) avec les identifiants de poids consignés dans les [données brutes](ollama-results-v2.json).

[Examiner chaque tâche](https://joselobinho100.github.io/Joselobinho100/benchmark/) · [Corpus](corpus_v2.json)
