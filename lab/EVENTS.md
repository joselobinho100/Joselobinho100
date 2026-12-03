# Contrat d’événements JNM

Chaque événement décrit une transition envoyée par un agent. Le [schéma JSON](event.schema.json) s’applique aux événements entrants. L’export du bureau ajoute un numéro de séquence généré par SQLite. Un agent ne peut pas se désigner lui-même comme parent. L’historique est ordonné selon la séquence d’insertion.

Consulter les [exemples](event-examples.json). Le format est transportable entre clients Python et JavaScript. Le client qui produit les événements décide comment nommer ses missions et agents. Les messages destinés au bureau peuvent rester synthétiques.

```bash
python lab/activity.py append '{"mission":"revue","agent":"Coordinateur","state":"working","message":"Analyse du dossier."}'
python lab/activity.py export revue > events.json
```

[Forme du journal et du bureau](../bureau/README.md) · [Lanceur d’agents CLI](README.md#suivre-dautres-agents-en-ligne-de-commande)
