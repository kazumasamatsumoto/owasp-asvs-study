import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab109_sms_bill/exercise.py',
  start: 5,
  code: `def send_code(site, phone):
    code = f"{secrets.randbelow(10**6):06}"
    site.sms(phone, f"確認コード: {code}")  # ❌ だれにでも、何通でも送る
    return 200`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab109_sms_bill/halfway.py',
  start: 5,
  code: `def send_code(site, phone):
    if site.count(phone) >= 3:  # 同じ番号には、1 時間に 3 通まで
        return 429
    code = f"{secrets.randbelow(10**6):06}"
    site.sms(phone, f"確認コード: {code}")
    return 200`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab109_sms_bill/solution.py',
  start: 7,
  code: `def send_code(site, phone):
    if not phone.startswith(COUNTRIES):
        return 403
    if site.count(phone) >= 3:  # ✅ 同じ番号には、1 時間に 3 通まで
        return 429
    if site.count_all() >= 60:  # ✅ お店全体でも、1 時間に 60 通まで
        return 503
    code = f"{secrets.randbelow(10**6):06}"
    site.sms(phone, f"確認コード: {code}")
    return 200`,
};
