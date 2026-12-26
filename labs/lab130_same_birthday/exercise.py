"""Lab 130: 同じ名前の、別の人 — ここを修正してください。"""


def find_person(registry, form):
    """番号が空の申込書から、台帳の本人を探す"""
    found = registry.search(
        kana=form.kana,
        birth=form.birth,
    )  # ❌ 名前と誕生日しか くらべない
    return found[0] if found else None  # ❌ 何人いても 1 人目
