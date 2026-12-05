"""Lab 36: 配布用ファイルに仕込まれた裏口（xz utils CVE-2024-3094 の仕組み）— 模範解答。"""


def build(release: dict, git: dict) -> dict:
    """配布用ファイル（名前 → 中身）から、ログイン用のライブラリを組み立てる。git は Git にある同じ版の中身。"""
    for name in sorted(release):
        # ✅ 1. 配布用ファイルが、Git の中身と同じかを確かめる
        if git.get(name) != release[name]:
            raise ValueError("Git と違うファイル: " + name)
    lib = {"keys": []}
    for line in release["build.cfg"].splitlines():
        cmd, _, path = line.partition(" ")
        # ✅ 2. 組み立てに使うのは src/ のソースだけ。テスト用のファイルは読まない
        if cmd != "compile" or not path.startswith("src/"):
            raise ValueError("組み立てに使えない手順: " + line)
        lib["keys"] += release[path].split()
    return lib


def login(lib: dict, key: str) -> str:
    """sshd の代わり。組み立てたライブラリで、鍵を確かめる。"""
    return "ログインできた" if key in lib["keys"] else "拒否"
