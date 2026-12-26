"""Lab 112: ページの中だけの確認 — ここと exercise.html を修正してください。"""
import json
from pathlib import Path

PAGE = Path(__file__).with_suffix(".html").read_text(encoding="utf-8")


def get_page(rows):
    """合格発表のページ。暗証番号は、ページの中の JavaScript が確かめる"""
    return PAGE.replace("__ROWS__", json.dumps(rows, ensure_ascii=False))  # ❌ 全員分を渡す


def post_show(rows, no, code):
    """「見る」ボタン。サーバーには、まだ何も無い"""
    return 404, {}
