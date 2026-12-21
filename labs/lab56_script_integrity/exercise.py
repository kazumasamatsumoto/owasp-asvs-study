"""Lab 56: 外から読み込むスクリプト — ここを修正してください。"""

CDN_URL = "https://cdn.example.net/datefmt/1.4.0/datefmt.min.js"


def checkout_page() -> str:
    """支払いのページ。カード番号の欄と、日付を整える部品を読み込む script。"""
    return (
        '<form id="card"><input name="number"></form>\n'
        # ❌ 外の CDN のスクリプトを、中身を確かめずに読み込む
        f'<script src="{CDN_URL}"></script>\n'
    )
