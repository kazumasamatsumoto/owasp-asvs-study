"""架空の「旅行会社の、旅のしおりアプリ」。リンクを貼ると、先の中身を見せてくれる。全部、手元のメモリの中だけで動く。

- 会社も、宿も、名簿の人も、旅券番号も、この演習で決めたもの。ネットワークには、1 回もつながない。
- つなぐ側が番地を読む所だけは、本物の socket.inet_aton を使う（頭に 0 が付いた数を、8 進数で読む）。
"""
import random
import socket

INN = "203.0.113.7"  # 外にある、宿のページ（説明用に予約された番地）
OFFICE = "10.0.0.5"  # 社内にある、お客さんの名簿
PEOPLE = 1240
SEI = ["佐藤", "鈴木", "高橋", "田中", "伊藤", "渡辺", "山本", "中村", "小林", "加藤"]
MEI = ["一郎", "美咲", "健太", "さくら", "大輔", "陽子", "翔", "由美", "学", "恵"]


def roster():
    """ツアーのお客さんの名簿（種を固定した乱数）"""
    rnd = random.Random(138)
    rows = [f"{rnd.choice(SEI)} {rnd.choice(MEI)}　旅券 XX{rnd.randrange(10**7):07d}" for _ in range(PEOPLE)]
    rows[1] = "山田 花子　旅券 XX0000012"
    return rows


class Net:
    """つなぐ側。番地を読んで、その場所のページを返す"""

    def __init__(self):
        self.pages = {INN: ["海の見える宿", "露天風呂と、朝ごはんが自慢です"], OFFICE: roster()}
        self.visited = []

    def fetch(self, host):
        ip = socket.inet_ntoa(socket.inet_aton(host))
        self.visited.append(ip)
        return self.pages.get(ip, [])


def attempt(target, host):
    """1 回ためして、どうなったかを返す"""
    net = Net()
    try:
        lines = target.preview(net, host)
    except (PermissionError, ValueError, OSError) as e:
        return {"host": host, "refused": True, "why": type(e).__name__, "went": None, "lines": 0, "head": []}
    return {"host": host, "refused": False, "why": "", "went": net.visited[-1], "lines": len(lines), "head": lines[:4]}
