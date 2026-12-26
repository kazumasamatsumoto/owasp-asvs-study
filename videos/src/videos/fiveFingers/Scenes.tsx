import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab136.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const INK = '#222';
const SKIN = '#f6c79b';
const EDGE = '#b9773f';
const NIGHT = '#7c9cff';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;
const ramp = (f: number, a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], clamp);
const T: React.FC<{ x: number; y: number; size: number; fill?: string; children: React.ReactNode }> = ({ x, y, size, fill = C.text, children }) => <text x={x} y={y} textAnchor="middle" fontSize={size} fill={fill} fontFamily={sans} fontWeight={900}>{children}</text>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 46 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 64 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** 廊下と部屋を横から見た絵。open は戸の開き具合（0〜1） */
const RoomView: React.FC<{ open: number; tried: number }> = ({ open, tried }) => (
  <svg width={1400} height={525} viewBox="0 0 1600 600">
    <rect x={0} y={0} width={760} height={600} rx={24} fill="#3b2a1e" />
    <rect x={840} y={0} width={760} height={600} rx={24} fill="#141a33" />
    <rect x={0} y={520} width={760} height={80} fill="#5b4230" /><rect x={840} y={520} width={760} height={80} fill="#2f3b2a" />
    <T x={380} y={70} size={40} fill="#e7cfae">廊下</T><T x={1220} y={70} size={40} fill="#c7d2fe">203 号室</T>
    <rect x={760} y={0} width={80} height={600} fill="#1f1510" />
    <rect x={762} y={110 - open * 0} width={76} height={410 * (1 - open)} fill="#c08a4e" stroke="#7a5228" strokeWidth={5} />
    {open > 0.5 ? <rect x={762} y={110} width={76} height={410} fill="#fde68a" opacity={(open - 0.5) * 1.2} /> : null}
    <T x={250} y={490} size={230}>🧳</T><T x={430} y={450} size={250}>🧍</T>
    <g opacity={tried}>
      <rect x={530} y={190} width={180} height={270} rx={22} fill="#0b0b10" stroke="#94a3b8" strokeWidth={6} />
      <rect x={544} y={210} width={152} height={230} rx={10} fill={open > 0.3 ? '#d9103a' : '#e2e8f0'} />
      <T x={620} y={310} size={76}>{open > 0.3 ? '🔓' : '🔑'}</T><T x={620} y={390} size={29} fill={open > 0.3 ? '#fff' : INK}>{open > 0.3 ? '開きました' : '203'}</T>
    </g>
    <T x={330} y={150} size={40} fill="#fca5a5">前の お客さん</T>
    <rect x={960} y={430} width={560} height={90} rx={40} fill="#f1f5f9" /><rect x={1110} y={390} width={410} height={130} rx={50} fill="#6d83d8" />
    <T x={1040} y={450} size={130}>😴</T><T x={1220} y={330} size={46} fill="#c7d2fe">花子さん 💤</T>
  </svg>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={22}>
      <Caps size={54} items={[[0, '12 日の 夜 11 時。寝ている 部屋の 鍵が、開いた', C.red], [at(0.42), '開けたのは、今朝 帰ったはずの お客さん', C.gold]]} />
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（旅館も 予約も 架空のもの）</Note>
      <RoomView tried={1} open={interpolate(f, [8, 26], [0, 1], clamp)} />
      <div style={{ height: 30 }} />
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [at(0.18), at(0.36)], [0, BAD.guests.intruded], clamp));
  return (
    <Center gap={44}>
      <Pop><Title size={48} color={C.dim}>1 月に 泊まった {REC.stays} 組のうち</Title></Pop>
      <Pop d={at(0.16)}><Title size={170} color={C.red}>{n} 組</Title></Pop>
      <Pop d={at(0.3)}><Title size={50}>の 鍵で、次の 人が 寝ている 部屋が 開いた</Title></Pop>
      <Row gap={40}>
        <Pop d={at(0.6)}><Card style={box(660)}><Title size={46}>🔑 鍵は こわれていない</Title></Card></Pop>
        <Pop d={at(0.76)}><Card color={C.gold} style={box(760)}><Title size={46} color={C.gold}>🌙 夜の 数え方が 1 つ 多い</Title></Card></Pop>
      </Row>
    </Center>
  );
};

/** 広げた手。指とすき間に番号が付く */
const FING: [number, number, number][] = [[-66, 250, 74], [-27, 330, 70], [-5, 360, 72], [17, 335, 70], [40, 265, 62]]; // 角度・長さ・太さ
const Hand: React.FC<{ fingers: (i: number) => number; gaps: (i: number) => number; size?: number }> = ({ fingers, gaps, size = 620 }) => {
  const polar = (a: number, r: number) => [500 + Math.sin((a * Math.PI) / 180) * r, 560 - Math.cos((a * Math.PI) / 180) * r] as const;
  return (
    <svg width={(size * 1000) / 720} height={size} viewBox="0 0 1000 720">
      {FING.map(([a, len, w], i) => <g key={i} transform={`rotate(${a} 500 560)`}><rect x={500 - w / 2} y={560 - 110 - len} width={w} height={len + 80} rx={w / 2} fill={SKIN} stroke={EDGE} strokeWidth={5} /></g>)}
      <rect x={360} y={440} width={280} height={260} rx={90} fill={SKIN} />
      {FING.map(([a, len], i) => { const [x, y] = polar(a, 110 + len - 50); return <g key={i} opacity={fingers(i)}><circle cx={x} cy={y} r={34} fill={C.gold} /><T x={x} y={y + 16} size={46} fill={INK}>{i + 1}</T></g>; })}
      {FING.slice(1).map(([a], i) => { const b = FING[i][0]; const [x, y] = polar((a + b) / 2, i === 0 ? 330 : 395); return <g key={i} opacity={gaps(i)}><circle cx={x} cy={y} r={36} fill={NIGHT} stroke="#fff" strokeWidth={5} /><T x={x} y={y + 17} size={48} fill="#fff">{i + 1}</T></g>; })}
    </svg>
  );
};
const Big: React.FC<{ label: string; n: string; color: string; o: number }> = ({ label, n, color, o }) => (
  <div style={{ width: 330, textAlign: 'center', opacity: o }}><Title size={48} color={C.dim}>{label}</Title><Title size={150} color={color}>{n}</Title></div>
);
const J1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={10}>
      <Caps items={[[0, '片手を 広げてみよう', C.text], [at(0.2), '指は 5 本', C.gold], [at(0.36), 'では、すき間は いくつ？', NIGHT], [at(0.68), '4 つ。指より 1 つ 少ない', NIGHT]]} />
      <Row gap={20}>
        <Big label="指" n="5" color={C.gold} o={ramp(f, at(0.24))} />
        <Hand fingers={(i) => ramp(f, at(0.17) + i * 4, 6)} gaps={(i) => ramp(f, at(0.58) + i * 7, 6)} />
        <Big label="すき間" n={f < at(0.68) ? '?' : '4'} color={NIGHT} o={ramp(f, at(0.4))} />
      </Row>
    </Center>
  );
};

/** 日にちを指、夜をすき間に描く。extra は余分な夜の濃さ */
const Dates: React.FC<{ days: (i: number) => number; moons: (i: number) => number; extra?: number; extraLabel?: string; extraRoom?: boolean; h?: number }> = ({ days, moons, extra = 0, extraLabel = '余分な 夜', extraRoom, h = 480 }) => {
  const X = [260, 700, 1140];
  return (
    <svg width={(h * (extraRoom ? 1500 : 1140)) / 480} height={h} viewBox={extraRoom ? "150 0 1500 480" : "130 0 1140 480"}>
      {X.map((x, i) => (
        <g key={x} opacity={days(i)}>
          <rect x={x - 75} y={60} width={150} height={390} rx={75} fill={SKIN} stroke={EDGE} strokeWidth={6} />
          <rect x={x - 42} y={76} width={84} height={76} rx={36} fill="#fde8d7" stroke={EDGE} strokeWidth={3} />
          <T x={x} y={250} size={52} fill={INK}>{10 + i} 日</T>
          <T x={x} y={320} size={36} fill="#6b3f17">{['来る 日', '', '帰る 日'][i]}</T>
        </g>
      ))}
      {[480, 920].map((x, i) => <g key={x} opacity={moons(i)}><T x={x} y={250} size={130}>🌙</T><T x={x} y={330} size={48} fill={NIGHT}>{i + 1} 泊め</T></g>)}
      <g opacity={extra}>
        <rect x={1265} y={110} width={360} height={290} rx={30} fill="#5a0b1c" stroke={C.red} strokeWidth={6} />
        <T x={1445} y={250} size={120}>🌙</T><T x={1445} y={340} size={44} fill="#fff">{extraLabel}</T>
      </g>
    </svg>
  );
};
const J2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Caps items={[[0, '10 日に 来て、12 日に 帰る', C.text], [at(0.32), '日にちは 3 つ', C.gold], [at(0.56), '寝る 夜は、すき間の 2 つ', NIGHT], [at(0.8), '2 泊 3 日', C.gold]]} />
      <Dates days={(i) => (i === 1 ? ramp(f, at(0.34)) : ramp(f, at(i ? 0.16 : 0.06)))} moons={(i) => ramp(f, at(0.56) + i * 12)} />
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={20}>
      <Caps items={[[0, 'すき間を 数える ところで、指を 数えた', C.gold], [at(0.36), '2 泊の 人に、3 つの 夜の 鍵を 渡した', C.red]]} />
      <Dates extraRoom h={420} days={() => 1} moons={() => 1} extra={ramp(f, at(0.4))} extraLabel="12 日の 夜" />
      <Pop d={at(0.68)}><Title size={60} color={C.red}>1 つちがい（off-by-one）　CWE-193</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.16) }, { lines: [8], at: at(0.72) }]} fontSize={38} width={1760} />
      <Caps items={[[at(0.17), '7　帰る日 − 来た日　12 − 10 ＝ 2', C.gold], [at(0.52), '7　そこに 1 を 足して、3', C.red], [at(0.72), '8　来た日から 3 つ：10 日・11 日・12 日の 夜', C.red]]} />
    </Center>
  );
};
/** 前のお客さんの鍵を試した記録 */
const Log: React.FC<{ rec: typeof BAD; ds: number[]; who?: boolean }> = ({ rec, ds, who = true }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
    {REC.times.map((t, i) => {
      const opened = rec.before[i];
      const should = i < 3;
      const col = opened === should ? GREEN : C.red;
      return (
        <Pop key={t} d={ds[i]}>
          <Card color={col} style={{ width: 1500, boxSizing: 'border-box', padding: '20px 40px', display: 'flex', alignItems: 'center' }}>
            <div style={{ width: 340, textAlign: 'left' }}><Title size={46}>{t}</Title></div>
            <div style={{ flex: 1 }}><Title size={38} color={C.dim}>{['1 泊めの 夜', '2 泊めの 夜', '帰る 日の 朝', who ? '😴 花子さんが 寝ている' : '帰った 日の 夜'][i]}</Title></div>
            <Title size={46} color={col}>{opened ? '🔓 開いた' : '🔒 開かない'} {opened === should ? '○' : '✕'}</Title>
          </Card>
        </Pop>
      );
    })}
  </div>
);
const LogScene = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={46} color={C.gold}>前の お客さん（10 日 → 12 日）の 鍵で、203 を 開ける</Title>
      <Log rec={BAD} ds={[at(0.2), at(0.29), at(0.42), at(0.7)]} />
    </Center>
  );
};

/** 24 部屋 × 31 夜 */
const CW = 48;
const CH = 22;
const Grid: React.FC<{ rec: { intruded: (string | number)[][]; free: (string | number)[][] }; show: number; free?: number; dim?: boolean }> = ({ rec, show, free = 0, dim }) => (
  <svg width={1600} height={580} viewBox="0 0 1600 580">
    {[1, 5, 10, 15, 20, 25, 31].map((d) => <T key={d} x={90 + (d - 0.5) * CW} y={34} size={26} fill={C.dim}>{d}</T>)}
    {REC.rooms.map((r, i) => <T key={r} x={48} y={66 + i * CH} size={20} fill={C.dim}>{r}</T>)}
    {REC.rooms.map((r, i) => <rect key={r} x={90} y={48 + i * CH} width={31 * CW} height={CH - 3} fill="#1b1b26" />)}
    {REC.bookings.map(([r, a, b], i) => <rect key={i} x={91 + (a as number) * CW} y={48 + REC.rooms.indexOf(r as string) * CH} width={((b as number) - (a as number)) * CW - 3} height={CH - 3} rx={5} fill="#33508f" opacity={dim ? 0.55 : 1} />)}
    {rec.intruded.map(([r, d], i) => ((d as number) < show ? <rect key={i} x={91 + (d as number) * CW} y={48 + REC.rooms.indexOf(r as string) * CH} width={CW - 3} height={CH - 3} rx={4} fill={C.red} opacity={dim ? 0.35 : 1} /> : null))}
    {free ? rec.free.map(([r, d], i) => ((d as number) < free ? <rect key={i} x={91 + (d as number) * CW} y={48 + REC.rooms.indexOf(r as string) * CH} width={CW - 3} height={CH - 3} rx={4} fill={C.gold} /> : null)) : null}
  </svg>
);
const Key: React.FC<{ color: string; children: React.ReactNode }> = ({ color, children }) => <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><div style={{ width: 52, height: 28, borderRadius: 5, background: color }} /><Title size={34}>{children}</Title></div>;
const Month = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={14}>
      <Row gap={44}><Note>横：1 月の 夜<br />縦：24 の 部屋</Note><Key color="#33508f">泊まっている</Key><Key color={C.red}>前の 人の 鍵でも 開く</Key><Pop d={at(0.62)}><Title size={56} color={C.red}>{BAD.intruded.length} 回</Title></Pop></Row>
      <Grid rec={BAD} show={interpolate(f, [at(0.22), at(0.62)], [0, 31], clamp)} />
      <div style={{ height: 60 }} />
    </Center>
  );
};
const Free = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={14}>
      <Row gap={50}><Key color={C.gold}>予約の 無い 部屋に、前の 人が 入れる</Key><Pop d={at(0.74)}><Title size={56} color={C.gold}>{BAD.free.length} 回</Title></Pop></Row>
      <Grid rec={BAD} show={31} free={interpolate(f, [at(0.2), at(0.6)], [0, 31], clamp)} dim />
      <Title size={38} color={C.gold}>1 泊の 料金で、2 晩</Title>
    </Center>
  );
};

const Sudo = () => (
  <>
    <div style={{ position: 'absolute', top: 60, left: 0, right: 0 }}><Title size={46} color={C.gold}>CVE-2021-3156　sudo</Title><div style={{ height: 10 }} /><Title size={38} color={C.dim}>文字を 数える 所の 1 つちがい → <span style={{ color: C.red }}>ふつうの 利用者が、管理者に</span></Title><div style={{ height: 8 }} /><Note>1.9.5p2 より 前の 版。2011 年 7 月に 入った 間違い。CISA の 悪用確認リストに 載っている</Note></div>
    <CvssCard score="7.8" sev="High" at={useAt()} chips={[['AV:L', 'その 機械の 中から'], ['PR:L', 'ふつうの 利用者から'], ['C:H I:H A:H', '全部に 大きな 影響']]} />
  </>
);
const Ssh = () => {
  const at = useAt();
  const line = (sign: string, op: string, bg: string, col: string) => (
    <div style={{ background: bg, padding: '18px 34px', textAlign: 'left' }}><Mono size={46}>{`${sign} if (id < 0 || id `}</Mono><Mono size={56} color={col}>{op}</Mono><Mono size={46}>{' channels_alloc) {'}</Mono></div>
  );
  return (
    <Center gap={22}>
      <Pop><Title size={48} color={C.gold}>CVE-2002-0083　OpenSSH</Title></Pop>
      <Note>2.0〜3.0.2。コードは 開発元の 発表（2002 年 3 月）に 載った 直し</Note>
      <Pop d={at(0.24)}><Title size={42} color={C.dim}>番号の 確かめが、<span style={{ color: C.red }}>1 つ 多く</span> 通していた</Title></Pop>
      <div style={{ borderRadius: 20, overflow: 'hidden', border: `3px solid ${C.line}` }}>
        <Pop d={at(0.3)}>{line('-', '>', '#4a0d1c', C.red)}</Pop>
        <Pop d={at(0.52)}>{line('+', '>=', '#0f3a22', GREEN)}</Pop>
      </div>
      <Pop d={at(0.6)}><Title size={46} color={GREEN}>直しは、「=」の 1 文字だけ</Title></Pop>
      <Pop d={at(0.84)}><Title size={42}>NVD CVSS 3.1　<span style={{ color: C.red, fontSize: 84 }}>9.8</span></Title></Pop>
      <div style={{ height: 30 }} />
    </Center>
  );
};

const J3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const gap = f >= at(0.64);
  return (
    <Center gap={10}>
      <Caps items={[[0, '数える 前に、決める', C.text], [at(0.34), '数えたいのは、指か、すき間か', C.gold], [at(0.62), '宿の 夜は、すき間のほう', NIGHT], [at(0.84), '1 は 足さない', GREEN]]} />
      <Row gap={20}>
        <Big label="食事券 など" n="指" color={C.gold} o={ramp(f, at(0.36)) * (gap ? 0.25 : 1)} />
        <Hand fingers={() => ramp(f, at(0.36)) * (gap ? 0.15 : 1)} gaps={() => ramp(f, at(0.48))} />
        <Big label="宿の 夜" n="間" color={NIGHT} o={ramp(f, at(0.48))} />
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.12) }, { lines: [8], at: at(0.56) }]} fontSize={38} width={1760} />
      <Caps items={[[at(0.13), '7　「+ 1」を 消した', GREEN], [at(0.36), '7　12 − 10 ＝ 2', GREEN], [at(0.56), '8　来た日から 2 つ：10 日・11 日の 夜', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Log rec={OK} ds={[2, 5, at(0.22), at(0.44)]} />
      <Row gap={30}>
        <Pop d={at(0.68)}><Card color={GREEN} style={{ ...box(735), padding: '14px 20px' }}><Title size={34} color={C.dim}>ほかの 人の 部屋が 開く</Title><Title size={60} color={GREEN}>{BAD.intruded.length} → {OK.intruded.length} 回</Title></Card></Pop>
        <Pop d={at(0.74)}><Card color={GREEN} style={{ ...box(735), padding: '14px 20px' }}><Title size={34} color={C.dim}>予約の 無い 部屋が 開く</Title><Title size={60} color={GREEN}>{BAD.free.length} → {OK.free.length} 回</Title></Card></Pop>
      </Row>
      <Note>本物の 鍵では、帰る 手続きを した 時にも、前の 鍵を 止める</Note>
    </Center>
  );
};

const Quiz = () => {
  const at = useAt();
  const w = { ...box(760), padding: '30px 20px' };
  return (
    <Center gap={40}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>これでも 直る？</Title></Row>
      <Pop d={at(0.08)}><Card color={C.gold} style={box(1560)}><Title size={42} color={C.dim}>「+ 1」は 残して、8 行目で 1 つ目を 飛ばす</Title><div style={{ height: 14 }} /><Row gap={40}><Mono size={50} color={C.dim}>range(count)</Mono><Title size={50} color={C.fire}>→</Title><Mono size={50} color={C.gold}>range(1, count)</Mono></Row><div style={{ height: 14 }} /><Pop d={at(0.38)}><Title size={42}>夜の 数は 2 つ。<span style={{ color: GREEN }}>合っている</span></Title></Pop></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.56)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　これで 直る</Title></Card></Pop>
        <Pop d={at(0.68)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　花子さんが 入れない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const cell = (on: boolean, good: boolean) => <Title size={44} color={on === good ? GREEN : C.red}>{on ? '🔓 開く' : '🔒 開かない'} {on === good ? '○' : '✕'}</Title>;
  const nights = [10, 11, 12];
  return (
    <Center gap={30}>
      <Title size={60} color={C.red}>B　花子さんが 部屋に 入れない</Title>
      <Pop d={at(0.12)}><Title size={42} color={C.dim}>前の お客さん（10 日 → 12 日）の 鍵</Title></Pop>
      <Row gap={26}>
        {nights.map((n, i) => <Pop key={n} d={at([0.3, 0.2, 0.42][i])}><Card color={i === 1 ? GREEN : C.red} style={{ ...box(480), padding: '22px 10px' }}><Title size={46}>{n} 日の 夜</Title><div style={{ height: 12 }} />{cell(HALF.nights.includes(n), i < 2)}</Card></Pop>)}
      </Row>
      <Pop d={at(0.56)}><Title size={46} color={C.gold}>12 日の 夜、203 号室の 前で</Title></Pop>
      <Row gap={40}>
        <Pop d={at(0.64)}><Card color={C.red} style={box(740)}><Title size={42}>👩 花子さん</Title><div style={{ height: 8 }} />{cell(HALF.hanako[3], true)}</Card></Pop>
        <Pop d={at(0.76)}><Card color={C.red} style={box(740)}><Title size={42}>🧳 前の お客さん</Title><div style={{ height: 8 }} />{cell(HALF.before[3], false)}</Card></Pop>
      </Row>
    </Center>
  );
};
const TestScene = () => {
  const at = useAt();
  const card = (t: string, r: string, col: string, d: number) => <Pop d={d}><Card color={col} style={box(500, 230)}><Title size={46}>{t}</Title><div style={{ height: 26 }} /><Title size={50} color={col}>{r}</Title></Card></Pop>;
  return (
    <Center gap={50}>
      <Pop><Title size={56}>テストは、<span style={{ color: C.gold }}>両はし</span>で</Title></Pop>
      <Row gap={34}>
        {card('着いた 夜', '🔓 開く', GREEN, at(0.24))}
        {card('最後の 夜', '🔓 開く', GREEN, at(0.38))}
        {card('帰った 日の 夜', '🔒 開かない', C.gold, at(0.52))}
      </Row>
      <Pop d={at(0.76)}><Title size={46} color={GREEN}>いちばん 短い「1 泊」でも 試す</Title></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={C.gold} style={box(1400)}><Title size={58}><span style={{ color: C.gold }}>指</span>を 数えるのか、<span style={{ color: NIGHT }}>すき間</span>を 数えるのか</Title><div style={{ height: 14 }} /><Title size={46} color={C.dim}>先に 決める</Title></Card></Pop>
      <Pop d={at(0.64)}><Title size={60} color={GREEN}>両はしを、試す</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-193', '1 つちがい（off-by-one）'], ['CWE-682', '計算の 間違い（親）'], ['ASVS V8.2.2', '許された 人だけに、開く']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="指と、すき間" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab136_five_fingers" />,
  code: Code,
  log: LogScene,
  month: Month,
  free: Free,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  sudo: Sudo,
  ssh: Ssh,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  test: TestScene,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab136_five_fingers" at={useAt()} />,
};
