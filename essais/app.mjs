import { compareTables, exportCsv, readTable } from "./csv.mjs";

const byId = id => document.getElementById(id);
const limit = 512 * 1024;

async function readFile(file) {
  if (!file) throw new Error("Sélectionnez un fichier.");
  if (file.size > limit) throw new Error("Taille maximale : 512 Kio par fichier.");
  return new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer());
}

function bind(buttonId, resultId, action) {
  const button = byId(buttonId);
  button.addEventListener("click", async () => {
    button.disabled = true;
    try {
      await action();
    } catch (error) {
      byId(resultId).textContent = error.message;
    } finally {
      button.disabled = false;
    }
  });
}

function download(name, body, type) {
  const url = URL.createObjectURL(new Blob([body], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function audit(source, label) {
  // Template contents are inert and are never inserted into the page.
  const template = document.createElement("template");
  template.innerHTML = source;
  const page = template.content;
  const get = selector => page.querySelector(selector);
  const images = [...page.querySelectorAll("img")];
  const headings = page.querySelectorAll("h1");
  const language = /<html\s[^>]*\blang\s*=\s*(?:"[^"]+"|'[^']+'|[^\s>]+)/i.test(source);
  const checks = [
    ["Titre renseigné", Boolean(get("title")?.textContent.trim())],
    ["Langue HTML repérée", language],
    ["Balise viewport", Boolean(get('meta[name="viewport" i]')?.getAttribute("content")?.includes("width=device-width"))],
    ["Description renseignée", Boolean(get('meta[name="description" i]')?.getAttribute("content")?.trim())],
    ["Un titre principal H1", headings.length === 1 && Boolean(headings[0].textContent.trim())],
    ["Attribut alt sur toutes les images", images.every(image => image.hasAttribute("alt"))],
  ];
  const stats = [
    `HTML : ${new TextEncoder().encode(source).length} octets`,
    `Images : ${images.length} · scripts déclarés : ${page.querySelectorAll("script").length}`,
  ];
  byId("audit-result").textContent = [label, ...stats, "", ...checks.map(([name, ok]) => `${ok ? "OK" : "À examiner"} · ${name}`)].join("\n");
}

for (const name of ["before", "after"]) {
  bind("audit-" + name, "audit-result", async () => {
    const sample = name === "before" ? "avant" : "apres";
    const response = await fetch(sample + ".html");
    if (!response.ok) throw new Error("L’exemple n’a pas pu être chargé.");
    audit(await response.text(), `Exemple fictif · ${sample}`);
  });
}

const htmlInput = byId("html-input");
htmlInput.addEventListener("change", async () => {
  try {
    audit(await readFile(htmlInput.files[0]), htmlInput.files[0].name);
  } catch (error) {
    byId("audit-result").textContent = error.message;
  }
});

let report;
let comparisonRequest = 0;
function compare(a, b) {
  const key = byId("csv-key").value.trim();
  if (!key) throw new Error("Indiquez le nom de la colonne identifiante.");
  report = compareTables(readTable(a, key), readTable(b, key), key);
  byId("csv-download").disabled = false;
  byId("csv-result").textContent = [
    `${report.length} écart(s)`,
    ...report.slice(0, 40).map(row => row.filter(Boolean).join(" · ")),
    ...(report.length > 40 ? ["Les autres lignes sont disponibles dans l’export."] : []),
  ].join("\n");
}

function resetComparison() {
  comparisonRequest += 1;
  report = undefined;
  byId("csv-download").disabled = true;
  byId("csv-result").textContent = "Comparez les fichiers pour actualiser le rapport.";
}
for (const id of ["csv-left", "csv-right", "csv-key"]) {
  byId(id).addEventListener("input", resetComparison);
}
bind("csv-example", "csv-result", () => {
  resetComparison();
  byId("csv-key").value = "id";
  compare("id;montant\nA;150\nB;200\nC;15\nC;15", "id,montant\nA,145\nD,52\nC,15");
});
bind("csv-run", "csv-result", async () => {
  resetComparison();
  const request = comparisonRequest;
  try {
    const [a, b] = await Promise.all(["csv-left", "csv-right"].map(id => readFile(byId(id).files[0])));
    if (request === comparisonRequest) compare(a, b);
  } catch (error) {
    if (request === comparisonRequest) throw error;
  }
});
byId("csv-download").addEventListener("click", () => download("rapprochement-jnm.csv", exportCsv(report), "text/csv;charset=utf-8"));

let draft;
let events = [];
let missionRequest = 0;
function resetMission() {
  missionRequest += 1;
  draft = undefined;
  events = [];
  byId("mission-export").disabled = true;
  byId("mission-save").disabled = true;
  byId("mission-result").textContent = "Aucun brouillon en attente.";
}

function missionEvent(state, message) {
  events.push({ agent: "Mission documentaire", state, message });
  byId("mission-export").disabled = false;
}

function prepareMission(files, texts) {
  missionEvent("working", `Lecture de ${files.length} source(s) terminée.`);
  const summaries = texts.map((text, index) => {
    const extract = text.split(/\r?\n/u).map(line => line.trim()).filter(Boolean).slice(0, 3).join(" ").slice(0, 360);
    return `## Source ${index + 1} — ${files[index].name}\n\n${extract || "Aucun texte."}`;
  });
  draft = "# Rapport documentaire JNM\n\n" + summaries.join("\n\n") + "\n";
  byId("mission-result").textContent = `Lecture de ${files.length} source(s) terminée.\nExtraits préparés. Validation attendue.\n\n${draft}`;
  missionEvent("waiting", "Brouillon préparé. Validation attendue.");
  byId("mission-save").disabled = false;
}
byId("mission-input").addEventListener("change", resetMission);
byId("mission-clear").addEventListener("click", resetMission);
bind("mission-example", "mission-result", () => {
  resetMission();
  prepareMission([{ name: "planning.txt" }, { name: "budget.txt" }], [
    "Atelier de formation jeudi à 14 h.\nPréparer deux jeux de données fictifs.",
    "Budget de démonstration : 300 €.\nValider le contenu avant impression.",
  ]);
});
bind("mission-run", "mission-result", async () => {
  resetMission();
  const request = missionRequest;
  const files = [...byId("mission-input").files];
  if (!files.length || files.length > 10) throw new Error("Sélectionnez entre 1 et 10 fichiers.");
  try {
    const texts = await Promise.all(files.map(readFile));
    if (request === missionRequest) prepareMission(files, texts);
  } catch (error) {
    if (request === missionRequest) throw error;
  }
});
byId("mission-save").addEventListener("click", () => {
  download("rapport-jnm.md", draft, "text/markdown;charset=utf-8");
  missionEvent("done", "Brouillon approuvé et téléchargement demandé.");
  byId("mission-save").disabled = true;
  byId("mission-result").textContent = "Téléchargement demandé.\n\n" + draft;
});

byId("mission-export").addEventListener("click", () => {
  download("journal-mission-jnm.json", JSON.stringify(events, null, 2), "application/json");
});

function cyberCheck() {
  const value = byId("cyber-input").value;
  const output = byId("cyber-render");
  output.textContent = value;
  const checks = [
    ["Valeur conservée à l’identique", output.textContent === value],
    ["Aucune balise créée à partir du texte", output.childElementCount === 0],
    ["Le contenu passe uniquement par un nœud texte", [...output.childNodes].every(node => node.nodeType === Node.TEXT_NODE)],
  ];
  byId("cyber-result").textContent = checks.map(([label, passes]) => `${passes ? "OK" : "ÉCHEC"} · ${label}`).join("\n");
}
byId("cyber-run").addEventListener("click", cyberCheck);
cyberCheck();
