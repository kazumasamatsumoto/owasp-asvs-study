import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab167.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const LAB = 'lab167_tanuki_shoulders';
const plain = (s: string) => s.replace(/^\w+: /, '');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const Big: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 150 }) => <div style={{ fontSize: size, lineHeight: 1.1, textAlign: 'center', whiteSpace: 'nowrap' }}>{children}</div>;

/** from から to のフレームで a → b に変わる数 */
const useCount = (from: number, to: number, a: number, b: number) => Math.round(interpolate(useCurrentFrame(), [from, to], [a, b], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

const ANIMALS = ['🦁', '🐘', '🐻', '🦒', '🐼', '🐵', '🐯', '🦓', '🦩', '🐧', '🦘', '🐨', '🦊', '🐺', '🦛', '🐫'];
/** 62 のおり。n 番目まで開く */
const Cages: React.FC<{ n: number; w?: number }> = ({ n, w = 92 }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, width: (w + 8) * 16 }}>
    {Array.from({ length: REC.cages }, (_, i) => {
      const open = i < n;
      return (
        <div key={i} style={{ ...box(w, w), ...col, borderRadius: 12, border: `4px solid ${open ? C.red : '#4b5878'}`, background: open ? '#4a1420' : '#1a2238', position: 'relative', fontSize: w * 0.56, lineHeight: 1, overflow: 'hidden' }}>
          <span style={{ opacity: open ? 1 : 0.55 }}>{ANIMALS[(i * 5) % ANIMALS.length]}</span>
          {open ? null : <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(90deg, transparent 0 14px, #8a97b8 14px 18px)' }} />}
        </div>
      );
    })}
  </div>
);
/** 仕事 1 つ */
const Job: React.FC<{ icon: string; name: string; sub?: string; c?: string; w?: number; h?: number }> = ({ icon, name, sub, c = C.line, w = 520, h = 270 }) => (
  <Card color={c} style={{ ...box(w, h), padding: 12, ...col, gap: 16 }}><Big size={90}>{icon}</Big><Title size={40}>{name}</Title>{sub ? <Title size={34} color={c === C.line ? C.dim : c}>{sub}</Title> : null}</Card>
);
/** 棚とおまんじゅうと、下に立つタヌキ。reach が true なら届いて、おまんじゅうが無くなる */
const Shelf: React.FC<{ tanuki: number; mark?: string; c: string; high?: boolean; gone?: boolean; w?: number; h?: number }> = ({ tanuki, mark, c, high, gone, w = 480, h = 600 }) => (
  <Card color={c} style={{ ...box(w, h), padding: 0, position: 'relative', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', left: 40, right: 40, top: high ? 100 : 170, height: 16, background: '#a16207', borderRadius: 6 }} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: high ? 26 : 96 }}>{gone ? <Title size={44} color={C.red}>からっぽ</Title> : <Big size={64}>🥮🥮🥮</Big>}</div>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 84, ...col }}>{Array.from({ length: tanuki }, (_, i) => <div key={i} style={{ fontSize: 230, lineHeight: 0.74 }}>🦝</div>)}</div>
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 18 }}><Title size={42} color={c}>{mark}</Title></div>
  </Card>
);

const Hook = () => {
  const at = useAt();
  const n = useCount(at(0.14), at(0.42), 0, BAD.open);
  return (
    <Center gap={30}>
      <Title size={60}>🌙 夜の 動物園　開いた おり <span style={{ color: C.red }}>{n} ／ {REC.cages}</span></Title>
      <Cages n={n} />
      <Pop d={at(0.62)}><Card color={C.red} style={{ ...box(1500, 170), ...col }}><Title size={62}>🍿 売店の 係　→　👑 <span style={{ color: C.red }}>園長に なった</span></Title></Card></Pop>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（動物園も 人も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Title size={52}>🍿 売店の 係に 任せた 仕事</Title>
      <Row gap={60}>
        <Pop d={at(0.16)}><Job icon="📒" name="名簿の メールを 直す" sub="✔ 安全" c={GREEN} w={680} h={300} /></Pop>
        <Pop d={at(0.28)}><Job icon="🔗" name="決め直す リンクを 送る" sub="✔ 安全" c={GREEN} w={680} h={300} /></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={90} color={C.gold}>では、どうやって？</Title></Pop>
    </Center>
  );
};
const S1 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50}>店主が、1 匹ずつ 確かめる</Title>
      <Row gap={80}>
        <Pop d={at(0.34)}><Shelf tanuki={1} mark="届かない。よし" c={GREEN} /></Pop>
        <Pop d={at(0.68)}><Shelf tanuki={1} mark="届かない。よし" c={GREEN} /></Pop>
      </Row>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const gone = f > at(0.6);
  return (
    <Center gap={36}>
      <Title size={50}>🌙 その夜、<span style={{ color: C.gold }}>肩車</span></Title>
      <Pop d={at(0.18)}><Shelf tanuki={2} mark={gone ? '全部、無くなった' : f > at(0.42) ? '届いた' : ''} c={C.red} gone={gone} w={620} h={620} /></Pop>
    </Center>
  );
};
const Form = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={52} color={C.gold}>動物園の 係の アプリ</Title>
      <Row gap={50}>
        <Pop d={at(0.18)}><Card color={C.line} style={{ padding: '24px 26px', ...col, gap: 22 }}><Title size={42}>🍿 売店の 係</Title><Row gap={20}><Pop d={at(0.32)}><Job icon="📒✏️" name="メールを 直す" w={410} /></Pop><Pop d={at(0.48)}><Job icon="🔗📨" name="リンクを 送る" w={410} /></Pop></Row></Card></Pop>
        <Pop d={at(0.76)}><Card color={C.gold} style={{ padding: '24px 26px', ...col, gap: 22 }}><Title size={42} color={C.gold}>👑 園長だけ</Title><Job icon="🦁🔓" name="おりを 全部 開ける" w={450} c={C.gold} /></Card></Pop>
      </Row>
      <Pop d={at(0.6)}><Note>リンク：パスワードを 忘れた 人が、開いて、新しい パスワードを 決める</Note></Pop>
    </Center>
  );
};
const CodeTags: React.FC<{ tags: [string, string, string][]; ds: number[]; w?: number; down?: boolean }> = ({ tags, ds, w = 540, down }) => (
  <div style={{ display: 'flex', flexDirection: down ? 'column' : 'row', gap: 30 }}>
    {tags.map(([k, s, c], i) => <Pop key={k} d={ds[i]}><Card color={c} style={{ ...box(w, 116), padding: 6, ...col, gap: 6 }}><Title size={26} color={C.dim}>{k}</Title><Title size={36} color={c}>{s}</Title></Card></Pop>)}
  </div>
);
const Code = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <CodePanel snippet={K.CODE} maxLines={14} steps={[{ lines: [], at: 0 }, { lines: [8, 9], at: at(0.14) }, { lines: [15, 16], at: at(0.42) }, { lines: [17], at: at(0.7) }]} fontSize={27} width={1250} />
      <CodeTags down w={460} ds={[at(0.18), at(0.46), at(0.74)]} tags={[['8 行目', '名簿の 係か', GREEN], ['15 行目', 'リンクの 係か', GREEN], ['17 行目', '名簿の メールに 届く', C.gold]]} />
    </Center>
  );
};
const Single = () => {
  const at = useAt();
  const side = (d: number, d2: number, icon: string, name: string, res: string, sub: string) => (
    <Pop d={d}><Card style={{ ...box(810, 400), padding: 14, ...col, gap: 18 }}>
      <Big size={110}>{icon}</Big><Title size={46}>{name}</Title><Title size={34} color={C.dim}>{sub}</Title>
      <Pop d={d2}><Title size={50} color={GREEN}>{res}</Title></Pop>
    </Card></Pop>
  );
  return (
    <Center gap={26}>
      <Title size={54} color={C.gold}>作った 人も、1 つずつ 確かめた</Title>
      <Row gap={40}>
        {side(at(0.16), at(0.34), '📒✏️', '園長の メールを 直す だけ', '✔ 園長に なれない', `園長で ログイン →「${plain(REC.editOnly.login)}」`)}
        {side(at(0.54), at(0.74), '🔗📨', '園長に リンクを 送る だけ', '✔ 届くのは、園長', `園長の 箱に ${REC.sendOnly.boss} 通　自分の 箱に ${REC.sendOnly.mine} 通`)}
      </Row>
      <Pop d={at(0.88)}><Title size={50}>どちらも、よし</Title></Pop>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={48}>🍿 売店の カゲロウさん</Title>
      <Pop d={at(0.22)}><Card color={C.gold} style={{ ...box(1640, 210), padding: 12, ...col, gap: 20 }}><Title size={42}>① 園長の メールを 直す</Title><Row gap={30}><Mono size={40} color={C.dim}>園長@zoo.example</Mono><Title size={44} color={C.fire}>→</Title><Mono size={40} color={C.red}>kagerou@evil.example</Mono></Row></Card></Pop>
      <Pop d={at(0.52)}><Card color={C.gold} style={{ ...box(1640, 120), padding: 12, ...col }}><Title size={42}>② 園長へ、決め直す リンクを 送る</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.76)}><Card style={{ ...box(800, 230), ...col, gap: 14 }}><Title size={38} color={C.dim}>👑 園長の 箱</Title><Title size={76} color={C.dim}>{BAD.boss} 通</Title></Card></Pop>
        <Pop d={at(0.8)}><Card color={C.red} style={{ ...box(800, 230), ...col, gap: 14 }}><Title size={38} color={C.dim}>🍿 カゲロウさんの 箱</Title><Title size={76} color={C.red}>🔗 {BAD.mine} 通</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Open = () => {
  const at = useAt();
  const n = useCount(at(0.68), at(0.86), 0, BAD.open);
  return (
    <Center gap={30}>
      <Row gap={26}>
        <Pop d={at(0.04)}><Job icon="🔑" name="パスワードを 決め直す" w={500} h={210} /></Pop>
        <Arrow d={at(0.26)} />
        <Pop d={at(0.3)}><Job icon="👑" name="園長として 入れた" c={C.red} w={500} h={210} /></Pop>
        <Arrow d={at(0.5)} />
        <Pop d={at(0.54)}><Job icon="🔓" name="「全部 開ける」" c={C.red} w={400} h={210} /></Pop>
      </Row>
      <Cages n={n} w={84} />
      <Title size={52}>開いた おり　<span style={{ color: C.red }}>{n} ／ {REC.cages}</span></Title>
    </Center>
  );
};
const Year = () => {
  const at = useAt();
  const Y = REC.year;
  const cell = (d: number, icon: string, top: string, s: string) => <Pop d={d}><Card color={GREEN} style={{ ...box(800, 330), padding: 14, ...col, gap: 20 }}><Big size={90}>{icon}</Big><Title size={40} color={C.dim}>{top}</Title><Title size={64} color={GREEN}>{s}</Title></Card></Pop>;
  return (
    <Center gap={44}>
      <Title size={56} color={C.gold}>ふつうに 使うと、何も 起きない（1 年）</Title>
      <Row gap={40}>
        {cell(at(0.3), '📒', '名簿の 直し', `✔ ${Y.clerk} ／ ${Y.edits} 件`)}
        {cell(at(0.54), '🔗', '正しい 人に 届いた リンク', `✔ ${Y.links} ／ ${Y.edits} 件`)}
      </Row>
      <Pop d={at(0.76)}><Title size={42} color={C.dim}>案内の 係が 名簿を 直そうと すると →「{plain(Y.guide)}」</Title></Pop>
    </Center>
  );
};
const Case: React.FC<{ id: string; name: string; cells: [string, string, string][]; ds: number[]; note: string }> = ({ id, name, cells, ds, note }) => (
  <Center gap={36}>
    <Pop><Card color={C.fire} style={{ ...box(1660, 210), ...col, gap: 18 }}><Mono size={60} color={C.gold}>{id}</Mono><Title size={42}>{name}</Title></Card></Pop>
    <Row gap={50}>{cells.map(([icon, s, c], i) => <Pop key={s} d={ds[i]}><Card color={c} style={{ ...box(520, 260), padding: '20px 14px', ...col, gap: 24 }}><Big size={96}>{icon}</Big><Title size={36} color={c === C.line ? C.text : c}>{s}</Title></Card></Pop>)}</Row>
    <Note>{note}</Note>
  </Center>
);
const FooSales = () => {
  const at = useAt();
  return <Case id="CVE-2026-77183" name="FooSales（WordPress の お店の レジの 部品）" ds={[at(0.34), at(0.62), at(0.8)]} note="NVD に 載っている CVSS 3.1 は 8.8（Wordfence が 付けた 値）。1.43.0 までが 対象" cells={[['🧾✏️', 'レジ係が、メールを 変える', C.line], ['🔑', 'パスワードを 決め直す', C.gold], ['👑💥', '管理者に なれた', C.red]]} />;
};
const Invoice = () => {
  const at = useAt();
  return <Case id="CVE-2026-100371" name="InvoicePlane（請求書の アプリ）" ds={[at(0.3), at(0.72), at(0.86)]} note="NVD に 載っている CVSS 4.0 は 8.7（GitHub が 付けた 値）。1.7.2 が 対象で、その後に 直された" cells={[['🔑🚫', 'パスワードの 変更は 断る', GREEN], ['✉️✏️', 'メールの 変更は 通る', C.gold], ['👑💥', '一番上の 管理者に なれた', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50}>「<span style={{ color: C.gold }}>重ねたら</span>、どこまで 届くか」</Title>
      <Row gap={90}>
        <Pop d={at(0.36)}><Shelf tanuki={2} mark="重ねて 確かめる" c={C.gold} w={560} h={620} /></Pop>
        <Pop d={at(0.74)}><Card color={GREEN} style={{ ...box(560, 620), padding: 0, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 22 }}><Big size={64}>🥮🥮🥮</Big></div>
          <div style={{ position: 'absolute', left: 40, right: 40, top: 96, height: 16, background: '#a16207', borderRadius: 6 }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 128 }}><Title size={40} color={C.gold}>↕ すきま</Title></div>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 84, ...col }}>{[0, 1].map((i) => <div key={i} style={{ fontSize: 230, lineHeight: 0.74 }}>🦝</div>)}</div>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 18 }}><Title size={42} color={GREEN}>肩車でも、届かない</Title></div>
        </Card></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={22}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [10, 11], at: at(0.12) }, { lines: [12], at: at(0.58) }]} fontSize={28} width={1680} />
      <CodeTags w={810} ds={[at(0.2), at(0.62)]} tags={[['10 行目：相手に できることが、全部、自分にも できるか', '1 つでも 無ければ、断る', GREEN], ['12 行目', '前の メールに 知らせる', C.gold]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  const Y = REC.yearGood;
  const cell = (d: number, top: string, s: string) => <Pop d={d}><Card color={GREEN} style={{ ...box(530, 230), padding: 12, ...col, gap: 18 }}><Title size={36} color={C.dim}>{top}</Title><Title size={48} color={GREEN}>{s}</Title></Card></Pop>;
  return (
    <Center gap={36}>
      <Row gap={36}>
        {cell(at(0.1), '園長の メールを 直す', '✔ 断った')}
        {cell(at(0.26), 'リンクが 届いたのは', `👑 園長（${GOOD.boss} 通）`)}
        {cell(at(0.42), '開いた おり', `${GOOD.open} ／ ${REC.cages}`)}
      </Row>
      <Pop d={at(0.12)}><Note>「{plain(GOOD.edit)}」</Note></Pop>
      <Pop d={at(0.54)}><Card style={{ ...box(1662), padding: '24px 30px', ...col, gap: 22 }}>
        <Title size={40} color={C.dim}>ふつうの 1 年の、名簿の 直し {Y.edits} 件</Title>
        <div style={{ display: 'flex', width: 1580, height: 110, borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ width: `${(Y.clerk / Y.edits) * 100}%`, background: '#166534', ...col }}><Title size={44}>🍿 売店 {Y.clerk} 件</Title></div>
          <div style={{ flex: 1, background: '#92400e', ...col }}><Title size={44}>👑 園長 {Y.boss} 件</Title></div>
        </div>
      </Card></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '26px 10px' };
  return (
    <Center gap={34}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>仕事を 分ければ、安全？</Title></Row>
      <Row gap={50}>
        <Pop d={at(0.24)}><Job icon="🍿📒" name="売店：名簿" sub={`開いた おり ${REC.splitShop.open}`} c={GREEN} w={780} h={280} /></Pop>
        <Pop d={at(0.34)}><Job icon="🗺️🔗" name="案内：リンク" sub={`開いた おり ${REC.splitGuide.open}`} c={GREEN} w={780} h={280} /></Pop>
      </Row>
      <Pop d={at(0.48)}><Title size={46}>1 つの 係では、<span style={{ color: GREEN }}>もう 園長に なれない</span></Title></Pop>
      <Row gap={40}>
        <Pop d={at(0.72)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Badge: React.FC<{ day: string; icon: string; name: string; job: string; tilt: number }> = ({ day, icon, name, job, tilt }) => (
  <div style={{ ...box(430, 290), ...col, gap: 14, background: '#fff8e7', border: `8px solid ${C.fire}`, borderRadius: 18, transform: `rotate(${tilt}deg)`, boxShadow: '0 24px 60px #0008' }}>
    <Title size={34} color="#555">{day}</Title><Title size={58} color="#222">{icon} {name}</Title><Title size={38} color="#b45309">{job}</Title>
  </div>
);
const AnswerScene = () => {
  const at = useAt();
  const n = useCount(at(0.74), at(0.86), 0, REC.splitBoth.open);
  return (
    <Center gap={44}>
      <Title size={56} color={C.red}>B　まだ 危ない</Title>
      <Row gap={56}>
        <div style={{ ...col, gap: 10 }}><Big size={190}>🧑‍🍳</Big><Title size={40}>カゲロウさん</Title></div>
        <Pop d={at(0.22)}><Badge day="平日" icon="🍿" name="売店" job="📒 名簿" tilt={-3} /></Pop>
        <Pop d={at(0.36)}><Badge day="日曜" icon="🗺️" name="案内" job="🔗 リンク" tilt={3} /></Pop>
      </Row>
      <Pop d={at(0.64)}><Card color={C.red} style={{ ...box(1400, 170), ...col }}><Title size={64}>また 開いた おり　<span style={{ color: C.red }}>{n} ／ {REC.cages}</span></Title></Card></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={54} color={C.gold}>係ごとではなく、<span style={{ color: C.text }}>1 人ごとに 足す</span></Title>
      <Row gap={24}>
        <Pop d={at(0.3)}><Job icon="📒" name="名簿" w={380} /></Pop>
        <Title size={90} color={C.fire}>＋</Title>
        <Pop d={at(0.42)}><Job icon="🔗" name="リンク" w={380} /></Pop>
        <Title size={90} color={C.fire}>＝</Title>
        <Pop d={at(0.66)}><Job icon="👑" name="園長に なれる" c={C.red} w={480} /></Pop>
      </Row>
      <Pop d={at(0.8)}><Title size={46}>つなげると、<span style={{ color: C.red }}>何が できるか</span>を 見る</Title></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.1)}><Card color={C.red} style={{ ...box(1660), padding: '40px 20px' }}><Title size={60}>1 つずつ 安全でも、<span style={{ color: C.red }}>つなげると 危ない</span></Title></Card></Pop>
      <Pop d={at(0.48)}><Card color={GREEN} style={{ ...box(1660), padding: '40px 20px' }}><Title size={52}>自分より 強い人の メールや パスワードは、<span style={{ color: GREEN }}>さわらせない</span></Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-268', '権限を つなげて、できないはずの ことを する'], ['ASVS V8.2.2', 'データごとに、さわってよい人かを 確かめる'], ['ASVS V6.3.7', 'メールなどが 変わったら、本人に 知らせる']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="肩車のタヌキ" />,
  s1: S1,
  s2: S2,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub={`labs/${LAB}`} />,
  form: Form,
  code: Code,
  single: Single,
  run: Run,
  open: Open,
  year: Year,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  foosales: FooSales,
  invoice: Invoice,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  s4: S4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab={LAB} at={useAt()} />,
};
