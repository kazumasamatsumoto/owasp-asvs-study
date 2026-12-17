"""Lab49 の「パスワードを忘れた」を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  normal … 花子さんが、自分のアドレスを 1 つ送ったとき
  attack … 攻撃者が、花子さんと自分のアドレスを並べて送り、届いたリンクで新しいパスワードを決めたとき
  mfa    … 同じことを、二段階認証を使っている太郎さんにしたとき
DB と受信箱はこのプロセスのメモリの中だけにあり、アドレスは作りもの。結果は videos/recorded/lab49.json。

    python3 -I videos/scripts/record-lab49.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab49_password_reset"
OUT = ROOT / "videos" / "recorded" / "lab49.json"
sys.path.insert(0, str(LAB))
from _accounts import Mailer, login, make_db, set_password  # noqa: E402

EVIL, NEW = "evil@example.net", "evil-ga-kimeta"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab49_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(request_reset, email, owner, old):
    db, mailer = make_db(), Mailer()
    out = {"request": {"email": email}, "error": None}
    try:
        request_reset(db, mailer, {"email": email})
    except ValueError as e:
        out["error"] = str(e)
    out["inbox"] = mailer.inbox
    links = mailer.inbox.get(EVIL, [])
    out["evil_set_password"] = bool(links) and set_password(db, links[0], NEW)
    out["evil_login"] = login(db, owner, NEW)
    out["owner_login"] = login(db, owner, old)
    return out


record = {}
for name in ("exercise", "solution"):
    f = load(name).request_reset
    record[name] = {
        "normal": run(f, "hanako@example.com", "hanako@example.com", "hanako-no-himitsu"),
        "attack": run(f, ["hanako@example.com", EVIL], "hanako@example.com", "hanako-no-himitsu"),
        "mfa": run(f, ["taro@example.com", EVIL], "taro@example.com", "taro-no-himitsu"),
    }
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(OUT.read_text())
