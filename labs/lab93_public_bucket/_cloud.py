"""年賀状の宛名を印刷する「ふくろう堂」の、クラウドの置き場。お店も人も住所も架空のもの。手元のメモリの中だけのまねで、通信はしない。

- 置き場には、サイトに出すロゴと、お客さんから預かった宛名の表（注文ごとに 1 つ）が、いっしょに入っている。
- 置き場の URL は https://okiba.example/fukurou/<ファイルの名前>。最後の名前を消すと、「一覧をください」になる。
- 見てよいかどうかは、設定（SETTINGS）の行を上から見て、当てはまる行が 1 つでもあれば「よい」。無ければ 403。
"""
from fnmatch import fnmatchcase

BASE = "https://okiba.example/fukurou/"
LOGO = "public/logo.png"
STAFF = "print-staff"  # 印刷の係（ログインしたお店の人）
ORDERS = 48  # この冬の注文の数

FAMILY = ("佐藤", "鈴木", "高橋", "田中", "伊藤", "渡辺", "山本", "中村", "小林", "加藤", "吉田", "山田", "松本")
GIVEN = ("よし子", "健一", "あかり", "大輔", "みどり", "正", "さくら")
TOWN = ("ほし市ひかり町", "つき市みなと町", "にじ市さくら町", "かぜ市もみじ町")


def order(i: int) -> str:
    return f"orders/2026-{i:04d}.csv"


def addresses(i: int) -> list[str]:
    """i 番の注文の、宛名の表。1 行が 1 人分。"""
    return [f"{FAMILY[(i * 5 + n) % 13]} {GIVEN[(i + n * 3) % 7]} 様,{TOWN[(i + n) % 4]} {n % 9 + 1}-{(i + n) % 20 + 1}" for n in range(30 + i * 37 % 50)]


FILES = {LOGO: ["ふくろう堂の ロゴ"], **{order(i): addresses(i) for i in range(1, ORDERS + 1)}}


class Cloud:
    """クラウドの置き場。settings は、お店が書いた「だれが・何を・どこまで」の設定。"""

    def __init__(self, settings: list[dict]):
        self.settings = settings

    def allowed(self, who: str, action: str, path: str) -> bool:
        return any(r["who"] in ("*", who) and action in r["can"] and fnmatchcase(path, r["path"]) for r in self.settings)

    def open(self, who: str, url: str) -> tuple[int, list[str]]:
        path = url.removeprefix(BASE)
        if not self.allowed(who, "get" if path else "list", path):
            return 403, []
        if not path:
            return 200, list(FILES)
        return (200, FILES[path]) if path in FILES else (404, [])


def collect(cloud: Cloud, who: str, paths: list[str]) -> dict:
    """paths を 1 つずつ開いて、読めた宛名の表と、人数を数える。"""
    got = {p: body for p in paths if p.startswith("orders/") for status, body in [cloud.open(who, BASE + p)] if status == 200}
    return {"files": len(got), "people": sum(map(len, got.values())), "sample": next(iter(got.values()), [])[:4]}


def by_list(settings: list[dict], who: str = "guest") -> dict:
    """ロゴの URL の、最後の名前を消して開く。一覧が返ってきたら、書いてあるものを全部開く。"""
    cloud = Cloud(settings)
    status, names = cloud.open(who, BASE)
    return {"who": who, "url": BASE, "status": status, "names": len(names), "first": names[:6], **collect(cloud, who, names)}


def by_number(settings: list[dict], who: str = "guest") -> dict:
    """一覧を見ずに、注文の番号を 1 番から順に当てはめて開く（自分の注文の番号から、名前の付け方が分かる）。"""
    cloud = Cloud(settings)
    status, _ = cloud.open(who, BASE)
    return {"who": who, "status": status, "tried": ORDERS, **collect(cloud, who, [order(i) for i in range(1, ORDERS + 1)])}


def logo(settings: list[dict], who: str = "guest") -> int:
    """お店のサイトを開いた人に、ロゴが見えるか。"""
    return Cloud(settings).open(who, BASE + LOGO)[0]
