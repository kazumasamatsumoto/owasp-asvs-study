"""Lab 150: 1 つ目のすぐ後ろの出口 — ここを修正してください。"""
from _shop import birthday_matches, has_contract, pin_matches

CHECKS = [has_contract, birthday_matches, pin_matches]


def refuse_reason(form, log):
    """SIM の再発行を断る理由。問題が無ければ None"""
    for check in CHECKS:
        problem = check(form)
        if problem:
            log.append(problem)
        return problem  # ❌ 問題が 無くても、1 つ目で 終わる
