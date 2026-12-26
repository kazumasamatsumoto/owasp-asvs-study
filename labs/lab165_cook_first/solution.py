"""Lab 165: 作ってから、予約を見る料理人 — 模範解答。"""
from _live import transcribe


def receive(clinic, sender, voice):
    """声の連絡を、文字にして、受付の一覧に載せる"""
    if sender not in clinic.patients:  # ✅ お金を使う前に、確かめる
        raise PermissionError("登録の無い人です")
    text = transcribe(clinic, voice)  # 1 分 10 円
    clinic.inbox.append((sender, text))
