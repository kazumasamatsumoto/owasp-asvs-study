"""Lab 101: 鳴らない警報 — ここを修正してください。"""


def login(shop, name, password):
    if shop.password_ok(name, password):
        shop.write("成功", name)  # 記録に、時刻と名前を 1 行足す
        return True
    return False  # ❌ 失敗したことを、どこにも書いていない


def alarm(rows):  # 1 時間ごとに呼ばれる。rows は、その 1 時間の記録
    failures = [r for r in rows if r["what"] == "失敗"]
    return len(failures) >= 30  # 30 回以上なら、店長の電話を鳴らす
