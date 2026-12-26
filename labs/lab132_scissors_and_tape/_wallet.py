"""架空の「おさいふアプリ」。全部、手元のメモリの中だけで動く。

- 人もお店も、金額も架空のもの。お客さんの数、確認にかかる時間は、この演習で決めた値。
- 待ち時間は、本当には待たない。時計を先へ進めるだけの、手作りのループ（VirtualLoop）で動かす。何度動かしても、同じ結果になる。
- 口座ごとに鍵（asyncio.Lock）が 1 つ。1 人が持っている間、ほかの人は待つ。鍵は本物の asyncio のもの。
"""
import asyncio
import random

SHOP, BUS, TARO, HANAKO = 1, 2, 100, 101
CUSTOMERS, BEFORE = 200, 20  # 昼のお客さん。最初の 20 人は、太郎さんより先に払う
LUNCH, FARE, START = 850, 230, 100_000
NOON = 12 * 3600
CHECK = 0.2  # 残高の確認にかかる秒数


class VirtualLoop(asyncio.SelectorEventLoop):
    """待つ代わりに、時計を先へ進めるイベントループ"""
    now = 0.0

    def __init__(self):
        super().__init__()
        select = self._selector.select

        def skip(timeout=None):
            if timeout:
                self.now += timeout
            return select(0)

        self._selector.select = skip

    def time(self):
        return self.now


class Bank:
    def __init__(self, accounts):
        self.lock = {no: asyncio.Lock() for no in accounts}
        self.yen = {no: START for no in accounts}
        self.log = []

    async def check(self, no, yen):
        await asyncio.sleep(CHECK)
        if self.yen[no] < yen:
            raise ValueError("残高が足りません")

    async def move(self, src, dst, yen):
        await asyncio.sleep(CHECK)
        self.yen[src] -= yen
        self.yen[dst] += yen


async def _pay(target, bank, at, who, src, dst, yen, what):
    """at 秒に、画面のボタンを押す。終わった時刻を残す。終わらなければ None のまま"""
    entry = {"who": who, "what": what, "at": at, "done": None}
    bank.log.append(entry)
    await asyncio.sleep(at)
    await target.transfer(bank, src, dst, yen)
    entry["done"] = round(asyncio.get_running_loop().time(), 1)


def _run(make, until):
    """until 秒まで動かして、終わっていない分は、そこで打ち切る"""
    loop = VirtualLoop()
    asyncio.set_event_loop(loop)
    try:
        async def main():
            bank, jobs = make()
            tasks = [asyncio.create_task(j) for j in jobs]
            _, pending = await asyncio.wait(tasks, timeout=until)
            bank.held = [no for no, lock in bank.lock.items() if lock.locked()]
            for t in pending:
                t.cancel()
            await asyncio.gather(*tasks, return_exceptions=True)
            return bank
        return loop.run_until_complete(main())
    finally:
        asyncio.set_event_loop(None)
        loop.close()


def pair(target, until=3600, same=True):
    """食堂と太郎さんだけ。同じ瞬間に「払う」と「取り消す」を押す（same=False なら 10 秒ずらす）"""
    def make():
        bank = Bank([SHOP, TARO])
        gap = 0 if same else 10
        return bank, [_pay(target, bank, 1, "太郎", TARO, SHOP, LUNCH, "払う"),
                      _pay(target, bank, 1 + gap, "太郎", SHOP, TARO, LUNCH, "取り消す")]
    return _run(make, until)


def lunch(target, trouble=True):
    """12:00 から 13:00 の昼休み。12:05 に太郎さんが 2 つ同時に押す。お客さんは、帰りの 18 時にバスにも乗る"""
    def make():
        r = random.Random(132)
        people = [HANAKO + i for i in range(CUSTOMERS)]
        bank = Bank([SHOP, BUS, TARO, *people])
        times = sorted(r.uniform(5, 290) for _ in range(BEFORE)) + sorted(r.uniform(310, 3500) for _ in range(CUSTOMERS - BEFORE))
        # 花子さんは、太郎さんの次に並んでいた人
        order = people[1:BEFORE + 1] + [HANAKO] + people[BEFORE + 1:]
        jobs = [_pay(target, bank, t, no, no, SHOP, LUNCH, "昼ごはん") for t, no in zip(times, order)]
        jobs += [_pay(target, bank, 6 * 3600 + i, no, no, BUS, FARE, "帰りのバス") for i, no in enumerate(people)]
        if trouble:
            jobs += [_pay(target, bank, 300, "太郎", TARO, SHOP, LUNCH, "払う"),
                     _pay(target, bank, 300, "太郎", SHOP, TARO, LUNCH, "取り消す")]
        return bank, jobs
    return _run(make, 7 * 3600)


def unpaid(bank, what):
    return [e for e in bank.log if e["what"] == what and e["done"] is None]


def clock(sec):
    t = int(NOON + sec)
    return f"{t // 3600:02}:{t // 60 % 60:02}:{t % 60:02}"
