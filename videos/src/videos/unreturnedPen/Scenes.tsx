import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab119.json';

const BAD = REC.exercise;
const OK = REC.solution;
const HALF30 = REC.halfway30;
const EMPTY = REC.halfwayEmpty;
const INK = '#222';
const num = (n: number) => n.toLocaleString('en-US');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const Stack: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 24 }) => <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][] }> = ({ items }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 60, marginBottom: 24 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={44} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};
type State = 'pen' | 'gone';
/** 10 本のペン（＝接続）。left 本だけ残っていて、ほかは空の枠になる */
const Pens: React.FC<{ left: number; w?: number }> = ({ left, w = 120 }) => (
  <Row gap={14}>
    {Array.from({ length: REC.connections }, (_, k) => {
      const s: State = k < left ? 'pen' : 'gone';
      return (
        <div key={k} style={{ width: w, height: w * 1.15, borderRadius: 18, boxSizing: 'border-box', background: s === 'pen' ? C.panel : 'transparent', border: `4px ${s === 'pen' ? 'solid' : 'dashed'} ${s === 'pen' ? GREEN : C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: w * 0.6, opacity: s === 'pen' ? 1 : 0 }}>🖊️</span>
        </div>
      );
    })}
  </Row>
);
/** from から to までのフレームで、a から b まで 1 ずつ変わる */
const useCount = (from: number, to: number, a: number, b: number) => Math.round(interpolate(useCurrentFrame(), [from, Math.max(from + 1, to)], [a, b], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
/** 予約の画面。月と日を選んで、下に返事が出る */
const Phone: React.FC<{ day: string; reply?: string; bad?: boolean; dayOk?: boolean; replyAt?: number; w?: number }> = ({ day, reply, bad, dayOk, replyAt = 0, w = 660 }) => (
  <div style={{ background: '#fff', borderRadius: 28, width: w, border: `6px solid ${bad ? '#ef4444' : '#cbd5e1'}`, boxShadow: '0 18px 50px #0009', boxSizing: 'border-box', overflow: 'hidden', fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center' }}>
    <div style={{ background: '#0e7490', color: '#fff', fontSize: 34, padding: '12px 0' }}>🏥 あおぞら病院　予約</div>
    <div style={{ padding: '26px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 20, fontSize: 50 }}>
        <span style={{ border: '4px solid #94a3b8', borderRadius: 14, padding: '6px 22px' }}>2 月 ▾</span>
        <span style={{ border: `4px solid ${bad && !dayOk ? '#ef4444' : '#94a3b8'}`, borderRadius: 14, padding: '6px 22px' }}>{day} ▾</span>
      </div>
      <div style={{ height: 62, marginTop: 22, fontSize: 38, color: bad ? '#dc2626' : '#15803d' }}>{reply ? <Pop d={replyAt}>{reply}</Pop> : null}</div>
    </div>
  </div>
);
/** 朝の患者さん（1 人の絵が 1 人）。done 人まで結果が出ている */
const Crowd: React.FC<{ done: number; ok?: boolean; cell?: number }> = ({ done, ok, cell = 46 }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `repeat(20, ${cell}px)`, gap: 8 }}>
    {Array.from({ length: REC.people }, (_, k) => (
      <div key={k} style={{ height: cell, borderRadius: 10, background: k < done ? (ok ? '#15803d' : '#b91c1c') : '#334155', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 900, fontSize: cell * 0.6, color: '#fff' }}>{k < done ? (ok ? '○' : '×') : ''}</div>
    ))}
  </div>
);

const Hook = () => {
  const at = useAt();
  const n = useCount(at(0.06), at(0.42), 0, BAD.times);
  const done = useCount(at(0.6), at(0.85), 0, BAD.stopped);
  return (
    <div style={{ position: 'absolute', inset: 0, top: 30 }}><Center gap={20}>
      <Row gap={70}>
        <Pop><Phone day="30 日" reply={BAD.tries[0].message} bad /></Pop>
        <Stack gap={14}>
          <Title size={40} color={C.dim}>送った 回数</Title>
          <Title size={110} color={C.gold}>{n} 回</Title>
        </Stack>
        <Pop d={at(0.42)}><Card color={C.red} style={col(520, 250)}><Title size={42} color={C.dim}>病院の 予約サイト</Title><Title size={84} color={C.red}>止まった</Title></Card></Pop>
      </Row>
      <Pop d={at(0.56)}><Crowd done={done} cell={34} /></Pop>
      <Pop d={at(0.72)}><Title size={50} color={C.red}>朝の 患者さん {BAD.stopped} 人　予約 {BAD.ok} 件</Title></Pop>
      <Note>手元の テスト用アプリの 記録（病院も 患者さんも 架空のもの）</Note>
    </Center></div>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop><Card style={box(1200)}><Title size={56}>🌊 大量の アクセス　<span style={{ color: C.dim }}>→ 送っていない</span></Title></Card></Pop>
      <Pop d={at(0.38)}><Row gap={40}><Title size={64}>⚠️ エラー</Title><Title size={64} color={C.fire}>→</Title><Title size={64} color={C.red}>借りた物を、返し忘れる</Title></Row></Pop>
      <Pop d={at(0.7)}><Sticker>CWE-460</Sticker></Pop>
    </Center>
  );
};

const St1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const out = f >= at(0.3) && f < at(0.62);
  return (
    <Center gap={44}>
      <Title size={48} color={C.dim}>🏥 病院の 受付</Title>
      <Pens left={out ? 9 : 10} />
      <Row gap={36}>
        <Pop d={at(0.28)}><Card style={col(400, 190)}><Title size={64}>🖊️</Title><Title size={42}>1 本 借りる</Title></Card></Pop>
        <Go d={at(0.38)} />
        <Pop d={at(0.42)}><Card style={col(400, 190)}><Title size={64}>📝</Title><Title size={42}>申込書を 書く</Title></Card></Pop>
        <Go d={at(0.54)} />
        <Pop d={at(0.58)}><Card color={GREEN} style={col(400, 190)}><Title size={64}>↩️</Title><Title size={42} color={GREEN}>返す</Title></Card></Pop>
      </Row>
      <Pop d={at(0.74)}><Title size={54} color={GREEN}>返ってくるから、大勢でも 足りる</Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  const left = useCount(at(0.44), at(0.76), 9, 0);
  const f = useCurrentFrame();
  const now = f < at(0.34) ? 10 : left;
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Pop><Card style={col(480, 210)}><Title size={70}>📝💥</Title><Title size={42}>書き間違えた</Title></Card></Pop>
        <Go d={at(0.14)} />
        <Pop d={at(0.18)}><Card color={C.red} style={col(700, 210)}><Title size={70}>🏃💨 🖊️</Title><Title size={42} color={C.red}>ペンを 持ったまま 帰る</Title></Card></Pop>
      </Row>
      <Pens left={now} />
      <Title size={52} color={now ? C.gold : C.red}>残り {now} 本</Title>
      <div style={{ height: 70 }}><Pop d={at(0.8)}><Title size={54} color={C.red}>もう、だれも 書けない</Title></Pop></div>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={40}><Card style={box(680)}><Title size={46}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(820)}><Title size={46}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={34}>
      {row('🖊️ 10 本の ペン', 'データベースへの 接続', 0)}
      {row('📝💥 書き間違い', 'エラー（例外）', at(0.24))}
      {row('🏃💨 持ったまま 帰る', '返す 行まで 進まない', at(0.4))}
      <Pop d={at(0.66)}><Title size={64} color={C.red}>CWE-460</Title></Pop>
      <Pop d={at(0.7)}><Title size={36} color={C.dim}>エラーが 起きたときの 後片付けが、正しくない</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.14) }, { lines: [10], at: at(0.3) }, { lines: [8], at: at(0.42) }, { lines: [10], at: at(0.76) }]} fontSize={28} width={1780} />
      <Caps items={[[at(0.15), '7　接続を 1 本 借りる', GREEN], [at(0.31), '10　使い終わったら 返す', GREEN], [at(0.43), '8　2 月 30 日は 無い → エラーで 抜ける', C.red], [at(0.77), '10　返す 行まで、進まない', C.red]]} />
    </Center>
  );
};
const Attack = () => {
  const at = useAt();
  const n = useCount(at(0.6), at(0.88), 0, BAD.times);
  return (
    <Center gap={24}>
      <Row gap={60}>
        <Pop><Title size={150}>🧔</Title><Title size={46}>太郎さん</Title></Pop>
        <Pop d={at(0.04)}><Phone day="30 日" reply={BAD.tries[0].message} bad replyAt={at(0.24)} w={760} /></Pop>
        <Pop d={at(0.56)}><Card color={C.red} style={col(420, 240)}><Title size={42} color={C.dim}>送った</Title><Title size={92} color={C.gold}>{n} 回</Title></Card></Pop>
      </Row>
      <Pens left={BAD.tries[n - 1]?.left ?? REC.connections} />
      <Title size={56} color={n < BAD.times ? C.gold : C.red}>残りの 接続　{BAD.tries[n - 1]?.left ?? REC.connections} 本</Title>
      <Note>10 回 送り終わるまで、1 秒も かからなかった（手元の 記録）</Note>
    </Center>
  );
};
const Hanako = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={60}>
        <Pop><Title size={150}>👩</Title><Title size={46}>花子さん</Title></Pop>
        <Pop d={at(0.06)}><Phone day="17 日" dayOk reply={BAD.after.message} bad replyAt={at(0.58)} w={800} /></Pop>
        <Pop d={at(0.38)}><Card color={C.red} style={col(420, 240)}><Title size={42} color={C.dim}>待たされた</Title><Title size={92} color={C.red}>⏳ {Math.round(BAD.after.seconds)} 秒</Title></Card></Pop>
      </Row>
      <Pens left={BAD.left} w={90} />
      <Pop d={at(0.8)}><Title size={58} color={C.gold}>混んでは いない。接続が 1 本も 無い</Title></Pop>
    </Center>
  );
};
const CrowdScene = () => {
  const at = useAt();
  const done = useCount(at(0.03), at(0.28), 0, BAD.stopped);
  return (
    <Center gap={24}>
      <Title size={48}>🏥 朝の 患者さん {REC.people} 人が、いっせいに 予約</Title>
      <Crowd done={done} cell={54} />
      <Title size={66} color={C.red}>断られた　{done} 人</Title>
      <Pop d={at(0.38)}><Title size={48} color={C.dim}>⏳ 返しに 来る人が いない → 待っても 直らない</Title></Pop>
      <Pop d={at(0.7)}><Title size={48} color={C.gold}>うっかり「30 日」を 選んだ人でも、1 本 減る</Title></Pop>
    </Center>
  );
};

const Chatter = () => {
  const at = useAt();
  return (
    <>
      <div style={{ position: 'absolute', top: 88, left: 0, right: 0 }}><Title size={48} color={C.gold}>CVE-2026-23842　ChatterBot（1.2.10 まで）</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>データベースの 接続を 使い切り、手で 再起動するまで 戻らない（分類は 仲間の CWE-400）</Title></div>
      <CvssCard score="7.5" sev="High" source="CVSS 3.1" at={at} chips={[['AV:N', 'ネット越しに 届く'], ['PR:N', 'ログインは 要らない'], ['A:H', 'サービスが 止まる']]} />
      <div style={{ position: 'absolute', bottom: 290, left: 0, right: 0 }}><Note>採点は GitHub（NVD に 掲載の 値）。CISA の「悪用が 確認された 弱点」の 一覧には 無い（2026 年 12 月 26 日 時点）</Note></div>
    </>
  );
};
const Igniter = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={48} color={C.gold}>CVE-2026-142151　CodeIgniter4（4.7.5 より前）</Title>
      <Row gap={30}>
        <Pop d={at(0.2)}><Card style={col(470, 250)}><Title size={42} color={C.dim}>前の 相手へ</Title><Title size={52}>🔑 認証の 情報</Title></Card></Pop>
        <Go d={at(0.36)} />
        <Pop d={at(0.4)}><Card color={C.fire} style={col(470, 250)}><Title size={60}>⚠️ エラー</Title><Title size={42} color={C.fire}>🔑 が 残る</Title></Card></Pop>
        <Go d={at(0.66)} />
        <Pop d={at(0.7)}><Card color={C.red} style={col(520, 250)}><Title size={42} color={C.dim}>次の 相手に</Title><Title size={60} color={C.red}>🔑 が 届く</Title></Card></Pop>
      </Row>
      <Pop d={at(0.08)}><Title size={56}>片付け忘れは、<span style={{ color: C.red }}>漏えいにも なる</span></Title></Pop>
      <Note>分類は CWE-460。CVSS 3.1 は 5.9（採点は VulnCheck、NVD に 掲載の 値）</Note>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={36}>
        <Pop><Card color={GREEN} style={col(480, 240)}><Title size={70}>📅 👀</Title><Title size={36} color={GREEN}>先に 日付を 確かめる</Title></Card></Pop>
        <Go d={at(0.14)} />
        <Pop d={at(0.18)}><Card style={col(400, 240)}><Title size={70}>🖊️ 📝</Title><Title size={42}>借りて 書く</Title></Card></Pop>
        <Go d={at(0.34)} />
        <Pop d={at(0.38)}><Card color={GREEN} style={col(480, 240)}><Title size={70}>📥 🖊️</Title><Title size={42} color={GREEN}>出口の 返却箱</Title></Card></Pop>
      </Row>
      <Pop d={at(0.6)}><Title size={56} color={C.gold}>書けた人も、間違えた人も、必ず 通る</Title></Pop>
      <Pens left={10} w={90} />
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.14) }, { lines: [11, 12], at: at(0.44) }]} fontSize={30} width={1780} />
      <Caps items={[[at(0.15), '7　借りる前に、日付を 確かめる', GREEN], [at(0.45), '11〜12　finally：成功でも エラーでも、返す', GREEN]]} />
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  const n = useCount(at(0.04), at(0.3), 0, OK.times);
  const done = useCount(at(0.6), at(0.85), 0, OK.ok);
  return (
    <Center gap={24}>
      <Title size={50}>🧔「2 月 30 日」を <span style={{ color: C.gold }}>{num(n)} 回</span></Title>
      <Pens left={OK.left} w={96} />
      <Pop d={at(0.34)}><Title size={50} color={GREEN}>残りの 接続　{OK.left} 本の まま</Title></Pop>
      <Pop d={at(0.5)}><Card color={GREEN} style={{ ...box(1250), padding: '16px 36px' }}><Title size={42}>👩 花子さん　<span style={{ color: GREEN }}>{OK.after.message}</span></Title></Card></Pop>
      <Pop d={at(0.58)}><Crowd done={done} ok cell={34} /></Pop>
      <Pop d={at(0.62)}><Title size={46} color={GREEN}>朝の {REC.people} 人　予約できた {done} 人</Title></Pop>
    </Center>
  );
};
const Check = () => {
  const at = useAt();
  const cell = (n: number, d: number) => <div style={{ width: 380, textAlign: 'center' }}><Pop d={d}><Title size={46} color={n ? C.red : GREEN}>{n ? `${n} 本 消えた` : '0 本'}</Title></Pop></div>;
  return (
    <Center gap={22}>
      <Title size={50} color={C.gold}>🔍 わざと エラーを 起こして、前と後の 本数を 比べる</Title>
      <Row gap={30}><div style={{ width: 560 }} /><div style={{ width: 380 }}><Title size={38} color={C.dim}>直す前</Title></div><div style={{ width: 380 }}><Title size={38} color={C.dim}>直した後</Title></div></Row>
      {Object.entries(REC.leaks.exercise).map(([k, v], i) => (
        <Pop key={k} d={at(0.1 + i * 0.08)}><Card style={{ padding: '18px 30px' }}><Row gap={30}><div style={{ width: 530 }}><Title size={44}>{k}</Title></div>{cell(v, at(0.55 + i * 0.05))}{cell(REC.leaks.solution[k as keyof typeof REC.leaks.solution], at(0.6 + i * 0.05))}</Row></Card></Pop>
      ))}
      <Note>leak_check.py を 手元で 動かした 記録</Note>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><Title size={60}>エラーを 断るだけでは、足りない</Title></Pop>
      <Pop d={at(0.48)}><Title size={84} color={C.gold}>借りた物は、必ず 返す</Title></Pop>
      <Pop d={at(0.6)}><Title size={52} color={GREEN}>エラーの ときも（finally・with）</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-460', 'エラーの ときの 後片付けが 正しくない'], ['OWASP Top 10:2025 A10', '例外的な 状態の 扱いの 不備'], ['ASVS V16.5.3', 'エラーの ときも、行儀よく 失敗する'], ['ASVS V13.1.3', '資源の 返し方を 決めておく']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(620, 88), padding: '12px 30px' };
  return (
    <Center gap={22}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={46}>ValueError の ときだけ、返すように した</Title></Row>
      <Pop d={at(0.04)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [11, 12], at: at(0.16) }]} fontSize={26} width={1500} /></Pop>
      <Pop d={at(0.46)}><Title size={46}>「日」を <span style={{ color: C.gold }}>空のまま</span> 10 回 送ると、予約は 止まる？</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.74)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　止まらない</Title></Card></Pop>
        <Pop d={at(0.86)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　止まる</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const row = (what: string, err: string, left: number, d: number) => (
    <Pop d={d}><Card color={left ? GREEN : C.red} style={{ width: 1500, boxSizing: 'border-box', padding: '20px 36px' }}><Row gap={30}><div style={{ width: 460 }}><Title size={46}>{what}</Title></div><div style={{ width: 420, textAlign: 'center' }}><Mono size={44} color={C.gold}>{err}</Mono></div><div style={{ width: 460 }}><Title size={46} color={left ? GREEN : C.red}>残り {left} 本</Title></div></Row></Card></Pop>
  );
  return (
    <Center gap={34}>
      <Title size={62} color={C.red}>B　止まる</Title>
      {row('2 月 30 日 × 10 回', 'ValueError', HALF30.left, at(0.1))}
      {row('日が 空 × 10 回', 'TypeError', EMPTY.left, at(0.22))}
      <Pop d={at(0.5)}><Title size={48} color={C.red}>朝の {REC.people} 人も、また 全員 断られた（{EMPTY.stopped} 人）</Title></Pop>
      <Pop d={at(0.74)}><Title size={52} color={GREEN}>種類を 数えるより、finally で 必ず 返す</Title></Pop>
      <Note>halfway.py を 手元で 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="受付のペンは 10 本" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab119_unreturned_pen" />,
  code: Code,
  attack: Attack,
  hanako: Hanako,
  crowd: CrowdScene,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  chatter: Chatter,
  igniter: Igniter,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st3: St3,
  fix: Fix,
  fixRec: FixRec,
  check: Check,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab119_unreturned_pen" at={useAt()} />,
};
