"""Lab 71: 写真の中のメモ（撮った場所）を、そのまま公開してしまう — ここを修正してください。"""
from pathlib import Path


def post_photo(data: bytes, folder: Path) -> tuple[int, str]:
    """口コミの写真を受け取り、だれでも開ける場所に置く。"""
    if not data.startswith(b"\xff\xd8\xff"):
        return 400, "JPEG の写真を送ってください"
    # ❌ 届いたファイルを、1 バイトも変えずに公開する
    (folder / "review.jpg").write_bytes(data)
    return 200, "口コミに載せました"
