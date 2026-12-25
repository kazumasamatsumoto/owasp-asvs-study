import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab96.json';

type Look = { count: number; total: number; paid: number };
type Result = { steps: Look[]; delivered: number; worth: number; paid: number };
type Run = { honest: Result; attack: Result; after_paid: Result };
const EX = REC.exercise as Run;
const HALF = REC.halfway as Run;
const SO = REC.solution as Run;
const INK = '#222';
const BAD = '#c1121f';
const num = (n: number) => n.toLocaleString('en-US');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const paper = { background: '#fff', borderRadius: 22, overflow: 'hidden', fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 24px 60px #0008', boxSizing: 'border-box' as const, textAlign: 'center' as const };
const wide = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };

/** n 人前のお寿司 */
const Sushi: React.FC<{ n: number; size?: number; cols?: number }> = ({ n, size = 60, cols = 10 }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(n, cols)}, ${size * 1.3}px)`, justifyContent: 'center', fontSize: size, lineHeight: 1.3 }}>
    {Array.from({ length: n }, (_, i) => <span key={i}>🍣</span>)}
  </div>
);

const Hook = () => {
  const at = useAt();
  const r = EX.attack;
  return (
    <Center gap={30}>
      <Row gap={60}>
        <Card color={C.gold} style={{ width: 960, boxSizing: 'border-box', textAlign: 'center' }}>
          <Label>届いた お寿司</Label>
          <Sushi n={r.delivered} />
          <Title size={64} color={C.gold}>{r.delivered} 人前 ＝ {num(r.worth)} 円分</Title>
        </Card>
        <Pop d={at(0.5)}>
          <Card color={C.red} style={{ width: 600, boxSizing: 'border-box', textAlign: 'center' }}>
            <Label>払った お金</Label>
            <Title size={120} color={C.red}>{num(r.paid)} 円</Title>
            <Title size={44}>1 人前の 値段</Title>
          </Card>
        </Pop>
      </Row>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（お店も 決済会社も 架空。通信も 支払いも していない）</Title>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const step = (no: string, icon: string, a: string, b: string, color: string, d: number) => (
    <Pop d={d}><Card color={color} style={{ width: 500, height: 380, boxSizing: 'border-box', textAlign: 'center', padding: '24px 20px' }}><Title size={40} color={color}>{no}</Title><div style={{ fontSize: 100, lineHeight: 1.4 }}>{icon}</div><Title size={42}>{a}</Title><Title size={42} color={color}>{b}</Title></Card></Pop>
  );
  return (
    <Center gap={40}>
      <Title size={50}>値段は <span style={{ color: C.gold }}>書き換えていない</span></Title>
      <Row gap={30}>
        {step('①', '📝', '注文を 保存', '30 人前', C.fire, at(0.22))}
        {step('②', '🛒', 'かごを 減らす', '1 人前', C.gold, at(0.46))}
        {step('③', '💳', '支払い方法を', '選ぶ', C.red, at(0.66))}
      </Row>
      <Pop d={at(0.84)}><Sticker>CWE-841</Sticker></Pop>
    </Center>
  );
};

/** 引っ越し屋さんの紙。fixed があると、線で消して書き直す */
const Slip: React.FC<{ icon: string; who: string; name: string; color: string; boxes?: number; fixed?: number; d?: number }> = ({ icon, who, name, color, boxes = 30, fixed, d = 0 }) => (
  <div style={{ ...paper, width: 560, height: 410, border: `8px solid ${color}` }}>
    <div style={{ background: color, color: '#fff', fontSize: 40, padding: '10px 0' }}>{icon} {name}</div>
    <div style={{ fontSize: 32, color: '#777', marginTop: 16 }}>見るのは {who}</div>
    <div style={{ fontSize: fixed ? 60 : 110, lineHeight: 1.3, textDecoration: fixed ? 'line-through' : undefined, color: fixed ? '#999' : INK }}>{boxes} 箱</div>
    {fixed ? <Pop d={d}><div style={{ fontSize: 110, lineHeight: 1.2, color: BAD }}>{fixed} 箱</div></Pop> : null}
  </div>
);
const BLUE = '#2b5d8a';
const BROWN = '#a8651e';
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={52}>🚚 引っ越し屋さんの 申し込み</Title>
      <Row gap={80}>
        <Pop d={at(0.28)}><Slip icon="📦" name="作業の 紙" who="運ぶ人" color={BLUE} /></Pop>
        <Pop d={at(0.5)}><Slip icon="💴" name="料金の 紙" who="会計の人" color={BROWN} /></Pop>
      </Row>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={30}><Actor icon="🧑" name="" size={90} /><Title size={52} color={C.gold}>「やっぱり、1 箱に します」</Title></Row>
      <Row gap={80}>
        <Slip icon="📦" name="作業の 紙" who="運ぶ人" color={BLUE} />
        <Slip icon="💴" name="料金の 紙" who="会計の人" color={BROWN} fixed={1} d={at(0.36)} />
      </Row>
      <Pop d={at(0.76)}><Title size={54}>1 箱の 料金で <span style={{ color: C.red }}>30 箱を 運んでしまった</span></Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const line = (a: string, b: string, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={{ width: 560, boxSizing: 'border-box', textAlign: 'center' }}><Title size={48}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={{ width: 860, boxSizing: 'border-box', textAlign: 'center' }}><Title size={48}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={32}>
      {line('📦 作業の 紙', '🍣 注文の 品物（items）', at(0.02))}
      {line('💴 料金の 紙', '💰 注文の 合計（total）', at(0.2))}
      <Pop d={at(0.4)}><Title size={50}>決まった 順番や 手順が 守られたかを 確かめない</Title></Pop>
      <Pop d={at(0.7)}><Title size={70} color={C.red}>CWE-841</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.36) }]} fontSize={38} width={1760} />
      <Pop d={at(0.7)}><Title size={54}><span style={{ color: C.gold }}>total</span> は 直す。<span style={{ color: C.red }}>items は 古いまま</span></Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return <Center><CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [8, 9], at: at(0.12) }, { lines: [5, 6], at: at(0.6) }]} fontSize={38} width={1760} /></Center>;
};

/** 保存された注文（記録の値） */
const Order: React.FC<{ head: string; v: Look; hot?: boolean; color?: string }> = ({ head, v, hot, color = C.fire }) => (
  <Card color={color} style={{ width: 780, boxSizing: 'border-box', textAlign: 'center' }}>
    <Title size={40} color={color}>{head}</Title>
    <div style={{ height: 20 }} />
    <Row gap={30}><Mono size={40} color={C.dim}>items</Mono><Title size={76}>{v.count} 人前</Title></Row>
    <Row gap={30}><Mono size={40} color={C.dim}>total</Mono><Title size={76} color={hot ? C.red : C.text}>{num(v.total)} 円</Title></Row>
  </Card>
);
const Steps = () => {
  const at = useAt();
  const [a, b] = EX.attack.steps;
  return (
    <Center gap={44}>
      <Title size={44}>お店に 保存された 注文（記録）</Title>
      <Row gap={40}>
        <Pop d={at(0.06)}><Order head="① 注文を 保存した" v={a} /></Pop>
        <Pop d={at(0.4)}><Title size={80} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.46)}><Order head="③ 支払い方法を 選んだ" v={b} hot color={C.red} /></Pop>
      </Row>
      <Pop d={at(0.8)}><Title size={54}>品物は 30 人前の まま、<span style={{ color: C.red }}>合計だけ 1 人前</span></Title></Pop>
    </Center>
  );
};
const Attack = () => {
  const at = useAt();
  const r = EX.attack;
  return (
    <Center gap={36}>
      <Row gap={36}>
        <Card color={C.gold} style={{ width: 480, boxSizing: 'border-box', textAlign: 'center' }}><Label>払われた 金額</Label><Title size={76}>{num(r.paid)} 円</Title></Card>
        <Pop d={at(0.18)}><Title size={90} color={GREEN}>＝</Title></Pop>
        <Pop d={at(0.18)}><Card color={C.gold} style={{ width: 480, boxSizing: 'border-box', textAlign: 'center' }}><Label>注文の 合計</Label><Title size={76}>{num(r.steps[2].total)} 円</Title></Card></Pop>
        <Pop d={at(0.42)}><Sticker size={52} color={GREEN}>支払い済み</Sticker></Pop>
      </Row>
      <Pop d={at(0.6)}>
        <Card color={C.red} style={{ width: 1500, boxSizing: 'border-box', textAlign: 'center' }}>
          <Label>👨‍🍳 厨房が 作って 届けた お寿司（記録）</Label>
          <Sushi n={r.delivered} size={56} cols={15} />
          <Title size={64} color={C.red}>{r.delivered} 人前</Title>
        </Card>
      </Pop>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  const box = (a: string, b: string, color: string) => <Card color={color} style={{ width: 460, boxSizing: 'border-box', textAlign: 'center' }}><Title size={44}>{a}</Title><div style={{ height: 10 }} /><Title size={56} color={color}>{b}</Title></Card>;
  return (
    <Center gap={50}>
      <Row gap={30}>
        {box('払われた 金額', '2,500 円', C.gold)}
        <Pop d={at(0.2)}><Title size={90} color={GREEN}>＝</Title></Pop>
        {box('合計', '2,500 円', C.gold)}
        <Pop d={at(0.7)}><Title size={90} color={C.red}>≠</Title></Pop>
        <Pop d={at(0.7)}>{box('品物', '30 人前', C.red)}</Pop>
      </Row>
      <Row gap={120}>
        <Pop d={at(0.24)}><Title size={48} color={GREEN}>✔ お店は ここを 確かめた</Title></Pop>
        <Pop d={at(0.78)}><Title size={48} color={C.red}>✘ ここは 見ていない</Title></Pop>
      </Row>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={48}>
      <Title size={58} color={C.gold}>CVE-2026-159698（番号の公表：2026 年 12 月 25 日）</Title>
      <Pop d={at(0.4)}><Card color={C.fire} style={wide}><Label>飲食店が 注文サイトを 作るための ソフト</Label><Title size={96}>TastyIgniter</Title></Card></Pop>
      <Pop d={at(0.66)}><Title size={44}>弱点が あったのは 画面の 部品 <span style={{ color: C.gold }}>ti-theme-orange</span></Title></Pop>
    </Center>
  );
};
const Cause = () => {
  const at = useAt();
  const box = (l: string, a: string, b: string, color: string) => <Card color={color} style={{ width: 660, boxSizing: 'border-box', textAlign: 'center' }}><Label>{l}</Label><Title size={100} color={color}>{a}</Title><Title size={42}>{b}</Title></Card>;
  return (
    <Center gap={40}>
      <Title size={44}>見つけた人の 手元の 試験（開発元の 発表から）</Title>
      <Row gap={40}>
        <Pop d={at(0.18)}>{box('注文の 品物', '279.80', '20 個', C.gold)}</Pop>
        <Pop d={at(0.44)}><Title size={80} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.46)}>{box('支払い済みに なった 金額', '13.99', '1 個分', C.red)}</Pop>
      </Row>
      <Pop d={at(0.82)}><Title size={50}>会員登録も <span style={{ color: C.red }}>いらない</span></Title></Pop>
      <Pop d={at(0.86)}><Title size={28} color={C.dim}>悪用されたという 発表は 見つかっていない（2026 年 12 月 26 日 時点）</Title></Pop>
    </Center>
  );
};
const Cvss = () => <CvssCard score="7.5" sev="High" source="CVSS 3.1（VulnCheck）" at={useAt()} chips={[['PR:N', '権限が いらない'], ['C:N', '情報は 漏れない'], ['I:H', '注文が 正しくなくなる']]} />;

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={60}>
        <Slip icon="📦" name="作業の 紙" who="運ぶ人" color={BLUE} fixed={1} d={at(0.3)} />
        <Pop d={at(0.3)}><div style={{ fontSize: 100 }}>🔗</div></Pop>
        <Slip icon="💴" name="料金の 紙" who="会計の人" color={BROWN} fixed={1} d={at(0.3)} />
      </Row>
      <Row gap={70}>
        <Pop d={at(0.34)}><Title size={50} color={GREEN}>いつも いっしょに 書き直す</Title></Pop>
        <Pop d={at(0.66)}><Title size={50} color={C.gold}>🔒 受け取ったら もう 書き直さない</Title></Pop>
      </Row>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  const w = { width: 800, height: 480, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  const box = (l: string, r: Result, color: string, d1: number, d2: number) => (
    <Card color={color} style={w}>
      <Label>{l}</Label>
      <Pop d={d1}><Title size={40}>払った</Title><Title size={84}>{num(r.paid)} 円</Title></Pop>
      <div style={{ height: 24 }} />
      <Pop d={d2}><Title size={40}>届いた</Title><Title size={84} color={GREEN}>{r.delivered} 人前</Title></Pop>
    </Card>
  );
  return (
    <Center>
      <Row gap={56}>
        <Pop d={at(0.04)}>{box('🛒 かごを 減らして 払った（記録）', SO.attack, GREEN, at(0.16), at(0.3))}</Pop>
        <Pop d={at(0.5)}>{box('🧑 ふつうに 30 人前を 頼んだ（記録）', SO.honest, C.gold, at(0.74), at(0.8))}</Pop>
      </Row>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.08)}><Card color={GREEN} style={wide}><Title size={50}>🔗 品物と 合計を <span style={{ color: GREEN }}>1 つの トランザクション</span>で 保存</Title><div style={{ height: 8 }} /><Title size={38} color={C.dim}>両方 書けるか、どちらも 書かないか</Title></Card></Pop>
      <Pop d={at(0.52)}><Card color={GREEN} style={wide}><Title size={50}>📦 発送の 前に もう一度 比べる</Title><div style={{ height: 8 }} /><Title size={44} color={GREEN}>品物の 値段 ＝ 払われた 金額？</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.1)}><Title size={68}>品物と 合計は <span style={{ color: GREEN }}>いつも いっしょに 書き直す</span></Title></Pop>
      <Pop d={at(0.56)}><Title size={68}>支払いが 済んだ 注文は <span style={{ color: C.gold }}>もう 変えない</span></Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-841', '決まった 手順が 守られない'], ['OWASP Top 10:2025 A06', '安全でない設計'], ['ASVS V2.3.1', '決めた 順番どおりに 進める']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { width: 700, height: 140, boxSizing: 'border-box' as const, textAlign: 'center' as const, padding: '14px 30px' };
  return (
    <Center gap={34}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>お店は 守れる？</Title></Row>
      <Pop d={at(0.08)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [6, 7], at: at(0.12) }]} fontSize={34} width={1600} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.66)}><Card style={w}><Label>A</Label><Title size={44}>守れる</Title></Card></Pop>
        <Pop d={at(0.76)}><Card style={w}><Label>B</Label><Title size={44}>守れない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const r = HALF.after_paid;
  const box = (head: string, v: Look, color: string) => (
    <Card color={color} style={{ width: 780, boxSizing: 'border-box', textAlign: 'center' }}>
      <Title size={40} color={color}>{head}</Title>
      <div style={{ height: 14 }} />
      <Title size={84}>{v.count} 人前</Title>
      <Title size={42} color={GREEN}>支払い済み（{num(v.paid)} 円）</Title>
    </Card>
  );
  return (
    <Center gap={40}>
      <Title size={64} color={GREEN}>B　守れない</Title>
      <Row gap={40}>
        <Pop d={at(0.14)}>{box('先に 1 人前を 払う', r.steps[0], C.fire)}</Pop>
        <Pop d={at(0.36)}><Title size={80} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.4)}>{box('かごを 増やして 選び直す', r.steps[1], C.red)}</Pop>
      </Row>
      <Pop d={at(0.72)}><Title size={60} color={C.red}>{num(r.paid)} 円で {r.delivered} 人前が 届いた（記録）</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="引っ越し屋さんの、2 枚の紙" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab96_small_total" />,
  code: Code,
  steps: Steps,
  attack: Attack,
  why: Why,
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
  outro: () => <OutroCard lab="lab96_small_total" at={useAt()} />,
};
