"""Lab 165: 作ってから、予約を見る料理人 — ここを修正してください。"""
from _live import transcribe


def receive(clinic, sender, voice):
    """声の連絡を、文字にして、受付の一覧に載せる"""
    text = transcribe(clinic, voice)  # 1 分 10 円
    if sender not in clinic.patients:  # ❌ 確かめるのは、お金を使った後
        raise PermissionError("登録の無い人です")
    clinic.inbox.append((sender, text))
