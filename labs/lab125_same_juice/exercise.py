"""Lab 125: 匿名の貸出記録 — ここを修正してください。"""
import hashlib


def mask(phones):
    """公開する表に、電話番号の代わりに載せる印を作る"""
    return {p: hashlib.sha256(p.encode()).hexdigest() for p in phones}  # ❌ 番号から計算した印
