"""Lab 77: 買ったままのパスワード — ここを修正してください。"""
import _camera
from _camera import Camera


def ship(shop: str) -> Camera:
    """工場で、カメラ 1 台の初期設定をする。"""
    # ❌ どの 1 台も、説明書に載っている同じパスワード
    return Camera(shop, password=_camera.MANUAL)


def open_live(camera: Camera, password: str) -> tuple[int, str]:
    """映像を見る画面。（ステータス, 画面の文）を返す。"""
    if not camera.check(password):
        return 401, "パスワードが違います"
    # ❌ 買ったときのパスワードのままでも、映像を見せる
    return 200, camera.live()


def set_password(camera: Camera, old: str, new: str) -> tuple[int, str]:
    """パスワードを決める画面。（ステータス, 画面の文）を返す。"""
    if not camera.check(old):
        return 401, "パスワードが違います"
    # ❌ 買ったときと同じものでも、短いものでも、受け付ける
    camera.change(new)
    return 200, "パスワードを変えました"
