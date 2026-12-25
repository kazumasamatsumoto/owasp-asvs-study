"""Lab 101: 鳴らない警報 — 模範解答。"""


def login(shop, name, password):
    if shop.password_ok(name, password):
        shop.write("成功", name)
        return True
    shop.write("失敗", name)  # ✅ 失敗も、1 行残す（打ったパスワードは書かない）
    return False


def alarm(rows):
    failures = [r for r in rows if r["what"] == "失敗"]
    return len(failures) >= 30  # ✅ お店全体の、失敗の合計で見る
