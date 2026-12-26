import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab148_two_cards/exercise.py',
  start: 4,
  code: `def add_block(blocks, owner, reader):
    """owner さんの日記を、reader さんに見せない"""
    blocks.add((owner, reader))


def can_read(blocks, owner, reader):
    return (owner, reader) not in blocks


def press_block(blocks, me, other):
    """me さんが、other さんの「ブロックする」を押した"""
    add_block(blocks, other, me)  # ❌ 渡す順番が、逆
    return "ブロックしました"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab148_two_cards/solution.py',
  start: 4,
  code: `def add_block(blocks, *, owner, reader):  # ✅ 名前を付けないと、渡せない
    """owner さんの日記を、reader さんに見せない"""
    blocks.add((owner, reader))


def can_read(blocks, *, owner, reader):
    return (owner, reader) not in blocks


def press_block(blocks, me, other):
    """me さんが、other さんの「ブロックする」を押した"""
    add_block(blocks, owner=me, reader=other)  # ✅ 名前を付けて渡す
    return "ブロックしました"`,
};
