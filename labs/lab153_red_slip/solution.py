"""Lab 153: 捨てられた赤い札 — 模範解答。"""
from _bank import check, write_log


def may_open(box, card):
    """この箱の扉を、開けてよいか"""
    try:
        check(box, card)
        return True  # ✅
    finally:
        write_log(box, card)
