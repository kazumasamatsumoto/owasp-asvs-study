"""家電のお店「まつかぜ電器」の初売りと、太郎さんが自分の Cookie を書き換えてみる場面。店も人も架空のもの。手元のメモリの中だけで動き、通信はしない。

- お店は、会員ごとの割引を、暗号にして Cookie で渡す。太郎さん（会員 0412）の割引は 5%（文の中では「05」）。
- お店は shop.make_cookie(text) で Cookie を作り、shop.read_cookie(cookie) で元の文に戻す。
- 太郎さんは、鍵も、Cookie の中身の並び方も知らない。知っているのは、画面に出る「5% 引き」と値段だけ。
"""
import re

TV = 98000  # 初売りのテレビ
TEXT = "no=0412;off=05"  # 太郎さんの Cookie の中身（会員番号と、割引の %）
FLIP = ord("0") ^ ord("9")  # 「0」を「9」に変えるずらし方。= 9


def page(shop, cookie: str) -> dict:
    """テレビのページ。Cookie の割引を引いた値段を出す。"""
    try:
        text = shop.read_cookie(cookie)
    except ValueError:  # 元に戻せない（UnicodeDecodeError も ValueError の仲間）
        return {"status": 400, "text": None, "off": None, "price": None}
    m = re.fullmatch(r"no=([0-9]{4});off=([0-9]{2})", text)
    if not m:
        return {"status": 400, "text": None, "off": None, "price": None}
    off = int(m[2])
    return {"status": 200, "text": text, "off": off, "price": TV * (100 - off) // 100}


def flip(cookie: str, i: int) -> str:
    """Cookie の i 番目のバイトを、9 だけずらす。鍵は使わない。16 進の文字では、1 文字だけが変わる。"""
    raw = bytearray.fromhex(cookie)
    raw[i] ^= FLIP
    return raw.hex()


def honest(shop) -> dict:
    """太郎さんが、もらった Cookie のまま開く。"""
    cookie = shop.make_cookie(TEXT)
    return {"cookie": cookie, **page(shop, cookie)}


def attack(shop) -> dict:
    """太郎さんが、もらった Cookie を先頭から 1 か所ずつ書き換えて、値段が下がるまで開いてみる。"""
    cookie = shop.make_cookie(TEXT)
    normal = page(shop, cookie)["price"]
    tries = []
    for i in range(len(cookie) // 2):
        sent = flip(cookie, i)
        got = page(shop, sent)
        tries.append({"cookie": sent, **got})
        if got["price"] is not None and got["price"] < normal:
            break
    return {"cookie": cookie, "places": len(cookie) // 2, "tries": tries, "best": min([normal] + [t["price"] for t in tries if t["price"]])}
