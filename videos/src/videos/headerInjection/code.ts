import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab50_header_injection/exercise.py',
  start: 4,
  code: `def switch_language(params: dict) -> tuple[int, list[tuple[str, str]]]:
    """/lang?lang=ja で言語を切り替え、トップへ戻す返事を作る。"""
    lang = params.get("lang", "ja")
    # ❌ 届いた文字を、そのままヘッダに入れている（改行も入る）
    return 302, [
        ("Location", "/home"),
        ("Set-Cookie", f"lang={lang}; Path=/"),
    ]`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab50_header_injection/solution.py',
  start: 5,
  code: `def switch_language(params: dict) -> tuple[int, list[tuple[str, str]]]:
    """/lang?lang=ja で言語を切り替え、トップへ戻す返事を作る。"""
    lang = params.get("lang", "ja")
    # ✅ 決めた値の中からだけ選ぶ。それ以外は ja にする
    if lang not in LANGS:
        lang = "ja"
    return 302, [
        ("Location", "/home"),
        ("Set-Cookie", f"lang={lang}; Path=/"),
    ]`,
};
