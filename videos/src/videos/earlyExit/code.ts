import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab150_early_exit/exercise.py',
  start: 4,
  code: `CHECKS = [has_contract, birthday_matches, pin_matches]


def refuse_reason(form, log):
    """SIM の再発行を断る理由。問題が無ければ None"""
    for check in CHECKS:
        problem = check(form)
        if problem:
            log.append(problem)
        return problem  # ❌ 問題が 無くても、1 つ目で 終わる`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab150_early_exit/solution.py',
  start: 4,
  code: `CHECKS = [has_contract, birthday_matches, pin_matches]


def refuse_reason(form, log):
    """SIM の再発行を断る理由。問題が無ければ None"""
    for check in CHECKS:
        problem = check(form)
        if problem:
            log.append(problem)
            return problem  # ✅ 問題が あった 時だけ、終わる`,
};
