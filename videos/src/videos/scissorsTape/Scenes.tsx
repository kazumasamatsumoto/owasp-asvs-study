import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab132.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const INK = '#222';
const DARK_RED = '#d9103a';
const BLUE = '#7dd3fc';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const n = (x: number) => x.toLocaleString('en-US');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][] }> = ({ items }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 60 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={46} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** ぐるぐる回る「待っています」 */
const Spin: React.FC<{ size?: number; color?: string }> = ({ size = 70, color = '#94a3b8' }) => {
  const f = useCurrentFrame();
  return <svg width={size} height={size} viewBox="0 0 100 100" style={{ transform: `rotate(${f * 9}deg)`, display: 'block', margin: '0 auto' }}><circle cx={50} cy={50} r={38} fill="none" stroke={color} strokeWidth={13} strokeDasharray="170 70" strokeLinecap="round" /></svg>;
};
/** スマホの画面 */
const Phone: React.FC<{ button: string; color: string; pressed: boolean; done?: string; w?: number }> = ({ button, color, pressed, done, w = 270 }) => (
  <div style={{ width: w, height: 430, boxSizing: 'border-box', background: '#fff', border: '12px solid #111827', outline: '3px solid #64748b', borderRadius: 40, padding: '26px 16px', fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center' }}>
    <div style={{ fontSize: 28 }}>🍚 食堂</div>
    <div style={{ fontSize: 48, marginTop: 8 }}>{REC.price} 円</div>
    <div style={{ fontSize: 34, background: color, color: '#fff', borderRadius: 14, padding: '14px 0', marginTop: 20, transform: pressed ? 'scale(0.93)' : 'none', outline: pressed ? `7px solid ${C.gold}` : 'none' }}>{button}</div>
    <div style={{ marginTop: 28, opacity: pressed ? 1 : 0 }}>{done ? <div style={{ fontSize: 34, color: '#15803d' }}>✓ 完了<br />{done}</div> : <><Spin /><div style={{ fontSize: 24, color: '#555', marginTop: 8 }}>お待ちください</div></>}</div>
  </div>
);
/** 太郎さんの後ろの 180 人。1 マスが 1 人 */
const Line180: React.FC<{ grid: string; from: number; to: number; cols?: number; cell?: number }> = ({ grid, from, to, cols = 20, cell = 38 }) => {
  const f = useCurrentFrame();
  const people = [...grid].slice(REC.before);
  const k = Math.floor(interpolate(f, [from, to], [0, people.length], clamp));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${cell}px)`, gap: 5 }}>
      {people.map((c, i) => <div key={i} style={{ width: cell, height: cell * 0.82, borderRadius: 7, background: i >= k ? '#2a2a3a' : c === 'x' ? C.red : '#22a35a', color: '#fff', fontFamily: sans, fontWeight: 900, fontSize: cell * 0.55, textAlign: 'center', lineHeight: `${cell * 0.82}px` }}>{i >= k ? '' : c === 'x' ? '×' : '✓'}</div>)}
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const press = f >= at(0.42);
  return (
    <Center gap={26}>
      <Pop><Title size={46}>昼の 食堂　<span style={{ color: C.gold }}>12:05</span></Title></Pop>
      <Row gap={60}>
        <Pop d={4}><div style={{ textAlign: 'center' }}><Row gap={24}><Phone button="払う" color="#2563eb" pressed={press} /><Phone button="取り消す" color="#64748b" pressed={press} /></Row><div style={{ height: 14 }} /><Title size={36} color={C.gold}>👦 太郎さんの 2 台の スマホ</Title></div></Pop>
        <Pop d={at(0.58)}>
          <div style={{ textAlign: 'center' }}>
            <Line180 grid={BAD.grid} from={at(0.62)} to={at(0.88)} />
            <div style={{ height: 18 }} />
            <Title size={66} color={C.red}>後ろの {BAD.mealUnpaid} 人が 払えない</Title>
          </div>
        </Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録（人も お店も アプリも 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const item = (icon: string, what: string, time: string, d: number) => (
    <Pop d={d}><Card color={C.red} style={{ ...box(660, 330), display: 'flex', flexDirection: 'column', justifyContent: 'center' }}><Title size={90}>{icon}</Title><Title size={44}>{time}　{what}</Title><div style={{ height: 12 }} /><Title size={50} color={C.red}>× 払えない</Title></Card></Pop>
  );
  return (
    <Center gap={38}>
      <Pop><Title size={50}>👧 花子さんの 1 日</Title></Pop>
      <Row gap={50}>{item('🍚', BAD.hanako[0].what, BAD.hanako[0].at.slice(0, 5), 2)}{item('🚌', BAD.hanako[1].what, BAD.hanako[1].at.slice(0, 5), at(0.1))}</Row>
      <Pop d={at(0.54)}><Title size={52} color={C.gold}>盗まれた お金は 0 円</Title></Pop>
      <Pop d={at(0.78)}><Sticker>CWE-833</Sticker></Pop>
    </Center>
  );
};

/** テープの絵 */
const Tape: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M 0 -50 L 92 -50 L 92 -34 L 0 -34 Z" fill="#fde68a" stroke="#b45309" strokeWidth={3} />
    <circle r={50} fill="#fbbf24" stroke="#b45309" strokeWidth={5} />
    <circle r={25} fill={C.bg} stroke="#b45309" strokeWidth={5} />
  </g>
);
const T: React.FC<{ x: number; y: number; size: number; fill?: string; o?: number; children: React.ReactNode }> = ({ x, y, size, fill = C.text, o = 1, children }) => <text x={x} y={y} textAnchor="middle" fontSize={size} fill={fill} opacity={o} fontFamily={sans} fontWeight={900}>{children}</text>;
/** 工作の机。scissors と tape は 0（机の上）→ 1（手の中）。toTaro は、テープも太郎さんが取るとき */
const Desk: React.FC<{ scissors: number; tape: number; toTaro?: boolean; wantT?: number; wantH?: number; queue?: number; wantHText?: string }> = ({ scissors, tape, toTaro, wantT = 0, wantH = 0, queue = 0, wantHText = '✂️ まだかな' }) => {
  const mix = (a: number, b: number, k: number) => a + (b - a) * k;
  return (
    <svg width={1700} height={600} viewBox="0 0 1700 600">
      <rect x={430} y={300} width={640} height={40} rx={10} fill="#b7791f" />
      <rect x={480} y={340} width={34} height={190} fill="#8a5a16" />
      <rect x={986} y={340} width={34} height={190} fill="#8a5a16" />
      <T x={240} y={420} size={230}>👦</T>
      <T x={240} y={510} size={44}>太郎さん</T>
      <T x={1260} y={420} size={230}>👧</T>
      <T x={1260} y={510} size={44}>花子さん</T>
      <T x={mix(640, 400, scissors)} y={mix(285, 330, scissors)} size={120}>✂️</T>
      <Tape x={toTaro ? mix(850, 480, tape) : mix(850, 1090, tape)} y={mix(245, toTaro ? 210 : 290, tape)} />
      {[[wantT, 240, '🟡 テープ まだかな'], [wantH, 1260, wantHText]].map(([o, x, t]) => (
        <g key={x as number} opacity={o as number}>
          <rect x={(x as number) - 215} y={54} width={430} height={92} rx={46} fill="#fff" />
          <path d={`M ${(x as number) - 20} 144 L ${x as number} 180 L ${(x as number) + 20} 144 Z`} fill="#fff" />
          <T x={x as number} y={117} size={42} fill={INK}>{t}</T>
        </g>
      ))}
      {['🧒', '👧🏻', '👦🏻'].map((e, i) => <T key={e} x={1452 + i * 90} y={390 + i * 8} size={104} o={interpolate(queue, [i / 3, (i + 1) / 3], [0, 1], clamp)}>{e}</T>)}
      <T x={1540} y={470} size={32} fill={C.fire} o={queue}>✂️ 待ちの 列</T>
    </svg>
  );
};
const ramp = (f: number, a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], clamp);
const J1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={20}>
      <Pop><Title size={50}>工作には、<span style={{ color: C.gold }}>はさみと テープの 両方</span>が 要る</Title></Pop>
      <Desk scissors={ramp(f, at(0.34))} wantT={ramp(f, at(0.48), 8)} tape={ramp(f, at(0.66))} wantH={ramp(f, at(0.8), 8)} />
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={20}>
      <Caps items={[[0, '使い終わるまで 手放さない', C.gold], [at(0.3), 'だから、ずっと 待つ', C.red], [at(0.76), '机 ぜんぶが 止まる', C.red]]} />
      <Desk scissors={1} tape={1} wantT={1} wantH={1} queue={ramp(f, at(0.5), 24)} />
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={40}><Card style={box(700)}><Title size={44}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(800)}><Title size={44}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={28}>
      {row('✂️ はさみ と 🟡 テープ', '🔒 口座の 鍵', 2)}
      <Pop d={at(0.22)}><Title size={40} color={C.dim}>送っている 間に、ほかの 人が 残高を 変えないように</Title></Pop>
      {row('⏳ 1 つずつ 持って 待つ', '互いに 相手を 待つ', at(0.52))}
      <Pop d={at(0.76)}><Title size={72} color={C.red}>デッドロック　CWE-833</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.14) }, { lines: [7], at: at(0.38) }, { lines: [8], at: at(0.5) }]} fontSize={38} width={1700} />
      <Caps items={[[at(0.15), '6　出す 人の 口座に 🔒', C.gold], [at(0.39), '7　残高を 確かめる', C.text], [at(0.51), '8　受け取る 人の 口座にも 🔒', C.gold], [at(0.78), 'いつも「出す 人が 先」。順番は 同じに 見える', C.fire]]} />
    </Center>
  );
};
/** 2 つの処理と、2 つの口座の鍵。実線は持っている、点線は待っている */
const Knot: React.FC<{ hold: number; wait: number }> = ({ hold, wait }) => {
  const f = useCurrentFrame();
  const node = (x: number, y: number, a: string, b: string, color: string) => (
    <g>
      <rect x={x - 250} y={y - 72} width={500} height={144} rx={22} fill={C.panel} stroke={color} strokeWidth={5} />
      <T x={x} y={y - 6} size={44}>{a}</T>
      <T x={x} y={y + 46} size={30} fill={C.dim}>{b}</T>
    </g>
  );
  const dash = { strokeDasharray: '20 16', strokeDashoffset: -f * 1.5 };
  return (
    <svg width={1600} height={540} viewBox="0 0 1600 540">
      <defs>{[['ha', C.gold], ['hb', C.red]].map(([id, c]) => <marker key={id} id={id} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5} markerHeight={5} orient="auto"><path d="M0 0 L10 5 L0 10 z" fill={c} /></marker>)}</defs>
      {node(290, 90, '「払う」', '太郎さん → 食堂', '#2563eb')}
      {node(290, 440, '「取り消す」', '食堂 → 太郎さん', '#94a3b8')}
      {node(1310, 90, '🔒 太郎さんの 口座', `番号 ${REC.taro}`, C.line)}
      {node(1310, 440, '🔒 食堂の 口座', `番号 ${REC.shop}`, C.line)}
      <g opacity={hold}>
        <line x1={550} y1={76} x2={1046} y2={76} stroke={C.gold} strokeWidth={9} markerEnd="url(#ha)" />
        <line x1={550} y1={454} x2={1046} y2={454} stroke={C.gold} strokeWidth={9} markerEnd="url(#ha)" />
        <T x={800} y={56} size={34} fill={C.gold}>持っている</T>
        <T x={800} y={506} size={34} fill={C.gold}>持っている</T>
      </g>
      <g opacity={wait}>
        <line x1={550} y1={124} x2={1050} y2={384} stroke={C.red} strokeWidth={8} {...dash} markerEnd="url(#hb)" />
        <line x1={550} y1={406} x2={1050} y2={146} stroke={C.red} strokeWidth={8} {...dash} markerEnd="url(#hb)" />
        <rect x={680} y={232} width={240} height={66} rx={33} fill={C.bg} />
        <T x={800} y={278} size={38} fill={C.red}>待っている</T>
      </g>
    </svg>
  );
};
const Log = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={24}>
      <Pop><Knot hold={ramp(f, at(0.52), 10)} wait={ramp(f, at(0.66), 10)} /></Pop>
      <Caps items={[[at(0.04), '「払う」の 出す 人は 太郎さん', C.text], [at(0.26), '「取り消す」の 出す 人は 食堂。順番が 逆', C.fire], [at(0.66), '相手の 鍵を 待つ', C.red], [at(0.82), `終わった 時刻：${BAD.taro.map((e) => e.done ?? 'なし').join('・')}（どちらも 終わらない）`, C.red]]} />
    </Center>
  );
};
const All = () => {
  const at = useAt();
  const chip = (t: string, sub: string, color: string, d: number) => <Pop d={d}><Card color={color} style={{ ...box(430), padding: '18px 10px' }}><Title size={36}>🔒 {t}</Title><Title size={28} color={color}>{sub}</Title></Card></Pop>;
  const arrow = (d: number) => <Pop d={d}><Title size={30} color={C.red}>待つ<br />→</Title></Pop>;
  return (
    <Center gap={26}>
      <Row gap={20}>
        {chip('花子さんの 口座', '花子さんが かけた', C.gold, at(0.04))}{arrow(at(0.18))}
        {chip('食堂の 口座', '「取り消す」が 持ったまま', C.red, 2)}{arrow(4)}
        {chip('太郎さんの 口座', '「払う」が 持ったまま', C.red, 4)}
      </Row>
      <Pop d={at(0.48)}><Line180 grid={BAD.grid} from={at(0.5)} to={at(0.76)} cols={30} cell={42} /></Pop>
      <Row gap={34}>
        <Pop d={at(0.72)}><Card color={C.red} style={{ ...box(560), padding: '16px 14px' }}><Title size={32} color={C.dim}>🍚 昼ごはんを 払えない</Title><Title size={70} color={C.red}>{BAD.mealUnpaid} 人</Title></Card></Pop>
        <Pop d={at(0.8)}><Card color={C.red} style={{ ...box(560), padding: '16px 14px' }}><Title size={32} color={C.dim}>🚌 帰りの バスに 乗れない</Title><Title size={70} color={C.red}>{BAD.busUnpaid} 人</Title></Card></Pop>
      </Row>
      <Note>太郎さんより 前の {REC.before} 人は 払えた。太郎さんが 押さない 日は、払えない 人は {REC.calmUnpaid} 人</Note>
    </Center>
  );
};

const Gitea = () => (
  <>
    <div style={{ position: 'absolute', top: 80, left: 0, right: 0 }}><Title size={46} color={C.gold}>CVE-2020-13246　Gitea</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>リポジトリの 持ち主を 別の 組織に 移すと、サーバーが 固まる</Title></div>
    <CvssCard score="7.5" sev="High" at={useAt()} chips={[['AV:N', 'ネットから 届く'], ['C:N', '中身は 読まれない'], ['A:H', '使えなくなる']]} />
    <div style={{ position: 'absolute', bottom: 308, left: 0, right: 0 }}><Note>1.11.5 までの 版。NVD の 分類は CWE-667（鍵の 扱いの 誤り。CWE-833 の 親）</Note></div>
  </>
);
const Nezha = () => {
  const at = useAt();
  const col = (name: string, a: string, b: string, d: number) => <Pop d={d}><Card color={C.fire} style={box(620)}><Title size={42}>{name}</Title><div style={{ height: 18 }} /><Title size={48} color={C.gold}>1　🔒 {a}</Title><Title size={48} color={C.dim}>2　🔒 {b}</Title></Card></Pop>;
  return (
    <Center gap={36}>
      <Pop><Title size={48} color={C.gold}>CVE-2026-105112　Nezha（サーバーの 見張り役）</Title></Pop>
      <Row gap={60}>
        {col('グループを 変える 処理', '鍵 A', '鍵 B', at(0.36))}
        <Pop d={at(0.46)}><Title size={60} color={C.red}>逆</Title></Pop>
        {col('グループを 消す 処理', '鍵 B', '鍵 A', at(0.4))}
      </Row>
      <Pop d={at(0.68)}><Title size={54} color={C.red}>🔕 再起動するまで、警報が 届かない</Title></Pop>
      <Note>1.8.0 から 2.3.13 より 前の 版。管理者で ない 利用者でも 起こせる。鍵の 名前は、説明の ために つけた もの</Note>
    </Center>
  );
};

const J3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={20}>
      <Caps items={[[0, '机に 戻ろう', C.text], [at(0.24), '決まり：必ず、はさみから 取る', GREEN], [at(0.72), '1 つずつ 持って 待ち合う ことは ない', GREEN]]} />
      <Desk scissors={ramp(f, at(0.3))} tape={ramp(f, at(0.62))} toTaro wantH={ramp(f, at(0.44), 8)} wantHText="手ぶらで 待つ" />
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  const line = (what: string, d: number) => <Pop d={d}><Card color={GREEN} style={{ ...box(780), padding: '14px 20px' }}><Title size={36}>「{what}」 <span style={{ color: GREEN }}>食堂（{REC.shop}）</span> → 太郎さん（{REC.taro}）</Title></Card></Pop>;
  return (
    <Center gap={14}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.12) }, { lines: [9, 10], at: at(0.62) }]} fontSize={27} width={1640} />
      <Row gap={36}>{line('払う', at(0.62))}{line('取り消す', at(0.72))}</Row>
      <Note>鍵を かける 順番。6・7 行目は、自分に 送ると 自分の 鍵を 待ち続けるので、先に 断る</Note>
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const press = f >= at(0.08);
  const [a, b] = OK.taro.map((e) => e.done as string);
  return (
    <Center gap={26}>
      <Pop><Title size={46}>もう 1 度、同時に 押す</Title></Pop>
      <Row gap={60}>
        <Pop d={4}><Row gap={24}><Phone button="払う" color="#2563eb" pressed={press} done={f >= at(0.4) ? a : undefined} /><Phone button="取り消す" color="#64748b" pressed={press} done={f >= at(0.5) ? b : undefined} /></Row></Pop>
        <Pop d={at(0.66)}>
          <div style={{ textAlign: 'center' }}>
            <Line180 grid={OK.grid} from={at(0.68)} to={at(0.86)} />
            <div style={{ height: 18 }} />
            <Title size={60} color={GREEN}>払えない 人　{OK.mealUnpaid} 人</Title>
          </div>
        </Pop>
      </Row>
      <Note>いちばん 待った お客さんで {OK.mealSlowest} 秒。夕方の バスも、全員 払えた</Note>
    </Center>
  );
};

const Quiz = () => {
  const at = useAt();
  const w = { ...box(760), padding: '30px 20px' };
  return (
    <Center gap={36}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>これでも 直る？</Title></Row>
      <Pop d={at(0.08)}><Card color={C.gold} style={box(1560)}><Title size={42} color={C.dim}>順番は「出す 人が 先」の まま</Title><div style={{ height: 10 }} /><Title size={50} color={C.gold}>3 秒 待って だめなら、手放して やり直す</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.56)}><Card style={w}><Title size={46}><span style={{ color: C.gold }}>A</span>　必ず 動く</Title></Card></Pop>
        <Pop d={at(0.68)}><Card style={w}><Title size={46}><span style={{ color: C.gold }}>B</span>　ずっと やり直す ことが ある</Title></Card></Pop>
      </Row>
    </Center>
  );
};
/** 同じ拍子で「取る → 待つ → 手放す」をくり返す 2 人 */
const Beat: React.FC<{ name: string; first: string; d: number }> = ({ name, first, d }) => {
  const f = useCurrentFrame();
  const now = Math.floor(Math.max(0, f - d) / 13) % 3;
  return (
    <Row gap={20}>
      <div style={{ width: 230 }}><Title size={38}>{name}</Title></div>
      {[`🔒 ${first}を 取る`, '⏳ 3 秒 待つ', '👐 手放す'].map((t, i) => <Card key={t} color={i === now ? C.red : C.line} style={{ ...box(400), padding: '16px 8px', opacity: i === now ? 1 : 0.4 }}><Title size={36}>{t}</Title></Card>)}
    </Row>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Title size={60} color={C.red}>B　ずっと やり直す ことが ある</Title>
      <Pop d={at(0.12)}><div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}><Beat name="払う" first="太郎さん" d={at(0.14)} /><Beat name="取り消す" first="食堂" d={at(0.14)} /></div></Pop>
      <Row gap={36}>
        <Pop d={at(0.54)}><Card color={C.red} style={{ ...box(620), padding: '16px 14px' }}><Title size={32} color={C.dim}>1 時間で やり直した 回数</Title><Title size={74} color={C.red}>{n(HALF.pairRetries / 2)} 回ずつ</Title></Card></Pop>
        <Pop d={at(0.8)}><Card color={C.red} style={{ ...box(620), padding: '16px 14px' }}><Title size={32} color={C.dim}>送れた 回数</Title><Title size={74} color={C.red}>{HALF.pair.filter((e) => e.done !== null).length} 回</Title></Card></Pop>
      </Row>
      <Note>2 人だけで、拍子を そろえた 記録。昼の 列では、花子さんが 間に 入って、1 分後に ほどけた</Note>
    </Center>
  );
};
const Db = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={50}>
        <Pop><Card color={GREEN} style={{ ...box(800, 370), display: 'flex', flexDirection: 'column', justifyContent: 'center' }}><Title size={80}>🗄️</Title><Title size={44}>データベースの 鍵</Title><div style={{ height: 18 }} /><Title size={38} color={GREEN}>待ち合いを 見つけて<br />片方を 取り消す</Title></Card></Pop>
        <Pop d={at(0.42)}><Card color={C.red} style={{ ...box(800, 370), display: 'flex', flexDirection: 'column', justifyContent: 'center' }}><Title size={80}>🧑‍💻</Title><Title size={44}>アプリが 作った 鍵</Title><div style={{ height: 18 }} /><Title size={38} color={C.red}>だれも 見つけて くれない</Title></Card></Pop>
      </Row>
      <Pop d={at(0.8)}><Title size={56} color={C.gold}>だから、順番で 防ぐ</Title></Pop>
      <Note>PostgreSQL の 文書も「いちばんの 守りは、いつも 同じ 順番で 鍵を 取る こと」</Note>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><Title size={64}>鍵を 2 つ 取るなら、<br /><span style={{ color: GREEN }}>だれが 呼んでも 同じ 順番で</span></Title></Pop>
      <Pop d={at(0.6)}><Title size={54} color={C.gold}>「出す 人が 先」は、送り合うと 逆に なる</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-833', 'デッドロック'], ['CAPEC-25', 'わざと 起こす デッドロック'], ['ASVS V15.4.3', '鍵の 使い方を そろえて、止まらない']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="はさみとテープ" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab132_scissors_and_tape" />,
  code: Code,
  log: Log,
  all: All,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  gitea: Gitea,
  nezha: Nezha,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  db: Db,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab132_scissors_and_tape" at={useAt()} />,
};
