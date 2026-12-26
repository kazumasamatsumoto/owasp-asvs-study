"""Lab 114: 危ない字を消した後 — 模範解答。"""
from _site import Forbidden


def read_page(folder, name):
    """資料のフォルダから、名前のファイルを開く"""
    path = (folder / name).resolve()  # ✅ 消さずに、本当の行き先を求める
    if path.parent != folder.resolve():  # ✅ 資料のフォルダでなければ、断る
        raise Forbidden(name)
    return path.read_text("utf-8")
