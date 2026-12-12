"""Lab 38: ログへの機密情報の書き込み — ここを修正してください。"""
import secrets


class App:
    def __init__(self):
        self.users = {"alice": "Tulip-2026!"}  # 作り物のアカウント
        self.sessions = {}  # トークン → 利用者
        self.log = []  # ログの行（本番ではファイルや、ログを集めるサービスに送られる）

    def handle(self, req: dict) -> dict:
        """req = {"method", "path", "headers", "form"}。返事を返し、ログに 1 行書く。"""
        user, res = self.route(req)
        # ❌ 届いたものを、ヘッダも項目も、まるごとログに書いている
        self.log.append(f'{req["method"]} {req["path"]} headers={req["headers"]} form={req["form"]} -> {res["status"]}')
        return res

    def route(self, req: dict):
        if req["path"] == "/login":
            form = req["form"]
            if self.users.get(form.get("user")) != form.get("password"):
                return None, {"status": 401}
            token = secrets.token_hex(8)
            self.sessions[token] = form["user"]
            return form["user"], {"status": 200, "token": token}
        auth = req["headers"].get("Authorization", "")
        user = self.sessions.get(auth.removeprefix("Bearer "))
        if user is None:
            return None, {"status": 401}
        if req["path"] == "/me":
            return user, {"status": 200, "user": user}
        if req["path"] == "/card":  # カード番号の登録（保存は省略）
            return user, {"status": 200}
        return user, {"status": 404}
