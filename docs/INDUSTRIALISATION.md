# Standards et avancement JNM

## Démarrer un dépôt

Copier [le modèle de projet](../templates/project/) dans un nouveau dépôt et adapter son README, sa licence et son arborescence. Les fichiers cachés contiennent le workflow et les modèles GitHub. Exécuter les vérifications dès le premier commit. Dans GitHub, renseigner la description, le site s’il existe et les topics pertinents.

## Publier une version

- Décrire le niveau de maturité, le système testé, les dépendances, la licence et les problèmes connus.
- Exécuter les tests et construire depuis le tag.
- Joindre l’empreinte SHA-256 et indiquer si l’artefact a été signé. Réserver les affirmations de provenance ou d’analyse antivirus aux contrôles réellement passés.
- Documenter installation, désinstallation et procédure de retour arrière selon le produit.

## Compatibilité documentée

| Réalisation | Environnement documenté |
| --- | --- |
| Bureau des agents | Navigateur avec JavaScript et API de lecture de fichiers |
| Service local et outils | [Instructions Python et SQLite](../lab/README.md) |
| File Manager autonome | [Windows x64 et empreinte](../docs/WINDOWS.md) |
| Benchmark | [Python, Ollama et paramètres du protocole](../research/README.md) |

## Communauté

[Discussions](https://github.com/joselobinho100/Joselobinho100/discussions) pour les idées et les questions. [Issues](https://github.com/joselobinho100/Joselobinho100/issues) pour les tâches reproductibles. [Contributions](https://github.com/joselobinho100/Joselobinho100/graphs/contributors) pour le relevé natif des contributions. [Signalement de sécurité](../SECURITY.md) pour les rapports confidentiels.

Pour une première contribution, privilégier la correction documentée d’un lien, la reproduction d’un exemple ou l’amélioration d’une instruction. Pour un tutoriel, préciser l’objectif, les prérequis, les étapes, les résultats attendus et les limites.

## État des chantiers

| Lot | État |
| --- | --- |
| Catalogue | 44 fiches réparties dans les douze divisions, dont vingt priorités, avec niveaux et preuves disponibles |
| Organisation | Tableau GitHub et douze dépôts de division existants. Configuration à contrôler pour les règles communes et les catégories Discussions |
| CI et releases | Vérifications du dépôt principal et distributions Windows existantes. Modèle réutilisable disponible pour les futurs dépôts |
| Recherche | Comparateur public, protocole, rapport et citation |
| Démonstrations | Bureau et comparateur publics. Autres démos, WASM et GIF par dépôt à réaliser selon les projets |
| Infrastructure | Publication GitHub Pages et flux des publications. Uptime et soutien à configurer après identification des services et du compte de soutien |

Les références externes du document de recherche appartiennent à leurs auteurs. Le catalogue JNM suit ses propres projets et indique leurs preuves publiées.
