"""手元のメモリの中だけの「チャットのサーバー」と「花子さんのブラウザ」のまね（通信はしない）。

ブラウザは、ページのプログラムが new WebSocket("wss://shop.example/chat") と書くと、
  - Origin に「どのサイトのページからか」を自分で書く（ページのプログラムからは変えられない）
  - つなぎ先のサイトの Cookie を付ける（この Lab の Cookie は、別サイトからでも付く SameSite=None とする）
  - つながったら、届いた文字をそのままページのプログラムに渡す（CORS のような「読ませない」止めは無い）
"""


class Chat:
    def __init__(self, connect):
        self.connect = connect  # つなぐときの確認（exercise.py / solution.py）
        self.history = {
            "花子": ["花子：プレゼントの腕時計、いつ届きますか？", "お店：あしたの午前に、みなと町 1-2-3 へ届けます"],
        }

    def open(self, headers: dict, say: str | None = None) -> dict:
        """つないで、届いた文字を返す。say があれば、つながった後に送る。"""
        res = self.connect(headers)
        got = []
        if res["status"] == 101:  # つながった。これまでの会話が流れてくる
            log = self.history[res["name"]]
            got = list(log)
            if say:
                log.append(f"{res['name']}：{say}")
        return {"headers": headers, "status": res["status"], "error": res.get("error"), "got": got, "history": list(self.history["花子"])}


class Browser:
    def __init__(self, cookie: str | None):
        self.cookie = cookie  # お店の Cookie（ログイン中なら sid）

    def open_chat(self, page: str, chat: Chat, say: str | None = None) -> dict:
        """page のサイトのページに書かれたプログラムが、お店のチャットにつなぐ。"""
        headers = {"Upgrade": "websocket", "Origin": page}
        if self.cookie:
            headers["Cookie"] = self.cookie
        return chat.open(headers, say)
