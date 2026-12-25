"""Lab 76: http のままログインさせる — ここを修正してください。"""
import _shop
from _shop import Request, Response


def serve(req: Request) -> Response:
    """お店の入口。http で来ても https で来ても、ここで受ける。"""
    # ❌ http で来た人にも、そのままログインの画面を出す
    res = _shop.page(req)
    if res.sid:
        res.headers["Set-Cookie"] = f"sid={res.sid}; HttpOnly"
    return res
