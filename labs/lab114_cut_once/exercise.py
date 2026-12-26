"""Lab 114: 危ない字を消した後 — ここを修正してください。"""


def clean(name):
    return name.replace("../", "")  # ❌ 消した後を、見ていない


def read_page(folder, name):
    """資料のフォルダから、名前のファイルを開く"""
    return (folder / clean(name)).read_text("utf-8")
