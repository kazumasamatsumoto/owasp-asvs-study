"""Lab169 の、お医者さんに相談するアプリを、直す前・直した後・病院だけを直した版で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。病院も人も架空のもの。結果は videos/recorded/lab169.json。

    python3 -I videos/scripts/record-lab169.py
"""
import json
import multiprocessing
import platform
import sys
import time
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab169_fox_courier"
OUT = ROOT / "videos" / "recorded" / "lab169.json"
sys.path.insert(0, str(LAB))
from _live import FakeAnswerWifi, FoxWifi, Refused, Wifi, peek, send  # noqa: E402

PEOPLE = 180  # その日、空港の Wi-Fi から相談した人の数（この Lab で決めた値）
YEAR, OLD_PHONES = 3_000, 40  # ふつうの 1 年の相談の数と、そのうち古いスマホの数（この Lab で決めた値）
HANAKO = "来月、手術です。会社には、まだ言えません"


def load(name):
    env = {}
    exec(compile((LAB / f"{name}.py").read_text(), f"{name}.py", "exec"), env)
    return SimpleNamespace(**env)


def text(i):
    return HANAKO if i == 0 else f"{i + 1} 番の相談です"


def day(phone, hospital, wifi, pool=None):
    """180 人が、1 通ずつ送る。その後で、Wi-Fi の持ち主が、控えを全部開けてみる"""
    arrived, refused = 0, []
    for i in range(PEOPLE):
        try:
            arrived += send(phone, hospital, wifi, text(i)) == text(i)
        except Refused as e:
            refused.append(str(e))
    start = time.perf_counter()
    boxes = [box for _, box in wifi.seen]
    if pool:  # 強い暗号は、全部試しても開かないので時間がかかる。手分けして試す
        opened = pool.map(peek, boxes, chunksize=5)
    else:
        opened = [peek(box) for box in boxes]
    seconds = time.perf_counter() - start
    read = [t for t, _ in opened if t is not None]
    return {"arrived": arrived, "refused": len(refused), "why": sorted(set(refused)), "sealed": len(wifi.seen),
            "ciphers": sorted({c for c, _ in wifi.seen}), "read": len(read), "right": sum(t in map(text, range(PEOPLE)) for t in read),
            "first": read[0] if read else None, "tried": opened[0][1] if opened else 0, "seconds": round(seconds, 1)}


def year(app):
    wifi, arrived, refused = Wifi(), 0, []
    for i in range(YEAR):
        try:
            arrived += send(app, app, wifi, text(i), ["old"] if i < OLD_PHONES else None) == text(i)
        except Refused as e:
            refused.append(str(e))
    used = [c for c, _ in wifi.seen]
    return {"sent": YEAR, "arrived": arrived, "new": used.count("new"), "old": used.count("old"), "refused": len(refused), "why": sorted(set(refused))}


def reason(f, *args):
    try:
        return f(*args)
    except Refused as e:
        return f"Refused: {e}"


def main(pool):
    bad, good = load("exercise"), load("solution")
    wifi = Wifi()
    send(bad, bad, wifi, HANAKO)
    record = {
        "python": platform.python_version(), "people": PEOPLE, "keys": {"old": 256 ** 2, "newDigits": len(str(256 ** 32))},
        "offer": {"sent": bad.CIPHERS, "arrived": FoxWifi().to_hospital(bad.CIPHERS), "picked": bad.choose(FoxWifi().to_hospital(bad.CIPHERS))},
        "none": {"hospital": reason(bad.choose, []), "phone": reason(bad.accept, "none")},
        "plain": day(bad, bad, Wifi(), pool), "exercise": day(bad, bad, FoxWifi()), "solution": day(good, good, FoxWifi()),
        "solutionFake": day(good, good, FakeAnswerWifi()), "solutionPlain": day(good, good, Wifi(), pool),
        "hospitalOnlyFox": day(bad, good, FoxWifi()), "hospitalOnlyFake": day(bad, good, FakeAnswerWifi(), pool),
        "year": year(bad), "yearGood": year(good), "sealedHex": wifi.seen[0][1].hex()[:48],
    }
    OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
    print(json.dumps(record, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    with multiprocessing.Pool(4) as workers:
        main(workers)
