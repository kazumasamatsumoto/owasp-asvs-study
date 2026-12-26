"""架空のケーキ屋さんと花屋さんの、メールのやり取り。時計はプログラムの中だけで進み、外にはメールを出さない。

- お店も人もドメインも架空のもの（.example は、説明用に決められた、だれも持っていない名前）。
- 1 通が届くまでの時間（1 秒）、24 時間に送れる数（10,000 通）、予約の数（60 人）は、この演習で決めた値。
"""
from collections import deque
from email.message import EmailMessage

CAKE = "yoyaku@cake.example"
FLOWER = "info@flower.example"
LIMIT = 10_000  # 1 つのお店が、24 時間に送れるメールの数
NIGHT = 10 * 60 * 60  # 22:00 から、次の日の 8:00 まで（秒）


class LimitReached(Exception):
    """24 時間に送れる数を、使い切った"""


class World:
    """now は、22:00 からの秒数。届いた順に、お店の係（プログラム）へ渡す"""

    def __init__(self):
        self.now, self.queue, self.shops, self.log = 0, deque(), {}, []

    def post(self, mail):
        self.queue.append((self.now + 1, mail))  # 1 秒後に届く

    def run_until(self, end):
        while self.queue and self.queue[0][0] <= end:
            self.now, mail = self.queue.popleft()
            self.log.append((self.now, mail["From"], mail["To"], mail["Subject"]))
            shop = self.shops.get(mail["To"])
            if shop:
                shop.received += 1
                try:
                    shop.answer(shop, mail)
                except LimitReached:
                    shop.stopped_at = shop.stopped_at or self.now
        self.now = end


class Shop:
    def __init__(self, world, address, answer):
        self.world, self.address, self.answer = world, address, answer
        self.sent, self.received, self.stopped_at, self._replied = 0, 0, None, set()
        world.shops[address] = self

    def send(self, mail):
        if self.sent >= LIMIT:
            raise LimitReached(self.address)
        self.sent += 1
        self.world.post(mail)

    def first_today(self, address):
        """この相手に返事をするのが、きょう初めてなら True（返事をした相手を覚えておく）"""
        first = address not in self._replied
        self._replied.add(address)
        return first


def write(sender, to, subject, text="こんばんは。"):
    mail = EmailMessage()
    mail["From"], mail["To"], mail["Subject"] = sender, to, subject
    mail.set_content(text)
    return mail


def flower_reply(shop, mail):
    """花屋さんの自動返信。ほかの会社が作ったもので、こちらでは直せない"""
    shop.send(write(shop.address, mail["From"], "お問い合わせを受け付けました", "花屋です。順番にお答えします。"))


def one_night(auto_reply):
    """22:00 に、花屋さんを名乗るメールが 1 通だけ届く。それから朝の 8:00 まで"""
    world = World()
    cake, flower = Shop(world, CAKE, auto_reply), Shop(world, FLOWER, flower_reply)
    world.post(write(FLOWER, CAKE, "こんばんは"))
    world.run_until(NIGHT)
    return world, cake, flower


def morning(cake, customers=60):
    """朝、60 人が予約する。確認メールを送れた人数を返す"""
    sent = 0
    for n in range(customers):
        try:
            cake.send(write(CAKE, f"customer{n + 1:02}@mail.example", "ご予約の確認", "ケーキのご予約を、承りました。"))
            sent += 1
        except LimitReached:
            pass
    return sent
