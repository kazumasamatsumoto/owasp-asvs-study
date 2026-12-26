"""Lab 106: 匿名アンケートの絞り込み — 模範解答。"""
from _site import AGES, DEPTS

CUTS = [([d], AGES) for d in DEPTS] + [(DEPTS, [a]) for a in AGES]  # 部署ごと、年代ごと


def show_result(answers, depts, ages):
    if (depts, ages) not in CUTS:  # ✅ 先に決めた分け方だけ
        return None
    group = [a for a in answers if a.dept in depts and a.age in ages]
    if len(group) < 5:  # ✅ 5 人より少なければ出さない
        return None
    yes = sum(a.leaving for a in group)
    return {"people": len(group), "yes": round(yes * 100 / len(group))}
