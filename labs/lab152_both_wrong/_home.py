"""架空の見守りカメラの会社「おうちの目」。手元のメモリの中だけで動き、通信はしない。

- カメラは 1,800 台。1 台ごとに、持ち主の会員名・パスワード（ハッシュ）・スマホに届く 6 けたの数字（クイズ用）がある。
- 会員名は、アプリの口コミ欄に出ているので、だれでも知ることができる。パスワードは、本人しか知らない。
"""
import hashlib
import hmac
import random

HANAKO = "hanako"
WRONG_NAME = "nobody"
WRONG_PASSWORD = "aaaa"
WRONG_CODE = "------"


def _hash(password, salt):
    # 演習が速く終わるように、回数を少なくしてある。本番では、もっと多くするか、Argon2 などを使う
    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 1000)


def _homes():
    rng = random.Random(152)
    cameras, passwords = [], {}
    for no in range(1, 1800 + 1):
        owner = HANAKO if no == 731 else f"member{no:04d}"
        passwords[owner] = "".join(rng.choices("abcdefghjkmnpqrstuvwxyz23456789", k=16))
        salt = rng.randbytes(16)
        cameras.append({"no": no, "owner": owner, "salt": salt, "hash": _hash(passwords[owner], salt), "code": f"{rng.randrange(10**6):06d}"})
    return cameras, passwords


CAMERAS, PASSWORDS = _homes()
HANAKO_CAMERA = next(c for c in CAMERAS if c["owner"] == HANAKO)


def password_ok(camera, password):
    """パスワードが合っているか"""
    return hmac.compare_digest(_hash(password, camera["salt"]), camera["hash"])
