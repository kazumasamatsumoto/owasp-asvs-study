"""Lab 68: 同じ知らせを何度でも受け取ってしまう — ここを修正してください。"""
import hmac
from urllib.parse import parse_qsl, urlsplit

from _shop import add, sign


def charged(db, url: str) -> tuple[int, str]:
    """決済の会社から戻った URL を受け取り、（番号, 結果）を返す。"""
    q = dict(parse_qsl(urlsplit(url).query))
    if not hmac.compare_digest(sign(q), q.get("sig", "")):
        return 403, "署名が違います"
    # ❌ 署名は本物。でも、前にも見た URL かは見ていない
    with db:
        add(db, q["user"], int(q["yen"]))
    return 200, f"{q['yen']} 円をチャージしました"
