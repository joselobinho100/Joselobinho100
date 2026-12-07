import assert from "node:assert/strict";
import { test } from "node:test";
import { compareTables, exportCsv, readTable } from "./csv.mjs";

test("lit les champs multilignes, accents et guillemets échappés", () => {
  const { rows } = readTable('\uFEFFid;notes\r\n1;"un; ""deux""\ntrois"\r\n', "id");
  assert.equal(rows[0].get("notes"), 'un; "deux"\ntrois');
});

test("distingue doublons, absences et valeurs différentes", () => {
  const a = readTable("id,montant\nA,10\nB,20\nC,10\nC,10", "id");
  const b = readTable("id;montant\nA;15\nC;10\nD;5", "id");
  assert.deepEqual(compareTables(a, b, "id").map(row => row.slice(0, 2)), [
    ["valeur différente", "A"], ["absent de la comparaison", "B"],
    ["doublon", "C"], ["absent de la référence", "D"],
  ]);
});

test("protège le rapport ouvert dans un tableur", () => {
  assert.match(exportCsv([["écart", "A", "note", "=1+1", ""]]), /"'=1\+1"/);
});

test("rejette les lignes et en-têtes invalides", () => {
  assert.throws(() => readTable("id,id\n1,2", "id"), /en-têtes/);
  assert.throws(() => readTable("id,nom\n1", "id"), /nombre de cellules/);
});
