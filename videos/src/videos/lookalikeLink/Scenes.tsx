import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab86.json';

type Got = { url: string; label: string; asked: string[]; result: string; cards: Record<string, number> };
const EX: Record<string, Got> = REC.exercise;
const SO: Record<string, Got> = REC.solution;
const FAKE = 'そっくりな偽物';
const SHOP = 'いつものお店';
// 英字とキリル文字が同じ形で出る字体（トークアプリの画面の代わり）
const link = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;

const Url: React.FC<{ children: React.ReactNode; size?: number; color?: string }> = ({ children, size = 60, color = '#1d4ed8' }) => (
  <span style={{ fontFamily: link, fontWeight: 700, fontSize: size, color, whiteSpace: 'nowrap' }}>{children}</span>
);

/** トークの画面。リンクの名前は、記録の label をそのまま出す */
const Talk: React.FC<{ v: Got; width?: number }> = ({ v, width = 800 }) => (
  <div style={{ width, boxSizing: 'border-box', background: '#cfe3d4', borderRadius: 28, padding: '24px 30px 30px', fontFamily: sans, fontWeight: 900, color: '#222', boxShadow: '0 24px 60px #0008' }}>
    <div style={{ fontSize: 30, color: '#456' }}>💬 トーク</div>
    <div style={{ background: '#fff', borderRadius: 22, padding: '22px 30px', marginTop: 14 }}>
      <div style={{ fontSize: 36, lineHeight: 1.45 }}>おせちの お支払いは<br />こちらから お願いします</div>
      <div style={{ marginTop: 16, background: '#eef2ff', borderRadius: 14, padding: '14px 22px' }}><Url size={v.label.length > 18 ? 48 : 56}>{v.label}</Url></div>
    </div>
  </div>
);

/** 着いた先と、カード番号が何件たまったか（記録の result・cards） */
const Arrived: React.FC<{ v: Got }> = ({ v }) => {
  const bad = v.result === FAKE;
  const color = bad ? C.red : GREEN;
  return (
    <Card color={color} style={{ width: 700, boxSizing: 'border-box', textAlign: 'center' }}>
      <Label>着いた先（記録）</Label>
      <Title size={60} color={color}>{bad ? '🦹 ' : '🏪 '}{v.result}</Title>
      <div style={{ height: 20 }} />
      <Title size={42}>届いた カード番号 💳 {v.cards[v.result]} 件</Title>
    </Card>
  );
};

const Hook = () => {
  const at = useAt();
  const box = { width: 1300, boxSizing: 'border-box' as const, background: '#fff', borderRadius: 24, padding: '26px 50px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 24px 60px #0008' };
  return (
    <Center gap={36}>
      <div style={box}><Url size={100}>{EX.shop.label}</Url><Title size={50} color="#15803d">🏪 本物</Title></div>
      <div style={{ ...box, outline: `8px solid ${C.red}` }}><Url size={100}>{EX.one.label}</Url><Pop d={at(0.2)}><Title size={50} color="#c1121f">🦹 偽物</Title></Pop></div>
      <Pop d={at(0.58)}><Title size={60} color={C.red}>💳 カード番号が 偽のお店に {EX.one.cards[FAKE]} 件</Title></Pop>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（お店もサイトも架空）</Title>
    </Center>
  );
};

const Letters: React.FC<{ s: string; hot: number[]; d: number }> = ({ s, hot, d }) => (
  <Row gap={14}>
    {[...s].map((c, i) => (
      <div key={i} style={{ width: 150, height: 170, borderRadius: 18, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <Url size={120} color="#222">{c}</Url>
        {hot.includes(i) ? <Pop d={d} style={{ position: 'absolute', inset: -8, border: `8px solid ${C.red}`, borderRadius: 24 }}>{null}</Pop> : null}
      </div>
    ))}
  </Row>
);

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={40}><Title size={46} color={GREEN}>本物</Title><Letters s={EX.shop.label.split('.')[0]} hot={[]} d={0} /></Row>
      <Row gap={40}><Title size={46} color={C.red}>偽物</Title><Letters s={EX.one.label.split('.')[0]} hot={[0]} d={at(0.24)} /></Row>
      <Pop d={at(0.44)}><Row gap={40}><Title size={52}>1 文字目だけ <span style={{ color: C.red }}>別の国の字</span></Title><Sticker>CWE-1007</Sticker></Row></Pop>
    </Center>
  );
};

/** 札の付いた代金箱 */
const Box: React.FC<{ tag: string; ruby?: string; color: string; note?: string; d: number; noteAt?: number }> = ({ tag, ruby, color, note, d, noteAt = 0 }) => (
  <Pop d={d} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <div style={{ width: 420, background: '#f6f1e3', borderRadius: 16, textAlign: 'center', fontFamily: sans, fontWeight: 900, color: '#222', padding: '14px 0 22px' }}>
      <div style={{ fontSize: 44, height: 62, color: '#c1121f' }}>{ruby}</div>
      <div style={{ fontSize: 170, lineHeight: 1.1 }}>{tag}</div>
    </div>
    <div style={{ width: 520, height: 190, marginTop: -6, background: '#8a5a2b', border: '8px solid #5d3a17', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 90 }}>💰</div>
    <div style={{ height: 76, marginTop: 14 }}>{note ? <Pop d={noteAt}><Title size={46} color={color}>{note}</Title></Pop> : null}</div>
  </Pop>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={160}>
        <Box tag="カニ" color={GREEN} note="カタカナ" d={0} noteAt={at(0.38)} />
        <Box tag="力二" color={C.red} note="漢字の「力」と「二」" d={at(0.12)} noteAt={at(0.72)} />
      </Row>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={70}>
        <Box tag="カニ" color={GREEN} note="お店の箱" d={0} noteAt={at(0.72)} />
        <Actor icon="👩" name="「カニだ」" d={at(0.05)} />
        <Pop d={at(0.44)}><div style={{ fontSize: 90 }}>💴<span style={{ color: C.fire }}>→</span></div></Pop>
        <Box tag="力二" color={C.red} note="知らない人の箱" d={0} noteAt={at(0.72)} />
      </Row>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const card = { width: 760, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={50}>
      <Row gap={80}>
        <Title size={56}>🏷️ 札 ＝ <span style={{ color: C.fire }}>URL</span></Title>
        <Pop d={at(0.12)}><Title size={56}>📦 箱 ＝ <span style={{ color: C.fire }}>サイト</span></Title></Pop>
      </Row>
      <Row gap={50}>
        <Pop d={at(0.28)}><Card color={GREEN} style={card}><Label>👩 人</Label><Title size={64} color={GREEN}>字の「形」で読む</Title></Card></Pop>
        <Pop d={at(0.48)}><Card color={C.gold} style={card}><Label>🤖 機械</Label><Title size={64} color={C.gold}>字の「番号」で読む</Title></Card></Pop>
      </Row>
      <Pop d={at(0.72)}><Title size={52} color={C.red}>番号が 違えば まったく別の 行き先</Title></Pop>
    </Center>
  );
};

const code = (snippet: typeof K.CODE, fontSize: number, ...steps: [number[], number][]) => () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={snippet} maxLines={13} steps={[{ lines: [], at: 0 }, ...steps.map(([lines, d]) => ({ lines, at: at(d) }))]} fontSize={fontSize} width={1720} />
    </Center>
  );
};
const Code = code(K.CODE, 36, [[8], 0.3], [[14], 0.66]);
const Fix = code(K.FIX, 31, [[8], 0.12], [[15, 16], 0.64]);

const Normal = () => {
  const at = useAt();
  return <Center gap={40}><Row gap={40}><Talk v={EX.shop} /><Arrow d={at(0.3)} /><Pop d={at(0.36)}><Arrived v={EX.shop} /></Pop></Row></Center>;
};
const Attack = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={40}><Talk v={EX.one} /><Arrow d={at(0.46)} /><Pop d={at(0.5)}><Arrived v={EX.one} /></Pop></Row>
      <Pop d={at(0.22)}><Title size={46}>画面の 名前は さっきと 同じに 見える</Title></Pop>
    </Center>
  );
};

const Codes = () => {
  const at = useAt();
  const one = (v: Got, no: string, color: string, name: string, who: string, d: number) => (
    <Card color={color} style={{ width: 720, boxSizing: 'border-box', textAlign: 'center' }}>
      <Label>{who}</Label>
      <Url size={220} color={color}>{v.label[0]}</Url>
      <Pop d={d}><Mono size={64} color={C.gold}>{no}</Mono><div style={{ height: 10 }} /><Title size={46}>{name}</Title></Pop>
    </Card>
  );
  return <Center><Row gap={70}>{one(EX.shop, REC.codes.shop, GREEN, '英語の 字', '本物の 1 文字目', at(0.2))}<Title size={110} color={C.red}>≠</Title>{one(EX.one, REC.codes.one, C.red, 'キリル文字', '偽物の 1 文字目', at(0.5))}</Row></Center>;
};

/** ブラウザのアドレス欄 */
const Bar: React.FC<{ children: React.ReactNode; width?: number }> = ({ children, width = 1200 }) => (
  <div style={{ width, boxSizing: 'border-box', background: '#e5e7eb', borderRadius: 24, padding: 14 }}>
    <div style={{ background: '#fff', borderRadius: 999, padding: '8px 40px' }}><span style={{ fontFamily: 'system-ui, sans-serif', fontWeight: 600, fontSize: 56, color: '#222', whiteSpace: 'nowrap' }}>🔒 {children}</span></div>
  </div>
);
const APPLE_ALL = '\u0430\u0440\u0440\u04cf\u0435.com';

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Title size={54} color={C.gold}>2017 年 4 月　研究者の 実演</Title></Pop>
      <Pop d={at(0.34)}><Bar>{APPLE_ALL}</Bar></Pop>
      <Pop d={at(0.62)}><Title size={60}>全部 <span style={{ color: C.red }}>キリル文字</span>の 別のサイト</Title></Pop>
      <Pop d={at(0.76)}><Title size={34} color={C.dim}>図は再現。当時の Chrome・Firefox・Opera で 見分けられなかった</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop d={at(0.2)}><Card color={GREEN} style={{ width: 1500, boxSizing: 'border-box', padding: '18px 40px' }}><Label>1 文字だけ キリル文字（英語と 混ざっている）</Label><Bar width={1000}>xn--pple-43d.com</Bar><div style={{ height: 14 }} /><Title size={42} color={GREEN}>別の書き方で 見せるので 気づける</Title></Card></Pop>
      <Pop d={at(0.62)}><Card color={C.red} style={{ width: 1500, boxSizing: 'border-box', padding: '18px 40px' }}><Label>全部 キリル文字（混ざっていない）</Label><Bar width={1000}>{APPLE_ALL}</Bar><div style={{ height: 14 }} /><Title size={42} color={C.red}>そのまま 見せていた</Title></Card></Pop>
    </Center>
  );
};

const Cvss = () => <CvssCard score="6.5" sev="Medium" at={useAt()} chips={[['CVE-2017-5060', 'Chrome の アドレス欄'], ['UI:R', '相手が リンクを開く'], ['Chrome 58', 'で 修正']]} />;

const St4 = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={160}>
        <Box tag="カニ" ruby="かに" color={GREEN} note="ここに 入れる" d={0} noteAt={at(0.7)} />
        <Box tag="力二" ruby="ちから・に" color={C.red} note="カニではない！" d={at(0.1)} noteAt={at(0.7)} />
      </Row>
    </Center>
  );
};

const Ask: React.FC<{ v: Got; d: number }> = ({ v, d }) => (
  <div style={{ width: 760, boxSizing: 'border-box', background: '#fff', borderRadius: 24, padding: '28px 36px', fontFamily: sans, fontWeight: 900, color: '#222', textAlign: 'center', boxShadow: '0 24px 60px #0008' }}>
    <div style={{ fontSize: 38 }}>⚠️ 見慣れない 名前です。開く？</div>
    <div style={{ marginTop: 14 }}><Url size={46} color="#c1121f">{v.asked[0]}</Url></div>
    <Pop d={d}><div style={{ marginTop: 20, display: 'inline-block', background: '#2563eb', color: '#fff', borderRadius: 14, padding: '8px 60px', fontSize: 38 }}>👆 いいえ</div></Pop>
  </div>
);

const Stopped: React.FC<{ v: Got }> = ({ v }) => (
  <Card color={GREEN} style={{ width: 760, boxSizing: 'border-box', textAlign: 'center' }}>
    <Title size={48} color={GREEN}>🛑 {v.result}</Title>
    <div style={{ height: 10 }} />
    <Title size={40}>偽物に 届いた カード番号 {v.cards[FAKE]} 件</Title>
  </Card>
);

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={46} color={GREEN}>直した後（記録）</Title>
      <Row gap={50}>
        <Talk v={SO.one} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
          <Pop d={at(0.44)}><Ask v={SO.one} d={at(0.62)} /></Pop>
          <Pop d={at(0.76)}><Stopped v={SO.one} /></Pop>
        </div>
      </Row>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const card = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={44}>
      <Card color={C.red} style={card}><Label>これは 見つからない（英数字だけ）</Label><Url size={66} color={C.red}>osechi-pay.example</Url></Card>
      <Pop d={at(0.54)}><Card color={GREEN} style={card}><Label>お金を 払うとき</Label><Title size={56} color={GREEN}>🔖 自分の ブックマークから 開く</Title></Card></Pop>
    </Center>
  );
};

const Manager = () => {
  const at = useAt();
  const form = (host: string, pass: string, color: string, note: string, d: number) => (
    <Pop d={d}>
      <Card color={color} style={{ width: 780, boxSizing: 'border-box', textAlign: 'center' }}>
        <Url size={54} color={C.text}>{host}</Url>
        <div style={{ margin: '24px auto', background: '#fff', borderRadius: 14, height: 90, fontSize: 56, lineHeight: '90px', color: '#222' }}>{pass}</div>
        <Title size={42} color={color}>{note}</Title>
      </Card>
    </Pop>
  );
  return (
    <Center gap={40}>
      <Title size={52}>🔑 パスワード管理は 名前が ぴったり同じか 見る</Title>
      <Row gap={50}>{form(EX.shop.label, '••••••••', GREEN, '自動で 入る', at(0.16))}{form(EX.one.label, '', C.red, '空のまま → 手を 止める', at(0.44))}</Row>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.08)}><Title size={60}>👩 人は「形」　🤖 機械は「番号」</Title></Pop>
      <Pop d={at(0.42)}><Title size={60} color={C.gold}>機械が 使う名前を 見せる</Title></Pop>
      <Pop d={at(0.74)}><Title size={60} color={GREEN}>開く前に 知らせる</Title></Pop>
    </Center>
  );
};

const Refs = () => <RefList at={useAt()} refs={[['CWE-1007', 'そっくりな字を 見分けにくいまま 見せる'], ['ASVS V3.7.3', '外の URL へ移る前に 知らせて やめられる']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { width: 760, height: 150, boxSizing: 'border-box' as const, textAlign: 'center' as const, padding: '18px 30px' };
  return (
    <Center gap={40}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={46}>直した後の アプリ・6 文字 全部が キリル文字</Title></Row>
      <Pop d={at(0.14)}><Letters s={EX.all.label.split('.')[0]} hot={[0, 1, 2, 3, 4, 5]} d={at(0.24)} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.52)}><Card style={w}><Label>A</Label><Title size={42}>そのまま 開く</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={w}><Label>B</Label><Title size={42}>開く前に 聞かれる</Title></Card></Pop>
      </Row>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={64} color={GREEN}>B　開く前に 聞かれる</Title>
      <Row gap={50}><Pop d={at(0.2)}><Ask v={SO.all} d={at(0.5)} /></Pop><Pop d={at(0.6)}><Stopped v={SO.all} /></Pop></Row>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="カニの代金箱" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab86_lookalike_link" />,
  code: Code,
  normal: Normal,
  attack: Attack,
  codes: Codes,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  manager: Manager,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab86_lookalike_link" at={useAt()} />,
};
