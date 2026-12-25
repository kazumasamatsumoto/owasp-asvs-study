import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab84_fake_photo/exercise.py',
  start: 4,
  code: `LABEL = {"image/jpeg": "写真", "application/pdf": "書類"}


def show(f: File) -> str:
    """トークの画面に出す、ファイルの種類。"""
    # ❌ 送った人が書いた種類（mime）を、そのまま信じて表示する
    return LABEL.get(f.mime, UNKNOWN)


def tap(pc: Pc, f: File) -> str:
    """ファイルを押したときに開く。"""
    # ❌ 開くときは、表示とは別のもの（名前の最後）で決まる
    return pc.open(f.name)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab84_fake_photo/solution.py',
  start: 6,
  code: `# 開いてよい種類だけ。名前の最後 → 表示と、中身の先頭にあるはずの印
KINDS = {".jpg": ("写真", b"\\xff\\xd8\\xff"), ".pdf": ("書類", b"%PDF-")}


def show(f: File) -> str:
    """トークの画面に出す、ファイルの種類。"""
    # ✅ 開き方を決める「名前の最後」で種類を決め、中身の先頭も確かめる
    label, head = KINDS.get(Path(f.name).suffix.lower(), (UNKNOWN, b""))
    return label if f.data.startswith(head) else UNKNOWN


def tap(pc: Pc, f: File) -> str:
    """ファイルを押したときに開く。"""
    # ✅ 画面に「不明」と出すものは、開かない
    if show(f) == UNKNOWN:
        return "開きません"
    return pc.open(f.name)`,
};
