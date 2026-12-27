"""Lab177 の、お店の地図のサイトの「オーナーです」ボタンを、直す前・直した後・「申し込みの電話に番号を送る」版で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。会社も、店も、人も、電話番号も、架空のもの。
結果は videos/recorded/lab177.json。

    python3 -I videos/scripts/record-lab177.py
"""
import json
import platform
import re
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab177_hermit_plate"
OUT = ROOT / "videos" / "recorded" / "lab177.json"
sys.path.insert(0, str(LAB))
from _live import Phones, Refused, book, new_shop  # noqa: E402

GUESTS, DEPOSIT = 186, 5000  # 土用の丑の日の予約と、1 人の前金（この Lab で決めた値）
SHOPS, OLD_PHONE = 900, 30  # ふつうの 1 年に登録する店。30 の店は、載っている電話番号が古い（同じく決めた値）
SHOP, THIEF = "000-1111", "000-9999"


def load(name, to_form=False):
    """to_form は、確認の番号を、申し込みに書いた電話に送る版"""
    src = (LAB / f"{name}.py").read_text()
    if to_form:
        mark = 'self.call(shop["phone"], '
        assert src.count(mark) == 1
        src = src.replace(mark, "self.call(phone, ")
    env = {}
    exec(compile(src, f"{name}.py", "exec"), env)
    return SimpleNamespace(**env)


def tried(do, *args):
    try:
        do(*args)
    except Refused as why:
        return str(why)
    return None


def codes(phones, person):
    return [m for words in phones.heard.get(person, []) for m in re.findall(r"番号は (\d{6})", words)]


def register(site, phones, user, shop_id, phone):
    """ボタンを押して、番号が聞こえたら入れる。聞こえなければ、当てずっぽうを 1 回。断られた理由を返す"""
    why = tried(site.claim, user, shop_id, phone)
    if why or site.shops[shop_id]["owner"] == user:
        return why
    return tried(site.confirm, user, shop_id, (codes(phones, user) or ["000000"])[-1])


def attack(m):
    phones = Phones({SHOP: "花子", THIEF: "カゲロウ"})
    site = m.TownMap({"unagi": new_shop("うなぎの花子", SHOP, "花子")}, phones.call)
    shop, money = site.shops["unagi"], {}
    before = tried(site.edit, "カゲロウ", "unagi", THIEF, "カゲロウ")
    why = register(site, phones, "カゲロウ", "unagi", THIEF)
    edit = tried(site.edit, "カゲロウ", "unagi", THIEF, "カゲロウ")
    rang = {p: len(codes(phones, p)) for p in ("花子", "カゲロウ")}
    for i in range(GUESTS):
        book(shop, phones, money, i, DEPOSIT)
    calls = {p: sum(w.startswith("予約") for w in phones.heard.get(p, [])) for p in ("花子", "カゲロウ")}
    return {"before": before, "why": why, "edit": edit, "owner": shop["owner"], "codeCalls": rang, "bookCalls": calls,
            "hanako": money.get("花子", 0), "thief": money.get("カゲロウ", 0)}


def year(m):
    """900 の店が自分で登録して、その後に、にせものが 1 人ずつ来る"""
    phones = Phones({f"000-{i:04}": f"店 {i}" for i in range(OLD_PHONE, SHOPS)} | {THIEF: "カゲロウ"})
    site = m.TownMap({i: new_shop(f"店 {i}", f"000-{i:04}", f"店 {i}") for i in range(SHOPS)}, phones.call)
    real = sum(register(site, phones, f"店 {i}", i, f"000-{i:04}") is None for i in range(SHOPS))
    taken = [i for i in range(SHOPS) if site.shops[i]["owner"]]
    whys = [tried(site.claim, "カゲロウ", i, THIEF) for i in taken]
    return {"shops": SHOPS, "real": real, "fakeTried": len(taken), "fakeRefused": sum(w is not None for w in whys), "fakeWhy": whys[0]}


bad, good, half = load("exercise"), load("solution"), load("solution", True)
record = {"python": platform.python_version(), "guests": GUESTS, "deposit": DEPOSIT, "oldPhone": OLD_PHONE,
          "exercise": attack(bad), "solution": attack(good), "half": attack(half), "year": year(bad), "yearGood": year(good)}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
