import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab47_compression_bomb/exercise.py',
  start: 5,
  code: `MAX_BODY = 1_000_000  # 受け取る大きさの上限（1 MB）


def receive_log(body: bytes) -> dict:
    """gzip で縮めたログを受け取り、行数を数えて返す。"""
    if len(body) > MAX_BODY:
        return {"status": 413, "error": "大きすぎる"}
    try:
        # ❌ 測ったのは縮んだ大きさ。広げた後の大きさには上限がない
        text = gzip.decompress(body)
    except (OSError, EOFError, zlib.error):
        return {"status": 400, "error": "gzip として読めない"}
    return {"status": 200, "bytes": len(text), "lines": text.count(b"\\n")}`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab47_compression_bomb/solution.py',
  start: 10,
  code: `    if len(body) > MAX_BODY:
        return {"status": 413, "error": "大きすぎる"}
    unzip = zlib.decompressobj(wbits=31)  # 31 = gzip の形式
    try:
        # ✅ 上限 + 1 バイトまで広げたら、そこで手を止める
        text = unzip.decompress(body, MAX_TEXT + 1)
    except zlib.error:
        return {"status": 400, "error": "gzip として読めない"}
    if len(text) > MAX_TEXT:
        return {"status": 413, "error": "広げると大きすぎる"}
    if not unzip.eof or unzip.unused_data:  # 途中で切れている・後ろに余りがある
        return {"status": 400, "error": "gzip として読めない"}
    return {"status": 200, "bytes": len(text), "lines": text.count(b"\\n")}`,
};
