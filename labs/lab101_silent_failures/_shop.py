"""ポイントのお店「ふくふくポイント」。お店も人も架空のもの。手元のメモリの中だけで動き、通信はしない。

- 会員は 3,000 人。そのうち 36 人が、よくあるパスワード 123456 を使っている（この演習で決めた数）。
- お正月休みの 3 日間（72 時間）、お店の人は休み。1 時間ごとに、警報の係 alarm(rows) が、その 1 時間の記録を見る。
- 知らない人が、会員 3,000 人に 1 回ずつ、123456 を試す。3 日間に、ならして試す。
- ふだんの会員も、1 時間に 20 人くらいがログインし、何人かは 1 回だけ打ち間違える。
- 警報が鳴ると、お店の人は「メールに届く番号も聞く」に切り替える。その後は、パスワードが合っても、知らない人は入れない。
"""
import random

MEMBERS, HOURS, COMMON, WEAK = 3000, 72, "123456", 36


class Shop:
    def __init__(self, seed: int = 101):
        rng = random.Random(seed)
        self.names = [f"会員{i:04}" for i in range(1, MEMBERS + 1)]
        weak = set(rng.sample(self.names, WEAK))
        self._passwords = {n: COMMON if n in weak else f"pw-{rng.randrange(10**9):09}" for n in self.names}
        self.hour, self.log, self.ask_code = 0, [], False

    def password_ok(self, name: str, password: str) -> bool:
        return self._passwords[name] == password  # 演習なので、そのまま比べる（本物はハッシュで。lab03）

    def write(self, what: str, name: str) -> None:
        """記録に 1 行足す。いつ・何が・だれの名前で。打ったパスワードは書かない（lab38）。"""
        self.log.append({"hour": self.hour, "what": what, "name": name})


def _run(app, attack: bool) -> dict:
    shop, rng = Shop(), random.Random(778)
    targets = shop.names[:]
    rng.shuffle(targets)
    opened, failed, logged, alarm_at = 0, [], [], None
    for shop.hour in range(HOURS):
        misses, before = 0, len(shop.log)
        todo = []
        for name in rng.sample(shop.names, 20):  # ふだんの会員。5 回に 1 回ほど、先に 1 回打ち間違える
            if rng.random() < 0.2:
                todo.append((name, "typo", False))
            todo.append((name, shop._passwords[name], False))
        if attack:
            now = targets[MEMBERS * shop.hour // HOURS: MEMBERS * (shop.hour + 1) // HOURS]
            todo += [(name, COMMON, True) for name in now]
        for name, password, stranger in todo:
            ok = app.login(shop, name, password)
            misses += not ok
            opened += ok and stranger and not shop.ask_code
        rows = shop.log[before:]
        failed.append(misses)
        logged.append(sum(r["what"] == "失敗" for r in rows))
        if alarm_at is None and app.alarm(rows):
            alarm_at, shop.ask_code = shop.hour + 1, True
    return {"opened": opened, "failed": failed, "logged": logged, "alarmAt": alarm_at,
            "success": sum(r["what"] == "成功" for r in shop.log), "last": shop.log[-6:],
            "mostPerName": _most([r["name"] for r in shop.log if r["what"] == "失敗"])}


def _most(names: list[str]) -> int:
    return max((names.count(n) for n in set(names)), default=0)


def holidays(app) -> dict:
    """お正月の 3 日間。知らない人が、全員に 1 回ずつ試す。"""
    return _run(app, attack=True)


def quiet(app) -> dict:
    """知らない人が来ない、ふつうの 3 日間。"""
    return _run(app, attack=False)
