import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab169_fox_courier/exercise.py',
  start: 4,
  code: `# ❌ 強い順。古いスマホの人のために、弱い暗号も残してある
CIPHERS = ["new", "old"]


def choose(offer):
    """病院：スマホの一覧の中で、いちばん強い暗号を選ぶ"""
    for cipher in CIPHERS:
        if cipher in offer:
            return cipher
    raise Refused("アプリを、新しくしてください")


def accept(answer):
    """スマホ：病院の返事が、自分も使える暗号か確かめる"""
    if answer not in CIPHERS:
        raise Refused("知らない暗号です")
    return answer`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab169_fox_courier/solution.py',
  start: 4,
  code: `# ✅ 弱い暗号は、病院もスマホも、はじめから持たない
CIPHERS = ["new"]


def choose(offer):
    """病院：スマホの一覧の中で、いちばん強い暗号を選ぶ"""
    for cipher in CIPHERS:
        if cipher in offer:
            return cipher
    raise Refused("アプリを、新しくしてください")


def accept(answer):
    """スマホ：病院の返事が、自分も使える暗号か確かめる"""
    if answer not in CIPHERS:
        raise Refused("知らない暗号です")
    return answer`,
};
