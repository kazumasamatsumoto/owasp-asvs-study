"""架空のお店「ひまわりポイント」の会員サイト。手元のメモリの中だけで動き、通信もメールの送信もしない。

- 会員は 1,200 人。設定の画面で「二段階認証」をオンにした人が 312 人。
- 二段階認証がオンの人は、パスワードのほかに、スマホに出る 6 けたの確認コードがいる。
"""
import hmac
import random

MEMBERS = 1200
TURNED_ON = 312


def new_members():
    """会員を作る。0 番が花子さん。はじめは、だれも二段階認証を使っていない"""
    r = random.Random(147)
    members = [{"id": i, "password": f"pw-{r.randrange(10**8):08d}", "phone_code": f"{r.randrange(10**6):06d}",
                "points": r.randrange(200, 9000, 10), "nickname": "", "news": True, "two_step": False} for i in range(MEMBERS)]
    members[0]["points"] = 48200
    return members


def same(a, b):
    return hmac.compare_digest(a.encode(), b.encode())


def login(member, password, code=""):
    """ログインの処理。二段階認証がオンの人には、確認コードも聞く"""
    if not same(password, member["password"]):
        return "パスワードが違います"
    if member["two_step"] and not same(code, member["phone_code"]):
        return "確認コードを入れてください"
    return "ログインしました"


def tap_switch(save, member):
    """設定の画面で、二段階認証のスイッチをオンにする。画面のスイッチは、押した時に「オン」の絵に変わる"""
    return {"switch": "オン", "message": save(member, {"two_step": True})}
