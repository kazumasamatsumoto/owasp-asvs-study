"""Lab 50: HTTP ヘッダインジェクション — 模範解答。"""
LANGS = {"ja", "en"}


def switch_language(params: dict) -> tuple[int, list[tuple[str, str]]]:
    """/lang?lang=ja で言語を切り替え、トップへ戻す返事を作る。"""
    lang = params.get("lang", "ja")
    # ✅ 決めた値の中からだけ選ぶ。それ以外は ja にする
    if lang not in LANGS:
        lang = "ja"
    return 302, [
        ("Location", "/home"),
        ("Set-Cookie", f"lang={lang}; Path=/"),
    ]
