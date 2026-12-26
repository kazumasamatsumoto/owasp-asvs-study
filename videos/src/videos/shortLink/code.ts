import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab118_short_link/exercise.py',
  start: 5,
  code: `def new_link(albums):
    """アルバムの共有リンクの、最後の文字を決める（albums は、もう使われているリンク）"""
    while True:
        link = f"{secrets.randbelow(100_000):05}"  # ❌ 5 桁の数字。10 万通りしか無い
        if link not in albums:
            return link`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab118_short_link/halfway.py',
  start: 7,
  code: `    while True:
        link = f"{secrets.randbelow(100_000_000):08}"
        if link not in albums:
            return link`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab118_short_link/solution.py',
  start: 1,
  code: `"""Lab 118: 短すぎる共有リンク — 模範解答。"""
import secrets


def new_link(albums):
    """アルバムの共有リンクの、最後の文字を決める（albums は、もう使われているリンク）"""
    return secrets.token_urlsafe(16)  # ✅ 128 ビットのくじ引き。22 文字になる`,
};
