"""Lab 86: 見た目が同じ、別の URL — 模範解答。"""
from urllib.parse import urlsplit


def label(url: str) -> str:
    """トークの画面に出す、リンク先の名前。"""
    # ✅ 機械が使う名前に直す。英数字でない字があれば、xn-- で始まる
    return urlsplit(url).hostname.encode("idna").decode()


def tap(url: str, confirm, visit) -> str:
    """リンクを押したとき。"""
    name = label(url)
    # ✅ xn-- が入った名前は、開く前に、本人に見せて聞く
    if "xn--" in name and not confirm(name):
        return "開きませんでした"
    return visit(url)
