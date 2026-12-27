import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab177_hermit_plate/exercise.py',
  start: 11,
  code: `    def claim(self, user, shop_id, phone):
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
        shop.update(phone=phone, bank=bank)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab177_hermit_plate/solution.py',
  start: 14,
  code: `    def claim(self, user, shop_id, phone):
        """「この店の、オーナーです」のボタン。phone は、申し込みに書いた電話"""
        shop = self.shops[shop_id]
        if shop["owner"]:
            raise Refused("もう、オーナーがいます")
        code = self.codes[user, shop_id] = f"{secrets.randbelow(10**6):06}"
        # ✅ 申し込みの電話ではなく、前から載っている、お店の電話へ
        self.call(shop["phone"], f"確認の番号は {code}。だれにも、教えないでください")

    def confirm(self, user, shop_id, code):
        """電話で聞いた番号を、入れる所。1 回まちがえたら、番号は捨てる"""
        shop, right = self.shops[shop_id], self.codes.pop((user, shop_id), None)
        if right is None or code != right or shop["owner"]:
            raise Refused("確かめられません")
        shop["owner"] = user  # ✅ お店の電話に、出られた人

    def edit(self, user, shop_id, phone, bank):
        """ページの電話番号と、前金の振込先を、書きかえる"""
        shop = self.shops[shop_id]
        if shop["owner"] != user:
            raise Refused("オーナーでは、ありません")
        shop.update(phone=phone, bank=bank)`,
};
