import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab70_symlink_in_archive/exercise.py',
  start: 7,
  code: `def receive(data: bytes, folder: Path) -> tuple[int, str]:
    """写真をまとめた tar を受け取り、注文のフォルダに広げる。"""
    with tarfile.open(fileobj=io.BytesIO(data)) as tar:
        members = tar.getmembers()
        for m in members:
            if "/" in m.name or not m.name.endswith(".jpg"):
                return 400, "写真だけを送ってください"
        # ❌ 見たのは名前だけ。リンクが混ざっていても、そのまま広げる
        tar.extractall(folder, members, filter="fully_trusted")
    return 200, "受け取りました"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab70_symlink_in_archive/solution.py',
  start: 7,
  code: `def receive(data: bytes, folder: Path) -> tuple[int, str]:
    """写真をまとめた tar を受け取り、注文のフォルダに広げる。"""
    with tarfile.open(fileobj=io.BytesIO(data)) as tar:
        members = tar.getmembers()
        for m in members:
            if "/" in m.name or not m.name.endswith(".jpg"):
                return 400, "写真だけを送ってください"
            if not m.isreg():  # ✅ ふつうのファイルだけを受け取る
                return 400, "リンクは受け取れません"
        # ✅ 外を指すリンクや、外に出る名前を止める広げ方
        tar.extractall(folder, members, filter="data")
    return 200, "受け取りました"`,
};
