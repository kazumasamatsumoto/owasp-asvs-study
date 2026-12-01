"""Lab 22: マスアサインメント — 模範解答。"""

# ✅ この画面で書き換えてよい項目だけを、名前で決めておく
EDITABLE = {"name", "email"}


def new_member(name: str, email: str) -> dict:
    """会員登録したばかりの会員。役割とポイントは、お店が決める。"""
    return {"name": name, "email": email, "role": "member", "points": 0}


def update_profile(member: dict, form: dict) -> dict:
    """プロフィールの編集画面から届いた項目で、会員の情報を書き換える。"""
    extra = set(form) - EDITABLE
    if extra:
        # ✅ 決めていない項目が混ざっていたら、何も保存せずに断る
        raise ValueError(f"変えられない項目: {', '.join(sorted(extra))}")
    for key in EDITABLE & set(form):
        if not isinstance(form[key], str):
            raise ValueError(f"{key} は文字で送る")
        member[key] = form[key]
    return member
