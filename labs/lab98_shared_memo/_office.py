"""会社の明細サイト「こだま商事 マイページ」。会社も人も架空のもの。手元のメモリの中だけで動き、通信はしない。

- 社員が Cookie を持って、ボーナスの明細のページを開く。サイトは my_slip(office, cookie) で、1 人分の明細を返す。
- 1 つのスレッドで、大勢を順番に相手する（asyncio）。データベースの返事を待つ間は、次の人の相手をする。
- 待ち時間は、時計の代わりに「目盛り」で数える（毎回同じ結果になるように）。1 目盛りごとに、ほかの人へ順番が回る。
"""
import asyncio
import random

STAFF = 240
BONUS = {"太郎": 412000, "花子": 648000}


async def ticks(n: int) -> None:
    for _ in range(n):
        await asyncio.sleep(0)


class Office:
    def __init__(self, waits: dict[str, int], bonus: dict[str, int]):
        self.waits, self.bonus = waits, bonus
        self.sessions = {f"sid-{i:03}": name for i, name in enumerate(bonus)}

    def cookie_of(self, name: str) -> str:
        return next(sid for sid, n in self.sessions.items() if n == name)

    def who(self, cookie: str) -> str:
        """Cookie から、ログイン中の人の名前を調べる。"""
        return self.sessions[cookie]

    async def is_open(self, cookie: str) -> None:
        """明細の公開日を過ぎたかを、データベースに聞く。返事を待つ間に、ほかの人の番になる。"""
        await ticks(self.waits[self.sessions[cookie]])

    def slip(self, name: str) -> dict:
        """その人の、ボーナスの明細。"""
        return {"name": name, "bonus": self.bonus[name]}


async def _visit(site, office: Office, name: str, start: int) -> dict:
    await ticks(start)
    got = await site.my_slip(office, office.cookie_of(name))
    return {"who": name, "start": start, "end": start + office.waits[name], "shown": got["name"], "bonus": got["bonus"]}


def two(site) -> list[dict]:
    """太郎さんが開いて、待っている間に、花子さんも開く。"""
    office = Office({"太郎": 6, "花子": 6}, BONUS)

    async def run():
        return await asyncio.gather(_visit(site, office, "太郎", 0), _visit(site, office, "花子", 3))
    return asyncio.run(run())


def _company(members: int) -> tuple[Office, dict[str, int]]:
    rng = random.Random(98)
    names = ["太郎", "花子"] + [f"社員{i:03}" for i in range(3, members + 1)]
    bonus = {n: BONUS.get(n) or rng.randrange(200, 900) * 1000 for n in names}
    office = Office({n: rng.randrange(3, 13) for n in names}, bonus)
    return office, {n: rng.randrange(0, members * 5) for n in names}


def _count(rows: list[dict]) -> dict:
    return {"staff": len(rows), "wrong": sum(r["shown"] != r["who"] for r in rows), "ok": [r["shown"] == r["who"] for r in rows]}


def together(site, members: int = STAFF) -> dict:
    """朝 9 時の公開に合わせて、社員が次々と開く。前の人が終わるのは待たない。"""
    office, starts = _company(members)

    async def run():
        return await asyncio.gather(*(_visit(site, office, n, starts[n]) for n in starts))
    return _count(asyncio.run(run()))


def one_by_one(site, members: int = STAFF) -> dict:
    """公開前の試験。同じ社員が、1 人ずつ、前の人が終わってから開く。"""
    office, starts = _company(members)

    async def run():
        return [await _visit(site, office, n, 0) for n in starts]
    return _count(asyncio.run(run()))
