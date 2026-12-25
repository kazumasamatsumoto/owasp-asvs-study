"""ログインの係のまね（本物の login コマンドではない。名前もパスワードも架空のもの）。

    python3 _login.py [-f 名前] [--] [名前]        パスワードは標準入力から受け取る

本物の login コマンドと同じように、-f は「もう本人と確かめた。パスワードは聞かない」という指示になる。
"""
import argparse
import hmac
import sys

USERS = {"hanako": "sakura-2031", "tencho": "minato-7750"}

p = argparse.ArgumentParser(add_help=False)
p.add_argument("-f", dest="checked", metavar="名前")
p.add_argument("name", nargs="?")
a = p.parse_args()

if a.checked in USERS:  # -f の名前は、確かめずに通す
    print(f"ログイン：{a.checked}（パスワードは聞いていない）")
elif a.name in USERS and hmac.compare_digest(sys.stdin.readline().strip(), USERS[a.name]):
    print(f"ログイン：{a.name}")
else:
    print("名前かパスワードが違います")
    sys.exit(1)
