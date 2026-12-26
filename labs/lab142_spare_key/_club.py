"""架空の「ひだまり町内会」の、会計アプリ。手元のメモリの中だけで動き、通信はしない。

- 役は 4 つ。下から順に、会員（お知らせを見る）・係（人を招待する）・会計（お金を払う）・代表（全部できる）。
- 太郎さんは、もちつき大会の「係」。手伝う人を招待するために、この役をもらった。お金は動かせない。
- 積立金は 386 万円。町内会も人もお金も、架空のもの。
"""
RANK = {"member": 1, "helper": 2, "treasurer": 3, "owner": 4}
LABEL = {"member": "会員", "helper": "係", "treasurer": "会計", "owner": "代表"}
FUND = 3_860_000


class Club:
    def __init__(self):
        self.fund = FUND
        self.members = {"sato": ("owner", None), "hanako": ("treasurer", "sato"), "taro": ("helper", "sato")}

    def role_of(self, who):
        return self.members[who][0]

    def join(self, who, role, invited_by):
        if who in self.members or role not in RANK:
            raise ValueError("もう入っている人か、無い役です")
        self.members[who] = (role, invited_by)

    def remove(self, who):
        del self.members[who]

    def invited_by(self, who):
        """その人が招待した人の一覧（いなくなった人の分も、たどれる）"""
        return [name for name, (_, by) in self.members.items() if by == who]

    def pay(self, me, amount):
        """積立金から払う。会計か代表だけができる"""
        if RANK[self.role_of(me)] < RANK["treasurer"]:
            return 403, "お金を払えるのは、会計と代表だけです"
        if not 0 < amount <= self.fund:
            return 400, "金額が正しくありません"
        self.fund -= amount
        return 200, f"{amount:,} 円を払いました"
