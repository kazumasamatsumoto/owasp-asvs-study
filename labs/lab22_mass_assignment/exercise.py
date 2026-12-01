"""Lab 22: マスアサインメント — ここを修正してください。"""


def new_member(name: str, email: str) -> dict:
    """会員登録したばかりの会員。役割とポイントは、お店が決める。"""
    return {"name": name, "email": email, "role": "member", "points": 0}


def update_profile(member: dict, form: dict) -> dict:
    """プロフィールの編集画面から届いた項目で、会員の情報を書き換える。"""
    # ❌ 届いた項目を、名前を確かめずに全部そのまま保存している
    for key, value in form.items():
        member[key] = value
    return member
