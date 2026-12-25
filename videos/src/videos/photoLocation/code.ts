import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab71_photo_location/exercise.py',
  start: 5,
  code: `def post_photo(data: bytes, folder: Path) -> tuple[int, str]:
    """口コミの写真を受け取り、だれでも開ける場所に置く。"""
    if not data.startswith(b"\\xff\\xd8\\xff"):
        return 400, "JPEG の写真を送ってください"
    # ❌ 届いたファイルを、1 バイトも変えずに公開する
    (folder / "review.jpg").write_bytes(data)
    return 200, "口コミに載せました"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab71_photo_location/solution.py',
  start: 4,
  code: `# 絵を開くのに要る区画だけ（形式・大きさ・色と明るさの表）
KEEP = {0xE0, 0xC0, 0xC2, 0xC4, 0xDB, 0xDD}


def picture_only(data: bytes) -> bytes:
    """絵に要る区画だけを写した、新しい JPEG を作る。"""
    out, i = data[:2], 2
    while data[i + 1] != 0xDA:  # 絵の本体が始まるまで
        size = 2 + int.from_bytes(data[i + 2:i + 4], "big")
        if data[i + 1] in KEEP:  # ✅ 残すものを決め、ほかは写さない
            out += data[i:i + size]
        i += size
    return out + data[i:data.index(b"\\xff\\xd9", i) + 2]`,
};
