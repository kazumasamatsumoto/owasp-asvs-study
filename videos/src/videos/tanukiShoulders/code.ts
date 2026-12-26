import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab167_tanuki_shoulders/exercise.py',
  start: 5,
  code: `def edit_contact(zoo, user, target, email):
    """名簿の、メールを直す"""
    # ❌ 「この仕事をしてよい係か」しか、見ていない
    if "edit_contact" not in user.can:
        raise PermissionError("名簿の係では、ありません")
    target.email = email


def send_reset(zoo, user, target):
    """パスワードを決め直すリンクを、本人のメールに送る"""
    if "send_reset" not in user.can:
        raise PermissionError("リンクを送る係では、ありません")
    mail(zoo, target.email, new_link(zoo, target))`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab167_tanuki_shoulders/solution.py',
  start: 5,
  code: `def edit_contact(zoo, user, target, email):
    """名簿の、メールを直す"""
    if "edit_contact" not in user.can:
        raise PermissionError("名簿の係では、ありません")
    # ✅ 自分にできないことが、相手にできるなら、断る
    if not target.can <= user.can:
        raise PermissionError("この人の分は、園長が直します")
    mail(zoo, target.email, "登録のメールが、変わりました")  # 前のメールに知らせる
    target.email = email`,
};
