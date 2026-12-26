"""架空のマンションの、宅配ボックス。全部、手元のメモリの中だけで動く。

- マンションも部屋も荷物も架空のもの。部屋の数と荷物の数は、この演習で決めた値。
- bcrypt は Python に付いていないので、「先頭の 72 バイトしか読まない」という同じ決まりを持つ、代わりの関数を使う。
  （中の計算は PBKDF2。本物の bcrypt でも同じことが起きるのは、Mac や Apache に付いている htpasswd で確かめられる）
"""
import hashlib
import hmac
import random
import secrets

LONG = "ロイヤルさくらガーデン夢見ヶ丘公園前イーストタワー"  # 25 文字。UTF-8 では 75 バイト
SHORT = "ひまわり荘"
ROOMS = {LONG: [f"{f}{n:02d}号室" for f in range(2, 34) for n in range(1, 11)],  # 320 部屋
         SHORT: [f"{f}{n:02d}号室" for f in (1, 2) for n in range(1, 7)]}  # 12 部屋
PARCELS = {LONG: 47, SHORT: 5}
LIMIT = 72


def _slow(text, salt):
    return hashlib.pbkdf2_hmac("sha256", text.encode()[:LIMIT], salt, 1000)  # bcrypt と同じく、73 バイト目からは読まない


def bcrypt_hash(text):
    salt = secrets.token_bytes(16)
    return salt + _slow(text, salt)


def bcrypt_check(text, saved):
    return hmac.compare_digest(_slow(text, saved[:16]), saved[16:])


class Locker:
    """1 つのマンションの宅配ボックス。部屋ごとに、暗証番号から作った印だけを覚えている"""

    def __init__(self, app, name):
        rnd = random.Random(126)
        self.app, self.name, self.rooms = app, name, ROOMS[name]
        # 0 ばかりの番号は、だれも使っていない
        self.pins = {r: str(rnd.randrange(1, 10**app.PIN_DIGITS)).zfill(app.PIN_DIGITS) for r in self.rooms}
        self.saved = {r: app.save(name + r, pin) for r, pin in self.pins.items()}
        self.parcels = set(random.Random(12).sample(self.rooms, PARCELS[name]))

    def open(self, room, pin):
        return self.app.opens(self.name + room, pin, self.saved[room])
