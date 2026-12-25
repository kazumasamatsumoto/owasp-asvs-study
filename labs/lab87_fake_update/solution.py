"""Lab 87: 確かめずに入れる、自動更新 — 模範解答。"""
from _update import AUTHOR_KEY, newer, verify


def update(now: str, server, pc) -> str:
    """年賀状ソフトを開くたびに動く、自動更新。"""
    info = server.latest()
    if not newer(info["version"], now):
        return "最新です"
    data = server.download(info["url"])
    # ✅ 版の番号と中身に、作者の署名があるか。鍵は、ソフトに入れておいたもの
    signed = info["version"].encode() + b"\n" + data
    if not verify(AUTHOR_KEY, signed, info["sign"]):
        return "作者の署名がないので、入れません"
    return pc.run(data)
