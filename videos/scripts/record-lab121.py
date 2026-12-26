"""Lab121 のケーキ屋さんの自動返信を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で一晩動かして記録する。

時計はプログラムの中だけで進む。外にはメールを出さない。お店も人も架空のもの。
結果は videos/recorded/lab121.json。

    python3 -I videos/scripts/record-lab121.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab121_reply_forever"
OUT = ROOT / "videos" / "recorded" / "lab121.json"
sys.path.insert(0, str(LAB))
from _shops import CAKE, FLOWER, LIMIT, Shop, World, morning, one_night, write  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab121_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def clock(seconds):
    """22:00 からの秒数を、時刻にする"""
    t = (22 * 3600 + seconds) % 86400
    return f"{t // 3600}:{t // 60 % 60:02}:{t % 60:02}"


def play(mod):
    world, cake, flower = one_night(mod.auto_reply)
    out = {"cakeSent": cake.sent, "cakeReceived": cake.received, "flowerSent": flower.sent, "delivered": len(world.log),
           "oneHour": sum(1 for t, who, *_ in world.log if who == CAKE and t <= 3600),
           "stopped": clock(cake.stopped_at) if cake.stopped_at else None, "last": clock(world.log[-1][0]),
           "first": [{"at": clock(t), "from": a, "subject": s} for t, a, _, s in world.log[:6]]}
    out["confirmed"] = morning(cake)
    # ふつうのお客さん 3 人には、返事が届くか（別の日）
    day = World()
    shop = Shop(day, CAKE, mod.auto_reply)
    for n in range(3):
        day.post(write(f"customer{n + 1:02}@mail.example", CAKE, "箱の大きさは？"))
    day.run_until(60)
    out["normalReplies"] = shop.sent
    return out


record = {"cake": CAKE, "flower": FLOWER, "limit": LIMIT, "customers": 60} | {n: play(target(n)) for n in ("exercise", "halfway", "solution")}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
for key, value in record.items():
    print(key, value)
