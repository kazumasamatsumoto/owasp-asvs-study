import type { Snippet } from '../../parts/snippet';

export const EXECUTE: Snippet = {
  repo: 'labs',
  file: 'lab42_env_function_import/exercise.py',
  start: 8,
  code: `def execute(cmd: str) -> str:
    """命令を 1 つ動かす代わり（本物のコマンドは動かさない）。echo と cat だけ知っている。"""
    word, _, arg = cmd.partition(" ")
    if word == "echo":
        return arg
    if word == "cat":
        return FILES.get(arg, "")
    return ""`,
};

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab42_env_function_import/exercise.py',
  start: 33,
  code: `def import_env(env: dict):
    """シェルの起動。値が () { で始まる環境変数を、関数の定義として読み込む。"""
    funcs, out = {}, []
    for name, value in env.items():
        if value.startswith("() {"):
            # ❌ 「名前 値」をまるごとシェルの文として読み、定義の後ろに続く命令も動かす
            for stmt in split_statements(name + " " + value):
                m = FUNCDEF.match(stmt)
                if m:
                    funcs[m.group(1)] = m.group(2)
                else:
                    out.append(execute(stmt))
    return funcs, out`,
};

export const CGI: Snippet = {
  repo: 'labs',
  file: 'lab42_env_function_import/exercise.py',
  start: 48,
  code: `def handle_request(headers: dict) -> dict:
    """CGI と同じ。リクエストのヘッダを HTTP_ で始まる環境変数にして、シェルのスクリプトを起動する。"""
    env = {"HTTP_" + k.upper().replace("-", "_"): v for k, v in headers.items()}
    funcs, out = import_env(env)
    out.append(execute("echo Hello"))  # スクリプトの本体
    return {"funcs": sorted(funcs), "output": out}`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab42_env_function_import/solution.py',
  start: 33,
  code: `def import_env(env: dict):
    """シェルの起動。値が () { で始まる環境変数を、関数の定義として読み込む。"""
    funcs, out = {}, []
    for name, value in env.items():
        # ✅ 関数として読むのは BASH_FUNC_名前%% の変数だけ（ヘッダから来た HTTP_ は読まない）
        if not (name.startswith("BASH_FUNC_") and name.endswith("%%")):
            continue
        stmts = split_statements(name[len("BASH_FUNC_"):-2] + " " + value)
        # ✅ 関数の定義 1 つだけを読む。後ろに何か続いていたら、何も読まない
        m = FUNCDEF.match(stmts[0]) if len(stmts) == 1 else None
        if m:
            funcs[m.group(1)] = m.group(2)
    return funcs, out`,
};
