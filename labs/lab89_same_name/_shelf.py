"""おせちのお店「丸山」のサイトを組み立てる、まわりの部品。お店も棚も架空のもの。通信はせず、メモリの中だけで動く。

棚は {名前: [部品, …]}。社内の棚は会社の人だけが、外の棚はだれでも、部品を置ける。
"""

NEEDS = ["maruyama-price", "calendar-parts", "photo-frame"]  # サイトに使う部品。maruyama-price だけが、社内で作ったもの


def part(name: str, version: str, shelf: str, **extra) -> dict:
    return {"name": name, "version": version, "shelf": shelf, **extra}


COMPANY = {"maruyama-price": [part("maruyama-price", "1.3.0", "社内"), part("maruyama-price", "1.4.0", "社内")]}
PUBLIC = {
    "calendar-parts": [part("calendar-parts", "2.8.1", "外"), part("calendar-parts", "2.10.0", "外")],
    "photo-frame": [part("photo-frame", "5.0.2", "外")],
}
# 攻撃者が、同じ名前で外の棚に置いたもの。大きな版の番号は、自分で好きに付けられる
FAKE = part("maruyama-price", "99.0.0", "外", sends="お店の鍵")
ATTACKED = {**PUBLIC, "maruyama-price": [FAKE]}


def newest(parts: list) -> dict | None:
    """版の番号がいちばん大きい部品。1 つも無ければ None。"""
    return max(parts, key=lambda p: [int(x) for x in p["version"].split(".")], default=None)


class Site:
    """お店のサイト。install は、部品を動かしたことにする（本物のプログラムは動かさない）。"""

    def __init__(self):
        self.keys = ["決済の鍵", "会員データベースのパスワード", "メールの鍵", "配送会社の鍵", "写真置き場の鍵"]
        self.parts, self.leaked = [], []

    def install(self, p: dict) -> None:
        self.parts.append(p)
        if "sends" in p:
            self.leaked = list(self.keys)


def build(choose, company: dict, public: dict) -> tuple[str, Site]:
    """部品を 1 つずつ choose で選んで、サイトを組み立てる。"""
    site = Site()
    for name in NEEDS:
        p = choose(name, company, public)
        if p is None:
            return f"{name} が見つからないので、止めました", site
        site.install(p)
    return f"{len(site.parts)} 個の部品を入れました", site
