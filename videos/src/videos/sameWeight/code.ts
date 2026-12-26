import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab127_same_weight/exercise.py',
  start: 2,
  code: `import hashlib


def stamp(data):
    """「この内容で申し込む」を押したとき。申込書の指紋を覚える"""
    return hashlib.md5(data).hexdigest()  # ❌ MD5 は、同じ指紋の別の物を作れる


def same(data, saved):
    """申込書が出てきたとき。本人が認めた物と、同じかを確かめる"""
    return stamp(data) == saved`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab127_same_weight/halfway.py',
  start: 5,
  code: `def stamp(data):
    """「この内容で申し込む」を押したとき。申込書の指紋を覚える"""
    return f"{hashlib.md5(data).hexdigest()}-{len(data)}"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab127_same_weight/solution.py',
  start: 2,
  code: `import hashlib


def stamp(data):
    """「この内容で申し込む」を押したとき。申込書の指紋を覚える"""
    return hashlib.sha256(data).hexdigest()  # ✅ 同じ指紋の別の物が、見つかっていない


def same(data, saved):
    """申込書が出てきたとき。本人が認めた物と、同じかを確かめる"""
    return stamp(data) == saved`,
};
