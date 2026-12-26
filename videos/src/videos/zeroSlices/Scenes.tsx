import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab161.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const PAPER = '#fff8e6';
const INK = '#2b2b33';
const num = (n: number) => n.toLocaleString('en-US');
const man = num(Math.floor(BAD.yen / 10000));
const ERR = String(BAD.nights[0].error);
const REFUSED = String(GOOD.reply).replace('ValueError: ', '');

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

/** 丸いピザ。cuts 本の切れ目を、from から to のフレームで順に入れる */
const Pizza: React.FC<{ slices: number; from?: number; to?: number; w?: number }> = ({ slices, from = 0, to = 1, w = 360 }) => {
  const f = useCurrentFrame();
  const shown = interpolate(f, [from, to], [0, slices], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dots = [[-48, -40], [30, -58], [62, 12], [-14, 6], [-62, 28], [18, 58], [-24, 66], [-8, -72]];
  return (
    <svg width={w} height={w} viewBox="-120 -120 240 240">
      <circle r={114} fill="#c9803a" />
      <circle r={98} fill="#f6c453" />
      {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill="#c4392b" />)}
      {Array.from({ length: slices }, (_, i) => {
        const a = (i / slices) * Math.PI * 2 - Math.PI / 2 + 0.2;
        return i < shown ? <line key={i} x1={0} y1={0} x2={Math.cos(a) * 118} y2={Math.sin(a) * 118} stroke={C.bg} strokeWidth={7} /> : null;
      })}
    </svg>
  );
};

/** 注文の紙 */
const Ticket: React.FC<{ who: string; n: number; w?: number; hot?: boolean }> = ({ who, n, w = 250, hot }) => (
  <div style={{ width: w, boxSizing: 'border-box', background: PAPER, borderTop: `14px solid ${hot ? C.red : '#13803f'}`, borderRadius: 10, padding: `${w * 0.05}px 8px ${w * 0.08}px`, boxShadow: '0 14px 34px #0008' }}>
    <Title size={w * 0.13} color="#6b6250">{who}</Title>
    <Title size={w * 0.24} color={hot ? '#c4002f' : INK}>{n} 人分</Title>
  </div>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [at(0.45), at(0.75)], [0, BAD.waiting], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  return (
    <Center gap={36}>
      <Row gap={70}>
        <Card color={C.gold} style={{ ...box(720, 520), ...col, gap: 30 }}>
          <Title size={40} color={C.dim}>🕵️ カゲロウさんの 割り勘</Title>
          <Title size={64}>48,000 円を</Title>
          <Pop d={at(0.1)}><div style={{ background: PAPER, border: `8px solid ${C.red}`, borderRadius: 18, padding: '6px 50px' }}><Title size={130} color="#c4002f">0 人</Title></div></Pop>
          <Title size={52}>で 割って</Title>
        </Card>
        <Card color={C.red} style={{ ...box(860, 520), ...col, gap: 30 }}>
          <Title size={44} color={C.dim}>止まった 精算</Title>
          <Title size={170} color={C.red}>{num(n)} 組</Title>
          <Pop d={at(0.8)}><Title size={64}>{BAD.nights.length} 日間</Title></Pop>
        </Card>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（アプリも 会も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={70}>
        <div style={{ ...col, gap: 16 }}><Big size={200}>👩💦</Big><Title size={44}>花子さん</Title></div>
        <Pop d={at(0.12)}><Card color={C.gold} style={{ ...box(900, 260), ...col, gap: 20 }}><Title size={42} color={C.dim}>🍻 忘年会（8 人）の 立て替え</Title><Title size={110} color={C.gold}>48,000 円</Title></Card></Pop>
      </Row>
      <Row gap={30}>
        {[1, 2, 3].map((d, i) => <Pop key={d} d={at(0.42 + i * 0.09)}><Card color={C.red} style={{ ...box(520, 210), ...col, gap: 16 }}><Title size={40} color={C.dim}>{d} 日目の 夜</Title><Title size={50} color={C.red}>届いた 請求：0 件</Title></Card></Pop>)}
      </Row>
    </Center>
  );
};
const S1 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={90}>
        <Big size={250}>🤖🔪</Big>
        <Pizza slices={8} from={at(0.42)} to={at(0.68)} w={430} />
      </Row>
      <Row gap={30}><Title size={38} color={C.dim}>注文の 順</Title>{([['花子さん', 8], ['太郎さん', 4], ['先生', 6]] as const).map(([w, n], i) => <Pop key={w} d={at(0.15 + i * 0.2)}><Ticket who={w} n={n} w={290} /></Pop>)}</Row>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const stuck = f >= at(0.58);
  const shake = stuck ? Math.sin(f * 1.6) * 5 : 0;
  return (
    <Center gap={40}>
      <Caps items={[[0, '次の 注文', C.gold], [at(0.58), '0 人分って、いくつに 切るの？', C.red]]} />
      <Row gap={80}>
        <div style={{ ...col, gap: 14 }}><Big size={150}>🕵️</Big><Pop d={at(0.12)}><Ticket who="カゲロウさん" n={0} w={400} hot /></Pop></div>
        <div style={{ position: 'relative', transform: `translateX(${shake}px)` }}><Big size={280}>🤖🔪</Big>{stuck ? <div style={{ position: 'absolute', top: -40, left: 190 }}><Pop d={at(0.58)}><Big size={110}>❓</Big></Pop></div> : null}</div>
        <Pizza slices={0} w={400} />
      </Row>
    </Center>
  );
};
const S3 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Caps items={[[0, '👨‍🍳 電源を 入れ直す', C.gold], [at(0.33), 'いちばん前は、まだ「0 人分」', C.red]]} />
      <Row gap={34}>
        <Big size={230}>🤖</Big>
        <Pop d={at(0.33)}><Ticket who="カゲロウさん" n={0} w={330} hot /></Pop>
        {([['花子さん', 8], ['太郎さん', 4], ['先生', 6]] as const).map(([w, n]) => <Ticket key={w} who={w} n={n} w={270} />)}
      </Row>
      <Pop d={at(0.68)}><Row gap={36}><Big size={110}>👩👦👩‍🏫👴👧</Big><Title size={52} color={C.red}>だれも、食べられない</Title></Row></Pop>
    </Center>
  );
};
const Code = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={36}>
        <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.14) }, { lines: [15], at: at(0.68) }]} fontSize={26} width={1080} maxLines={14} />
        <div style={{ width: 620, ...col, gap: 36 }}>
          <Pop d={at(0.2)}><Card color={C.gold} style={{ ...box(620, 290), padding: 10, ...col, gap: 16 }}><Title size={32} color={C.dim}>6 行目：人数の 確かめ</Title><Title size={46}>-1 人　<span style={{ color: GREEN }}>✖ 断る</span></Title><Pop d={at(0.46)}><Title size={46}>0 人　<span style={{ color: C.red }}>➜ 通る</span></Title></Pop></Card></Pop>
          <Pop d={at(0.72)}><Card color={C.gold} style={{ ...box(620, 200), padding: 10, ...col, gap: 16 }}><Title size={32} color={C.dim}>15 行目：1 人分を 計算</Title><Title size={50}>合計 ÷ 人数</Title></Card></Pop>
        </div>
      </Row>
    </Center>
  );
};

/** 列の 1 件 */
const Item: React.FC<{ name: string; sum: string; state: string; c: string; dim?: boolean }> = ({ name, sum, state, c, dim }) => (
  <div style={{ ...box(1500, 84), background: C.panel, border: `3px solid ${c}`, borderRadius: 16, display: 'flex', alignItems: 'center', padding: '0 30px', opacity: dim ? 0.55 : 1 }}>
    <div style={{ width: 520, textAlign: 'left' }}><Title size={36}><div style={{ textAlign: 'left' }}>{name}</div></Title></div>
    <div style={{ width: 480 }}><Title size={36} color={C.gold}>{sum}</Title></div>
    <div style={{ flex: 1 }}><Title size={36} color={c === C.line ? C.dim : c}>{state}</Title></div>
  </div>
);
const Run = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const sent = Math.floor(interpolate(f, [at(0.12), at(0.32)], [0, BAD.nights[0].sent], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const stop = f >= at(0.82);
  return (
    <Center gap={18}>
      <Caps items={[[0, '🌙 夜の 0 時、精算を 始める', C.gold], [at(0.82), '止まった', C.red]]} />
      <Item name={`前の ${BAD.nights[0].sent} 組`} sum="合計 ÷ 人数" state={sent >= BAD.nights[0].sent ? `✔ ${sent} 組に 送った` : `${sent} 組…`} c={sent >= BAD.nights[0].sent ? GREEN : C.line} />
      <Item name="🕵️ カゲロウさんの会" sum={f >= at(0.5) ? '48,000 ÷ 0' : '48,000 円・0 人'} state={stop ? '✖ エラー' : f >= at(0.5) ? '答えが 無い' : ''} c={f >= at(0.5) ? C.red : C.line} />
      <Item name="👩 花子さんの忘年会" sum="48,000 ÷ 8" state="待っている" c={C.line} dim />
      <Item name={`後ろの ${num(BAD.nights[0].waiting - 1)} 組`} sum="合計 ÷ 人数" state="待っている" c={C.line} dim />
      <div style={{ height: 130, ...col }}><Pop d={at(0.82)}><Card color={C.red} style={{ padding: '16px 40px' }}><Mono size={42} color={C.red}>{ERR}</Mono></Card></Pop></div>
    </Center>
  );
};
const Total = () => {
  const at = useAt();
  const ds = [0, at(0.08), at(0.36)];
  return (
    <Center gap={40}>
      <Row gap={30}>
        {BAD.nights.map((n, i) => (
          <Pop key={i} d={ds[i]}><Card color={C.red} style={{ ...box(550, 400), padding: '20px 16px', ...col, gap: 20 }}>
            <Title size={42} color={C.gold}>{i + 1} 日目の 夜</Title>
            <Title size={34}>いちばん前：🕵️ 0 人の会</Title>
            <Title size={42}>送れた：{n.sent} 組</Title>
            <Title size={50} color={C.red}>待っている：{num(n.waiting)} 組</Title>
          </Card></Pop>
        ))}
      </Row>
      <Pop d={at(0.55)}><Card color={C.red} style={{ ...box(1710, 210), ...col }}><Row gap={70}><Title size={90} color={C.red}>{num(BAD.waiting)} 組</Title><Pop d={at(0.76)}><Title size={90} color={C.gold}>{man} 万円分</Title></Pop></Row></Card></Pop>
    </Center>
  );
};
const Small = () => {
  const at = useAt();
  const cell = (d: number, top: string, s: string, c: string) => <Pop d={d}><Card color={c} style={{ ...box(540, 220), padding: 12, ...col, gap: 18 }}><Title size={34} color={C.dim}>{top}</Title><Title size={44} color={c}>{s}</Title></Card></Pop>;
  return (
    <Center gap={44}>
      <Caps items={[[0, '作った 人は、気づかない', C.gold], [at(0.76), '画面を 通さずに、送れる', C.red]]} />
      <Row gap={40}>
        {cell(at(0.14), `ふつうの ${REC.small.of} 件`, `✔ ${REC.small.ordinary} 件 正しい`, GREEN)}
        {cell(at(0.34), '-1 人', '✔ 断る', GREEN)}
        {cell(at(0.48), '画面の ボタン', '✔ 2〜20 人だけ', GREEN)}
      </Row>
      <Pop d={at(0.76)}><Card color={C.red} style={{ ...box(1700, 230), ...col, gap: 20 }}><Title size={36} color={C.dim}>🕵️ → サーバーに 直接</Title><Mono size={52} color={C.red}>{'{ "total": 48000, "people": 0 }'}</Mono></Card></Pop>
    </Center>
  );
};
const Case: React.FC<{ id: string; name: string; cells: [string, string, string][]; ds: number[]; note: string }> = ({ id, name, cells, ds, note }) => (
  <Center gap={36}>
    <Pop><Card color={C.fire} style={{ ...box(1660, 210), ...col, gap: 18 }}><Mono size={60} color={C.gold}>{id}</Mono><Title size={42}>{name}</Title></Card></Pop>
    <Row gap={50}>{cells.map(([top, s, c], i) => <Pop key={s} d={ds[i]}><Card color={c} style={{ ...box(520, 260), padding: '20px 14px', ...col, gap: 20 }}><Big size={96}>{top.startsWith('÷') ? <Mono size={88} color={C.gold}>{top}</Mono> : top}</Big><Title size={36} color={c === C.line ? C.text : c}>{s}</Title></Card></Pop>)}</Row>
    <Note>{note}</Note>
  </Center>
);
const Rdp = () => {
  const at = useAt();
  return <Case id="CVE-2026-91955" name="FreeRDP（離れた パソコンの 画面を 使う 部品）" ds={[at(0.38), at(0.66), at(0.8)]} note="NVD に 載っている CVSS 3.1 は 7.5（VulnCheck が 付けた 値）。直した 版：3.31.0" cells={[['🖥️', '「画面の 幅は、0」', C.line], ['÷ 0', '0 で 割る', C.gold], ['💥', 'サーバーが 落ちる', C.red]]} />;
};
const Ollama = () => {
  const at = useAt();
  return <Case id="CVE-2025-0317" name="Ollama（AI を 手元で 動かす 道具）" ds={[at(0.42), at(0.62), at(0.78)]} note="CVSS 3.1 は 7.5（NVD が 付けた 値）。NVD の 記載は 0.3.14 まで" cells={[['📦', '細工した モデルの ファイル', C.line], ['÷ 0', '0 で 割る', C.gold], ['💥', 'サーバーが 落ちる', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.28)}><div style={{ background: PAPER, border: '14px solid #13803f', borderRadius: 18, padding: '30px 70px', boxShadow: '0 20px 50px #000a' }}><Title size={88} color={INK}>1 人分から、お受けします</Title></div></Pop>
      <Row gap={70}>
        <Pop d={at(0.62)}><Row gap={24}><Big size={130}>🕵️</Big><div style={{ position: 'relative' }}><Ticket who="カゲロウさん" n={0} w={300} hot /><div style={{ position: 'absolute', inset: 0, ...col }}><Pop d={at(0.76)}><Big size={170}>❌</Big></Pop></div></div></Row></Pop>
        <Row gap={24}><Big size={170}>🤖🔪</Big><Pizza slices={8} from={-2} to={-1} w={300} /></Row>
      </Row>
      <Pop d={at(0.76)}><Title size={48} color={GREEN}>0 人分は、列に 並べない</Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={36}>
        <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.1) }]} fontSize={28} width={1060} />
        <div style={{ width: 640, ...col, gap: 36 }}>
          <Pop d={at(0.28)}><Card color={C.gold} style={{ ...box(640, 190), padding: 10, ...col }}><Row gap={30}><Mono size={64} color={C.red}>{'< 0'}</Mono><Title size={60} color={C.dim}>→</Title><Mono size={64} color={GREEN}>{'< 1'}</Mono></Row></Card></Pop>
          <Pop d={at(0.7)}><Card color={GREEN} style={{ ...box(640, 220), padding: 10, ...col, gap: 16 }}><Title size={48}>0 人　<span style={{ color: GREEN }}>✖ 断る</span></Title><Title size={32} color={C.dim}>「{REFUSED}」</Title></Card></Pop>
        </div>
      </Row>
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Card color={C.gold} style={{ ...box(1640, 190), ...col, gap: 14 }}><Title size={40} color={C.dim}>🕵️ カゲロウさんの会（0 人）</Title><Pop d={at(0.2)}><Title size={50} color={GREEN}>✖ 「{REFUSED}」　列に 並ばない</Title></Pop></Card>
      <Pop d={at(0.42)}><Card color={GREEN} style={{ ...box(1640, 220), ...col, gap: 10 }}><Title size={38} color={C.dim}>{GOOD.nights.length} 日間に 届いた 請求</Title><Title size={100} color={GREEN}>{num(GOOD.sent)} 組 / {num(GOOD.groups)} 組</Title></Card></Pop>
      <Pop d={at(0.7)}><Card color={GREEN} style={{ ...box(1640, 170), ...col }}><Title size={54}>👩 花子さんの忘年会：1 人 <span style={{ color: C.gold }}>{num(Number(GOOD.hanako))} 円</span></Title></Card></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '32px 10px' };
  return (
    <Center gap={36}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>「主役は 払わない」を 足した。安全？</Title></Row>
      <Pop d={at(0.08)}><Card style={{ ...box(1660), padding: '26px 40px', ...col, gap: 24 }}>
        <Title size={40} color={C.dim}>🎂 8 人の 誕生日会で、主役が 1 人なら、7 人で 割る</Title>
        <Pop d={at(0.2)}><Mono size={48} color={C.gold}>total // (people - guests)</Mono></Pop>
        <Pop d={at(0.42)}><Title size={42} color={GREEN}>✔ 人数が 1 人以上かは、確かめている</Title></Pop>
      </Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.72)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={54} color={C.red}>B　まだ 危ない</Title>
      <Pop d={at(0.1)}><Card color={C.gold} style={{ ...box(1400, 250), ...col, gap: 20 }}><Title size={42} color={C.dim}>🕵️ 1 人の会で、主役も 1 人</Title><Pop d={at(0.3)}><Title size={96}>1 − 1 ＝ <span style={{ color: C.red }}>0</span></Title></Pop></Card></Pop>
      <Pop d={at(0.48)}><Title size={56} color={C.red}>また、{num(REC.guest.waiting)} 組が 止まった</Title></Pop>
      <Pop d={at(0.7)}><Card color={GREEN} style={{ ...box(1400, 150), ...col }}><Title size={52}>確かめるのは、人数ではなく、<span style={{ color: GREEN }}>割る 数</span></Title></Card></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '1 件ずつ、受け止める', GREEN]]} size={56} />
      <Item name="前の 4 組" sum="合計 ÷ 人数" state="✔ 送った" c={GREEN} />
      <Pop d={at(0.3)}><Row gap={20}><Item name={`🕵️ ${REC.aside.aside[0]}`} sum="48,000 ÷ 0" state="📦 横に よける" c={C.gold} /></Row></Pop>
      <Pop d={at(0.48)}><Item name="👩 花子さんの忘年会" sum={`48,000 ÷ 8 ＝ ${num(Number(REC.aside.hanako))}`} state="✔ 送った" c={GREEN} /></Pop>
      <Pop d={at(0.72)}><Title size={60} color={GREEN}>{num(REC.aside.sent)} 組、全部に 届いた</Title></Pop>
      <Note>よけた 1 件は、記録して、係の 人に 知らせる</Note>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={C.gold} style={{ ...box(1640), padding: '40px 20px' }}><Title size={54}>割る 前に、<span style={{ color: C.gold }}>割る 数が 0 でないか</span>を 確かめる</Title></Card></Pop>
      <Pop d={at(0.6)}><Card color={GREEN} style={{ ...box(1640), padding: '40px 20px' }}><Title size={54}>1 件の 失敗で、<span style={{ color: GREEN }}>全部を 止めない</span></Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-369', '0 で 割る'], ['OWASP Top 10:2025 A10', '例外的な 状況の、間違った 扱い'], ['ASVS V2.2.1', '正しい 範囲の 値かを、確かめる']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="0 人分に、切ってください" />,
  s1: S1,
  s2: S2,
  s3: S3,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab161_zero_slices" />,
  code: Code,
  run: Run,
  total: Total,
  small: Small,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  rdp: Rdp,
  ollama: Ollama,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  s4: S4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab161_zero_slices" at={useAt()} />,
};
