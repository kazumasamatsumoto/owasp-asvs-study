"""架空のファミレス「ほしぞら食堂」。手元のメモリの中だけで動き、通信はしない。

- 席は 36。土曜の夜 7 時で、全部の席に注文が入っている。
- 席のタブレットは「する事の名前」と「席の番号」を、店のサーバーに送る。
- 席の番号は、本物ではタブレットの登録から決める（送られてきた番号を信じると、別の弱点になる）。
"""
import random

DISHES = {"ハンバーグ": 1290, "オムライス": 1090, "海老ドリア": 980, "お子さまプレート": 690, "いちごパフェ": 790, "ドリンクバー": 390}


class Shop:
    def __init__(self, tables=36):
        """店を開ける：空の席を並べる"""
        self.orders = {t: [] for t in range(1, tables + 1)}

    # --- お客さんのボタン
    def water(self, table):
        return f"{table} 番の席に、お水を持っていきます"

    def call(self, table):
        return f"{table} 番の席に、店員が行きます"

    def total(self, table):
        return f"{table} 番の席は、{self.yen(table):,} 円です"

    # --- 店員の仕事
    def free_bill(self, table):
        self.orders[table] = [(dish, 0) for dish, _ in self.orders[table]]
        return f"{table} 番の席の会計を、0 円にしました"

    def finish_day(self, table=None):
        count = self.dishes()
        for t in self.orders:
            self.orders[t] = []
        return f"本日の営業を終わりました。注文 {count} 品を消しました"

    # --- 数える
    def yen(self, table):
        return sum(price for _, price in self.orders[table])

    def dishes(self):
        return sum(len(o) for o in self.orders.values())

    def sales(self):
        return sum(self.yen(t) for t in self.orders)


def saturday_night():
    """土曜の夜 7 時の店。12 番の席には、太郎さんの家族がいる"""
    rnd, shop = random.Random(144), Shop()
    for t in shop.orders:
        shop.orders[t] = [(d, DISHES[d]) for d in rnd.choices(list(DISHES), k=rnd.randint(3, 8))]
    shop.orders[12] = [(d, DISHES[d]) for d in ("ハンバーグ", "オムライス", "お子さまプレート", "いちごパフェ", "いちごパフェ", "ドリンクバー", "ドリンクバー")]
    return shop
