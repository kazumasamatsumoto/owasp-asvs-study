"""Lab 66: 大文字と小文字の違い — 模範解答。"""
from _pages import find


def open_page(path: str, user: str | None = None) -> tuple[int, str]:
    """URL のパスを受け取り、（番号, 中身）を返す。user はログイン中の人。"""
    page = find(path)
    if page is None:
        return 404, "ページがありません"
    # ✅ URL の文字ではなく、見つかったページの札で決める
    if page.who != "みんな" and user != page.who:
        return 403, "店長だけのページです"
    return 200, page.body
