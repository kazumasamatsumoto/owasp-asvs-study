"""Lab 54: CSV インジェクション — ここを修正してください。"""
import csv
import io


def export_csv(rows: list[dict]) -> str:
    """問い合わせの一覧を、管理者がダウンロードする CSV にする。"""
    out = io.StringIO()
    w = csv.writer(out, lineterminator="\n")
    w.writerow(["名前", "電話", "内容"])
    for r in rows:
        # ❌ 入力をそのまま書く（, や " は囲んでくれるが、= で始まる値は表計算ソフトで式になる）
        w.writerow([r["name"], r["phone"], r["message"]])
    return out.getvalue()
