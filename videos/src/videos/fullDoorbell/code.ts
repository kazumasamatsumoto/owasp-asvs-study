import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab139_full_doorbell/exercise.py',
  start: 5,
  code: `def open_book(folder):
    """記録の置き場。いっぱいになったら、いちばん古いファイルを消す"""
    one = RotatingFileHandler(folder / "app.log", maxBytes=50_000, backupCount=4, encoding="utf-8")
    return {"login": one, "change": one, "page": one}  # ❌ 全部、同じ置き場`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab139_full_doorbell/solution.py',
  start: 5,
  code: `def open_book(folder):
    """記録の置き場。大事な記録は、別の置き場に、日数で残す"""
    vital = TimedRotatingFileHandler(folder / "vital.log", when="midnight", backupCount=400, encoding="utf-8")
    pages = RotatingFileHandler(folder / "app.log", maxBytes=50_000, backupCount=4, encoding="utf-8")
    return {"login": vital, "change": vital, "page": pages}  # ✅ 分ける`,
};
