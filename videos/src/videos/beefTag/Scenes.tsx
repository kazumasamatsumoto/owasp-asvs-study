import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab163.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const GOOD_PRICE = 771; // 世界一周の、正しい料金の番号（_live.py）
const INK = '#2b2b33';
const num = (n: number) => n.toLocaleString('en-US');
const yen = (n: number) => `${num(n)} 円`;
const man = (n: number) => `${num(n / 10000)} 万円`;
const plain = (s: string) => s.replace('ValueError: ', '');
const worth = `${Math.floor(BAD.worth / 1e8)} 億 ${num((BAD.worth % 1e8) / 10000)} 万円`;
const paid = `${Math.floor(BAD.paid / 10000)} 万 ${(BAD.paid % 10000) / 1000} 千円`;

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

/** スーパーの値札 */
const Tag: React.FC<{ name: string; price: string; w?: number; tilt?: number }> = ({ name, price, w = 330, tilt = 0 }) => (
  <div style={{ width: w, boxSizing: 'border-box', background: '#fff', border: '6px solid #e0b400', borderRadius: 14, padding: '12px 10px 16px', transform: `rotate(${tilt}deg)`, boxShadow: '0 12px 30px #0008' }}>
    <Title size={w * 0.15} color={INK}>{name}</Title>
    <Title size={w * 0.24} color="#c4002f">{price}</Title>
  </div>
);
/** 送られる 2 つの番号 */
const FormCard: React.FC<{ title: string; tour: React.ReactNode; price: React.ReactNode; color: string; w?: number }> = ({ title, tour, price, color, w = 760 }) => (
  <Card color={color} style={{ ...box(w), padding: '28px 20px', ...col, gap: 24 }}>
    <Title size={46} color={color}>{title}</Title>
    <Title size={46}>旅行の 番号　{tour}</Title>
    <Title size={46}>料金の 番号　{price}</Title>
  </Card>
);

const Hook = () => {
  const at = useAt();
  const got = useCount(at(0.38), at(0.55), 0, BAD.got);
  return (
    <Center gap={36}>
      <Row gap={60}>
        <Card color={C.gold} style={{ ...box(800, 520), ...col, gap: 30 }}>
          <Title size={50}>🚢 世界一周 100 日</Title>
          <Title size={64} color={C.dim}><span style={{ textDecoration: 'line-through' }}>{yen(REC.world.yen)}</span></Title>
          <Pop d={at(0.2)}><Title size={150} color={C.gold}>{yen(BAD.first.yen)}</Title></Pop>
        </Card>
        <Card color={C.red} style={{ ...box(800, 520), ...col, gap: 26 }}>
          <Title size={44} color={C.dim}>取られた 部屋</Title>
          <Title size={150} color={C.red}>{got} 部屋</Title>
          <Pop d={at(0.52)}><Title size={60}>{worth}分</Title></Pop>
          <Pop d={at(0.78)}><Title size={48} color={C.gold}>払ったのは {paid}</Title></Pop>
        </Card>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（旅行会社も 人も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={70}>
        <div style={{ ...col, gap: 16 }}><Big size={210}>👩💰</Big><Title size={44}>花子さん</Title></div>
        <Pop d={at(0.1)}><Card color={GREEN} style={{ ...box(860, 260), ...col, gap: 20 }}><Title size={46} color={C.dim}>ためた お金</Title><Title size={90} color={GREEN}>{yen(REC.world.yen)}</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Card color={C.red} style={{ ...box(1500, 200), ...col }}><Title size={86} color={C.red}>「{plain(BAD.hanako.error)}」</Title></Card></Pop>
    </Center>
  );
};
const S1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const t = interpolate(f, [at(0.3), at(0.62)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Center gap={44}>
      <Caps items={[[0, '🕵️ カゲロウさん、売り場にて', C.gold], [at(0.62), '和牛に、もやしの 値札', C.red]]} />
      <div style={{ position: 'relative', width: 1500, height: 560 }}>
        <Card color={C.line} style={{ position: 'absolute', left: 0, top: 0, ...box(640, 560), ...col, justifyContent: 'flex-start', gap: 14 }}><Big size={210}>🌱</Big><Title size={50}>もやし</Title></Card>
        <Card color={C.gold} style={{ position: 'absolute', left: 860, top: 0, ...box(640, 560), ...col, justifyContent: 'flex-start', gap: 14 }}><Big size={210}>🥩</Big><Title size={50}>和牛</Title></Card>
        <div style={{ position: 'absolute', left: 155 + 860 * t, top: 375 - Math.sin(t * Math.PI) * 170 }}><Tag name="もやし" price="38 円" tilt={-5 + 10 * t} /></div>
      </div>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={80}>
        <div style={{ ...col, gap: 18 }}><Big size={230}>🥩</Big><Tag name="もやし" price="38 円" tilt={5} /></div>
        <Title size={90} color={C.dim}>→</Title>
        <Card color={GREEN} style={{ ...box(700, 420), ...col, gap: 20 }}><Title size={44} color={C.dim}>🛒 レジ</Title><Pop d={at(0.24)}><Title size={60} color={GREEN}>ピッ</Title></Pop><Pop d={at(0.31)}><Title size={150} color={C.gold}>38 円</Title></Pop></Card>
      </Row>
      <Row gap={36}>
        <Pop d={at(0.43)}><Card color={GREEN} style={{ ...box(480, 140), padding: 10, ...col }}><Title size={46} color={GREEN}>✔ 和牛は 本物</Title></Card></Pop>
        <Pop d={at(0.56)}><Card color={GREEN} style={{ ...box(480, 140), padding: 10, ...col }}><Title size={46} color={GREEN}>✔ 値札も 本物</Title></Card></Pop>
        <Pop d={at(0.7)}><Card color={C.red} style={{ ...box(560, 140), padding: 10, ...col }}><Title size={46} color={C.red}>✖ 組み合わせ</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Form = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={60} color={C.gold}>ボタンを 押すと、番号が 2 つ 送られる</Title>
      <Row gap={60}>
        <Pop d={at(0.5)}><FormCard title="🚢 世界一周" color={C.gold} tour={REC.world.tour} price={GOOD_PRICE} /></Pop>
        <Pop d={at(0.7)}><FormCard title="⛴️ 港めぐり 30 分" color={C.fn} tour={REC.harbor.tour} price={BAD.form.price} /></Pop>
      </Row>
      <Row gap={60}>
        <Pop d={at(0.58)}><Title size={60} color={C.gold}><span style={{ display: 'inline-block', width: 760 }}>{yen(REC.world.yen)}</span></Title></Pop>
        <Pop d={at(0.78)}><Title size={60} color={C.fn}><span style={{ display: 'inline-block', width: 760 }}>{yen(REC.harbor.yen)}</span></Title></Pop>
      </Row>
    </Center>
  );
};
const Code = () => {
  const at = useAt();
  const card = (d: number, c: string, top: string, s: string) => <Pop d={d}><Card color={c} style={{ ...box(540, 130), padding: 8, ...col, gap: 8 }}><Title size={28} color={C.dim}>{top}</Title><Title size={38} color={c}>{s}</Title></Card></Pop>;
  return (
    <Center gap={24}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.12) }, { lines: [7], at: at(0.25) }, { lines: [8], at: at(0.42) }]} fontSize={30} width={1500} />
      <Row gap={30}>
        {card(at(0.44), GREEN, '8 行目', '✔ 両方 あるか')}
        {card(at(0.66), C.red, 'どこにも 無い 確かめ', 'その 旅行の 料金か')}
      </Row>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  const price = useStep<number>([[0, GOOD_PRICE], [at(0.48), BAD.form.price]]);
  const hot = price === BAD.form.price;
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Big size={180}>🕵️</Big>
        <FormCard w={1000} title="🚢 世界一周の 申し込み" color={hot ? C.red : C.gold} tour={BAD.form.tour} price={<span style={{ color: hot ? C.red : C.text }}>{price}{hot ? '（港めぐり）' : ''}</span>} />
      </Row>
      <Pop d={at(0.64)}><Card color={C.red} style={{ ...box(1640, 270), ...col, gap: 20 }}>
        <Title size={46} color={GREEN}>✔ 予約できました：{BAD.sample[0].tour}</Title>
        <Pop d={at(0.72)}><Row gap={50}><Title size={70} color={C.dim}><span style={{ textDecoration: 'line-through' }}>{yen(REC.world.yen)}</span></Title><Title size={110} color={C.gold}>{yen(BAD.sample[0].yen)}</Title></Row></Pop>
      </Card></Pop>
    </Center>
  );
};
const Total = () => {
  const at = useAt();
  const got = useCount(at(0.05), at(0.5), 0, BAD.got);
  return (
    <Center gap={44}>
      <Row gap={60}>
        <Card style={{ padding: '30px 34px', ...col, gap: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(20, 30px)', gap: 7 }}>{Array.from({ length: BAD.rooms }, (_, i) => <div key={i} style={{ width: 30, height: 30, borderRadius: 6, background: i < got ? C.red : '#1c2436' }} />)}</div>
          <Title size={38} color={C.dim}>🚢 世界一周の 部屋</Title>
        </Card>
        <Card color={C.red} style={{ ...box(560, 440), ...col, gap: 20 }}><Title size={40} color={C.dim}>カゲロウさんの 部屋</Title><Title size={150} color={C.red}>{got}</Title><Title size={44} color={C.dim}>／ {BAD.rooms} 部屋</Title></Card>
      </Row>
      <Pop d={at(0.62)}><Title size={66}>払ったのは <span style={{ color: C.gold }}>{yen(BAD.paid)}</span><span style={{ color: C.dim }}>（本当は {yen(BAD.worth)}）</span></Title></Pop>
    </Center>
  );
};
const Small = () => {
  const at = useAt();
  const S = REC.small;
  const cell = (d: number, top: string, s: string, sub: string) => <Pop d={d}><Card color={GREEN} style={{ ...box(550, 330), padding: 14, ...col, gap: 22 }}><Title size={36} color={C.dim}>{top}</Title><Title size={48} color={GREEN}>{s}</Title><Title size={30} color={C.dim}>{sub}</Title></Card></Pop>;
  return (
    <Center gap={56}>
      <Title size={56} color={C.gold}>作った 人は、気づかない</Title>
      <Row gap={36}>
        {cell(at(0.2), 'ふつうの 予約', `✔ ${S.right} 人 正しい`, '画面では、正しい 組しか 選べない')}
        {cell(at(0.45), '「1 円」と 書き足す', '✔ 効かない', `金額は 表から 読む：${yen(S.amount.yen)}`)}
        {cell(at(0.7), '無い 番号を 送る', '✔ 断る', `「${plain(S.noPrice.error)}」`)}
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
const Typo = () => {
  const at = useAt();
  return <Case id="CVE-2026-150599" name="TYPO3 の 拡張機能「Event management and registration」" ds={[at(0.55), at(0.68), at(0.84)]} note="NVD に 載っている CVSS 4.0 は 6.3（TYPO3 が 付けた 値）。8.6.4 と 9.0.7 で 直っている" cells={[['📅', '有効な 料金が 無い イベント', C.line], ['🏷️', '別の イベントの 料金', C.gold], ['💸', '違う 金額で 申し込める', C.red]]} />;
};
const Linux = () => {
  const at = useAt();
  return <Case id="CVE-2026-90413" name="Linux カーネル（iSER：ネットワーク越しの ディスクの 部品）" ds={[at(0.18), at(0.45), at(0.74)]} note="NVD に 載っている CVSS 3.1 は 9.1（kernel.org が 付けた 値）。NVD に 分類の 番号は まだ 無い。修正版が 出ている" cells={[['📏', '「この 長さです」と 申告', C.line], ['📦', '届いた 長さと くらべない', C.gold], ['🧠', 'メモリの 外まで 読む', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={90}>
        <Pop d={at(0.2)}><div style={{ ...col, gap: 24 }}><Tag name="もやし" price="38 円" w={420} /><Title size={44} color={C.dim}>値札の 名前</Title></div></Pop>
        <Big size={230}>🧑‍💼</Big>
        <Pop d={at(0.52)}><div style={{ ...col, gap: 24 }}><Big size={220}>🥩</Big><Title size={44} color={C.dim}>手元の 品物</Title></div></Pop>
      </Row>
      <Pop d={at(0.64)}><Card color={GREEN} style={{ ...box(1300, 180), ...col }}><Title size={64}>もやし <span style={{ color: C.red }}>≠</span> 牛　→　<span style={{ color: GREEN }}>止める</span></Title></Card></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [10, 11], at: at(0.08) }]} fontSize={25} maxLines={13} width={1500} />
      <Row gap={30}>
        <Pop d={at(0.3)}><Card color={C.gold} style={{ ...box(560, 100), padding: 8, ...col }}><Title size={38}>料金の 表の 旅行：<span style={{ color: C.gold }}>{REC.harbor.tour}</span></Title></Card></Pop>
        <Pop d={at(0.5)}><Card color={C.gold} style={{ ...box(560, 100), padding: 8, ...col }}><Title size={38}>送られた 旅行：<span style={{ color: C.gold }}>{BAD.form.tour}</span></Title></Card></Pop>
        <Pop d={at(0.76)}><Card color={GREEN} style={{ ...box(420, 100), padding: 8, ...col }}><Title size={38} color={GREEN}>違う → 断る</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  const n = useCount(at(0.08), at(0.3), 0, GOOD.refused);
  return (
    <Center gap={46}>
      <Card color={GREEN} style={{ ...box(1640, 330), ...col, gap: 18 }}><Title size={44} color={C.dim}>🕵️ {BAD.rooms} 回 送って、断った 数</Title><Title size={110} color={GREEN}>{n} 回</Title><Title size={36} color={C.dim}>「{plain(GOOD.first.error)}」</Title></Card>
      <Pop d={at(0.5)}><Card color={C.gold} style={{ ...box(1640, 240), ...col, gap: 20 }}><Title size={64}>👩🚢 花子さん、世界一周へ</Title><Title size={56} color={C.gold}>✔ {yen(GOOD.hanako.yen)}で 予約</Title></Card></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '32px 10px' };
  return (
    <Center gap={36}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>「部屋の 種類」を 足した。安全？</Title></Row>
      <Pop d={at(0.18)}><Card style={{ ...box(1660), padding: '30px 40px', ...col, gap: 26 }}>
        <Row gap={70}><Title size={46}>🛏️ 内側の 部屋 <span style={{ color: C.gold }}>{man(REC.world.yen)}</span></Title><Title size={46}>👑 スイート <span style={{ color: C.gold }}>{man(REC.suite.suite)}</span></Title></Row>
        <Pop d={at(0.48)}><Title size={42} color={GREEN}>✔ 旅行と 料金の 組は、確かめたまま</Title></Pop>
      </Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.74)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.82)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={54} color={C.red}>B　まだ 危ない</Title>
      <Pop d={at(0.12)}><Card color={C.red} style={{ ...box(1640, 190), ...col, gap: 14 }}><Title size={38} color={C.dim}>予約できた 部屋：{REC.suite.booking.room}</Title><Title size={64}><span style={{ color: C.dim, textDecoration: 'line-through' }}>{man(REC.suite.suite)}</span>　→　<span style={{ color: C.red }}>{man(REC.suite.booking.yen)}</span></Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.42)}><Card color={GREEN} style={{ ...box(800, 190), ...col, gap: 16 }}><Title size={42}>旅行 と 料金</Title><Title size={46} color={GREEN}>✔ どちらも 世界一周</Title></Card></Pop>
        <Pop d={at(0.56)}><Card color={C.red} style={{ ...box(800, 190), ...col, gap: 16 }}><Title size={42}>部屋の 種類 と 料金</Title><Title size={46} color={C.red}>✖ 見ていない</Title></Card></Pop>
      </Row>
      <Pop d={at(0.7)}><Title size={52}>項目が 増えたら、<span style={{ color: GREEN }}>確かめる 組も 増える</span></Title></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Row gap={40}>
        <Card color={C.red} style={{ ...box(700, 180), ...col, gap: 14 }}><Title size={36} color={C.dim}>2 つ 受け取る</Title><Title size={46} color={C.red}>旅行の 番号 ＋ 料金の 番号</Title></Card>
        <Title size={70} color={C.dim}>→</Title>
        <Pop d={at(0.12)}><Card color={GREEN} style={{ ...box(860, 180), ...col, gap: 14 }}><Title size={36} color={C.dim}>1 つだけ 受け取る</Title><Title size={50} color={GREEN}>料金の 番号</Title></Card></Pop>
      </Row>
      <Pop d={at(0.34)}><Title size={50}>旅行は、<span style={{ color: GREEN }}>料金の 表から 読む</span></Title></Pop>
      <Pop d={at(0.54)}><Card color={GREEN} style={{ ...box(1660, 160), ...col }}><Title size={68}>{BAD.form.price}　→　⛴️ {REC.derive.cheapTour}　<span style={{ color: GREEN }}>{yen(REC.derive.cheap.yen)}</span></Title></Card></Pop>
      <Pop d={at(0.8)}><Title size={44} color={C.dim}>食い違いようが ない</Title></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.1)}><Card color={C.gold} style={{ ...box(1640), padding: '40px 20px' }}><Title size={54}>1 つずつ 正しくても、<span style={{ color: C.gold }}>組み合わせ</span>は 正しいとは 限らない</Title></Card></Pop>
      <Pop d={at(0.66)}><Card color={GREEN} style={{ ...box(1640), padding: '40px 20px' }}><Title size={60}><span style={{ color: GREEN }}>組で、確かめる</span></Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-1288', '入力の 中の 食い違いを、確かめない'], ['ASVS V2.2.3', '関連する データの 組み合わせを、確かめる']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="もやしの値札" />,
  s1: S1,
  s2: S2,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab163_sprout_tag" />,
  form: Form,
  code: Code,
  run: Run,
  total: Total,
  small: Small,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  typo: Typo,
  linux: Linux,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  s4: S4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab163_sprout_tag" at={useAt()} />,
};
