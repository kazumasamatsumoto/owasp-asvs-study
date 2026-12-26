"""Lab 152: 両方ちがう人だけ — ここを修正してください。"""
from _home import password_ok


def can_watch(camera, name, password):
    """この人に、カメラの映像を見せてよいか"""
    if name != camera["owner"] and not password_ok(camera, password):  # ❌
        return False
    return True
