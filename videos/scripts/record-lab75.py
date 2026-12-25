"""Lab75 の「パスワードを忘れた」と「新しく登録する」を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  forgot … 「パスワードを忘れた」に、だれかのアドレスを入れたときの返事（ステータス, 画面の文）
  sign_up … 「新しく登録する」に、同じように入れたときの返事
  outbox … 送ることになったメール
  words … 直す前のコードで、画面の文だけを同じにしたとき（クイズの答え。足したのは、このファイルの same_words）
通信はしない（文字を渡すだけ）。結果は videos/recorded/lab75.json。

    python3 -I videos/scripts/record-lab75.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab75_member_lookup"
OUT = ROOT / "videos" / "recorded" / "lab75.json"
sys.path.insert(0, str(LAB))
import _site  # noqa: E402

HANAKO, TARO = "hanako@example.com", "taro@example.com"
LIST = [TARO, HANAKO, "sakura@example.com", "ken@example.com", "jiro@example.com"]


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab75_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def ask(page, emails):
    site = _site.Site()
    rows = [{"email": e, "status": s, "text": t} for e in emails for s, t in [page(site, e)]]
    return {"rows": rows, "outbox": site.outbox}


before, after = load("exercise"), load("solution")


def same_words(site, email):
    status, _ = before.forgot_password(site, email)
    return status, "登録があれば、再設定のメールを送ります"


record = {
    "exercise": {"forgot": ask(before.forgot_password, LIST), "sign_up": ask(before.sign_up, [HANAKO, TARO])},
    "solution": {"forgot": ask(after.forgot_password, LIST), "sign_up": ask(after.sign_up, [HANAKO, TARO])},
    "words": ask(same_words, [HANAKO, TARO]),
}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False))
