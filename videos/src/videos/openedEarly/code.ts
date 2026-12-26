import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab123_opened_early/exercise.py',
  start: 4,
  code: `NONCE = bytes(12)  # ❌ どの手紙にも、同じ nonce を使う


def seal(key, day, text):
    """手紙を暗号にして、封筒に入れる"""
    return NONCE + gcm_encrypt(key, NONCE, text.encode())`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab123_opened_early/halfway.py',
  start: 5,
  code: `def seal(key, day, text):
    """手紙を暗号にして、封筒に入れる"""
    nonce = day.encode().ljust(12)
    return nonce + gcm_encrypt(key, nonce, text.encode())`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab123_opened_early/solution.py',
  start: 7,
  code: `def seal(key, day, text):
    """手紙を暗号にして、封筒に入れる"""
    nonce = secrets.token_bytes(12)  # ✅ 1 通ごとに、新しく作る
    return nonce + gcm_encrypt(key, nonce, text.encode())  # nonce は、秘密にしなくてよい`,
};
