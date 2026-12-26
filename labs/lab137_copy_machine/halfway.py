"""Lab 137: コピー機は、鍵を写さない — 惜しい直し方。1 つの「見てよい人」を、2 つの文書で使う。"""


def copy(shelf, src, title):
    """元の文書をコピーして、新しい文書を作る"""
    return shelf.new(title, src.body, src.viewers)
