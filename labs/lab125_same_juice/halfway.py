"""Lab 125: 匿名の貸出記録 — 惜しい直し方。もっと長いハッシュに換えただけ。"""
import hashlib


def mask(phones):
    """公開する表に、電話番号の代わりに載せる印を作る"""
    return {p: hashlib.sha512(p.encode()).hexdigest() for p in phones}
