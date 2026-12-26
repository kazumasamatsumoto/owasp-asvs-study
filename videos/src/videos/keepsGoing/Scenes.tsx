import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { useCurrentFrame } from 'remotion';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab104.json';

type One = { status: number; location: string | null; screen: string; before: number; after: number; lines: number[]; log: string[]; bookings: { time: string; name: string }[] };
const EX = REC.exercise.stranger as One;
const HALF = REC.halfway.stranger as One;
const SO = REC.solution.stranger as One;
const INK = '#222';
const SKY = '#7dd3fc';

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const wide = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;
const Big: React.FC<{ children: React.ReactNode; s?: number }> = ({ children, s = 110 }) => <div style={{ fontSize: s, lineHeight: 1.2 }}>{children}</div>;

/** ブラウザの窓 */
const Win: React.FC<{ url: string; w?: number; h?: number; children: React.ReactNode }> = ({ url, w = 760, h = 360, children }) => (
  <div style={{ width: w, height: h, borderRadius: 22, overflow: 'hidden', background: '#fff', boxShadow: '0 24px 60px #0008', display: 'flex', flexDirection: 'column', fontFamily: sans, fontWeight: 900, color: INK }}>
    <div style={{ background: '#d6dbe3', padding: '14px 24px' }}>
      <div style={{ background: '#fff', borderRadius: 30, padding: '8px 26px', fontFamily: mono, fontSize: 32, whiteSpace: 'nowrap' }}>{url}</div>
    </div>
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontSize: 52, whiteSpace: 'nowrap' }}>{children}</div>
  </div>
);

/** 予約の表。6 つの時刻 × 8 席。gone 件目までが消える */
const Board: React.FC<{ gone: number; cell?: number; h?: number }> = ({ gone, cell = 160, h = 58 }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `110px repeat(8, ${cell}px)`, gap: 8, fontFamily: sans, fontWeight: 900 }}>
    {EX.bookings.map((b, i) => {
      const x = i < gone;
      return [
        i % 8 === 0 ? <div key={b.time} style={{ fontFamily: mono, fontSize: 34, color: C.gold, lineHeight: `${h}px`, textAlign: 'right', paddingRight: 12 }}>{b.time}</div> : null,
        <div key={b.name} style={{ height: h, lineHeight: `${h - 6}px`, boxSizing: 'border-box', borderRadius: 10, textAlign: 'center', whiteSpace: 'nowrap', fontSize: 28, border: `3px solid ${x ? C.red : '#f9a8d4'}`, background: x ? '#2a0a12' : '#fff1f7', color: x ? C.red : INK }}>{x ? '取消' : b.name}</div>,
      ];
    })}
  </div>
);
const useGone = (from: number, to: number) => {
  const at = useAt();
  const f = useCurrentFrame();
  return Math.max(0, Math.min(EX.before - EX.after, Math.floor(((f - at(from)) / (at(to) - at(from))) * EX.before)));
};

const Hook = () => {
  const at = useAt();
  const gone = useGone(0.62, 0.9);
  return (
    <Center gap={30}>
      <Row gap={40}>
        <Win url="yuzu-salon.example/login" w={820} h={230}>{EX.screen}</Win>
        <Pop d={at(0.3)}><Sticker size={48} color={GREEN}>きちんと 断った</Sticker></Pop>
      </Row>
      <Pop d={at(0.45)}><Board gone={gone} h={54} /></Pop>
      <Pop d={at(0.72)}><Title size={54}>👘 成人式の 着付けの 予約　<span style={{ color: C.red }}>{EX.before} 人分が 全部 消えた</span></Title></Pop>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（お店も 人も 架空）</Title>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Card color={GREEN} style={col(740, 330)}><Big s={100}>💬</Big><Title size={48}>断る 返事</Title><Title size={64} color={GREEN}>出ていた</Title></Card>
        <Pop d={at(0.36)}><Card color={C.red} style={col(740, 330)}><Big s={100}>⚙️</Big><Title size={48}>プログラム</Title><Title size={64} color={C.red}>止まって いない</Title></Card></Pop>
      </Row>
      <Pop d={at(0.65)}><Row gap={40}><Title size={52}>断ったのに、続きが 動く</Title><Sticker>CWE-698</Sticker></Row></Pop>
    </Center>
  );
};

const Say: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = '#fff' }) => (
  <div style={{ background: color, color: INK, borderRadius: 30, padding: '20px 36px', fontFamily: sans, fontWeight: 900, fontSize: 44, lineHeight: 1.3, textAlign: 'center', whiteSpace: 'nowrap' }}>{children}</div>
);
const Person: React.FC<{ icon: string; name: string; say?: React.ReactNode; d?: number; color?: string }> = ({ icon, name, say, d = 0, color }) => (
  <div style={{ width: 700, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
    <div style={{ height: 110, display: 'flex', alignItems: 'flex-end' }}>{say ? <Pop d={d}><Say color={color}>{say}</Say></Pop> : null}</div>
    <div style={{ fontSize: 170, lineHeight: 1.15 }}>{icon}</div>
    <Title size={42}>{name}</Title>
  </div>
);
/** 予約の紙。done 枚目まで「取消」の判が押される */
const Papers: React.FC<{ done: number; n?: number }> = ({ done, n = 6 }) => (
  <Row gap={22}>
    {Array.from({ length: n }, (_, i) => (
      <div key={i} style={{ width: 170, height: 210, background: '#fff', borderRadius: 8, position: 'relative', boxShadow: '0 12px 30px #0008', fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center', paddingTop: 16, boxSizing: 'border-box' }}>
        <div style={{ fontSize: 30 }}>👘 予約</div>
        {[0, 1, 2].map((k) => <div key={k} style={{ height: 8, background: '#cbd5e1', margin: '20px 20px 0' }} />)}
        {i < done && <div style={{ position: 'absolute', left: 17, top: 82, width: 136, boxSizing: 'border-box', border: `7px solid ${C.red}`, borderRadius: 10, color: C.red, fontSize: 48, lineHeight: 1.3, background: '#fffd', transform: 'rotate(-12deg)' }}>取消</div>}
      </div>
    ))}
  </Row>
);
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={60}><Person icon="🕵️" name="知らない 人" say="「予約を、全部 取り消して」" d={at(0.25)} /><Person icon="💁" name="受付" say="（店長では ないな）" d={at(0.66)} color="#d1fae5" /></Row>
      <Pop d={at(0.76)}><Title size={50}>ここまでは、<span style={{ color: GREEN }}>正しい</span></Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={50}>
        <Card color={GREEN} style={col(740, 420)}><Title size={44} color={GREEN}>口</Title><Big s={130}>💁</Big><Pop d={at(0.1)}><Say>「あちらの 窓口へ どうぞ」</Say></Pop></Card>
        <Pop d={at(0.66)}><Card color={C.red} style={col(740, 420)}><Title size={44} color={C.red}>手</Title><Big s={130}>✍️</Big><Title size={54}>止まらない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const done = Math.max(0, Math.min(6, Math.floor(((f - at(0.25)) / (at(0.8) - at(0.25))) * 6.01)));
  return (
    <Center gap={50}>
      <Row gap={40}><Big s={130}>💁</Big><Say>「あちらの 窓口へ どうぞ」</Say></Row>
      <Papers done={done} />
      <Pop d={at(0.7)}><Title size={54}>断りながら、<span style={{ color: C.red }}>最後の 1 枚まで</span></Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const line = (a: string, b: string, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={box(700)}><Title size={46}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={box(800)}><Title size={46}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={30}>
      {line('💬 口', 'サーバーの 返事', at(0.02))}
      {line('👉「あちらへ」', 'リダイレクト', at(0.2))}
      {line('✍️ 手', 'その 下に 書いた コード', at(0.4))}
      <Pop d={at(0.68)}><Title size={44} color={C.dim}>CWE-698　リダイレクトの 後も、続きが 動く</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.32) }, { lines: [6], at: at(0.56) }, { lines: [7], at: at(0.8) }]} fontSize={38} width={1640} />
      <Row gap={60}>
        <Pop d={at(0.34)}><Title size={42}>5　確かめる</Title></Pop>
        <Pop d={at(0.58)}><Title size={42} color={SKY}>6　案内する</Title></Pop>
        <Pop d={at(0.82)}><Title size={42} color={C.red}>7　予約を 消す</Title></Pop>
      </Row>
    </Center>
  );
};
const Send = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop d={at(0.06)}><Card style={{ ...wide, width: 1640 }}><Title size={36} color={C.dim}>ログインしていない 人が 送った 1 通</Title><div style={{ height: 12 }} /><Mono size={50} color={C.gold}>POST /admin/cancel-all</Mono></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.38)}><Card color={GREEN} style={col(780, 330)}><Title size={40} color={C.dim}>返事</Title><Mono size={96} color={GREEN}>{EX.status}</Mono><Mono size={44}>{`Location: ${EX.location}`}</Mono></Card></Pop>
        <Pop d={at(0.68)}><Win url="yuzu-salon.example/login" w={820} h={330}>{EX.screen}</Win></Pop>
      </Row>
    </Center>
  );
};
const Gone = () => {
  const at = useAt();
  const gone = useGone(0.12, 0.45);
  return (
    <Center gap={36}>
      <Board gone={gone} h={70} />
      <Pop d={at(0.3)}><Title size={72}>予約　{EX.before} 人 → <span style={{ color: C.red }}>{EX.after} 人</span></Title></Pop>
      <Title size={28} color={C.dim}>予約の 数は、この演習で 決めた 数</Title>
    </Center>
  );
};
const Steps: React.FC<{ lines: number[]; bad?: number; from: number; to: number }> = ({ lines, bad, from, to }) => {
  const at = useAt();
  return (
    <Row gap={24}>
      {lines.map((n, i) => (
        <Row key={n} gap={24}>
          {i > 0 && <Go d={at(from + ((to - from) * i) / lines.length)} />}
          <Pop d={at(from + ((to - from) * i) / lines.length)}><Card color={bad && n >= bad ? C.red : GREEN} style={{ padding: '10px 44px' }}><Mono size={76} color={bad && n >= bad ? C.red : GREEN}>{n}</Mono></Card></Pop>
        </Row>
      ))}
    </Row>
  );
};
const Trace = () => {
  const at = useAt();
  return (
    <Center gap={22}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.32) }, { lines: [7], at: at(0.48) }, { lines: [6], at: at(0.66) }]} fontSize={34} width={1500} />
      <Row gap={40}><Title size={42}>通った 行</Title><Steps lines={EX.lines} bad={7} from={0.12} to={0.3} /></Row>
      <Pop d={at(0.66)}><Title size={48}><Mono size={48} color={C.gold}>redirect</Mono> は 返事を 書くだけ。<span style={{ color: C.red }}>処理は 終わらない</span></Title></Pop>
    </Center>
  );
};
const Log = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.1)}><Card style={{ ...wide, width: 1640 }}><Title size={38} color={C.dim}>サーバーの 記録</Title><div style={{ height: 16 }} /><Mono size={56} color={GREEN}>{EX.log[0]}</Mono></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.5)}><Card color={GREEN} style={col(780, 270)}><Big s={84}>🧑‍💼</Big><Title size={48}>「断れて いるな」</Title></Card></Pop>
        <Pop d={at(0.75)}><Card color={C.red} style={col(780, 270)}><Title size={44}>消えた ことは</Title><Title size={56} color={C.red}>どこにも 出ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={58} color={C.gold}>CVE-2026-118028（2026 年 11 月 19 日 公表）</Title>
      <Pop d={at(0.2)}><Card color={C.fire} style={wide}><Title size={74}>Apache Tomcat</Title><div style={{ height: 10 }} /><Title size={38} color={C.dim}>Java で 作った サイトを 動かす、土台の ソフト</Title></Card></Pop>
      <Pop d={at(0.6)}><Title size={40}>直した 版：<span style={{ color: GREEN }}>11.0.29 ／ 10.1.62 ／ 9.0.124</span></Title></Pop>
    </Center>
  );
};
const Cause = () => {
  const at = useAt();
  const w = { ...box(480), padding: '24px 20px' };
  return (
    <Center gap={44}>
      <Title size={44}>URL の 決まりを 書く 部品（RewriteValve）</Title>
      <Row gap={30}>
        <Pop d={at(0.08)}><Card style={w}><Mono size={60} color={C.gold}>[F]</Mono><Title size={38}>断る</Title></Card></Pop>
        <Pop d={at(0.16)}><Card style={w}><Mono size={60} color={C.gold}>[G]</Mono><Title size={38}>「もう 無い」と 返す</Title></Card></Pop>
        <Pop d={at(0.26)}><Card style={w}><Mono size={60} color={C.gold}>[R]</Mono><Title size={38}>別の ページへ 送る</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Card color={C.red} style={wide}><Title size={50}>決まりに 当たっても、<span style={{ color: C.red }}>処理が 止まらなかった</span></Title></Card></Pop>
      <Title size={28} color={C.dim}>CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Title>
    </Center>
  );
};
const Cvss = () => <CvssCard score="9.1" sev="Critical" source="CVSS 3.1（CISA）" at={useAt()} chips={[['PR:N', 'ログインは いらない'], ['C:H', '読まれる 影響は 高い'], ['I:H', '書き換えの 影響も 高い']]} />;

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={40}><Big s={130}>💁</Big><Say>「あちらの 窓口へ どうぞ」</Say><Pop d={at(0.6)}><Sticker size={52} color={GREEN}>手を 止める</Sticker></Pop></Row>
      <Papers done={0} />
      <Pop d={at(0.6)}><Title size={54}>紙は、<span style={{ color: GREEN }}>1 枚も 変わらない</span></Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.14) }]} fontSize={38} width={1640} />
      <Pop d={at(0.4)}><Title size={50}><Mono size={50} color={C.gold}>return</Mono> … <span style={{ color: GREEN }}>ここで 終わり。8 行目には 進まない</span></Title></Pop>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={50}>
        <Pop d={at(0.2)}><Card color={GREEN} style={box(420)}><Title size={34} color={C.dim}>返事</Title><Mono size={72} color={GREEN}>{SO.status}</Mono></Card></Pop>
        <Row gap={30}><Pop d={at(0.42)}><Title size={42}>通った 行</Title></Pop><Steps lines={SO.lines} from={0.44} to={0.62} /></Row>
      </Row>
      <Pop d={at(0.68)}><Board gone={SO.before - SO.after} h={52} /></Pop>
      <Pop d={at(0.76)}><Title size={56}>予約　{SO.before} 人 → <span style={{ color: GREEN }}>{SO.after} 人の まま</span></Title></Pop>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.1)}><Card color={GREEN} style={wide}><Title size={46}>🚪 確認は、入口に まとめる</Title><div style={{ height: 14 }} /><Title size={38} color={C.dim}>通らなければ、その 先の 処理を 呼ばない</Title></Card></Pop>
      <Pop d={at(0.52)}><Card color={GREEN} style={wide}><Title size={46}>🧪 テストで、2 つ 確かめる</Title><div style={{ height: 18 }} /><Row gap={40}><Title size={42}>返事が「断る」</Title><Title size={42} color={C.fire}>＋</Title><Title size={42} color={GREEN}>データが 変わって いない</Title></Row></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.1)}><div><Title size={64}>断る 返事を 出しても</Title><Title size={84} color={C.red}>プログラムは 止まらない</Title></div></Pop>
      <Pop d={at(0.58)}><Title size={64}>断ったら、<span style={{ color: GREEN }}>その場で 終わらせる</span></Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-698', 'リダイレクトの 後も、続きが 動く'], ['OWASP Top 10:2025 A01', '近いのは、アクセス制御の 不備'], ['ASVS V8.2.1', '機能を 使えるのは、許された 人だけ']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(700, 110), padding: '24px 30px' };
  return (
    <Center gap={34}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>403「禁止」を 返す。安全？</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.24) }]} fontSize={34} width={1500} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.62)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.74)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ 消える</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={58} color={C.red}>B　まだ 消える</Title>
      <Row gap={30}><Title size={42}>通った 行</Title><Steps lines={HALF.lines} bad={7} from={0.2} to={0.42} /></Row>
      <Row gap={40}>
        <Pop d={at(0.55)}><Card color={GREEN} style={col(640, 250)}><Title size={40} color={C.dim}>返事</Title><Mono size={90} color={GREEN}>{HALF.status}</Mono></Card></Pop>
        <Pop d={at(0.7)}><Card color={C.red} style={col(800, 250)}><Title size={40} color={C.dim}>予約</Title><Title size={76}>{HALF.before} 人 → <span style={{ color: C.red }}>{HALF.after} 人</span></Title></Card></Pop>
      </Row>
      <Title size={28} color={C.dim}>惜しい 直し方（halfway.py）を 動かした 記録</Title>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="口では断る受付" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab104_keeps_going" />,
  code: Code,
  send: Send,
  gone: Gone,
  trace: Trace,
  log: Log,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  cve: Cve,
  cause: Cause,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab104_keeps_going" at={useAt()} />,
};
