"""Lab 55: 比べる時間の差 — ここを修正してください。"""
import hashlib
import hmac

SECRET = b"lab55-shop-secret"  # 決済の会社とお店だけが知っている鍵


def sign(message: str) -> str:
    """決済の知らせにつける署名（MAC）。"""
    return hmac.new(SECRET, message.encode(), hashlib.sha256).hexdigest()


def same(a: str, b: str, clock) -> bool:
    """a と b が同じか。1 文字比べるたびに clock.tick() を呼ぶ。"""
    if len(a) != len(b):
        return False
    for x, y in zip(a, b):
        clock.tick()
        # ❌ 違う文字が見つかったら、すぐに返す
        if x != y:
            return False
    return True


def accept_payment(message: str, mac: str, clock) -> bool:
    """決済の会社からの知らせ。署名が合えば「支払い済み」にする。"""
    return same(sign(message), mac, clock)
