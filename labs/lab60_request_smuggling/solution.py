"""Lab 60: リクエストの切れ目のずれ — 模範解答。"""
from _site import by_chunks, by_length, read_headers


def read_request(line: str) -> dict:
    """つなぎっぱなしの線に届いた文字から、先頭の 1 件を切り出す。"""
    head, body = line.split("\r\n\r\n", 1)
    h = read_headers(head)
    # ✅ 長さの書き方が 2 つあるものは、読まずに断って、線を切る
    if "transfer-encoding" in h and "content-length" in h:
        return {"status": 400, "error": "長さの書き方が 2 つあります"}
    if "transfer-encoding" in h:
        body, rest = by_chunks(body)  # 「0」が来るまで
    else:
        body, rest = by_length(body, int(h.get("content-length", 0)))
    return {"line": head.split("\r\n")[0], "headers": h, "body": body, "rest": rest}
