import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab140.json';

const BAD = REC.exercise;
const OK = REC.solution;
const n = (x: number) => x.toLocaleString('en-US');
const s1 = (x: number) => x.toFixed(1);
const MAN = REC.count / 10000;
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


const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const sec = Math.floor(interpolate(f, [at(0.3), at(0.95)], [0, BAD.queue.busy], clamp));
  return (
    <Center gap={26}>
      <Caps size={56} items={[[0, '年末。かには、いつ 届く？', C.text], [at(0.3), '荷物の ページが、動かない', C.gold], [at(0.68), `調べ終わるまで、${Math.floor(BAD.queue.busy)} 秒 待ち`, C.red]]} />
      <Row gap={90}>
        <div style={{ textAlign: 'center', width: 420 }}><div style={{ fontSize: 200 }}>👩</div><Title size={42}>花子さん</Title><div style={{ height: 14 }} /><Title size={90}>🦀 ❓</Title></div>
        <div style={{ width: 900, background: '#f3f5fa', borderRadius: 26, overflow: 'hidden', boxShadow: '0 24px 60px #0008' }}>
          <div style={{ background: '#1d5fd1', padding: '18px 30px' }}><Title size={40}>📦 荷物の 追跡</Title></div>
          <div style={{ padding: '34px 40px', height: 370, boxSizing: 'border-box' }}>
            <Mono size={44} color="#222">4026 1187 0053</Mono>
            <div style={{ height: 34 }} />
            <Title size={48} color="#667">⏳ 調べています……</Title>
            <div style={{ height: 18 }} />
            <Title size={110} color={f > at(0.3) ? '#d3123d' : '#99a'}>{sec} 秒</Title>
          </div>
        </div>
      </Row>
      <Note>手元の テスト用アプリの 記録と 計算を 絵にしたもの（サイトも 荷物も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Title size={56}>サイトに 届いたのは、<span style={{ color: C.gold }}>たった {BAD.queue.letters} 通</span></Title></Pop>
      <div style={{ display: 'flex', flexWrap: 'wrap', width: 1300, justifyContent: 'center', gap: 14 }}>{Array.from({ length: BAD.queue.letters }, (_, i) => <Pop key={i} d={at(0.14) + i * 3}><div style={{ fontSize: 96, lineHeight: 1.1 }}>✉️</div></Pop>)}</div>
      <Pop d={at(0.42)}><Card color={BLUE} style={{ ...box(1400), padding: '30px 20px' }}><Title size={50}>「この 番号の 荷物を、調べてください」</Title></Card></Pop>
      <Pop d={at(0.68)}><Title size={50} color={C.red}>ちがうのは、番号の「えらび方」だけ</Title></Pop>
    </Center>
  );
};

/** 100 の棚。counts は棚ごとの荷物の数 */
const SEQ = (() => {
  let x = 7;
  return Array.from({ length: 100 }, (_, i) => {
    x = (x * 48271) % 2147483647;
    return i ? Math.floor((x / 2147483647) * 100) : 27;
  });
})();
const Shelves: React.FC<{ counts: number[]; last?: number }> = ({ counts, last }) => (
  <svg width={1000} height={500} viewBox="0 0 1000 500">
    {counts.map((c, i) => {
      const x = (i % 10) * 100 + 4;
      const y = Math.floor(i / 10) * 50 + 3;
      const many = c > 9;
      return (
        <g key={i}>
          <rect x={x} y={y} width={92} height={44} rx={7} fill={many ? '#5a2030' : c ? '#2c425c' : '#14141c'} stroke={many ? C.red : i === last ? C.gold : C.line} strokeWidth={many || i === last ? 5 : 2} />
          <T x={x + (many ? 18 : 24)} y={y + 30} size={20} fill={C.dim}>{String(i).padStart(2, '0')}</T>
          {c ? <T x={x + (many ? 60 : 62)} y={y + 32} size={many ? 25 : 24} fill={many ? C.red : C.text}>{many ? c : '👜'.repeat(Math.min(c, 1)) + (c > 1 ? c : '')}</T> : null}
        </g>
      );
    })}
  </svg>
);
const pairs = (k: number) => (k * (k - 1)) / 2;
const J1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const k = Math.floor(interpolate(f, [at(0.3), at(0.8)], [0, 100], clamp));
  const counts = Array(100).fill(0) as number[];
  SEQ.slice(0, k).forEach((x) => counts[x]++);
  return (
    <Center gap={26}>
      <Caps items={[[0, '荷物の 預かり所。棚は 100 こ', C.text], [at(0.3), '番号の、下 2 けたの 棚に 置く', C.gold], [at(0.72), '1 つの 棚に、少しずつ。すぐ 見つかる', GREEN]]} />
      <Row gap={60}>
        <div style={{ textAlign: 'center', width: 430 }}><div style={{ fontSize: 150 }}>🧑‍💼</div><Title size={42}>係の人</Title><div style={{ height: 26 }} /><Card color={C.gold} style={{ padding: '18px 12px' }}><Mono size={52}>…58<span style={{ color: C.gold }}>27</span></Mono><Title size={34} color={C.dim}>→ 27 番の 棚</Title></Card></div>
        <Shelves counts={counts} last={k ? SEQ[k - 1] : undefined} />
      </Row>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const k = Math.floor(interpolate(f, [at(0.22), at(0.86)], [0, 100], clamp));
  const counts = Array(100).fill(0) as number[];
  counts[0] = k;
  return (
    <Center gap={26}>
      <Caps items={[[0, '番号が「00」で 終わる人ばかり、100 人', C.text], [at(0.3), '全部が、同じ 棚に 入る', C.gold], [at(0.5), '置くたびに、先の 荷物の 札を 全部 見る', C.gold], [at(0.86), `札を 見た 回数、${n(pairs(100))} 回`, C.red]]} />
      <Row gap={60}>
        <div style={{ textAlign: 'center', width: 430 }}><div style={{ fontSize: 150 }}>{k > 40 ? '😵' : '🧑‍💼'}</div><Title size={42}>係の人</Title><div style={{ height: 26 }} /><Card color={C.red} style={{ padding: '18px 12px' }}><Title size={34} color={C.dim}>札を 見た 回数</Title><Title size={72} color={C.red}>{n(pairs(k))} 回</Title></Card></div>
        <Shelves counts={counts} />
      </Row>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number, c: string) => (
    <Pop d={d}><Card color={c} style={{ width: 1560, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '26px 40px' }}><div style={{ flex: 1 }}><Title size={46}>{a}</Title></div><Title size={56} color={C.fire}>＝</Title><div style={{ flex: 1 }}><Title size={46} color={c}>{b}</Title></div></Card></Pop>
  );
  return (
    <Center gap={30}>
      {row('🗄 預かり所の 棚', 'プログラムの「辞書」', at(0.06), BLUE)}
      {row('🔢 下 2 けたの 決まり', '棚を 決める 計算', at(0.3), C.gold)}
      {row('👜 00 番に 集まる', '計算が、終わらない', at(0.5), C.red)}
      <Pop d={at(0.7)}><Title size={54} color={C.red}>効率の 悪い 計算　CWE-407</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.14) }, { lines: [8], at: at(0.4) }]} fontSize={34} width={1780} />
      <Caps items={[[at(0.14), '6　調べた 番号を 入れる、辞書', C.gold], [at(0.4), '8　番号を、整数に して 入れる', C.gold], [at(0.62), '整数の 棚の 決め方は、いつも 同じ', C.red], [at(0.8), 'だから、同じ 棚に 入る 番号を えらべる', C.red]]} />
    </Center>
  );
};
const Half: React.FC<{ head: string; shelves: number; sec: string; bad?: boolean; d: number; d2: number; d3: number }> = ({ head, shelves, sec, bad, d, d2, d3 }) => {
  const col = bad ? C.red : GREEN;
  return (
    <Pop d={d}><Card color={col} style={{ ...box(850), padding: '30px 24px' }}>
      <Title size={44}>{head}</Title><div style={{ height: 24 }} />
      <Pop d={d2}><Title size={36} color={C.dim}>使った 棚</Title><Title size={74} color={bad ? C.red : C.text}>{n(shelves)} こ</Title></Pop>
      <div style={{ height: 20 }} />
      <Pop d={d3}><Title size={36} color={C.dim}>かかった 時間</Title><Title size={110} color={col}>{sec} 秒</Title></Pop>
    </Card></Pop>
  );
};
const LogScene = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50} color={C.gold}>番号 {MAN} 万こを、1 通で 調べた 記録</Title>
      <Row gap={40}>
        <Half head="ばらばらの 番号" shelves={REC.shelves.int_normal} sec={BAD.normal.toFixed(3)} d={at(0.14)} d2={at(0.18)} d3={at(0.24)} />
        <Half head="同じ 棚に 入る 番号" shelves={REC.shelves.int_bad} sec={s1(BAD.bad)} bad d={at(0.42)} d2={at(0.52)} d3={at(0.64)} />
      </Row>
      <Note>手元の パソコンで 測った CPU の 時間。1 通の 大きさは、どちらも 約 0.5 MB</Note>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const people = Math.round(interpolate(f, [at(0.45), at(0.8)], [0, BAD.queue.waiting], clamp));
  return (
    <Center gap={34}>
      <Pop><Title size={52}>{BAD.queue.letters} 通なら、<span style={{ color: C.red }}>{Math.floor(BAD.queue.busy)} 秒</span>。その間、係は ほかの 人を 見られない</Title></Pop>
      <Row gap={50}>
        <div style={{ fontSize: 200 }}>😵</div>
        <div style={{ width: 1200, display: 'flex', flexWrap: 'wrap', gap: 6, alignContent: 'flex-start', height: 330 }}>{Array.from({ length: Math.floor(people / 4) }, (_, i) => <span key={i} style={{ fontSize: 44, lineHeight: '52px', width: 52 }}>{['👩', '👨', '👵', '🧑'][i % 4]}</span>)}</div>
      </Row>
      <Title size={66} color={C.gold}>待たされる人 {n(people)} 人</Title>
      <Note>1 通の 記録からの 計算（係が 1 人、1 秒に 5 人が 来る とした時）。絵の 1 人は、4 人分</Note>
    </Center>
  );
};
const Case: React.FC<{ head: string; line: React.ReactNode; note: string; children?: React.ReactNode }> = ({ head, line, note, children }) => (
  <>
    <div style={{ position: 'absolute', top: 60, left: 0, right: 0 }}><Title size={48} color={C.gold}>{head}</Title><div style={{ height: 12 }} /><Title size={40} color={C.dim}>{line}</Title><div style={{ height: 10 }} /><Note>{note}</Note></div>
    {children}
  </>
);
const Snudown = () => (
  <Case head="CVE-2021-41168　reddit の 文章の 部品（snudown）" line={<>棚の 決め方が 弱く、<span style={{ color: C.red }}>同じ 棚に 入る 名前を たくさん 作れた</span></>} note="1.7.0 で 修正。NVD の 分類に CWE-407 が ある">
    <CvssCard score="6.5" sev="Medium" source="NVD CVSS 3.1" at={useAt()} chips={[['AV:N', 'ネットの 向こうから'], ['PR:L', 'ログインは いる'], ['A:H', '止まる 影響は 大きい']]} />
  </Case>
);
const Salted = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={54} color={C.gold}>Python 自身も、2012 年に 直した</Title></Pop>
      <Pop d={at(0.24)}><Card color={GREEN} style={{ ...box(1600), padding: '34px 20px' }}><Mono size={36} color={C.dim}>“salted” with an unpredictable random value</Mono><div style={{ height: 18 }} /><Title size={48}>文字列の 棚には、<span style={{ color: GREEN }}>予想できない 値を まぜる</span></Title></Card></Pop>
      <Pop d={at(0.72)}><Card color={C.red} style={{ ...box(1600), padding: '34px 20px' }}><Title size={48}>整数には、<span style={{ color: C.red }}>まぜていない</span></Title></Card></Pop>
      <Note>CVE-2012-1150（2.6.8・2.7.3・3.1.5・3.2.3 で 修正）と、公式の 説明書 object.__hash__ より</Note>
    </Center>
  );
};

const J3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const k = Math.floor(interpolate(f, [at(0.5), at(0.88)], [0, 100], clamp));
  const counts = Array(100).fill(0) as number[];
  SEQ.slice(0, k).forEach((x) => counts[(x * 37 + 5) % 100]++);
  return (
    <Center gap={26}>
      <Caps items={[[0, '係の人が、毎朝 サイコロを ふる', C.gold], [at(0.26), '出た目を まぜて、棚を 決める', C.gold], [at(0.5), '「00」ばかりでも、ばらばらに なる', GREEN]]} />
      <Row gap={60}>
        <div style={{ textAlign: 'center', width: 430 }}><div style={{ fontSize: 150 }}>🎲</div><Title size={42}>今朝の 出た目</Title><div style={{ height: 26 }} /><Card color={GREEN} style={{ padding: '18px 12px' }}><Title size={52} color={GREEN}>🤫 ひみつ</Title><Title size={34} color={C.dim}>外の人は、ねらえない</Title></Card></div>
        <Shelves counts={counts} />
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.14) }]} fontSize={34} width={1780} />
      <Caps items={[[at(0.14), '8　int を 外して、文字のまま 入れる', GREEN], [at(0.46), '起動のたびに 変わる、ひみつの 値が まざる', GREEN], [at(0.78), '荷物の 番号は 足し算しない。文字で よい', C.text]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50} color={GREEN}>同じ 棚を ねらった 番号 {MAN} 万こを、もう 1 度</Title>
      <Row gap={40}>
        <Half head="直す 前" shelves={REC.shelves.int_bad} sec={s1(BAD.bad)} bad d={at(0.06)} d2={at(0.1)} d3={at(0.14)} />
        <Half head="直した 後" shelves={REC.shelves.str_bad} sec={OK.bad.toFixed(3)} d={at(0.3)} d2={at(0.4)} d3={at(0.62)} />
      </Row>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(760), padding: '30px 20px' };
  return (
    <Center gap={40}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>時間は、何倍？</Title></Row>
      <Pop d={at(0.12)}><Card color={C.gold} style={box(1560)}><Title size={42} color={C.dim}>直す 前の アプリに、同じ 棚に 入る 番号を</Title><div style={{ height: 18 }} /><Title size={60} color={C.gold}>1 万こ → 2 万こ</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.62)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　およそ 2 倍</Title></Card></Pop>
        <Pop d={at(0.78)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　およそ 4 倍</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const row = (label: string, sec: number, d: number) => (
    <Pop d={d}><div style={{ width: 1640, display: 'flex', alignItems: 'center', gap: 30 }}><div style={{ width: 220 }}><Title size={50}>{label}</Title></div><div style={{ width: (sec / BAD.bad) * 1050, height: 76, borderRadius: 12, background: C.red }} /><Title size={50} color={C.red}>{sec.toFixed(2)} 秒</Title></div></Pop>
  );
  return (
    <Center gap={34}>
      <Title size={60} color={C.red}>B　およそ 4 倍</Title>
      {row('5 千こ', BAD.quarter, at(0.12))}
      {row('1 万こ', BAD.half, at(0.24))}
      {row('2 万こ', BAD.bad, at(0.38))}
      <Pop d={at(0.6)}><Title size={46}>荷物が 2 倍で、見る札も 2 倍。<span style={{ color: C.gold }}>2 × 2 で 4 倍</span></Title></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  const row = (i: string, t: React.ReactNode, d: number) => <Pop d={d}><Card color={GREEN} style={{ width: 1560, boxSizing: 'border-box', padding: '34px 40px' }}><Title size={50}>{i}　{t}</Title></Card></Pop>;
  return (
    <Center gap={36}>
      <Pop><Title size={48} color={C.gold}>本物の アプリでは</Title></Pop>
      {row('✋', <>1 回に 調べる 数は、<span style={{ color: GREEN }}>50 こまで</span></>, at(0.1))}
      {row('📏', <>12 けたで ない 番号は、<span style={{ color: GREEN }}>先に 断る</span></>, at(0.36))}
      {row('⏱', <>長く かかる 計算は、<span style={{ color: GREEN }}>途中で 打ち切る</span></>, at(0.68))}
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={C.gold} style={{ ...box(1560), padding: '34px 20px' }}><Title size={54}>速さは、ふつうの 時でなく、<span style={{ color: C.gold }}>いちばん 悪い 時</span>で 考える</Title></Card></Pop>
      <Pop d={at(0.55)}><Card color={GREEN} style={{ ...box(1560), padding: '34px 20px' }}><Title size={54}>受け取る 数には、<span style={{ color: GREEN }}>上限を 付ける</span></Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-407', '効率の 悪い 計算'], ['OWASP A06:2025', '安全でない 設計'], ['ASVS V15.2.2', '重い 処理で 止まらない ように する']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="同じ棚の荷物" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab140_same_shelf" />,
  code: Code,
  log: LogScene,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の例" />,
  snudown: Snudown,
  salted: Salted,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab140_same_shelf" at={useAt()} />,
};
