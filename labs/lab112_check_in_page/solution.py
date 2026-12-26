"""Lab 112: ページの中だけの確認 — 模範解答。"""
import hmac
from pathlib import Path

PAGE = Path(__file__).with_suffix(".html").read_text(encoding="utf-8")


def get_page(rows):
    return PAGE  # ✅ 入力欄だけ。結果は 1 人分も入れない


def post_show(rows, no, code):
    """「見る」ボタン"""
    me = next((r for r in rows if r["no"] == no), None)
    if not me or not hmac.compare_digest(me["code"].encode(), code.encode()):
        return 403, {}  # ✅ サーバーが確かめる
    return 200, {"name": me["name"], "result": me["result"]}  # ✅ 本人の分だけ
