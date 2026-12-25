import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab79.json';

type Step = { count: number; status: number; text: string; points: number; gifts: number };
const EX = REC.exercise.attack;
const SO = REC.solution.attack;
const n = (x: number) => x.toLocaleString('en-US');
const HUGE = n(EX[1].count);
const START = EX[0].points;
const PAID = START - EX[1].points;
/** 32 ビットの箱がひと回りする数 */
const WRAP = 2 ** 32;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;

/** 1 回の交換と、返事（記録のステータス・文・残ったポイント） */
const StepRow: React.FC<{ s: Step; color: string; d?: number }> = ({ s, color, d = 0 }) => (
  <Pop d={d}>
    <div style={{ width: 1760, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 30, background: C.panel, border: `3px solid ${color}`, borderRadius: 22, padding: '26px 36px', boxShadow: '0 24px 60px #0008', whiteSpace: 'nowrap', fontFamily: sans, fontWeight: 900 }}>
      <div style={{ width: 400, flexShrink: 0, textAlign: 'right' }}><Mono size={50} color={C.gold}>{n(s.count)}</Mono><span style={{ fontSize: 36, color: C.text }}> 枚</span></div>
      <div style={{ width: 90, flexShrink: 0 }}><Mono size={42} color={color}>{s.status}</Mono></div>
      <div style={{ flex: 1, fontSize: 36, color }}>{s.text}</div>
      <div style={{ flexShrink: 0, fontSize: 30, color: C.dim }}>残り {n(s.points)} ポイント</div>
    </div>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  const box = { width: 1300, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={26}>
      <Pop><Card style={box}><Title size={46} color={C.dim}>持っているのは</Title><Title size={72} color={C.gold}>{START} ポイント</Title></Card></Pop>
      <Arrow d={at(0.24)} down />
      <Pop d={at(0.28)}>
        <Card color={C.red} style={box}>
          <Title size={46}>🎁 1,000 円の ギフト券</Title>
          <Title size={92} color={C.red}>{HUGE} 枚</Title>
        </Card>
      </Pop>
      <Pop d={at(0.76)}><Sticker size={54}>約 43 億円分</Sticker></Pop>
      <Pop d={at(0.28)}><Title size={32} color={C.dim}>手元のテスト用アプリの記録（お店も会員も架空）</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  const card = { width: 1360, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={36}>
      <Pop d={at(0.03)}><Card style={card}><Title size={50} color={C.dim}>ポイントを盗む・値段を書き換える　→　していない</Title></Card></Pop>
      <Pop d={at(0.42)}><Card color={C.gold} style={card}><Title size={50} color={C.gold}>変えたのは 枚数だけ</Title></Card></Pop>
      <Row gap={70}>
        <Pop d={at(0.62)}><Title size={54} color={C.red}>減ったのは たった {PAID} ポイント</Title></Pop>
        <Pop d={at(0.76)}><Sticker>CWE-190</Sticker></Pop>
      </Row>
    </Center>
  );
};

/** レジの合計の窓（4 桁）。over は窓に入らなかった先頭の桁 */
const Window4: React.FC<{ digits: string; over?: string; color?: string }> = ({ digits, over, color = GREEN }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontFamily: mono, fontWeight: 800, fontSize: 120, lineHeight: 1 }}>
    {over ? <div style={{ width: 110, textAlign: 'center', color: C.red, opacity: 0.6, border: `4px dashed ${C.red}`, borderRadius: 14, padding: '16px 0' }}>{over}</div> : null}
    <div style={{ display: 'flex', gap: 10, background: '#050507', border: `6px solid ${C.dim}`, borderRadius: 20, padding: '18px 22px' }}>
      {[...digits].map((c, i) => <div key={i} style={{ width: 100, textAlign: 'center', color }}>{c}</div>)}
    </div>
  </div>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop d={at(0.16)}><Title size={54}>🧃 100 円 × 103 本 ＝ {'10,300'} 円</Title></Pop>
      <Arrow d={at(0.58)} down />
      <Row gap={50}>
        <Pop d={at(0.02)}><Title size={50} color={C.dim}>レジの窓<br />4 桁</Title></Pop>
        <Pop d={at(0.6)}><Window4 over="1" digits="0300" /></Pop>
      </Row>
      <Pop d={at(0.7)}><Title size={50} color={C.red}>先頭の 1 は 窓に入らず 消える</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={80}>
        <Actor icon="🧑‍💼" name="店員さん" size={140} />
        <Pop d={at(0.08)}><div style={{ textAlign: 'center' }}><Label>レジの窓</Label><Window4 digits="0300" /></div></Pop>
        <Pop d={at(0.3)}><Card color={C.gold} style={{ textAlign: 'center' }}><Label>👛 お客さんの 財布</Label><Title size={64} color={C.gold}>500 円</Title></Card></Pop>
      </Row>
      <Pop d={at(0.56)}><Title size={50}>「300 円なら 足りますね」</Title></Pop>
      <Pop d={at(0.76)}><Card color={C.red}><Title size={52} color={C.red}>🧃 103 本を 渡してしまう</Title></Card></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🧾 レジの窓（4 桁）', '📦 整数の箱（32 ビット）', 0.02],
    ['9,999 円まで', `${n(WRAP - 1)} まで`, 0.34],
  ];
  return (
    <Center gap={36}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1600 }}>
            <Card style={{ width: 660, boxSizing: 'border-box' }}><Title size={48}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1 }}><Title size={48}>{b}</Title></Card>
          </div>
        </Pop>
      ))}
      <Pop d={at(0.7)}><Title size={54} color={C.red}>超えた分は エラーも出ずに 消える</Title></Pop>
    </Center>
  );
};

const code = (snippet: typeof K.CODE, fontSize: number, ...steps: [number[], number][]) => () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={snippet} maxLines={19} steps={[{ lines: [], at: 0 }, ...steps.map(([lines, d]) => ({ lines, at: at(d) }))]} fontSize={fontSize} width={1700} />
    </Center>
  );
};
const Code = code(K.CODE, 29, [[8, 9], 0.16], [[14], 0.56]);
const Fix = code(K.FIX, 23, [[18, 19], 0.16], [[11, 12], 0.56]);

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={46} color={C.red}>直す前（記録）　🎁 1 枚 = 1,000 ポイント ／ 持っているのは {START}</Title></Pop>
      <StepRow s={EX[0]} color={C.dim} d={at(0.12)} />
      <StepRow s={EX[1]} color={C.red} d={at(0.46)} />
      <Pop d={at(0.8)}><Title size={50} color={C.red}>1 枚は だめなのに 約 430 万枚は 通った</Title></Pop>
    </Center>
  );
};

const Calc = () => {
  const at = useAt();
  const line = (label: string, value: string, color: string) => (
    <div style={{ width: 1400, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <Title size={44} color={color}>{label}</Title>
      <Mono size={72} color={color}>{value}</Mono>
    </div>
  );
  return (
    <Center gap={26}>
      <Pop d={at(0.02)}><Title size={44} color={C.dim}>1,000 × {HUGE}</Title></Pop>
      <Pop d={at(0.08)}>{line('本当の 合計', n(REC.real), C.text)}</Pop>
      <Pop d={at(0.42)}>{line('ひと回り（2 の 32 乗）で 消える', `− ${n(WRAP)}`, C.red)}</Pop>
      <Pop d={at(0.72)}><div style={{ width: 1400, borderTop: `4px solid ${C.dim}`, marginBottom: 22 }} />{line('箱に 残った数', n(REC.real - WRAP), C.gold)}</Pop>
      <Pop d={at(0.84)}><Title size={50} color={C.red}>{PAID} ≦ {START} なので 「足りる」</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Mono size={60} color={C.gold}>CVE-2018-10299</Mono></Pop>
      <Pop d={at(0.04)}><Title size={46} color={C.fn}>2018 年 4 月　暗号資産 BEC の プログラム</Title></Pop>
      <Row gap={30}>
        <Pop d={at(0.42)}><Card color={C.gold}><Title size={50} color={C.gold}>1 人に 送る数</Title></Card></Pop>
        <Pop d={at(0.56)}><Title size={60}>×</Title></Pop>
        <Pop d={at(0.56)}><Card color={C.gold}><Title size={50} color={C.gold}>送り先の 人数</Title></Card></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={52} color={C.red}>かけ算が 箱から あふれた</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  const sup = (e: string) => <span>2<sup style={{ fontSize: '0.55em' }}>{e}</sup></span>;
  return (
    <Center gap={34}>
      <Pop d={at(0.02)}><Title size={46} color={C.fn}>📦 256 ビットの箱</Title></Pop>
      <Pop d={at(0.24)}>
        <Card color={C.gold} style={{ width: 1400, boxSizing: 'border-box', textAlign: 'center' }}>
          <Label>あふれる計算の例</Label>
          <Title size={80}>{sup('255')} × 2 人 ＝ {sup('256')}</Title>
        </Card>
      </Pop>
      <Pop d={at(0.52)}><Title size={60} color={C.red}>箱に 残るのは 0</Title></Pop>
      <Pop d={at(0.7)}><Card color={C.red} style={{ width: 1400, boxSizing: 'border-box', textAlign: 'center' }}><Title size={52} color={C.red}>💰 持っていない通貨が 増えた</Title></Card></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="7.5" sev="High" source="CVSS 3.0（NVD の評価）" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', '事前の権限 不要'], ['I:H', '改ざんの影響 大']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.06)}><Card color={GREEN} style={{ width: 1300, boxSizing: 'border-box', textAlign: 'center' }}><Label>まず</Label><Title size={58} color={GREEN}>🧃 1 回に 10 本まで</Title></Card></Pop>
      <Pop d={at(0.42)}><Card color={GREEN} style={{ width: 1300, boxSizing: 'border-box' }}><Row gap={50}><Title size={46}>窓に 入らない 合計</Title><Title size={56} color={C.fire}>→</Title><Title size={52} color={GREEN}>「計算できません」</Title></Row></Card></Pop>
      <Pop d={at(0.74)}><Title size={50} color={GREEN}>違う数字を 出さずに 止まる</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <Pop><Title size={46} color={GREEN}>直した後（記録）　持っているのは {START} ポイント</Title></Pop>
      <StepRow s={SO[0]} color={GREEN} d={at(0.06)} />
      <StepRow s={SO[1]} color={GREEN} d={at(0.14)} />
      <Pop d={at(0.58)}><Title size={46} color={GREEN}>3,500 ポイント 持っている人なら</Title></Pop>
      <StepRow s={REC.solution.enough[0]} color={GREEN} d={at(0.68)} />
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const card = { width: 1560, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={44}>
      <Pop d={at(0.03)}><Card color={C.red} style={card}><Label>📦 箱を 64 ビットに 広げるだけ</Label><Title size={50} color={C.red}>もっと 大きな数で また あふれる</Title></Card></Pop>
      <Pop d={at(0.5)}>
        <Card color={GREEN} style={card}>
          <Label>🔔 あふれたら 知らせる計算</Label>
          <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10 }}>
            <Mono size={42} color={GREEN}>Java  Math.multiplyExact</Mono>
            <Mono size={42} color={GREEN}>C#    checked</Mono>
            <Mono size={42} color={GREEN}>Rust  checked_mul</Mono>
          </div>
        </Card>
      </Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.1)}><Title size={68} color={GREEN}>数には 上の限りも 決める</Title></Pop>
      <Pop d={at(0.56)}><Title size={68}>あふれたら 黙って続けずに 止める</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-190', '整数の桁あふれ・ひと回り'],
        ['OWASP Top 10:2025 X01', '10 項目の 次に 挙げられた 弱点'],
        ['ASVS V1.4.2', '符号・範囲を確かめ 桁あふれを防ぐ'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.1)}>
        <Card style={{ textAlign: 'center' }}>
          <Label>直す前のコードで 箱だけ 替える</Label>
          <Title size={50}>マイナスも入る 32 ビットの箱</Title>
          <div style={{ marginTop: 14 }}><Mono size={42} color={C.gold}>-2,147,483,648 〜 2,147,483,647</Mono></div>
        </Card>
      </Pop>
      <Pop d={at(0.42)}><Title size={54} color={C.gold}>🎁 {n(REC.signed[0].count)} 枚を 頼むと？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.68)}><Card style={{ width: 600, height: 170, boxSizing: 'border-box', textAlign: 'center' }}><Label>A</Label><Title size={50}>断られる</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={{ width: 600, height: 170, boxSizing: 'border-box', textAlign: 'center' }}><Label>B</Label><Title size={50}>ポイントが 増える</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  const s = REC.signed[0];
  return (
    <Center gap={34}>
      <Title size={60} color={C.red}>B　ポイントが 増える</Title>
      <Pop d={at(0.14)}><Title size={42} color={C.dim}>3,000,000,000 − {n(WRAP)} ＝ {n(3_000_000_000 - WRAP)}</Title></Pop>
      <StepRow s={s} color={C.red} d={at(0.28)} />
      <Pop d={at(0.5)}><Title size={48} color={C.gold}>{START} −（{n(3_000_000_000 - WRAP)}）＝ {n(s.points)}</Title></Pop>
      <Pop d={at(0.8)}><Title size={46} color={C.red}>ギフト券も 手に入る</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="4 桁しか出ない、古いレジ" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab79_integer_overflow" />,
  code: Code,
  attack: Attack,
  calc: Calc,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  cve: Cve,
  cve2: Cve2,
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
  outro: () => <OutroCard lab="lab79_integer_overflow" at={useAt()} />,
};
