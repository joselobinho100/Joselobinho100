"""Rapproche deux CSV UTF-8 ou classeurs Excel par identifiant et exporte les écarts."""
import argparse
import csv
from itertools import chain
from collections import defaultdict
from pathlib import Path
from zipfile import BadZipFile, ZipFile


def read_rows(path):
    if path.stat().st_size > 5_000_000:
        raise ValueError(f"{path.name} dépasse 5 Mo.")
    if path.suffix.lower() == ".xlsx":
        with ZipFile(path) as archive:
            entries = archive.infolist()
            if len(entries) > 1000 or sum(entry.file_size for entry in entries) > 20_000_000:
                raise ValueError(f"{path.name} dépasse les limites de lecture de classeur.")
        from openpyxl import load_workbook
        workbook = load_workbook(path, read_only=True, keep_links=False, data_only=True)
        try:
            sheet = workbook.worksheets[0]
            if sheet.max_row is None or sheet.max_row > 10001 or sheet.max_column is None or sheet.max_column > 100:
                raise ValueError("Feuille non bornée ou trop grande (10 001 lignes, 100 colonnes).")
            return [["" if cell is None else str(cell) for cell in row] for row in sheet.values]
        finally:
            workbook.close()
    if path.suffix.lower() != ".csv":
        raise ValueError("Les fichiers doivent être au format CSV ou XLSX.")
    with path.open(encoding="utf-8-sig", newline="") as file:
        sample = file.read(4096)
        file.seek(0)
        if not sample:
            raise ValueError(f"{path.name} est vide.")
        try:
            dialect = csv.Sniffer().sniff(sample, delimiters=",;\t")
        except csv.Error:
            dialect = csv.excel
        return list(csv.reader(file, dialect, strict=True))


def index_table(rows, key):
    if not rows:
        raise ValueError("En-têtes absents.")
    header = [value.strip() for value in rows[0]]
    if any(not value for value in header) or len(set(header)) != len(header) or key not in header:
        raise ValueError("En-têtes invalides ou colonne identifiante absente.")
    result = defaultdict(list)
    for number, row in enumerate(rows[1:], 2):
        if not any(row):
            continue
        if len(row) != len(header):
            raise ValueError(f"Ligne {number} : nombre de cellules inattendu.")
        record = dict(zip(header, row))
        identifier = record[key].strip()
        if not identifier:
            raise ValueError(f"Ligne {number} : identifiant vide.")
        result[identifier].append(record)
    return header, result


def compare(left, right, key):
    left_header, left_rows = index_table(left, key)
    right_header, right_rows = index_table(right, key)
    columns = dict.fromkeys([*left_header, *right_header])
    for name in columns:
        if name not in left_header:
            yield ("colonne absente de la référence", "", name, "", "")
        if name not in right_header:
            yield ("colonne absente de la comparaison", "", name, "", "")
    for identifier in dict.fromkeys([*left_rows, *right_rows]):
        reference = left_rows.get(identifier, [])
        other = right_rows.get(identifier, [])
        if len(reference) > 1 or len(other) > 1:
            yield ("doublon", identifier, "", str(len(reference)), str(len(other)))
        elif not reference or not other:
            side = "comparaison" if reference else "référence"
            yield (f"absent de la {side}", identifier, "", "", "")
        else:
            for field in left_header:
                if field != key and field in other[0] and reference[0][field] != other[0][field]:
                    yield ("valeur différente", identifier, field, reference[0][field], other[0][field])


def spreadsheet_text(value):
    return "'" + value if value.startswith(("\r", "\t", "\n")) or value.lstrip().startswith(("=", "+", "-", "@")) else value


HEADERS = ("statut", "identifiant", "champ", "référence", "comparaison")


def write_report(path, rows):
    extension = path.suffix.lower()
    if extension == ".xlsx":
        from openpyxl import Workbook
        from openpyxl.cell import WriteOnlyCell

        workbook = Workbook(write_only=True)
        try:
            with path.open("xb") as file:
                sheet = workbook.create_sheet("Écarts")
                sheet.freeze_panes = "A2"
                for row in chain((HEADERS,), rows):
                    cells = [WriteOnlyCell(sheet, value) for value in row]
                    for cell in cells:
                        cell.data_type = "s"
                    sheet.append(cells)
                workbook.save(file)
        finally:
            workbook.close()
    elif extension == ".csv":
        with path.open("x", encoding="utf-8-sig", newline="") as file:
            writer = csv.writer(file, delimiter=";")
            writer.writerow(HEADERS)
            writer.writerows(map(spreadsheet_text, row) for row in rows)
    else:
        raise ValueError("Le rapport doit porter l’extension .csv ou .xlsx.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("reference", type=Path)
    parser.add_argument("comparaison", type=Path)
    parser.add_argument("rapport", type=Path)
    parser.add_argument("--cle", default="id")
    args = parser.parse_args()
    try:
        rows = list(compare(read_rows(args.reference), read_rows(args.comparaison), args.cle))
        write_report(args.rapport, rows)
    except ModuleNotFoundError:
        parser.error("Installez openpyxl pour lire ou écrire les fichiers XLSX. Le CSV fonctionne sans dépendance.")
    except (OSError, ValueError, csv.Error, BadZipFile) as error:
        parser.error(str(error))
    print(f"{len(rows)} écart(s) : {args.rapport}")


if __name__ == "__main__":
    main()
