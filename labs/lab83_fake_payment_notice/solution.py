"""Lab 83: 決済会社を名乗る、偽の「支払いました」 — 模範解答。"""
import hashlib
import hmac
import json

from _shop import KEY, price, ship


def notice(db, body: str, sign: str) -> tuple[int, str]:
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
    return 200, ship(db, n["order"])
