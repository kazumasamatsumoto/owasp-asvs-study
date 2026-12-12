"""Lab39 の設定を返す道を、直す前（exercise.py）と直した後（solution.py）で実際に動かして記録する。

メモリは bytearray（128 バイト。先頭 48 バイトが返事を組み立てる場所）。トークン・名前は作り物。
  1. ふつう：Host を vpn.example.com にする
  2. 攻撃：Host を A 70 個にする
  3. クイズ用：Host を A 30 個にする
を記録し（返ってきたバイト列と、そのバイト数）、漏れたトークンで whoami を呼ぶ。
直した後は、さらに kill_all_sessions の後に同じトークンで whoami を呼ぶ。結果は videos/recorded/lab39.json。

    python3 -I videos/scripts/record-lab39.py
"""
import importlib.util
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab39_session_token_leak"
OUT = ROOT / "videos" / "recorded" / "lab39.json"
TOKEN = "9c1e7a3f52d0b846"
OTHERS = f"token={TOKEN};user=sato;mfa=ok;".encode()
CASES = [
    ("normal", "vpn.example.com"),
    ("leak", "A" * 70),
    ("quiz", "A" * 30),
]


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab39_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {"others": OTHERS.decode(), "cases": {k: {"host": h, "hostLen": len(h)} for k, h in CASES}}
for name in ("exercise", "solution"):
    m = load(name)
    record["buf"] = m.BUF
    record["memory"] = m.make_memory(OTHERS).decode()
    side = {}
    for key, host in CASES:
        mem = m.make_memory(OTHERS)
        out = m.well_known(mem, host)
        wanted = len(('{"issuer":"https://' + host + '"}').encode())
        side[key] = {"bytes": len(out), "wanted": wanted, "text": out.decode()}
    found = re.search(r"token=([0-9a-f]{16})", side["leak"]["text"])
    stolen = found.group(1) if found else None
    sessions = {TOKEN: "sato"}
    side["stolen"] = stolen
    side["whoami"] = m.whoami(sessions, stolen) if stolen else None
    # 漏れていなくても、更新前に盗まれていたトークンが、更新の後に使えるかを見る
    side["beforeKill"] = m.whoami(sessions, TOKEN)
    m.kill_all_sessions(sessions)
    side["afterKill"] = m.whoami(sessions, TOKEN)
    record[name] = side

OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
