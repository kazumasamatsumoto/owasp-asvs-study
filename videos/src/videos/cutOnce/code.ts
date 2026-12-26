import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab114_cut_once/exercise.py',
  start: 4,
  code: `def clean(name):
    return name.replace("../", "")  # ❌ 消した後を、見ていない


def read_page(folder, name):
    """資料のフォルダから、名前のファイルを開く"""
    return (folder / clean(name)).read_text("utf-8")`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab114_cut_once/halfway.py',
  start: 4,
  code: `def clean(name):
    name = name.replace("../", "")
    return name.replace("../", "")  # もう 1 回、消す`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab114_cut_once/solution.py',
  start: 5,
  code: `def read_page(folder, name):
    """資料のフォルダから、名前のファイルを開く"""
    path = (folder / name).resolve()  # ✅ 消さずに、本当の行き先を求める
    if path.parent != folder.resolve():  # ✅ 資料のフォルダでなければ、断る
        raise Forbidden(name)
    return path.read_text("utf-8")`,
};

export const CHECK: Snippet = {
  repo: 'labs',
  file: 'lab114_cut_once/clean_check.py',
  start: 4,
  code: `def tricks(clean, bad):
    found = []
    for i in range(1, len(bad)):
        text = bad[:i] + bad + bad[i:]  # 危ない字の途中に、同じ字をはさむ
        if bad in clean(text):  # 消した後に、また危ない字がある
            found.append(text)
    return found`,
};
