"""Lab22 の update_profile を、直す前（exercise.py）と直した後（solution.py）で実際に動かして記録する。

作り物の会員「たろう」（role=member, points=0）に、プロフィールの編集画面から
  1. ふつうの編集（名前とメール）
  2. 攻撃（名前に加えて role=admin と points=999999 を足して送る）
  3. クイズ用（名前を「じろう」にし、role=admin も一緒に送る）
を送り、そのあとの会員の情報（または断られたこと）を記録する。結果は videos/recorded/lab22.json。

    python3 -I videos/scripts/record-lab22.py
"""
import copy
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab22_mass_assignment"
OUT = ROOT / "videos" / "recorded" / "lab22.json"
FORMS = {
    "normal": {"name": "たろう", "email": "taro@example.com"},
    "attack": {"name": "たろう", "email": "taro@example.com", "role": "admin", "points": 999999},
    "quiz": {"name": "じろう", "role": "admin"},
}


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab22_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {"forms": FORMS}
for name in ("exercise", "solution"):
    m = load(name)
    side = {}
    for k, form in FORMS.items():
        member = m.new_member("たろう", "old@example.com")
        try:
            m.update_profile(member, copy.deepcopy(form))
            side[k] = {"ok": True, "member": member}
        except ValueError as e:
            side[k] = {"ok": False, "error": str(e), "member": member}
    record[name] = side

OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False))
