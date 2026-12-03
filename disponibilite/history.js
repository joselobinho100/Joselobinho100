"use strict";

const byId = (id) => document.getElementById(id);
const source = "https://raw.githubusercontent.com/joselobinho100/Joselobinho100/main/disponibilite/history.json";
const date = new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "short" });

function node(tag, value) {
  const item = document.createElement(tag);
  item.textContent = value;
  return item;
}

async function start() {
  const response = await fetch(source, { cache: "no-store" });
  if (!response.ok) throw new Error("Historique indisponible");
  const history = await response.json();
  const names = [...new Set(history.flatMap((check) => Object.keys(check.pages)))];

  function render() {
    const cutoff = Date.now() - Number(byId("window").value) * 86400000;
    const available = history.filter((check) => Date.parse(check.timestamp) >= cutoff);
    const cards = names.map((name) => {
      const checks = available.filter((check) => check.pages[name]);
      const successes = checks.filter((check) => {
        const { status } = check.pages[name];
        return status >= 200 && status < 300;
      }).length;
      const card = document.createElement("article");
      const details = document.createElement("details");
      const list = document.createElement("ul");
      for (const check of checks.slice(-8).reverse()) {
        const sample = check.pages[name];
        const state = sample.status === null ? "Erreur réseau" : "HTTP " + sample.status;
        list.append(node("li", date.format(new Date(check.timestamp)) + " · " + state + " · " + sample.ms + " ms"));
      }
      details.append(node("summary", "Derniers relevés"), list);
      card.append(node("h3", name), node("strong", checks.length ? Math.round(successes * 100 / checks.length) + " %" : "—"),
        node("p", successes + " / " + checks.length + " réponses 2xx"));
      if (checks.length) card.append(details);
      return card;
    });
    byId("services").replaceChildren(...cards);
    byId("status").textContent = available.length + " relevé(s) sur la période";
  }

  byId("window").addEventListener("change", render);
  render();
}

start().catch(() => {
  byId("status").textContent = "Les relevés ne sont pas accessibles pour le moment.";
});
