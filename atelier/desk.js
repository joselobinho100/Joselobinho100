"use strict";

const note = document.getElementById("scratch");
const feedback = document.getElementById("feedback");
const key = "jnm.desk.note.v1";

try {
  note.value = localStorage.getItem(key) ?? "";
} catch {
  feedback.textContent = "Le stockage local est indisponible. Vous pouvez exporter votre brouillon.";
}

document.getElementById("save").addEventListener("click", () => {
  try {
    localStorage.setItem(key, note.value);
    feedback.textContent = "Brouillon enregistré dans ce navigateur.";
  } catch {
    feedback.textContent = "Enregistrement impossible. Utilisez l’export TXT.";
  }
});

document.getElementById("download").addEventListener("click", () => {
  const blob = new Blob([note.value], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "note-jnm.txt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  feedback.textContent = "Export TXT demandé.";
});
