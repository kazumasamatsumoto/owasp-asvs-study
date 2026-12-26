"""Lab167 の動物園の係のアプリを、直す前・直した後・役を 2 つに分けた版で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。動物園も人も架空のもの。結果は videos/recorded/lab167.json。

    python3 -I videos/scripts/record-lab167.py
"""
import json
import platform
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab167_tanuki_shoulders"
OUT = ROOT / "videos" / "recorded" / "lab167.json"
sys.path.insert(0, str(LAB))
from _live import CAGES, ROLES, Person, login, new_zoo, open_all, use_link  # noqa: E402

EVIL = "kagerou@evil.example"
STAFF = {"園長": 1, "飼育員": 27, "売店": 18, "案内": 14}  # 人数は、この Lab で決めた値（合計 60 人）
YEAR = 240  # 1 年の、名簿の直しの数と、リンクの数（この Lab で決めた値）


def fresh(name):
    env = {}
    exec(compile((LAB / f"{name}.py").read_text(), f"{name}.py", "exec"), env)
    return SimpleNamespace(**env)


def attempt(call, *args):
    try:
        return "ok", call(*args)
    except Exception as e:  # 記録のために、何のエラーかを書きとめる
        return f"{type(e).__name__}: {e}", None


def zoo_with(*kagerou_roles):
    people = [Person("園長", "園長"), Person("カゲロウ", *kagerou_roles)]
    people += [Person(f"{role} {n}", role) for role, count in STAFF.items() for n in range(1, count + 1) if (role, n) not in {("園長", 1), ("売店", 1)}]
    return new_zoo(*people)


def night(m, *roles, edit=True, send=True):
    """夜、カゲロウさんが、園長のメールを直し（edit）、リンクを送り（send）、届いたら園長になって、おりを開ける"""
    zoo = zoo_with(*roles)
    boss, me = zoo.people["園長"], zoo.people["カゲロウ"]
    out = {"direct": attempt(open_all, zoo, me)[0], "can": sorted(me.can)}
    out["edit"] = attempt(m.edit_contact, zoo, me, boss, EVIL)[0] if edit else None
    out["send"] = attempt(m.send_reset, zoo, me, boss)[0] if send else None
    out["mine"], out["boss"] = len(zoo.inbox.get(EVIL, [])), len(zoo.inbox.get("園長@zoo.example", []))
    if out["mine"]:
        use_link(zoo, zoo.inbox[EVIL][-1], "my-new-password")
    old = boss.password
    login_as = attempt(login, zoo, "園長", "my-new-password")
    out["login"] = login_as[0]
    if login_as[1]:
        attempt(open_all, zoo, login_as[1])
        assert old == "my-new-password"
    out["open"] = zoo.open_cages
    return out


def year(m):
    """ふつうの 1 年。売店の係が、60 人の名簿を順に直し、リンクを送る。断られた分は、園長が直す"""
    zoo = zoo_with("売店")
    people, clerk, boss = list(zoo.people.values()), zoo.people["売店 2"], zoo.people["園長"]
    edits = {"clerk": 0, "boss": 0}
    links = 0
    for i in range(YEAR):
        p, new = people[i * 7 % len(people)], f"new{i}@zoo.example"
        if attempt(m.edit_contact, zoo, clerk, p, new)[0] == "ok":
            edits["clerk"] += 1
        else:
            m.edit_contact(zoo, boss, p, new)
            edits["boss"] += 1
        assert p.email == new
        m.send_reset(zoo, clerk, p)
        links += len(zoo.inbox[new]) == 1 and zoo.links[zoo.inbox[new][0]] is p
    guide = zoo.people["案内 1"]
    return {"edits": YEAR, **edits, "links": links, "guide": attempt(m.edit_contact, zoo, guide, clerk, EVIL)[0]}


bad, good = fresh("exercise"), fresh("solution")
record = {"python": platform.python_version(), "cages": CAGES, "staff": sum(STAFF.values()),
          "editOnly": night(bad, "売店", send=False), "sendOnly": night(bad, "売店", edit=False),
          "exercise": night(bad, "売店"), "solution": night(good, "売店"), "year": year(bad), "yearGood": year(good)}
# クイズ：コードは直さず、役を 2 つに分ける。名簿は売店、リンクは案内
ROLES["売店"], ROLES["案内"] = {"edit_contact"}, {"send_reset"}
record |= {"splitShop": night(bad, "売店"), "splitGuide": night(bad, "案内"), "splitBoth": night(bad, "売店", "案内"), "goodBoth": night(good, "売店", "案内")}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
