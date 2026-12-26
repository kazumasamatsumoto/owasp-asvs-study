import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab119_unreturned_pen/exercise.py',
  start: 5,
  code: `def reserve(pool, form):
    """予約を 1 件入れる（pool は、データベースへの接続 10 本の置き場）"""
    db = pool.get(timeout=3)  # 1 本借りる。無ければ、3 秒待つ
    day = date(2027, form["month"], form["day"])  # ❌ 2 月 30 日だと、ここでエラー。下へ進まない
    db.execute("INSERT INTO visits VALUES (?, ?)", (form["name"], str(day)))
    pool.put(db)  # 返す
    return f"{day.month} 月 {day.day} 日に、予約しました"`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab119_unreturned_pen/halfway.py',
  start: 7,
  code: `    db = pool.get(timeout=3)
    try:
        day = date(2027, form["month"], form["day"])
        db.execute("INSERT INTO visits VALUES (?, ?)", (form["name"], str(day)))
    except ValueError:  # 2 月 30 日のエラー
        pool.put(db)
        raise
    pool.put(db)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab119_unreturned_pen/solution.py',
  start: 5,
  code: `def reserve(pool, form):
    """予約を 1 件入れる（pool は、データベースへの接続 10 本の置き場）"""
    day = date(2027, form["month"], form["day"])  # ✅ 借りる前に、日付を確かめる
    db = pool.get(timeout=3)
    try:
        db.execute("INSERT INTO visits VALUES (?, ?)", (form["name"], str(day)))
    finally:  # ✅ うまくいっても、エラーでも、必ずここを通る
        pool.put(db)
    return f"{day.month} 月 {day.day} 日に、予約しました"`,
};
