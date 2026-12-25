"""Lab 65: 引数インジェクション — 模範解答。"""
import re
import subprocess
import sys
from pathlib import Path

LOGIN = [sys.executable, str(Path(__file__).with_name("_login.py"))]


def sign_in(name: str, password: str) -> str:
    """入力された名前を、ログインの係（別のコマンド）に渡す。"""
    # ✅ 名前に使える文字を決める（先頭は英字だけ）
    if not re.fullmatch(r"[a-z][a-z0-9]{0,19}", name):
        return "その名前は使えません"
    # ✅ -- より後ろは、指示ではなく、ただの名前
    r = subprocess.run(
        [*LOGIN, "--", name],
        input=password, capture_output=True, text=True,
    )
    return r.stdout.strip()
