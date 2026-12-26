import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab110_test_code/exercise.py',
  start: 4,
  code: `def check_code(site, phone, code):
    if code == "000000":  # ❌ テスト用。SMS を待たずに入れる
        return True
    return site.sent_code_ok(phone, code)`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab110_test_code/halfway.py',
  start: 4,
  code: `def check_code(site, phone, code):
    if code == "000000" and site.env != "production":  # 本番では、使えない（つもり）
        return True
    return site.sent_code_ok(phone, code)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab110_test_code/solution.py',
  start: 4,
  code: `def check_code(site, phone, code):
    return site.sent_code_ok(phone, code)  # ✅ 本当に送った番号だけ


def code_for_test(site, phone):
    """自動テストは、送ったことにした SMS を読む"""
    return [c for p, c in site.outbox if p == phone][-1]`,
};

export const CHECK: Snippet = {
  repo: 'labs',
  file: 'lab110_test_code/release_check.py',
  start: 2,
  code: `CODES = ["000000", "111111", "123456", "999999", "123123"]


def opened(app, site, phone):
    """入れてしまった番号の一覧。空でなければ、出さない"""
    return [c for c in CODES if app.check_code(site, phone, c)]`,
};
