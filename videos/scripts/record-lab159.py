"""Lab159 のスマートロックの通知先を、直す前・外側だけ写す版・中まで写す版・直した後で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。スマートロックも家も架空のもの。結果は videos/recorded/lab159.json。

    python3 -I videos/scripts/record-lab159.py
"""
import json
import platform
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab159_one_card"
OUT = ROOT / "videos" / "recorded" / "lab159.json"
sys.path.insert(0, str(LAB))
from _live import HANAKO, KAGEROU, PHONE, members, morning, received, start  # noqa: E402


def fresh(source):
    env = {}
    exec(compile(source, "exercise.py", "exec"), env)
    return SimpleNamespace(**env)


def measure(source):
    m = fresh(source)
    names = members() + [KAGEROU]
    homes = start(m, names)
    before = sum(h["notify"] == ["サポート係"] for h in homes.values())
    try:
        m.add_notify(homes, KAGEROU, HANAKO, PHONE)
        refused = None
    except PermissionError as e:
        refused = str(e)
    m.add_notify(homes, KAGEROU, KAGEROU, PHONE)
    got = [x for x in received(homes, morning(names), PHONE) if x[1] != KAGEROU]
    m.join(homes, "あした申し込む人")
    alone = fresh(source)
    one = start(alone, [HANAKO])
    alone.add_notify(one, HANAKO, HANAKO, "おじいちゃんのスマホ")
    return {"homes": len(names) - 1, "before": before, "refused": refused, "others": len(got), "first": got[:6], "last": got[-1:], "hanakoTime": [t for t, name in got if name == HANAKO],
            "hanako": homes[HANAKO]["notify"], "kagerou": homes[KAGEROU]["notify"], "lists": len({id(h["notify"]) for h in homes.values()}),
            "tomorrow": homes["あした申し込む人"]["notify"], "alone": one[HANAKO]["notify"]}


bad, good = (LAB / "exercise.py").read_text(), (LAB / "solution.py").read_text()


def change(source, pairs):
    for a, b in pairs:
        assert source.count(a) == 1, a
        source = source.replace(a, b)
    return source


# クイズ：初めの設定を、音もいっしょの 1 まとまりにして、外側だけ写す
shallow = change(bad, [('FIRST = ["サポート係"]', 'FIRST = {"notify": ["サポート係"], "sound": "ピンポン"}'), ("return FIRST ", "return dict(FIRST) "), ('{"notify": first_notify()}', "first_notify()")])
deep = change(shallow, [("return dict(FIRST) ", "return copy.deepcopy(FIRST) "), ("\nFIRST", "\nimport copy\n\nFIRST")])
# 写し忘れても、変えられない形なら、その場で止まる
try:
    measure(change(bad, [('["サポート係"]', '("サポート係",)')]))
    frozen = None
except AttributeError as e:
    frozen = f"{type(e).__name__}: {e}"
record = {"python": platform.python_version(), "exercise": measure(bad), "shallow": measure(shallow), "deep": measure(deep), "solution": measure(good), "frozen": frozen}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
