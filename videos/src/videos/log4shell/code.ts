import type { Snippet } from '../../parts/snippet';

export const HANDLER: Snippet = {
  repo: 'labs',
  file: 'lab24_log_lookup/exercise.py',
  start: 28,
  code: `def handle_request(log: Logger, path: str, user_agent: str) -> str:
    """Web サーバーの受付。届いたリクエストをログに書いてから、ページを返す。"""
    log.info(f"GET {path} ua={user_agent}")
    return "200 OK"`,
};

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab24_log_lookup/exercise.py',
  start: 13,
  code: `    def info(self, message: str) -> None:
        # ❌ メッセージの中の \${...} を調べて置き換える。利用者が送った文字も、そのまま調べてしまう
        while m := LOOKUP.search(message):
            message = message[: m.start()] + self.lookup(m[1], m[2]) + message[m.end():]
        self.lines.append(message)

    def lookup(self, kind: str, key: str) -> str:
        if kind == "env":
            return self.env.get(key, "")
        if kind == "jndi":
            obj = self.fetch(key)  # 外のサーバーに取りに行き、
            return str(obj() if callable(obj) else obj)  # 届いたものがプログラムなら動かす
        return ""`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab24_log_lookup/solution.py',
  start: 10,
  code: `    def info(self, message: str) -> None:
        # ✅ メッセージは、ただの文字として書くだけ。\${...} を調べない・外に取りに行かない
        self.lines.append(message)`,
};
