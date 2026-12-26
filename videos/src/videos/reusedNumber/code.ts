import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab122_reused_number/exercise.py',
  start: 3,
  code: `# ❌ いちばん後ろの会員が消えると、その番号が、次の人にまた使われる
MEMBERS = "CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT)"


def leave(db, member_id):
    """退会の手続き"""
    with db:
        db.execute("DELETE FROM members WHERE id = ?", (member_id,))  # ❌ 消すのは、名簿の行だけ`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab122_reused_number/halfway.py',
  start: 3,
  code: `MEMBERS = "CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT)"


def leave(db, member_id):
    """退会の手続き"""
    with db:
        db.execute("DELETE FROM diary WHERE member_id = ?", (member_id,))
        db.execute("DELETE FROM members WHERE id = ?", (member_id,))`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab122_reused_number/solution.py',
  start: 3,
  code: `# ✅ 一度使った番号は、二度と使わない
MEMBERS = "CREATE TABLE members (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT)"


def leave(db, member_id):
    """退会の手続き"""
    with db:  # ✅ 番号に結び付いたものを、全部まとめて消す
        db.execute("DELETE FROM logins WHERE member_id = ?", (member_id,))
        db.execute("DELETE FROM diary WHERE member_id = ?", (member_id,))
        db.execute("DELETE FROM members WHERE id = ?", (member_id,))`,
};
