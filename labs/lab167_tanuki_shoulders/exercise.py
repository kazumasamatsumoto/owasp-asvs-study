"""Lab 167: 肩車のタヌキ — ここを修正してください。"""
from _live import mail, new_link


def edit_contact(zoo, user, target, email):
    """名簿の、メールを直す"""
    # ❌ 「この仕事をしてよい係か」しか、見ていない
    if "edit_contact" not in user.can:
        raise PermissionError("名簿の係では、ありません")
    target.email = email


def send_reset(zoo, user, target):
    """パスワードを決め直すリンクを、本人のメールに送る"""
    if "send_reset" not in user.can:
        raise PermissionError("リンクを送る係では、ありません")
    mail(zoo, target.email, new_link(zoo, target))
