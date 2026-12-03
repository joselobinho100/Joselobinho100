"use strict";

const byId = (id) => document.getElementById(id);
const normalize = (value) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const pageSize = 30;

async function start() {
  const response = await fetch("references.json");
  if (!response.ok) throw new Error("Index indisponible");
  const report = await response.json();
  const repositories = report.repositories;
  const query = byId("query");
  const group = byId("group");
  const language = byId("language");
  const more = byId("more");
  let limit = pageSize;

  for (const [select, key] of [[group, "group"], [language, "lang"]]) {
    const values = [...new Set(repositories.map((repo) => repo[key]).filter(Boolean))].sort();
    for (const value of values) select.add(new Option(value, value));
  }

  function render() {
    const words = normalize(query.value).trim().split(/\s+/);
    const matches = repositories.filter((repo) => {
      const search = normalize([repo.name, repo.lang, repo.license, repo.group].join(" "));
      return (!group.value || repo.group === group.value) &&
        (!language.value || repo.lang === language.value) &&
        words.every((word) => search.includes(word));
    });
    const display = matches.slice(0, limit);
    const rows = display.map((repo) => {
      const row = document.createElement("tr");
      const heading = document.createElement("th");
      heading.scope = "row";
      const link = document.createElement("a");
      link.href = repo.url;
      link.textContent = repo.name;
      heading.append(link);
      row.append(heading);
      for (const value of [repo.group, repo.lang, repo.license, repo.push?.slice(0, 10)]) {
        const cell = document.createElement("td");
        cell.textContent = value || "Non renseigné";
        row.append(cell);
      }
      return row;
    });
    byId("results").replaceChildren(...rows);
    byId("status").textContent = display.length + " affichés · " + matches.length +
      " résultats sur " + repositories.length + " · relevé du " + report.date;
    more.hidden = limit >= matches.length;
  }

  function reset() {
    limit = pageSize;
    render();
  }

  query.addEventListener("input", reset);
  group.addEventListener("change", reset);
  language.addEventListener("change", reset);
  more.addEventListener("click", () => {
    limit += pageSize;
    render();
  });
  render();
}

start().catch(() => {
  byId("status").textContent = "Les métadonnées sont indisponibles.";
});
