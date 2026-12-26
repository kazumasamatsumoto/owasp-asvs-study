"""Lab 128: 遠くの目盛り — 惜しい直し方。切り捨てをやめて、四捨五入にしただけ。"""


def read_number(text):
    """画面の「受付番号」の欄を、番号として読む"""
    return round(float(text))
