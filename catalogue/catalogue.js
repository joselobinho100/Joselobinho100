"use strict";

const byId = (id) => document.getElementById(id);
const normalize = (value) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
function node(tag, value) {
  const item = document.createElement(tag);
  item.textContent = value;
  return item;
}

async function start() {
  const response = await fetch("projects.json");
  if (!response.ok) throw new Error("Catalogue indisponible");
  const projects = await response.json();
  const group = byId("group");
  const division = byId("division");
  const collection = byId("collection");
  const level = byId("level");
  const query = byId("query");
  for (const [select, key] of [[group, "group"], [division, "division"], [collection, "collection"]]) {
    const values = [...new Set(projects.map((project) => project[key]))].sort();
    for (const value of values) select.add(new Option(value, value));
  }

  function render() {
    const words = normalize(query.value).trim().split(/\s+/);
    const matches = projects.filter((project) => {
      const searchable = normalize([project.title, project.division, project.next, project.track].join(" "));
      return (!group.value || group.value === project.group) &&
        (!division.value || division.value === project.division) &&
        (!collection.value || collection.value === project.collection) &&
        (!level.value || Number(level.value) === project.level) &&
        words.every((word) => searchable.includes(word));
    });
    const cards = matches.map((project) => {
      const card = document.createElement("article");
      const meta = node("p", project.division + " · L" + project.level);
      meta.className = "meta";
      const details = document.createElement("details");
      details.append(node("summary", "Critère de validation"), node("p", project.acceptance));
      card.append(meta, node("h3", project.title), node("p", project.track + " · " + project.state),
        node("p", project.next), details);
      if (project.url) {
        const link = node("a", "Ouvrir la réalisation publiée");
        link.href = project.url;
        card.append(link);
      }
      return card;
    });
    byId("projects").replaceChildren(...cards);
    byId("status").textContent = matches.length + " / " + projects.length + " projets";
  }

  query.addEventListener("input", render);
  for (const select of [group, division, level, collection]) select.addEventListener("change", render);
  render();
}

start().catch(() => {
  byId("status").textContent = "Le catalogue est indisponible. Le lien JSON reste accessible en bas de page.";
});
