# Essayer les outils JNM

Depuis la racine du dépôt, lancez `python -m http.server 8000 --bind 127.0.0.1` et ouvrez [les essais](http://127.0.0.1:8000/essais/). La page est statique et traite les fichiers sélectionnés dans le navigateur. Les deux exemples HTML sont fictifs. L’outil vérifie des éléments du code source. Le lien PageSpeed ouvre un service distinct pour mesurer un site en ligne.

## Rapprochement Python

La version Python accepte les CSV UTF-8 et la première feuille des XLSX. Pour Excel, installer `openpyxl` dans un environnement Python dédié. Choisir l’extension .xlsx pour un classeur de rapport, ou .csv pour un export texte compatible Excel. Les formules des classeurs sont lues via la dernière valeur mise en cache par Excel, qui peut manquer. Les cellules sont comparées en tant que texte. Les doublons sont signalés sans appariement arbitraire et un rapport existant est préservé.

```sh
python lab/reconcile_tables.py avant.csv apres.xlsx ecarts.xlsx --cle id
```

## Mission documentaire locale

Créer un dossier `sources-demo` contenant un ou deux petits fichiers UTF-8 avec du texte fictif. Donner un nouveau nom au dossier de mission et utiliser une base dédiée dans le répertoire courant. Ollama doit tourner à l’adresse de boucle locale et le modèle doit être installé. L’option `--model` sélectionne des lignes pertinentes avec Ollama. Le rapport cite les extraits exacts. Sans cette option, une extraction déterministe permet de vérifier tout le parcours hors ligne.

```sh
python lab/document_mission.py prepare sources-demo mission-demo --objectif "Retrouver les dates et décisions" --model qwen3:0.6b
```

Relire `mission-demo/brouillon.md` et copier l’empreinte imprimée. L’approbation peut être effectuée lors d’un lancement ultérieur. Elle conserve tout fichier de résultat différent déjà présent.

```sh
python lab/document_mission.py approve mission-demo EMPREINTE_SHA256
python lab/local_office.py IDENTIFIANT_BUREAU
```

Pour suivre la mission en direct, ouvrir l’URL affichée par le Bureau une fois l’identifiant connu. Il est aussi possible d’exporter les événements dans un fichier JSON avec `python lab/activity.py export IDENTIFIANT_BUREAU` et de l’importer dans le Bureau web. Les journaux consignent les étapes et n’incluent pas le contenu des sources.

## Cyber Lab

Le contrôle interactif vérifie que le rendu conserve le texte, ne crée aucune balise et utilise uniquement des nœuds texte. L’[exercice défensif](../docs/academy/securite-web.md) explique aussi le stockage et les permissions.
