"""かにのお店の注文のページと、ほかの窓。お店も人も住所も架空のもの。ブラウザは、手元のメモリの中だけのまね（通信はしない）。

ある窓が、別の窓に知らせを送るしくみを postMessage という。ブラウザは、送り主のサイトの名前（origin）を、
知らせに必ず書き込む。送る側は、これを変えられない。中身（data）は、送る側が自由に書ける。
"""
SHOP = "https://shop.example"  # 花子さんがログイン中の、本物のお店
MAP = "https://map.example"  # お店が開く、地図で届け先を選ぶ窓
OMIKUJI = "https://omikuji.example"  # 攻撃者の、おみくじのページ
LOOKALIKE = "https://map.example.omikuji.example"  # 攻撃者が用意した、地図の窓に似た名前

HOME, PARENTS, THIEF = "みなと町 1-2-3", "うみ町 4-5-6", "やま町 9-9-9"


class OrderWindow:
    """お店の注文のページ（花子さんでログイン中。届け先には、登録した住所が入っている）。"""

    def __init__(self, on_message):
        self.on_message = on_message
        self.order = {"name": "花子", "item": "年越しのかに 2 kg", "price": 12800, "address": HOME}

    def post_message(self, sender: str, data) -> None:
        """sender のページが、この窓に知らせを送る。origin は、ブラウザが書き込む。"""
        self.on_message({"origin": sender, "data": data}, self.order)

    def buy(self) -> dict:
        """花子さんが「買う」を押す。支払いと、荷物の送り状。"""
        return {"paid_by": self.order["name"], "yen": self.order["price"], "item": self.order["item"], "to": self.order["address"]}


def shop_and_buy(on_message, sender: str, address: str) -> dict:
    """注文のページを開く → sender から「届け先」の知らせが届く → 花子さんが「買う」を押す。"""
    window = OrderWindow(on_message)
    opened = window.order["address"]
    message = {"type": "address", "address": address}
    window.post_message(sender, message)
    return {"sender": sender, "message": message, "opened": opened, "after": window.order["address"], "slip": window.buy()}
