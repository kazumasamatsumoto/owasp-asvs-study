"""Lab 119: 返ってこないペン — ここを修正してください。"""
from datetime import date


def reserve(pool, form):
    """予約を 1 件入れる（pool は、データベースへの接続 10 本の置き場）"""
    db = pool.get(timeout=3)  # 1 本借りる。無ければ、3 秒待つ
    day = date(2027, form["month"], form["day"])  # ❌ 2 月 30 日だと、ここでエラー。下へ進まない
    db.execute("INSERT INTO visits VALUES (?, ?)", (form["name"], str(day)))
    pool.put(db)  # 返す
    return f"{day.month} 月 {day.day} 日に、予約しました"
