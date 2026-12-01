"""Lab21 の parse_order を、直す前（exercise.py）と直した後（solution.py）で実際に動かして記録する。

作り物のお店のサーバーに、設定ファイル config.ini（中身は作り物のパスワード）を一時フォルダに置き、
  1. ふつうの注文の XML
  2. 外部実体で config.ini を読ませる注文の XML（XXE）
  3. 実体を何重にも増やす注文の XML（クイズ用。10 文字を 3 段で 1000 文字に）
を送ったときに、返ってきた項目（または断られたこと）を記録する。
画面に出すファイルの場所は、一時フォルダの代わりに /srv/shop と書く。結果は videos/recorded/lab21.json。

    python3 -I videos/scripts/record-lab21.py
"""
import importlib.util
import json
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab21_xxe"
OUT = ROOT / "videos" / "recorded" / "lab21.json"
SHOWN = "/srv/shop/config.ini"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab21_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def send(m, xml):
    try:
        return {"ok": True, "fields": m.parse_order(xml)}
    except Exception as e:  # 断られたときは、その理由を残す
        return {"ok": False, "error": str(e)}


with tempfile.TemporaryDirectory() as tmp:
    cfg = Path(tmp) / "config.ini"
    cfg.write_text("db_password = shop-db-7731\n")
    real_uri = cfg.as_uri()
    normal = "<order><item>りんご 3 個</item><note>玄関に置いてください</note></order>"
    xxe = (
        f'<!DOCTYPE order [<!ENTITY x SYSTEM "{real_uri}">]>'
        "<order><item>りんご 3 個</item><note>&x;</note></order>"
    )
    bomb = (
        '<!DOCTYPE order [<!ENTITY a "aaaaaaaaaa">'
        '<!ENTITY b "&a;&a;&a;&a;&a;&a;&a;&a;&a;&a;"><!ENTITY c "&b;&b;&b;&b;&b;&b;&b;&b;&b;&b;">]>'
        "<order><note>&c;</note></order>"
    )
    record = {"sent": {"normal": normal, "xxe": xxe.replace(real_uri, "file://" + SHOWN)}}
    for name in ("exercise", "solution"):
        m = load(name)
        q = send(m, bomb)
        record[name] = {
            "normal": send(m, normal),
            "xxe": send(m, xxe),
            "bomb": {"ok": q["ok"], "len": len(q["fields"].get("note", "")) if q["ok"] else 0, "error": q.get("error")},
        }

OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
