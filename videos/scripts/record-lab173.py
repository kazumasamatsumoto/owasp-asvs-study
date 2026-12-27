"""Lab173 の、3 つの入り口を、直す前・直した後・電話だけ直した版で動かして録る。

手元の Python だけで動かす（電話はかけず、ネットワークにもつながない）。会社も人も架空のもの。結果は videos/recorded/lab173.json。

    python3 -I videos/scripts/record-lab173.py
"""
import json
import platform
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab173_kitchen_door"
OUT = ROOT / "videos" / "recorded" / "lab173.json"
sys.path.insert(0, str(LAB))
from _live import MEMBERS, Member, Refused, add, reopen, to_voucher  # noqa: E402

NUMBER, PIN, SAVED = 2046, "4071", 386_000  # この Lab で決めた値
SECONDS, START = 6, 22 * 3600  # 電話で 1 回試すのに 6 秒、夜 10 時から（この Lab で決めた値）
PEOPLE, MONTHS, FORGOT = 1500, 12, 50  # 会員の数・月の数・50 人に 1 人が暗証番号を忘れて、電話で 8 回まちがえる
DOORS = ("app_login", "phone_login", "keitai_login")


def load(name, phone_only=False):
    """phone_only は、共通の場所を作らず、電話の係にだけ、アプリと同じ行を書き足した版"""
    src = (LAB / f"{name}.py").read_text()
    if phone_only:
        app = src[src.index('    """アプリ"""\n') + len('    """アプリ"""\n'):src.index("def phone_login")]
        head = '    """電話の自動音声"""\n'
        a, b = src.index(head) + len(head), src.index("def keitai_login")
        src = src[:a] + app + src[b:]
    env = {}
    exec(compile(src, f"{name}.py", "exec"), env)
    return SimpleNamespace(**env)


def hanako():
    MEMBERS.clear()
    return add(Member(NUMBER, "花子", PIN, SAVED))


def knock(m, door, pin):
    try:
        return getattr(m, door)(NUMBER, pin), None
    except Refused as why:
        return None, str(why)


def clock(seconds):
    t = (START + seconds) % 86400
    return f"{t // 3600}:{t % 3600 // 60:02d}"


def guess(m, door):
    """0000 から順に試す。止められたら、やめる"""
    who, replies = hanako(), []
    for n in range(10_000):
        got, why = knock(m, door, f"{n:04d}")
        if got:
            return {"opened": True, "tries": n + 1, "pin": f"{n:04d}", "first": replies[:3], "yen": to_voucher(got), "left": who.saved, "misses": who.misses, "clock": clock((n + 1) * SECONDS)}
        replies.append(why)
        if "止めました" in why:
            break
    right = knock(m, door, PIN)[1]
    return {"opened": False, "wrong": len(replies) - 1, "stop": replies[-1], "rightPin": right, "yen": 0, "left": who.saved, "misses": who.misses}


def attack(m):
    return {door.removesuffix("_login"): guess(m, door) for door in DOORS}


def year(m):
    """ふつうの 1 年。月に 1 回ずつ、アプリと電話で入る。50 人に 1 人は、1 回だけ、電話で 8 回まちがえる"""
    MEMBERS.clear()
    people = [add(Member(3000 + i, f"会員{i + 1}", f"{i * 37 % 9000 + 1000}", 10_000 + i)) for i in range(PEOPLE)]
    right = window = 0
    for month in range(MONTHS):
        for i, who in enumerate(people):
            if month == 5 and i % FORGOT == 0:
                for n in range(8):
                    try:
                        m.phone_login(who.number, f"000{n}")
                    except Refused:
                        pass
                try:
                    m.app_login(who.number, who.pin)
                except Refused:
                    window += 1
                    reopen(who)
            right += (m.app_login(who.number, who.pin) is who) + (m.phone_login(who.number, who.pin) is who)
    return {"people": PEOPLE, "uses": PEOPLE * MONTHS * 2, "right": right, "window": window}


bad, good, phone = load("exercise"), load("solution"), load("exercise", True)
record = {"python": platform.python_version(), "saved": SAVED, "pin": PIN, "exercise": attack(bad), "solution": attack(good), "phoneOnly": attack(phone),
          "year": year(bad), "yearGood": year(good)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
