"""ケーキのお店のサーバーの画面（名前もパスワードも架空のもの）。"""
from dataclasses import dataclass, field
from urllib.parse import parse_qs

HOST = "cake.example"
USERS = {"hanako@example.com": ("花子", "hana-cake-2026")}
SID = "s-7f3a91c2"  # ログインの印（記録を毎回同じにするため、決め打ち）


@dataclass
class Request:
    scheme: str  # http か https
    method: str
    path: str
    cookies: dict = field(default_factory=dict)
    body: str = ""


@dataclass
class Response:
    status: int
    headers: dict = field(default_factory=dict)
    body: str = ""
    sid: str = ""  # ログインに成功したときの、新しいログインの印


def page(req: Request) -> Response:
    if req.path == "/login" and req.method == "POST":
        form = {k: v[0] for k, v in parse_qs(req.body).items()}
        name, password = USERS.get(form.get("email"), ("", None))
        if password is None or form.get("password") != password:
            return Response(401, body="アドレスかパスワードが違います")
        return Response(200, body=f"こんにちは、{name}さん", sid=SID)
    if req.path == "/login":
        return Response(200, body="ログインの画面")
    if req.path == "/mypage":
        if SID in req.cookies.values():
            return Response(200, body="花子さんのマイページ")
        return Response(401, body="ログインしてください")
    return Response(200, body="ケーキの一覧")
