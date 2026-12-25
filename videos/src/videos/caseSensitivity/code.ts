import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab66_case_sensitivity/exercise.py',
  start: 5,
  code: `def open_page(path: str, user: str | None = None) -> tuple[int, str]:
    """URL のパスを受け取り、（番号, 中身）を返す。user はログイン中の人。"""
    # ❌ 門番は、小文字の /admin だけを止める
    if path.startswith("/admin") and user != "tencho":
        return 403, "店長だけのページです"
    page = find(path)
    if page is None:
        return 404, "ページがありません"
    return 200, page.body`,
};

export const FIND: Snippet = {
  repo: 'labs',
  file: 'lab66_case_sensitivity/_pages.py',
  start: 10,
  code: `PAGES = {
    "/menu": Page("みんな", "本日のパン：あんパン 180円"),
    "/admin/orders": Page("tencho", "注文の一覧：花子 みなと町1-2-3 食パン2斤"),
}


def find(path: str) -> Page | None:
    # 探す係は、大文字と小文字を区別しない（/Menu でも /menu が見つかる）
    return PAGES.get(path.lower())`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab66_case_sensitivity/solution.py',
  start: 5,
  code: `def open_page(path: str, user: str | None = None) -> tuple[int, str]:
    """URL のパスを受け取り、（番号, 中身）を返す。user はログイン中の人。"""
    page = find(path)
    if page is None:
        return 404, "ページがありません"
    # ✅ URL の文字ではなく、見つかったページの札で決める
    if page.who != "みんな" and user != page.who:
        return 403, "店長だけのページです"
    return 200, page.body`,
};
