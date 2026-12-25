"""Lab 75: 会員かどうかが、返事で分かる — ここを修正してください。"""
import _site
from _site import Site


def forgot_password(site: Site, email: str) -> tuple[int, str]:
    """「パスワードを忘れた」の画面。（ステータス, 画面の文）を返す。"""
    if not site.is_member(email):
        # ❌ 登録が無いことを、だれにでも教える
        return 404, "このアドレスは登録されていません"
    site.queue_mail(email, _site.LINK)
    return 200, "再設定のメールを送りました"


def sign_up(site: Site, email: str) -> tuple[int, str]:
    """「新しく登録する」の画面。（ステータス, 画面の文）を返す。"""
    if site.is_member(email):
        # ❌ 登録があることを、だれにでも教える
        return 409, "このアドレスはすでに登録されています"
    site.queue_mail(email, _site.CONFIRM)
    return 200, "確認のメールを送りました"
