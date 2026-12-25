"""Lab 81: リンクを出していないだけのページ — ここを修正してください。"""
from _shop import PAGES


def links(now) -> list[str]:
    """トップページに出すリンク。公開前のページは、のせない。"""
    return [path for path, page in PAGES.items() if page["open_at"] <= now]


def open_page(path: str, now) -> tuple[int, str]:
    """届いた URL のページを返す。"""
    page = PAGES.get(path)
    # ❌ ページがあるかどうかだけを見て、公開前かどうかを見ていない
    if page is None:
        return 404, "ページがありません"
    return 200, page["body"]
