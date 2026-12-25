import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab77_default_password/exercise.py',
  start: 6,
  code: `def ship(shop: str) -> Camera:
    """工場で、カメラ 1 台の初期設定をする。"""
    # ❌ どの 1 台も、説明書に載っている同じパスワード
    return Camera(shop, password=_camera.MANUAL)


def open_live(camera: Camera, password: str) -> tuple[int, str]:
    """映像を見る画面。（ステータス, 画面の文）を返す。"""
    if not camera.check(password):
        return 401, "パスワードが違います"
    # ❌ 買ったときのパスワードのままでも、映像を見せる
    return 200, camera.live()`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab77_default_password/solution.py',
  start: 6,
  code: `def ship(shop: str) -> Camera:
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
    return 200, camera.live()`,
};
