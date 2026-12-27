"""Lab 177: ヤドカリの、名札 — ここを修正してください。"""
from _live import Refused


class TownMap:
    """お店の地図のサイト"""

    def __init__(self, shops, call):
        self.shops, self.call = shops, call  # call(電話番号, 伝える言葉)

    def claim(self, user, shop_id, phone):
        """「この店の、オーナーです」のボタン。phone は、申し込みに書いた電話"""
        shop = self.shops[shop_id]
        if shop["owner"]:
            raise Refused("もう、オーナーがいます")
        shop["owner"] = user  # ❌ 本当に、この店の人？

    def confirm(self, user, shop_id, code):
        """電話で聞いた番号を、入れる所（今は、使っていない）"""
        raise Refused("番号は、出していません")

    def edit(self, user, shop_id, phone, bank):
        """ページの電話番号と、前金の振込先を、書きかえる"""
        shop = self.shops[shop_id]
        if shop["owner"] != user:
            raise Refused("オーナーでは、ありません")
        shop.update(phone=phone, bank=bank)
