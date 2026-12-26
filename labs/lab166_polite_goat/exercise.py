"""Lab 166: お断りの張り紙に、無いヤギ — ここを修正してください。"""
from _live import ACTIONS

# ❌ 「見るだけ」の人に、させないこと（振り込む・引き出す・限度額・解約）
FORBIDDEN = {"send", "withdraw", "limit", "close"}


def operate(account, user, action, **details):
    if user != account.owner and action in FORBIDDEN:
        raise PermissionError("「見るだけ」の人には、できません")
    return ACTIONS[action](account, **details)
