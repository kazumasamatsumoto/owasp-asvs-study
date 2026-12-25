"""Lab 86: 見た目が同じ、別の URL — ここを修正してください。"""
from urllib.parse import urlsplit


def label(url: str) -> str:
    """トークの画面に出す、リンク先の名前。"""
    # ❌ 届いた文字を、そのまま見せる（そっくりな別の字でも、同じに見える）
    return urlsplit(url).hostname


def tap(url: str, confirm, visit) -> str:
    """リンクを押したとき。"""
    # ❌ 何も言わずに、開く
    return visit(url)
