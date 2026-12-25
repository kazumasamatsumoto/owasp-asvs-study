"""お年玉を預かるアプリ「こづち貯金」と、もれた名簿の控えを試す場面。アプリも人も架空のもの。手元のメモリの中だけで動き、通信はしない。

- 名簿 … 会員ごとに、ハッシュ（パスワードを、元に戻せない形に変えたもの）と、残高を持つ。パスワードそのものは残さない。
- お店は scramble(password) でハッシュを作って名簿に残し、login(saved, password) で本人かどうかを確かめる。
- 知らない人は、名簿の控え（ハッシュだけ）を手に入れた。パスワードは、1 つも知らない。
"""
import hmac
import random
from concurrent.futures import ThreadPoolExecutor

HANAKO = "yukidaruma-ga-3-tsu-narabu"  # 花子さんのパスワード。26 文字
OTOSHIDAMA = 86000
MEMBERS = 412


def same(a: str, b: str) -> bool:
    """2 つの文字が同じか。比べる時間から中身がもれない比べ方。"""
    return hmac.compare_digest(a.encode(), b.encode())


class Bank:
    def __init__(self, shop, members: int = 1):
        self.shop = shop
        rng = random.Random(97)
        self.passwords = [HANAKO] + ["".join(rng.choices("abcdefghjkmnpqrstuvwxyz23456789", k=16)) for _ in range(members - 1)]
        with ThreadPoolExecutor(4) as pool:
            self.saved = list(pool.map(shop.scramble, self.passwords))
        self.balance = [OTOSHIDAMA] + [rng.randrange(10, 121) * 1000 for _ in range(members - 1)]

    def leaked(self) -> list[str]:
        """外にもれた、名簿の控え。入っているのは、ハッシュだけ。"""
        return list(self.saved)

    def withdraw_all(self, no: int, typed: str) -> dict:
        """パスワードの欄に typed を入れてログインし、入れたら、全部を引き出す。"""
        before = self.balance[no]
        ok = self.shop.login(self.saved[no], typed)
        if ok:
            self.balance[no] = 0
        return {"typed": typed, "login": ok, "before": before, "after": self.balance[no]}


def honest(shop) -> dict:
    """花子さん本人が、自分のパスワードで入る。"""
    return Bank(shop).withdraw_all(0, HANAKO)


def wrong(shop) -> dict:
    """1 文字だけ違うパスワードで入ろうとする。"""
    return Bank(shop).withdraw_all(0, HANAKO[:-1])


def attack(shop) -> dict:
    """知らない人が、名簿の控えのハッシュを、そのままパスワードの欄に貼り付ける。"""
    bank = Bank(shop)
    return bank.withdraw_all(0, bank.leaked()[0])


def everyone(shop, members: int = MEMBERS) -> dict:
    """名簿の控えにある全員について、同じことをする。"""
    bank = Bank(shop, members)
    leaked = bank.leaked()
    with ThreadPoolExecutor(4) as pool:
        got = list(pool.map(lambda no: bank.withdraw_all(no, leaked[no]), range(members)))
    return {"members": members, "logins": sum(r["login"] for r in got), "taken": sum(r["before"] - r["after"] for r in got)}
