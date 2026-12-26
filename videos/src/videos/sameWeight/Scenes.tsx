import { interpolate, useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { Terminal } from '../../parts/Terminal';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab127.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const F = REC.files;
const [PAGE_A, PAGE_B] = F.browser;
const INK = '#222';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 14 });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][] }> = ({ items }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 60 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={46} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** ブラウザで開いた申込書。文は記録したまま */
const Paper: React.FC<{ page: string[]; file: string; color: string; w?: number; s?: number }> = ({ page, file, color, w = 700, s = 1 }) => (
  <div style={{ width: w, background: '#fff', border: `8px solid ${color}`, borderRadius: 16, overflow: 'hidden', boxSizing: 'border-box' }}>
    <div style={{ background: '#d6dae1', color: '#444', fontFamily: mono, fontWeight: 800, fontSize: 26 * s, padding: `${8 * s}px 20px` }}>{file}</div>
    <div style={{ padding: `${20 * s}px 24px ${24 * s}px`, textAlign: 'center', fontFamily: sans, fontWeight: 900, color: INK, lineHeight: 1.45 }}>
      <div style={{ fontSize: 38 * s }}>{page[0]}</div>
      <div style={{ fontSize: 36 * s }}>{page[1]}</div>
      <div style={{ fontSize: 50 * s, color: color === GREEN ? '#15803d' : '#d11a3f' }}>{page[2]}</div>
    </div>
  </div>
);

/** 120 人分の申込書。from〜to の間に、通った数だけ色が付く */
const People: React.FC<{ n: number; from: number; to: number; color: string; cols?: number; size?: number }> = ({ n, from, to, color, cols = 30, size = 44 }) => {
  const f = useCurrentFrame();
  const k = Math.floor(interpolate(f, [from, to], [0, n], clamp));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap: 6 }}>
      {Array.from({ length: BAD.people }, (_, i) => <div key={i} style={{ width: size, height: size * 1.15, borderRadius: 6, background: i < k ? color : '#475569' }} />)}
    </div>
  );
};
const Count: React.FC<{ label: string; n: number; color: string; w?: number }> = ({ label, n, color, w = 800 }) => (
  <Card color={color} style={col(w, 200)}><Title size={38} color={C.dim}>{label}</Title><Title size={84} color={color}>{n} <span style={{ fontSize: 44 }}>／ {BAD.people} 人</span></Title></Card>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={50}>
        <Pop><div style={{ textAlign: 'center' }}><Title size={40} color={GREEN}>花子さんが 申し込んだ 物</Title><div style={{ height: 14 }} /><Paper page={PAGE_A} file="A.html" color={GREEN} /></div></Pop>
        <Pop d={at(0.36)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.38)}><div style={{ textAlign: 'center' }}><Title size={40} color={C.red}>あとで 出てきた 物</Title><div style={{ height: 14 }} /><Paper page={PAGE_B} file="B.html" color={C.red} /></div></Pop>
      </Row>
      <Pop d={at(0.7)}><Card color={C.gold} style={{ padding: '22px 60px' }}><Title size={52}>契約サイト「<span style={{ color: C.gold }}>本人が 認めた 申込書です</span>」</Title></Card></Pop>
      <Note>手元の テスト用アプリの 記録（教室も 人も 申込書も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Row><Title size={52}>サイトは、書きかえが 無いか 確かめている</Title><Title size={64}>🔍</Title></Row></Pop>
      <Pop d={at(0.44)}><Count label="すり替えた 申込書が 通った 人" n={BAD.swapped} color={C.red} /></Pop>
      <Pop d={at(0.44)}><People n={BAD.swapped} from={at(0.5)} to={at(0.82)} color={C.red} /></Pop>
      <Pop d={at(0.84)}><Sticker>CWE-328</Sticker></Pop>
    </Center>
  );
};

/** はかりに載った箱 */
const Scale: React.FC<{ items: string; label: string; kg: string; color: string }> = ({ items, label, kg, color }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <Title size={42}>{label}</Title>
    <div style={{ marginTop: 14, width: 400, height: 210, boxSizing: 'border-box', background: '#c99a5b', border: '8px solid #8a6231', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 68, letterSpacing: 4 }}>{items}</div>
    <div style={{ width: 480, height: 20, background: '#94a3b8', borderRadius: 8 }} />
    <div style={{ width: 300, background: '#0a0a0e', border: '6px solid #94a3b8', borderTop: 'none', borderRadius: '0 0 18px 18px', textAlign: 'center', padding: '8px 0', fontFamily: mono, fontWeight: 800, fontSize: 60, color }}>{kg} kg</div>
  </div>
);
const J1 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Card color={C.gold} style={{ padding: '18px 50px' }}><Title size={46}>📋 倉庫の 控え　<span style={{ color: C.gold }}>5.0 kg</span>（中身は 書かない）</Title></Card></Pop>
      <Row gap={110}>
        <Pop d={at(0.08)}><Scale items="🍊🍊🍊🍊" label="預けた 箱" kg="5.0" color={GREEN} /></Pop>
        <Pop d={at(0.6)}><Scale items="🍊🍊🍊" label="1 つ 抜いた 箱" kg="4.9" color={C.red} /></Pop>
      </Row>
      <Pop d={at(0.82)}><Title size={50} color={GREEN}>重さが 変わるので、すぐ 分かる</Title></Pop>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={48} color={C.gold}>箱を 作る人が、はじめから 2 つ 用意していたら</Title></Pop>
      <Row gap={110}>
        <Pop d={at(0.32)}><Scale items="🍊🍊🍊🍊" label="みかんの 箱" kg="5.0" color={GREEN} /></Pop>
        <Pop d={at(0.58)}><Title size={90} color={C.fire}>⇄</Title></Pop>
        <Pop d={at(0.42)}><Scale items="🪨🪨" label="石の 箱" kg="5.0" color={C.red} /></Pop>
      </Row>
      <Pop d={at(0.78)}><Title size={50} color={C.red}>倉庫「5.0 kg。同じ 箱です」</Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={40}><Card style={box(640)}><Title size={46}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(860)}><Title size={46}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={28}>
      {row('⚖️ 箱の 重さ', 'ハッシュ（データの「指紋」）', 0)}
      {row('📋 重さだけの 控え', '指紋だけを 覚える サイト', at(0.2))}
      {row('🍊🪨 同じ 重さの 箱', 'MD5 が 同じ、別の データ', at(0.42))}
      <Pop d={at(0.76)}><Title size={72} color={C.red}>CWE-328</Title></Pop>
      <Pop d={at(0.79)}><Title size={36} color={C.dim}>弱い ハッシュの 使用</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.2) }, { lines: [12], at: at(0.56) }]} fontSize={31} width={1720} />
      <Caps items={[[at(0.21), '7　申し込んだ ときの MD5（指紋）を 覚える', C.gold], [at(0.56), '12　あとから 出てきた 物の 指紋と、比べる', C.gold]]} />
    </Center>
  );
};
/** 指紋 1 本。other と違う文字だけ赤くする */
const Stamp: React.FC<{ label: string; v: string; other?: string; size?: number; color?: string }> = ({ label, v, other, size = 46, color = C.gold }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
    <div style={{ width: 400, textAlign: 'right' }}><Title size={36} color={C.dim}>{label}</Title></div>
    <div style={{ fontFamily: mono, fontWeight: 800, fontSize: size, fontVariantLigatures: 'none' }}>{[...v].map((c, i) => <span key={i} style={{ color: other && other[i] !== c ? C.red : color }}>{c}</span>)}</div>
  </div>
);
const Edit = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Row gap={36}><Title size={48}>✏️ 3,000 円を、300,000 円に 書きかえる</Title></Row></Pop>
      <Pop d={at(0.2)}><Card><Stamp label="申し込んだ 物" v={BAD.stampA} /><div style={{ height: 18 }} /><Stamp label="書きかえた 物" v={BAD.stampEdited} other={BAD.stampA} /></Card></Pop>
      <Pop d={at(0.34)}><Title size={44} color={GREEN}>指紋が まるで 違う → 気づける</Title></Pop>
      <Pop d={at(0.5)}><Count label="書きかえた 申込書が 通った 人" n={BAD.edited} color={GREEN} /></Pop>
    </Center>
  );
};
/** 先頭 128 バイト。2 つで違うバイトだけ赤くする */
const Head: React.FC<{ hex: string; markAt: number }> = ({ hex, markAt }) => {
  const f = useCurrentFrame();
  const bytes = hex.match(/../g) ?? [];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(32, 24px)', gap: '3px 2px' }}>
      {bytes.map((b, i) => {
        const hit = f >= markAt && F.diff.includes(i);
        return <div key={i} style={{ height: 27, borderRadius: 4, textAlign: 'center', fontFamily: mono, fontWeight: 800, fontSize: 18, lineHeight: '27px', color: hit ? '#fff' : C.dim, background: hit ? C.red : 'transparent' }}>{b}</div>;
      })}
    </div>
  );
};
const Pair = () => {
  const at = useAt();
  const one = (page: string[], file: string, hex: string, color: string) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <Head hex={hex} markAt={at(0.34)} />
      <Pop d={at(0.52)}><Paper page={page} file={file} color={color} w={600} s={0.72} /></Pop>
    </div>
  );
  return (
    <Center gap={14}>
      <Pop><Title size={40} color={C.gold}>先頭の 128 バイト：違うのは {F.diff.length} バイトだけ</Title></Pop>
      <Row gap={50}>{one(PAGE_A, 'A.html', F.headA, GREEN)}{one(PAGE_B, 'B.html', F.headB, C.red)}</Row>
      <Pop d={at(0.68)}><Terminal title="手元の Mac で" lines={['$ md5 A.html B.html', ...F.md5]} at={at(0.7)} perLine={6} fontSize={29} width={1240} /></Pop>
    </Center>
  );
};
const All = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <Row gap={36}><Pop><Title size={46} color={GREEN}>3,000 円で 申し込ませる</Title></Pop><Pop d={at(0.18)}><Title size={46} color={C.red}>→　あとで 300,000 円を 出す</Title></Pop></Row>
      <Pop d={at(0.3)}><Count label="すり替えた 申込書が 通った 人" n={BAD.swapped} color={C.red} /></Pop>
      <Pop d={at(0.3)}><People n={BAD.swapped} from={at(0.34)} to={at(0.6)} color={C.red} /></Pop>
      <Pop d={at(0.64)}><Title size={42} color={C.gold}>後ろに 同じ 文を 続ければ、指紋は そろった まま</Title></Pop>
      <Note>だから 1 組の かたまりで、名前の 違う 120 人分が 作れる</Note>
    </Center>
  );
};

const Flame = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={52} color={C.gold}>🔥 Flame（2012 年に 見つかった マルウェア）</Title>
      <Row gap={40}>
        <Pop d={at(0.24)}><Card style={col(640, 230)}><Title size={70}>📜</Title><Title size={38}>本物の 認証局が<br />署名した 証明書</Title></Card></Pop>
        <Pop d={at(0.36)}><Title size={44} color={C.red}>MD5 が<br />同じ</Title></Pop>
        <Pop d={at(0.36)}><Card color={C.red} style={col(640, 230)}><Title size={70}>📜</Title><Title size={38} color={C.red}>攻撃者が 作った<br />偽の 証明書</Title></Card></Pop>
      </Row>
      <Pop d={at(0.64)}><Title size={48}>マルウェアが、<span style={{ color: C.red }}>マイクロソフトの 署名つき</span>に 見えた</Title></Pop>
      <Note>マイクロソフトの 公式ブログ（2012 年 6 月 6 日）から</Note>
    </Center>
  );
};
const Radius = () => {
  const at = useAt();
  return (
    <>
      <div style={{ position: 'absolute', top: 80, left: 0, right: 0 }}><Title size={48} color={C.gold}>CVE-2024-3596　RADIUS（ラディウス）</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>「断ります」の 返事を、「通します」に 作り変えられる</Title></div>
      <CvssCard score="9.0" sev="Critical" at={at} chips={[['AV:N', 'ネットワークから'], ['AC:H', '条件は きびしい'], ['PR:N', 'ログインは いらない']]} />
      <div style={{ position: 'absolute', bottom: 295, left: 0, right: 0 }}><Note>通信の 途中に 割り込める 人が 対象。NVD の 値（2026 年 12 月 26 日 時点）</Note></div>
    </>
  );
};

const Xray: React.FC<{ items: string; label: string; color: string }> = ({ items, label, color }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
    <Title size={42}>{label}</Title>
    <div style={{ width: 460, height: 260, boxSizing: 'border-box', background: 'radial-gradient(circle, #16354a, #06121b)', border: `8px solid ${color}`, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80, letterSpacing: 6 }}><span style={{ filter: 'grayscale(1) brightness(1.5) contrast(1.1)', opacity: 0.85 }}>{items}</span></div>
  </div>
);
const J3 = () => {
  const at = useAt();
  return (
    <Center gap={38}>
      <Pop d={at(0.1)}><Title size={48} color={GREEN}>重さの 代わりに、レントゲン写真を 控える</Title></Pop>
      <Row gap={90}>
        <Pop d={at(0.2)}><Xray items="🍊🍊🍊🍊" label="控えた 写真" color={GREEN} /></Pop>
        <Pop d={at(0.46)}><Title size={100} color={C.red}>≠</Title></Pop>
        <Pop d={at(0.42)}><Xray items="🪨🪨" label="石の 箱（重さは 同じ）" color={C.red} /></Pop>
      </Row>
      <Pop d={at(0.6)}><Title size={50} color={GREEN}>重さが 同じでも、すぐ 分かる</Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.12) }]} fontSize={31} width={1720} />
      <Caps items={[[at(0.13), '7　md5 → sha256', GREEN], [at(0.5), '指紋が 同じ 別の データは、まだ 1 組も 見つかっていない', GREEN]]} />
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={38}>
      <Pop><Terminal title="手元の Mac で" lines={['$ shasum -a 256 A.html B.html', ...F.sha256]} at={6} perLine={6} fontSize={33} width={1700} /></Pop>
      <Pop d={at(0.2)}><Title size={46} color={GREEN}>指紋が 違う → すり替えに 気づく</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.36)}><Count label="30 万円の 申込書が 通った 人" n={OK.swapped} color={GREEN} /></Pop>
        <Pop d={at(0.62)}><Count label="3,000 円の 本物が 通った 人" n={OK.agreed} color={GREEN} /></Pop>
      </Row>
    </Center>
  );
};
const Check = () => {
  const at = useAt();
  const line = (icon: string, a: string, b: string, d: number) => <Pop d={d}><Card color={GREEN} style={{ ...box(1660), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36, padding: '24px 40px' }}><Title size={64}>{icon}</Title><Title size={42} color={C.dim}>{a}</Title><Title size={56} color={C.fire}>→</Title><Title size={42} color={GREEN}>{b}</Title></Card></Pop>;
  return (
    <Center gap={34}>
      {line('🔎', 'コードの md5・sha1', '本物かの 確認に 使っていたら、変える', at(0.02))}
      {line('🗂️', '前に 覚えた MD5 の 指紋', '元の 書類を 見てもらって、作り直す', at(0.32))}
      {line('💾', '申し込む 人', '自分の 控えを 保存しておく', at(0.7))}
      <Note>パスワードの 保存は 別の 話。SHA-256 ではなく、Argon2id などを 使う</Note>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><Title size={66}>MD5 は、<span style={{ color: C.red }}>指紋が 同じ、別の データを 作れる</span></Title></Pop>
      <Pop d={at(0.5)}><Title size={62} color={C.gold}>本物かどうかを 確かめるなら、<br />SHA-256</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-328', '弱い ハッシュの 使用'], ['OWASP A04:2025', '暗号の 不備'], ['ASVS V11.4.1', 'MD5 を、暗号の 用途に 使わない'], ['ASVS V11.4.3', '同じ 値の 別の データを 作れない ハッシュを 使う']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(620, 88), padding: '12px 30px' };
  return (
    <Center gap={34}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={46}>MD5 に、<span style={{ color: C.gold }}>ファイルの 大きさ</span>も 足して 比べる</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.2) }]} fontSize={32} width={1600} /></Pop>
      <Pop d={at(0.52)}><Title size={46}>これで 安心？</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.66)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　安心</Title></Card></Pop>
        <Pop d={at(0.76)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ 通る</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={68} color={C.red}>B　まだ 通る</Title>
      <Pop d={at(0.2)}><Card><Stamp label="3,000 円の 物" v={HALF.stampA} size={44} /><div style={{ height: 18 }} /><Stamp label="300,000 円の 物" v={HALF.stampB} other={HALF.stampA} size={44} /></Card></Pop>
      <Pop d={at(0.34)}><Title size={46}>大きさも、どちらも <span style={{ color: C.red }}>{F.size[1]} バイト</span></Title></Pop>
      <Pop d={at(0.62)}><Count label="すり替えた 申込書が 通った 人" n={HALF.swapped} color={C.red} /></Pop>
      <Note>halfway.py を 手元で 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="重さだけを控える倉庫" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab127_same_weight" />,
  code: Code,
  edit: Edit,
  pair: Pair,
  all: All,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  flame: Flame,
  radius: Radius,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  fixRec: FixRec,
  check: Check,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab127_same_weight" at={useAt()} />,
};
