import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab56_script_integrity/exercise.py',
  start: 3,
  code: `CDN_URL = "https://cdn.example.net/datefmt/1.4.0/datefmt.min.js"


def checkout_page() -> str:
    """支払いのページ。カード番号の欄と、日付を整える部品を読み込む script。"""
    return (
        '<form id="card"><input name="number"></form>\\n'
        # ❌ 外の CDN のスクリプトを、中身を確かめずに読み込む
        f'<script src="{CDN_URL}"></script>\\n'
    )`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab56_script_integrity/solution.py',
  start: 3,
  code: `CDN_URL = "https://cdn.example.net/datefmt/1.4.0/datefmt.min.js"
# 使い始めるときに、手元で確かめた中身の指紋（SHA-384）
DATEFMT_SHA384 = "sha384-hNFSLvEy4GO7Jc5cML8UcAa3kz94YY56jrZMscGy0MYwFhPmc/bJhq+xYV+q28yQ"


def checkout_page() -> str:
    """支払いのページ。カード番号の欄と、日付を整える部品を読み込む script。"""
    return (
        '<form id="card"><input name="number"></form>\\n'
        # ✅ integrity に指紋を書く。中身が違えば、ブラウザは動かさない
        f'<script src="{CDN_URL}" integrity="{DATEFMT_SHA384}"'
        ' crossorigin="anonymous"></script>\\n'
    )`,
};
