import { useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab159.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const PAPER = '#fff8e6';
const INK = '#2b2b33';
const num = (n: number) => n.toLocaleString('en-US');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const Big: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 150 }) => <div style={{ fontSize: size, lineHeight: 1.1, textAlign: 'center' }}>{children}</div>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 48 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: size * 1.45 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

interface Item { t: string; hot?: boolean; d?: number }
/** お好みカード・通知先のリストの紙 */
const Paper: React.FC<{ head: string; items: Item[]; w: number; h?: number; size?: number; hot?: boolean }> = ({ head, items, w, h = 230, size = 42, hot }) => (
  <div style={{ width: w, height: h, boxSizing: 'border-box', background: PAPER, border: `6px solid ${hot ? C.red : '#d8c58c'}`, borderRadius: 16, padding: '14px 10px', boxShadow: '0 16px 40px #0008', ...col, justifyContent: 'flex-start', gap: 12 }}>
    <Title size={28} color="#8a7a50">{head}</Title>
    {items.map((x) => <Pop key={x.t} d={x.d ?? 0}><Title size={size} color={x.hot ? '#c4002f' : INK}>{x.t}</Title></Pop>)}
  </div>
);
interface Node { icon: string; name: string }
/** 上に人や家、下に紙。ひもで、どの紙につながっているかを見せる。papers が 1 枚なら、全員が同じ 1 枚 */
const Links: React.FC<{ nodes: Node[]; papers: { head: string; items: Item[]; hot?: boolean }[]; d?: number; colW?: number; paperW?: number; paperH?: number; paperSize?: number; color?: string; mid?: React.ReactNode; dp?: number }> = ({
  nodes, papers, d = 0, colW = 330, paperW, paperH = 230, paperSize, color = C.gold, mid, dp = 0,
}) => {
  const f = useCurrentFrame();
  const W = colW * nodes.length;
  const H = 120;
  const one = papers.length === 1;
  const p = Math.max(0, Math.min(1, (f - d) / 18));
  return (
    <div style={{ ...col, width: W }}>
      <div style={{ display: 'flex' }}>
        {nodes.map((n) => <div key={n.name} style={{ width: colW, ...col, gap: 6 }}><Big size={86}>{n.icon}</Big><Title size={34}>{n.name}</Title></div>)}
      </div>
      {mid}
      <svg width={W} height={H} style={{ display: 'block', margin: '8px 0' }}>
        {nodes.map((n, i) => {
          const x1 = colW * (i + 0.5);
          const x2 = one ? W / 2 + (i - (nodes.length - 1) / 2) * 50 : x1;
          return <path key={n.name} d={`M ${x1} 0 C ${x1} ${H * 0.6}, ${x2} ${H * 0.4}, ${x2} ${H}`} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} opacity={p > 0 ? 1 : 0} />;
        })}
      </svg>
      <div style={{ display: 'flex' }}>
        {papers.map((x, i) => <div key={i} style={{ width: one ? W : colW, ...col }}><Pop d={dp}><Paper {...x} w={paperW ?? (one ? 620 : colW - 24)} h={paperH} size={paperSize ?? (one ? 46 : 34)} /></Pop></div>)}
      </div>
    </div>
  );
};

/** スマホに届いた「外出しました」。shown 件目までが流れる */
const Phone: React.FC<{ list: string[][]; count: number; empty?: boolean; h?: number }> = ({ list, count, empty, h = 640 }) => (
  <div style={{ width: 560, height: h, boxSizing: 'border-box', background: '#eef1fb', border: '16px solid #33333f', borderRadius: 50, padding: '22px 20px', ...col, justifyContent: 'flex-start', gap: 14, overflow: 'hidden' }}>
    <Title size={32} color="#b3401f">🕵️ カゲロウさんの スマホ</Title>
    <div style={{ width: '100%', background: empty ? '#13803f' : '#c4002f', borderRadius: 16, padding: '10px 0' }}><Title size={35} color="#fff">よその家の 知らせ {num(count)} 件</Title></div>
    {empty ? <div style={{ flex: 1, ...col }}><Title size={36} color="#7b8099">届くのは、自分の 家だけ</Title></div> : list.map(([t, name]) => (
      <div key={name} style={{ width: '100%', boxSizing: 'border-box', background: '#fff', borderRadius: 14, padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <Mono size={26} color="#7b8099">{t}</Mono><div style={{ whiteSpace: 'nowrap' }}><Title size={27} color={INK}>🔒 {name} 外出しました</Title></div>
      </div>
    ))}
  </div>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.min(BAD.others, Math.round((f / Math.max(1, at(0.6))) * BAD.others));
  return (
    <Center gap={26}>
      <Row gap={90}>
        <Phone list={BAD.first} count={n} />
        <Card color={C.red} style={{ ...box(980, 520), ...col, gap: 30 }}>
          <Title size={50} color={C.dim}>「外出しました」が 届いた 家</Title>
          <Title size={190} color={C.red}>{num(n)} 軒</Title>
          <Pop d={at(0.55)}><Title size={48}>いつ 留守かが、全部 分かる</Title></Pop>
        </Card>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（スマートロックも 家も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={48} color={C.gold}>カゲロウさんが、アプリで した こと</Title>
      <Row gap={70}>
        <div style={{ width: 700, boxSizing: 'border-box', background: '#eef1fb', border: '16px solid #33333f', borderRadius: 50, padding: '26px 24px', ...col, gap: 18 }}>
          <Title size={36} color="#b3401f">🏠 自分の 家の 通知先</Title>
          <div style={{ width: '100%', background: '#fff', borderRadius: 16, padding: '18px 0' }}><Title size={44} color={INK}>サポート係</Title></div>
          <Pop d={at(0.25)} style={{ width: '100%' }}><div style={{ background: C.gold, borderRadius: 16, padding: '18px 0' }}><Title size={44} color="#111">＋ カゲロウのスマホ</Title></div></Pop>
        </div>
        <Pop d={at(0.62)}><Card style={{ ...box(720, 330), ...col, gap: 26 }}><Big size={110}>🏘️</Big><Title size={42}>ほかの 家の 設定は、</Title><Title size={42} color={GREEN}>開いても いない</Title></Card></Pop>
      </Row>
    </Center>
  );
};

const GUESTS: Node[] = [{ icon: '👩', name: '花子' }, { icon: '👨', name: '太郎' }, { icon: '👵', name: 'さくら' }, { icon: '🧑', name: '蓮' }, { icon: '🕵️', name: 'カゲロウ' }];
const CARD = '🍜 お好みカード';
const S1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Caps items={[[0, '初めての お客さんに、カードを 作る', C.gold], [at(0.66), '名前の 札と、ひもで つなぐ', GREEN]]} />
      <Row gap={90}>
        <Big size={210}>👨‍🍳</Big>
        <Links nodes={[GUESTS[0]]} papers={[{ head: CARD, items: [{ t: 'ふつう', d: at(0.44) }] }]} colW={640} d={at(0.68)} dp={at(0.2)} color={GREEN} />
      </Row>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, 'カードは、1 枚しか 作っていない', C.gold], [at(0.55), 'どの札も、同じ 1 枚', C.red]]} />
      <Links nodes={GUESTS} papers={[{ head: CARD, items: [{ t: 'ふつう' }] }]} d={at(0.5)} />
    </Center>
  );
};
const S3 = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Caps items={[[0, '「自分の カード」に、書き足す', C.gold], [at(0.62), '全員の ラーメンが、にんにく 10 倍', C.red]]} />
      <Links
        nodes={GUESTS}
        papers={[{ head: CARD, hot: true, items: [{ t: 'ふつう' }, { t: '＋ にんにく 10 倍', hot: true, d: at(0.3) }] }]}
        d={-30}
        color={C.red}
        mid={<div style={{ display: 'flex', height: 62, marginTop: 8 }}>{GUESTS.map((g, i) => <div key={g.name} style={{ width: 330, ...col }}><Pop d={at(0.62 + i * 0.04)}><Title size={40} color={C.red}>🧄 10 倍</Title></Pop></div>)}</div>}
      />
    </Center>
  );
};

const HOMES: Node[] = [{ icon: '🏠', name: '花子の 家' }, { icon: '🏠', name: BAD.first[0][1] }, { icon: '🏠', name: BAD.first[1][1] }, { icon: '🏠', name: 'カゲロウの 家' }];
const LIST = '通知先の リスト';
const Code = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.14) }, { lines: [13], at: at(0.62) }]} fontSize={21} width={1080} maxLines={18} />
        <div style={{ width: 640, ...col, gap: 26 }}>
          <Pop d={at(0.36)}><Card color={C.gold} style={{ ...box(640, 130), padding: 10, ...col, gap: 6 }}><Title size={30} color={C.dim}>8 行目が 渡すのは</Title><Title size={44} color={C.gold}>写しではなく、原本</Title></Card></Pop>
          <Pop d={at(0.7)}><Links nodes={HOMES.slice(0, 3)} papers={[{ head: LIST, items: [{ t: BAD.alone[0] }] }]} colW={210} paperW={460} paperH={150} d={at(0.76)} color={C.red} /></Pop>
        </div>
      </Row>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Caps items={[[0, 'カゲロウさんが、自分の 家に 足す', C.gold], [at(0.55), '花子さんの 家の 通知先にも', C.red]]} />
      <Links nodes={HOMES} papers={[{ head: LIST, hot: true, items: [{ t: BAD.hanako[0] }, { t: BAD.hanako[1], hot: true, d: at(0.34) }] }]} colW={400} d={-30} color={C.red} />
      <Note>{num(BAD.homes + 1)} 軒の 通知先を 調べると、リストは {BAD.lists} つだけ</Note>
    </Center>
  );
};
const Total = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const r = Math.min(1, f / Math.max(1, at(0.55)));
  const n = Math.round(r * BAD.others);
  return (
    <Center gap={30}>
      <Row gap={50}>
        <Phone list={BAD.first} count={n} h={620} />
        <div style={{ ...col, gap: 24 }}>
          <div style={{ width: 1080, display: 'grid', gridTemplateColumns: 'repeat(50, 1fr)', gap: 3 }}>
            {Array.from({ length: BAD.others }, (_, i) => <div key={i} style={{ height: 11, borderRadius: 3, background: i < n ? C.red : '#2f3a55' }} />)}
          </div>
          <Row gap={24}>
            <Card color={C.red} style={{ ...box(528, 150), padding: 8, ...col, gap: 4 }}><Title size={30} color={C.dim}>6:00 から 10:00 に 届いた</Title><Title size={60} color={C.red}>{num(n)} 軒</Title></Card>
            <Pop d={at(0.74)}><Card color={C.gold} style={{ ...box(528, 150), padding: 8, ...col, gap: 6 }}><Title size={30} color={C.dim}>あした 申し込む 家の 通知先</Title><Title size={42} color={C.gold}>{BAD.tomorrow[1]}</Title></Card></Pop>
          </Row>
        </div>
      </Row>
    </Center>
  );
};
const Small = () => {
  const at = useAt();
  const panel = (d: number, c: string, head: string, text: string, foot: string) => (
    <Pop d={d}><Card color={c} style={{ ...box(1660, 165), padding: 6, ...col, gap: 4 }}><Title size={30} color={C.dim}>{head}</Title><Title size={42}>{text}</Title><Title size={34} color={c}>{foot}</Title></Card></Pop>
  );
  return (
    <Center gap={14}>
      <Caps items={[[0, '作った 人は、気づかない', C.gold], [at(0.76), '確かめは 正しい。リストが 1 つしかない', C.red]]} />
      {panel(at(0.14), GREEN, '花子さんの 家だけで 試す', BAD.alone.join('　＋　'), '✔ 正しく 足せた')}
      {panel(at(0.4), GREEN, 'カゲロウさんが、花子さんの 家を 変えようとする', `「${BAD.refused}」`, '✔ ちゃんと 断る')}
      {panel(at(0.76), C.red, 'カゲロウさんが、自分の 家に 足す', `ほかの ${num(BAD.others)} 軒にも 足された`, '✖ 自分の 家なので、断らない')}
    </Center>
  );
};
const Case: React.FC<{ id: string; name: string; cells: [React.ReactNode, string, string][]; ds: number[]; note: string }> = ({ id, name, cells, ds, note }) => (
  <Center gap={36}>
    <Pop><Card color={C.fire} style={{ ...box(1660, 210), ...col, gap: 18 }}><Mono size={60} color={C.gold}>{id}</Mono><Title size={42}>{name}</Title></Card></Pop>
    <Row gap={50}>{cells.map(([top, s, c], i) => <Pop key={s} d={ds[i]}><Card color={c} style={{ ...box(520, 260), padding: '20px 14px', ...col, gap: 20 }}>{top}<Title size={36} color={c === C.line ? C.text : c}>{s}</Title></Card></Pop>)}</Row>
    <Note>{note}</Note>
  </Center>
);
const Camel = () => {
  const at = useAt();
  return <Case id="CVE-2026-115689" name="Apache Camel（システムどうしを つなぐ ソフト）" ds={[at(0.38), at(0.56), at(0.74)]} note="NVD に 載っている CVSS 3.1 は 9.1（Apache が 付けた 値）。直した 版：4.18.6、4.22.3、4.24.0" cells={[[<Big size={96}>🚪</Big>, '1 つを「認証なし」に', C.line], [<Big size={96}>📄</Big>, '共有の 設定が 変わる', C.gold], [<Big size={96}>🔓</Big>, 'ほかの 入口も 認証なし', C.red]]} />;
};
const Parse = () => {
  const at = useAt();
  return <Case id="CVE-2026-34363" name="Parse Server（アプリの 裏側を 作る ソフト）" ds={[at(0.36), at(0.56), at(0.74)]} note="NVD の CVSS 3.1 は 5.3。直した 版：8.6.65、9.7.0-alpha.9" cells={[[<Big size={96}>📦</Big>, '1 つの データ', C.line], [<Big size={96}>👥</Big>, 'みんなで 使い回す', C.gold], [<Big size={96}>👀</Big>, '隠す 項目が 届く おそれ', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, 'コピーして、1 人に 1 枚', GREEN], [at(0.5), '変わるのは、自分の 1 枚だけ', GREEN]]} />
      <Links nodes={GUESTS} papers={GUESTS.map((g, i) => ({ head: CARD, items: i === 4 ? [{ t: 'ふつう' }, { t: '＋ にんにく 10 倍', hot: true, d: at(0.5) }] : [{ t: 'ふつう' }] }))} d={at(0.2)} dp={at(0.08)} color={GREEN} />
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={30}>
        <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.2) }]} fontSize={26} width={960} />
        <div style={{ width: 760, ...col }}>
          <Pop d={at(0.6)}><Links nodes={HOMES.slice(0, 3)} papers={HOMES.slice(0, 3).map(() => ({ head: '通知先', items: [{ t: GOOD.hanako[0] }] }))} colW={250} paperH={160} d={at(0.68)} color={GREEN} /></Pop>
        </div>
      </Row>
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={70}>
        <Links nodes={[HOMES[0], HOMES[3]]} papers={[{ head: LIST, items: [{ t: GOOD.hanako[0] }] }, { head: LIST, items: [{ t: GOOD.kagerou[0] }, { t: GOOD.kagerou[1], hot: true, d: at(0.12) }] }]} colW={460} paperSize={42} d={-30} color={GREEN} />
        <Pop d={at(0.62)}><Phone list={GOOD.first} count={GOOD.others} empty h={480} /></Pop>
      </Row>
      <Pop d={at(0.74)}><Title size={40} color={GREEN}>花子さんの 家は、変わらない</Title></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '32px 10px' };
  return (
    <Center gap={36}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>設定を 1 つに まとめて、dict で 写した。安全？</Title></Row>
      <Pop><Card style={{ ...box(1660), padding: '30px 40px', ...col, gap: 20 }}>
        <Title size={32} color={C.dim}>初めの 設定（通知先と、チャイムの 音）</Title>
        <Pop d={at(0.12)}><Mono size={42} color={C.gold}>{'FIRST = {"notify": ["サポート係"], "sound": "ピンポン"}'}</Mono></Pop>
        <Title size={32} color={C.dim}>渡す 時</Title>
        <Pop d={at(0.38)}><Mono size={42} color={C.gold}>return dict(FIRST)</Mono></Pop>
      </Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.66)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.74)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <Title size={54} color={C.red}>B　まだ 危ない</Title>
      <Links
        nodes={[{ icon: '✉️', name: '花子の 設定' }, { icon: '✉️', name: '太郎の 設定' }, { icon: '✉️', name: 'カゲロウの 設定' }]}
        papers={[{ head: '中の 通知先は、同じ 1 つ', hot: true, items: [{ t: REC.shallow.hanako[0] }, { t: REC.shallow.hanako[1], hot: true, d: at(0.45) }] }]}
        colW={440}
        paperH={200}
        d={at(0.3)}
        color={C.red}
      />
      <Row gap={36}>
        <Pop d={at(0.54)}><Card color={C.red} style={{ ...box(780, 130), padding: 8, ...col, gap: 4 }}><Mono size={34} color={C.dim}>dict(FIRST)</Mono><Title size={46} color={C.red}>また、{num(REC.shallow.others)} 軒</Title></Card></Pop>
        <Pop d={at(0.76)}><Card color={GREEN} style={{ ...box(780, 130), padding: 8, ...col, gap: 4 }}><Mono size={34} color={C.dim}>copy.deepcopy(FIRST)</Mono><Title size={46} color={GREEN}>よその家は、{REC.deep.others} 軒</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.1)}><Card color={GREEN} style={{ ...box(1660, 220), ...col, gap: 20 }}><Title size={36} color={C.dim}>原本を、書き足せない 形に（タプル）</Title><Mono size={60} color={GREEN}>{'FIRST = ("サポート係",)'}</Mono></Card></Pop>
      <Pop d={at(0.6)}><Card color={C.gold} style={{ ...box(1660, 250), ...col, gap: 20 }}><Title size={36} color={C.dim}>写し忘れて、足そうとすると</Title><Mono size={36} color={C.gold}>{REC.frozen}</Mono><Title size={42}>その場で 止まるので、作った 人が 気づける</Title></Card></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={C.red} style={{ ...box(1640), padding: '40px 20px' }}><Title size={58}><span style={{ color: C.red }}>原本</span>を、そのまま 渡さない</Title></Card></Pop>
      <Pop d={at(0.48)}><Card color={GREEN} style={{ ...box(1640), padding: '40px 20px' }}><Title size={58}><span style={{ color: GREEN }}>中まで 写して</span>、1 人に 1 つ 渡す</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-375', '変えられる物を、写さずに 渡す'], ['OWASP Top 10:2025 A01', 'アクセス制御の 不備（親の CWE-668）'], ['ASVS V8.4.1', 'ほかの 利用者に 影響しない']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ラーメン屋さんのお好みカード" />,
  s1: S1,
  s2: S2,
  s3: S3,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab159_one_card" />,
  code: Code,
  run: Run,
  total: Total,
  small: Small,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  camel: Camel,
  parse: Parse,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  s4: S4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab159_one_card" at={useAt()} />,
};
