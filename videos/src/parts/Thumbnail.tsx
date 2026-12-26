import { AbsoluteFill } from 'remotion';
import { C, mono, sans } from '../theme';

/** サムネイル 1 枚分のデータ。title は 1 行 7 文字ほどで \n で折る */
export type Thumb = { cwe: string; title: string; hook: string; glyph: string; tags: string[]; /** 年末年始より後に公開する回は false（季節の帯を出さない） */ season?: boolean };

const CYAN = '#38e1ff';
/** 季節の帯（右上）。空にすると出ない。2026-12-25、ユーザー「サムネイルも年末年始にセキュリティを学ぼう的な感じにして」。年末年始（〜2027-01-03 公開分）が済んだら '' に戻す */
export const SEASON = '年末年始にセキュリティを学ぼう';
const LEFT_W = 700;
const RIGHT_W = 440;

/** 1280×720。Rust の回（金と橙）と見分けやすいよう、赤のバッジと水色の記号にする */
export const Thumbnail: React.FC<{ thumb: Thumb }> = ({ thumb }) => {
  const season = thumb.season === false ? '' : SEASON;
  const lines = thumb.title.split('\n');
  const longest = Math.max(...lines.map((l) => [...l].length));
  const titleSize = Math.min(lines.length === 1 ? 190 : 140, Math.floor(LEFT_W / longest));
  const glyphLen = [...thumb.glyph].length;
  const glyphSize = Math.min(150, Math.floor(RIGHT_W / (glyphLen * 0.62)));
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${C.line}55 1px, transparent 1px), linear-gradient(90deg, ${C.line}55 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 80% 48%, ${CYAN}30, transparent 34%), radial-gradient(circle at 8% 6%, ${C.red}33, transparent 36%)` }} />
      {/* 左上: CWE 番号とシリーズ名 */}
      <div style={{ position: 'absolute', left: 48, top: 40, display: 'flex', alignItems: 'center', gap: 24 }}>
        <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 60, color: '#fff', background: C.red, padding: '4px 22px', borderRadius: 10, transform: 'rotate(-3deg)', boxShadow: `6px 6px 0 ${C.gold}`, fontVariantLigatures: 'none' }}>
          {thumb.cwe}
        </div>
        {/* 季節の帯を出すときは、重なるのでシリーズ名は出さない（帯に「セキュリティ」が入っている） */}
        {season ? null : <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 40, color: C.dim }}>Webセキュリティ</div>}
      </div>
      {/* 右上: 季節の帯 */}
      {season ? (
        <div lang="ja" style={{ position: 'absolute', right: 36, top: 44, fontFamily: sans, fontWeight: 900, fontSize: 42, color: '#fff', background: `linear-gradient(90deg, ${C.red}, #ff7a3d)`, border: `4px solid ${C.gold}`, borderRadius: 999, padding: '8px 26px', whiteSpace: 'nowrap', transform: 'rotate(2deg)', boxShadow: '6px 6px 0 #000' }}>
          {season}
        </div>
      ) : null}
      {/* 左: 弱点の名前と、ひとことの結果 */}
      <div lang="ja" style={{ position: 'absolute', left: 48, top: 170, width: LEFT_W }}>
        {lines.map((l) => (
          <div key={l} style={{ fontFamily: sans, fontWeight: 900, fontSize: titleSize, lineHeight: 1.08, color: C.text, textShadow: '8px 8px 0 #000', whiteSpace: 'nowrap' }}>{l}</div>
        ))}
        <div style={{ marginTop: 18, display: 'inline-block', fontFamily: sans, fontWeight: 900, fontSize: 52, color: C.bg, background: C.gold, padding: '2px 18px', borderRadius: 8, whiteSpace: 'nowrap' }}>{thumb.hook}</div>
      </div>
      {/* 右: 攻撃の決め手になる文字 */}
      <div style={{ position: 'absolute', right: 40, top: 200, width: RIGHT_W, height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontFamily: mono, fontWeight: 800, fontSize: glyphSize, color: CYAN, textShadow: `0 0 28px ${CYAN}aa, 6px 6px 0 #000`, transform: 'rotate(-6deg)', whiteSpace: 'nowrap', fontVariantLigatures: 'none' }}>
          {thumb.glyph}
        </div>
      </div>
      {/* 下: キーワード */}
      <div style={{ position: 'absolute', left: 48, right: 48, bottom: 40, display: 'flex', gap: 18 }}>
        {thumb.tags.map((t) => (
          <div key={t} style={{ fontFamily: mono, fontWeight: 800, fontSize: 40, color: C.text, background: C.panel, border: `3px solid ${CYAN}`, borderRadius: 12, padding: '4px 20px', whiteSpace: 'nowrap', fontVariantLigatures: 'none' }}>{t}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
