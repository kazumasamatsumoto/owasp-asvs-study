"""Lab 122: 退会した人の番号 — ここを修正してください。"""

# ❌ いちばん後ろの会員が消えると、その番号が、次の人にまた使われる
MEMBERS = "CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT)"


def leave(db, member_id):
    """退会の手続き"""
    with db:
        db.execute("DELETE FROM members WHERE id = ?", (member_id,))  # ❌ 消すのは、名簿の行だけ
