"use strict";

const byId = (id) => document.getElementById(id);
const form = byId("checker");
const status = byId("status");
const actual = byId("actual");
const submit = byId("submit");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const file = byId("file").files[0];
  const expected = byId("expected").value.trim().match(/^([a-f0-9]{64})(?:[ \t]+[^\r\n]+)?$/i);
  actual.value = "";
  if (!file || !expected) {
    status.textContent = "Choisissez un fichier et saisissez une empreinte SHA‑256 valide.";
    return;
  }
  if (file.size > 256 * 1024 * 1024) {
    status.textContent = "Ce vérificateur accepte les fichiers jusqu’à 256 Mio.";
    return;
  }
  status.textContent = "Calcul en cours…";
  submit.disabled = true;
  try {
    const bytes = await file.arrayBuffer();
    const hash = await crypto.subtle.digest("SHA-256", bytes);
    const hex = Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, "0")).join("");
    actual.value = hex;
    status.textContent = hex === expected[1].toLowerCase() ? "Empreinte conforme." : "Empreinte différente.";
  } catch {
    status.textContent = "Impossible de calculer l’empreinte dans ce navigateur.";
  } finally {
    submit.disabled = false;
  }
});
