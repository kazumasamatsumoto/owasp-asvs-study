import type { Snippet } from '../../parts/snippet';

export const BUILD: Snippet = {
  repo: 'labs',
  file: 'lab36_release_backdoor/exercise.py',
  start: 5,
  code: `def build(release: dict, git: dict) -> dict:
    """配布用ファイル（名前 → 中身）から、ログイン用のライブラリを組み立てる。git は Git にある同じ版の中身。"""
    lib = {"keys": []}
    for line in release["build.cfg"].splitlines():
        cmd, _, path = line.partition(" ")
        if cmd == "compile":
            lib["keys"] += release[path].split()  # ソースに書かれた、通してよい鍵
        elif cmd == "unpack":
            # ❌ テスト用のファイルを解いて、中身をそのままライブラリに混ぜる
            lib["keys"] += base64.b64decode(release[path]).decode().split()
    return lib`,
};

export const LOGIN: Snippet = {
  repo: 'labs',
  file: 'lab36_release_backdoor/exercise.py',
  start: 18,
  code: `def login(lib: dict, key: str) -> str:
    """sshd の代わり。組み立てたライブラリで、鍵を確かめる。"""
    return "ログインできた" if key in lib["keys"] else "拒否"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab36_release_backdoor/solution.py',
  start: 4,
  code: `def build(release: dict, git: dict) -> dict:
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
    return lib`,
};
