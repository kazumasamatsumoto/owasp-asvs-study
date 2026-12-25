import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab83_fake_payment_notice/exercise.py',
  start: 9,
  code: `def notice(db, body: str, sign: str) -> tuple[int, str]:
    """決済会社からの「支払いました」の知らせを受け取り、発送する。"""
    # ❌ 本当に決済会社が送ったのかを、確かめていない
    n = json.loads(body)
    if n["status"] != "paid":
        return 200, "まだ発送しません"
    return 200, ship(db, n["order"])`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab83_fake_payment_notice/solution.py',
  start: 9,
  code: `def notice(db, body: str, sign: str) -> tuple[int, str]:
    """決済会社からの「支払いました」の知らせを受け取り、発送する。"""
    # ✅ お店と決済会社だけが知る鍵で、署名を計算し直してくらべる
    want = hmac.new(KEY, body.encode(), hashlib.sha256).hexdigest()
    if not hmac.compare_digest(want.encode(), sign.encode()):
        return 403, "署名が違います"
    n = json.loads(body)
    if n["status"] != "paid":
        return 200, "まだ発送しません"
    if n["yen"] != price(db, n["order"]):
        return 400, "金額が違います"
    return 200, ship(db, n["order"])`,
};
