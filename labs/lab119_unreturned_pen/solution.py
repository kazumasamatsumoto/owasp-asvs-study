"""Lab 119: 返ってこないペン — 模範解答。"""
from datetime import date


def reserve(pool, form):
    """予約を 1 件入れる（pool は、データベースへの接続 10 本の置き場）"""
    day = date(2027, form["month"], form["day"])  # ✅ 借りる前に、日付を確かめる
    db = pool.get(timeout=3)
    try:
        db.execute("INSERT INTO visits VALUES (?, ?)", (form["name"], str(day)))
    finally:  # ✅ うまくいっても、エラーでも、必ずここを通る
        pool.put(db)
    return f"{day.month} 月 {day.day} 日に、予約しました"
