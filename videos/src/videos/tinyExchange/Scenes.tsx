import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { interpolate, useCurrentFrame } from 'remotion';
import { Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab100.json';

type Run = {
  atOnce: { start: number; cents: number; end: number; count: number };
  oneYen: { cents: number; end: number; refused: number };
  tiny: { history: number[]; count: number; refused: number };
  gains: { tried: number; gain: number; first: number[] };
};
const EX = REC.exercise as Run;
const HALF = REC.halfway as Run;
const SO = REC.solution as Run;
const INK = '#222';
const TEAL = '#0f766e';
const SKY = '#7dd3fc';
const num = (n: number) => n.toLocaleString('en-US');
const usd = (cents: number) => `$${(cents / 100).toFixed(2)}`;
const last = (a: number[]) => a[a.length - 1];

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const wide = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;

/** 両替アプリの画面。残高だけを大きく出す */
const App: React.FC<{ yen: number; note: string; w?: number; color?: string }> = ({ yen, note, w = 620, color = INK }) => (
  <div style={{ width: w, background: '#fff', borderRadius: 28, overflow: 'hidden', boxShadow: '0 24px 60px #0008', fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center' }}>
    <div style={{ background: TEAL, color: '#fff', fontSize: 36, padding: '14px 0' }}>🪙 こぜに両替</div>
    <div style={{ padding: '26px 20px 32px' }}>
      <div style={{ fontSize: 32, color: '#777' }}>円の 残高</div>
      <div style={{ fontSize: 96, color, whiteSpace: 'nowrap' }}>{num(yen)} 円</div>
      <div style={{ fontSize: 32, color: '#777' }}>{note}</div>
    </div>
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={40}>
        <App yen={EX.tiny.history[0]} note="🧧 お年玉" w={680} />
        <Go d={at(0.2)} />
        <Pop d={at(0.28)}><App yen={last(EX.tiny.history)} note="3 往復した 後" w={680} color="#c1121f" /></Pop>
      </Row>
      <Pop d={at(0.6)}><Title size={60}>したことは、<span style={{ color: C.gold }}>1 円ずつ</span> ドルに 換えて 戻しただけ</Title></Pop>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（アプリも 人も 架空。通信は していない）</Title>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Card color={SKY} style={col(740, 330)}><Title size={44}>ドルの 値段</Title><Title size={76}>1 ドル ＝ 156 円</Title><Title size={44} color={SKY}>ずっと 同じ</Title></Card>
        <Pop d={at(0.5)}><Card color={C.red} style={col(740, 330)}><Title size={44}>アプリの 会社の 損</Title><Title size={92} color={C.red}>{num(last(EX.tiny.history) - EX.tiny.history[0])} 円</Title></Card></Pop>
      </Row>
      <Pop d={at(0.7)}><Row gap={40}><Title size={56}>原因は <span style={{ color: C.gold }}>端数の 四捨五入</span></Title><Sticker>CWE-1339</Sticker></Row></Pop>
    </Center>
  );
};

/** 大きなスプーン。fill は中身の割合、bonus はおまけで足した分 */
const Spoon: React.FC<{ fill: number; bonus?: boolean; d?: number; size?: number }> = ({ fill, bonus, d = 0, size = 300 }) => {
  const f = useCurrentFrame();
  const add = bonus ? interpolate(f, [d, d + 12], [0, 1 - fill], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;
  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <div style={{ position: 'relative', width: size, height: size, borderRadius: size, border: '12px solid #cbd5e1', overflow: 'hidden', background: '#0008', boxSizing: 'border-box' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: `${fill * 100}%`, background: '#f5e6c8' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: `${fill * 100}%`, height: `${add * 100}%`, background: C.gold }} />
      </div>
      <div style={{ width: size * 0.7, height: 34, background: '#cbd5e1', borderRadius: '0 17px 17px 0', marginLeft: -4 }} />
    </div>
  );
};
/** 口をしばった布の袋。t は袋に書く字 */
const Bag: React.FC<{ s: number; t?: string; bg?: string }> = ({ s, t = '米', bg = '#f5e6c8' }) => (
  <div style={{ width: s, display: 'flex', flexDirection: 'column', alignItems: 'center', fontFamily: sans, fontWeight: 900 }}>
    <div style={{ width: s * 0.5, height: s * 0.2, background: bg, borderRadius: `${s * 0.1}px ${s * 0.1}px 0 0` }} />
    <div style={{ width: s * 0.36, height: s * 0.07, background: '#b45309' }} />
    <div style={{ width: s * 0.92, height: s * 0.76, background: bg, borderRadius: `${s * 0.3}px ${s * 0.3}px ${s * 0.16}px ${s * 0.16}px`, color: '#5b3a12', fontSize: s * (t.length > 1 ? 0.24 : 0.46), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{t}</div>
  </div>
);
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={50}>
        <Bag s={240} />
        <Go d={at(0.12)} />
        <Pop d={at(0.42)}><Spoon fill={0.64} bonus d={at(0.78)} /></Pop>
        <Go d={at(0.42)} />
        <Pop d={at(0.18)}><Bag s={240} t="小麦粉" bg="#f1f5f9" /></Pop>
      </Row>
      <Pop d={at(0.6)}><Title size={56}>半分より 多ければ、<span style={{ color: C.gold }}>おまけで 1 杯</span></Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Card style={col(560, 400)}><Bag s={210} /><Title size={46}>大きな 袋で 1 回</Title></Card>
        <Go d={at(0.3)} />
        <Pop d={at(0.36)}><Card color={C.gold} style={col(560, 400)}><Title size={46}>おまけ</Title><Title size={150} color={C.gold}>1 回</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={56}>店の 損は、<span style={{ color: GREEN }}>スプーン 1 杯より 少ない</span></Title></Pop>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Pop d={at(0.16)}><Card style={{ ...col(860, 420), padding: '20px' }}><div style={{ display: 'grid', gridTemplateColumns: 'repeat(20, 38px)', gap: '14px 2px' }}>{Array.from({ length: 100 }, (_, i) => <Bag key={i} s={36} />)}</div><Title size={46}>同じ お米を、小袋 100 個で</Title></Card></Pop>
        <Go d={at(0.7)} />
        <Pop d={at(0.74)}><Card color={C.red} style={col(560, 420)}><Title size={46}>おまけ</Title><Title size={150} color={C.red}>100 回</Title></Card></Pop>
      </Row>
      <Pop d={at(0.8)}><Title size={56}>小さな おまけも、<span style={{ color: C.red }}>分けた 数だけ 増える</span></Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const line = (a: string, b: string, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={box(640)}><Title size={46}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={box(860)}><Title size={46}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={28}>
      {line('🥄 スプーン 1 杯', 'いちばん 小さい お金の 単位', at(0.02))}
      {line('🎁 おまけ', '端数の 四捨五入', at(0.3))}
      {line('小袋に 分ける', '1 円ずつ 両替する', at(0.42))}
      <Pop d={at(0.72)}><Title size={72} color={C.red}>CWE-1339</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [2], at: at(0.2) }, { lines: [6], at: at(0.38) }, { lines: [10], at: at(0.6) }, { lines: [6, 10], at: at(0.78) }]} fontSize={40} width={1500} />
      <Pop d={at(0.8)}><Title size={50}>端数は、<span style={{ color: C.red }}>どちら向きも 四捨五入</span></Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [6, 10], at: at(0.14) }, { lines: [14, 15], at: at(0.54) }]} fontSize={31} width={1540} />
      <Pop d={at(0.72)}><Title size={44}>0 を 返すのでは なく、<span style={{ color: GREEN }}>両替そのものを 断る</span></Title></Pop>
    </Center>
  );
};

/** 1 円 → 1 セント → 2 円。正しい値と、四捨五入した後の値を並べる */
const Attack = () => {
  const at = useAt();
  const cell = (head: string, exact: string, got: string, color: string, dGot: number) => (
    <Card color={color} style={{ ...col(500, 400), padding: '20px' }}>
      <Title size={40} color={C.dim}>{head}</Title>
      <Title size={54}>{exact}</Title>
      <Pop d={dGot}><Title size={34} color={C.gold}>↓ 四捨五入</Title><Title size={96} color={color}>{got}</Title></Pop>
    </Card>
  );
  return (
    <Center gap={40}>
      <Row gap={26}>
        <Card color={SKY} style={col(380, 400)}><Title size={40} color={C.dim}>渡した お金</Title><Title size={110} color={SKY}>1 円</Title></Card>
        <Go d={at(0.12)} />
        <Pop d={at(0.12)}>{cell('円 → ドル', '0.64 セント', `${EX.oneYen.cents} セント`, C.gold, at(0.28))}</Pop>
        <Go d={at(0.44)} />
        <Pop d={at(0.44)}>{cell('ドル → 円', '1.56 円', `${EX.oneYen.end} 円`, C.red, at(0.62))}</Pop>
      </Row>
      <Pop d={at(0.82)}><Title size={64}>1 円が、<span style={{ color: C.red }}>{EX.oneYen.end} 円に 増えた</span></Title></Pop>
    </Center>
  );
};
/** 往復ごとの残高の棒。高さは記録の金額に比例 */
const Bars: React.FC<{ h: number[]; ds: number[]; height?: number; w?: number; color: string }> = ({ h, ds, height = 420, w = 230, color }) => {
  const f = useCurrentFrame();
  const top = Math.max(...EX.tiny.history);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 70 }}>
      {h.map((v, i) => {
        const g = interpolate(f, [ds[i], ds[i] + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        return (
          <div key={i} style={{ width: w, textAlign: 'center' }}>
            <div style={{ opacity: g }}><Title size={46} color={i ? color : SKY}>{num(v)} 円</Title></div>
            <div style={{ height: (v / top) * height * g, background: i ? color : SKY, borderRadius: '14px 14px 0 0', marginTop: 10 }} />
            <div style={{ borderTop: `4px solid ${C.dim}`, paddingTop: 10 }}><Title size={36}>{i ? `${i} 往復` : 'はじめ'}</Title></div>
          </div>
        );
      })}
    </div>
  );
};
const All = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Bars h={EX.tiny.history} ds={[0, at(0.22), at(0.36), at(0.5)]} height={360} color={C.red} />
      <Pop d={at(0.64)}><Title size={54}>両替の 回数　<span style={{ color: C.gold }}>{num(EX.tiny.count)} 回</span></Title></Pop>
      <Title size={28} color={C.dim}>1 円ずつ ドルに 換え、全部 換えたら 1 セントずつ 円に 戻す（記録）</Title>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  const a = EX.atOnce;
  const c = (l: string, v: string, color: string) => <Card color={color} style={col(460, 260)}><Label>{l}</Label><Title size={66} color={color}>{v}</Title></Card>;
  return (
    <Center gap={44}>
      <Title size={46}>まとめて 往復した 記録</Title>
      <Row gap={26}>
        {c('はじめ', `${num(a.start)} 円`, SKY)}
        <Go d={at(0.14)} />
        <Pop d={at(0.18)}>{c('まとめて ドルに', usd(a.cents), C.gold)}</Pop>
        <Go d={at(0.34)} />
        <Pop d={at(0.38)}>{c('まとめて 円に', `${num(a.end)} 円`, GREEN)}</Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={56}>大きな 金額だけの テストは <span style={{ color: C.gold }}>合格してしまう</span></Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={48}>
      <Title size={58} color={C.gold}>CVE-2025-8097（2025 年 7 月 26 日 公表）</Title>
      <Pop d={at(0.36)}><Card color={C.fire} style={wide}><Label>WordPress で ネットの お店を 作るための デザインの 部品（テーマ）</Label><Title size={96}>WoodMart</Title></Card></Pop>
      <Pop d={at(0.7)}><Title size={44}>買い物かごの <span style={{ color: C.red }}>個数の 確かめ方</span>に 弱点が あった</Title></Pop>
    </Center>
  );
};
const Cause = () => {
  const at = useAt();
  const b = (head: string, val: string, color: string) => <Card color={color} style={{ ...col(500, 280), padding: '20px 16px' }}><Title size={40}>{head}</Title><Mono size={64} color={color}>{val}</Mono></Card>;
  return (
    <Center gap={36}>
      <Row gap={24}>
        <Pop d={at(0.08)}>{b('かごの 個数', '0.00001', C.gold)}</Pop>
        <Go d={at(0.48)} />
        <Pop d={at(0.52)}>{b('合計（丸めた後）', '$0.00', C.red)}</Pop>
        <Go d={at(0.78)} />
        <Pop d={at(0.8)}>{b('払う お金', '0 ドル', C.red)}</Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={52}>小さすぎる 金額が、<span style={{ color: C.red }}>丸められて 消える</span></Title></Pop>
      <Title size={28} color={C.dim}>対象は デジタル商品など。CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Title>
    </Center>
  );
};
const Cvss = () => <CvssCard score="5.3" sev="Medium" source="CVSS 3.1（Wordfence）" at={useAt()} chips={[['PR:N', 'ログインは 不要'], ['UI:N', 'ほかの人の 操作も 不要'], ['I:L', '一部を 書き換えられる']]} />;

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={60}>
        <Pop d={at(0.08)}><Card color={GREEN} style={col(720, 440)}><Row gap={24}><Spoon fill={0.64} size={190} /><Title size={110} color={C.red}>✘</Title></Row><Title size={46}>1 杯に 足りない 分は</Title><Title size={54} color={GREEN}>渡さない</Title></Card></Pop>
        <Pop d={at(0.62)}><Card color={GREEN} style={col(720, 440)}><Row gap={30}><Bag s={130} /><div style={{ fontSize: 130 }}>🙅</div></Row><Title size={46}>1 杯にも ならない 小袋は</Title><Title size={54} color={GREEN}>断る</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  const g = (l: string, r: Run, color: string) => <Row gap={30}><div style={{ width: 280 }}><Title size={42}>{l}</Title></div><div style={{ width: 760 }}><Title size={56} color={color}>{num(r.gains.gain)} / {num(r.gains.tried)} とおり</Title></div></Row>;
  return (
    <Center gap={36}>
      <Row gap={36}>
        <Pop d={at(0.12)}><Card color={GREEN} style={col(620, 330)}><Title size={42}>1 円の 両替</Title><Title size={70} color={GREEN}>断られた</Title><Title size={32} color={C.dim}>「少なすぎて、両替できません」</Title></Card></Pop>
        <Pop d={at(0.3)}><App yen={last(SO.tiny.history)} note="3 往復 しようと した 後" w={620} color={TEAL} /></Pop>
      </Row>
      <Pop d={at(0.48)}><Card color={GREEN} style={wide}><Label>1 円から 10,000 円まで、それぞれ 1 往復して 増えた 金額の 数</Label>{g('直す前', EX, C.red)}{g('直した後', SO, GREEN)}</Card></Pop>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.06)}><Card color={GREEN} style={wide}><Title size={50}>📏 <span style={{ color: GREEN }}>いちばん 少ない 額</span>と、1 日の 回数を 決める</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>例：両替は 100 円から。個数は 整数だけ</Title></Card></Pop>
      <Pop d={at(0.5)}><Card color={GREEN} style={wide}><Title size={50}>🔁 テストは <span style={{ color: GREEN }}>1 円で 往復する</span></Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>戻ってきた お金が、渡した お金より 増えていないか</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.1)}><div><Title size={64}>お客さんに 渡す お金の 端数は</Title><Title size={76} color={GREEN}>切り捨てる</Title></div></Pop>
      <Pop d={at(0.58)}><Title size={64}>テストは <span style={{ color: C.gold }}>いちばん 小さい 金額で 往復</span></Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-1339', '端数の 扱いで 計算が 狂う'], ['OWASP Top 10:2025 A06', '安全でない設計（近い 項目）'], ['ASVS V2.3.2', '業務上の 上限を 決める（近い 項目）']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(700, 110), padding: '24px 30px' };
  return (
    <Center gap={26}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>誤差の 出ない Decimal に 変えた。守れる？</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [7, 11], at: at(0.42) }]} fontSize={32} width={1700} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.76)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　守れる</Title></Card></Pop>
        <Pop d={at(0.85)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　守れない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Title size={60} color={GREEN}>B　守れない</Title>
      <Pop d={at(0.1)}><Bars h={HALF.tiny.history} ds={[at(0.12), at(0.36), at(0.4), at(0.44)]} height={290} color={C.red} /></Pop>
      <Pop d={at(0.66)}><Title size={50}>直すのは 計算の 道具では なく、<span style={{ color: C.gold }}>端数の 決まり</span></Title></Pop>
      <Title size={28} color={C.dim}>惜しい 直し方（halfway.py）を 動かした 記録</Title>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="おまけをくれる粉屋さん" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab100_tiny_exchange" />,
  code: Code,
  attack: Attack,
  all: All,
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
  outro: () => <OutroCard lab="lab100_tiny_exchange" at={useAt()} />,
};
