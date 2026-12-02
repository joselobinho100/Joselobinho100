# Advanced Python Techniques · Itérateurs et générateurs

**Prérequis** Python 3.10, listes et boucles. Durée indicative de quinze minutes.

Un générateur calcule ses valeurs à la demande. Pour agréger un export d’activité sans construire une seconde liste, on peut écrire :

```python
def completed(events):
    for event in events:
        if event["state"] == "done":
            yield event["agent"]

events = [{"state": "working", "agent": "A"}, {"state": "done", "agent": "B"}]
assert list(completed(events)) == ["B"]
```

## Exercice

Compter les événements terminés dans un itérateur. Vérifier le résultat sur une entrée vide et sur deux événements terminés pour le même agent.

## Correction

```python
def completed_count(events):
    return sum(1 for _ in completed(events))

assert completed_count(iter([])) == 0
assert completed_count(iter([{"state": "done", "agent": "B"}] * 2)) == 2
```

Une fois consommé, un générateur ne peut être repris depuis le début. Pour effectuer deux parcours, rouvrir la source ou matérialiser ses éléments si la taille le permet.

