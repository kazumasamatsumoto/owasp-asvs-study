"""Lab 106: 匿名アンケートの絞り込み — ここを修正してください。"""


def show_result(answers, depts, ages):
    group = [a for a in answers if a.dept in depts and a.age in ages]
    if not group:
        return None
    yes = sum(a.leaving for a in group)
    return {"people": len(group), "yes": round(yes * 100 / len(group))}  # ❌ 1 人でも出す
