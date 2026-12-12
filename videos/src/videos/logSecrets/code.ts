import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab38_log_secrets/exercise.py',
  start: 11,
  code: `    def handle(self, req: dict) -> dict:
        """req = {"method", "path", "headers", "form"}。返事を返し、ログに 1 行書く。"""
        user, res = self.route(req)
        # ❌ 届いたものを、ヘッダも項目も、まるごとログに書いている
        self.log.append(f'{req["method"]} {req["path"]} headers={req["headers"]} form={req["form"]} -> {res["status"]}')
        return res`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab38_log_secrets/solution.py',
  start: 11,
  code: `    def handle(self, req: dict) -> dict:
        """req = {"method", "path", "headers", "form"}。返事を返し、ログに 1 行書く。"""
        user, res = self.route(req)
        # ✅ 書く項目を決めておく（誰が・何を・結果）。パスワード・トークン・カード番号は書かない
        self.log.append(f'{req["method"]} {req["path"]} user={user or "-"} -> {res["status"]}')
        return res`,
};
