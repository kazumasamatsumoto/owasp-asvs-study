"""トークアプリとパソコンの部品。どちらも架空のもの。プログラムは動かさず、「動いた」と記録するだけ。"""
from dataclasses import dataclass
from pathlib import Path

UNKNOWN = "不明なファイル"


@dataclass
class File:
    """届いたファイル。name も mime も、送った人が自由に書ける。"""
    name: str
    mime: str
    data: bytes


class Pc:
    """花子のパソコン。ファイル名の最後（拡張子）で、開き方を決める。"""
    APPS = {".jpg": "写真アプリで表示", ".pdf": "書類アプリで表示"}

    def __init__(self):
        self.address_book = [f"友だち{i}" for i in range(1, 121)]
        self.stolen = 0

    def open(self, name: str) -> str:
        ext = Path(name).suffix.lower()
        if ext == ".exe":  # 練習用の「住所録を読むプログラム」のふり
            self.stolen = len(self.address_book)
            return "プログラムが動いた"
        return self.APPS.get(ext, "開けるアプリが無い")


def photo() -> File:
    """友だちから届いた、本物の年賀状の写真。"""
    return File("nenga.jpg", "image/jpeg", b"\xff\xd8\xff\xe0 photo")


def fake_photo() -> File:
    """写真だと名乗っているが、名前の最後は .exe のファイル。"""
    return File("nenga.exe", "image/jpeg", b"MZ program")


def renamed() -> File:
    """名前も .jpg に変えたが、中身はプログラムのままのファイル。"""
    return File("nenga.jpg", "image/jpeg", b"MZ program")
