"use strict";

const states = new Map([
  ["idle", "Au repos"], ["working", "En cours"], ["waiting", "En attente"],
  ["done", "Terminé"], ["error", "Erreur"],
]);
const demonstration = [
  {
    "agent": "Coordination",
    "state": "working",
    "message": "Découpe la mission de documentation."
  },
  {
    "agent": "Code",
    "state": "working",
    "message": "Prépare la structure du guide."
  },
  {
    "agent": "Relecture",
    "state": "waiting",
    "message": "Attend la première version."
  },
  {
    "agent": "Code",
    "state": "done",
    "message": "Le guide est prêt à relire."
  },
  {
    "agent": "Relecture",
    "state": "working",
    "message": "Vérifie les exemples et les liens."
  },
  {
    "agent": "Relecture",
    "state": "done",
    "message": "Les exemples et liens sont validés."
  },
  {
    "agent": "Coordination",
    "state": "done",
    "message": "Clôture la mission."
  }
];
const element = (id) => document.getElementById(id);
let events = demonstration;
let position = 0;
let selected = "";
let timer;

function validate(records) {
  if (!Array.isArray(records) || records.length < 1 || records.length > 2000) {
    throw new Error("Le journal doit contenir de 1 à 2 000 événements.");
  }
  for (const [index, event] of records.entries()) {
    if (!event || typeof event.agent !== "string" || !event.agent.trim() ||
        event.agent.length > 60 || !states.has(event.state) ||
        (event.parent != null && (typeof event.parent !== "string" || event.parent.length > 60 || !event.parent.trim() || event.parent === event.agent)) ||
        typeof event.message !== "string" || event.message.length > 500) {
      throw new Error("Événement invalide à la ligne du journal " + (index + 1) + ".");
    }
  }
  if (new Set(records.map(({agent}) => agent)).size > 40) {
    throw new Error("Le bureau accepte jusqu’à 40 agents.");
  }
  return records;
}

function stop() {
  clearInterval(timer);
  timer = undefined;
  element("play").textContent = "Lecture";
  element("play").setAttribute("aria-pressed", "false");
}

function updateJournal(latest) {
  const active = latest.get(selected);
  element("focus").textContent = selected
    ? selected + " · " + (active ? states.get(active.state) : "Au repos")
    : "Sélectionne un poste pour filtrer le journal.";
  const entries = events.slice(0, position)
    .filter((event) => !selected || event.agent === selected).reverse().slice(0, 20);
  element("journal").replaceChildren(...entries.map((event) => {
    const item = document.createElement("li");
    item.textContent = event.agent + " · " + event.message;
    return item;
  }));
}

function draw() {
  const latest = new Map();
  for (const event of events.slice(0, position)) latest.set(event.agent, event);
  for (const desk of element("desks").children) {
    const state = latest.get(desk.dataset.agent)?.state ?? "idle";
    desk.dataset.state = state;
    const parent = latest.get(desk.dataset.agent)?.parent;
    desk.lastElementChild.textContent = states.get(state) + (parent ? " · Sous-agent de " + parent : "");
    desk.setAttribute("aria-pressed", String(selected === desk.dataset.agent));
  }
  updateJournal(latest);
  element("step").textContent = "Événement " + position + " / " + events.length;
  element("back").disabled = position === 0;
  element("next").disabled = position === events.length;
}

function load(records, source) {
  stop();
  events = records;
  selected = "";
  position = 0;
  element("source").textContent = source;
  const desks = [...new Set(events.map(({agent}) => agent))].map((agent) => {
    const desk = document.createElement("button");
    desk.type = "button";
    desk.className = "desk";
    desk.dataset.agent = agent;
    const name = document.createElement("strong");
    name.textContent = agent;
    const avatar = document.createElement("div");
    avatar.className = "agent-avatar";
    avatar.setAttribute("aria-hidden", "true");
    const scene = document.createElement("div");
    scene.className = "desk-scene";
    scene.setAttribute("aria-hidden", "true");
    const table = document.createElement("div");
    table.className = "iso-table";
    const monitor = document.createElement("div");
    monitor.className = "iso-monitor";
    const chair = document.createElement("div");
    chair.className = "iso-chair";
    scene.append(table, monitor, chair, avatar);
    desk.append(scene, name, document.createElement("span"));
    desk.addEventListener("click", () => {
      selected = selected === agent ? "" : agent;
      draw();
    });
    return desk;
  });
  element("desks").replaceChildren(...desks);
  draw();
}

function advance() {
  position = Math.min(events.length, position + 1);
  if (position === events.length) stop();
  draw();
}

element("next").addEventListener("click", advance);
element("back").addEventListener("click", () => { stop(); position--; draw(); });
element("restart").addEventListener("click", () => { stop(); position = 0; draw(); });
element("play").addEventListener("click", () => {
  if (timer !== undefined) { stop(); return; }
  if (events.length === 0) return;
  if (position === events.length) { position = 0; draw(); }
  element("play").textContent = "Pause";
  element("play").setAttribute("aria-pressed", "true");
  timer = setInterval(advance, 1250);
});

let importVersion = 0;
element("import").addEventListener("change", async (event) => {
  const version = ++importVersion;
  const file = event.target.files[0];
  if (!file) return;
  try {
    if (file.size > 2000000) throw new Error("Le fichier dépasse 2 Mo.");
    const records = validate(JSON.parse(await file.text()));
    if (version !== importVersion) return;
    load(records, "Journal importé");
    element("feedback").textContent = records.length + " événements importés.";
  } catch (error) {
    if (version === importVersion) {
      element("feedback").textContent = error instanceof SyntaxError
        ? "Le fichier ne contient pas de JSON valide." : error.message;
    }
  }
});
element("demo").addEventListener("click", () => {
  importVersion++;
  element("import").value = "";
  element("feedback").textContent = "";
  load(demonstration, "Démonstration");
});
load(demonstration, "Démonstration");

if (["localhost", "127.0.0.1"].includes(location.hostname) &&
    new URLSearchParams(location.search).get("direct") === "1") {
  const mission = new URLSearchParams(location.search).get("mission");
  let cursor;
  let live = true;
  let disconnected = false;
  element("demo").addEventListener("click", () => { live = false; });
  element("import").addEventListener("change", () => { live = false; });

  async function refresh() {
    try {
      const url = new URL("live.json", location.href);
      if (mission) url.searchParams.set("mission", mission);
      if (cursor !== undefined) url.searchParams.set("after", cursor);
      const response = await fetch(url, {cache: "no-store", signal: AbortSignal.timeout(6000)});
      if (!response.ok) throw new Error("Serveur indisponible");
      const records = await response.json();
      if (!live) return;

      let nextCursor = cursor ?? 0;
      for (const record of records) {
        if (!Number.isSafeInteger(record.sequence) || record.sequence <= nextCursor) {
          throw new Error("Séquence du journal invalide");
        }
        nextCursor = record.sequence;
      }
      if (cursor === undefined || records.length > 0) {
        const previous = cursor === undefined ? [] : events;
        const batch = records.length ? validate(records) : [];
        const activeDesk = selected;
        load([...previous, ...batch].slice(-2000), mission ? "Direct · " + mission : "Direct local");
        selected = events.some(({agent}) => agent === activeDesk) ? activeDesk : "";
        position = events.length;
        draw();
      }
      cursor = nextCursor;
      if (disconnected || records.length || !element("feedback").textContent) {
        element("feedback").textContent = (disconnected ? "Connexion rétablie" : "Connecté") +
          " · Séquence " + cursor;
      }
      disconnected = false;
    } catch {
      disconnected = true;
      if (live) element("feedback").textContent =
        "Connexion au journal interrompue. Le bureau réessaie automatiquement.";
    } finally {
      if (live) setTimeout(refresh, 2000);
    }
  }

  refresh();
}
