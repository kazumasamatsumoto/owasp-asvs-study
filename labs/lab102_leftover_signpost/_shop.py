"""おもちのお店 mochi.example。お店も人もクラウドも架空のもの。手元のメモリの中だけで動き、通信はしない。

- 本物のお店は www.mochi.example。ログインすると、Cookie が 1 つもらえる。
- 去年の福袋のページは、クラウドに作った。お店の住所録（DNS）に「fuku.mochi.example は mochi-fuku.cloud.example」と書いて案内した。
- クラウドの名前は早い者勝ち。消した名前は、だれでも取れる（この演習の決まり。持ち主を確かめるクラウドもある）。
- 去年の福袋のメールは会員 4,200 人に届いている。1 年後、そのうち何人かが、メールのリンクをもう一度開く（この演習で決めた割合）。
"""
import random
from http.cookies import SimpleCookie

MEMBERS, REOPEN, LOGGED_IN = 4200, 0.06, 0.6
SHOP, FUKU = "www.mochi.example", "fuku.mochi.example"


class Cloud:
    """ページ置き場。名前を決めて、ページを置く。"""

    def __init__(self):
        self.pages = {}

    def create(self, name: str, page) -> str:
        if name in self.pages:
            raise ValueError("その名前は使われています")
        self.pages[name] = page
        return f"{name}.cloud.example"

    def delete(self, name: str) -> None:
        del self.pages[name]


class Browser:
    """Cookie を、ブラウザと同じ決まりで覚えて送る（この演習に要るところだけ）。"""

    def __init__(self, dns: dict, hosts: dict, cloud: Cloud):
        self.dns, self.hosts, self.cloud, self.jar = dns, hosts, cloud, []

    def open(self, host: str, form: dict | None = None):
        cookies = {n: v for n, v, domain, exact in self.jar if host == domain or (not exact and host.endswith("." + domain))}
        if host in self.hosts:
            page = self.hosts[host]
        else:
            page = self.cloud.pages.get(self.dns.get(host, "").removesuffix(".cloud.example"))
        if page is None:
            return "ページが見つかりません"
        body, set_cookie = page(cookies, form)
        if set_cookie:
            self._keep(host, set_cookie)
        return body

    def _keep(self, host: str, header: str) -> None:
        for name, m in SimpleCookie(header).items():
            domain = m["domain"].lstrip(".")
            if name.startswith("__Host-") and (domain or m["path"] != "/" or not m["secure"]):
                continue  # __Host- の決まりを守らない Cookie は、ブラウザが捨てる
            if domain and host != domain and not host.endswith("." + domain):
                continue
            self.jar.append((name, m.value, domain or host, not domain))


class World:
    def __init__(self, app):
        self.app, self.dns, self.cloud = app, {}, Cloud()
        self.sessions, self.passwords = {}, {}
        self.hosts = {SHOP: self._shop}

    def _shop(self, cookies: dict, form: dict | None):
        if form:
            if self.passwords.get(form["name"]) != form["password"]:
                return "ログインできません", None
            sid = f"s{len(self.sessions):05}"
            self.sessions[sid] = form["name"]
            return "ログインしました", self.app.login_cookie(sid)
        name = next((self.sessions[v] for v in cookies.values() if v in self.sessions), None)
        return (f"{name} さんのマイページ" if name else "ログインしてください"), None

    def browser(self) -> Browser:
        return Browser(self.dns, self.hosts, self.cloud)


def year(app) -> dict:
    """去年の福袋 → 片付け → 1 年後に、知らない人が空いた名前を取る → 会員が去年のメールのリンクを開く。"""
    w, rng = World(app), random.Random(102)
    names = ["花子"] + [f"会員{i:04}" for i in range(2, MEMBERS + 1)]
    w.passwords = {n: f"pw-{rng.randrange(10**9):09}" for n in names}
    app.open_page(w.cloud, w.dns)
    during = w.browser().open(FUKU)
    app.close_page(w.cloud, w.dns)
    left = dict(w.dns)

    got, typed = [], []

    def fake(cookies, form):  # 知らない人のページ。届いた Cookie と、打たれた文字を書きとめる
        if form:
            typed.append(form)
            return "ありがとうございました", None
        got.append(cookies)
        return "今年の福袋の予約はこちら。もう一度ログインしてください", None

    w.cloud.create("mochi-fuku", fake)

    opened, hanako = 0, None
    for name in names:
        again, login = rng.random() < REOPEN, rng.random() < LOGGED_IN
        if name == "花子":
            again = login = True
        if not again:
            continue
        opened += 1
        b = w.browser()
        if login:
            b.open(SHOP, {"name": name, "password": w.passwords[name]})
        saw = b.open(FUKU)
        if name == "花子":
            hanako = {"saw": saw, "sent": got[-1] if got else {}}
            if "もう一度ログイン" in saw:
                b.open(FUKU, {"name": name, "password": w.passwords[name]})  # 本物の URL なので、信じて打つ

    pages = []
    for cookies in got:  # 届いた Cookie を付けて、本物のお店を開く
        thief = w.browser()
        thief.jar = [(n, v, SHOP, True) for n, v in cookies.items()]
        body = thief.open(SHOP)
        if body.endswith("マイページ"):
            pages.append(body)
    return {"during": during, "left": left, "opened": opened, "reached": len(got), "stolen": len(pages),
            "first": pages[0] if pages else None, "hanako": hanako, "typed": [t["name"] for t in typed]}
