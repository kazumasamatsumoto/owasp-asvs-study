import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab141.json';

const BAD = REC.exercise;
const GUESS = REC.guesses.short;
const LONG = REC.guesses.long;
const BLUE = '#7c9cff';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const ramp = (f: number, a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], clamp);
const T: React.FC<{ x: number; y: number; size: number; fill?: string; children: React.ReactNode }> = ({ x, y, size, fill = C.text, children }) => <text x={x} y={y} textAnchor="middle" fontSize={size} fill={fill} fontFamily={sans} fontWeight={900}>{children}</text>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 48 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 68 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};


/** 600 人の社員。開いた人だけ赤くなる */
const People: React.FC<{ from: number; to: number; opened: number[] }> = ({ from, to, opened }) => {
  const f = useCurrentFrame();
  const k = Math.floor(interpolate(f, [from, to], [0, REC.staff], clamp));
  const set = new Set(opened);
  return (
    <svg width={1000} height={480} viewBox="0 0 1000 480">
      {Array.from({ length: REC.staff }, (_, i) => {
        const x = (i % 40) * 25 + 3;
        const y = Math.floor(i / 40) * 32 + 2;
        const open = i < k && set.has(i);
        return <rect key={i} x={x} y={y} width={19} height={26} rx={5} fill={open ? C.red : i < k ? '#3d4a66' : '#1d1d29'} stroke={i === 0 && open ? C.gold : 'none'} strokeWidth={4} />;
      })}
    </svg>
  );
};
const useCount = (from: number, to: number, opened: number[]) => {
  const k = Math.floor(interpolate(useCurrentFrame(), [from, to], [0, REC.staff], clamp));
  return { tried: k, open: opened.filter((i) => i < k).length };
};

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const c = useCount(at(0.12), at(0.62), BAD.opened);
  return (
    <Center gap={26}>
      <Caps size={56} items={[[0, `社員 ${REC.staff} 人に、同じ パスワードを 1 回ずつ`, C.text], [at(0.5), `${BAD.short} 人の 給与明細が 開いた`, C.red]]} />
      <Row gap={50}>
        <div>
          <People from={at(0.12)} to={at(0.62)} opened={BAD.opened} />
          <Title size={48}>試した {c.tried} 人　<span style={{ color: C.red }}>開いた {c.open} 人</span></Title>
        </div>
        <div style={{ width: 620, background: '#f3f5fa', borderRadius: 26, overflow: 'hidden', boxShadow: '0 24px 60px #0008', opacity: ramp(f, at(0.66)) }}>
          <div style={{ background: '#1d5fd1', padding: '18px 30px' }}><Title size={40}>💴 給与明細</Title></div>
          <div style={{ padding: '30px 34px' }}>
            <Title size={50} color="#222">👩 花子さん</Title>
            <div style={{ height: 24 }} />
            <Title size={36} color="#667">2026 年 冬の ボーナス</Title>
            <Title size={70} color="#d3123d">412,000 円</Title>
          </div>
        </div>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（会社も 社員も 金額も 架空のもの）</Note>
    </Center>
  );
};
const Hot: React.FC<{ on: boolean; c: string; children: React.ReactNode }> = ({ on, c, children }) => <span style={{ color: on ? c : C.text }}>{children}</span>;
const What = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const parts: [string, string, string, number][] = [['大文字', 'W', C.gold, 0.18], ['小文字', 'inter', BLUE, 0.23], ['数字', '2026', GREEN, 0.28], ['記号', '!', C.fire, 0.33]];
  return (
    <Center gap={46}>
      <Pop><Title size={52}>花子さんは、決まりを <span style={{ color: GREEN }}>守っていた</span></Title></Pop>
      <Row gap={28}>{parts.map(([t, , c, d]) => <Pop key={t} d={at(d)}><Card color={c} style={{ ...box(340), padding: '22px 10px' }}><Title size={46} color={c}>✅ {t}</Title></Card></Pop>)}</Row>
      <Pop d={at(0.4)}><Card style={{ ...box(1300), padding: '34px 20px' }}>{parts.map(([t, s, c, d]) => <Mono key={t} size={100}><Hot on={f > at(d)} c={c}>{s}</Hot></Mono>)}</Card></Pop>
      <Pop d={at(0.72)}><Title size={50} color={C.red}>この 決まりが、{BAD.short} 人を 同じ 場所に 集めていた</Title></Pop>
    </Center>
  );
};

/** 家の中のかくれる場所。[名前, 暗い, せまい, 音がしない] */
const SPOTS: [string, string, boolean, boolean, boolean][] = [
  ['🪟', 'カーテンの うら', false, true, true],
  ['🛁', 'おふろ場', true, false, false],
  ['🪑', 'つくえの 下', false, true, true],
  ['🚪', '押し入れ', true, true, true],
  ['📦', '広い 物置', true, false, true],
  ['🌳', '庭の 木の 上', false, false, false],
];
const J1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const rules: [string, number][] = [['🌑 暗い 所', 0.15], ['📏 せまい 所', 0.24], ['🤫 音が しない 所', 0.33]];
  return (
    <Center gap={36}>
      <Caps items={[[0, 'かくれんぼの ルールは、3 つ', C.text], [at(0.45), 'きびしいほど、見つかりにくそう？', C.gold], [at(0.72), '当てはまるのは、押し入れだけ', C.red]]} />
      <Row gap={28}>{rules.map(([t, d]) => <Pop key={t} d={at(d)}><Card color={C.gold} style={{ ...box(460), padding: '20px 10px' }}><Title size={44} color={C.gold}>{t}</Title></Card></Pop>)}</Row>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, width: 1560, justifyContent: 'center' }}>
        {SPOTS.map(([e, t, ...ok]) => {
          const out = ok.some((o, i) => !o && f > at(rules[i][1]) + 12);
          const win = ok.every(Boolean) && f > at(0.72);
          return <Card key={t} color={win ? C.red : C.line} style={{ ...box(490), padding: '18px 10px', opacity: out ? 0.25 : 1 }}><div style={{ fontSize: 84, lineHeight: 1.15 }}>{e}</div><Title size={38} color={win ? C.red : C.text}>{out ? '✕ ' : ''}{t}</Title></Card>;
        })}
      </div>
    </Center>
  );
};
/** 1 軒の家。押し入れの戸だけが開く */
const House: React.FC<{ x: number; y: number; open: boolean; kid: boolean }> = ({ x, y, open, kid }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 70 L120 0 L240 70 Z" fill="#8a4a3a" />
    <rect x={16} y={70} width={208} height={120} fill="#e9dfc8" />
    <rect x={34} y={96} width={52} height={50} rx={4} fill="#9fd0ea" stroke="#7a6a50" strokeWidth={4} />
    <rect x={112} y={86} width={92} height={104} fill={open ? '#2a2030' : '#c99a5b'} stroke={open && kid ? C.red : '#7a5a30'} strokeWidth={open && kid ? 8 : 4} />
    {open ? (kid ? <text x={158} y={160} fontSize={58} textAnchor="middle">🙈</text> : null) : <><line x1={158} y1={86} x2={158} y2={190} stroke="#7a5a30" strokeWidth={4} /><circle cx={148} cy={138} r={5} fill="#5a4020" /><circle cx={168} cy={138} r={5} fill="#5a4020" /></>}
  </g>
);
const KIDS = [true, true, false, true, true, true, false, true, true, true];
const J2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const k = interpolate(f, [at(0.32), at(0.9)], [0, KIDS.length], clamp);
  const now = Math.min(KIDS.length - 1, Math.floor(k));
  const pos = (i: number) => ({ x: (i % 5) * 320 + 20, y: Math.floor(i / 5) * 270 + 60 });
  const p = pos(now);
  return (
    <Center gap={20}>
      <Caps items={[[0, '鬼は、家の中を 探し回らない', C.text], [at(0.3), 'どの家でも、押し入れを 1 回 開けるだけ', C.gold], [at(0.68), 'いなければ、すぐ 次の家へ', C.gold]]} />
      <svg width={1600} height={560} viewBox="0 0 1600 560">
        {KIDS.map((kid, i) => <House key={i} {...pos(i)} open={k > i + 0.3} kid={kid} />)}
        <text x={p.x + 262} y={p.y + 185} fontSize={90} textAnchor="middle">👹</text>
      </svg>
      <Title size={52} color={C.red}>見つかった 子　{KIDS.filter((kid, i) => kid && k > i + 0.3).length} 人</Title>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: React.ReactNode, d: number, c: string) => (
    <Pop d={d}><Card color={c} style={{ width: 1560, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '26px 40px' }}><div style={{ flex: 1 }}><Title size={46}>{a}</Title></div><Title size={56} color={C.fire}>＝</Title><div style={{ flex: 1, textAlign: 'center' }}><Title size={46} color={c}>{b}</Title></div></Card></Pop>
  );
  return (
    <Center gap={30}>
      {row('📋 かくれんぼの ルール', 'パスワードの 決まり', at(0.03), BLUE)}
      {row('🚪 押し入れ', <Mono size={52} color={C.gold}>{GUESS}</Mono>, at(0.2), C.gold)}
      {row('👹 1 回 開けるだけ', '全員に、1 回ずつ 試す', at(0.42), C.red)}
      <Pop d={at(0.68)}><Title size={54} color={C.red}>弱い パスワードの 決まり　CWE-521</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.16) }, { lines: [8], at: at(0.45) }]} fontSize={36} width={1780} />
      <Caps items={[[at(0.16), '7　大文字・小文字・数字・記号', C.gold], [at(0.45), '8　8 文字以上で、全部 入っているか', C.gold], [at(0.8), '見ているのは、「形」だけ', C.red]]} />
    </Center>
  );
};
const Steps = () => {
  const at = useAt();
  const why = ['大文字が 無い', '数字が 無い', '記号が 無い', '通った！'];
  const when = [0.15, 0.32, 0.5, 0.74];
  return (
    <Center gap={26}>
      <Title size={50} color={C.gold}>花子さんが 入れた 順</Title>
      {REC.hanako.slice(0, 4).map((h, i) => (
        <Pop key={h.password} d={at(when[i])}><Card color={h.ok ? GREEN : C.line} style={{ width: 1500, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '16px 44px' }}><div style={{ width: 760 }}><Mono size={64} color={h.ok ? C.gold : C.text}>{h.password}</Mono></div><Title size={48} color={h.ok ? GREEN : C.red}>{h.ok ? '✅' : '✕'} {why[i]}</Title></Card></Pop>
      ))}
      <Note>断られるたびに、少しだけ 足す。だから、みんな 同じ形に なる</Note>
    </Center>
  );
};
const LogScene = () => {
  const at = useAt();
  const c = useCount(at(0.08), at(0.42), BAD.opened);
  return (
    <Center gap={24}>
      <Title size={50}><Mono size={56} color={C.gold}>{GUESS}</Mono>　を、{REC.staff} 人に 1 回ずつ</Title>
      <Row gap={50}>
        <People from={at(0.08)} to={at(0.42)} opened={BAD.opened} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <Card color={C.red} style={{ ...box(600), padding: '24px 20px' }}><Title size={38} color={C.dim}>開いた</Title><Title size={104} color={C.red}>{c.open} 人</Title></Card>
          <Pop d={at(0.62)}><Card style={{ ...box(600), padding: '24px 20px' }}><Title size={38} color={C.dim}>ロックされた（5 回で ロック）</Title><Title size={80}>{BAD.locked} 人</Title></Card></Pop>
        </div>
      </Row>
      <Note>600 人の うち 4 割が、だれでも 思いつく 言葉を 使う、と 決めた 時の 記録</Note>
    </Center>
  );
};
const Ms = () => {
  const at = useAt();
  const step = (i: string, t: React.ReactNode, d: number, c: string) => <Pop d={at(d)}><Card color={c} style={{ width: 1560, boxSizing: 'border-box', padding: '30px 40px' }}><Title size={46}>{i}　{t}</Title></Card></Pop>;
  return (
    <Center gap={32}>
      <Pop><Title size={52} color={C.gold}>2024 年 1 月　Microsoft の 発表</Title></Pop>
      {step('🔑', <>少ない パスワードを、多くの 人に 試す（<span style={{ color: C.gold }}>password spray</span>）</>, 0.2, C.gold)}
      {step('🧪', '古い テスト用の アカウントに、入られた', 0.46, C.fire)}
      {step('📧', <>役員を 含む 社員の メールが、<span style={{ color: C.red }}>読まれた</span></>, 0.7, C.red)}
      <Note>MSRC の ブログ（2024-01-19）より。読まれたのは、会社の メールの ごく一部</Note>
    </Center>
  );
};
const Nist = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={52} color={C.gold}>NIST SP 800-63B-4（アメリカの 手引き）</Title></Pop>
      <Pop d={at(0.24)}><Card color={C.red} style={{ ...box(1600), padding: '32px 20px' }}><Mono size={36} color={C.dim}>SHALL NOT impose other composition rules</Mono><div style={{ height: 16 }} /><Title size={50}>文字の 種類を、決まりに <span style={{ color: C.red }}>してはいけない</span></Title></Card></Pop>
      <Pop d={at(0.6)}><Card style={{ ...box(1600), padding: '34px 10px' }}><Row gap={30}><Mono size={56}>password</Mono><Title size={50} color={C.fire}>→</Title><Mono size={56}>Password1</Mono><Title size={50} color={C.fire}>→</Title><Mono size={56} color={C.gold}>Password1!</Mono></Row></Card></Pop>
      <Note>3.1.1.2 節と、付録 A の 例より</Note>
    </Center>
  );
};

const TREES = Array.from({ length: 45 }, (_, i) => ({ x: (i % 12) * 126 + 70 + ((i * 37) % 53) - 26 + (Math.floor(i / 12) % 2) * 50, y: Math.floor(i / 12) * 130 + 100 + ((i * 29) % 47) - 20 }));
const HIDE = [1, 5, 10, 14, 20, 24, 29, 32, 38, 42];
const J3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={26}>
      <Caps items={[[0, '新しい ルールは、2 つ', C.text], [at(0.32), '①　押し入れは、禁止', C.gold], [at(0.52), '②　広い 森で かくれる', GREEN], [at(0.78), 'みんな、ばらばらに なる', GREEN]]} />
      <svg width={1600} height={560} viewBox="0 0 1600 560">
        <rect width={1600} height={560} rx={30} fill="#12241a" />
        <g opacity={ramp(f, at(0.5))}>
          {TREES.map((t, i) => <text key={i} x={t.x} y={t.y} fontSize={74} textAnchor="middle">{i % 3 ? '🌲' : '🌳'}</text>)}
          {HIDE.map((h, i) => <g key={h} opacity={ramp(f, at(0.62) + i * 4)}><circle cx={TREES[h].x + 26} cy={TREES[h].y + 6} r={34} fill="#0d0d12" stroke={GREEN} strokeWidth={4} /><text x={TREES[h].x + 26} y={TREES[h].y + 22} fontSize={44} textAnchor="middle">🙈</text></g>)}
        </g>
        <g opacity={ramp(f, at(0.3)) * (1 - ramp(f, at(0.5)))} transform="translate(560 90) scale(2)"><House x={0} y={0} open={false} kid={false} /><path d="M112 86 L204 190 M204 86 L112 190" stroke={C.red} strokeWidth={14} /></g>
        <text x={1490} y={545} fontSize={130} textAnchor="middle" opacity={ramp(f, at(0.8))}>👹</text>
        <text x={1400} y={500} fontSize={70} textAnchor="middle" opacity={ramp(f, at(0.84))}>❓</text>
      </svg>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [4, 5], at: at(0.12) }, { lines: [10], at: at(0.32) }, { lines: [11], at: at(0.62) }]} fontSize={32} width={1780} />
      <Caps items={[[at(0.12), '4　禁止の 言葉。季節・会社の 名前など', GREEN], [at(0.32), '10　Winter2026!　→　winter', GREEN], [at(0.62), '11　15 文字以上で、禁止の 言葉でない', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  const words = ['mikan', 'kotatsu', 'denwa', 'kumo'];
  if (words.join('') !== REC.checks[3].password) throw new Error('記録と違う');
  return (
    <Center gap={34}>
      <Title size={50} color={GREEN}>同じ 600 人に、もう 1 度</Title>
      <Row gap={40}>
        <Card color={C.red} style={{ ...box(700), padding: '24px 20px' }}><Title size={40} color={C.dim}>直す 前</Title><Title size={110} color={C.red}>{BAD.short} 人</Title></Card>
        <Pop d={at(0.2)}><Card color={GREEN} style={{ ...box(700), padding: '24px 20px' }}><Title size={40} color={C.dim}>直した 後</Title><Title size={110} color={GREEN}>{REC.solution.short} 人</Title></Card></Pop>
      </Row>
      <Pop d={at(0.42)}><Card color={GREEN} style={{ ...box(1440), padding: '30px 20px' }}><Title size={38} color={C.dim}>👩 花子さんの 新しい パスワード（見本）</Title><div style={{ height: 12 }} />{words.map((x, i) => <Mono key={x} size={66} color={i % 2 ? GREEN : C.gold}>{x}</Mono>)}</Card></Pop>
      <Pop d={at(0.68)}><Title size={46}>大文字も 記号も いらない。<span style={{ color: GREEN }}>覚えやすい</span></Title></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(760), padding: '30px 20px' };
  return (
    <Center gap={40}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>何人の 明細が 開く？</Title></Row>
      <Pop d={at(0.12)}><Card color={C.gold} style={box(1560)}><Title size={42} color={C.dim}>禁止の 言葉は 作らず、決まりは これだけ</Title><div style={{ height: 18 }} /><Title size={64} color={C.gold}>「15 文字以上」</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.5)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　長いから、0 人</Title></Card></Pop>
        <Pop d={at(0.74)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　やっぱり、{BAD.short} 人</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={60} color={C.red}>B　やっぱり、{REC.length_only.long} 人</Title>
      <Pop d={at(0.14)}><Card color={C.red} style={{ ...box(1300), padding: '34px 20px' }}><Mono size={84}>{GUESS}<span style={{ color: C.red }}>{LONG.slice(GUESS.length)}</span></Mono><div style={{ height: 14 }} /><Title size={42} color={C.dim}>「!」を 増やして、ちょうど {LONG.length} 文字</Title></Card></Pop>
      <Pop d={at(0.44)}><Title size={48}>🚪 押し入れが、少し 広くなっただけ</Title></Pop>
      <Pop d={at(0.7)}><Card color={GREEN} style={{ ...box(1300), padding: '26px 20px' }}><Title size={52}><span style={{ color: GREEN }}>長さ</span> ＋ <span style={{ color: GREEN }}>禁止の 言葉</span>。セットで 使う</Title></Card></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  const row = (i: string, t: React.ReactNode, d: number) => <Pop d={d}><Card color={GREEN} style={{ width: 1560, boxSizing: 'border-box', padding: '34px 40px' }}><Title size={50}>{i}　{t}</Title></Card></Pop>;
  return (
    <Center gap={36}>
      <Pop><Title size={48} color={C.gold}>本物の アプリでは</Title></Pop>
      {row('📚', <>もれた パスワードの <span style={{ color: GREEN }}>一覧とも くらべる</span></>, at(0.1))}
      {row('📅', <>「3 か月ごとに 変える」は、<span style={{ color: GREEN }}>やめる</span></>, at(0.42))}
      {row('📱', <>スマホでの 確認も、<span style={{ color: GREEN }}>付ける</span></>, at(0.72))}
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={C.gold} style={{ ...box(1560), padding: '34px 20px' }}><Title size={54}>きびしい 決まりは、みんなを <span style={{ color: C.gold }}>同じ 形</span>に する</Title></Card></Pop>
      <Pop d={at(0.48)}><Card color={GREEN} style={{ ...box(1560), padding: '34px 20px' }}><Title size={54}>見るのは、<span style={{ color: GREEN }}>長さ</span>と、<span style={{ color: GREEN }}>ありがちな 言葉か</span></Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-521', '弱い パスワードの 決まり'], ['OWASP A07:2025', '認証の 失敗'], ['ASVS V6.2.4', 'よくある パスワードを 断る']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="同じ押し入れ" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab141_same_closet" />,
  code: Code,
  steps: Steps,
  log: LogScene,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  ms: Ms,
  nist: Nist,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab141_same_closet" at={useAt()} />,
};
