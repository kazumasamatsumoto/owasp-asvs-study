"""Lab 124: 切り取ったはずの住所 — ここを修正してください。"""
from _photo import crop


def save_crop(path, keep):
    """写真の上から keep 行だけを残して、同じファイルに保存する"""
    with open(path, "r+b") as f:
        photo = crop(f.read(), keep)
        f.seek(0)  # ファイルの先頭に戻って
        f.write(photo)  # ❌ 短い写真を、上から書くだけ
