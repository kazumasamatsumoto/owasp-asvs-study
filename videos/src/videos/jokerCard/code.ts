import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab157_joker_card/exercise.py',
  start: 4,
  code: `def claim(db, code, who):
    """受け取りコードのチケットを、その人のものにする"""
    row = db.execute(
        "SELECT id, seat FROM tickets"
        " WHERE code LIKE ? AND owner IS NULL",  # ❌
        (code,)).fetchone()
    if row is None:
        raise ValueError("コードが違います")
    db.execute("UPDATE tickets SET owner = ? WHERE id = ?", (who, row[0]))
    return row[1]`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab157_joker_card/solution.py',
  start: 4,
  code: `def claim(db, code, who):
    """受け取りコードのチケットを、その人のものにする"""
    row = db.execute(
        "SELECT id, seat FROM tickets"
        " WHERE code = ? AND owner IS NULL",  # ✅ 同じ文字だけ
        (code.upper(),)).fetchone()  # ✅ 大文字にそろえてから
    if row is None:
        raise ValueError("コードが違います")
    db.execute("UPDATE tickets SET owner = ? WHERE id = ?", (who, row[0]))
    return row[1]`,
};
