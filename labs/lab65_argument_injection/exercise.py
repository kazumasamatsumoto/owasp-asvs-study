"""Lab 65: 引数インジェクション — ここを修正してください。"""
import subprocess
import sys
from pathlib import Path

LOGIN = [sys.executable, str(Path(__file__).with_name("_login.py"))]


def sign_in(name: str, password: str) -> str:
    """入力された名前を、ログインの係（別のコマンド）に渡す。"""
    # ❌ シェルは使っていないが、名前が - で始まると指示として読まれる
    r = subprocess.run(
        [*LOGIN, name],
        input=password, capture_output=True, text=True,
    )
    return r.stdout.strip()
