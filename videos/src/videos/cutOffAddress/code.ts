import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab124_cut_off_address/exercise.py',
  start: 5,
  code: `def save_crop(path, keep):
    """写真の上から keep 行だけを残して、同じファイルに保存する"""
    with open(path, "r+b") as f:
        photo = crop(f.read(), keep)
        f.seek(0)  # ファイルの先頭に戻って
        f.write(photo)  # ❌ 短い写真を、上から書くだけ`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab124_cut_off_address/solution.py',
  start: 5,
  code: `def save_crop(path, keep):
    """写真の上から keep 行だけを残して、同じファイルに保存する"""
    with open(path, "r+b") as f:
        photo = crop(f.read(), keep)
        f.seek(0)  # ファイルの先頭に戻って
        f.write(photo)
        f.truncate()  # ✅ 書き終わったところで、ファイルを切る`,
};
