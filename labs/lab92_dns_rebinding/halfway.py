"""Lab 92: DNS リバインディング — 惜しい直し方（これでは防げない）。"""


def serve(request: dict, photos: list) -> tuple[int, list]:
    """家の写真置き場に、「写真をください」が届いたとき。"""
    # 家の Wi-Fi の中（192.168.1.…）から来たときだけ、渡す
    if request["from"].startswith("192.168.1."):
        return 200, photos
    return 403, []
