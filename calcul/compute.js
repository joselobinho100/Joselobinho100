"use strict";

// Encodage de popcount.wat. Le module expose le comptage des bits d'un entier i32.
const moduleBytes = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 6, 1, 96, 1, 127, 1, 127, 3, 2, 1, 0, 7, 9, 1, 5, 99, 111, 117, 110, 116, 0, 0, 10, 7, 1, 5, 0, 32, 0, 105, 11]);
const byId = (id) => document.getElementById(id);

function countJS(value) {
  let bits = value >>> 0;
  let count = 0;
  while (bits !== 0) {
    bits = (bits & (bits - 1)) >>> 0;
    count++;
  }
  return count;
}

function measure(count, values) {
  let total = 0;
  const start = performance.now();
  for (const value of values) total += count(value);
  return { total, milliseconds: performance.now() - start };
}

async function start() {
  const { instance } = await WebAssembly.instantiate(moduleBytes);
  const variants = [["JavaScript", countJS], ["WebAssembly", instance.exports.count]];
  const values = Uint32Array.from({ length: 100000 }, (_, i) => Math.imul(i + 1, 2654435761));
  byId("status").textContent = "Module prêt.";
  byId("run").disabled = false;
  byId("compute").addEventListener("submit", (event) => {
    event.preventDefault();
    const value = byId("value").valueAsNumber;
    if (!Number.isInteger(value) || value < 0 || value > 4294967295) return;
    const results = variants.map(([label, count]) => ({label, bits: count(value), ...measure(count, values)}));
    const rows = results.map(({label, bits, total, milliseconds}) => {
      const row = document.createElement("tr");
      for (const cellValue of [label, bits, total, milliseconds.toFixed(2) + " ms"]) {
        const cell = document.createElement("td");
        cell.textContent = cellValue;
        row.append(cell);
      }
      return row;
    });
    byId("metrics").replaceChildren(...rows);
    byId("results").hidden = false;
    const agree = results[0].bits === results[1].bits && results[0].total === results[1].total;
    byId("status").textContent = agree ? "Les deux implémentations donnent les mêmes résultats." : "Écart détecté.";
  });
}

start().catch(() => {
  byId("status").textContent = "WebAssembly est indisponible dans cet environnement.";
});
