import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab81_unlinked_page/exercise.py',
  start: 5,
  code: `def links(now) -> list[str]:
    """トップページに出すリンク。公開前のページは、のせない。"""
    return [path for path, page in PAGES.items() if page["open_at"] <= now]


def open_page(path: str, now) -> tuple[int, str]:
    """届いた URL のページを返す。"""
    page = PAGES.get(path)
    # ❌ ページがあるかどうかだけを見て、公開前かどうかを見ていない
    if page is None:
        return 404, "ページがありません"
    return 200, page["body"]`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab81_unlinked_page/solution.py',
  start: 10,
  code: `def open_page(path: str, now) -> tuple[int, str]:
    """届いた URL のページを返す。"""
    page = PAGES.get(path)
    # ✅ 公開前のページは、無いページと同じ返事にする
    if page is None or now < page["open_at"]:
        return 404, "ページがありません"
    return 200, page["body"]`,
};
