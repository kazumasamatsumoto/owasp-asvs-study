"""Lab 84: 写真に見える、プログラム — ここを修正してください。"""
from _chat import UNKNOWN, File, Pc

LABEL = {"image/jpeg": "写真", "application/pdf": "書類"}


def show(f: File) -> str:
    """トークの画面に出す、ファイルの種類。"""
    # ❌ 送った人が書いた種類（mime）を、そのまま信じて表示する
    return LABEL.get(f.mime, UNKNOWN)


def tap(pc: Pc, f: File) -> str:
    """ファイルを押したときに開く。"""
    # ❌ 開くときは、表示とは別のもの（名前の最後）で決まる
    return pc.open(f.name)
