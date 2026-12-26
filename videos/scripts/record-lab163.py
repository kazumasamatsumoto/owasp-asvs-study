"""Lab163 の旅行の予約サイトを、直す前・直した後・部屋の種類を足した版・料金の番号だけを受け取る版で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。旅行会社も人も架空のもの。結果は videos/recorded/lab163.json。

    python3 -I videos/scripts/record-lab163.py
"""
import json
import platform
import random
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab163_sprout_tag"
OUT = ROOT / "videos" / "recorded" / "lab163.json"
sys.path.insert(0, str(LAB))
from _live import HANAKO, HARBOR, HARBOR_PRICE, KAGEROU, WORLD, WORLD_PRICE, new_site  # noqa: E402

SUITE_PRICE = 772


def fresh(source):
    env = {}
    exec(compile(source, "exercise.py", "exec"), env)
    return SimpleNamespace(**env)


def attempt(call, *args):
    """通れば払った金額、断られたらエラーの文"""
    try:
        return {"yen": call(*args)}
    except Exception as e:  # 記録のために、何のエラーかを書きとめる
        return {"error": f"{type(e).__name__}: {e}"}


def run(source, form):
    """カゲロウさんが 240 回予約し、その後で花子さんが、正しい料金で予約する"""
    m, site = fresh(source), new_site()
    rooms, full = site.tours[WORLD]["left"], site.prices[WORLD_PRICE]["yen"]
    tries = [attempt(m.book, site, form, KAGEROU) for _ in range(rooms)]
    got = [b for b in site.bookings if b["name"] == KAGEROU and b["tour"] == site.tours[WORLD]["title"]]
    hanako = attempt(m.book, site, {"tour": WORLD, "price": WORLD_PRICE}, HANAKO)
    return {"form": form, "rooms": rooms, "first": tries[0], "got": len(got), "refused": sum("error" in t for t in tries),
            "paid": sum(b["yen"] for b in got), "worth": len(got) * full, "hanako": hanako, "sample": got[:1]}


def ordinary(source, people=500):
    """ふつうの 500 人。画面の通り、選んだ旅行の料金で予約する"""
    m, site, r = fresh(source), new_site(), random.Random(163)
    right = 0
    for i in range(people):
        number = r.choice(list(site.prices))
        price = site.prices[number]
        right += m.book(site, {"tour": price["tour"], "price": number}, f"客{i}") == price["yen"]
    one = {"tour": WORLD, "price": WORLD_PRICE, "yen": 1}
    return {"people": people, "right": right, "amount": attempt(m.book, new_site(), one, KAGEROU),
            "noPrice": attempt(m.book, new_site(), {"tour": WORLD, "price": 999}, KAGEROU)}


def change(source, a, b):
    assert source.count(a) == 1, a
    return source.replace(a, b)


bad, good = (LAB / "exercise.py").read_text(), (LAB / "solution.py").read_text()


# クイズ：直した後に、「部屋の種類」を足す。旅行と料金の組は、確かめたまま
def suite():
    source = change(good, '"tour": tour["title"], ', '"tour": tour["title"], "room": form["room"], ')
    m, site = fresh(source), new_site()
    site.prices[WORLD_PRICE]["room"] = "内側"
    site.prices[SUITE_PRICE] = {"tour": WORLD, "room": "スイート", "yen": 12800000}
    form = {"tour": WORLD, "room": "スイート", "price": WORLD_PRICE}
    result = attempt(m.book, site, form, KAGEROU)
    other = attempt(m.book, site, {**form, "price": HARBOR_PRICE}, KAGEROU)
    return {"form": form, "suite": site.prices[SUITE_PRICE]["yen"], "result": result, "booking": site.bookings[0], "harbor": other}


# もっとよい形：料金の番号だけを受け取り、旅行は、その料金の行から読む
def derive():
    source = change(bad, '    tour = site.tours.get(form["tour"])\n    price = site.prices.get(form["price"])\n',
                    '    price = site.prices.get(form["price"])\n    tour = price and site.tours[price["tour"]]\n')
    m, site = fresh(source), new_site()
    cheap = attempt(m.book, site, {"tour": WORLD, "price": HARBOR_PRICE}, KAGEROU)
    world = attempt(m.book, site, {"price": WORLD_PRICE}, HANAKO)
    return {"cheap": cheap, "cheapTour": site.bookings[0]["tour"], "world": world, "worldTour": site.bookings[1]["tour"]}


attack = {"tour": WORLD, "price": HARBOR_PRICE}
record = {"python": platform.python_version(), "harbor": new_site().prices[HARBOR_PRICE], "world": new_site().prices[WORLD_PRICE],
          "harborTour": HARBOR, "small": ordinary(bad), "exercise": run(bad, attack), "solution": run(good, attack),
          "suite": suite(), "derive": derive()}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
