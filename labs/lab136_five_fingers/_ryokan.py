"""架空の「海辺の旅館の、スマホの鍵アプリ」。全部、手元のメモリの中だけで動く。

- 旅館も、部屋も、予約も、この演習で決めたもの。
- 「10 日の夜」は、10 日の昼 11 時から、次の日の昼 11 時まで（11 時が、帰る時刻）。
"""
import random
from collections import namedtuple
from datetime import date, datetime, time, timedelta

Stay = namedtuple("Stay", "room guest check_in check_out")

FIRST = date(2027, 1, 1)
DAYS = 31
ROOMS = [f"{floor}{n:02}" for floor in (1, 2, 3) for n in range(1, 9)]  # 24 部屋
BEFORE = Stay("203", "前のお客さん", date(2027, 1, 10), date(2027, 1, 12))
HANAKO = Stay("203", "花子さん", date(2027, 1, 12), date(2027, 1, 14))


def bookings():
    """1 月の予約。1 部屋ずつ、1〜3 泊の人が続けて泊まる。ときどき空く（種を固定した乱数）"""
    rnd = random.Random(136)
    end = FIRST + timedelta(days=DAYS)
    out = [BEFORE, HANAKO]
    for room in ROOMS:
        parts = [(FIRST, BEFORE.check_in), (HANAKO.check_out, end)] if room == BEFORE.room else [(FIRST, end)]
        for day, stop in parts:
            while day < stop:
                if rnd.random() < 0.3:  # 予約の無い夜
                    day += timedelta(days=1)
                    continue
                leave = min(day + timedelta(days=rnd.choice([1, 1, 2, 2, 3])), stop)
                out.append(Stay(room, f"お客さん{len(out) + 1}", day, leave))
                day = leave
    return sorted(out)


BOOKINGS = bookings()


def night_of(now):
    """その時刻は、何日の夜か。昼の 11 時までは、前の日の夜の続き"""
    return (now - timedelta(hours=11)).date()


def opens(target, stay, now):
    """この人の鍵で、部屋が開くか"""
    return night_of(now) in target.nights(stay.check_in, stay.check_out)


def sleeping(room, night):
    """その夜、その部屋に泊まっている人。だれもいなければ None"""
    return next((s for s in BOOKINGS if s.room == room and s.check_in <= night < s.check_out), None)


def month(target):
    """1 月の毎晩 11 時に、全部の鍵を試す"""
    out = {"intruded": [], "free": [], "locked_out": []}
    for s in BOOKINGS:
        for i in range(DAYS):
            night = FIRST + timedelta(days=i)
            opened, who = opens(target, s, datetime.combine(night, time(23))), sleeping(s.room, night)
            if opened and who is None:
                out["free"].append((s, night))        # 予約の無い部屋に、入れる
            elif opened and who != s:
                out["intruded"].append((s, night))    # ほかの人が寝ている部屋に、入れる
            elif not opened and who == s:
                out["locked_out"].append((s, night))  # 自分の部屋に、入れない
    return out
