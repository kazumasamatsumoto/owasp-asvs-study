import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab147_dead_switch/exercise.py',
  start: 3,
  code: `# 会員の情報に、しまう項目
SAVES = ("nickname", "news")


def save_settings(member, sent):
    """設定の画面から届いた項目をしまって、画面に出す返事を返す"""
    for name in SAVES:
        if name in sent:
            member[name] = sent[name]
    return "保存しました"  # ❌ しまわなかった項目があっても、こう返す`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab147_dead_switch/solution.py',
  start: 3,
  code: `# 会員の情報に、しまう項目
SAVES = ("nickname", "news", "two_step")  # ✅ 足した


def save_settings(member, sent):
    """設定の画面から届いた項目をしまって、画面に出す返事を返す"""
    if set(sent) - set(SAVES):  # ✅ しまえない項目が、1 つでもあれば
        return "保存できませんでした"
    member.update(sent)
    return "保存しました"  # ✅ 全部しまった時だけ、こう返す`,
};

export const LOGIN: Snippet = {
  repo: 'labs',
  file: 'lab147_dead_switch/_points.py',
  start: 26,
  code: `def login(member, password, code=""):
    """ログインの処理。二段階認証がオンの人には、確認コードも聞く"""
    if not same(password, member["password"]):
        return "パスワードが違います"
    if member["two_step"] and not same(code, member["phone_code"]):
        return "確認コードを入れてください"
    return "ログインしました"`,
};
