import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab164.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const FISHING = 40; // 釣り場だより（_live.py）
const num = (n: number) => n.toLocaleString('en-US');
const plain = (s: string) => s.replace(/^\w+: /, '');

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
/** steps のうち、いま出ている値 */
const useStep = <T,>(steps: [number, T][]): T => {
  const f = useCurrentFrame();
  return ([...steps].reverse().find(([d]) => f >= d) ?? steps[0])[1];
};
/** from から to のフレームで a → b に増える数 */
const useCount = (from: number, to: number, a: number, b: number) => Math.round(interpolate(useCurrentFrame(), [from, to], [a, b], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

/** 市のサイトのページ */
const Page: React.FC<{ text: string; color: string; w?: number; size?: number }> = ({ text, color, w = 860, size = 54 }) => (
  <Card color={color} style={{ ...box(w), padding: '0 0 34px', overflow: 'hidden' }}>
    <div style={{ background: color, padding: '10px 26px', marginBottom: 30 }}><Title size={32} color="#111">みなと市 お知らせ</Title></div>
    <Title size={size}>{text}</Title>
  </Card>
);
/** トイレの札 */
const Sign: React.FC<{ busy: boolean; w?: number }> = ({ busy, w = 200 }) => (
  <div style={{ width: w, boxSizing: 'border-box', background: busy ? C.red : GREEN, borderRadius: 14, padding: '10px 0', boxShadow: '0 8px 20px #0008' }}><Title size={w * 0.22} color="#111">{busy ? '使用中' : '空き'}</Title></div>
);
const Door: React.FC<{ busy: boolean; children?: React.ReactNode }> = ({ busy, children }) => (
  <div style={{ width: 290, height: 430, boxSizing: 'border-box', background: '#2b3a55', border: '6px solid #52678f', borderRadius: 14, ...col, justifyContent: 'flex-start', gap: 40, paddingTop: 44 }}><Sign busy={busy} w={220} /><div style={{ height: 170, ...col }}>{children}</div></div>
);
/** 40 ページの一覧。付いた札の数だけ赤くなる */
const Pages: React.FC<{ hot: (n: number) => string; w?: number }> = ({ hot, w = 88 }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `repeat(10, ${w}px)`, gap: 12 }}>{Array.from({ length: BAD.pages }, (_, i) => <div key={i} style={{ width: w, height: w * 0.86, borderRadius: 10, background: hot(i + 1), ...col }}><Title size={w * 0.36} color="#fff">{i + 1}</Title></div>)}</div>
);
const IDLE = '#26304a';

const Hook = () => {
  const at = useAt();
  const seen = useCount(at(0.7), at(0.86), 0, BAD.wrong);
  return (
    <Center gap={30}>
      <Row gap={60}>
        <div style={{ ...col, ...box(700, 390), gap: 14 }}><Big size={220}>🌀🏫🌊</Big><Pop d={at(0.18)}><Title size={56} color={C.fn}>体育館は、水の中</Title></Pop></div>
        <Pop d={at(0.42)}><Page text={BAD.text} color={C.red} w={960} size={58} /></Pop>
      </Row>
      <Pop d={at(0.7)}><Card color={C.red} style={{ ...box(1500, 190), ...col }}><Title size={64}>この 案内を 見た人　<span style={{ color: C.red, fontSize: 120 }}>{num(seen)}</span> 人</Title></Card></Pop>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（市も 人も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const n = useCount(at(0.2), at(0.45), 1, BAD.tries);
  return (
    <Center gap={50}>
      <Row gap={90}>
        <div style={{ ...col, gap: 16 }}><Big size={210}>👩‍💻</Big><Title size={44}>花子さん（市の 職員）</Title></div>
        <Pop d={at(0.15)}><Card color={C.gold} style={{ ...box(700, 300), ...col, gap: 16 }}><Title size={46} color={C.dim}>直そうとした 回数</Title><Title size={140} color={C.gold}>{n} 回</Title></Card></Pop>
      </Row>
      <Pop d={at(0.5)}><Card color={C.red} style={{ ...box(1500, 190), ...col }}><Title size={78} color={C.red}>「{plain(BAD.hanako.error)}」</Title></Card></Pop>
    </Center>
  );
};
const S1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const turned = (i: number) => f >= at(0.36 + i * 0.07);
  const x = interpolate(f, [at(0.3), at(0.68), at(0.8), at(0.95)], [0, 1240, 1240, 1500], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Center gap={20}>
      <Caps items={[[0, '札は、外から 裏返せる', C.gold], [at(0.68), '全部「使用中」。そして、帰った', C.red]]} />
      <Row gap={40}>{[0, 1, 2, 3, 4].map((i) => <Door key={i} busy={turned(i)} />)}</Row>
      <div style={{ width: 1610, height: 150, position: 'relative' }}><div style={{ position: 'absolute', left: x, top: 0 }}><Big size={130}>🕵️</Big></div></div>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Row gap={40}>{[0, 1, 2, 3, 4].map((i) => <Door key={i} busy><Pop d={at(0.05 + i * 0.03)}><Title size={40} color={C.dim}>中は 空</Title></Pop></Door>)}</Row>
      <Pop d={at(0.6)}><Row gap={40}><Big size={130}>😣🧍‍♀️🧍🧍‍♂️🧍‍♀️🧍</Big><Title size={54} color={C.red}>待つしか ない</Title></Row></Pop>
    </Center>
  );
};
const Form = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Caps items={[[0, '市のサイトの 編集画面', C.gold], [at(0.6), '札は、直しが 消えるのを 防ぐため', GREEN]]} />
      <Row gap={50}>
        <Pop d={at(0.2)}><div style={{ ...col, gap: 14 }}><Big size={150}>👨‍💻</Big><Title size={42}>太郎さん</Title><Title size={42} color={GREEN}>✔ 開いた</Title></div></Pop>
        <Card color={C.gold} style={{ ...box(820, 380), ...col, gap: 36 }}><Title size={50}>避難所の ページ</Title><Pop d={at(0.3)}><Sticker size={50} rotate={-3}>太郎さんが 編集中</Sticker></Pop></Card>
        <Pop d={at(0.42)}><div style={{ ...col, gap: 14 }}><Big size={150}>👩‍💻</Big><Title size={42}>花子さん</Title><Title size={42} color={C.red}>✖ 開けない</Title></div></Pop>
      </Row>
      <Pop d={at(0.46)}><Title size={50}>「{plain(REC.small.two.error)}」</Title></Pop>
    </Center>
  );
};
const Code = () => {
  const at = useAt();
  const card = (d: number, c: string, top: string, s: string) => <Pop d={d}><Card color={c} style={{ ...box(540, 120), padding: 6, ...col, gap: 4 }}><Title size={28} color={C.dim}>{top}</Title><Title size={38} color={c}>{s}</Title></Card></Pop>;
  return (
    <Center gap={26}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.13) }, { lines: [9], at: at(0.4) }]} fontSize={33} width={1560} />
      <Row gap={30}>
        {card(at(0.16), GREEN, '7 行目', '✔ ほかの 人が 編集中か')}
        {card(at(0.42), C.gold, '9 行目', '札に 名前を 書く')}
        {card(at(0.7), C.red, 'どこにも 無い 確かめ', '直せる 人か')}
      </Row>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  const n = useCount(at(0.66), at(0.86), 0, BAD.locked);
  return (
    <Center gap={34}>
      <Row gap={50}>
        <Big size={150}>🕵️</Big>
        <Pop d={at(0.18)}><Card color={GREEN} style={{ ...box(660, 170), padding: 10, ...col, gap: 10 }}><Title size={36} color={C.dim}>直せる ページ</Title><Title size={50} color={GREEN}>🎣 {BAD.openOwn.ok}だけ</Title></Card></Pop>
        <Pop d={at(0.44)}><Card color={C.red} style={{ ...box(660, 170), padding: 10, ...col, gap: 10 }}><Title size={36} color={C.dim}>開ける ページ</Title><Title size={50} color={C.red}>どれでも</Title></Card></Pop>
      </Row>
      <Card style={{ padding: '26px 30px' }}><Pages w={70} hot={(i) => (i <= n ? C.red : i === FISHING ? '#1d7a43' : IDLE)} /></Card>
      <Title size={50}>「カゲロウさんが 編集中」　<span style={{ color: C.red }}>{n} ページ</span></Title>
    </Center>
  );
};
const Total = () => {
  const at = useAt();
  const n = useCount(at(0.32), at(0.62), 1, BAD.tries);
  const p = interpolate(useCurrentFrame(), [at(0.05), at(0.3), at(0.72)], [0, 0.02, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Center gap={60}>
      <Row gap={60}>
        <Card color={C.fn} style={{ ...box(460, 280), ...col, gap: 16 }}><Big size={100}>🌊</Big><Title size={70} color={C.fn}>{BAD.flood}</Title></Card>
        <Pop d={at(0.3)}><Card color={C.red} style={{ ...box(560, 280), ...col, gap: 16 }}><Title size={40} color={C.dim}>花子さんが 断られた</Title><Title size={110} color={C.red}>{n} 回</Title></Card></Pop>
        <Pop d={at(0.74)}><Card color={C.gold} style={{ ...box(460, 280), ...col, gap: 16 }}><Big size={100}>🌅</Big><Title size={70} color={C.gold}>6:00</Title></Card></Pop>
      </Row>
      <div style={{ width: 1560, height: 30, borderRadius: 15, background: IDLE, overflow: 'hidden' }}><div style={{ width: `${p * 100}%`, height: '100%', background: C.red }} /></div>
      <Caps items={[[at(0.3), '5 分おきに、開こうとした', C.text], [at(0.76), '札を 外せる 係が 来たのは、朝', C.gold]]} />
    </Center>
  );
};
const Small = () => {
  const at = useAt();
  const S = REC.small;
  const cell = (d: number, top: string, s: string, sub: string) => <Pop d={d}><Card color={GREEN} style={{ ...box(550, 330), padding: 14, ...col, gap: 22 }}><Title size={36} color={C.dim}>{top}</Title><Title size={48} color={GREEN}>{s}</Title><Title size={29} color={C.dim}>{sub}</Title></Card></Pop>;
  return (
    <Center gap={56}>
      <Title size={56} color={C.gold}>作った 人は、気づかない</Title>
      <Row gap={36}>
        {cell(at(0.18), 'ふつうの 1 年', `✔ ${S.right} 回 正しい`, '直せる人が 開いて、保存する')}
        {cell(at(0.45), '2 人目が 開く', '✔ 断る', `「${plain(S.two.error)}」`)}
        {cell(at(0.68), 'カゲロウさんが 書き換える', '✔ 断る', `「${plain(S.write.error)}」`)}
      </Row>
    </Center>
  );
};
const Case: React.FC<{ id: string; name: string; cells: [string, string, string][]; ds: number[]; note: string }> = ({ id, name, cells, ds, note }) => (
  <Center gap={36}>
    <Pop><Card color={C.fire} style={{ ...box(1660, 210), ...col, gap: 18 }}><Mono size={60} color={C.gold}>{id}</Mono><Title size={42}>{name}</Title></Card></Pop>
    <Row gap={50}>{cells.map(([top, s, c], i) => <Pop key={s} d={ds[i]}><Card color={c} style={{ ...box(520, 260), padding: '20px 14px', ...col, gap: 20 }}><Big size={96}>{top}</Big><Title size={36} color={c === C.line ? C.text : c}>{s}</Title></Card></Pop>)}</Row>
    <Note>{note}</Note>
  </Center>
);
const DietPi = () => {
  const at = useAt();
  return <Case id="CVE-2023-38505" name="DietPi-Dashboard（小さな コンピューターの 管理画面）" ds={[at(0.45), at(0.66), at(0.82)]} note="NVD の CVSS 3.1 は 7.5。分類に CWE-412 が 入っている。0.6.2 で 直っている" cells={[['🤝', 'あいさつは 1 人ずつ', C.line], ['🤐', 'つないで、黙っている', C.gold], ['🚫', 'ほかの人は 入れない', C.red]]} />;
};
const Nextcloud = () => {
  const at = useAt();
  return <Case id="CVE-2026-82980" name="Nextcloud の「Files Lock」（ファイルに 鍵を かける 機能）" ds={[at(0.42), at(0.6), at(0.78)]} note="NVD に 載っている CVSS 3.0 は 6.3（HackerOne が 付けた 値）。NVD の 分類は CWE-287" cells={[['👤', 'ログインした 人なら だれでも', C.line], ['🔒', '他人の ファイルに 鍵', C.gold], ['💾', '持ち主が 保存できない', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={90}>
        <div style={{ ...col, gap: 24 }}><Door busy><Big size={150}>🧍‍♀️</Big></Door><Title size={44} color={GREEN}>中から かける 鍵</Title></div>
        <Pop d={at(0.3)}><div style={{ ...col, gap: 24 }}><div style={{ height: 430, ...col, gap: 20 }}><Big size={200}>🕵️</Big><Title size={90} color={C.red}>✖</Title></div><Title size={44} color={C.red}>外からは かからない</Title></div></Pop>
      </Row>
      <Pop d={at(0.52)}><Card color={GREEN} style={{ ...box(1500, 150), ...col }}><Title size={58}>「使用中」に できるのは、<span style={{ color: GREEN }}>中に 入れる人だけ</span></Title></Card></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7, 8], at: at(0.08) }]} fontSize={34} width={1640} />
      <Row gap={30}>
        <Pop d={at(0.34)}><Card color={C.gold} style={{ ...box(760, 120), padding: 8, ...col }}><Title size={42}>札の 前に、<span style={{ color: C.gold }}>直せる 人か</span></Title></Card></Pop>
        <Pop d={at(0.7)}><Card color={GREEN} style={{ ...box(560, 120), padding: 8, ...col }}><Title size={42} color={GREEN}>違う → 断る</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  const n = useCount(at(0.06), at(0.26), 0, GOOD.pages);
  return (
    <Center gap={36}>
      <Row gap={50}>
        <Card style={{ padding: '24px 26px' }}><Pages w={70} hot={(i) => (i > n ? IDLE : i === FISHING ? '#1d7a43' : '#5b6072')} /></Card>
        <Card color={GREEN} style={{ ...box(640, 330), ...col, gap: 14 }}><Title size={38} color={C.dim}>🕵️ 断った</Title><Title size={96} color={GREEN}>{Math.min(n, GOOD.refused)} ページ</Title><Title size={32} color={C.dim}>「{plain(GOOD.openOther.error!)}」</Title></Card>
      </Row>
      <Pop d={at(0.56)}><Row gap={50}>
        <Page text={GOOD.text} color={GREEN} w={900} size={52} />
        <Card color={C.gold} style={{ ...box(640, 200), padding: 10, ...col, gap: 14 }}><Title size={42}>花子さん　<span style={{ color: GREEN }}>{GOOD.tries} 回で 直せた</span></Title><Pop d={at(0.76)}><Title size={42}>古い 案内を 見た人　<span style={{ color: GREEN }}>{GOOD.wrong} 人</span></Title></Pop></Card>
      </Row></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '30px 10px' };
  return (
    <Center gap={36}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>直した 後。花子さんは、直せる？</Title></Row>
      <Pop d={at(0.16)}><Card style={{ ...box(1600), padding: '30px 40px' }}>
        <Row gap={70}>
          <div style={{ ...col, gap: 10 }}><Big size={130}>👨‍💼</Big><Title size={42}>太郎さん <span style={{ color: GREEN }}>（直せる 人）</span></Title></div>
          <Pop d={at(0.36)}><div style={{ ...col, gap: 24 }}><Title size={46}>避難所の ページを <span style={{ color: C.gold }}>開いたまま</span></Title><Title size={46}>パソコンを 閉じて、🏠 帰った</Title></div></Pop>
        </Row>
      </Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.72)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　直せる</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　直せない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const L = REC.limit;
  return (
    <Center gap={24}>
      <Title size={50} color={C.red}>B　直せない</Title>
      <Pop d={at(0.1)}><Card color={C.red} style={{ ...box(1640, 130), padding: 10, ...col }}><Title size={54} color={C.red}>「{plain(L.before.error)}」</Title></Card></Pop>
      <Pop d={at(0.28)}><Card color={GREEN} style={{ ...box(1640, 160), padding: 10, ...col, gap: 10 }}><Title size={48}>⏰ 期限を 付ける：<span style={{ color: GREEN }}>{L.minutes} 分で 外れる</span></Title><Pop d={at(0.42)}><Title size={42} color={GREEN}>✔ 花子さんが 開けた</Title></Pop></Card></Pop>
      <Pop d={at(0.58)}><Card color={C.red} style={{ ...box(1640, 170), padding: 10, ...col, gap: 12 }}><Title size={46}>期限 <span style={{ color: C.red }}>だけ</span>だと：🕵️ 切れる 前に、開き直す</Title><Pop d={at(0.76)}><Title size={42} color={C.red}>朝まで {L.onlyTries} 回とも「編集中」</Title></Pop></Card></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  const V = REC.version;
  return (
    <Center gap={36}>
      <Title size={54} color={GREEN}>札を やめて、版の 番号で くらべる</Title>
      <Row gap={40}>
        <Pop d={at(0.22)}><Card color={C.gold} style={{ ...box(500, 250), ...col, gap: 20 }}><Title size={40} color={C.dim}>2 人が 開く</Title><Title size={70} color={C.gold}>第 {V.seen} 版</Title></Card></Pop>
        <Pop d={at(0.46)}><Card color={GREEN} style={{ ...box(500, 250), ...col, gap: 20 }}><Title size={40} color={C.dim}>花子さんが 保存</Title><Title size={56} color={GREEN}>✔ 第 {V.now} 版に</Title></Card></Pop>
        <Pop d={at(0.62)}><Card color={C.red} style={{ ...box(560, 250), padding: 10, ...col, gap: 20 }}><Title size={40} color={C.dim}>太郎さんが 保存</Title><Title size={56} color={C.red}>{V.seen} ≠ {V.now}</Title><Title size={29}>「{plain(V.taro.error)}」</Title></Card></Pop>
      </Row>
      <Pop d={at(0.82)}><Title size={50}>開いたままの 人がいても、<span style={{ color: GREEN }}>だれも 待たない</span></Title></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.1)}><Card color={C.gold} style={{ ...box(1640), padding: '40px 20px' }}><Title size={54}>だれでも かけられる 鍵は、<span style={{ color: C.gold }}>みんなを 止める 道具</span></Title></Card></Pop>
      <Pop d={at(0.6)}><Card color={GREEN} style={{ ...box(1640), padding: '40px 20px' }}><Title size={60}><span style={{ color: GREEN }}>かけられる 人</span>を 決めて、<span style={{ color: GREEN }}>期限</span>を 付ける</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-412', '外から 自由に かけられる 鍵'], ['ASVS V15.4.3', '鍵を、関係ない 所から 変えさせない']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="トイレの「使用中」" />,
  s1: S1,
  s2: S2,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab164_occupied_sign" />,
  form: Form,
  code: Code,
  run: Run,
  total: Total,
  small: Small,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  dietpi: DietPi,
  nextcloud: Nextcloud,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  s4: S4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab164_occupied_sign" at={useAt()} />,
};
