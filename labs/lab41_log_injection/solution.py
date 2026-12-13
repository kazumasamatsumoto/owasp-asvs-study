"""Lab 41: ログインジェクション — 模範解答。"""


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
        # ✅ !r で書く：改行などは \n のような見える文字になり、値は ' で囲まれる
        self.log += f"{self.now()} login {result} user={user!r}\n"
        return ok
