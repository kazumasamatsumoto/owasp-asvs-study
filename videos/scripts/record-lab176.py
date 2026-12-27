"""Lab176 の、おたより棚のウイルス検査を、直す前・直した後・「合言葉つきだけを断る」版で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。町も人も架空のもの。「ウイルス」は、ただの目印の文字。
結果は videos/recorded/lab176.json。

    python3 -I videos/scripts/record-lab176.py
"""
import json
import platform
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab176_owl_basket"
OUT = ROOT / "videos" / "recorded" / "lab176.json"
sys.path.insert(0, str(LAB))
from _live import Refused, open_at_home, pack  # noqa: E402

READERS = 412  # おたよりを開いた人（この Lab で決めた値）
POSTS, VIRUSES, LOCKED = 1500, 12, 45  # ふつうの 1 年。ウイルス入り 12 件、悪くない合言葉つき 45 件（同じく決めた値）
WORD = b"1234"
VIRUS = "夏まつりの、出店の申し込み書".encode() + b"SAMPLE-VIRUS-A"


def load(name, no_locked=False):
    """no_locked は、合言葉つきの ZIP だけを断る行を足した版"""
    src = (LAB / f"{name}.py").read_text()
    if no_locked:
        mark = "        found = self.scan(data)\n"
        assert src.count(mark) == 1
        src = src.replace(mark, '        if data[6] & 1:\n            raise Refused("合言葉つきは、置けません")\n' + mark)
    env = {}
    exec(compile(src, f"{name}.py", "exec"), env)
    return SimpleNamespace(**env)


def post(shelf, title, data):
    try:
        return shelf.post(title, data), None
    except Refused as why:
        return None, str(why)


def attack(m, word=None, method=8):
    """ウイルス入りの ZIP を置いて、棚に並んだら、みんなが家で開く"""
    shelf = m.Shelf()
    tag, why = post(shelf, "夏まつり", pack("form.txt", VIRUS, word=word, method=method))
    hit = sum(bool(open_at_home(shelf.items["夏まつり"], word)) for _ in range(READERS)) if tag else 0
    return {"tag": tag, "why": why, "log": shelf.log, "hit": hit}


def year(m):
    shelf, count = m.Shelf(), {"posts": POSTS, "virusRefused": 0, "cleanPosted": 0, "lockedPosted": 0}
    for i in range(POSTS):
        virus, locked = i < VIRUSES, VIRUSES <= i < VIRUSES + LOCKED
        body = f"おたより {i}".encode() + (b"SAMPLE-VIRUS-B" if virus else b"")
        tag, _ = post(shelf, str(i), pack("letter.txt", body, word=WORD if locked else None))
        count["virusRefused"] += virus and tag is None
        count["cleanPosted"] += not virus and not locked and tag is not None
        count["lockedPosted"] += locked and tag is not None
    return count


bad, good, half = load("exercise"), load("solution"), load("exercise", True)
record = {"python": platform.python_version(), "readers": READERS, "word": WORD.decode(), "viruses": VIRUSES, "locked": LOCKED,
          "plain": attack(bad), "exercise": attack(bad, WORD), "solution": attack(good, WORD), "solutionMethod": attack(good, method=9),
          "half": attack(half, WORD), "halfMethod": attack(half, method=9), "year": year(bad), "yearGood": year(good)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
