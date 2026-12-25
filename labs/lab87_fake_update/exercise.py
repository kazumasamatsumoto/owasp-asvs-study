"""Lab 87: 確かめずに入れる、自動更新 — ここを修正してください。"""
from _update import AUTHOR_KEY, newer, verify  # noqa: F401


def update(now: str, server, pc) -> str:
    """年賀状ソフトを開くたびに動く、自動更新。"""
    info = server.latest()
    if not newer(info["version"], now):
        return "最新です"
    data = server.download(info["url"])
    # ❌ だれが作ったかを確かめずに、そのまま動かす
    return pc.run(data)
