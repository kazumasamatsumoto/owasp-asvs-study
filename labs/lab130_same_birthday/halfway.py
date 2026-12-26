"""Lab 130: 同じ名前の、別の人 — 惜しい直し方。くらべる項目に、性別を足すだけ。"""


def find_person(registry, form):
    """番号が空の申込書から、台帳の本人を探す"""
    found = registry.search(
        kana=form.kana,
        birth=form.birth,
        sex=form.sex,
    )
    return found[0] if found else None
