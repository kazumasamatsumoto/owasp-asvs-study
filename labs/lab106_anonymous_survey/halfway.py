"""Lab 106: 匿名アンケートの絞り込み — 惜しい直し方（引き算で、1 人分が分かる）。"""


def show_result(answers, depts, ages):
    group = [a for a in answers if a.dept in depts and a.age in ages]
    if len(group) < 5:  # 5 人より少なければ出さない
        return None
    yes = sum(a.leaving for a in group)
    return {"people": len(group), "yes": round(yes * 100 / len(group))}
