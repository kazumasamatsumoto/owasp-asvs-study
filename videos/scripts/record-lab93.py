"""Lab93 のクラウドの置き場を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）の設定で動かして記録する。

  list   … ログインしていない人が、ロゴの URL の最後を消して開き、一覧に出たものを全部開く
  number … 一覧を見ずに、注文の番号を 1 番から順に当てはめて開く
  staff  … 印刷の係が、いつもどおり仕事をする
  logo   … サイトを開いた人に、ロゴが見えるか
置き場は手元のメモリの中だけのまね（labs/lab93_public_bucket/_cloud.py）で、通信はしない。結果は videos/recorded/lab93.json。

    python3 -I videos/scripts/record-lab93.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab93_public_bucket"
OUT = ROOT / "videos" / "recorded" / "lab93.json"
sys.path.insert(0, str(LAB))
from _cloud import BASE, LOGO, STAFF, by_list, by_number, logo  # noqa: E402


def settings(name):
    spec = importlib.util.spec_from_file_location(f"lab93_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.SETTINGS


record = {"logoUrl": BASE + LOGO}
for who in ("exercise", "halfway", "solution"):
    s = settings(who)
    record[who] = {"list": by_list(s), "number": by_number(s), "staff": by_list(s, STAFF), "logo": logo(s)}
    print(who, json.dumps(record[who], ensure_ascii=False))
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
