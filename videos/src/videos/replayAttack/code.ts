import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab68_replay/exercise.py',
  start: 8,
  code: `def charged(db, url: str) -> tuple[int, str]:
    """決済の会社から戻った URL を受け取り、（番号, 結果）を返す。"""
    q = dict(parse_qsl(urlsplit(url).query))
    if not hmac.compare_digest(sign(q), q.get("sig", "")):
        return 403, "署名が違います"
    # ❌ 署名は本物。でも、前にも見た URL かは見ていない
    with db:
        add(db, q["user"], int(q["yen"]))
    return 200, f"{q['yen']} 円をチャージしました"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab68_replay/solution.py',
  start: 9,
  code: `def charged(db, url: str) -> tuple[int, str]:
    """決済の会社から戻った URL を受け取り、（番号, 結果）を返す。"""
    q = dict(parse_qsl(urlsplit(url).query))
    if not hmac.compare_digest(sign(q), q.get("sig", "")):
        return 403, "署名が違います"
    try:
        with db:  # ✅ 番号の記録とチャージは、必ず一緒に行う
            db.execute("INSERT INTO used VALUES (?)", (q["pay"],))
            add(db, q["user"], int(q["yen"]))
    except sqlite3.IntegrityError:
        return 409, "この支払いは受け取り済みです"
    return 200, f"{q['yen']} 円をチャージしました"`,
};
