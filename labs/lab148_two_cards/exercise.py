"""Lab 148: 2 枚の名札 — ここを修正してください。"""


def add_block(blocks, owner, reader):
    """owner さんの日記を、reader さんに見せない"""
    blocks.add((owner, reader))


def can_read(blocks, owner, reader):
    return (owner, reader) not in blocks


def press_block(blocks, me, other):
    """me さんが、other さんの「ブロックする」を押した"""
    add_block(blocks, other, me)  # ❌ 渡す順番が、逆
    return "ブロックしました"
