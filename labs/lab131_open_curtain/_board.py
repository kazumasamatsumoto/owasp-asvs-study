"""架空の「予定ボード」アプリ。全部、手元のメモリの中だけで動く。

- 人もお店も住所も、くじで作った架空のもの。ボードの枚数（1,000 枚と、そのあとの 100 枚）、公開範囲を自分で選ぶ人の割合は、この演習で決めた値。
- 「作る」の画面に出ているのは、題の欄だけ。公開範囲は「くわしい設定」を開くと選べる。開かなかった人の form には visibility が無い。
- public は、ログインしていない人にも見える。private は、持ち主と仲間だけに見える。
"""
import random
from dataclasses import dataclass, field

BEFORE, AFTER, HOMES = 1_000, 100, 48
MACHI = "さくら町 みなと町 ほしの町 かわべ町 みどり町 あさひ町 ひだまり町 もみじ町".split()
PLACES = ["植木鉢の下", "ポストの中", "メーターの裏", "傘立ての中", "物置の棚"]
DAYS = ["月曜", "火曜", "水曜", "木曜", "金曜", "土曜", "日曜"]
TITLES = ["家族の予定", "旅行の計画", "夕飯の献立", "サークルの当番", "引っ越しの準備", "読みたい本", "会議のメモ", "庭の手入れ"]
SHOP = "掃除のお店"
STAFF = ["店長", "太郎"]


@dataclass
class Board:
    owner: str
    title: str
    members: list
    cards: list
    visibility: str
    chosen: bool  # 公開範囲を、持ち主が自分で選んだか


@dataclass
class App:
    boards: list = field(default_factory=list)
    mails: list = field(default_factory=list)

    def add(self, owner, form, visibility):
        board = Board(owner, form["title"], [owner], [], visibility, chosen="visibility" in form)
        self.boards.append(board)
        return board

    def mail(self, to, text):
        self.mails.append((to, text))

    def readable(self, viewer=None):
        """viewer に見えるボード。None は、ログインしていない、知らない人"""
        return [b for b in self.boards if b.visibility == "public" or viewer in b.members]

    def search(self, word, viewer=None):
        return [c for b in self.readable(viewer) for c in b.cards if any(word in v for v in c.values())]


def _homes(r):
    homes = [{"name": "山田 花子", "address": "さくら町 1-8-5", "away": "土曜と日曜は 留守", "memo": "鍵は、植木鉢の下"}]
    for i in range(2, HOMES + 1):
        homes.append({"name": f"お客さん {i}", "address": f"{r.choice(MACHI)} {r.randint(1, 9)}-{r.randint(1, 30)}-{r.randint(1, 20)}",
                      "away": f"{r.choice(DAYS)}は 留守", "memo": f"鍵は、{r.choice(PLACES)}"})
    return homes


def requests():
    """「作る」が押された記録。(持ち主, 送った form, 仲間, 書いたカード)。演習なので毎回同じ"""
    r = random.Random(131)
    out = [(SHOP, {"title": "お客さんの家の予定"}, STAFF, _homes(r))]
    for n in range(2, BEFORE + AFTER + 1):
        form, dice = {"title": r.choice(TITLES)}, r.random()
        if dice < 0.06:
            form = {"title": "お祭りのお知らせ", "visibility": "public"}
        elif dice < 0.30:
            form["visibility"] = "private"
        out.append((f"利用者 {n}", form, [], [{"memo": form["title"]}]))
    return out[:BEFORE], out[BEFORE:]


def first_version(app, owner, form):
    """アプリの最初の版の「作る」。前からある 1,000 枚は、全部これで作られた"""
    return app.add(owner, form, form.get("visibility", "public"))


def press_create(create_board, app, items):
    for owner, form, members, cards in items:
        board = create_board(app, owner, form)
        board.members += members
        board.cards += cards


def play(target):
    """最初の版で 1,000 枚できる → アプリを target に新しくする → もう 100 枚できる"""
    app = App()
    before, after = requests()
    press_create(first_version, app, before)
    target.on_update(app)
    press_create(target.create_board, app, after)
    return app


def exposed(boards):
    """持ち主が選んでいないのに、だれでも見られるボード"""
    return [b for b in boards if b.visibility == "public" and not b.chosen]
