"""Lab 122: 退会した人の番号 — 模範解答。"""

# ✅ 一度使った番号は、二度と使わない
MEMBERS = "CREATE TABLE members (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT)"


def leave(db, member_id):
    """退会の手続き"""
    with db:  # ✅ 番号に結び付いたものを、全部まとめて消す
        db.execute("DELETE FROM logins WHERE member_id = ?", (member_id,))
        db.execute("DELETE FROM diary WHERE member_id = ?", (member_id,))
        db.execute("DELETE FROM members WHERE id = ?", (member_id,))
