"""Lab 83: 決済会社を名乗る、偽の「支払いました」 — ここを修正してください。"""
import hashlib  # noqa: F401  （直すときに使えます）
import hmac  # noqa: F401
import json

from _shop import KEY, price, ship  # noqa: F401


def notice(db, body: str, sign: str) -> tuple[int, str]:
    """決済会社からの「支払いました」の知らせを受け取り、発送する。"""
    # ❌ 本当に決済会社が送ったのかを、確かめていない
    n = json.loads(body)
    if n["status"] != "paid":
        return 200, "まだ発送しません"
    return 200, ship(db, n["order"])
