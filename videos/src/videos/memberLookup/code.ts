import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab75_member_lookup/exercise.py',
  start: 6,
  code: `def forgot_password(site: Site, email: str) -> tuple[int, str]:
    """「パスワードを忘れた」の画面。（ステータス, 画面の文）を返す。"""
    if not site.is_member(email):
        # ❌ 登録が無いことを、だれにでも教える
        return 404, "このアドレスは登録されていません"
    site.queue_mail(email, _site.LINK)
    return 200, "再設定のメールを送りました"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab75_member_lookup/solution.py',
  start: 6,
  code: `def forgot_password(site: Site, email: str) -> tuple[int, str]:
    """「パスワードを忘れた」の画面。（ステータス, 画面の文）を返す。"""
    if site.is_member(email):
        site.queue_mail(email, _site.LINK)
    # ✅ 登録があっても無くても、同じ返事
    return 200, "登録があれば、再設定のメールを送ります"`,
};
