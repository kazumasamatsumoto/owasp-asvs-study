"""旅行の予約サイト tabi.example と、ホテルのロビーの共用パソコン。お店も人も住所も架空のもの。手元だけで動き、外とは通信しない。

- ログアウトすると、サーバーはログインの印（sid）を必ず消す。ここは、どの版でも正しい。
- Browser は、ブラウザの「戻る」の決まりだけをまねたもの。
  no-store と書いてある返事は控えを残さない。それ以外は、URL ごとに 1 枚の控えを残し、「戻る」では、サーバーに聞かずに控えを出す。
  （本物の Chrome でも同じになることを、videos/scripts/record-lab103.py で確かめている）
- 1 日にロビーで使った人の数（18 人）は、この演習で決めた数。
"""
import html
from http.cookies import SimpleCookie

FAMILY = ["田中", "鈴木", "高橋", "伊藤", "渡辺", "中村", "小林", "加藤", "吉田", "山田", "松田", "井上", "木村", "清水", "森", "池田", "石川"]
GUESTS = [{"name": f"{f} さん", "address": f"みかん県 ゆず市 {i} 丁目", "away": "12月30日〜1月2日"} for i, f in enumerate(FAMILY, 1)]
HANAKO = {"name": "花子 さん", "address": "みかん県 もち市 2-6", "away": "12月29日〜1月3日"}
GUESTS.append(HANAKO)  # 最後に使ったのが花子さん
for number, guest in enumerate(GUESTS, 1001):
    guest["trip"] = f"/trip/{number}"  # 予約のページの URL は、予約ごとに違う


def page(member: dict) -> str:
    m = {k: html.escape(v) for k, v in member.items()}
    return f"<h1>{m['name']}の予約</h1><p>ご自宅: {m['address']}</p><p>ご旅行: {m['away']}</p><form method=post action=/logout><button>ログアウト</button></form>"


LOGIN = "<h1>ログインしてください</h1><form method=post action=/login><input name=who><button>ログイン</button></form>"


class Site:
    """予約サイトのサーバー。app は exercise.py など。"""

    def __init__(self, app):
        self.app, self.sessions, self.log, self.count = app, {}, [], 0

    def handle(self, method: str, path: str, cookie: str = "", who: str = "") -> tuple[int, dict, str]:
        self.log.append(f"{method} {path}")
        sid = SimpleCookie(cookie)["sid"].value if "sid=" in cookie else ""
        if (method, path) == ("POST", "/login"):
            self.count += 1
            sid = f"s{self.count:03}"
            self.sessions[sid] = GUESTS[int(who)]  # パスワードの確認は、この演習では省いている
            return 303, {"Location": self.sessions[sid]["trip"], "Set-Cookie": f"sid={sid}; Path=/; HttpOnly"}, ""
        if (method, path) == ("POST", "/logout"):
            self.sessions.pop(sid, None)
            return 303, {"Location": "/", "Set-Cookie": "sid=; Path=/; HttpOnly; Max-Age=0"}, ""
        if sid in self.sessions and path == self.sessions[sid]["trip"]:
            headers, body = self.app.trip_page(self.sessions[sid])
            return 200, headers, body
        if path != "/":
            return 303, {"Location": "/"}, ""
        return 200, {"Content-Type": "text/html; charset=utf-8"}, LOGIN


class Browser:
    """共用パソコンのブラウザ。開いたままの 1 つの窓を、みんなが順番に使う。"""

    def __init__(self, site: Site):
        self.site, self.cookie, self.history, self.at, self.copies = site, "", [], -1, {}

    def _fetch(self, method: str, path: str, who: str = "") -> tuple[str, str]:
        while True:
            status, headers, body = self.site.handle(method, path, self.cookie, who)
            if "Set-Cookie" in headers:
                value = headers["Set-Cookie"].split(";")[0]
                self.cookie = "" if value == "sid=" else value
            if status != 303:
                break
            method, path = "GET", headers["Location"]
        rules = [r.strip().lower() for r in headers.get("Cache-Control", "").split(",")]
        if "no-store" not in rules:
            self.copies[path] = body  # 控えは、URL ごとに 1 枚
        return path, body

    def go(self, method: str, path: str, who: str = "") -> str:
        path, body = self._fetch(method, path, who)
        self.history = self.history[: self.at + 1] + [path]
        self.at += 1
        return body

    def back(self) -> str:
        self.at -= 1
        path = self.history[self.at]
        return self.copies[path] if path in self.copies else self._fetch("GET", path)[1]

    def reload(self) -> str:
        return self._fetch("GET", self.history[self.at])[1]


def lobby_day(app) -> dict:
    """18 人が順番に、ログイン → 予約のページ → ログアウト。そのあと来た人が「戻る」を押していく。"""
    site = Site(app)
    b = Browser(site)
    b.go("GET", "/")
    for i in range(len(GUESTS)):
        b.go("POST", "/login", str(i))
        after = b.go("POST", "/logout")
    alive, asked = len(site.sessions), len(site.log)
    first = b.back()
    first_asked = len(site.log) - asked
    reload = b.reload()
    seen, presses, now = [], 1, first
    while True:
        seen += [g["name"] for g in GUESTS if g["name"] in now]
        if b.at == 0:
            break
        now = b.back()
        presses += 1
    return {"guests": len(GUESTS), "after": after, "sessions": alive, "first": first, "first_asked": first_asked, "reload": reload, "presses": presses, "seen": seen}
