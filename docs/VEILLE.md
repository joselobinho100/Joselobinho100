# Veille technologique JNM

Relevé API GitHub du 3 décembre 2026. Pour chacune des neuf organisations sources, collecte de 50 dépôts triés par mise à jour, puis exclusion des forks et des dépôts archivés. Le résultat contient **421 dépôts distincts**. Le langage et la licence proviennent des champs de GitHub. Une valeur manquante demande une vérification dans le dépôt. Ce relevé constitue un échantillon de projets et leurs métadonnées.

[Explorer les données](https://joselobinho100.github.io/Joselobinho100/veille/) · [Données JSON](https://joselobinho100.github.io/Joselobinho100/veille/references.json)

## Pistes applicables à JNM

| Référence primaire | Décision proposée pour JNM | Critère de validation |
| --- | --- | --- |
| [Spécification MCP](https://github.com/modelcontextprotocol/modelcontextprotocol/tree/main/docs/specification) | Versionner les tests de négociation et de découverte d’outils du pont MCP | Deux clients exécutent les mêmes cas et les écarts sont documentés |
| [Conventions GenAI OpenTelemetry](https://github.com/open-telemetry/semantic-conventions-genai) | Cartographier appels d’outils et exécutions d’agents vers des spans | Un jeu d’événements fictifs permet de suivre le parent et son outil |
| [Documentation des composants Wasm](https://github.com/bytecodealliance/component-docs) | Étendre le calcul local à un composant avec interface décrite | Un appel reproductible fonctionne avec le même jeu de valeurs |
| [Spécification glTF](https://github.com/KhronosGroup/glTF) | Adopter glTF pour les premiers objets visualisés par JNM | Un objet de test s’ouvre et sa fiche documente sa provenance |
| [DuckDB](https://github.com/duckdb/duckdb) | Étudier des requêtes reproductibles pour les exports CSV de benchmarks | Retrouver les totaux d’un jeu d’essai connu |
| [OpenSSF Scorecard](https://github.com/ossf/scorecard) | Prioriser l’intégrité des versions et le suivi des réglages de publication | Vérifier une archive publiée contre son empreinte et documenter les preuves disponibles |

Le [vérificateur SHA‑256](https://joselobinho100.github.io/Joselobinho100/integrite/) applique la première étape du contrôle des archives depuis le navigateur.
