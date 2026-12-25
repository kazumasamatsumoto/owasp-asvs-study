"""旅館のサイトのまわりの部品。旅館も、お客さんも、電話番号も架空のもの。通信はせず、メモリの中だけで動く。"""
from dataclasses import dataclass, field

NAMES = "佐藤 鈴木 高橋 田中 伊藤 渡辺 山本 中村 小林 加藤 吉田 山田 佐々木 山口 松本 井上 木村 林 斎藤 清水 山崎 森 池田 橋本".split()
GUESTS = [f"{n} 様　{'大みそか' if i % 2 == 0 else '元日'}から　000-0000-{i + 1:04d}" for i, n in enumerate(NAMES)]


@dataclass
class Request:
    path: str
    headers: dict = field(default_factory=dict)
    cookies: dict = field(default_factory=dict)


class Inn:
    """旅館のサイト。m は、直す対象（exercise か solution）。"""

    def __init__(self, m):
        self.m, self.gate_calls, self.sessions = m, 0, {"s-okami": "おかみ"}

    def open(self, path: str, headers: dict | None = None, cookies: dict | None = None):
        """外から（または係から）ページを開く。(番号, 中身) を返す。"""
        return self.m.handle(Request(path, headers or {}, cookies or {}), self.gate, self.page)

    def is_staff(self, request: Request) -> bool:
        return request.cookies.get("sid") in self.sessions

    def gate(self, request: Request, mark: str):
        """ページの前に立つ係。止めるときだけ、返事を返す。"""
        self.gate_calls += 1
        if self.gate_calls > 50:
            raise RecursionError("係が、係を呼び続けている")
        # 係も、同じサイトのページに、お休みかどうかを聞く。印を付けないと、この通信にも係が立って、終わらなくなる
        _, notice = self.open("/notice", {"x-gate-passed": mark})
        if notice == "休館中":
            return 503, notice
        if request.path.startswith("/staff") and not self.is_staff(request):
            return 302, "/login"
        return None

    def page(self, request: Request):
        """ページを作る。"""
        if request.path == "/notice":
            return 200, "営業中"
        if request.path == "/staff/guests":
            return self.m.guests(request, self)
        return 200, "雪見の宿　ようこそ"

    def guest_list(self) -> list[str]:
        return list(GUESTS)
