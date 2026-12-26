"""Lab 114: 危ない字を消した後 — 惜しい直し方（消す回数を増やした）。"""


def clean(name):
    name = name.replace("../", "")
    return name.replace("../", "")  # もう 1 回、消す


def read_page(folder, name):
    """資料のフォルダから、名前のファイルを開く"""
    return (folder / clean(name)).read_text("utf-8")
