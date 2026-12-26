import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab115_unread_reply/exercise.py',
  start: 5,
  code: `def send(source, target, yen):
    """source の口座から、target の口座へ送る"""
    withdraw(source, yen)  # ❌ 「できません」の返事を、見ていない
    deposit(target, yen)
    return "送りました"`,
};

export const TAKE: Snippet = {
  repo: 'labs',
  file: 'lab115_unread_reply/halfway.py',
  start: 5,
  code: `def take(source, yen):
    return "OK" if withdraw(source, yen) else "残高が足りません"`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab115_unread_reply/halfway.py',
  start: 11,
  code: `    if take(source, yen):  # 返事を、見るようにした
        deposit(target, yen)
        return "送りました"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab115_unread_reply/solution.py',
  start: 5,
  code: `def send(source, target, yen):
    """source の口座から、target の口座へ送る"""
    if withdraw(source, yen) is not True:  # ✅ 「できた」でなければ、ここで止める
        raise Refused("残高が足りません")
    deposit(target, yen)
    return "送りました"`,
};

export const CHECK: Snippet = {
  repo: 'labs',
  file: 'lab115_unread_reply/unread_check.py',
  start: 5,
  code: `def unread(code, names):
    found = []
    for node in ast.walk(ast.parse(code)):
        if isinstance(node, ast.Expr) and isinstance(node.value, ast.Call):  # 呼んだだけの行
            if getattr(node.value.func, "id", "") in names:
                found.append(node.lineno)
    return found`,
};
