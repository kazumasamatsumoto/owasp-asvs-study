import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab41_log_injection/exercise.py',
  start: 14,
  code: `    def login(self, user: str, password: str) -> bool:
        ok = self.users.get(user) == password
        result = "ok" if ok else "failed"
        # ❌ 入力された名前を、そのままログの行に入れている
        self.log += f"{self.now()} login {result} user={user}\\n"
        return ok`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab41_log_injection/solution.py',
  start: 14,
  code: `    def login(self, user: str, password: str) -> bool:
        ok = self.users.get(user) == password
        result = "ok" if ok else "failed"
        # ✅ !r で書く：改行などは \\n のような見える文字になり、値は ' で囲まれる
        self.log += f"{self.now()} login {result} user={user!r}\\n"
        return ok`,
};
