"""Lab 38 用の、ログを読める人のまね（編集しない）。

ログは、運用の担当・委託先・ログを集めるサービス・バックアップなど、
アプリの利用者よりずっと多くの人と場所から読める。ここでは、ログの行から
パスワード・トークン・カード番号らしい文字を拾い、拾ったトークンでアプリを使ってみる。
"""
import re


def pick(log: list) -> dict:
    """ログの行から、秘密らしい文字を拾う。"""
    text = "\n".join(log)
    found = {}
    m = re.search(r"'password': '([^']*)'", text)
    if m:
        found["password"] = m.group(1)
    m = re.search(r"'Authorization': 'Bearer ([0-9a-f]+)'", text)
    if m:
        found["token"] = m.group(1)
    m = re.search(r"'card_number': '([0-9 -]+)'", text)
    if m:
        found["card_number"] = m.group(1)
    return found


def use_token(app, token: str) -> dict:
    """拾ったトークンで「自分は誰か」を聞いてみる。"""
    return app.handle({"method": "GET", "path": "/me", "headers": {"Authorization": f"Bearer {token}"}, "form": {}})
