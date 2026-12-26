"""オークションのサイト yuki-auction.example の、ログインと入札。サイトも人も架空のもの。手元だけで動き、外とは通信しない。

- 入札にはログインが要る。5 回続けて間違えると、その「数える相手（key）」を 30 分ロックする。
- 商品のページには、入札した人の会員名が出る（太郎さんは、花子さんのパスワードを知らないが、会員名は知っている）。
- ログインできた端末には、その会員と結び付いた、でたらめな「端末の印」を Cookie で渡す。
- 時計（site.now、秒）は、テストと記録のスクリプトが進める。人の数・値段・回数は、この演習で決めた値。
"""
import hmac
import secrets

MAX_FAILURES = 5
LOCK_SECONDS = 30 * 60
END = 21 * 3600  # 21:00 に終わる
BIDDERS = ["hanako", "jiro", "sakura", "kenta", "kazuko", "makoto", "yumi", "shota", "aya", "daiki", "emi", "ryo"]


class Site:
    def __init__(self):
        self.now = 20 * 3600 + 57 * 60  # 20:57
        self.passwords = {name: secrets.token_hex(8) for name in [*BIDDERS, "taro"]}
        self.passwords["hanako"] = "hanako0815"  # 名前と誕生日（当てられやすい例として）
        self.failures, self.until = {}, {}
        self.marks, self.sessions = set(), {}
        self.price, self.top = 30_000, "hanako"

    # --- ロック
    def locked(self, key):
        return self.until.get(key, 0) > self.now

    def count_failure(self, key):
        self.failures[key] = self.failures.get(key, 0) + 1
        if self.failures[key] >= MAX_FAILURES:
            self.until[key] = self.now + LOCK_SECONDS
            self.failures[key] = 0

    # --- パスワードと、端末の印
    def right(self, user, password):
        return hmac.compare_digest(self.passwords.get(user, "").encode(), password.encode()) and user in self.passwords

    def new_mark(self, user):
        mark = secrets.token_hex(16)
        self.marks.add((user, mark))
        return mark

    def knows(self, user, device):
        return (user, device) in self.marks


def post_login(app, site, user, password, device=None, addr="203.0.113.7"):
    """ログイン。返事の番号・セッション・端末の印を返す。app は exercise.py など。"""
    status = app.login(site, user, password, device, addr)
    if status != 200:
        return status, None, None
    sid = secrets.token_hex(16)
    site.sessions[sid] = user
    return 200, sid, device if site.knows(user, device) else site.new_mark(user)


def post_bid(site, sid, yen):
    """入札。ログインしていない人・終わった後・今より高くない値段は断る。"""
    if sid not in site.sessions:
        return 401
    if site.now >= END or yen <= site.price:
        return 409
    site.price, site.top = yen, site.sessions[sid]
    return 200
