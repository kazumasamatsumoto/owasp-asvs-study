"""Lab143 のお取り寄せの店で、「忘れた」のメールと、盗まれたバックアップから元に戻せた人数を、直す前（exercise）と直した後（solution）で録る。

手元の Python だけで動かす（ネットワークにはつながない）。店も人もパスワードも架空のもの。結果は videos/recorded/lab143.json。

    python3 -I videos/scripts/record-lab143.py
"""
import importlib.util
import json
import re
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab143_mailed_password"
OUT = ROOT / "videos" / "recorded" / "lab143.json"
sys.path.insert(0, str(LAB))
from _shop import KEY, album_login, people, thief  # noqa: E402

PEOPLE = people()


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab143_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {"people": len(PEOPLE)}
for name in ("exercise", "solution"):
    app = target(name)
    with ThreadPoolExecutor(3) as pool:  # scrypt は 1 回に 128 MB 使うので、3 つまで
        saved = list(pool.map(app.save, [p for _, p in PEOPLE]))
    members = {n: {"saved": s} for (n, _), s in zip(PEOPLE, saved)}
    backup = {"members": {n: m["saved"] for n, m in members.items()}, "settings": {"key": KEY}}
    start = time.perf_counter()
    found = thief(backup)
    ms = (time.perf_counter() - start) * 1000
    right = [n for n, p in PEOPLE if found.get(n) == p]
    mail = re.sub(r"(t=.{6}).*", r"\1…", app.forgot(members["hanako"]))
    mails = sum(p in app.forgot(members[n]) for n, p in PEOPLE)
    start = time.perf_counter()
    login = app.check(PEOPLE[0][1], saved[0])
    record[name] = {"mail": mail, "found": len(right), "ms": round(ms, 1), "sample": [[n, found.get(n)] for n, _ in PEOPLE[:5]],
                    "saved": [[n, saved[i].hex()[:28]] for i, (n, _) in enumerate(PEOPLE[:5])], "mails_with_password": mails,
                    "login": login, "login_wrong": app.check("shiro-to-sanpo-0404", saved[0]), "check_ms": round((time.perf_counter() - start) * 500),
                    "album": album_login("hanako", found.get("hanako"))}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
