"""Lab 130: 同じ名前の、別の人 — 模範解答。"""


def find_person(registry, form):
    """番号が空の申込書から、台帳の本人を探す"""
    found = registry.search(
        kana=form.kana,
        birth=form.birth,
        sex=form.sex,
        address=form.address,
    )  # ✅ 4 つとも くらべる
    if len(found) != 1:
        return None  # ✅ つながずに、本人に番号を聞く
    return found[0]
