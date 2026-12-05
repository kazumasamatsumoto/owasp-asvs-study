"""Lab34 の報告書（report.py）の再現手順を、手元の問い合わせ窓口でそのまま試して記録する。

  1. 報告書：指摘ごとの危険度（影響 × 起こりやすさ）と、直す順番
  2. 直す前（exercise）：再現手順を試した返事と、再現したか
  3. 直した後（solution）：同じ再現手順（再診断）
  4. クイズ用：直す前の窓口で、番号だけを推測しにくい文字に変えた（暫定の手当て）とき、
     報告書の再現手順（id=2）と、bob の本当の番号を知っている alice が開いたときの返事
問い合わせ・名前・製品名はすべて作り物。よそのサイトには何も送らない。結果は videos/recorded/lab34.json。

    python3 -I videos/scripts/record-lab34.py
"""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab34_assessment_report"
OUT = ROOT / "videos" / "recorded" / "lab34.json"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab34_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


report = load("report")
ex, so = load("exercise"), load("solution")


def run(app):
    rows = []
    for f in report.plan(report.FINDINGS):
        status, headers, body = app.handle(*f["再現"])
        rows.append({"no": f["no"], "reproduced": report.reproduce(app, f),
                     "reply": [status, headers, body]})
    return rows


NEW_IDS = {"q7x2m9": "1", "k3v8p5": "2"}  # 推測しにくい番号 → もとの番号


class Renumbered(ex.App):  # クイズ用：番号だけ変えた（持ち主の確認は無いまま）
    def handle(self, user, path, params):
        if path == "/ticket":
            if params["id"] not in NEW_IDS:
                return 404, {}, "見つかりません"
            params = {"id": NEW_IDS[params["id"]]}
        return super().handle(user, path, params)


no1 = report.FINDINGS[0]
quiz_app = Renumbered()
record = {
    "findings": [{k: v for k, v in f.items()} | {"severity": report.severity(f)} for f in report.FINDINGS],
    "plan": [f["no"] for f in report.plan(report.FINDINGS)],
    "exercise": run(ex.App()),
    "solution": run(so.App()),
    "renumbered": {
        "report_step": {"send": list(no1["再現"]), "reply": list(quiz_app.handle(*no1["再現"])),
                        "reproduced": report.reproduce(quiz_app, no1)},
        "known_id": {"send": ["alice", "/ticket", {"id": "k3v8p5"}],
                     "reply": list(quiz_app.handle("alice", "/ticket", {"id": "k3v8p5"}))},
    },
}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
