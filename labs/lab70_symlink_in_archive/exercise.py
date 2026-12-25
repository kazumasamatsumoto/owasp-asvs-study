"""Lab 70: 送られてきた tar の中のリンクを、そのまま広げてしまう — ここを修正してください。"""
import io
import tarfile
from pathlib import Path


def receive(data: bytes, folder: Path) -> tuple[int, str]:
    """写真をまとめた tar を受け取り、注文のフォルダに広げる。"""
    with tarfile.open(fileobj=io.BytesIO(data)) as tar:
        members = tar.getmembers()
        for m in members:
            if "/" in m.name or not m.name.endswith(".jpg"):
                return 400, "写真だけを送ってください"
        # ❌ 見たのは名前だけ。リンクが混ざっていても、そのまま広げる
        tar.extractall(folder, members, filter="fully_trusted")
    return 200, "受け取りました"
