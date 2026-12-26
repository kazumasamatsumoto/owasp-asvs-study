import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab159_one_card/exercise.py',
  start: 3,
  code: `FIRST = ["サポート係"]  # 初めの通知先。どの家も同じ


def first_notify():
    """初めの通知先を、渡す"""
    return FIRST  # ❌ 原本を、そのまま渡す


def join(homes, name):
    """申し込み：家を 1 軒、登録する"""
    homes[name] = {"notify": first_notify()}


def add_notify(homes, who, name, phone):
    """通知先を、1 つ足す。変えられるのは、自分の家だけ"""
    if who != name:
        raise PermissionError("ほかの家は、変えられません")
    homes[name]["notify"].append(phone)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab159_one_card/solution.py',
  start: 3,
  code: `FIRST = ["サポート係"]  # 初めの通知先。どの家も同じ


def first_notify():
    """初めの通知先を、渡す"""
    return list(FIRST)  # ✅ 写しを作って、渡す


def join(homes, name):
    """申し込み：家を 1 軒、登録する"""
    homes[name] = {"notify": first_notify()}`,
};
