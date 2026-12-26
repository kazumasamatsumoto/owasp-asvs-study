"""出す前の点検。本番と同じ設定で動かし、番号を 1 つも送らずに、よくあるテスト用の番号を入れてみる。"""
CODES = ["000000", "111111", "123456", "999999", "123123"]


def opened(app, site, phone):
    """入れてしまった番号の一覧。空でなければ、出さない"""
    return [c for c in CODES if app.check_code(site, phone, c)]
