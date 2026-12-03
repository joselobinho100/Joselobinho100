"use strict";

const byId = (id) => document.getElementById(id);
const pages = [
  ["Portail", "../"], ["Bureau des agents", "../bureau/"],
  ["Comparateur", "../benchmark/"], ["Catalogue", "../catalogue/"],
  ["Code Visualizer", "../visualiseur/"], ["Bureau web", "../atelier/"],
];

async function probePages() {
  const button = byId("refresh");
  button.disabled = true;
  byId("probe-status").textContent = "Vérification en cours…";
  const checks = await Promise.all(pages.map(async ([name, path]) => {
    const row = document.createElement("li");
    const link = document.createElement("a");
    link.textContent = name;
    link.href = path;
    let status;
    try {
      const response = await fetch(path, { method: "HEAD", cache: "no-store", signal: AbortSignal.timeout(7000) });
      status = response.ok ? "Disponible" : "HTTP " + response.status;
    } catch {
      status = "Vérification indisponible depuis ce navigateur";
    }
    row.append(link, " · " + status);
    return row;
  }));
  byId("endpoints").replaceChildren(...checks);
  byId("probe-status").textContent = "Dernière vérification locale à " + new Date().toLocaleTimeString("fr-FR");
  button.disabled = false;
}

async function loadPeople() {
  const status = byId("github-status");
  status.textContent = "Chargement de la liste publique…";
  try {
    const response = await fetch("https://api.github.com/repos/joselobinho100/Joselobinho100/contributors?per_page=24", {
      signal: AbortSignal.timeout(7000),
    });
    if (!response.ok) throw new Error("Liste indisponible");
    const people = await response.json();
    const cards = people.filter(({ type }) => type === "User").map(({ login, id }) => {
      const row = document.createElement("li");
      const link = document.createElement("a");
      link.href = "https://github.com/" + encodeURIComponent(login);
      const avatar = document.createElement("img");
      avatar.src = "https://avatars.githubusercontent.com/u/" + encodeURIComponent(id) + "?s=80";
      avatar.width = 40;
      avatar.height = 40;
      avatar.alt = "";
      avatar.loading = "lazy";
      link.append(avatar, login);
      row.append(link);
      return row;
    });
    byId("people").replaceChildren(...cards);
    status.textContent = cards.length ? "Source : API publique GitHub, première page des résultats." : "Aucun compte contributeur affiché.";
  } catch {
    status.textContent = "La liste publique est indisponible. L’historique GitHub est accessible ci-dessous.";
  }
}

byId("refresh").addEventListener("click", probePages);
probePages();
loadPeople();
