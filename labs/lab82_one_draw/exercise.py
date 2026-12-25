"""Lab 82: 1 人 1 回のはずのくじ — ここを修正してください。"""
import sqlite3  # noqa: F401  （直すときに使えます）

from _box import take_ticket


def draw(db, member: str, cookies: dict) -> tuple[int, str, dict]:
    """ログイン中の会員がくじを引く。返事の番号・結果・渡す Cookie を返す。"""
    # ❌ 引いたかどうかを、お客さんのブラウザにある Cookie だけで見ている
    if cookies.get("drawn") == "yes":
        return 403, "もう引きました", {}
    return 200, take_ticket(db, member), {"drawn": "yes"}
