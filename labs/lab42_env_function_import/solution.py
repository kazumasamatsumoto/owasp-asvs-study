"""Lab 42: 環境変数から関数を読み込むシェル（Shellshock の仕組み）— 模範解答。"""
import re

FILES = {"/app/config.txt": "DB_PASSWORD=demo-only-1234"}  # サーバーのファイルの代わり（作り物）
FUNCDEF = re.compile(r"^(\S+) \(\) (\{.*\})$")  # 「名前 () { 中身 }」の形


def execute(cmd: str) -> str:
    """命令を 1 つ動かす代わり（本物のコマンドは動かさない）。echo と cat だけ知っている。"""
    word, _, arg = cmd.partition(" ")
    if word == "echo":
        return arg
    if word == "cat":
        return FILES.get(arg, "")
    return ""


def split_statements(text: str) -> list:
    """シェルの文を ; で区切る。{ } の中の ; では区切らない。"""
    parts, depth, cur = [], 0, ""
    for ch in text:
        depth += (ch == "{") - (ch == "}")
        if ch == ";" and depth == 0:
            parts.append(cur.strip())
            cur = ""
        else:
            cur += ch
    if cur.strip():
        parts.append(cur.strip())
    return parts


def import_env(env: dict):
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
    return funcs, out


def handle_request(headers: dict) -> dict:
    """CGI と同じ。リクエストのヘッダを HTTP_ で始まる環境変数にして、シェルのスクリプトを起動する。"""
    env = {"HTTP_" + k.upper().replace("-", "_"): v for k, v in headers.items()}
    funcs, out = import_env(env)
    out.append(execute("echo Hello"))  # スクリプトの本体
    return {"funcs": sorted(funcs), "output": out}
