import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab125_same_juice/exercise.py',
  start: 2,
  code: `import hashlib


def mask(phones):
    """公開する表に、電話番号の代わりに載せる印を作る"""
    return {p: hashlib.sha256(p.encode()).hexdigest() for p in phones}  # ❌ 番号から計算した印`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab125_same_juice/halfway.py',
  start: 2,
  code: `import hashlib


def mask(phones):
    """公開する表に、電話番号の代わりに載せる印を作る"""
    return {p: hashlib.sha512(p.encode()).hexdigest() for p in phones}`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab125_same_juice/solution.py',
  start: 2,
  code: `import secrets


def mask(phones):
    """公開する表に、電話番号の代わりに載せる印を作る"""
    return {p: secrets.token_hex(8) for p in phones}  # ✅ 番号と関係のない、くじで引いた印`,
};
