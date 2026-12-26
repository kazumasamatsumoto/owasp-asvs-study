import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab138.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const PEOPLE = REC.people.toLocaleString('en-US');
const INK = '#222';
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

/** 旅券番号は、画面では後ろだけ見せる */
const mask = (r: string) => { const [name, no] = r.split('　'); return [name, no.replace(/XX\d{5}/, 'XX●●●●●')] as const; };

/** 旅のしおりアプリの画面 */
const AppWindow: React.FC<{ typed: string; children: React.ReactNode; color: string; width?: number }> = ({ typed, children, color, width = 1100 }) => (
  <div style={{ width, background: '#f4f1ea', borderRadius: 26, overflow: 'hidden', border: `6px solid ${color}`, boxShadow: '0 24px 60px #0008' }}>
    <div style={{ background: '#1f5f8b', padding: '14px 30px' }}><Title size={36}>🧳 旅の しおり　リンクの 先を 見る</Title></div>
    <div style={{ margin: '22px 30px', background: '#fff', border: '4px solid #1f5f8b', borderRadius: 14, padding: '10px 24px', height: 74, boxSizing: 'border-box' }}><Mono size={42} color={INK}>{typed}</Mono></div>
    <div style={{ minHeight: 310, padding: '0 30px 20px' }}>{children}</div>
  </div>
);
const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const typed = BAD.octal.host.slice(0, Math.round(interpolate(f, [0, at(0.2)], [1, 9], clamp)));
  return (
    <Center gap={24}>
      <Caps size={56} items={[[0, '旅行会社の アプリに、番地を 1 行 入れた', C.text], [at(0.3), `社内だけの 名簿、${PEOPLE} 人分`, C.red]]} />
      <Row gap={60}>
        <div style={{ textAlign: 'center' }}><div style={{ fontSize: 170 }}>🧑</div><Title size={42}>太郎さん</Title></div>
        <AppWindow typed={typed} color={C.red}>
          {BAD.octal.head.map((r, i) => { const [n, p] = mask(r); return <div key={r} style={{ opacity: ramp(f, at(0.27) + i * 5, 8), display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #ddd6c8', padding: '9px 14px', fontFamily: sans, fontWeight: 900, fontSize: 38, color: INK }}><span>{n}</span><span style={{ color: '#b3122f' }}>{p}</span></div>; })}
          <div style={{ opacity: ramp(f, at(0.4)), textAlign: 'right', paddingTop: 8, fontFamily: sans, fontWeight: 900, fontSize: 34, color: INK }}>……全部で {PEOPLE} 人</div>
        </AppWindow>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（会社も 名簿も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const row = (t: string, r: string, col: string, d: number) => (
    <Pop d={d}><Card color={col} style={{ width: 1500, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '34px 50px' }}>
      <div style={{ flex: 1, textAlign: 'left' }}><Mono size={76} color={col}>{t}</Mono><Mono size={76} color={C.dim}>.0.0.5</Mono></div><Title size={62} color={col}>{r}</Title>
    </Card></Pop>
  );
  return (
    <Center gap={50}>
      <Pop><Title size={54}>社内の 番地に、つなごうとすると</Title></Pop>
      {row('10', '🔒 断る', GREEN, at(0.1))}
      {row('012', '🔓 開いた', C.red, at(0.62))}
    </Center>
  );
};

/** 数え方：10 個のみかんを、まとまりに分ける */
const Count: React.FC<{ icon: string; who: string; n: number; ds: [number, number, number]; color: string; answer: string }> = ({ icon, who, n, ds, color, answer }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1700} height={250} viewBox="0 0 1700 250">
      <g opacity={ramp(f, ds[0])}><T x={110} y={130} size={120}>{icon}</T><T x={110} y={205} size={36} fill={color}>{who}</T></g>
      {Array.from({ length: 10 }, (_, i) => <g key={i} opacity={ramp(f, ds[1])}><T x={300 + i * 100 + (i >= n ? 40 : 0)} y={150} size={76}>🍊</T></g>)}
      <g opacity={ramp(f, ds[1], 20)}>
        <rect x={250} y={62} width={n * 100} height={120} rx={30} fill="none" stroke={color} strokeWidth={8} />
        <T x={250 + n * 50} y={230} size={36} fill={color}>1 まとまり（{n} 個）</T>
        {n < 10 ? <T x={1190} y={230} size={36} fill={color}>あと 2 個</T> : null}
      </g>
      <g opacity={ramp(f, ds[2])}><T x={1530} y={155} size={110} fill={color}>{answer}</T></g>
    </svg>
  );
};
const J1 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Caps items={[[0, '同じ 10 個を、数えてみる', C.text], [at(0.5), 'タコは「1 まとまりと、2 個」', C.gold], [at(0.8), 'タコの「12」は、人の「10」', C.red]]} />
      <Count icon="🧑" who="指は 10 本" n={10} ds={[2, at(0.1), at(0.16)]} color={BLUE} answer="10" />
      <Count icon="🐙" who="足は 8 本" n={8} ds={[at(0.26), at(0.36), at(0.8)]} color={C.gold} answer="12" />
    </Center>
  );
};
const House: React.FC<{ x: number; no: string; danger?: boolean; glow?: number }> = ({ x, no, danger, glow = 0 }) => (
  <g transform={`translate(${x} -105)`}>
    <path d="M-130 250 L0 140 L130 250 Z" fill={danger ? '#a3324a' : '#4a6a8f'} />
    <rect x={-105} y={250} width={210} height={170} fill={danger ? '#5a2030' : '#2c425c'} stroke={C.red} strokeWidth={glow * 10} />
    <T x={0} y={345} size={64}>{no}</T>
    <T x={0} y={400} size={30} fill={danger ? '#ffb3c1' : C.dim}>{danger ? '立ち入り禁止' : '番地'}</T>
  </g>
);
const Road = () => <><rect x={0} y={440} width={1600} height={90} fill="#33333f" />{Array.from({ length: 13 }, (_, i) => <rect key={i} x={30 + i * 125} y={481} width={60} height={8} fill="#c9b458" />)}</>;
const Taxi: React.FC<{ x: number }> = ({ x }) => <g transform={`translate(${x} 0)`}><T x={0} y={505} size={130}>🚕</T><T x={0} y={395} size={76}>🐙</T></g>;
const J2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const x = interpolate(f, [0, at(0.2), at(0.68), at(0.86)], [90, 210, 210, 960], clamp);
  return (
    <Center gap={10}>
      <Caps items={[[0, '10 番地は、立ち入り禁止', C.text], [at(0.3), '行き先は「012」', C.gold], [at(0.5), '門番「12 番地か。どうぞ」', BLUE], [at(0.72), 'タコは、10 番地に 着く', C.red]]} />
      <svg width={1600} height={600} viewBox="0 0 1600 600">
        <Road />
        <House x={960} no="10" danger glow={ramp(f, at(0.86))} /><House x={1360} no="12" />
        <T x={520} y={420} size={150}>💂</T><T x={520} y={580} size={38}>門番（人）</T>
        <Taxi x={x} />
        <g opacity={1 - ramp(f, at(0.68))}><T x={210} y={580} size={38}>運転手（タコ）</T></g>
        <g opacity={ramp(f, at(0.3))}><rect x={90} y={130} width={240} height={110} rx={12} fill="#fff" /><T x={210} y={210} size={72} fill={INK}>012</T></g>
        <g opacity={ramp(f, at(0.5)) }><rect x={400} y={110} width={250} height={120} rx={26} fill="#fff" /><path d="M500 228 L520 262 L545 228 Z" fill="#fff" /><T x={525} y={190} size={50} fill={INK}>12 だね</T></g>
      </svg>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const col = (icon: string, t: string, how: string, val: string, note: string, c: string, d: number) => (
    <Pop d={d}><Card color={c} style={{ ...box(740), padding: '26px 20px' }}><Title size={46}>{icon} {t}</Title><div style={{ height: 16 }} /><Title size={36} color={C.dim}>{how}</Title><Title size={130} color={c}>{val}</Title><Title size={40} color={c}>{note}</Title></Card></Pop>
  );
  return (
    <Center gap={30}>
      <Row gap={30}><Mono size={90} color={C.gold}>012</Mono><Pop d={at(0.08)}><Title size={46}>頭が 0 なら、8 で 1 まとまり（8 進数）</Title></Pop></Row>
      <Row gap={50}>
        {col('💂', '確かめる 側', '決まりを 知らない', String(REC.checker), '10 ではない → 通す', BLUE, at(0.5))}
        {col('🐙', 'つなぐ 側', '決まりを 知っている', REC.connector.split('.')[0], '社内に つながる', C.red, at(0.62))}
      </Row>
      <Pop d={at(0.76)}><Title size={50} color={C.red}>基数（1 まとまりの 数）の 読み違え　CWE-1389</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={14}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.16) }, { lines: [7], at: at(0.42) }, { lines: [9], at: at(0.56) }]} fontSize={29} width={1700} />
      <CodePanel snippet={K.FETCH} steps={[{ lines: [], at: 0 }, { lines: [32], at: at(0.58) }]} fontSize={29} width={1700} />
      <Caps items={[[at(0.16), '6　💂 門番：int は「012」を 12 と 読む', BLUE], [at(0.42), '7　10 ではないので、通す', C.text], [at(0.58), '32　🐙 タコ：inet_aton は「012」を 10 と 読む', C.red]]} />
    </Center>
  );
};
type Rec = { host: string; refused: boolean; went: string | null; lines: number };
const Log: React.FC<{ rows: [string, Rec, boolean, number][] }> = ({ rows }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
    {rows.map(([name, r, open, d]) => {
      const good = r.refused !== open;
      const col = good ? GREEN : C.red;
      return (
        <Pop key={r.host} d={d}>
          <Card color={col} style={{ width: 1720, boxSizing: 'border-box', padding: '26px 36px', display: 'flex', alignItems: 'center' }}>
            <div style={{ width: 390, textAlign: 'left' }}><Mono size={48} color={C.gold}>{r.host}</Mono></div>
            <div style={{ width: 330 }}><Title size={36} color={C.dim}>{name}</Title></div>
            <div style={{ flex: 1 }}><Title size={42} color={col}>{r.refused ? '🔒 断られた' : `→ ${r.went}　${r.lines.toLocaleString('en-US')} 行`} {good ? '○' : '✕'}</Title></div>
          </Card>
        </Pop>
      );
    })}
  </div>
);
const LogScene = () => {
  const at = useAt();
  return <Center gap={36}><Title size={50} color={C.gold}>入れた 番地と、つながった 先</Title><Log rows={[['外の 宿の ページ', BAD.inn, true, at(0.12)], ['社内（10）', BAD.plain, false, at(0.28)], ['社内（012）', BAD.octal, false, at(0.54)]]} /></Center>;
};
const Why = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const a = ramp(f, at(0.42), 16);
  const b = ramp(f, at(0.52), 16);
  return (
    <Center gap={10}>
      <Caps items={[[0, '外からは、直接 つなげない', C.text], [at(0.36), 'でも、アプリは 社内に いる', C.gold], [at(0.56), '代わりに 取りに 行かせる ＝ SSRF（CWE-918）', C.red]]} />
      <svg width={1600} height={600} viewBox="0 0 1600 600">
        <rect x={620} y={40} width={940} height={520} rx={30} fill="#1b2433" stroke={BLUE} strokeWidth={6} strokeDasharray="18 12" /><T x={1090} y={100} size={40} fill={BLUE}>会社の 中</T>
        <T x={180} y={330} size={150}>🧑</T><T x={180} y={400} size={40}>外の 人</T>
        <T x={860} y={440} size={140}>🧳</T><T x={860} y={510} size={40}>アプリ</T>
        <T x={1360} y={300} size={140}>📋</T><T x={1360} y={370} size={40}>名簿（10.0.0.5）</T>
        <g opacity={ramp(f, at(0.12)) * (1 - 0.65 * a)}><path d="M290 220 L590 180" stroke={C.dim} strokeWidth={12} /><T x={610} y={210} size={80}>🚫</T></g>
        <path d={`M290 330 L${290 + 460 * a} ${330 + 60 * a}`} stroke={C.gold} strokeWidth={12} opacity={a ? 1 : 0} />
        <path d={`M960 380 L${960 + 270 * b} ${380 - 100 * b}`} stroke={C.red} strokeWidth={12} opacity={b ? 1 : 0} />
      </svg>
    </Center>
  );
};

const Case: React.FC<{ head: string; line: React.ReactNode; note: string; children: React.ReactNode }> = ({ head, line, note, children }) => (
  <>
    <div style={{ position: 'absolute', top: 60, left: 0, right: 0 }}><Title size={48} color={C.gold}>{head}</Title><div style={{ height: 12 }} /><Title size={40} color={C.dim}>{line}</Title><div style={{ height: 10 }} /><Note>{note}</Note></div>
    {children}
  </>
);
const Netmask = () => (
  <Case head="CVE-2021-28918　netmask（JavaScript の 部品）" line={<>頭に 0 が 付いた 番地を <span style={{ color: C.red }}>読み違えて、確かめを すり抜けられた</span></>} note="1.0.6 以下の 版。CWE-1389 の 実例として、MITRE が 挙げている">
    <CvssCard score="9.1" sev="Critical" at={useAt()} chips={[['AV:N', 'ネットの 向こうから'], ['PR:N', 'ログインは いらない'], ['C:H I:H', '読み書きの 影響が 大']]} />
  </Case>
);
const Python = () => (
  <Case head="CVE-2021-29921　Python の ipaddress" line={<>3.9.5 からは、<span style={{ color: GREEN }}>頭に 0 が 付いた 番地は エラー</span></>} note="3.8.0〜3.8.11 と、3.9.0〜3.9.4。これも、CWE-1389 の 実例">
    <CvssCard score="9.8" sev="Critical" at={useAt()} chips={[['AV:N', 'ネットの 向こうから'], ['PR:N', 'ログインは いらない'], ['C:H I:H A:H', '影響は 3 つとも 大']]} />
  </Case>
);

const J3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const pin = ramp(f, at(0.4), 10);
  return (
    <Center gap={10}>
      <Caps items={[[0, '行き先を 読むのは、1 回だけ', C.gold], [at(0.36), '🐙 タコが 読んで、地図に 印を 付ける', C.text], [at(0.6), '💂 門番は、その 印を 見る', C.text], [at(0.7), '「10 番地は、だめです」', GREEN]]} />
      <svg width={1600} height={600} viewBox="0 0 1600 600">
        <rect x={470} y={110} width={660} height={400} rx={16} fill="#f3e7c4" stroke="#b8963e" strokeWidth={8} />
        <path d="M500 420 L1100 420 M800 130 L800 490" stroke="#cbb277" strokeWidth={26} />
        {([[640, 270, '10'], [960, 270, '12']] as const).map(([x, y, n]) => <g key={n}><rect x={x - 75} y={y - 60} width={150} height={110} rx={10} fill={n === '10' ? '#a3324a' : '#4a6a8f'} /><T x={x} y={y + 20} size={64}>{n}</T></g>)}
        <g opacity={pin}><T x={640} y={205 - (1 - pin) * 60} size={90}>📍</T></g>
        <T x={240} y={380} size={170}>🐙</T><g opacity={1 - 0.6 * pin}><rect x={150} y={110} width={180} height={90} rx={10} fill="#fff" /><T x={240} y={176} size={60} fill={INK}>012</T></g>
        <T x={1370} y={380} size={170}>💂</T><g opacity={ramp(f, at(0.68))}><T x={1370} y={190} size={100}>✋</T></g>
        <T x={240} y={470} size={40}>読む</T><T x={1370} y={470} size={40}>確かめる</T>
      </svg>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [10], at: at(0.14) }, { lines: [11, 12], at: at(0.48) }, { lines: [13], at: at(0.68) }]} fontSize={36} width={1760} />
      <Caps items={[[at(0.14), '10　読むのは、ここだけ（012 → 10）', GREEN], [at(0.48), '11　読んだ 後の 番地で、確かめる', C.gold], [at(0.68), '13　元の 字ではなく、確かめた 番地に つなぐ', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return <Center gap={36}><Title size={50} color={GREEN}>直した 後</Title><Log rows={[['外の 宿の ページ', OK.inn, true, at(0.2)], ['社内（10）', OK.plain, false, at(0.5)], ['社内（012）', OK.octal, false, at(0.62)]]} /></Center>;
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(760), padding: '30px 20px' };
  return (
    <Center gap={40}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>これでも 直る？</Title></Row>
      <Pop d={at(0.12)}><Card color={C.gold} style={box(1560)}><Title size={42} color={C.dim}>読み方は 直さずに、1 つだけ 足す</Title><div style={{ height: 18 }} /><Title size={60} color={C.gold}>「頭が 0 の 番地は、断る」</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.56)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　これで 直る</Title></Card></Pop>
        <Pop d={at(0.68)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ 開いてしまう</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={60} color={C.red}>B　まだ 開いてしまう</Title>
      <Pop d={at(0.12)}><Card color={C.gold} style={{ ...box(1720), padding: '24px 10px' }}><Row gap={36}><Mono size={62} color={C.dim}>{HALF.plain.host}</Mono><Title size={62} color={C.fire}>＝</Title><Mono size={62} color={C.gold}>{HALF.one.host}</Mono></Row><div style={{ height: 12 }} /><Title size={36} color={C.dim}>10 × 256 × 256 × 256 ＋ 5</Title></Card></Pop>
      <Log rows={[['頭が 0', HALF.octal, false, at(0.3)], ['1 つの 大きな 数', HALF.one, false, at(0.66)]]} />
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Title size={50}>どれも、同じ <span style={{ color: C.red }}>10 番地</span></Title></Pop>
      <Row gap={26}>{['012.0.0.5', '0xa.0.0.5', '167772165', '10.5'].map((h, i) => <Pop key={h} d={at(0.04 + i * 0.07)}><Card color={C.red} style={{ ...box(400), padding: '26px 10px' }}><Mono size={46} color={C.gold}>{h}</Mono></Card></Pop>)}</Row>
      <Pop d={at(0.36)}><Card color={GREEN} style={box(1400)}><Title size={50}>読んだ <span style={{ color: GREEN }}>後の</span> 番地で、確かめる</Title></Card></Pop>
      <Pop d={at(0.6)}><Card color={GREEN} style={box(1400)}><Title size={50}>つないで よい 相手だけを、<span style={{ color: GREEN }}>先に 決めておく</span></Title></Card></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={C.gold} style={box(1500)}><Title size={58}>同じ 字を、<span style={{ color: C.gold }}>2 か所で 別々に</span> 読まない</Title></Card></Pop>
      <Pop d={at(0.44)}><Card color={GREEN} style={box(1500)}><Title size={58}>1 回 読んで、<span style={{ color: GREEN }}>確かめて、それを 使う</span></Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-1389', '基数の 違う 数の、読み違え'], ['CWE-918', 'SSRF（代わりに 取りに 行かせる）'], ['ASVS V1.5.3', '読む 部品どうしで、読み方を そろえる']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="タコのタクシー" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab138_octopus_taxi" />,
  code: Code,
  log: LogScene,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  netmask: Netmask,
  python: Python,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab138_octopus_taxi" at={useAt()} />,
};
