import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab29_redos/exercise.py',
  start: 4,
  code: `# 表示名: 英数字の単語を、1 文字の空白で区切ったもの（例: "Taro Yamada"）
# ❌ 「単語 + 空白があってもなくても」をくり返す。同じ文字列の分け方が何通りもある
NAME = re.compile(r"^([a-zA-Z0-9]+ ?)*$")


def is_valid_name(name: str) -> bool:
    """表示名として正しければ True。"""
    return NAME.match(name) is not None`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab29_redos/solution.py',
  start: 4,
  code: `MAX_LEN = 30  # 表示名の長さの上限

# 表示名: 英数字の単語を、1 文字の空白で区切ったもの（例: "Taro Yamada"）
# ✅ 分け方が 1 通りになる形にする。2 つ目からの単語は、必ず空白で始まる
NAME = re.compile(r"^[a-zA-Z0-9]+( [a-zA-Z0-9]+)*$")


def is_valid_name(name: str) -> bool:
    """表示名として正しければ True。"""
    if len(name) > MAX_LEN:  # ✅ 正規表現の前に、長さで断る
        return False
    return NAME.match(name) is not None`,
};
