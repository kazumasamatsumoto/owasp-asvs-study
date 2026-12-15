import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab45_weak_crypto/exercise.py',
  start: 5,
  code: `def seal(key: bytes, picture: bytes) -> bytes:
    # ❌ 16 バイトずつ、同じ鍵で別々に暗号化する。同じ中身は、いつも同じ暗号文になる
    return ecb_encrypt(key, picture)


def unseal(key: bytes, sealed: bytes) -> bytes:
    # ❌ 途中で書き換えられていても、気づかずに元に戻す
    return ecb_decrypt(key, sealed)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab45_weak_crypto/solution.py',
  start: 7,
  code: `def seal(key: bytes, picture: bytes) -> bytes:
    # ✅ 毎回ちがう値（nonce）を混ぜる。同じ中身でも、暗号文は毎回変わる
    nonce = secrets.token_bytes(12)
    return nonce + gcm_encrypt(key, nonce, picture)


def unseal(key: bytes, sealed: bytes) -> bytes:
    # ✅ 1 ビットでも書き換えられていたら、ValueError にして中身を返さない
    return gcm_decrypt(key, sealed[:12], sealed[12:])`,
};
