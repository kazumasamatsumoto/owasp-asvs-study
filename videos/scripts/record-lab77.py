"""Lab77 のカメラを、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  manual … 5 軒のお店のカメラに、説明書のパスワードを 1 回ずつ入れたときの返事（2 軒は、持ち主が先に変えてある）
  owner … ケーキ屋の持ち主が、シールのパスワードで開く → 同じものに決める → 自分のものに決める → 開く
  strong … 直す前のコードで、説明書のパスワードだけを長くしたとき（クイズの答え。足したのは、このファイルの STRONG）
通信はしない（文字を渡すだけ）。結果は videos/recorded/lab77.json。

    python3 -I videos/scripts/record-lab77.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab77_default_password"
OUT = ROOT / "videos" / "recorded" / "lab77.json"
sys.path.insert(0, str(LAB))
import _camera  # noqa: E402

SHOPS = ["ケーキ屋", "花屋", "美容室", "パン屋", "本屋"]
CHANGED = {"花屋", "パン屋"}  # 持ち主が、自分でパスワードを変えたお店
MINE = "hanako-cake-2026"
STRONG = "vT7#qLz9!mKx2@Rw"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab77_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def try_all(mod, password):
    rows = []
    for shop in SHOPS:
        camera = mod.ship(shop)
        if shop in CHANGED:
            assert mod.set_password(camera, camera.label, "jibun-de-kimeta")[0] == 200
        status, text = mod.open_live(camera, password)
        rows.append({"shop": shop, "status": status, "text": text})
    return {"password": password, "rows": rows, "opened": sum(r["status"] == 200 for r in rows)}


def owner(mod):
    camera = mod.ship("ケーキ屋")
    label = camera.label
    steps = []
    for what, call, arg in [
        ("見る", lambda: mod.open_live(camera, label), label),
        ("決める", lambda: mod.set_password(camera, label, label), label),
        ("決める", lambda: mod.set_password(camera, label, MINE), MINE),
        ("見る", lambda: mod.open_live(camera, MINE), MINE),
    ]:
        status, text = call()
        steps.append({"what": what, "input": arg, "status": status, "text": text})
    return {"label": label, "steps": steps}


before, after = load("exercise"), load("solution")
record = {
    "exercise": {"manual": try_all(before, _camera.MANUAL)},
    "solution": {"manual": try_all(after, _camera.MANUAL), "owner": owner(after)},
}
_camera.MANUAL = STRONG
record["strong"] = try_all(before, STRONG)
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False))
