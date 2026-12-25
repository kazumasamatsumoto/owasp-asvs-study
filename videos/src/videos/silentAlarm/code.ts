import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab101_silent_failures/exercise.py',
  start: 4,
  code: `def login(shop, name, password):
    if shop.password_ok(name, password):
        shop.write("成功", name)  # 記録に、時刻と名前を 1 行足す
        return True
    return False  # ❌ 失敗したことを、どこにも書いていない


def alarm(rows):  # 1 時間ごとに呼ばれる。rows は、その 1 時間の記録
    failures = [r for r in rows if r["what"] == "失敗"]
    return len(failures) >= 30  # 30 回以上なら、店長の電話を鳴らす`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab101_silent_failures/halfway.py',
  start: 4,
  code: `def login(shop, name, password):
    ok = shop.password_ok(name, password)
    shop.write("成功" if ok else "失敗", name)
    return ok


def alarm(rows):
    names = [r["name"] for r in rows if r["what"] == "失敗"]
    return any(names.count(n) >= 5 for n in names)  # 同じ人が 5 回失敗したら`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab101_silent_failures/solution.py',
  start: 4,
  code: `def login(shop, name, password):
    if shop.password_ok(name, password):
        shop.write("成功", name)
        return True
    shop.write("失敗", name)  # ✅ 失敗も、1 行残す（打ったパスワードは書かない）
    return False


def alarm(rows):
    failures = [r for r in rows if r["what"] == "失敗"]
    return len(failures) >= 30  # ✅ お店全体の、失敗の合計で見る`,
};
