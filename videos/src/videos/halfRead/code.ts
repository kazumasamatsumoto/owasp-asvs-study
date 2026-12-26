import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab111_half_read/exercise.py',
  start: 5,
  code: `def is_staff(mail):
    """会社のメールアドレスか"""
    return bool(re.match(r"[\\w.+-]+@staff.yuki-onsen.example", mail))  # ❌ 続きを見ない`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab111_half_read/halfway.py',
  start: 5,
  code: `def is_staff(mail):
    """会社のメールアドレスか"""
    return bool(re.match(r"[\\w.+-]+@staff.yuki-onsen.example$", mail))  # 最後に $ を足した`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab111_half_read/solution.py',
  start: 4,
  code: `DOMAIN = "staff.yuki-onsen.example"


def is_staff(mail):
    """会社のメールアドレスか"""
    name, _, domain = mail.partition("@")
    if not re.fullmatch(r"[A-Za-z0-9._+-]+", name):  # ✅ 全部を見る
        return False
    return domain.lower() == DOMAIN  # ✅ @ の後ろは、まるごと同じか`,
};

export const CHECK: Snippet = {
  repo: 'labs',
  file: 'lab111_half_read/bad_samples.py',
  start: 2,
  code: `BAD = [
    "taro@taro-mail.example",
    "taro@staff.yuki-onsen.example.taro-mail.example",
    "taro@staff.yuki-onsen.example@taro-mail.example",
    "taro@staff-yuki-onsen.example",
    "taro@taro-mail.example,x@staff.yuki-onsen.example",
]


def passed(app):
    """通ってしまった見本の一覧。空でなければ、出さない"""
    return [m for m in BAD if app.is_staff(m)]`,
};
