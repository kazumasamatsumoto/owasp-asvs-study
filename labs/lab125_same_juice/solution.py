"""Lab 125: 匿名の貸出記録 — 模範解答。"""
import secrets


def mask(phones):
    """公開する表に、電話番号の代わりに載せる印を作る"""
    return {p: secrets.token_hex(8) for p in phones}  # ✅ 番号と関係のない、くじで引いた印
