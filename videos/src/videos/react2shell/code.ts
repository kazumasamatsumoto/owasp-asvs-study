import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab94_window_roster/exercise.py',
  start: 2,
  code: `import desk


def receive(form: dict) -> str:
    # ❌ 申込書に書かれた名前を、そのまま探して、そのまま動かす
    work = getattr(desk, form["work"])
    return work(*form["args"])`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab94_window_roster/halfway.py',
  start: 5,
  code: `def receive(form: dict) -> str:
    # 攻撃に使われた名前だけ、断る
    if form["work"] == "getoutput":
        return "その仕事は、窓口にありません"
    work = getattr(desk, form["work"])
    return work(*form["args"])`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab94_window_roster/solution.py',
  start: 4,
  code: `# ✅ 窓口で頼める仕事の名簿
WINDOW = {"reserve": desk.reserve, "stock": desk.stock}


def receive(form: dict) -> str:
    # ✅ 名簿にない名前は、探しもしないで断る
    if form["work"] not in WINDOW:
        return "その仕事は、窓口にありません"
    work = WINDOW[form["work"]]
    return work(*form["args"])`,
};
