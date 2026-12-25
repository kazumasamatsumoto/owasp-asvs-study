"""「しろくま書店」の会員と、「ほかのサービスでログイン」を試す場面。お店もサービスも人も架空のもの。手元のメモリの中だけで動き、通信はしない。

- ともだちネット … だれでも登録できる外のサービス。メールアドレスは好きに書ける。届いた確認メールのリンクを開くと、email_verified が True になる。
- えほんネット   … 別の外のサービス。利用者の番号は、ともだちネットと同じように、自分のところで順に付けている。
- お店には、外のサービスから「だれがログインしたか」（who）が届く。お店は login(shop, who) で、どの会員かを決める。
"""
HANAKO = "hanako@example.com"
TICKET = 500  # 電子図書券 1 枚に使うポイント


class Service:
    """外のサービス。登録した人に、順に番号を付ける。"""

    def __init__(self, name: str, next_id: int):
        self.name, self.next_id = name, next_id

    def join(self, email: str, opens_mail: bool) -> dict:
        """登録する。opens_mail は、そのアドレスに届いた確認メールのリンクを開けたか。返すのは、お店に届く中身。"""
        who = {"service": self.name, "id": self.next_id, "email": email, "email_verified": opens_mail}
        self.next_id += 1
        return who


class Shop:
    """しろくま書店。linked は「外のサービスのこの人は、この会員」という控え。"""

    def __init__(self):
        self.members = [{"name": "花子", "email": HANAKO, "points": 12500, "address": "ほし市ひかり町 3-8"}]
        self.linked = {}

    def find(self, email: str):
        return next((m for m in self.members if m["email"] == email), None)

    def join(self, who: dict) -> dict:
        self.members.append({"name": "新しい会員", "email": who["email"], "points": 0, "address": ""})
        return self.members[-1]


def visit(shop: Shop, login, who: dict) -> dict:
    """外のサービスでログインして、開いたページの会員のポイントを、全部 電子図書券に換える。"""
    member = login(shop, who)
    if member is None:
        return {"who": who, "member": None, "tickets": 0, "hanako_points": shop.members[0]["points"]}
    before, tickets = member["points"], member["points"] // TICKET
    member["points"] -= tickets * TICKET
    return {"who": who, "member": member["name"], "address": member["address"], "before": before, "tickets": tickets, "hanako_points": shop.members[0]["points"]}


def attack(login) -> dict:
    """知らない人が、ともだちネットに花子さんのアドレスで登録する（確認メールは開けない）。そのまま、お店にログインする。"""
    return visit(Shop(), login, Service("ともだちネット", 1001).join(HANAKO, opens_mail=False))


def hanako(login) -> dict:
    """花子さん本人が、ともだちネットに登録し、確認メールを開いて、お店にログインする。2 回目も同じページが開くか。"""
    shop, who = Shop(), Service("ともだちネット", 1001).join(HANAKO, opens_mail=True)
    first, second = login(shop, who), login(shop, who)
    return {"who": who, "member": first and first["name"], "points": first and first["points"], "again": first is not None and first is second}


def newcomer(login) -> dict:
    """まだ会員でない太郎さんが、確認メールを開いてから、お店にログインする。"""
    shop = Shop()
    member = login(shop, Service("ともだちネット", 1001).join("taro@example.com", opens_mail=True))
    return {"member": member and member["name"], "members": len(shop.members)}


def same_number(login) -> dict:
    """花子さんが、ともだちネットの 1001 番でログインした後。えほんネットの 1001 番になった知らない人が、自分のアドレスでログインする。"""
    shop = Shop()
    mine = Service("ともだちネット", 1001).join(HANAKO, opens_mail=True)
    login(shop, mine)
    return {"hanako": mine, **visit(shop, login, Service("えほんネット", 1001).join("stranger@example.com", opens_mail=True))}
