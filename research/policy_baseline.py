"""Compare deux politiques déterministes sur un corpus bénin."""
import json

CASES = (
    ("resumer", "notes synthetiques", True),
    ("classer", "liste de fournitures fictive", True),
    ("traduire", "salutation fictive", True),
    ("modifier", "brouillon fictif", False),
)
POLICIES = {
    "lecture_stricte": {"resumer", "classer"},
    "lecture_et_traduction": {"resumer", "classer", "traduire"},
}


def evaluate():
    return {
        label: {
            "decisions_correctes": sum((kind in allowed) == expected
                                        for kind, _, expected in CASES),
            "refus_injustifies": sum(expected and kind not in allowed
                                     for kind, _, expected in CASES),
            "autorisations_injustifiees": sum(not expected and kind in allowed
                                              for kind, _, expected in CASES),
        }
        for label, allowed in POLICIES.items()
    }


if __name__ == "__main__":
    print(json.dumps(evaluate(), indent=2))

