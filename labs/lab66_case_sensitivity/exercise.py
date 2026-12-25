"""Lab 66: 大文字と小文字の違い — ここを修正してください。"""
from _pages import find


def open_page(path: str, user: str | None = None) -> tuple[int, str]:
    """URL のパスを受け取り、（番号, 中身）を返す。user はログイン中の人。"""
    # ❌ 門番は、小文字の /admin だけを止める
    if path.startswith("/admin") and user != "tencho":
        return 403, "店長だけのページです"
    page = find(path)
    if page is None:
        return 404, "ページがありません"
    return 200, page.body
