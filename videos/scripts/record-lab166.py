"""Lab166 の銀行の「見るだけ」を、直す前・直した後・張り紙に 1 行足した版で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。銀行も人も架空のもの。結果は videos/recorded/lab166.json。

    python3 -I videos/scripts/record-lab166.py
"""
import json
import platform
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab166_polite_goat"
OUT = ROOT / "videos" / "recorded" / "lab166.json"
sys.path.insert(0, str(LAB))
from _live import ACTIONS, HANAKO, KAGEROU, STRANGER, morning, new_account, request, send  # noqa: E402

PEOPLE, DAYS = 240, 30  # 相談に来た人数と日数は、この Lab で決めた値
OLD = ["send", "withdraw", "limit", "close"]
DETAILS = {"send": {"yen": 1000, "to": KAGEROU}, "withdraw": {"yen": 1000}, "limit": {"yen": 9_000_000}, "close": {}}


def fresh(source):
    env = {}
    exec(compile(source, "exercise.py", "exec"), env)
    return SimpleNamespace(**env)


def attempt(call, *args, **kw):
    try:
        return "ok", call(*args, **kw)
    except Exception as e:  # 記録のために、何のエラーかを書きとめる
        return f"{type(e).__name__}: {e}", None


def accounts():
    """花子さんは 120 万円。ほかの 239 人の残高は、20 万〜139 万円（この Lab で決めた値）"""
    return [new_account(HANAKO, 1_200_000, [KAGEROU])] + [
        new_account(f"お客さん {n}", 200_000 + n * 37 % 120 * 10_000, [KAGEROU]) for n in range(2, PEOPLE + 1)]


def night(source, action="schedule"):
    """夜、カゲロウさんが、見せてもらった口座の全部で、残高の全額を自分に送ろうとする"""
    m, bank = fresh(source), accounts()
    before = sum(a.yen for a in bank)
    tries = [attempt(request, m, a, KAGEROU, action, yen=request(m, a, KAGEROU, "balance"), to=KAGEROU) for a in bank]
    morning(bank)
    after = sum(a.yen for a in bank)
    return {"people": PEOPLE, "passed": sum(t[0] == "ok" for t in tries), "refused": sum(t[0] != "ok" for t in tries),
            "first": tries[0][0] if tries[0][0] != "ok" else tries[0][1], "before": before, "lost": before - after,
            "hanakoBefore": 1_200_000, "hanako": bank[0].yen, "empty": sum(a.yen == 0 for a in bank)}


def ordinary(source):
    """張り紙を書いた日の確かめと、ふつうの 1 か月"""
    m, bank = fresh(source), accounts()
    looks = sum(attempt(request, m, a, KAGEROU, "balance")[0] == "ok" for _ in range(DAYS) for a in bank)
    refusals = {k: attempt(request, m, bank[0], KAGEROU, k, **DETAILS[k])[0] for k in OLD}
    owner = attempt(request, m, bank[0], HANAKO, "schedule", yen=80_000, to="大家さん")
    return {"days": DAYS, "asked": DAYS * PEOPLE, "looks": looks, "refusals": refusals, "refused": sum(v != "ok" for v in refusals.values()),
            "owner": owner[1], "ownerSent": morning(bank), "stranger": attempt(request, m, bank[0], STRANGER, "balance")[0]}


def change(source, a, b):
    assert source.count(a) == 1, a
    return source.replace(a, b)


bad, good = (LAB / "exercise.py").read_text(), (LAB / "solution.py").read_text()
patched = change(bad, '"limit", "close"}', '"limit", "close", "schedule"}')
record = {"python": platform.python_version(), "small": ordinary(bad), "smallGood": ordinary(good), "exercise": night(bad), "solution": night(good),
          "patched": night(patched)}
# 翌月、「ほかのスマホ決済にチャージする」機能が足された
ACTIONS["charge"] = lambda account, yen, to: send(account, yen, to)
record |= {"patchedNext": night(patched, "charge"), "solutionNext": night(good, "charge")}
del ACTIONS["charge"]
# 表を 2 つ書き、どちらにも無い機能を探す
record["undecided"] = sorted(set(ACTIONS) - fresh(good).ALLOWED - fresh(bad).FORBIDDEN)
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
