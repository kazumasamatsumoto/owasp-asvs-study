import { useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab44.json';

type State = { wallet: number; stock: Record<string, number> };
type Try = { user: string; cart: string[][]; reply: { ok: boolean; total?: number; reason?: string }; before: State; after: State };
type Tries = { normal: Try; minus: Try; zero: Try };
const EX = REC.exercise as unknown as Tries;
const SO = REC.solution as unknown as Tries;
const PRICE = REC.price as Record<string, number>;
const NAME: Record<string, string> = { headphone: '🎧 ヘッドホン', mug: '☕ マグカップ' };
const yen = (n: number) => `${n.toLocaleString('en-US')} 円`;

/** カートの明細と合計。小計は記録の個数 × 値段 */
const Cart: React.FC<{ t: Try; d?: (i: number) => number; width?: number; size?: number; total?: boolean; title?: string }> = ({ t, d = () => 0, width = 1200, size = 46, total = true, title = '🛒 カート' }) => (
  <Card style={{ width, padding: '20px 40px' }}>
    <Label>{title}</Label>
    {t.cart.map(([sku, q], i) => {
      const bad = Number(q) < 0;
      return (
        <Pop key={sku} d={d(i)}>
          <div style={{ display: 'flex', alignItems: 'center', fontFamily: sans, fontWeight: 900, fontSize: size, color: C.text, padding: '8px 0', borderBottom: `2px dashed ${C.line}`, whiteSpace: 'nowrap' }}>
            <span style={{ flex: 1 }}>{NAME[sku]}</span>
            <span style={{ width: size * 4.6, textAlign: 'right', color: C.dim, fontSize: size * 0.8 }}>{yen(PRICE[sku])}</span>
            <span style={{ width: size * 4, textAlign: 'right', color: bad ? C.red : C.text }}>{`× ${q}`}</span>
            <span style={{ width: size * 6, textAlign: 'right', color: bad ? C.red : C.text }}>{yen(PRICE[sku] * Number(q))}</span>
          </div>
        </Pop>
      );
    })}
    {total && t.reply.total !== undefined && (
      <Pop d={d(t.cart.length)}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: sans, fontWeight: 900, fontSize: size * 1.25, color: C.gold, paddingTop: 12 }}>
          <span>合計</span>
          <span>{yen(t.reply.total)}</span>
        </div>
      </Pop>
    )}
  </Card>
);

/** 前 → 後 */
const Change: React.FC<{ label: string; a: string; b: string; color: string; d?: number; width?: number }> = ({ label, a, b, color, d = 0, width = 760 }) => (
  <Pop d={d}>
    <Card color={color} style={{ width, padding: '14px 30px', textAlign: 'center' }}>
      <Label>{label}</Label>
      <div style={{ display: 'flex', gap: 22, justifyContent: 'center', alignItems: 'baseline' }}>
        <Title size={44} color={C.dim}>{a}</Title>
        <Title size={44} color={C.fire}>→</Title>
        <Title size={56} color={color}>{b}</Title>
      </div>
    </Card>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Title size={48} color={C.dim}>{`残高 ${yen(EX.zero.before.wallet)}`}</Title></Pop>
      <Cart t={EX.zero} d={(i) => at([0.1, 0.5, 0.35][i])} title="🛒 届いた注文（直す前・記録）" width={1400} size={54} />
      <div style={{ transform: `translateX(${shake(f, at(0.4), 14, 14)}px)` }}>
        <Pop d={at(0.38)}><Sticker>注文 成功</Sticker></Pop>
      </div>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={120}>不適切な入力検証</Title>
      <Pop d={at(0.25)}><Title size={52} color={C.dim}>あり得る範囲かを 確かめずに使う</Title></Pop>
      <Pop d={at(0.55)}><Sticker>CWE-20</Sticker></Pop>
    </Center>
  );
};

/** 紙の注文票 */
const Slip: React.FC<{ rows: [string, string, boolean?][]; d?: (i: number) => number; title?: string; stamp?: string; stampAt?: number }> = ({ rows, d = () => 0, title = '📝 注文票', stamp, stampAt = 0 }) => (
  <div style={{ position: 'relative', width: 800, background: '#fff7e0', borderRadius: 20, padding: '34px 48px', boxShadow: '0 24px 60px #0008', fontFamily: sans, fontWeight: 900 }}>
    <div style={{ fontSize: 50, color: '#78350f', textAlign: 'center', marginBottom: 14 }}>{title}</div>
    <div style={{ display: 'flex', fontSize: 30, color: '#a16207', borderBottom: '4px solid #d6b98a', paddingBottom: 6 }}>
      <span style={{ flex: 1 }}>品物</span><span>個数</span>
    </div>
    {rows.map(([n, q, bad], i) => (
      <Pop key={n} d={d(i)}>
        <div style={{ display: 'flex', fontSize: 50, color: '#1f2937', borderBottom: '3px dashed #d6b98a', padding: '14px 4px', background: bad ? '#fecaca' : 'transparent' }}>
          <span style={{ flex: 1 }}>{n}</span><span style={{ color: bad ? '#dc2626' : '#1f2937' }}>{q}</span>
        </div>
      </Pop>
    ))}
    {stamp && (
      <div style={{ position: 'absolute', right: -60, bottom: -95 }}>
        <Pop d={stampAt}><div style={{ border: '8px solid #dc2626', color: '#dc2626', background: '#fff7e0', borderRadius: 16, fontSize: 56, padding: '6px 26px', transform: 'rotate(-10deg)' }}>{stamp}</div></Pop>
      </div>
    )}
  </div>
);

const ATTACK_ROWS: [string, string, boolean?][] = [['🎧 ヘッドホン', '1'], ['☕ マグカップ', '-8', true]];

const Poster: React.FC<{ d: number; off?: boolean }> = ({ d, off }) => (
  <Pop d={d}>
    <Card color={off ? C.line : C.gold} style={{ width: 560, textAlign: 'center', opacity: off ? 0.55 : 1 }}>
      <div style={{ fontSize: 90 }}>{off ? '🏠' : '📌'}</div>
      <Title size={40}>{off ? '家で書いた票' : '記入台の張り紙'}</Title>
      <Title size={46} color={off ? C.dim : C.gold}>{off ? '張り紙は見ていない' : '「個数は 1〜10 で」'}</Title>
    </Card>
  </Pop>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center row gap={70}>
      <Pop><Slip rows={[['🎧 ヘッドホン', '1'], ['☕ マグカップ', '2']]} d={(i) => at(0.1 + i * 0.12)} /></Pop>
      <Poster d={at(0.5)} />
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center row gap={70}>
      <Pop><Slip rows={ATTACK_ROWS} d={(i) => at([0.35, 0.5][i])} /></Pop>
      <Poster off d={at(0.1)} />
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop><Slip rows={ATTACK_ROWS} /></Pop>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
        <Pop d={at(0.1)}>
          <Card color={C.gold} style={{ width: 800, textAlign: 'center' }}>
            <Title size={44}>🔢 電卓</Title>
            <Title size={60}>12,000 − 12,000</Title>
            <Pop d={at(0.4)}><Title size={100} color={C.gold}>＝ 0 円</Title></Pop>
          </Card>
        </Pop>
        <Pop d={at(0.6)}><Card color={C.red} style={{ width: 800, textAlign: 'center' }}><Title size={46} color={C.red}>「0 円です」と 🎧 を渡した</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['📝 注文票', 'リクエスト', 'qty=-8'],
    ['📌 張り紙', '画面の入力チェック', 'min="1" max="10"'],
    ['🧑‍💼 店員', 'サーバー', 'order(user, cart)'],
  ];
  return (
    <Center gap={24}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at(0.03 + i * 0.2)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 480, padding: '12px 28px' }}><Title size={44}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '8px 28px' }}>
              <Title size={44}>{b}</Title>
              <div style={{ textAlign: 'center' }}><Mono size={34} color={C.gold}>{c}</Mono></div>
            </Card>
          </div>
        </Pop>
      ))}
      <Pop d={at(0.7)}><Title size={46} color={C.red}>張り紙は 家で書いた票には効かない</Title></Pop>
    </Center>
  );
};

const Form = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.FORM} steps={[{ lines: [6], at: at(0.15) }]} fontSize={34} width={1800} />
      <div style={{ display: 'flex', gap: 50 }}>
        <Pop d={at(0.45)}><Card color={GREEN} style={{ width: 780, textAlign: 'center' }}><Label>🖥️ 画面から -8 を入れる</Label><Title size={46} color={GREEN}>ブラウザが止める</Title></Card></Pop>
        <Pop d={at(0.65)}><Card color={C.red} style={{ width: 780, textAlign: 'center' }}><Label>📨 リクエストを直接送る</Label><Title size={46} color={C.red}>そのまま届く</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [14, 15], at: at(0.08) }, { lines: [16], at: at(0.38) }, { lines: [19], at: at(0.56) }]} fontSize={34} width={1800} />
    </Center>
  );
};

const Minus = () => {
  const at = useAt();
  const t = EX.minus;
  return (
    <Center gap={30}>
      <Pop><Label>直す前・マグカップを -3 個（記録）</Label></Pop>
      <Cart t={t} d={(i) => at([0.05, 0.18][i])} width={1400} size={50} />
      <Pop d={at(0.42)}><Title size={44} color={C.dim}>{`${t.before.wallet.toLocaleString('en-US')} −（${t.reply.total!.toLocaleString('en-US')}）＝ ${t.after.wallet.toLocaleString('en-US')}`}</Title></Pop>
      <Change label="💰 残高" a={yen(t.before.wallet)} b={yen(t.after.wallet)} color={C.red} d={at(0.6)} width={900} />
    </Center>
  );
};

const Zero = () => {
  const at = useAt();
  const t = EX.zero;
  return (
    <Center gap={30}>
      <Pop><Label>直す前・ヘッドホン 1 個と マグカップ -8 個（記録）</Label></Pop>
      <Cart t={t} d={(i) => at([0.05, 0.15, 0.45][i])} width={1400} size={50} />
      <div style={{ display: 'flex', gap: 30 }}>
        <Change label="💰 残高" a={yen(t.before.wallet)} b={yen(t.after.wallet)} color={C.gold} d={at(0.62)} />
        <Change label="🎧 ヘッドホンの在庫" a={`${t.before.stock.headphone} 個`} b={`${t.after.stock.headphone} 個`} color={C.red} d={at(0.75)} />
      </div>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Card color={C.red} style={{ width: 1500, textAlign: 'center' }}><Label>残高の確認（17 行目）</Label><Mono size={46}>if total &gt; self.wallet[user]:</Mono></Card></Pop>
      <Pop d={at(0.25)}><Title size={56} color={C.gold}>{`${EX.zero.reply.total} > ${EX.zero.before.wallet} ？ → いいえ（通る）`}</Title></Pop>
      <Pop d={at(0.58)}><Card style={{ width: 1500, textAlign: 'center' }}><Title size={50}>-8 は 正しい整数</Title><Title size={44} color={C.red}>エラーも出ない</Title></Card></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2020-11007</Mono></Pop>
      <Pop d={at(0.12)}><Title size={120}>Shopizer</Title></Pop>
      <Pop d={at(0.3)}><Title size={44} color={C.dim}>Java のネットショップのソフト ・ 2020 年</Title></Pop>
      <Pop d={at(0.62)}><Card color={C.red} style={{ padding: '14px 36px' }}><Title size={46}>マイナスの個数の 確認が足りない</Title></Card></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center row gap={24}>
      <Pop><Card color={C.red} style={{ width: 470, textAlign: 'center' }}><div style={{ fontSize: 90 }}>📨</div><Title size={40}>API などから</Title><Title size={40} color={C.red}>マイナスの個数</Title></Card></Pop>
      <Arrow d={at(0.25)} />
      <Pop d={at(0.3)}><Card color={C.red} style={{ width: 470, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🛒</div><Title size={40}>カートの合計が</Title><Title size={40} color={C.red}>マイナスに</Title></Card></Pop>
      <Arrow d={at(0.62)} />
      <Pop d={at(0.67)}><Card color={GREEN} style={{ width: 470, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🩹</div><Title size={40}>2.11.0 で</Title><Title size={40} color={GREEN}>直った</Title></Card></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="6.5" sev="Medium" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:L', '一般の利用者の権限'], ['I:H', 'データの正しさに影響']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center row gap={110}>
      <Pop><Slip rows={ATTACK_ROWS} stamp="お返しします" stampAt={at(0.45)} /></Pop>
      <Pop d={at(0.1)}>
        <Card color={GREEN} style={{ width: 600, textAlign: 'center' }}>
          <div style={{ fontSize: 100 }}>🧑‍💼</div>
          <Title size={42}>電卓の前に</Title>
          <Title size={46} color={GREEN}>個数は 1〜10？</Title>
          <Pop d={at(0.65)}><Title size={36} color={C.dim}>どの票も 必ずレジを通る</Title></Pop>
        </Card>
      </Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <CodePanel snippet={K.ALLOW} steps={[{ lines: [2], at: at(0.08) }]} fontSize={34} width={1700} />
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [15, 16, 17], at: at(0.42) }]} fontSize={34} width={1700} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const rows: [string, Try, number][] = [['☕ × -3', SO.minus, 0.08], ['🎧 × 1 と ☕ × -8', SO.zero, 0.2], ['🎧 × 1 と ☕ × 2（alice）', SO.normal, 0.65]];
  return (
    <Center gap={24}>
      <Pop><Label>直した後（記録）</Label></Pop>
      {rows.map(([n, t, d]) => (
        <Pop key={n} d={at(d)}>
          <Card color={t.reply.ok ? GREEN : C.gold} style={{ width: 1720, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '22px 36px' }}>
            <div style={{ width: 620 }}><Title size={42}>{n}</Title></div>
            <div style={{ width: 480 }}><Title size={40} color={t.reply.ok ? GREEN : C.gold}>{t.reply.ok ? `✅ 合計 ${yen(t.reply.total!)}` : `🚫 ${t.reply.reason}`}</Title></div>
            <div style={{ width: 500, textAlign: 'right' }}>
              <Title size={32} color={C.dim}>{`残高 ${t.before.wallet.toLocaleString('en-US')} → ${t.after.wallet.toLocaleString('en-US')}`}</Title>
              <Title size={32} color={C.dim}>{`在庫 🎧${t.before.stock.headphone}→${t.after.stock.headphone} ☕${t.before.stock.mug}→${t.after.stock.mug}`}</Title>
            </div>
          </Card>
        </Pop>
      ))}
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Label>あわせて</Label></Pop>
      <Pop d={at(0.08)}><Card color={C.gold} style={{ width: 1500, textAlign: 'center' }}><Title size={46}>データベースにも 制約を付ける</Title><Mono size={42} color={C.gold}>CHECK (qty &gt; 0)</Mono></Card></Pop>
      <Pop d={at(0.5)}><Card color={C.gold} style={{ width: 1500, textAlign: 'center' }}><Title size={46}>値段は 送られた値を使わず サーバーで調べる</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={60} color={C.red}>画面のチェックは 守りではない</Title></Pop>
      <Pop d={at(0.45)}><Title size={64} color={GREEN}>許す範囲を決めて サーバーで確かめる</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-20', '不適切な入力検証'],
        ['ASVS V2.2.1', '許す値・形・範囲を決めて検証する'],
        ['ASVS V2.2.2', '検証はサーバー側で行う'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Sticker>QUIZ</Sticker>
      <Pop><Title size={52}>「合計がマイナスなら断る」だけを足した</Title></Pop>
      <Pop d={at(0.25)}><Card color={C.gold} style={{ padding: '14px 40px' }}><Title size={46} color={C.gold}>🎧 × 1 と ☕ × -8</Title></Card></Pop>
      <Pop d={at(0.35)}><Title size={54}>この攻撃は止まる？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.5)}><Card style={{ width: 560, textAlign: 'center', padding: '10px 20px' }}><Label>A</Label><Title size={48}>止まる</Title></Card></Pop>
        <Pop d={at(0.58)}><Card style={{ width: 560, textAlign: 'center', padding: '10px 20px' }}><Label>B</Label><Title size={48}>止まらない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={100} color={GREEN}>B</Title>
      <Cart t={EX.zero} d={(i) => (i < 2 ? 0 : at(0.15))} width={1300} size={46} />
      <Pop d={at(0.35)}><Title size={46} color={C.red}>0 円は マイナスではない</Title></Pop>
      <Pop d={at(0.6)}><Title size={52} color={GREEN}>個数そのものを確かめる</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="お店の注文票で考える" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: Map,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab44_negative_quantity" />,
  form: Form,
  code: Code,
  minus: Minus,
  zero: Zero,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の脆弱性" />,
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
  answer: Answer,
  outro: () => <OutroCard lab="lab44_negative_quantity" at={useAt()} />,
};
