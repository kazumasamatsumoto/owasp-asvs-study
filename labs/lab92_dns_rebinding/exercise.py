"""Lab 92: DNS リバインディング — ここを修正してください。"""


def serve(request: dict, photos: list) -> tuple[int, list]:
    """家の写真置き場に、「写真をください」が届いたとき。"""
    # ❌ どの名前あてに来たか（request["host"]）を、見ていない
    return 200, photos
