"""Lab 122: 退会した人の番号 — 惜しい直し方（日記も消すが、番号とログインの印はそのまま）。"""

MEMBERS = "CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT)"


def leave(db, member_id):
    """退会の手続き"""
    with db:
        db.execute("DELETE FROM diary WHERE member_id = ?", (member_id,))
        db.execute("DELETE FROM members WHERE id = ?", (member_id,))
