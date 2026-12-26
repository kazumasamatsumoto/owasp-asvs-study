import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab130_same_birthday/exercise.py',
  start: 4,
  code: `def find_person(registry, form):
    """番号が空の申込書から、台帳の本人を探す"""
    found = registry.search(
        kana=form.kana,
        birth=form.birth,
    )  # ❌ 名前と誕生日しか くらべない
    return found[0] if found else None  # ❌ 何人いても 1 人目`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab130_same_birthday/halfway.py',
  start: 4,
  code: `def find_person(registry, form):
    """番号が空の申込書から、台帳の本人を探す"""
    found = registry.search(
        kana=form.kana,
        birth=form.birth,
        sex=form.sex,
    )
    return found[0] if found else None`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab130_same_birthday/solution.py',
  start: 4,
  code: `def find_person(registry, form):
    """番号が空の申込書から、台帳の本人を探す"""
    found = registry.search(
        kana=form.kana,
        birth=form.birth,
        sex=form.sex,
        address=form.address,
    )  # ✅ 4 つとも くらべる
    if len(found) != 1:
        return None  # ✅ つながずに、本人に番号を聞く
    return found[0]`,
};
