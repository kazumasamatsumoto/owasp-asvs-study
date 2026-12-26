import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab158_comma_name/exercise.py',
  start: 5,
  code: `def make_ticket(key, name, kind, count):
    """売り場：支払いの済んだチケットの文字と、署名を作る"""
    text = f"{name},{kind},{count}"  # ❌ 「,」でつなぐだけ
    return text, hmac.new(key, text.encode(), "sha256").hexdigest()


def read_ticket(key, text, sign):
    """入口：署名を確かめて、名前・券の種類・人数を読む"""
    if not hmac.compare_digest(sign, hmac.new(key, text.encode(), "sha256").hexdigest()):
        raise ValueError("本物のチケットではありません")
    cells = text.split(",")  # ❌ 名前の中の「,」でも切れる
    return cells[0], cells[1], int(cells[2])`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab158_comma_name/solution.py',
  start: 6,
  code: `def make_ticket(key, name, kind, count):
    """売り場：支払いの済んだチケットの文字と、署名を作る"""
    text = json.dumps([name, kind, count], ensure_ascii=False)  # ✅ 枠に入れる
    return text, hmac.new(key, text.encode(), "sha256").hexdigest()


def read_ticket(key, text, sign):
    """入口：署名を確かめて、名前・券の種類・人数を読む"""
    if not hmac.compare_digest(sign, hmac.new(key, text.encode(), "sha256").hexdigest()):
        raise ValueError("本物のチケットではありません")
    name, kind, count = json.loads(text)  # ✅ 同じ決まりで、枠から出す
    return name, kind, count`,
};
