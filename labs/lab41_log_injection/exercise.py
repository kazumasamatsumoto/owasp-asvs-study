"""Lab 41: ログインジェクション — ここを修正してください。"""


class App:
    def __init__(self):
        self.users = {"alice": "Tulip-2026!", "admin": "Anemone-7#Lab"}  # 作り物のアカウント
        self.log = ""  # ログのファイルの中身（監査の仕組みが 1 行ずつ読む）
        self.tick = 0  # 時刻のかわり（記録がいつも同じになるように）

    def now(self) -> str:
        self.tick += 1
        return f"2026-12-16 10:00:{self.tick:02d}"

    def login(self, user: str, password: str) -> bool:
        ok = self.users.get(user) == password
        result = "ok" if ok else "failed"
        # ❌ 入力された名前を、そのままログの行に入れている
        self.log += f"{self.now()} login {result} user={user}\n"
        return ok
