"""Lab 55: 比べる時間の差 — 模範解答。"""
import hashlib
import hmac

SECRET = b"lab55-shop-secret"  # 決済の会社とお店だけが知っている鍵


def sign(message: str) -> str:
    """決済の知らせにつける署名（MAC）。"""
    return hmac.new(SECRET, message.encode(), hashlib.sha256).hexdigest()


def same(a: str, b: str, clock) -> bool:
    """a と b が同じか。1 文字比べるたびに clock.tick() を呼ぶ。"""
    diff = len(a) ^ len(b)
    for i, x in enumerate(a):
        clock.tick()
        y = b[i] if i < len(b) else "\0"
        # ✅ 違いを貯めるだけ。途中で返さず、いつも最後まで比べる
        diff |= ord(x) ^ ord(y)
    return diff == 0


def accept_payment(message: str, mac: str, clock) -> bool:
    """決済の会社からの知らせ。署名が合えば「支払い済み」にする。"""
    return same(sign(message), mac, clock)
