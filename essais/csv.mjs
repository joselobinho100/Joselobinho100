function readRows(text, separator) {
  const rows = [];
  let row = [];
  let cell = "";
  let state = "start";
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (state === "quoted") {
      if (char === '"' && text[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else if (char === '"') {
        state = "closed";
      } else {
        cell += char;
      }
    } else if (char === separator || char === "\n" || char === "\r") {
      row.push(cell);
      cell = "";
      state = "start";
      if (char !== separator) {
        if (char === "\r" && text[index + 1] === "\n") index += 1;
        if (row.length > 1 || row[0] !== "") rows.push(row);
        row = [];
      }
    } else if (char === '"' && state === "start") {
      state = "quoted";
    } else if (char === '"' || state === "closed") {
      throw new Error("Guillemets CSV mal placés.");
    } else {
      cell += char;
      state = "plain";
    }
  }
  if (state === "quoted") throw new Error("Une cellule entre guillemets est incomplète.");
  if (row.length || state !== "start") rows.push([...row, cell]);
  return rows;
}

export function readTable(text, key) {
  text = text.replace(/^\uFEFF/, "");
  for (const separator of [",", ";", "\t"]) {
    let rows;
    try {
      rows = readRows(text, separator);
    } catch {
      continue;
    }
    const header = rows[0]?.map(value => value.trim());
    if (!header?.includes(key)) continue;
    if (header.some(value => !value) || new Set(header).size !== header.length) {
      throw new Error("Les en-têtes doivent être uniques et renseignés.");
    }
    return {
      header,
      rows: rows.slice(1).map((cells, index) => {
        if (cells.length !== header.length) throw new Error(`Ligne ${index + 2} : nombre de cellules inattendu.`);
        const row = new Map(header.map((name, column) => [name, cells[column]]));
        const id = row.get(key).trim();
        if (!id) throw new Error(`Ligne ${index + 2} : identifiant vide.`);
        row.set(key, id);
        return row;
      }),
    };
  }
  throw new Error(`CSV illisible ou colonne « ${key} » introuvable.`);
}

function indexRows(rows, key) {
  const index = new Map();
  for (const row of rows) {
    const id = row.get(key);
    if (!index.has(id)) index.set(id, []);
    index.get(id).push(row);
  }
  return index;
}

export function compareTables(left, right, key) {
  const a = indexRows(left.rows, key);
  const b = indexRows(right.rows, key);
  const results = [];
  const columns = [...new Set([...left.header, ...right.header])].filter(name => name !== key);
  for (const name of columns) {
    if (!left.header.includes(name)) results.push(["colonne absente de la référence", "", name, "", ""]);
    if (!right.header.includes(name)) results.push(["colonne absente de la comparaison", "", name, "", ""]);
  }
  for (const id of new Set([...a.keys(), ...b.keys()])) {
    const ref = a.get(id) ?? [];
    const other = b.get(id) ?? [];
    if (ref.length > 1 || other.length > 1) {
      results.push(["doublon", id, "", String(ref.length), String(other.length)]);
    } else if (!ref.length || !other.length) {
      results.push([ref.length ? "absent de la comparaison" : "absent de la référence", id, "", "", ""]);
    } else {
      for (const name of columns) {
        if (ref[0].has(name) && other[0].has(name) && ref[0].get(name) !== other[0].get(name)) {
          results.push(["valeur différente", id, name, ref[0].get(name), other[0].get(name)]);
        }
      }
    }
  }
  return results;
}

export function exportCsv(results) {
  const escape = value => {
    const safe = /^[\s]*[=+@-]|^[\t\r\n]/u.test(value) ? "'" + value : value;
    return '"' + safe.replaceAll('"', '""') + '"';
  };
  return "\uFEFF" + [["statut", "identifiant", "champ", "référence", "comparaison"], ...results]
    .map(row => row.map(escape).join(";")).join("\r\n") + "\r\n";
}
