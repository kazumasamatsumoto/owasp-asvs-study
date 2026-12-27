"""架空の「まちの地図」（お店を探して、予約するサイト）と、町の電話。手元だけで動き、通信もしない。

- お店のページは、サイトが電話帳から作ってある。だから、店の人が知らないうちに、ページがある。
- 予約する人は、ページの電話番号にかけて、ページの振込先に、前金を払う。
- 会社も、店も、人も、電話番号も、架空のもの。
"""


class Refused(Exception):
    """できない"""


class Phones:
    """町の電話。かけると、その番号の持ち主だけが聞く"""

    def __init__(self, owners):
        self.owners, self.heard = owners, {}

    def call(self, number, words):
        """number に電話して、words を伝える"""
        person = self.owners.get(number)
        if person:
            self.heard.setdefault(person, []).append(words)


def new_shop(name, phone, bank):
    return {"name": name, "phone": phone, "bank": bank, "owner": None}


def book(shop, phones, money, guest, deposit):
    """ページを見て、予約の電話をして、前金を払う"""
    phones.call(shop["phone"], f"予約 {guest}")
    money[shop["bank"]] = money.get(shop["bank"], 0) + deposit
