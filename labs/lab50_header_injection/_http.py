"""手元のメモリの中だけで、HTTP の返事をバイト列にして、受け手と同じ読み方で読み直す（通信はしない）。"""
import http.client
import io


def to_bytes(status: int, headers: list[tuple[str, str]]) -> bytes:
    """サーバーが書くとおりに、1 行に 1 つずつヘッダを並べる（行の区切りは CR LF）。"""
    lines = [f"HTTP/1.1 {status}"] + [f"{name}: {value}" for name, value in headers]
    return ("\r\n".join(lines) + "\r\n\r\n").encode()


def read_headers(raw: bytes) -> list[tuple[str, str]]:
    """受け手（ここでは Python の http.client）が読み取ったヘッダ。"""
    fp = io.BytesIO(raw)
    fp.readline()  # 1 行目の HTTP/1.1 302
    return list(http.client.parse_headers(fp).items())
