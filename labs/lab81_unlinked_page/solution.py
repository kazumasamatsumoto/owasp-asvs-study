"""Lab 81: リンクを出していないだけのページ — 模範解答。"""
from _shop import PAGES


def links(now) -> list[str]:
    """トップページに出すリンク。公開前のページは、のせない。"""
    return [path for path, page in PAGES.items() if page["open_at"] <= now]


def open_page(path: str, now) -> tuple[int, str]:
    """届いた URL のページを返す。"""
    page = PAGES.get(path)
    # ✅ 公開前のページは、無いページと同じ返事にする
    if page is None or now < page["open_at"]:
        return 404, "ページがありません"
    return 200, page["body"]
