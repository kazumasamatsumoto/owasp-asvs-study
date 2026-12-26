"""Lab 148: 2 枚の名札 — 模範解答。"""


def add_block(blocks, *, owner, reader):  # ✅ 名前を付けないと、渡せない
    """owner さんの日記を、reader さんに見せない"""
    blocks.add((owner, reader))


def can_read(blocks, *, owner, reader):
    return (owner, reader) not in blocks


def press_block(blocks, me, other):
    """me さんが、other さんの「ブロックする」を押した"""
    add_block(blocks, owner=me, reader=other)  # ✅ 名前を付けて渡す
    return "ブロックしました"
