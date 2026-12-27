"""架空の「みなと相談」（お医者さんに相談するアプリ）。手元だけで動き、通信はしない（Wi-Fi は、値を渡すだけの部品）。

- 送る前に、スマホと病院が、使う暗号を相談する。スマホが「使える暗号の一覧」を送り、病院が 1 つ選んで返す。
- 一覧と返事の手紙は、まだ暗号にする前なので、Wi-Fi の持ち主なら、読むことも、書きかえることもできる。
- 新しい暗号の鍵は 32 バイト。古い暗号の鍵は 2 バイト（65,536 とおり）で、全部試せる。
- 学習用に、ごく小さく作った暗号。本物のアプリでは使わない。
"""
import hashlib
import hmac
import itertools
import secrets

KEY_BYTES = {"new": 32, "old": 2}


class Refused(Exception):
    """送るのを、やめる"""


class Wifi:
    """ふつうの Wi-Fi。手紙を、そのまま運ぶ"""

    def __init__(self):
        self.seen = []  # 通った手紙の控え。Wi-Fi の持ち主には、いつでも見える

    def to_hospital(self, offer):
        return offer

    def to_phone(self, answer):
        return answer


class FoxWifi(Wifi):
    """スマホの一覧から、新しい暗号を消す"""

    def to_hospital(self, offer):
        return [cipher for cipher in offer if cipher == "old"]


class FakeAnswerWifi(Wifi):
    """病院の返事を、「古い暗号で」に書きかえる"""

    def to_phone(self, answer):
        return "old"


def session_key(secret, nonce, cipher):
    """その 1 通だけの鍵。もとの秘密は、スマホと病院だけが知っている"""
    return hmac.digest(secret, nonce, "sha256")[:KEY_BYTES[cipher]]


def _mix(key, data):
    stream = b"".join(hashlib.sha256(key + bytes([i])).digest() for i in range(len(data) // 32 + 1))
    return bytes(a ^ b for a, b in zip(data, stream))


def seal(key, text):
    body = _mix(key, text.encode())
    return hmac.digest(key, body, "sha256")[:16] + body


def unseal(key, box):
    """鍵が合えば、もとの文。合わなければ None"""
    if not hmac.compare_digest(hmac.digest(key, box[16:], "sha256")[:16], box[:16]):
        return None
    return _mix(key, box[16:]).decode()


def send(phone, hospital, wifi, text, offer=None):
    """1 通を送る。病院が読めた文を返す（読めなければ None）"""
    secret, nonce = secrets.token_bytes(32), secrets.token_bytes(16)
    picked = hospital.choose(wifi.to_hospital(list(offer or phone.CIPHERS)))
    used = phone.accept(wifi.to_phone(picked))
    box = seal(session_key(secret, nonce, used), text)
    wifi.seen.append((used, box))
    return unseal(session_key(secret, nonce, picked), box)


def peek(box):
    """Wi-Fi の持ち主が、古い暗号の鍵を、全部試す。開いたら（文, 試した数）"""
    for tried, pair in enumerate(itertools.product(range(256), repeat=2), 1):
        text = unseal(bytes(pair), box)
        if text is not None:
            return text, tried
    return None, tried
