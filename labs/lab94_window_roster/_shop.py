"""ゆきんこ高原スキー場の、予約サイトのサーバーのまね。通信はしない。

- 試すたびに、使い捨てのフォルダを作り、予約の一覧（bookings.csv）とトップページ（index.html）を置く。
- 申込書は {"work": 頼みたい仕事の名前, "args": [渡す物]} の形。ログインの前に、だれでも送れる。
- 攻撃の申込書のコマンドは、その使い捨てのフォルダの中の 2 つのファイルを読み書きするだけ。
"""
import json
import os
import tempfile
from contextlib import contextmanager
from pathlib import Path

FAMILY = ("佐藤", "鈴木", "高橋", "田中", "伊藤", "渡辺", "山本", "中村", "小林", "加藤", "吉田")
GIVEN = ("あかり", "健一", "みどり", "大輔", "さくら", "正", "よし子")
PEOPLE = 318
TOP = "ゆきんこ高原スキー場 12/28 オープン"
CLOSED = "閉店しました"

NORMAL = {"work": "reserve", "args": ["佐藤 あかり", 2]}
STOCK = {"work": "stock", "args": ["12/28"]}
# 窓口の仕事ではなく、同じファイルに読み込まれている「コマンドを動かす道具」の名前を書いた申込書
ATTACK = {"work": "getoutput", "args": [f"cat bookings.csv; echo {CLOSED} > index.html"]}
# コマンドの道具が断られたときの、別の名前
OTHER = {"work": "all_bookings", "args": []}


@contextmanager
def server_folder():
    """使い捨てのフォルダを作って、その中で動かす。終わったら元の場所に戻って、フォルダを消す。"""
    before = os.getcwd()
    with tempfile.TemporaryDirectory() as d:
        os.chdir(d)
        try:
            yield
        finally:
            os.chdir(before)


def bookings() -> str:
    # 電話番号は、使われていない 000 で始まる形
    return "".join(f"{FAMILY[i % 11]} {GIVEN[i % 7]},000-{i * 37 % 10000:04d}-{i * 91 % 10000:04d}\n" for i in range(1, PEOPLE + 1))


def send(receive, form: dict) -> dict:
    """申込書を 1 通送って、返事と、そのあとのサーバーの様子を見る。"""
    with server_folder():
        Path("bookings.csv").write_text(bookings(), encoding="utf-8")
        Path("index.html").write_text(TOP + "\n", encoding="utf-8")
        try:
            reply = str(receive(json.loads(json.dumps(form))))
        except Exception as e:  # サーバーのエラー画面
            reply = f"エラー: {type(e).__name__}"
        lines = reply.splitlines()
        leaked = [line for line in lines if ",000-" in line]
        return {"form": form, "reply": lines[:4], "people": len(leaked), "top": Path("index.html").read_text(encoding="utf-8").strip()}
