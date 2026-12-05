import type { Snippet } from '../../parts/snippet';

export const PARSE: Snippet = {
  repo: 'labs',
  file: 'lab33_header_expression/exercise.py',
  start: 25,
  code: `def parse(content_type: str) -> str:
    """アップロードの受け取り部品。Content-Type ヘッダが multipart/form-data でなければ例外にする。"""
    if not content_type.startswith("multipart/form-data"):
        raise ValueError("形式が違います: " + content_type)
    return "ok"


def upload(server: Server, content_type: str) -> str:
    try:
        parse(content_type)
    except ValueError as e:
        # ❌ 例外の文言（届いたヘッダ入り）を、そのまま式の計算に回して画面に出す
        return "400 " + server.message(str(e))
    return "200 受け取りました"`,
};

export const MESSAGE: Snippet = {
  repo: 'labs',
  file: 'lab33_header_expression/exercise.py',
  start: 13,
  code: `    def message(self, text: str) -> str:
        """画面に出す文言を作る。文言の中の %{...} は式として計算する（Struts の OGNL の代わり）。"""
        return EXPR.sub(lambda m: self.evaluate(m[1]), text)

    def evaluate(self, expr: str) -> str:
        if expr.startswith("env."):
            return self.env.get(expr[4:], "")
        if expr.startswith("run(") and expr.endswith(")"):
            return self.run(expr[4:-1])  # コマンドを動かして、結果を文言に入れる
        return ""`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab33_header_expression/solution.py',
  start: 32,
  code: `def upload(server: Server, content_type: str) -> str:
    try:
        parse(content_type)
    except ValueError:
        # ✅ 例外の時は、決まった文言だけを出す。届いたヘッダは式の計算に回さない
        return "400 " + server.message("形式が違います")
    return "200 受け取りました"`,
};
