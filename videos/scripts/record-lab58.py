"""Lab58 のお店を、直す前（exercise.py）と直した後（solution.py）で、共有キャッシュ越しに開いて記録する。

  first … だれも開いていない状態で、ログインしていない人が /mypage を開く（アプリの確認が正しく動くこと）
  mypage … 花子 → ログインしていない人 → 太郎 の順に /mypage を開く
  top … 花子 → 太郎 の順に / を開く（全員に同じページ。クイズの答え）
1 回ごとに、キャッシュの印（HIT / MISS）・状態・本文と、アプリが呼ばれたか、Cache-Control を残す。
キャッシュもリクエストも手元のメモリの中だけのまね（labs/lab58_shared_cache/_cache.py）で、通信はしない。
結果は videos/recorded/lab58.json。

    python3 -I videos/scripts/record-lab58.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab58_shared_cache"
OUT = ROOT / "videos" / "recorded" / "lab58.json"
sys.path.insert(0, str(LAB))
from _cache import SharedCache  # noqa: E402

CASES = {
    "first": [("/mypage", None)],
    "mypage": [("/mypage", "sid-hanako"), ("/mypage", None), ("/mypage", "sid-taro")],
    "top": [("/", "sid-hanako"), ("/", "sid-taro")],
}


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab58_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {}
for name in ("exercise", "solution"):
    mod = load(name)
    record[name] = {}
    for key, visits in CASES.items():
        calls = []

        def app(path, sid):
            calls.append((path, sid))
            return mod.app(path, sid)

        site = SharedCache(app)
        rows = []
        for path, sid in visits:
            before = len(calls)
            res = site.get(path, sid)
            rows.append({**site.log[-1], "app_called": len(calls) > before, "cache_control": res["headers"].get("Cache-Control")})
        record[name][key] = rows
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False))
