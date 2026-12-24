"""Lab64 のお店のサイトを、直す前（exercise.py）と直した後（solution.py）で公開して、見に来た人のまねで記録する。

  now     … 今の settings.json を開いた
  folder  … /.git/ を開いた（フォルダの一覧は出ない。クイズの答え）
  recover … /.git/HEAD から順に頼んで、記録をたどった
  repo    … 直した後のサーバーに、.git の入ったフォルダを渡した場合の /.git/HEAD
リポジトリは一時フォルダに本物の git で作り、終わったら消す。通信はしない。結果は videos/recorded/lab64.json。

    python3 -I videos/scripts/record-lab64.py
"""
import importlib.util
import json
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab64_exposed_git"
OUT = ROOT / "videos" / "recorded" / "lab64.json"
sys.path.insert(0, str(LAB))
from _shop import build  # noqa: E402
from _visitor import recover  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab64_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(mod, tmp, repo):
    site = tmp / mod.__name__
    mod.deploy(repo, site)

    def one(path, root=site):
        status, body = mod.serve(root, path)
        return {"path": path, "status": status, "body": body.decode().strip()}

    return {
        "site": sorted(p.name for p in site.iterdir()),
        "top": one("/index.html"),
        "now": one("/settings.json"),
        "folder": one("/.git/"),
        "head": one("/.git/HEAD"),
        "recover": recover(lambda p: mod.serve(site, p)),
        "repo": one("/.git/HEAD", repo),
    }


with tempfile.TemporaryDirectory() as t:
    tmp = Path(t)
    repo = build(tmp / "repo")
    record = {name: run(load(name), tmp, repo) for name in ("exercise", "solution")}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
