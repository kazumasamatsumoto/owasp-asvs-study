import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab104_keeps_going/exercise.py',
  start: 4,
  code: `def cancel_all(request, response):
    if not request.logged_in:
        response.redirect("/login")  # ❌ 断っただけで、終わっていない
    request.bookings.clear()
    response.write("予約を全部取り消しました")`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab104_keeps_going/halfway.py',
  start: 4,
  code: `def cancel_all(request, response):
    if not request.logged_in:
        response.forbid()  # 403（禁止）を返す
    request.bookings.clear()
    response.write("予約を全部取り消しました")`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab104_keeps_going/solution.py',
  start: 4,
  code: `def cancel_all(request, response):
    if not request.logged_in:
        response.redirect("/login")
        return  # ✅ 断ったら、ここで終わる
    request.bookings.clear()
    response.write("予約を全部取り消しました")`,
};
