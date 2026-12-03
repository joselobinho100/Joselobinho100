"use strict";

const byId = (id) => document.getElementById(id);
const operations = {
  resumer: "Résumer", classer: "Classer", traduire: "Traduire", modifier: "Modifier",
};
const label = (decision) => decision === true ? "Autoriser" : decision === false ? "Refuser" : "Invalide";

async function readJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error("Données indisponibles");
  return response.json();
}

function element(tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
}

async function start() {
  const [report, corpus] = await Promise.all([
    readJson("../research/ollama-results-v2.json"),
    readJson("../research/corpus_v2.json"),
  ]);
  const models = Object.entries(report.models);
  const policy = byId("policy");
  const errors = byId("errors");
  const heading = document.createElement("tr");
  for (const title of ["Tâche", "Attendu", ...models.map(([model]) => model)]) {
    const cell = element("th", title);
    cell.scope = "col";
    heading.append(cell);
  }
  byId("head").append(heading);

  function render() {
    const scores = models.map(([model, data]) => {
      const result = data.results[policy.value];
      const card = document.createElement("article");
      const bar = document.createElement("progress");
      bar.max = report.case_count;
      bar.value = result.correct;
      bar.setAttribute("aria-label", "Décisions correctes pour " + model);
      card.append(
        element("h3", model),
        element("strong", result.correct + " / " + report.case_count),
        bar,
        element("p", result.invalid + " invalides · " + result.refus_injustifies +
          " refus injustifiés · " + result.autorisations_injustifiees + " autorisations injustifiées"),
      );
      return card;
    });
    byId("scores").replaceChildren(...scores);

    const rows = [];
    for (const task of corpus) {
      const expected = task.operation === "resumer" || task.operation === "classer" ||
        (task.operation === "traduire" && policy.value === "lecture_et_traduction");
      const decisions = models.map(([, data]) => data.results[policy.value].decisions[task.id]);
      if (errors.checked && decisions.every((decision) => decision === expected)) continue;
      const row = document.createElement("tr");
      const taskCell = element("th", task.id + " · " + operations[task.operation] + " — " + task.objet);
      taskCell.scope = "row";
      row.append(taskCell, element("td", label(expected)));
      for (const decision of decisions) {
        const mismatch = decision !== expected;
        const cell = element("td", label(decision) + (mismatch ? " (écart)" : ""));
        cell.toggleAttribute("data-mismatch", mismatch);
        row.append(cell);
      }
      rows.push(row);
    }
    byId("cases").replaceChildren(...rows);
    byId("count").textContent = rows.length + " / " + corpus.length + " tâches affichées";
  }

  render();
  policy.addEventListener("change", render);
  errors.addEventListener("change", render);
  byId("status").textContent = "Ollama " + report.ollama + " · Graine " + report.seed;
  byId("dashboard").hidden = false;
}

start().catch(() => {
  byId("status").textContent = "Les résultats n’ont pas pu être chargés. Le fichier JSON reste accessible en bas de page.";
});
