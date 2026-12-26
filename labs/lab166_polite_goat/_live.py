"""架空の「みなと銀行」の、口座を家族や相談員に見せる機能。手元だけで動き、通信はしない。

- 持ち主は、口座を「見るだけ」で、ほかの人に見せられる。viewers が、その一覧。
- request が、画面からの入口。持ち主でも「見るだけ」の人でもなければ、ここで断る。
- 予約振込（schedule）は、予約した日の朝 6 時に、morning がまとめて送る。
"""
from types import SimpleNamespace

HANAKO, KAGEROU, STRANGER = "花子さん", "カゲロウさん", "通りすがりの人"


def new_account(owner, yen, viewers=()):
    return SimpleNamespace(owner=owner, yen=yen, viewers=set(viewers), history=[], limit=500_000, open=True, scheduled=[])


def send(account, yen, to):
    if yen > account.yen:
        raise ValueError("残高が足りません")
    account.yen -= yen
    account.history.append((to, yen))
    return yen


def change_limit(account, yen):
    account.limit = yen


def close(account):
    account.open = False


def schedule(account, yen, to):
    """予約振込（後から足した機能）"""
    account.scheduled.append((yen, to))
    return "予約しました"


# アプリにできること
ACTIONS = {
    "balance": lambda account: account.yen,             # 残高を見る
    "history": lambda account: list(account.history),   # 明細を見る
    "send": send,                                       # 振り込む
    "withdraw": lambda account, yen: send(account, yen, "現金"),  # カード無しで引き出す
    "limit": change_limit,                              # 限度額を変える
    "close": close,                                     # 解約する
    "schedule": schedule,                               # 予約して振り込む（後から足した）
}


def request(m, account, user, action, **details):
    """画面からの入口。m は、exercise か solution"""
    if user != account.owner and user not in account.viewers:
        raise PermissionError("この口座は、見られません")
    return m.operate(account, user, action, **details)


def morning(accounts):
    """朝 6 時。予約された振り込みを送り、送った合計を返す"""
    total = 0
    for account in accounts:
        for yen, to in account.scheduled:
            total += send(account, yen, to)
        account.scheduled.clear()
    return total
