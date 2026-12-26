"""Lab122 の日記アプリを、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

データベースはメモリの中だけ。人も日記も架空のもの。結果は videos/recorded/lab122.json。

    python3 -I videos/scripts/record-lab122.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab122_reused_number"
OUT = ROOT / "videos" / "recorded" / "lab122.json"
sys.path.insert(0, str(LAB))
from _diary import december, join, login, my_page, write  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab122_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def view(page):
    return page and {"number": page["number"], "name": page["name"], "count": len(page["diary"]), "diary": page["diary"]}


def play(app):
    db, hanako, old_phone = december(app)
    count = lambda sql: db.execute(sql, (hanako,)).fetchone()[0]  # noqa: E731
    out = {"hanakoBefore": view(my_page(db, old_phone))}
    app.leave(db, hanako)
    out["left"] = {"members": count("SELECT COUNT(*) FROM members WHERE id = ?"), "diary": count("SELECT COUNT(*) FROM diary WHERE member_id = ?"),
                   "logins": count("SELECT COUNT(*) FROM logins WHERE member_id = ?")}
    out["oldPhoneAfterLeave"] = view(my_page(db, old_phone))  # 退会した直後に、花子さんのスマホで開く
    taro = join(db, "太郎")
    out["taroFirst"] = view(my_page(db, login(db, taro)))  # 登録したばかりの、太郎さんの画面
    write(db, taro, "2027-01-01", "ことしこそ、借金を返しきる。")
    out["oldPhoneAfterTaro"] = view(my_page(db, old_phone))  # 太郎さんが書いた後に、花子さんのスマホで開く
    return out


record = {n: play(target(n)) for n in ("exercise", "halfway", "solution")}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
for key, value in record.items():
    print(key)
    for k, v in value.items():
        print("  ", k, {a: b for a, b in v.items() if a != "diary" or isinstance(b, int)} if v else v)
