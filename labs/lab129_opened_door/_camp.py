"""架空のキャンプ場の予約サイトと、架空のメール会社。全部、手元のメモリの中だけで動く。

- 人もメール会社も架空のもの。予約の数（120 組）と、メール会社ごとの分け方は、この演習で決めた値。
- 点検のある 2 社は、届いたメールのリンクを自分で開いて、危ないページでないかを見てから、受信箱に入れる。
"""
import hashlib
import re

COUNT, HANAKO = 120, 24
SITE = "https://camp.example"
NORMAL = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
# メール会社ごとの、点検のプログラムの名乗り。None は、点検なし
MAILERS = {"みどりメール": "MidoriMailScanner/1.0", "あおぞらメール": NORMAL, "そらメール": None}


def mailer_of(n):
    return "みどりメール" if n % 10 < 4 else "あおぞらメール" if n % 10 < 7 else "そらメール"


class Camp:
    """予約サイト。app は exercise.py など"""

    def __init__(self, app):
        self.app = app
        self.log = []  # サーバーの記録
        self.pushed = 0  # 人が、リンクやボタンを押した回数
        self.bookings = {}
        for n in range(1, COUNT + 1):
            token = hashlib.sha256(f"lab129-{n}".encode()).hexdigest()[:22]  # 演習なので毎回同じ。本物は secrets で作る
            self.bookings[token] = {"n": n, "name": "山田 花子" if n == HANAKO else f"お客さん {n:03d}", "status": "予約中"}

    def find(self, token):
        return self.bookings.get(token)

    def request(self, method, url, agent=NORMAL):
        """サイトに届いた要求。返事のページを返す"""
        path = url.removeprefix(SITE)
        page = self.app.cancel_page(self, method, path.removeprefix("/cancel?t="), agent)
        self.log.append(f"{method} {path[:17]}… {agent}")
        return page

    def mail(self, token):
        """「ご予約を受け付けました」のメール"""
        return f'<p>ご予約を 受け付けました。</p><p><a href="{SITE}/cancel?t={token}">予約を取り消す</a></p>'

    def send_all(self):
        """全員に確認のメールを送る。点検のあるメール会社は、リンクを 1 つずつ開く"""
        for token, b in self.bookings.items():
            agent = MAILERS[mailer_of(b["n"])]
            if agent:
                for url in re.findall(r'href="([^"]+)"', self.mail(token)):
                    self.request("GET", url, agent)

    def person_cancels(self, token):
        """人が、メールのリンクを押す。ボタンのあるページが出たら、ボタンも押す"""
        url = f"{SITE}/cancel?t={token}"
        self.pushed += 1
        page = self.request("GET", url)
        if '<form method="post">' in page:
            self.pushed += 1
            page = self.request("POST", url)
        return page

    def canceled(self):
        return [b["n"] for b in self.bookings.values() if b["status"] == "取り消し"]
