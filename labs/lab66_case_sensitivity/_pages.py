"""お店のページと、ページを探す係（住所も名前も架空のもの）。"""
from typing import NamedTuple


class Page(NamedTuple):
    who: str  # だれが見てよいか
    body: str


PAGES = {
    "/menu": Page("みんな", "本日のパン：あんパン 180円"),
    "/admin/orders": Page("tencho", "注文の一覧：花子 みなと町1-2-3 食パン2斤"),
}


def find(path: str) -> Page | None:
    # 探す係は、大文字と小文字を区別しない（/Menu でも /menu が見つかる）
    return PAGES.get(path.lower())
