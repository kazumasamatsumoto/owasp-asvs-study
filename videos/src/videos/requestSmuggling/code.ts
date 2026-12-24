import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab60_request_smuggling/exercise.py',
  start: 5,
  code: `def read_request(line: str) -> dict:
    """つなぎっぱなしの線に届いた文字から、先頭の 1 件を切り出す。"""
    head, body = line.split("\\r\\n\\r\\n", 1)
    h = read_headers(head)
    # ❌ 長さの書き方が 2 つあっても、片方だけを見て読み進める
    if "transfer-encoding" in h:
        body, rest = by_chunks(body)  # 「0」が来るまで
    else:
        body, rest = by_length(body, int(h.get("content-length", 0)))
    return {"line": head.split("\\r\\n")[0], "headers": h, "body": body, "rest": rest}`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab60_request_smuggling/solution.py',
  start: 5,
  code: `def read_request(line: str) -> dict:
    """つなぎっぱなしの線に届いた文字から、先頭の 1 件を切り出す。"""
    head, body = line.split("\\r\\n\\r\\n", 1)
    h = read_headers(head)
    # ✅ 長さの書き方が 2 つあるものは、読まずに断って、線を切る
    if "transfer-encoding" in h and "content-length" in h:
        return {"status": 400, "error": "長さの書き方が 2 つあります"}
    if "transfer-encoding" in h:
        body, rest = by_chunks(body)  # 「0」が来るまで
    else:
        body, rest = by_length(body, int(h.get("content-length", 0)))
    return {"line": head.split("\\r\\n")[0], "headers": h, "body": body, "rest": rest}`,
};
