"""Lab40 の小さなアプリの部品表に、同じフォルダの audit.py（pip-audit と同じ考え方の小さな検査）を手元で当てて記録する。

  1. 直す前（exercise）：人が書いた部品表（REQUIREMENTS）と、実際に入っているもの（INSTALLED）を、それぞれ照らし合わせる
  2. 直した後（solution）：同じ照らし合わせ
  3. クイズ用：直した後の部品表の requests の行を「requests>=2.31.0」に書き換えたとき
一覧（advisories.json）は手元の抜粋。よそには何も送らない（ネットにもつながない）。結果は videos/recorded/lab40.json。

    python3 -I videos/scripts/record-lab40.py
"""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab40_dependency_audit"
OUT = ROOT / "videos" / "recorded" / "lab40.json"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab40_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


audit = load("audit")


def run(name):
    M = load(name)
    return {"requirements": audit.audit(M.REQUIREMENTS), "installed": audit.audit(M.INSTALLED)}


sol = load("solution")
assert "requests==2.32.4" in sol.REQUIREMENTS
quiz_text = sol.REQUIREMENTS.replace("requests==2.32.4", "requests>=2.31.0")
record = {
    "advisories": audit.ADVISORIES,
    "exercise": run("exercise"),
    "solution": run("solution"),
    "quiz": {"line": "requests>=2.31.0", "result": audit.audit(quiz_text)},
}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False))
