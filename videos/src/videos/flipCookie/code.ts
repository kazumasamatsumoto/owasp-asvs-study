import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab99_flip_cookie/exercise.py',
  start: 6,
  code: `KEY = secrets.token_bytes(16)  # お店だけが知っている鍵


def make_cookie(text):  # 会員番号と割引を、暗号にして渡す
    nonce = secrets.token_bytes(12)
    return (nonce + ctr(KEY, nonce, text.encode())).hex()


def read_cookie(cookie):  # 戻ってきた Cookie を、元の文に戻す
    raw = bytes.fromhex(cookie)
    return ctr(KEY, raw[:12], raw[12:]).decode()  # ❌ 途中で変えられたか、確かめていない`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab99_flip_cookie/halfway.py',
  start: 6,
  code: `KEY = secrets.token_bytes(32)  # 鍵の長さを、2 倍にした


def make_cookie(text):
    nonce = secrets.token_bytes(12)
    return (nonce + ctr(KEY, nonce, text.encode())).hex()


def read_cookie(cookie):
    raw = bytes.fromhex(cookie)
    return ctr(KEY, raw[:12], raw[12:]).decode()`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab99_flip_cookie/solution.py',
  start: 6,
  code: `KEY = secrets.token_bytes(16)


def make_cookie(text):  # ✅ 暗号文の後ろに、鍵がないと作れない印を付ける
    nonce = secrets.token_bytes(12)
    return (nonce + gcm_encrypt(KEY, nonce, text.encode())).hex()


def read_cookie(cookie):
    raw = bytes.fromhex(cookie)
    return gcm_decrypt(KEY, raw[:12], raw[12:]).decode()  # ✅ 印が合わなければ、中身を返さずエラー`,
};
