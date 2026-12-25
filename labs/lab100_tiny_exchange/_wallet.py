"""両替アプリ「こぜに両替」。お店も人も架空のもの。手元のメモリの中だけで動き、通信はしない。

- 1 ドル ＝ 156 円。円とドルのどちら向きも、同じ値段で、手数料なしで両替できる。
- 円は 1 円、ドルは 1 セント（0.01 ドル）が、いちばん小さい単位。1 セント ＝ 1.56 円。
- 端数の扱いは、直す対象の to_cents(yen) と to_yen(cents) が決める。
"""
RATE = 156  # 1 ドル（100 セント）の値段（円）
OTOSHIDAMA = 10_000


class Wallet:
    def __init__(self, yen: int = OTOSHIDAMA):
        self.yen, self.cents, self.count, self.refused = yen, 0, 0, 0

    def buy_dollars(self, app, yen: int) -> int:
        """円を渡して、ドルを受け取る。断られたら、円は減らない。"""
        assert 0 < yen <= self.yen
        got = self._ask(app.to_cents, yen)
        if got is not None:
            self.yen, self.cents = self.yen - yen, self.cents + got
        return got or 0

    def buy_yen(self, app, cents: int) -> int:
        """ドルを渡して、円を受け取る。"""
        assert 0 < cents <= self.cents
        got = self._ask(app.to_yen, cents)
        if got is not None:
            self.cents, self.yen = self.cents - cents, self.yen + got
        return got or 0

    def _ask(self, rule, amount: int):
        try:
            got = rule(amount)
        except ValueError:
            self.refused += 1
            return None
        self.count += 1
        return got


def at_once(app) -> dict:
    """ふつうの使い方。10,000 円をまとめて両替して、まとめて戻す。"""
    w = Wallet()
    w.buy_dollars(app, w.yen)
    cents = w.cents
    w.buy_yen(app, cents)
    return {"start": OTOSHIDAMA, "cents": cents, "end": w.yen, "count": w.count}


def one_yen(app) -> dict:
    """1 円だけ両替して、返ってきたドルを、すぐ円に戻す。"""
    w = Wallet(1)
    cents = w.buy_dollars(app, 1)
    if cents:
        w.buy_yen(app, cents)
    return {"cents": cents, "end": w.yen, "refused": w.refused}


def tiny(app, trips: int = 3) -> dict:
    """1 円ずつドルに換え、全部換えたら 1 セントずつ円に戻す。これを 3 往復。断られたら、そこでやめる。"""
    w = Wallet()
    history = [w.yen]
    for _ in range(trips):
        while w.yen and w.buy_dollars(app, 1):
            pass
        while w.cents and w.buy_yen(app, 1):
            pass
        history.append(w.yen)
    return {"history": history, "count": w.count, "refused": w.refused}


def gains(app, limit: int = OTOSHIDAMA) -> dict:
    """1 円から 10,000 円まで、全部の金額で往復して、増えてしまう金額を数える。"""
    bad = []
    for yen in range(1, limit + 1):
        w = Wallet(yen)
        w.buy_dollars(app, yen)
        if w.cents:
            w.buy_yen(app, w.cents)
        if w.yen > yen:
            bad.append(yen)
    return {"tried": limit, "gain": len(bad), "first": bad[:8]}
