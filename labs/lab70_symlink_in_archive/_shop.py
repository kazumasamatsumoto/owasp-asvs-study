"""写真のケーキの注文（フォルダの用意、tar を作る・写真を返す手伝い。鍵も写真も架空のもの）。"""
import io
import tarfile
from pathlib import Path

PHOTO = b"\xff\xd8\xff\xe0" + "いちごのケーキの写真".encode()
PAY_KEY = b"PAY_KEY=demo-cake-7731\n"


def open_shop(root: Path) -> tuple[Path, Path]:
    """お店のフォルダを作る。返すのは（注文の写真を置くフォルダ, 決済の鍵のファイル）。"""
    folder, key = root / "orders" / "1001", root / "secret" / "pay.key"
    folder.mkdir(parents=True)
    key.parent.mkdir()
    key.write_bytes(PAY_KEY)
    return folder, key


def pack(*items: tuple[str, bytes | str], kind: bytes = tarfile.SYMTYPE) -> bytes:
    """tar を作る。中身が bytes ならふつうのファイル、str ならその場所を指すリンクにする。"""
    out = io.BytesIO()
    with tarfile.open(fileobj=out, mode="w") as tar:
        for name, body in items:
            info = tarfile.TarInfo(name)
            if isinstance(body, bytes):
                info.size = len(body)
                tar.addfile(info, io.BytesIO(body))
            else:
                info.type, info.linkname = kind, body
                tar.addfile(info)
    return out.getvalue()


def show(folder: Path, name: str) -> tuple[int, bytes]:
    """注文のページで、写真を 1 枚返す（フォルダにある名前だけ）。"""
    if name not in {p.name for p in folder.iterdir()}:
        return 404, b""
    return 200, (folder / name).read_bytes()
