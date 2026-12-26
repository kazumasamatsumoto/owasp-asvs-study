"""Lab 158: 「カゲロウ、特上、500 人前」 — 模範解答。"""
import hmac
import json


def make_ticket(key, name, kind, count):
    """売り場：支払いの済んだチケットの文字と、署名を作る"""
    text = json.dumps([name, kind, count], ensure_ascii=False)  # ✅ 枠に入れる
    return text, hmac.new(key, text.encode(), "sha256").hexdigest()


def read_ticket(key, text, sign):
    """入口：署名を確かめて、名前・券の種類・人数を読む"""
    if not hmac.compare_digest(sign, hmac.new(key, text.encode(), "sha256").hexdigest()):
        raise ValueError("本物のチケットではありません")
    name, kind, count = json.loads(text)  # ✅ 同じ決まりで、枠から出す
    return name, kind, count
