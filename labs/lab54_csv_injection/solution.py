"""Lab 54: CSV インジェクション — 模範解答。"""
import csv
import io

FORMULA_START = ("=", "+", "-", "@", "\t", "\r", "\0")  # 表計算ソフトが式の始まりと読む文字


def cell(value: str) -> str:
    """式の始まりの文字で始まる値は、先頭に ' をつけて「文字」として読ませる。"""
    # ✅ 先頭の 1 文字だけを見る（途中の = はそのまま）
    return "'" + value if value.startswith(FORMULA_START) else value


def export_csv(rows: list[dict]) -> str:
    """問い合わせの一覧を、管理者がダウンロードする CSV にする。"""
    out = io.StringIO()
    w = csv.writer(out, lineterminator="\n")
    w.writerow(["名前", "電話", "内容"])
    for r in rows:
        # ✅ すべてのセルを cell() に通してから書く
        w.writerow([cell(r["name"]), cell(r["phone"]), cell(r["message"])])
    return out.getvalue()
