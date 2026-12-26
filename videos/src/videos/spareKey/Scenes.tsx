import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab142.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const BLUE = '#7c9cff';
const yen = (n: number) => `${n.toLocaleString('en-US')} 円`;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const ramp = (f: number, a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], clamp);

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 48 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 68 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** 鍵の絵。金庫は金色、物置は青 */
const Key: React.FC<{ color: string; w?: number }> = ({ color, w = 220 }) => (
  <svg width={w} height={w * 0.45} viewBox="0 0 220 100">
    <circle cx={50} cy={50} r={34} fill="none" stroke={color} strokeWidth={18} />
    <rect x={84} y={41} width={122} height={18} rx={6} fill={color} />
    <rect x={150} y={55} width={16} height={30} rx={4} fill={color} />
    <rect x={182} y={55} width={16} height={24} rx={4} fill={color} />
  </svg>
);
const ROLES: [string, string, string][] = [['👑', REC.labels.owner, '全部 できる'], ['💰', REC.labels.treasurer, 'お金を 払う'], ['📨', REC.labels.helper, '人を 招待する'], ['🏠', REC.labels.member, 'お知らせを 見る']];

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const left = Math.round(interpolate(f, [at(0.18), at(0.42)], [REC.fund, BAD.fund_after], clamp));
  const gone = left === 0;
  return (
    <Center gap={34}>
      <Caps size={56} items={[[0, '町内会の 積立金が…', C.text], [at(0.42), '386 万円が、0 円に なった', C.red]]} />
      <Row gap={60}>
        <div style={{ width: 820, background: '#f3f5fa', borderRadius: 26, overflow: 'hidden', boxShadow: '0 24px 60px #0008' }}>
          <div style={{ background: '#2c7a4b', padding: '20px 30px' }}><Title size={42}>🏘️ ひだまり町内会　積立金</Title></div>
          <div style={{ padding: '44px 34px' }}>
            <Title size={38} color="#667">のこり</Title>
            <Title size={108} color={gone ? '#d3123d' : '#222'}>{yen(left)}</Title>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
          <Pop d={at(0.48)}><Card style={{ ...box(720), padding: '28px 10px' }}><Title size={48}>🧑 太郎さん</Title><Title size={38} color={C.dim}>もちつき大会の 係</Title></Card></Pop>
          <Pop d={at(0.76)}><Card color={C.gold} style={{ ...box(720), padding: '28px 10px' }}><Title size={52} color={C.gold}>✉️ 招待メール 1 通だけ</Title></Card></Pop>
        </div>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（町内会も 人も お金も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const pick = f > at(0.72);
  return (
    <Center row gap={70}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {ROLES.map(([e, n, t], i) => (
          <Card key={n} color={i === 2 ? BLUE : i === 0 && pick ? C.red : C.line} style={{ width: 700, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 26, padding: '22px 34px' }}>
            <span style={{ fontSize: 58 }}>{e}</span><Title size={48} color={i === 2 ? BLUE : i === 0 && pick ? C.red : C.text}>{n}</Title><Title size={34} color={C.dim}>{t}</Title>
            {i === 2 ? <Title size={34} color={BLUE}>← 太郎さん</Title> : null}
          </Card>
        ))}
      </div>
      <Pop d={at(0.42)}>
        <div style={{ width: 880, background: '#f3f5fa', borderRadius: 26, overflow: 'hidden', boxShadow: '0 24px 60px #0008' }}>
          <div style={{ background: '#2c7a4b', padding: '20px 30px' }}><Title size={42}>✉️ 仲間を 招待する</Title></div>
          <div style={{ padding: '34px 44px', display: 'flex', flexDirection: 'column', gap: 18, fontFamily: sans, fontWeight: 900, color: '#222', fontSize: 40 }}>
            <div style={{ fontSize: 30, color: '#667' }}>招待する 人</div>
            <div style={{ border: '3px solid #aab', borderRadius: 14, padding: '16px 24px', background: '#fff' }}>太郎さんの 2 つ目の アドレス</div>
            <div style={{ fontSize: 30, color: '#667' }}>役</div>
            <div style={{ border: `4px solid ${pick ? '#d3123d' : '#aab'}`, borderRadius: 14, padding: '16px 24px', background: '#fff', color: pick ? '#d3123d' : '#222', display: 'flex', justifyContent: 'space-between' }}><span>{pick ? '👑 代表' : '🏠 会員'}</span><span>▼</span></div>
            <div style={{ background: '#2c7a4b', color: '#fff', textAlign: 'center', borderRadius: 14, padding: '16px 0' }}>招待メールを 送る</div>
          </div>
        </div>
      </Pop>
    </Center>
  );
};

/** 物置と金庫 */
const Place: React.FC<{ e: string; t: string; color: string }> = ({ e, t, color }) => <Card color={color} style={{ ...box(430), padding: '22px 10px' }}><div style={{ fontSize: 130, lineHeight: 1.15 }}>{e}</div><Title size={44} color={color}>{t}</Title></Card>;
const J1 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Caps items={[[0, '太郎さんが 預かったのは、物置の 鍵 1 本', C.text], [at(0.55), '「手伝う人が 増えたら、合鍵を 作っても いいよ」', C.gold]]} />
      <Row gap={70}>
        <Pop><div style={{ textAlign: 'center' }}><div style={{ fontSize: 200, lineHeight: 1.1 }}>🧑</div><Title size={44}>太郎さん</Title></div></Pop>
        <Pop d={at(0.2)}><Key color={BLUE} w={320} /></Pop>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <Pop d={at(0.26)}><Place e="🛖" t="物置　⭕ 開く" color={BLUE} /></Pop>
          <Pop d={at(0.36)}><Place e="🏦" t="金庫　✕ 開かない" color={C.dim} /></Pop>
        </div>
      </Row>
    </Center>
  );
};
/** 合鍵屋さんの注文票 */
const Order: React.FC<{ rows: [string, React.ReactNode][]; stamp?: React.ReactNode; stampAt?: number; stampColor?: string }> = ({ rows, stamp, stampAt = 0, stampColor = '#d3123d' }) => (
  <div style={{ position: 'relative', width: 740, background: '#fbf6e6', borderRadius: 12, padding: '34px 44px', boxSizing: 'border-box', boxShadow: '0 24px 60px #0008' }}>
    <Title size={46} color="#5a4020">合鍵の 注文票</Title>
    {rows.map(([k, v]) => <div key={k} style={{ marginTop: 26, borderBottom: '3px solid #c9b98a', paddingBottom: 10 }}><div style={{ fontFamily: sans, fontWeight: 900, fontSize: 28, color: '#8a7a50' }}>{k}</div><div style={{ fontFamily: sans, fontWeight: 900, fontSize: 46, color: '#222' }}>{v}</div></div>)}
    {stamp ? <Pop d={stampAt} style={{ position: 'absolute', right: -50, bottom: -46 }}><div style={{ border: `8px solid ${stampColor}`, color: stampColor, background: '#fbf6e6', borderRadius: 18, fontFamily: sans, fontWeight: 900, fontSize: 46, padding: '10px 26px', rotate: '-7deg' }}>{stamp}</div></Pop> : null}
  </div>
);
const J2 = () => {
  const at = useAt();
  return (
    <Center row gap={120}>
      <Order rows={[['作る 人', '太郎さん'], ['どこの 鍵', <span key="k" style={{ color: '#d3123d' }}>金庫</span>]]} stamp="受け付けました" stampAt={at(0.66)} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 34, alignItems: 'center' }}>
        <Pop d={at(0.32)}><Card color={GREEN} style={{ ...box(780), padding: '24px 10px' }}><Title size={42} color={GREEN}>✅ 合鍵を 作ってよい 人か</Title></Card></Pop>
        <Pop d={at(0.5)}><Card color={C.red} style={{ ...box(780), padding: '24px 10px' }}><Title size={42} color={C.red}>❓ どこの 鍵を 作るのか</Title><Title size={34} color={C.dim}>だれも 見ていない</Title></Card></Pop>
        <Pop d={at(0.76)}><Row gap={30}><Key color={C.gold} w={320} /><Title size={50} color={C.gold}>金庫の 鍵</Title></Row></Pop>
      </div>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: React.ReactNode, b: React.ReactNode, d: number, c: string) => (
    <Pop d={d}><Card color={c} style={{ width: 1560, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '26px 40px' }}><div style={{ flex: 1 }}><Title size={46}>{a}</Title></div><Title size={56} color={C.fire}>＝</Title><div style={{ flex: 1, textAlign: 'center' }}><Title size={46} color={c}>{b}</Title></div></Card></Pop>
  );
  return (
    <Center gap={30}>
      {row('🔑 鍵', 'アプリの 役（係・代表 など）', at(0.03), BLUE)}
      {row('🏪 合鍵を 作る', '仲間を 招待する', at(0.16), BLUE)}
      {row('🏦 金庫の 合鍵', '自分には 無い 力を、渡せる', at(0.34), C.red)}
      <Pop d={at(0.66)}><Title size={54} color={C.red}>権限の 割り当ての 間違い　CWE-266</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [8, 9], at: at(0.14) }, { lines: [10], at: at(0.42) }]} fontSize={36} width={1780} />
      <Caps items={[[at(0.14), '8　招待して よい 人か、を 見る', GREEN], [at(0.42), '10　もう、仲間に 入れている', C.gold], [at(0.68), 'role（渡す 役）は、だれも 見ていない', C.red]]} />
    </Center>
  );
};
type Rec = { call: string; status: number; message: string };
/** 1 回の呼び出しと、返ってきた返事 */
const Call: React.FC<{ r: Rec; who: string; d: number; color: string }> = ({ r, who, d, color }) => (
  <Pop d={d}><Card color={color} style={{ width: 1680, boxSizing: 'border-box', padding: '14px 38px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><Title size={36} color={C.dim}>{who}</Title><Mono size={40}>{r.call}</Mono></div>
    <div style={{ height: 8 }} />
    <div style={{ display: 'flex', gap: 30, alignItems: 'center' }}><Mono size={56} color={color}>{r.status}</Mono><Title size={42} color={color}>{r.message}</Title></div>
  </Card></Pop>
);
const LogScene = () => {
  const at = useAt();
  return (
    <Center gap={14}>
      <Call r={BAD.rows[0]} who="🧑 太郎さんが、自分で 払う" d={at(0.12)} color={C.dim} />
      <Call r={BAD.rows[1]} who="✉️ 「代表」を 招待する" d={at(0.4)} color={C.gold} />
      <Call r={BAD.rows[2]} who="👑 2 つ目の アドレスで 払う" d={at(0.6)} color={C.red} />
      <Pop d={at(0.82)}><Title size={44} color={C.red}>積立金の のこり　{yen(BAD.fund_after)}</Title></Pop>
    </Center>
  );
};
const Penpot = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={52} color={C.gold}>Penpot　CVE-2026-105688</Title></Pop>
      <Row gap={40}>
        <Pop d={at(0.26)}><Card color={BLUE} style={{ ...box(480), padding: '30px 10px' }}><div style={{ fontSize: 100, lineHeight: 1.15 }}>🧑‍💼</div><Title size={46} color={BLUE}>管理者</Title></Card></Pop>
        <Pop d={at(0.38)}><Title size={44} color={C.fire}>✉️ 招待 →</Title></Pop>
        <Pop d={at(0.42)}><Card color={C.red} style={{ ...box(480), padding: '30px 10px' }}><div style={{ fontSize: 100, lineHeight: 1.15 }}>👑</div><Title size={46} color={C.red}>オーナー</Title></Card></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.62)}><Card color={C.fire} style={{ ...box(700), padding: '22px 10px' }}><Title size={50} color={C.fire}>危険度 6.7 / 10</Title></Card></Pop>
        <Pop d={at(0.86)}><Card color={GREEN} style={{ ...box(700), padding: '22px 10px' }}><Title size={50} color={GREEN}>2.18.0 で 修正</Title></Card></Pop>
      </Row>
      <Note>2026-10-05 公開。CVSS 3.1 は GitHub の 評価（NVD に 掲載）。悪用の 報告は 書かれていない</Note>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  const w = { ...box(760), padding: '26px 10px' };
  return (
    <Center gap={22}>
      <Row gap={40}>
        <Pop d={at(0.04)}><Card color={GREEN} style={w}><Title size={46}>🔧 役を 変える</Title><div style={{ height: 14 }} /><Title size={46} color={GREEN}>✅ 上限を 確かめる</Title></Card></Pop>
        <Pop d={at(0.34)}><Card color={C.red} style={w}><Title size={46}>✉️ 招待する</Title><div style={{ height: 14 }} /><Title size={46} color={C.red}>✕ 確かめて いない</Title></Card></Pop>
      </Row>
      <Pop d={at(0.56)}><Title size={42} color={C.dim}>同じ 年に、同じ 間違い</Title></Pop>
      {([['Docmost', 'CVE-2026-52853', '5.2', 0.62], ['Dokploy', 'CVE-2026-45790', '8.0', 0.7]] as const).map(([n, c, s, d]) => (
        <Pop key={n} d={at(d)}><Card style={{ width: 1560, boxSizing: 'border-box', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '22px 44px' }}><Title size={46}>{n}</Title><Mono size={42} color={C.gold}>{c}</Mono><Title size={42} color={C.fire}>{s}</Title></Card></Pop>
      ))}
      <Note>どれも 直した 版が 出ている。点数は GitHub の 評価（NVD に 掲載）</Note>
    </Center>
  );
};

const J3 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop d={at(0.18)}><Card color={GREEN} style={{ ...box(1560), padding: '26px 20px' }}><Title size={50} color={GREEN}>作れるのは、いま 見せた 鍵の 合鍵だけ</Title></Card></Pop>
      <Row gap={90}>
        <Pop d={at(0.55)}><div style={{ textAlign: 'center' }}><div style={{ fontSize: 150, lineHeight: 1.1 }}>🧑</div><Key color={BLUE} w={260} /><Title size={40} color={BLUE}>見せた 鍵：物置</Title></div></Pop>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Pop d={at(0.62)}><Card color={C.red} style={{ width: 860, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '30px 44px' }}><Key color={C.gold} w={190} /><Title size={46} color={C.red}>金庫　✕ 作らない</Title></Card></Pop>
          <Pop d={at(0.74)}><Card color={GREEN} style={{ width: 860, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '30px 44px' }}><Key color={BLUE} w={190} /><Title size={46} color={GREEN}>物置　⭕ 作る</Title></Card></Pop>
        </div>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [10, 11], at: at(0.14) }, { lines: [10], at: at(0.36) }, { lines: [11], at: at(0.74) }]} fontSize={34} width={1780} />
      <Caps items={[[at(0.14), '足したのは、2 行', GREEN], [at(0.36), '10　渡す 役（代表 4） ＞ 自分の 役（係 2）', GREEN], [at(0.74), '11　上の 役なら、断る', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={50} color={GREEN}>直した 後の 記録</Title>
      <Call r={GOOD.rows[1]} who="✉️ 「代表」を 招待する" d={at(0.14)} color={GREEN} />
      <Pop d={at(0.42)}><Card color={GREEN} style={{ ...box(1680), padding: '24px 10px' }}><Title size={56} color={GREEN}>💰 積立金の のこり　{yen(GOOD.fund_after)}</Title></Card></Pop>
      <Call r={GOOD.rows[2]} who="🧑‍🌾 手伝う 次郎さんを「会員」で" d={at(0.6)} color={BLUE} />
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(800), padding: '30px 10px' };
  return (
    <Center gap={40}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>太郎さんを 外した。安心？</Title></Row>
      <Pop d={at(0.1)}><Card color={C.gold} style={box(1640)}><Title size={42} color={C.dim}>直す 前の アプリ。招待の 後、お金が 動く 前に 気づいた</Title><div style={{ height: 18 }} /><Title size={60} color={C.gold}>🧑 太郎さんを、アプリから 外す</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.55)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　もう 安心</Title></Card></Pop>
        <Pop d={at(0.74)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ 386 万円 動かせる</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const NAMES: Record<string, string> = { sato: '佐藤さん', hanako: '花子さん', taro2: '太郎さんの 2 つ目' };
const AnswerScene = () => {
  const at = useAt();
  const labels: Record<string, string> = REC.labels;
  return (
    <Center gap={30}>
      <Title size={58} color={C.red}>B　まだ、動かせる</Title>
      <Row gap={30}>
        {Object.entries(REC.removed.members).map(([m, role], i) => {
          const bad = REC.removed.invited_by_taro.includes(m);
          return <Pop key={m} d={at(0.08 + i * 0.03)}><Card color={bad ? C.red : C.line} style={{ ...box(530), padding: '24px 10px' }}><Title size={44} color={bad ? C.red : C.text}>{NAMES[m]}</Title><Title size={38} color={C.dim}>{labels[role]}</Title></Card></Pop>;
        })}
      </Row>
      <Call r={REC.removed.pay} who="👑 太郎さんを 外した 後に 払う" d={at(0.26)} color={C.red} />
      <Pop d={at(0.7)}><Card color={GREEN} style={{ ...box(1680), padding: '24px 10px' }}><Title size={46}>🔎 太郎さんが 招待した 人：<span style={{ color: GREEN }}>{REC.removed.invited_by_taro.length} 人</span>　→　いっしょに 外す</Title></Card></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  const row = (i: string, t: React.ReactNode, d: number) => <Pop d={d}><Card color={GREEN} style={{ width: 1600, boxSizing: 'border-box', padding: '34px 30px' }}><Title size={48}>{i}　{t}</Title></Card></Pop>;
  return (
    <Center gap={36}>
      <Pop><Title size={48} color={C.gold}>本物の アプリでは</Title></Pop>
      {row('🖥️', <>画面で 消すだけでなく、<span style={{ color: GREEN }}>サーバーで 確かめる</span></>, at(0.04))}
      {row('🔧', <>「役を 変える」処理にも、<span style={{ color: GREEN }}>同じ 決まり</span></>, at(0.5))}
      {row('🔔', <>代表が 増えたら、<span style={{ color: GREEN }}>みんなに 知らせる</span></>, at(0.75))}
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={C.gold} style={{ ...box(1640), padding: '34px 20px' }}><Title size={50}>「招待して よい」と「何でも 渡して よい」は、<span style={{ color: C.gold }}>別</span></Title></Card></Pop>
      <Pop d={at(0.58)}><Card color={GREEN} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}>渡せるのは、<span style={{ color: GREEN }}>自分が 持っている 力まで</span></Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-266', '権限の 割り当ての 間違い'], ['OWASP A06:2025', '安全でない 設計'], ['ASVS V8.2.1', '機能ごとに、許可を 確かめる']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="金庫の合鍵" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab142_spare_key" />,
  code: Code,
  log: LogScene,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  penpot: Penpot,
  why: Why,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab142_spare_key" at={useAt()} />,
};
