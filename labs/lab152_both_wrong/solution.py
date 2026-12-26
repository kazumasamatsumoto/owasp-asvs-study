"""Lab 152: 両方ちがう人だけ — 模範解答。"""
from _home import password_ok


def can_watch(camera, name, password):
    """この人に、カメラの映像を見せてよいか"""
    if name != camera["owner"] or not password_ok(camera, password):  # ✅
        return False
    return True
