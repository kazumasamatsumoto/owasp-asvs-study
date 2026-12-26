"""Lab 119: 返ってこないペン — 惜しい直し方（日付のエラーのときだけ返す）。"""
from datetime import date


def reserve(pool, form):
    """予約を 1 件入れる（pool は、データベースへの接続 10 本の置き場）"""
    db = pool.get(timeout=3)
    try:
        day = date(2027, form["month"], form["day"])
        db.execute("INSERT INTO visits VALUES (?, ?)", (form["name"], str(day)))
    except ValueError:  # 2 月 30 日のエラー
        pool.put(db)
        raise
    pool.put(db)
    return f"{day.month} 月 {day.day} 日に、予約しました"
