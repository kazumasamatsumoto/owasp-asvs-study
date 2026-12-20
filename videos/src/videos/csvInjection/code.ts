import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab54_csv_injection/exercise.py',
  start: 6,
  code: `def export_csv(rows: list[dict]) -> str:
    """問い合わせの一覧を、管理者がダウンロードする CSV にする。"""
    out = io.StringIO()
    w = csv.writer(out, lineterminator="\\n")
    w.writerow(["名前", "電話", "内容"])
    for r in rows:
        # ❌ 入力をそのまま書く（, や " は囲んでくれるが、= で始まる値は表計算ソフトで式になる）
        w.writerow([r["name"], r["phone"], r["message"]])
    return out.getvalue()`,
};

export const FIX_CELL: Snippet = {
  repo: 'labs',
  file: 'lab54_csv_injection/solution.py',
  start: 5,
  code: `FORMULA_START = ("=", "+", "-", "@", "\\t", "\\r", "\\0")  # 表計算ソフトが式の始まりと読む文字


def cell(value: str) -> str:
    """式の始まりの文字で始まる値は、先頭に ' をつけて「文字」として読ませる。"""
    # ✅ 先頭の 1 文字だけを見る（途中の = はそのまま）
    return "'" + value if value.startswith(FORMULA_START) else value`,
};

export const FIX_USE: Snippet = {
  repo: 'labs',
  file: 'lab54_csv_injection/solution.py',
  start: 14,
  code: `def export_csv(rows: list[dict]) -> str:
    """問い合わせの一覧を、管理者がダウンロードする CSV にする。"""
    out = io.StringIO()
    w = csv.writer(out, lineterminator="\\n")
    w.writerow(["名前", "電話", "内容"])
    for r in rows:
        # ✅ すべてのセルを cell() に通してから書く
        w.writerow([cell(r["name"]), cell(r["phone"]), cell(r["message"])])
    return out.getvalue()`,
};
