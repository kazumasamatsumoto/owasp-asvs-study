import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab126_long_name/exercise.py',
  start: 4,
  code: `PIN_DIGITS = 4


def save(room, pin):
    """入居のとき。暗証番号を、元に戻せない印にして覚える"""
    return bcrypt_hash(room + pin)  # ❌ 名前の後ろに、暗証番号をつなぐ


def opens(room, pin, saved):
    """荷物を受け取るとき。入れた番号が、覚えた印と合うか"""
    return bcrypt_check(room + pin, saved)`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab126_long_name/halfway.py',
  start: 4,
  code: `PIN_DIGITS = 12


def save(room, pin):
    """入居のとき。暗証番号を、元に戻せない印にして覚える"""
    return bcrypt_hash(room + pin)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab126_long_name/solution.py',
  start: 7,
  code: `def save(room, pin):
    """入居のとき。暗証番号を、元に戻せない印にして覚える"""
    if len(pin.encode()) > LIMIT:
        raise ValueError("長すぎます")  # ✅ 黙って切らずに、断る
    return bcrypt_hash(pin)  # ✅ 暗証番号だけを入れる


def opens(room, pin, saved):
    """荷物を受け取るとき。入れた番号が、覚えた印と合うか"""
    return len(pin.encode()) <= LIMIT and bcrypt_check(pin, saved)`,
};
