"""Lab 158: 「カゲロウ、特上、500 人前」 — ここを修正してください。"""
import hmac


def make_ticket(key, name, kind, count):
    """売り場：支払いの済んだチケットの文字と、署名を作る"""
    text = f"{name},{kind},{count}"  # ❌ 「,」でつなぐだけ
    return text, hmac.new(key, text.encode(), "sha256").hexdigest()


def read_ticket(key, text, sign):
    """入口：署名を確かめて、名前・券の種類・人数を読む"""
    if not hmac.compare_digest(sign, hmac.new(key, text.encode(), "sha256").hexdigest()):
        raise ValueError("本物のチケットではありません")
    cells = text.split(",")  # ❌ 名前の中の「,」でも切れる
    return cells[0], cells[1], int(cells[2])
