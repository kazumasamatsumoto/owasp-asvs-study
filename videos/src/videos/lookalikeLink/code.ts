import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab86_lookalike_link/exercise.py',
  start: 5,
  code: `def label(url: str) -> str:
    """トークの画面に出す、リンク先の名前。"""
    # ❌ 届いた文字を、そのまま見せる（そっくりな別の字でも、同じに見える）
    return urlsplit(url).hostname


def tap(url: str, confirm, visit) -> str:
    """リンクを押したとき。"""
    # ❌ 何も言わずに、開く
    return visit(url)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab86_lookalike_link/solution.py',
  start: 5,
  code: `def label(url: str) -> str:
    """トークの画面に出す、リンク先の名前。"""
    # ✅ 機械が使う名前に直す。英数字でない字があれば、xn-- で始まる
    return urlsplit(url).hostname.encode("idna").decode()


def tap(url: str, confirm, visit) -> str:
    """リンクを押したとき。"""
    name = label(url)
    # ✅ xn-- が入った名前は、開く前に、本人に見せて聞く
    if "xn--" in name and not confirm(name):
        return "開きませんでした"
    return visit(url)`,
};
