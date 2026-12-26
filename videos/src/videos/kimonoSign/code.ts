import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab160_kimono_sign/exercise.py',
  start: 4,
  code: `def album_name(month, day):
    """式の日付から、アルバムの名前を作る"""
    return f"{month}{day}"  # ❌ どこまでが月か、分からない


def save(albums, month, day, photos):
    """式の写真を、アルバムにしまう"""
    albums[album_name(month, day)] = photos


def open_album(albums, month, day):
    """式の日付が書かれたカードで、アルバムを開く"""
    return albums[album_name(month, day)]`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab160_kimono_sign/solution.py',
  start: 4,
  code: `def album_name(month, day):
    """式の日付から、アルバムの名前を作る"""
    return f"{month}-{day}"  # ✅ 月と日の間を、区切る


def save(albums, month, day, photos):
    """式の写真を、アルバムにしまう"""
    albums[album_name(month, day)] = photos`,
};
