import type { Snippet } from '../../parts/snippet';

export const CORS: Snippet = {
  repo: 'labs',
  file: 'lab63_cors_reflect/exercise.py',
  start: 6,
  code: `def cors(origin: str | None) -> dict:
    """「この返事を、どのサイトのページに読ませてよいか」のヘッダを作る。"""
    # ❌ 名乗ってきたサイトの名前を、そのまま書いている
    return {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Credentials": "true",  # Cookie 付きの返事も読ませる
    }`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab63_cors_reflect/solution.py',
  start: 4,
  code: `ALLOWED = {"https://shop.example"}  # 読ませてよいサイト（お店の画面）


def cors(origin: str | None) -> dict:
    """「この返事を、どのサイトのページに読ませてよいか」のヘッダを作る。"""
    # ✅ 一覧に、まったく同じ名前があるときだけ書く
    if origin not in ALLOWED:
        return {}
    return {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Credentials": "true",  # Cookie 付きの返事も読ませる
    }`,
};
