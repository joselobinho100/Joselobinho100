"use strict";

const form = document.getElementById("gallery-filters");
const search = document.getElementById("gallery-query");
const level = document.getElementById("gallery-level");
const certificate = document.getElementById("gallery-certificate");
const results = document.getElementById("gallery-results");
const groups = Array.from(document.querySelectorAll(".collection"));
const normalize = (text) => text.normalize("NFD")
  .replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

const collections = groups.map((group) => ({
  group,
  cards: Array.from(group.querySelectorAll(".award"), (card) => ({
    card,
    searchable: normalize(group.querySelector("h2").textContent + " " + card.textContent),
    certified: Boolean(card.querySelector('a[href^="attestations/"]')),
  })),
}));
const total = collections.reduce((sum, {cards}) => sum + cards.length, 0);

function update() {
  const words = normalize(search.value).split(/\s+/).filter(Boolean);
  let count = 0;
  for (const {group, cards} of collections) {
    let groupCount = 0;
    for (const {card, searchable, certified} of cards) {
      const shown = words.every((word) => searchable.includes(word)) &&
        (!level.value || card.classList.contains(level.value)) &&
        (!certificate.checked || certified);
      card.hidden = !shown;
      groupCount += Number(shown);
    }
    group.hidden = groupCount === 0;
    count += groupCount;
  }
  results.textContent = count
    ? count + " trophée" + (count > 1 ? "s" : "") + " sur " + total
    : "Aucun trophée ne correspond. Essaie une autre recherche ou réinitialise les filtres.";
}

form.addEventListener("submit", (event) => event.preventDefault());
form.addEventListener("input", update);
form.addEventListener("reset", () => requestAnimationFrame(update));

for (const link of document.querySelectorAll(".collection-nav a")) {
  link.addEventListener("click", () => {
    const target = document.getElementById(link.hash.slice(1));
    if (target?.hidden) {
      form.reset();
      update();
    }
  });
}

const motion = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
for (const stage of document.querySelectorAll(".trophy-stage")) {
  stage.addEventListener("pointermove", (event) => {
    if (!motion.matches) return;
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    stage.style.setProperty("--tilt-x", (-y * 18).toFixed(2) + "deg");
    stage.style.setProperty("--tilt-y", (x * 26).toFixed(2) + "deg");
  });
  stage.addEventListener("pointerleave", () => {
    stage.style.removeProperty("--tilt-x");
    stage.style.removeProperty("--tilt-y");
  });
}

form.hidden = false;
update();
