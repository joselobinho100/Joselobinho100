"""Persistance locale des événements par agent et par mission."""
import sqlite3

STATES = {"idle", "working", "waiting", "done", "error"}


def connect(path):
    connection = sqlite3.connect(path)
    connection.row_factory = sqlite3.Row
    connection.execute("""
        CREATE TABLE IF NOT EXISTS events (
            sequence INTEGER PRIMARY KEY,
            mission TEXT NOT NULL,
            agent TEXT NOT NULL,
            parent TEXT,
            state TEXT NOT NULL,
            message TEXT NOT NULL
        )
    """)
    return connection


def record(connection, event):
    clean = {}
    for field, limit in (("mission", 80), ("agent", 60), ("message", 500)):
        value = event.get(field)
        if not isinstance(value, str) or not value.strip() or len(value) > limit:
            raise ValueError(f"Champ invalide : {field}")
        clean[field] = value
    parent = event.get("parent")
    if parent is not None and (
        not isinstance(parent, str) or not parent.strip() or
        len(parent) > 60 or parent == clean["agent"]
    ):
        raise ValueError("Parent invalide")
    state = event.get("state")
    if not isinstance(state, str) or state not in STATES:
        raise ValueError("État invalide")
    with connection:
        connection.execute("""
            INSERT INTO events (mission, agent, parent, state, message)
            VALUES (?, ?, ?, ?, ?)
        """, (clean["mission"], clean["agent"], parent, state, clean["message"]))


def history(connection, mission, limit=2000):
    rows = connection.execute("""
        SELECT * FROM (SELECT * FROM events WHERE mission = ?
        ORDER BY sequence DESC LIMIT ?) ORDER BY sequence
    """, (mission, limit))
    return [dict(row) for row in rows]

def history_since(connection, mission, after, limit=2000):
    """Return a mission's next events, preserving SQLite sequence order."""
    rows = connection.execute("""
        SELECT * FROM events WHERE mission = ? AND sequence > ?
        ORDER BY sequence LIMIT ?
    """, (mission, after, limit))
    return [dict(row) for row in rows]
