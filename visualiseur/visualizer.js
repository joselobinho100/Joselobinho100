"use strict";

const source = document.getElementById("source");
const summary = document.getElementById("summary");
const tree = document.getElementById("tree");
const example = { mission: "Inventaire fictif", agents: [
  { nom: "Explorateur", état: "terminé", fichiers: 12 },
  { nom: "Vérificateur", état: "en attente", fichiers: null },
], local: true };

function build(value, key, depth, counts) {
  if (++counts.nodes > 3000 || depth > 64) {
    throw new Error("L’arbre est limité à 3 000 éléments et 64 niveaux.");
  }
  if (value === null || typeof value !== "object") {
    counts.values++;
    const leaf = document.createElement("p");
    leaf.textContent = key + " · " + JSON.stringify(value);
    return leaf;
  }
  const array = Array.isArray(value);
  counts[array ? "arrays" : "objects"]++;
  const branch = document.createElement("details");
  branch.open = depth < 2;
  const title = document.createElement("summary");
  const entries = Object.entries(value);
  title.textContent = key + " · " + (array ? "Tableau" : "Objet") + " (" + entries.length + ")";
  branch.append(title);
  for (const [name, child] of entries) branch.append(build(child, name, depth + 1, counts));
  return branch;
}

function render() {
  const counts = { nodes: 0, objects: 0, arrays: 0, values: 0 };
  try {
    const data = JSON.parse(source.value);
    tree.replaceChildren(build(data, "Racine", 0, counts));
    summary.textContent = counts.objects + " objet(s) · " + counts.arrays + " tableau(x) · " + counts.values + " valeur(s)";
  } catch (error) {
    tree.replaceChildren();
    summary.textContent = error instanceof SyntaxError ? "JSON invalide. Vérifiez les guillemets, virgules et accolades." : error.message;
  }
}

function loadExample() {
  source.value = JSON.stringify(example, null, 2);
  render();
}

document.getElementById("editor").addEventListener("submit", (event) => {
  event.preventDefault();
  render();
});
document.getElementById("sample").addEventListener("click", loadExample);
loadExample();
