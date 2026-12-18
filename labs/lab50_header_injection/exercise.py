"""Lab 50: HTTP ヘッダインジェクション — ここを修正してください。"""


def switch_language(params: dict) -> tuple[int, list[tuple[str, str]]]:
    """/lang?lang=ja で言語を切り替え、トップへ戻す返事を作る。"""
    lang = params.get("lang", "ja")
    # ❌ 届いた文字を、そのままヘッダに入れている（改行も入る）
    return 302, [
        ("Location", "/home"),
        ("Set-Cookie", f"lang={lang}; Path=/"),
    ]
