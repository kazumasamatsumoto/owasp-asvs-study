"""架空の「給与アプリ」と、その記録。記録は、手元の一時フォルダの中だけに書く。

- 会社も、社員も、口座も、番地も、この演習で決めたもの。ネットワークには、1 回もつながない。
- 記録を書く所だけは、本物の logging.handlers を使う（いっぱいになると、いちばん古いファイルを消す）。
- 時計は作り物。1 行ごとに、時刻を決めて書く。
"""
import logging
import random
import tempfile
from datetime import datetime, timedelta
from pathlib import Path

STAFF = [f"社員{n:02d}" for n in range(1, 20)] + ["山田花子"]
OUTSIDE = "198.51.100.7"  # 知らない人の番地（説明用に予約された番地）
BREAK_IN = datetime(2026, 12, 16, 2, 14, 5)  # 花子さんのパスワードで、知らない人が入った時刻
PAYDAY = 25
PER_SECOND = 20  # 無いページを、1 秒に開く回数


class Log:
    """記録係。種類ごとに、target が決めた置き場へ書く"""

    def __init__(self, target, folder):
        self.book = target.open_book(folder)
        self.written = 0

    def write(self, kind, when, text):
        self.book[kind].emit(logging.makeLogRecord({"msg": f"{when:%Y-%m-%d %H:%M:%S} {text}"}))
        self.written += 1

    def close(self):
        for h in self.book.values():
            h.close()


def workday(log, day, rnd):
    """ふつうの 1 日。20 人が、1 回ログインして、4 ページ見る"""
    start = datetime(2026, 12, day, 9, 0)
    for who in STAFF:
        ip = f"203.0.113.{rnd.randrange(10, 50)}"
        log.write("login", start, f"ログイン {who} {ip}")
        for _ in range(4):
            start += timedelta(seconds=60)
            log.write("page", start, f"ページ /salary/{rnd.randrange(1, 13)} {who} {ip}")


def search(folder, word):
    """残っている全部のファイルから、word のある行を探す"""
    rows = [r for p in sorted(Path(folder).iterdir()) for r in p.read_text("utf-8").splitlines()]
    return sorted(r for r in rows if word in r), min(rows), len(rows)


def december(target, flood):
    """12 月 1 日から 25 日まで動かして、給料日に、記録を調べる"""
    rnd = random.Random(139)
    with tempfile.TemporaryDirectory() as folder:
        log = Log(target, Path(folder))
        for day in range(1, 16):
            workday(log, day, rnd)
        log.write("login", BREAK_IN, f"ログイン 山田花子 {OUTSIDE}")
        log.write("change", BREAK_IN + timedelta(seconds=48), f"振込先の変更 山田花子 {OUTSIDE}")
        first = BREAK_IN + timedelta(seconds=60)
        for n in range(flood):  # 無いページを、続けて開く
            log.write("page", first + timedelta(seconds=n // PER_SECOND), f"ページが無い /{n} {OUTSIDE}")
        for day in range(16, PAYDAY + 1):
            workday(log, day, rnd)
        log.close()
        intruder, oldest, left = search(folder, OUTSIDE)
        proof = [r for r in intruder if "ページが無い" not in r]
        return {"flood": flood, "minutes": flood // PER_SECOND // 60, "written": log.written, "left": left,
                "oldest": oldest[:19], "proof": proof, "noise": len(intruder) - len(proof)}
