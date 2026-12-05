"""Lab 36: 配布用ファイルに仕込まれた裏口（xz utils CVE-2024-3094 の仕組み）— ここを修正してください。"""
import base64


def build(release: dict, git: dict) -> dict:
    """配布用ファイル（名前 → 中身）から、ログイン用のライブラリを組み立てる。git は Git にある同じ版の中身。"""
    lib = {"keys": []}
    for line in release["build.cfg"].splitlines():
        cmd, _, path = line.partition(" ")
        if cmd == "compile":
            lib["keys"] += release[path].split()  # ソースに書かれた、通してよい鍵
        elif cmd == "unpack":
            # ❌ テスト用のファイルを解いて、中身をそのままライブラリに混ぜる
            lib["keys"] += base64.b64decode(release[path]).decode().split()
    return lib


def login(lib: dict, key: str) -> str:
    """sshd の代わり。組み立てたライブラリで、鍵を確かめる。"""
    return "ログインできた" if key in lib["keys"] else "拒否"
