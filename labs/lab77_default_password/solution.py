"""Lab 77: 買ったままのパスワード — 模範解答。"""
import secrets
from _camera import Camera


def ship(shop: str) -> Camera:
    """工場で、カメラ 1 台の初期設定をする。"""
    # ✅ 1 台ごとに違う、でたらめなパスワード
    return Camera(shop, password=secrets.token_urlsafe(12))


def open_live(camera: Camera, password: str) -> tuple[int, str]:
    """映像を見る画面。（ステータス, 画面の文）を返す。"""
    if not camera.check(password):
        return 401, "パスワードが違います"
    # ✅ 自分のパスワードを決めるまで、映像は見せない
    if camera.initial:
        return 403, "先にパスワードを決めてください"
    return 200, camera.live()


def set_password(camera: Camera, old: str, new: str) -> tuple[int, str]:
    """パスワードを決める画面。（ステータス, 画面の文）を返す。"""
    if not camera.check(old):
        return 401, "パスワードが違います"
    # ✅ 買ったときと同じものと、短いものは、受け付けない
    if new == camera.label or len(new) < 8:
        return 400, "別のパスワードを 8 文字以上で決めてください"
    camera.change(new)
    return 200, "パスワードを変えました"
