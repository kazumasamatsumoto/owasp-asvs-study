import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab160.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const PAPER = '#fff8e6';
const INK = '#2b2b33';
const DEEP = '#c4002f';
const num = (n: number) => n.toLocaleString('en-US');
const who = (photo: string) => photo.replace(/の写真\d+$/, '');
const BEFORE = who(BAD.before[0]);
const AFTER = who(BAD.after[0]);

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const Big: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 150 }) => <div style={{ fontSize: size, lineHeight: 1.1, textAlign: 'center', whiteSpace: 'nowrap' }}>{children}</div>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 48 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: size * 1.45 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** 日めくりの 1 枚 */
const Day: React.FC<{ m: number; d: number; name?: string; c?: string; w?: number }> = ({ m, d, name, c = DEEP, w = 300 }) => (
  <div style={{ width: w, background: PAPER, borderRadius: 18, overflow: 'hidden', boxShadow: '0 16px 40px #0008' }}>
    <div style={{ background: c, padding: `${w * 0.03}px 0` }}><Title size={w * 0.15} color="#fff">{m} 月</Title></div>
    <div style={{ padding: `${w * 0.02}px 0 ${w * 0.05}px` }}><Title size={w * 0.42} color={INK}>{d}</Title>{name ? <Title size={w * 0.09} color="#6b6250">{name}</Title> : null}</div>
  </div>
);

/** 写真のアルバム。背に名前、開いた面に写真 */
const Album: React.FC<{ tag: string; owner: string; mine?: boolean; count?: number; w?: number; empty?: boolean }> = ({ tag, owner, mine, count, w = 560, empty }) => {
  const face = mine ? '👩‍❤️‍👨' : '🕵️💍';
  return (
    <div style={{ width: w, boxSizing: 'border-box', background: mine ? '#22513a' : '#5c2230', borderRadius: 22, padding: w * 0.04, boxShadow: '0 20px 50px #000a', ...col, gap: w * 0.03 }}>
      <div style={{ background: PAPER, borderRadius: 10, padding: `4px ${w * 0.06}px` }}><Mono size={w * 0.1} color={INK}>{tag}</Mono></div>
      <div style={{ width: '100%', boxSizing: 'border-box', background: PAPER, borderRadius: 12, padding: w * 0.03, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: w * 0.02 }}>
        {[face, '⛪', '🎂', '💐', '🥂', face].map((x, i) => <div key={i} style={{ height: w * 0.18, background: empty ? '#e4dcc4' : mine ? '#cfe8d8' : '#f3cdd4', borderRadius: 8, ...col }}>{empty ? null : <Big size={w * 0.09}>{x}</Big>}</div>)}
      </div>
      <Title size={w * 0.058}>{owner}</Title>
      {count === undefined ? null : <Title size={w * 0.058} color={C.gold}>{num(count)} 枚</Title>}
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [at(0.5), at(0.85)], [BAD.photos, BAD.hanakoLeft], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  return (
    <Center gap={26}>
      <Row gap={70}>
        <div style={{ ...col, gap: 18 }}><Big size={190}>😨</Big><Title size={42}>花子さん</Title><Card style={{ padding: '14px 26px' }}><Title size={34} color={C.gold}>カード：1 月 11 日</Title></Card></div>
        <Album tag={BAD.name.hanako} owner={AFTER} w={620} />
        <Card color={C.red} style={{ ...box(560, 420), ...col, gap: 22 }}>
          <Title size={42} color={C.dim}>花子さんの 写真</Title>
          <Title size={160} color={C.red}>{num(n)} 枚</Title>
          <Pop d={at(0.85)}><Title size={42}>全部 消えた</Title></Pop>
        </Card>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（式場も 夫婦も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={90}>
        <div style={{ ...col, gap: 24 }}><Day m={1} d={11} c="#13803f" w={380} /><Title size={42} color={GREEN}>花子さんの 式</Title></div>
        <Arrow d={at(0.3)} />
        <Pop d={at(0.35)}><div style={{ ...col, gap: 24 }}><Day m={11} d={1} w={380} /><Title size={42} color={C.red}>写真が 消えた 日</Title></div></Pop>
      </Row>
      <Pop d={at(0.66)}><Title size={48}>この日に あったのは、カゲロウさんの 結婚式だけ</Title></Pop>
    </Center>
  );
};

/** 旅館の張り紙。cut を渡すと、その所に切れ目を見せる */
const Sign: React.FC<{ parts: string[]; mark?: string; c?: string; size?: number; d?: number }> = ({ parts, mark, c = DEEP, size = 72, d = 0 }) => (
  <div style={{ background: PAPER, border: '14px solid #7a5230', borderRadius: 14, padding: '26px 46px', boxShadow: '0 20px 50px #000a', display: 'flex', alignItems: 'center', fontFamily: sans, fontWeight: 900, fontSize: size, color: INK, whiteSpace: 'nowrap' }}>
    {parts.map((p, i) => <span key={i} style={{ display: 'flex', alignItems: 'center' }}>{i && mark ? <Pop d={d}><span style={{ color: c, margin: '0 4px' }}>{mark}</span></Pop> : null}{p}</span>)}
  </div>
);
const Reader: React.FC<{ icon: string; name: string; read: [string, string]; left: string; leftName: string; c: string; d: number; d2: number }> = ({ icon, name, read, left, leftName, c, d, d2 }) => (
  <Pop d={d}><Card color={c} style={{ ...box(800, 400), padding: 20, ...col, gap: 18 }}>
    <Row gap={50}><div><Big size={120}>{icon}</Big><Title size={36}>{name}</Title></div><Pop d={d2}><Big size={120}>{left}</Big><Title size={36} color={c}>{leftName}</Title></Pop></Row>
    <Title size={50}>{read[0]}<span style={{ color: c }}>｜</span>{read[1]}</Title>
  </Card></Pop>
);
const WHOLE = 'ここではきものをぬいでください';
const Hana: React.FC<{ d: number; d2: number }> = (p) => <Reader icon="👩" name="花子さん" read={['ここで', 'はきものを']} left="👟" leftName="靴を ぬいだ" c={GREEN} {...p} />;
const Kage: React.FC<{ d: number; d2: number }> = (p) => <Reader icon="🕵️" name="カゲロウさん" read={['ここでは', 'きものを']} left="👘" leftName="着物を ぬいだ" c={C.red} {...p} />;
const S1 = () => { const at = useAt(); return <Center gap={56}><Pop><Sign parts={[WHOLE]} /></Pop><Row gap={50}><Hana d={at(0.4)} d2={at(0.8)} /><div style={{ width: 800 }} /></Row></Center>; };
const S2 = () => { const at = useAt(); return <Center gap={56}><Sign parts={[WHOLE]} /><Row gap={50}><Hana d={-30} d2={-30} /><Kage d={at(0.05)} d2={at(0.6)} /></Row></Center>; };
const S3 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Caps items={[[0, '文字は、1 つも 違わない', C.gold], [at(0.42), '切れ目が、書いていない', C.red]]} />
      <Sign parts={[WHOLE]} size={84} />
      <Row gap={50}>
        <Pop d={at(0.55)}><Card color={GREEN} style={{ ...box(780, 170), ...col }}><Title size={52}>ここで<span style={{ color: GREEN }}>｜</span>はきものを　👟</Title></Card></Pop>
        <Pop d={at(0.68)}><Card color={C.red} style={{ ...box(780, 170), ...col }}><Title size={52}>ここでは<span style={{ color: C.red }}>｜</span>きものを　👘</Title></Card></Pop>
      </Row>
    </Center>
  );
};

/** 月と日をつないで、名前にする様子 */
const Join: React.FC<{ m: number; d: number; name: string; sep?: string; c: string; at?: number; size?: number }> = ({ m, d, name, sep = '', c, at = 0, size = 64 }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
    <Mono size={size} color={C.gold}>{m}</Mono><Title size={size * 0.6} color={C.dim}>月</Title>
    <Mono size={size} color={C.fire}>{d}</Mono><Title size={size * 0.6} color={C.dim}>日</Title>
    <Pop d={at}><div style={{ display: 'flex', alignItems: 'center', gap: 20 }}><Title size={size * 0.8} color={C.dim}>→</Title><div style={{ background: PAPER, border: `6px solid ${c}`, borderRadius: 12, padding: '2px 26px' }}><Mono size={size} color={INK}>{sep ? name : `${m}${d}`}</Mono></div></div></Pop>
  </div>
);
const Code = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={36}>
        <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.17) }, { lines: [11], at: at(0.6) }]} fontSize={26} width={1080} maxLines={14} />
        <div style={{ width: 620, ...col, gap: 40 }}>
          <Pop d={at(0.25)}><Card color={C.gold} style={{ ...box(620, 220), padding: 10, ...col, gap: 16 }}><Title size={32} color={C.dim}>6 行目：名前を 作る</Title><Join m={1} d={11} name={BAD.name.hanako} c={C.gold} at={at(0.4)} size={56} /></Card></Pop>
          <Pop d={at(0.66)}><Card color={C.gold} style={{ ...box(620, 220), padding: 10, ...col, gap: 16 }}><Title size={32} color={C.dim}>11 行目：しまう</Title><Title size={44}>📷 → 📕 「{BAD.name.hanako}」</Title></Card></Pop>
        </div>
      </Row>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const over = f >= at(0.68);
  return (
    <Center gap={34}>
      <Caps items={[[0, '花子さんの 式を しまう', GREEN], [at(0.26), 'カゲロウさんの 式を しまう', C.gold], [at(0.62), '同じ 名前なので、上書きされる', C.red]]} />
      <Row gap={80}>
        <div style={{ ...col, gap: 40 }}>
          <Card color={GREEN} style={{ ...box(820, 200), ...col, gap: 10 }}><Title size={32} color={C.dim}>{BEFORE}</Title><Join m={1} d={11} name={BAD.name.hanako} c={GREEN} at={at(0.1)} /></Card>
          <Pop d={at(0.26)}><Card color={C.red} style={{ ...box(820, 200), ...col, gap: 10 }}><Title size={32} color={C.dim}>{AFTER}</Title><Join m={11} d={1} name={BAD.name.kagerou} c={C.red} at={at(0.38)} /></Card></Pop>
        </div>
        <div style={{ ...col, gap: 16 }}>
          <Pop key={over ? 'b' : 'a'} d={over ? at(0.68) : 0}><Album tag={BAD.name.hanako} owner={over ? AFTER : BEFORE} mine={!over} count={BAD.photos} w={580} /></Pop>
        </div>
      </Row>
    </Center>
  );
};
const Total = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const shown = Math.floor(interpolate(f, [0, at(0.3)], [0, BAD.pairs.length], { extrapolateRight: 'clamp' }));
  return (
    <Center gap={34}>
      <Title size={48} color={C.gold}>同じ 名前に なる 日：{BAD.pairs.length} 組</Title>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 14, width: 1720 }}>
        {BAD.pairs.map(([a, b], i) => <div key={i} style={{ opacity: i < shown ? 1 : 0.12, background: C.panel, border: `3px solid ${i ? C.line : C.red}`, borderRadius: 14, padding: '12px 0', ...col }}><Mono size={30} color={C.gold}>{`${a[0]}${a[1]}`}</Mono><Title size={29}>{a[0]}月{a[1]}日・{b[0]}月{b[1]}日</Title></div>)}
      </div>
      <Row gap={40}>
        <Pop d={at(0.4)}><Card style={{ ...box(840, 200), padding: 10, ...col, gap: 8 }}><Title size={32} color={C.dim}>{BAD.halls} の 式場・1 年分</Title><Title size={76}>{num(BAD.couples)} 組</Title></Card></Pop>
        <Pop d={at(0.76)}><Card color={C.red} style={{ ...box(840, 200), padding: 10, ...col, gap: 8 }}><Title size={32} color={C.dim}>写真が 消えた</Title><Title size={76} color={C.red}>{num(BAD.lost)} 組</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Small = () => {
  const at = useAt();
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const from = at(0.62);
  const f = useCurrentFrame();
  const now = Math.floor(interpolate(f, [from, at(0.92)], [1, 11], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const hits = (m: number) => BAD.pairs.filter(([, b]) => b[0] === m).length;
  return (
    <Center gap={26}>
      <Caps items={[[0, '作った 人は、気づかない', C.gold], [at(0.36), 'ぶつかるのは、1 月と、11 月か 12 月だけ', C.red]]} />
      <Pop d={at(0.14)}><Card color={GREEN} style={{ ...box(1660, 150), padding: 8, ...col, gap: 8 }}><Title size={32} color={C.dim}>1 組だけで 試す</Title><Title size={46}>しまう → 開く → <span style={{ color: GREEN }}>✔ 自分の 写真</span></Title></Card></Pop>
      <Pop d={at(0.4)}><Card style={{ ...box(1660, 260), padding: '14px 24px', ...col, gap: 16 }}>
        <Title size={32} color={C.dim}>1 月から 使い始めると</Title>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 10, width: '100%' }}>
          {months.map((m) => {
            const lit = f >= from && m <= Math.max(now, f >= at(0.92) ? 12 : 0);
            const hot = hits(m) > 0;
            return <div key={m} style={{ height: 150, borderRadius: 14, background: lit ? (hot ? '#5c1626' : '#173d2a') : '#1c2438', border: `3px solid ${lit ? (hot ? C.red : GREEN) : C.line}`, ...col, gap: 10 }}><Title size={32}>{m} 月</Title><Title size={hot ? 26 : 30} color={hot ? C.red : GREEN}>{lit ? (hot ? '消える' : '0 件') : '　'}</Title></div>;
          })}
        </div>
      </Card></Pop>
    </Center>
  );
};
const Case: React.FC<{ id: string; name: string; cells: [string, string, string][]; ds: number[]; note: string }> = ({ id, name, cells, ds, note }) => (
  <Center gap={36}>
    <Pop><Card color={C.fire} style={{ ...box(1660, 210), ...col, gap: 18 }}><Mono size={60} color={C.gold}>{id}</Mono><Title size={42}>{name}</Title></Card></Pop>
    <Row gap={50}>{cells.map(([top, s, c], i) => <Pop key={s} d={ds[i]}><Card color={c} style={{ ...box(520, 260), padding: '20px 14px', ...col, gap: 20 }}><Big size={96}>{top}</Big><Title size={36} color={c === C.line ? C.text : c}>{s}</Title></Card></Pop>)}</Row>
    <Note>{note}</Note>
  </Center>
);
const Next = () => {
  const at = useAt();
  return <Case id="CVE-2026-119349" name="Next.js（Web サイトを 作る 道具）" ds={[at(0.36), at(0.54), at(0.76)]} note="NVD に 載っている CVSS 4.0 は 6.3（GitHub が 付けた 値）。直した 版：16.4.5" cells={[['🖼️ 🖼️', '違う データ', C.line], ['🏷️', '控えの 名前が 同じ', C.gold], ['👀', 'ほかの 人の 結果が 届く', C.red]]} />;
};
const Ruby = () => {
  const at = useAt();
  return <Case id="CVE-2026-155643" name="graphql-ruby-fragment_cache（Ruby の 部品）" ds={[at(0.3), at(0.48), at(0.7)]} note="NVD に 載っている CVSS 3.1 は 6.5（VulnCheck が 付けた 値）。直した 版：1.22.4" cells={[['👉', '隣の 項目を 見る', C.line], ['🏷️', '違う 名前で しまう', C.gold], ['🔁', '中身の すり替え', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Caps items={[[0, '張り紙に、「、」を 1 つ 打つ', GREEN], [at(0.6), 'もう、だれも 着物を ぬがない', GREEN]]} />
      <Sign parts={['ここで', 'はきものをぬいでください']} mark="、" c="#13803f" size={84} d={at(0.2)} />
      <Row gap={140}>
        <Pop d={at(0.55)}><Big size={150}>👩 👟</Big><Title size={40}>花子さん</Title></Pop>
        <Pop d={at(0.65)}><Big size={150}>🕵️ 👟</Big><Title size={40}>カゲロウさん</Title></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={36}>
        <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.16) }]} fontSize={28} width={1040} />
        <div style={{ width: 680, ...col, gap: 40 }}>
          <Pop d={at(0.42)}><Card color={GREEN} style={{ ...box(680, 180), padding: 10, ...col }}><Join m={1} d={11} name={GOOD.name.hanako} sep="-" c={GREEN} at={at(0.46)} /></Card></Pop>
          <Pop d={at(0.6)}><Card color={GREEN} style={{ ...box(680, 180), padding: 10, ...col }}><Join m={11} d={1} name={GOOD.name.kagerou} sep="-" c={GREEN} at={at(0.64)} /></Card></Pop>
          <Pop d={at(0.84)}><Title size={44} color={GREEN}>別の 名前に なる</Title></Pop>
        </div>
      </Row>
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={70}>
        <Album tag={GOOD.name.hanako} owner={who(GOOD.after[0])} mine count={GOOD.hanakoLeft} w={540} />
        <Pop d={at(0.1)}><Album tag={GOOD.name.kagerou} owner={AFTER} count={GOOD.photos} w={540} /></Pop>
      </Row>
      <Pop d={at(0.68)}><Title size={52} color={GREEN}>{num(GOOD.couples)} 組のうち、写真が 消えた：{GOOD.lost} 組</Title></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '32px 10px' };
  return (
    <Center gap={40}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>直した アルバムを、次の 年も 使う。安全？</Title></Row>
      <Pop d={at(0.1)}><Card style={{ ...box(1660), padding: '30px 40px', ...col, gap: 24 }}>
        <Row gap={60}><Title size={56} color={GREEN}>2026 年</Title><Title size={56} color={C.dim}>→</Title><Title size={56} color={C.gold}>2027 年も、同じ 置き場</Title></Row>
        <Pop d={at(0.38)}><Mono size={48} color={C.gold}>{'return f"{month}-{day}"'}</Mono></Pop>
      </Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.68)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.76)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const year = (y: string, d: number, c: string) => <Pop d={d}><Card color={c} style={{ ...box(560, 230), padding: 12, ...col, gap: 18 }}><Title size={44}>{y} 年 1 月 11 日</Title><div style={{ background: PAPER, borderRadius: 12, padding: '2px 26px' }}><Mono size={64} color={INK}>{GOOD.name.hanako}</Mono></div></Card></Pop>;
  return (
    <Center gap={40}>
      <Title size={54} color={C.red}>B　まだ 危ない</Title>
      <Row gap={50}>{year('2026', 0, GREEN)}<Pop d={at(0.3)}><Title size={90} color={C.red}>＝</Title></Pop>{year('2027', at(0.14), C.red)}</Row>
      <Pop d={at(0.44)}><Title size={46} color={C.gold}>名前に、年が 入っていない</Title></Pop>
      <Pop d={at(0.66)}><Card color={C.red} style={{ ...box(1220, 170), padding: 8, ...col, gap: 4 }}><Title size={32} color={C.dim}>前の 年の {num(REC.nextYear.couples)} 組のうち、写真が 消えた</Title><Title size={70} color={C.red}>{num(REC.nextYear.lost)} 組</Title></Card></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Card color={GREEN} style={{ ...box(1660, 230), ...col, gap: 20 }}><Title size={50} color={GREEN}>もう ある 名前には、しまわない</Title><Title size={34} color={C.dim}>ファイルなら <Mono size={34} color={C.gold}>open(path, "x")</Mono>、データベースなら 一意制約</Title></Card></Pop>
      <Pop d={at(0.45)}><Card color={C.gold} style={{ ...box(1660, 290), ...col, gap: 22 }}><Title size={34} color={C.dim}>名前の 付け方を 間違えた ままで、11 月 1 日の 式を しまうと</Title><Mono size={42} color={C.gold}>{REC.refuse.message}</Mono><Pop d={at(0.74)}><Title size={46} color={GREEN}>花子さんの 写真は、{num(REC.refuse.hanakoLeft)} 枚の まま</Title></Pop></Card></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={C.gold} style={{ ...box(1640), padding: '40px 20px' }}><Title size={54}>名前に、<span style={{ color: C.gold }}>区別に 要る物を 全部</span> 入れて、区切る</Title></Card></Pop>
      <Pop d={at(0.6)}><Card color={GREEN} style={{ ...box(1640), padding: '40px 20px' }}><Title size={54}>もう ある 名前には、<span style={{ color: GREEN }}>上書きしない</span></Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-694', '別の 物に、同じ 名前が 付く'], ['OWASP Top 10:2025 A05', 'インジェクション（親の CWE-99）'], ['ASVS V8.2.2', '見てよい 人だけが、見られる']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ここではきものをぬいでください" />,
  s1: S1,
  s2: S2,
  s3: S3,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab160_kimono_sign" />,
  code: Code,
  run: Run,
  total: Total,
  small: Small,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  next: Next,
  ruby: Ruby,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  s4: S4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab160_kimono_sign" at={useAt()} />,
};
