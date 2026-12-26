"""Lab 108: キャッシュポイズニング — ここを修正してください。"""


def buy_url(headers):
    host = headers.get("X-Forwarded-Host")  # ❌ 送った人が書ける
    if not host:
        host = headers["Host"]
    return f"https://{host}/buy"
