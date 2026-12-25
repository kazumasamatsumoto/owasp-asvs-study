"""Lab 76: http のままログインさせる — 模範解答。"""
import _shop
from _shop import HOST, Request, Response


def serve(req: Request) -> Response:
    """お店の入口。http で来ても https で来ても、ここで受ける。"""
    if req.scheme == "http":  # ✅ 画面は出さず、https に案内する
        return Response(301, {"Location": f"https://{HOST}{req.path}"})
    res = _shop.page(req)
    # ✅ 次からは、ブラウザが初めから https で開く
    res.headers["Strict-Transport-Security"] = "max-age=31536000"
    if res.sid:  # ✅ ログインの印は、https でだけ送らせる
        res.headers["Set-Cookie"] = f"__Host-sid={res.sid}; Path=/; Secure; HttpOnly"
    return res
