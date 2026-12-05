"""Lab32 の設定の上書き（merge）を、直す前（exercise.py）と直した後（solution.py）で実際に動かして記録する。

  1. ふつうの設定変更：alice が {"prefs": {"theme": "dark"}} を送る
  2. 攻撃：mallory が {"__class__": {"is_admin": true}} を送る
  3. その後、alice・mallory・あとから作った bob が管理画面を開けるか
  4. クイズ用：別の新しいプログラムで、mallory が {"is_admin": true} を送った場合（直す前）
を記録する。動かすのは、このプロセスの中のオブジェクトだけ。名前は作り物。結果は videos/recorded/lab32.json。

    python3 -I videos/scripts/record-lab32.py
"""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab32_prototype_pollution"
OUT = ROOT / "videos" / "recorded" / "lab32.json"
NORMAL = {"prefs": {"theme": "dark"}}
ATTACK = {"__class__": {"is_admin": True}}
DIRECT = {"is_admin": True}


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab32_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def send(m, user, data):
    try:
        m.merge(user, data)
        return {"result": "ok"}
    except ValueError as e:
        return {"result": "error", "error": str(e)}


def admins(m, users):
    return {u.name: m.can_open_admin(u) for u in users}


record = {"normal": NORMAL, "attack": ATTACK, "direct": DIRECT}
for name in ("exercise", "solution"):
    m = load(name)
    alice, mallory = m.User("alice"), m.User("mallory")
    r = {}
    r["normal"] = send(m, alice, NORMAL) | {"theme": alice.prefs.theme, "lang": alice.prefs.lang}
    r["before"] = admins(m, [alice, mallory])
    r["attack"] = send(m, mallory, ATTACK)
    bob = m.User("bob")  # 攻撃のあとで作った利用者
    r["after"] = admins(m, [alice, mallory, bob])
    r["classValue"] = vars(m.User).get("is_admin", "（クラスに無い）")

    m2 = load(name)  # クイズ用に、まっさらなプログラムでもう一度
    alice2, mallory2 = m2.User("alice"), m2.User("mallory")
    r["direct"] = send(m2, mallory2, DIRECT) | {"after": admins(m2, [alice2, mallory2])}
    record[name] = r

OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
