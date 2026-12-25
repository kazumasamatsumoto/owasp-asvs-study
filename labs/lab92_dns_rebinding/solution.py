"""Lab 92: DNS リバインディング — 模範解答。"""

MY_NAMES = {"album.home.arpa", "192.168.1.20"}  # この写真置き場の、本当の名前


def serve(request: dict, photos: list) -> tuple[int, list]:
    """家の写真置き場に、「写真をください」が届いたとき。"""
    # ✅ 自分の名前あてに来たのでなければ、断る
    if request.get("host") not in MY_NAMES:
        return 421, []
    return 200, photos
