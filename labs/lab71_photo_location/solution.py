"""Lab 71: 写真の中のメモ（撮った場所）を、そのまま公開してしまう — 模範解答。"""
from pathlib import Path

# 絵を開くのに要る区画だけ（形式・大きさ・色と明るさの表）
KEEP = {0xE0, 0xC0, 0xC2, 0xC4, 0xDB, 0xDD}


def picture_only(data: bytes) -> bytes:
    """絵に要る区画だけを写した、新しい JPEG を作る。"""
    out, i = data[:2], 2
    while data[i + 1] != 0xDA:  # 絵の本体が始まるまで
        size = 2 + int.from_bytes(data[i + 2:i + 4], "big")
        if data[i + 1] in KEEP:  # ✅ 残すものを決め、ほかは写さない
            out += data[i:i + size]
        i += size
    return out + data[i:data.index(b"\xff\xd9", i) + 2]


def post_photo(data: bytes, folder: Path) -> tuple[int, str]:
    """口コミの写真を受け取り、だれでも開ける場所に置く。"""
    if not data.startswith(b"\xff\xd8\xff"):
        return 400, "JPEG の写真を送ってください"
    try:
        photo = picture_only(data)
    except (IndexError, ValueError):  # 途中で切れた写真
        return 400, "JPEG の写真を送ってください"
    (folder / "review.jpg").write_bytes(photo)
    return 200, "口コミに載せました"
