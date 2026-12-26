"""Lab 112: ページの中だけの確認 — 惜しい直し方（確認はサーバーに移したが、全員分の結果は、ページに入ったまま）。"""
import hmac
import json
from pathlib import Path

PAGE = Path(__file__).with_suffix(".html").read_text(encoding="utf-8")


def get_page(rows):
    """合格発表のページ。暗証番号は、もう入れない"""
    safe = [{"no": r["no"], "name": r["name"], "result": r["result"]} for r in rows]
    return PAGE.replace("__ROWS__", json.dumps(safe, ensure_ascii=False))


def post_show(rows, no, code):
    """「見る」ボタン。暗証番号は、サーバーが確かめる"""
    me = next((r for r in rows if r["no"] == no), None)
    return 200, {"ok": bool(me) and hmac.compare_digest(me["code"].encode(), code.encode())}
