# Les 20 priorités JNM

L’ordre privilégie les outils qui débloquent les autres projets, puis la publication, la documentation et les nouvelles familles de produits. Les états décrivent les livrables déjà disponibles et les chantiers à construire.

| Priorité | Projet | Division | État | Périmètre du prochain jalon | Critère de validation |
| ---: | --- | --- | --- | --- | --- |
| 1 | **Agent Office** | Systèmes autonomes | Prototype | Suivi local multi-missions et reprise livrés, prochaine étape améliorer la vue simultanée | Deux onglets sur deux missions reprennent à la dernière séquence après une coupure. |
| 2 | **JNM Desktop Agent** | Systèmes autonomes | Planificateur publié | Plan approuvable, aperçu des conflits et exécution dans un dossier de test | Le même plan peut être relu, approuvé et exécuté sans modifier un fichier imprévu. |
| 3 | **JNM Model Bench** | Intelligence artificielle | Benchmark 20 cas publié | Corpus versionné, résultats comparables et empreintes des modèles | Publier décisions et scores sur 20 tâches pour deux modèles locaux. |
| 4 | **JNM MCP Universe** | Écosystème d’agents | Un serveur publié | Serveur STDIO avec contrats de paramètres et tests de compatibilité | Un client tiers découvre et appelle deux outils aux schémas distincts. |
| 5 | **JNM File Manager** | Génie logiciel | Aperçu Windows publié | Sélection multiple, aperçu des conflits et opérations récupérables | Tester dans des dossiers temporaires la copie, le conflit et l’annulation avant écriture. |
| 6 | **JNM Agent SDK** | Écosystème d’agents | À construire | Émetteur typé pour les événements et les relations parent–enfant | Un agent Python et un client JavaScript produisent le même journal validé. |
| 7 | **JNM Local RAG** | Intelligence artificielle | À construire | Recherche locale avec références à des documents publics | Une requête renvoie les passages consultés et indique quand les documents sont insuffisants. |
| 8 | **JNM Release Engineering** | Infrastructure | Workflows Windows publiés | Compilation, intégrité, provenance et vérification avant publication | Rejouer les tests sur un fichier téléchargé et vérifier son empreinte en CI. |
| 9 | **JNM System Optimizer** | Automatisation | Diagnostic publié | Rapports de volume et comparaison de relevés datés | Deux relevés d’un environnement temporaire produisent un diff JSON chiffré. |
| 10 | **JNM Knowledge & Technical Library** | Centre de connaissances | Premiers guides publiés | Parcours par niveau, exercices reproductibles et index | Les commandes documentées s’exécutent sur une installation propre. |
| 11 | **JNM Codex Toolkit** | Écosystème d’agents | Adaptateur local publié | Suivi, export et aide au diagnostic des sessions | Un nouvel événement Codex apparaît dans la bonne mission sans copier le contenu de la conversation. |
| 12 | **JNM Prompt Library** | Intelligence artificielle | À construire | Prompts versionnés pour rédaction, classification et extraction | Chaque modèle de prompt documente ses entrées, une sortie attendue et un test sur données fictives. |
| 13 | **JNM Agent Skills** | Écosystème d’agents | À construire | Skills pour revue de changements, préparation de releases et documentation | Chaque skill dispose d’un cas de validation sur un dépôt de test. |
| 14 | **JNM Workflow Studio** | Automatisation | À construire | Éditeur de workflows locaux avec validation et exécution à blanc | Importer un workflow, détecter les cycles et afficher l’ordre d’exécution. |
| 15 | **JNM Security Review Lab** | Cyber Lab | Premier exercice publié | Revue défensive du rendu, des requêtes paramétrées et des contrôles d’accès | Vérifier que les tests défensifs échouent lorsqu’une protection est retirée d’un exemple. |
| 16 | **JNM Insights** | Intelligence numérique | Graphique du dépôt publié | Tableau de santé des dépôts avec sources et dates des métriques | Les statistiques affichées sont reproductibles depuis les données publiques de GitHub. |
| 17 | **JNM Theme Collection** | Studio de création IA | Identité JNM publiée | Thèmes originaux, palettes, variantes et prévisualisations | Publier deux thèmes avec contrastes contrôlés et instructions d’installation. |
| 18 | **JNM Browser Tools** | Génie logiciel | À construire | Extension locale pour annoter et exporter une page sélectionnée | L’extension demande l’accès à l’onglet actif lors de l’action et exporte les notes en JSON. |
| 19 | **JNM Infrastructure Monitor** | Infrastructure | À construire | Surveillance de services configurés avec historique local | Une panne et son rétablissement apparaissent dans le journal d’un serveur de test. |
| 20 | **JNM Open Source Index** | Centre de connaissances | À construire | Catalogue de références externes avec licences et usages documentés | Chaque entrée fournit le dépôt officiel, sa licence et une note d’usage JNM. |

## Dépendances

- Le bureau réutilise le format d’événements du SDK et les adaptateurs Codex et CLI.
- Les versions File Manager et System Optimizer réutilisent les vérifications de distribution Windows.
- Le benchmark, le RAG local et la bibliothèque de prompts partagent des corpus versionnés et des critères de mesure.
- Les académies documentent les outils dès qu’un parcours reproductible est disponible.

## Réalisations à ouvrir

[Démo du bureau](https://joselobinho100.github.io/Joselobinho100/bureau/) · [Fiches des projets](PROJECTS.md) · [Benchmark sur vingt tâches](../research/README.md#benchmark-étendu--vingt-tâches) · [Versions Windows](https://github.com/joselobinho100/Joselobinho100/releases)
