"""Lab 19: オープンリダイレクト — ここを修正してください。"""


def after_login(next_url: str) -> str:
    """ログインが済んだあとに戻る先（Location ヘッダ）を返す。"""
    # ❌ 受け取った戻り先を、確かめずにそのまま使う
    return next_url or "/"
