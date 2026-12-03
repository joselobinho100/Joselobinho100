"""Interface graphique de l'inventaire de fichiers JNM."""
import sys
import tkinter as tk
from pathlib import Path
from tkinter import filedialog, ttk

from file_inventory import inventory


def main(self_test=False):
    root = tk.Tk()
    if self_test:
        root.withdraw()
    root.title("JNM File Manager")
    root.geometry("720x470")
    controls = ttk.Frame(root, padding=12)
    controls.pack(fill="x")
    folder = tk.StringVar(value=str(Path.cwd()))
    query = tk.StringVar()
    status = tk.StringVar()
    ttk.Entry(controls, textvariable=folder).pack(fill="x")
    table = ttk.Treeview(root, columns=("name", "category", "size"), show="headings")
    for field, title in (("name", "Nom"), ("category", "Catégorie"), ("size", "Octets")):
        table.heading(field, text=title)

    def refresh():
        try:
            records = inventory(folder.get(), query.get())
        except OSError as exc:
            status.set(str(exc))
            return
        table.delete(*table.get_children())
        for record in records:
            table.insert("", "end", values=(record["name"], record["category"], record["bytes"]))
        status.set(f"{len(records)} fichier(s)")

    def browse():
        chosen = filedialog.askdirectory()
        if chosen:
            folder.set(chosen)
            refresh()

    ttk.Button(controls, text="Choisir le dossier", command=browse).pack(anchor="w", pady=6)
    ttk.Label(controls, text="Filtrer par nom").pack(anchor="w")
    search = ttk.Entry(controls, textvariable=query)
    search.pack(fill="x")
    search.bind("<Return>", lambda event: refresh())
    ttk.Button(controls, text="Actualiser", command=refresh).pack(anchor="w", pady=6)
    table.pack(fill="both", expand=True, padx=12)
    ttk.Label(root, textvariable=status, padding=12).pack(anchor="w")
    refresh()
    if self_test:
        root.update_idletasks()
        root.destroy()
        return
    root.mainloop()


if __name__ == "__main__":
    main(self_test=sys.argv[1:] == ["--self-test"])
