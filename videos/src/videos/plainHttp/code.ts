import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab76_plain_http/exercise.py',
  start: 6,
  code: `def serve(req: Request) -> Response:
    """お店の入口。http で来ても https で来ても、ここで受ける。"""
    # ❌ http で来た人にも、そのままログインの画面を出す
    res = _shop.page(req)
    if res.sid:
        res.headers["Set-Cookie"] = f"sid={res.sid}; HttpOnly"
    return res`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab76_plain_http/solution.py',
  start: 6,
  code: `def serve(req: Request) -> Response:
    """お店の入口。http で来ても https で来ても、ここで受ける。"""
    if req.scheme == "http":  # ✅ 画面は出さず、https に案内する
        return Response(301, {"Location": f"https://{HOST}{req.path}"})
    res = _shop.page(req)
    # ✅ 次からは、ブラウザが初めから https で開く
    res.headers["Strict-Transport-Security"] = "max-age=31536000"
    if res.sid:  # ✅ ログインの印は、https でだけ送らせる
        res.headers["Set-Cookie"] = f"__Host-sid={res.sid}; Path=/; Secure; HttpOnly"
    return res`,
};
