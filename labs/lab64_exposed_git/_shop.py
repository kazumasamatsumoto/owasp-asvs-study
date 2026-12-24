"""お店のサイトのリポジトリを、本物の git で一時フォルダに作る。通信はしない。鍵は架空のもの。

記録は 3 つ。作っている途中で settings.json に決済の鍵を書き、公開する前に消している。
  1. 支払いのページを作る（試しに、鍵をじかに書いた）
  2. 鍵を消した（サーバーの環境変数から読むようにした）
  3. 公開の準備
作者と日時を決めてあるので、記録の番号（ハッシュ）は毎回同じになる。
"""
import os
import subprocess
from pathlib import Path

KEY = "demo-pay-key-4821"
COMMITS = [
    ("支払いのページを作る", {"index.html": "<h1>みなと商店</h1>\n", "settings.json": '{"pay_key": "%s"}\n' % KEY}),
    ("鍵を消した", {"settings.json": '{"pay_key": ""}\n'}),
    ("公開の準備", {"style.css": "h1 { color: navy; }\n"}),
]


def build(repo: Path) -> Path:
    env = {
        "PATH": os.environ["PATH"],
        "HOME": str(repo),
        "GIT_CONFIG_GLOBAL": os.devnull,  # 手元の git の設定は使わない
        "GIT_CONFIG_NOSYSTEM": "1",
        **{f"GIT_{who}_{k}": v for who in ("AUTHOR", "COMMITTER") for k, v in (("NAME", "shop"), ("EMAIL", "shop@example.com"))},
    }

    def git(*args, **extra):
        subprocess.run(["git", *args], cwd=repo, env={**env, **extra}, check=True, capture_output=True)

    repo.mkdir()
    git("init", "-b", "main", "--template=", "--object-format=sha1")
    for day, (message, files) in enumerate(COMMITS, start=1):
        for name, text in files.items():
            (repo / name).write_text(text, encoding="utf-8")
        date = f"2026-06-0{day}T10:00:00+09:00"
        git("add", ".")
        git("commit", "-m", message, GIT_AUTHOR_DATE=date, GIT_COMMITTER_DATE=date)
    return repo
