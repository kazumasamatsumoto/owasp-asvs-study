import type { Thumb } from './parts/Thumbnail';

/** 動画名 → サムネイル。画像の中には < > を書いてよい（使えないのはタイトルと説明だけ） */
export const THUMBS: Record<string, Thumb> = {
  xxe: { cwe: 'CWE-611', title: 'XXE', hook: 'ファイルが返ってくる', glyph: '<!ENTITY', tags: ['DOCTYPE', 'SYSTEM', 'file://'] },
  massAssignment: { cwe: 'CWE-915', title: 'マス\nアサインメント', hook: '名前を直して管理者に', glyph: 'role=admin', tags: ['role', 'points', '許可リスト'] },
  predictableRandom: { cwe: 'CWE-330', title: '予測できる\n乱数', hook: 'リセット用URLが当たる', glyph: 'seed(time)', tags: ['random', 'time()', 'secrets'] },
};
