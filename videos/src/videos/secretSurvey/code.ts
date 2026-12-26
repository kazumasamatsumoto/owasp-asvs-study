import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab106_anonymous_survey/exercise.py',
  start: 4,
  code: `def show_result(answers, depts, ages):
    group = [a for a in answers if a.dept in depts and a.age in ages]
    if not group:
        return None
    yes = sum(a.leaving for a in group)
    return {"people": len(group), "yes": round(yes * 100 / len(group))}  # ❌ 1 人でも出す`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab106_anonymous_survey/halfway.py',
  start: 4,
  code: `def show_result(answers, depts, ages):
    group = [a for a in answers if a.dept in depts and a.age in ages]
    if len(group) < 5:  # 5 人より少なければ出さない
        return None
    yes = sum(a.leaving for a in group)
    return {"people": len(group), "yes": round(yes * 100 / len(group))}`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab106_anonymous_survey/solution.py',
  start: 4,
  code: `CUTS = [([d], AGES) for d in DEPTS] + [(DEPTS, [a]) for a in AGES]  # 部署ごと、年代ごと


def show_result(answers, depts, ages):
    if (depts, ages) not in CUTS:  # ✅ 先に決めた分け方だけ
        return None
    group = [a for a in answers if a.dept in depts and a.age in ages]
    if len(group) < 5:  # ✅ 5 人より少なければ出さない
        return None
    yes = sum(a.leaving for a in group)
    return {"people": len(group), "yes": round(yes * 100 / len(group))}`,
};
