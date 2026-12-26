"""Lab 166: お断りの張り紙に、無いヤギ — 模範解答。"""
from _live import ACTIONS

# ✅ 「見るだけ」の人が、してよいこと（残高・明細）
ALLOWED = {"balance", "history"}


def operate(account, user, action, **details):
    if user != account.owner and action not in ALLOWED:
        raise PermissionError("「見るだけ」の人には、できません")
    return ACTIONS[action](account, **details)
