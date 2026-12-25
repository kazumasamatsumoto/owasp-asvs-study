import { useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab89.json';

type Part = { name: string; version: string; shelf: string; sends?: string };
type Got = { result: string; parts: Part[]; leaked: string[] };
const EX: Record<string, Got> = REC.exercise;
const SO: Record<string, Got> = REC.solution;
const FB: Record<string, Got> = REC.fallback;

const Row: React.FC<{ children: React.ReactNode; gap?: number; align?: string }> = ({ children, gap = 36, align = 'center' }) => <div style={{ display: 'flex', alignItems: align, justifyContent: 'center', gap }}>{children}</div>;
const Col: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 28 }) => <div style={{ display: 'flex', flexDirection: 'column', gap }}>{children}</div>;

/** サイトを組み立てた画面。入った部品と知らせの文は、記録の parts・result をそのまま出す */
const Build: React.FC<{ v: Got; d?: number[]; done?: number; width?: number }> = ({ v, d = [0, 0, 0], done = 0, width = 920 }) => (
  <div style={{ width, boxSizing: 'border-box', background: '#fff', borderRadius: 22, overflow: 'hidden', fontFamily: sans, fontWeight: 900, color: '#222', boxShadow: '0 24px 60px #0008' }}>
    <div style={{ background: '#7a1f2b', color: '#fff', fontSize: 34, padding: '12px 28px' }}>🍱 おせちの 丸山　サイトの 組み立て</div>
    <div style={{ padding: '22px 26px 26px' }}>
      {v.parts.map((p, i) => (
        <Pop key={p.name} d={d[i]}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, background: p.sends ? '#ffe1e6' : '#f1f3f8', borderRadius: 12, padding: '12px 18px', marginBottom: 14, fontSize: 34, whiteSpace: 'nowrap' }}>
            <span style={{ flex: 1 }}>📦 {p.name}</span>
            <span style={{ color: p.sends ? '#c1121f' : '#222' }}>{p.version}</span>
            <span style={{ width: 150, textAlign: 'center', background: p.shelf === '社内' ? '#1f7a4d' : '#4a5a86', color: '#fff', borderRadius: 10, fontSize: 28, padding: '4px 0' }}>{p.shelf}の棚</span>
          </div>
        </Pop>
      ))}
      <Pop d={done}><div style={{ background: '#e7f6ec', borderRadius: 12, padding: '14px 10px', fontSize: 36, textAlign: 'center' }}>✅ {v.result}</div></Pop>
    </div>
  </div>
);

/** 外へ送られた鍵（記録の leaked） */
const Leak: React.FC<{ v: Got; list?: boolean }> = ({ v, list = true }) => {
  const color = v.leaked.length ? C.red : GREEN;
  return (
    <Card color={color} style={{ width: 720, boxSizing: 'border-box', textAlign: 'center', padding: '20px 30px' }}>
      <Label>外へ 送られた お店の鍵（記録）</Label>
      <Title size={84} color={color}>🔑 {v.leaked.length} 本</Title>
      {list && v.leaked.length ? <div style={{ marginTop: 14, fontFamily: sans, fontWeight: 900, fontSize: 32, lineHeight: 1.45, color: C.text }}>{v.leaked.map((k) => <div key={k}>{k}</div>)}</div> : null}
    </Card>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Row gap={50}>
        <Build v={EX.attack} done={at(0.2)} />
        <Pop d={at(0.42)}><Leak v={EX.attack} /></Pop>
      </Row>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（お店も 部品も 架空）</Title>
    </Center>
  );
};

/** 部品の棚。だれが置けるかと、置いてあるもの */
const Shelf: React.FC<{ icon: string; name: string; who: string; color: string; children: React.ReactNode }> = ({ icon, name, who, color, children }) => (
  <Card color={color} style={{ width: 780, height: 400, boxSizing: 'border-box', textAlign: 'center' }}>
    <Title size={54} color={color}>{icon} {name}</Title>
    <div style={{ height: 8 }} />
    <Label>{who}</Label>
    <div style={{ height: 14 }} />
    {children}
  </Card>
);
const What = () => {
  const at = useAt();
  const real = EX.normal.parts[0];
  const fake = EX.attack.parts[0];
  return (
    <Center gap={44}>
      <Row gap={60}>
        <Pop d={at(0.18)}><Shelf icon="🏢" name="社内の 棚" who="会社の 人だけが 置ける" color={GREEN}><Mono size={48}>{real.name}</Mono><Title size={48}>{real.version}</Title></Shelf></Pop>
        <Pop d={at(0.48)}><Shelf icon="🌐" name="外の 棚" who="だれでも 置ける" color={C.red}><Mono size={48} color={C.red}>{fake.name}</Mono><Title size={48} color={C.red}>🦹 {fake.version}</Title></Shelf></Pop>
      </Row>
      <Pop d={at(0.6)}><Row gap={40}><Title size={56}>同じ <span style={{ color: C.red }}>名前</span>　依存関係 かく乱</Title><Sticker>CWE-427</Sticker></Row></Pop>
    </Center>
  );
};

/** だしのびん。ラベルの名前と日付 */
const Bottle: React.FC<{ date: string; bad?: boolean; size?: number }> = ({ date, bad, size = 1 }) => (
  <div style={{ width: 250 * size, fontFamily: sans, fontWeight: 900, textAlign: 'center' }}>
    <div style={{ width: 110 * size, height: 40 * size, margin: '0 auto', background: '#5d3a17', borderRadius: '10px 10px 0 0' }} />
    <div style={{ height: 270 * size, boxSizing: 'border-box', background: '#c98a3c', border: `${8 * size}px solid ${bad ? C.red : '#e9c48c'}`, borderRadius: 34 * size, paddingTop: 46 * size }}>
      <div style={{ background: '#f6f1e3', color: '#222', padding: `${12 * size}px 0`, whiteSpace: 'nowrap' }}>
        <div style={{ fontSize: 34 * size }}>丸山家の だし</div>
        <div style={{ fontSize: 40 * size, color: bad ? '#c1121f' : '#1f7a4d' }}>{date}</div>
      </div>
    </div>
  </div>
);
const Place: React.FC<{ name: string; color: string; children: React.ReactNode }> = ({ name, color, children }) => (
  <div style={{ textAlign: 'center' }}>
    <Title size={48} color={color}>{name}</Title>
    <div style={{ height: 22 }} />
    <div style={{ display: 'flex', justifyContent: 'center', width: 480 }}>{children}</div>
    <div style={{ height: 22, background: '#8a5a2b', borderRadius: 6 }} />
  </div>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={140}>
        <Actor icon="👵" name="おばあちゃん" d={at(0.1)} />
        <Actor icon="👦" name="孫" d={at(0.34)} />
      </Row>
      <Pop d={at(0.46)}><Card color={C.gold}><Title size={56}>「丸山家の だし、<span style={{ color: C.gold }}>いちばん 新しいの</span>を 持ってきて」</Title></Card></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={90}>
        <Place name="🏠 家の 棚" color={GREEN}><Bottle date="12 月 20 日" /></Place>
        <Actor icon="👦" name="両方 見る" d={at(0.12)} />
        <Pop d={at(0.34)}><Place name="🛒 市場の 棚" color={C.red}><Bottle date="12 月 31 日" bad /></Place></Pop>
      </Row>
      <Pop d={at(0.74)}><Title size={54} color={C.red}>新しい 市場の びんを 持って帰った</Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const w = { width: 1000, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center>
      <Row gap={90}>
        <Bottle date="12 月 31 日" bad size={1.5} />
        <Col gap={34}>
          <Card color={GREEN} style={w}><Title size={50}>本物は 🏠 家でしか 作っていない</Title></Card>
          <Pop d={at(0.46)}><Card color={C.red} style={w}><Title size={50} color={C.red}>名前 → まねできる</Title></Card></Pop>
          <Pop d={at(0.76)}><Card color={C.red} style={w}><Title size={50} color={C.red}>日付 → 好きに 書ける</Title></Card></Pop>
        </Col>
      </Row>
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
const Code = code(K.CODE, 42, [[8], 0.26], [[9], 0.58]);
const Fix = code(K.FIX, 38, [[4], 0.14], [[10], 0.45], [[11], 0.7]);

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={48} color={GREEN}>ふだんの 組み立て（記録）</Title>
      <Row gap={50}>
        <Build v={EX.normal} d={[at(0.16), at(0.6), at(0.66)]} done={at(0.78)} />
        <Pop d={at(0.84)}><Leak v={EX.normal} /></Pop>
      </Row>
    </Center>
  );
};
const Attack = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={48} color={C.red}>🦹 外の棚に 同じ名前の {EX.attack.parts[0].version}（記録）</Title>
      <Row gap={50}>
        <Build v={EX.attack} d={[at(0.42), at(0.5), at(0.54)]} done={at(0.58)} />
        <Pop d={at(0.66)}><Leak v={EX.attack} /></Pop>
      </Row>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  const one = (label: string, v: Got, color: string) => <div style={{ textAlign: 'center' }}><Title size={46} color={color}>{label}</Title><div style={{ height: 18 }} /><Card color={color} style={{ width: 780, boxSizing: 'border-box' }}><Title size={46}>✅ {v.result}</Title></Card></div>;
  return (
    <Center gap={56}>
      <Row gap={60}>{one('ふだん', EX.normal, GREEN)}{one('偽物が 入ったとき', EX.attack, C.red)}</Row>
      <Pop d={at(0.42)}><Title size={54} color={C.dim}>お店には 侵入していない</Title></Pop>
      <Pop d={at(0.7)}><Title size={64}>🦹 <span style={{ color: C.red }}>同じ名前で 置いただけ</span></Title></Pop>
    </Center>
  );
};

const Inc = () => {
  const at = useAt();
  const w = { width: 760, height: 250, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={44}>
      <Pop><Title size={64} color={C.gold}>2022 年 12 月 25 日 → 30 日</Title></Pop>
      <Pop d={at(0.24)}><Title size={50}>🔥 PyTorch の 開発中の版（nightly）</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.48)}><Card color={GREEN} style={w}><Label>PyTorch の 置き場</Label><Mono size={54}>torchtriton</Mono><div style={{ height: 14 }} /><Title size={44} color={GREEN}>本物</Title></Card></Pop>
        <Pop d={at(0.68)}><Card color={C.red} style={w}><Label>公開の 置き場 PyPI</Label><Mono size={54} color={C.red}>torchtriton</Mono><div style={{ height: 14 }} /><Title size={44} color={C.red}>🦹 偽物</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Inc2 = () => {
  const at = useAt();
  const w = { width: 700, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={40}>
      <Title size={52}>Linux で pip から 入れた人 → <span style={{ color: C.red }}>偽物</span></Title>
      <Row gap={50}>
        <Pop d={at(0.42)}><Card color={C.red} style={w}><Title size={80}>⚙️</Title><Title size={50}>環境変数</Title></Card></Pop>
        <Pop d={at(0.52)}><Card color={C.red} style={w}><Title size={80}>🔑</Title><Title size={50}>SSH の 鍵</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={50} color={C.red}>読んで 外へ 送る</Title></Pop>
      <Pop d={at(0.8)}><Title size={44} color={GREEN}>安定版（stable）は 影響なし</Title></Pop>
      <Title size={28} color={C.dim}>PyTorch の 発表による</Title>
    </Center>
  );
};
const Cvss = () => <CvssCard score="7.8" sev="High" at={useAt()} chips={[['pip', 'CVE-2018-20225'], ['大きい版', 'どの棚でも 選ぶ'], ['異議つき', '「仕様どおり」']]} />;

const St4 = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={100}>
        <Actor icon="👦" name="孫" />
        <div style={{ background: '#fff8dc', color: '#222', width: 1060, boxSizing: 'border-box', borderRadius: 12, padding: '36px 50px', fontFamily: sans, fontWeight: 900, fontSize: 56, lineHeight: 1.6, transform: 'rotate(-1.5deg)', boxShadow: '0 24px 60px #0008' }}>
          <div style={{ fontSize: 40, color: '#8a5a2b' }}>📝 メモ</div>
          <Pop d={at(0.36)}><div>丸山家の だしは <span style={{ color: '#1f7a4d' }}>🏠 家の 棚だけ</span></div></Pop>
          <Pop d={at(0.66)}><div>無ければ <span style={{ color: '#c1121f' }}>買わずに 聞きに来て</span></div></Pop>
        </div>
      </Row>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={48} color={GREEN}>直した後（記録）　🦹 外の棚に {EX.attack.parts[0].version} が あるまま</Title>
      <Row gap={50}>
        <Build v={SO.attack} d={[at(0.4), at(0.48), at(0.52)]} done={at(0.56)} />
        <Pop d={at(0.68)}><Leak v={SO.attack} /></Pop>
      </Row>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  const row = (name: string, a: React.ReactNode, b: string) => (
    <Card color={GREEN} style={{ width: 1560, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 50, padding: '30px 50px' }}>
      <div style={{ width: 180 }}><Mono size={64} color={C.gold}>{name}</Mono></div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>{a}<Title size={42}>{b}</Title></div>
    </Card>
  );
  return (
    <Center gap={40}>
      <Pop d={at(0.12)}>{row('pip', <Mono size={42} color={C.str}>--index-url（社内の 棚）</Mono>, '取りに行く先は 社内の 棚 1 つ（外の 部品も ここを 通す）')}</Pop>
      <Pop d={at(0.48)}>{row('npm', <Mono size={42} color={C.str}>@maruyama/price</Mono>, '会社名の 付いた 部品は 社内から')}</Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={54}>
      <Pop d={at(0.08)}><Title size={60}>名前と 番号は <span style={{ color: C.red }}>だれでも まねできる</span></Title></Pop>
      <Pop d={at(0.44)}><Title size={56} color={C.dim}>「何を」だけでなく</Title></Pop>
      <Pop d={at(0.62)}><Title size={72} color={GREEN}>「どこから」まで 決める</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-427', '探す場所を 決めきれていない'], ['OWASP Top 10:2025 A08', 'ソフトや データの 完全性'], ['ASVS V15.2.4', '部品は 決めた 出どころから']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { width: 700, height: 150, boxSizing: 'border-box' as const, textAlign: 'center' as const, padding: '18px 30px' };
  return (
    <Center gap={40}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>これなら いつでも 偽物は 止まる？</Title></Row>
      <Pop d={at(0.12)}><Card color={C.fire} style={{ width: 1440, boxSizing: 'border-box', textAlign: 'center' }}><Title size={48}>🏢 社内の 棚を 先に 見る　→　無ければ 🌐 外の 棚</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.66)}><Card style={w}><Label>A</Label><Title size={44}>止まる</Title></Card></Pop>
        <Pop d={at(0.76)}><Card style={w}><Label>B</Label><Title size={44}>止まらない 日がある</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={28}>
      <Title size={56} color={GREEN}>B　社内の 棚が 空の日（記録）</Title>
      <Row gap={50}>
        <Build v={FB.empty} d={[at(0.26), at(0.3), at(0.34)]} done={at(0.38)} />
        <Pop d={at(0.46)}><Leak v={FB.empty} list={false} /></Pop>
      </Row>
      <div style={{ height: 60 }}>{f >= at(0.66) ? <Pop d={at(0.66)}><Title size={44} color={GREEN}>直した コード：「{SO.empty.result}」</Title></Pop> : null}</div>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="おばあちゃんの、だしのびん" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab89_same_name" />,
  code: Code,
  normal: Normal,
  attack: Attack,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  inc: Inc,
  inc2: Inc2,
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
  outro: () => <OutroCard lab="lab89_same_name" at={useAt()} />,
};
