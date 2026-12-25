import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab65_argument_injection/exercise.py',
  start: 9,
  code: `def sign_in(name: str, password: str) -> str:
    """入力された名前を、ログインの係（別のコマンド）に渡す。"""
    # ❌ シェルは使っていないが、名前が - で始まると指示として読まれる
    r = subprocess.run(
        [*LOGIN, name],
        input=password, capture_output=True, text=True,
    )
    return r.stdout.strip()`,
};

export const LOGIN: Snippet = {
  repo: 'labs',
  file: 'lab65_argument_injection/_login.py',
  start: 13,
  code: `p = argparse.ArgumentParser(add_help=False)
p.add_argument("-f", dest="checked", metavar="名前")
p.add_argument("name", nargs="?")
a = p.parse_args()

if a.checked in USERS:  # -f の名前は、確かめずに通す
    print(f"ログイン：{a.checked}（パスワードは聞いていない）")
elif a.name in USERS and hmac.compare_digest(sys.stdin.readline().strip(), USERS[a.name]):
    print(f"ログイン：{a.name}")
else:
    print("名前かパスワードが違います")
    sys.exit(1)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab65_argument_injection/solution.py',
  start: 10,
  code: `def sign_in(name: str, password: str) -> str:
    """入力された名前を、ログインの係（別のコマンド）に渡す。"""
    # ✅ 名前に使える文字を決める（先頭は英字だけ）
    if not re.fullmatch(r"[a-z][a-z0-9]{0,19}", name):
        return "その名前は使えません"
    # ✅ -- より後ろは、指示ではなく、ただの名前
    r = subprocess.run(
        [*LOGIN, "--", name],
        input=password, capture_output=True, text=True,
    )
    return r.stdout.strip()`,
};
