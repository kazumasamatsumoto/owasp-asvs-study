"""手元のメモリの中だけの「お店の API」と「花子さんのブラウザ」のまね（通信はしない）。名前・住所は架空のもの。

ページのプログラムが fetch("https://api.shop.example/me", {credentials: "include"}) と書くと、ブラウザは、
  - Origin に「どのサイトのページから頼まれたか」を自分で書く（ページのプログラムからは変えられない）
  - API のサイトの Cookie を付ける（この Lab の Cookie は、別サイトからでも付く SameSite=None とする）
  - 返事を受け取ったら、ヘッダを見て、頼んだページに渡してよいかを決める（CORS）
"""


class Browser:
    def __init__(self, cookie: str | None):
        self.cookie = cookie  # お店の Cookie（ログイン中なら sid）

    def fetch(self, page: str, api) -> dict:
        """page のサイトのページに書かれたプログラムが、Cookie 付きで API を呼ぶ。"""
        request = {"Origin": page}
        if self.cookie:
            request["Cookie"] = self.cookie
        res = api(request)
        allow = res["headers"].get("Access-Control-Allow-Origin")
        cred = res["headers"].get("Access-Control-Allow-Credentials")
        # Cookie 付きのときは、名前が一字一句同じで、credentials も true のときだけ渡す（* は認めない）
        handed = allow == page and cred == "true"
        return {
            "request": request,
            "status": res["status"],
            "headers": res["headers"],
            "body": res["body"],  # ブラウザまで届いた返事
            "page_got": res["body"] if handed else None,  # そのうち、ページに渡したもの
        }
