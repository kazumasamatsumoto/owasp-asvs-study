"""Lab 157: 「ジョーカー」 — ここを修正してください。"""


def claim(db, code, who):
    """受け取りコードのチケットを、その人のものにする"""
    row = db.execute(
        "SELECT id, seat FROM tickets"
        " WHERE code LIKE ? AND owner IS NULL",  # ❌
        (code,)).fetchone()
    if row is None:
        raise ValueError("コードが違います")
    db.execute("UPDATE tickets SET owner = ? WHERE id = ?", (who, row[0]))
    return row[1]
