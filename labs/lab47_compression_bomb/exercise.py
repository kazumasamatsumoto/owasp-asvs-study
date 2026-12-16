"""Lab 47: 制限のないリソース割り当て（圧縮爆弾） — ここを修正してください。"""
import gzip
import zlib

MAX_BODY = 1_000_000  # 受け取る大きさの上限（1 MB）


def receive_log(body: bytes) -> dict:
    """gzip で縮めたログを受け取り、行数を数えて返す。"""
    if len(body) > MAX_BODY:
        return {"status": 413, "error": "大きすぎる"}
    try:
        # ❌ 測ったのは縮んだ大きさ。広げた後の大きさには上限がない
        text = gzip.decompress(body)
    except (OSError, EOFError, zlib.error):
        return {"status": 400, "error": "gzip として読めない"}
    return {"status": 200, "bytes": len(text), "lines": text.count(b"\n")}
