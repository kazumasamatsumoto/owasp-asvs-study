"""Lab 75: 会員かどうかが、返事で分かる — 模範解答。"""
import _site
from _site import Site


def forgot_password(site: Site, email: str) -> tuple[int, str]:
    """「パスワードを忘れた」の画面。（ステータス, 画面の文）を返す。"""
    if site.is_member(email):
        site.queue_mail(email, _site.LINK)
    # ✅ 登録があっても無くても、同じ返事
    return 200, "登録があれば、再設定のメールを送ります"


def sign_up(site: Site, email: str) -> tuple[int, str]:
    """「新しく登録する」の画面。（ステータス, 画面の文）を返す。"""
    # ✅ 違いは、本人にしか読めないメールの中だけに書く
    text = _site.ALREADY if site.is_member(email) else _site.CONFIRM
    site.queue_mail(email, text)
    return 200, "確認のメールを送りました"
