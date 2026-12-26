"""美容室 yuzu-salon.example の予約サイト。お店も人も架空のもの。手元だけで動き、外とは通信しない。

- 成人式の朝の、着付けの予約が 48 人分（6 つの時刻 × 8 席）入っている。48 人は、この演習で決めた数。
- POST /admin/cancel-all は、店長が使う「予約を全部取り消す」。中身は exercise.py など。
- Response.redirect() は「あちらへ」という返事を書くだけで、呼んだ関数を終わらせない。
  （PHP の header()、Java の sendRedirect()、Express の res.redirect() なども、呼んだだけでは関数は終わらない）
"""

TIMES = ["4:00", "5:00", "6:00", "7:00", "8:00", "9:00"]
FAMILY = [
    "田中", "鈴木", "高橋", "伊藤", "渡辺", "中村", "小林", "加藤", "吉田", "山田", "松田", "井上",
    "木村", "清水", "森", "池田", "石川", "橋本", "山口", "岡田", "前田", "藤田", "小川", "後藤",
    "長谷川", "村上", "近藤", "石井", "坂本", "遠藤", "青木", "藤井", "西村", "福田", "太田", "三浦",
    "藤原", "岡本", "松本", "中野", "原田", "小野", "田村", "竹内", "金子", "和田", "中山", "花子",
]
OWNER_SID = "owner-7c1e"  # 店長がログインしたときの Cookie（この演習で決めた値）
LOGIN = "ログインしてください"


class Request:
    def __init__(self, cookie: str, bookings: list):
        self.logged_in = cookie == f"sid={OWNER_SID}"
        self.bookings = bookings


class Response:
    def __init__(self):
        self.status, self.headers, self.body = 200, {}, ""

    def redirect(self, to: str) -> None:
        self.status, self.headers["Location"] = 303, to

    def forbid(self) -> None:
        self.status = 403

    def write(self, text: str) -> None:
        if self.status == 200:  # 断ると決めた後の文字は、相手に送らない
            self.body += text


class Salon:
    """予約サイトのサーバー。app は exercise.py など。"""

    def __init__(self, app):
        self.app, self.log = app, []
        self.bookings = [{"time": TIMES[i // 8], "name": f"{n} さん"} for i, n in enumerate(FAMILY)]

    def handle(self, method: str, path: str, cookie: str = "") -> Response:
        response = Response()
        if (method, path) == ("POST", "/admin/cancel-all"):
            self.app.cancel_all(Request(cookie, self.bookings), response)
        elif (method, path) == ("GET", "/login"):
            response.write(LOGIN)
        else:
            response.status = 404
        self.log.append(f"{method} {path} {response.status}")
        return response
