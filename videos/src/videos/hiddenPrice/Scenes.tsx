import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab72.json';

const EX = REC.exercise;
const SO = REC.solution;
type Rec = { sent: string; code: number; body: string };

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;

/** ブラウザが送った中身。price の値だけ色を変える */
const Sent: React.FC<{ sent: string; size?: number; color?: string }> = ({ sent, size = 40, color = C.gold }) => {
  const [head, price] = sent.split('price=');
  return <><Mono size={size} color={C.dim}>{head}{price !== undefined && 'price='}</Mono><Mono size={size} color={color}>{price ?? ''}</Mono></>;
};

/** 1 件の記録：何をしたか・送った中身 → 番号と返事 */
const Line1: React.FC<{ what: string; r: Rec; d: number; color: string; valueColor?: string }> = ({ what, r, d, color, valueColor }) => (
  <Pop d={d}>
    <Card color={color} style={{ width: 1740, boxSizing: 'border-box', padding: '20px 36px', display: 'flex', alignItems: 'center', gap: 40 }}>
      <div style={{ width: 720, flexShrink: 0 }}>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 36, color: C.text, marginBottom: 6 }}>{what}</div>
        <Sent sent={r.sent} color={valueColor} />
      </div>
      <Mono size={56} color={color}>{r.code}</Mono>
      <div style={{ flex: 1, fontFamily: sans, fontWeight: 900, fontSize: 40, lineHeight: 1.35, color }}>{r.body.split('　').map((t) => <div key={t}>{t}</div>)}</div>
    </Card>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const changed = f >= at(0.28);
  const [item, paid] = EX.one.body.split('　');
  return (
    <Center gap={48}>
      <Pop><Title size={50}>🎂 注文の中身を 書き換える（記録）</Title></Pop>
      <Pop>
        <div style={{ background: '#0a0a0e', border: `3px solid ${changed ? C.red : C.line}`, borderRadius: 16, padding: '24px 48px' }}>
          <Sent sent={changed ? EX.one.sent : EX.own.sent} size={72} color={changed ? C.red : C.gold} />
        </div>
      </Pop>
      <Pop d={at(0.56)}>
        <Card color={C.red} style={{ display: 'flex', alignItems: 'center', gap: 50, padding: '28px 60px' }}>
          <Mono size={90} color={C.red}>{EX.one.code}</Mono>
          <div><Title size={44}>{item}</Title><Title size={64} color={C.red}>{paid}</Title></div>
        </Card>
      </Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Pop d={at(0.02)}><Card color={C.gold} style={{ width: 720, textAlign: 'center' }}><Label>💻 自分のブラウザ</Label><Title size={64} color={C.gold}>🛒 注文の画面</Title><Pop d={at(0.36)}><Title size={42}>✏️ 自分で 書き換えられる</Title></Pop></Card></Pop>
        <Arrow d={at(0.64)} />
        <Pop d={at(0.66)}><Card color={C.red} style={{ width: 620, textAlign: 'center' }}><Label>🏪 お店のサーバー</Label><Title size={52} color={C.red}>届いた値段を<br />信じる</Title></Card></Pop>
      </Row>
      <Pop d={at(0.84)}><Sticker>CWE-472</Sticker></Pop>
    </Center>
  );
};

/** ケーキの箱と値札。changeAt で、値段を消して 1 円と書く */
const Box: React.FC<{ changeAt?: number }> = ({ changeAt }) => {
  const f = useCurrentFrame();
  const p = changeAt === undefined ? 0 : interpolate(f, [changeAt, changeAt + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
      <div style={{ fontSize: 170, lineHeight: 1.1 }}>🎂</div>
      <div style={{ position: 'relative', width: 380, height: 150, background: '#fff7e0', borderRadius: 16, boxShadow: '0 18px 40px #0009', fontFamily: sans, fontWeight: 900, fontSize: 76 }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#44403c', opacity: 1 - p }}>3,200 円</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#dc2626', opacity: p }}>1 円</div>
      </div>
    </div>
  );
};

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Row gap={60}>
        <Pop><Box /></Pop>
        <Arrow d={at(0.34)} />
        <Actor icon="🧑" name="お客さんが運ぶ" d={at(0.34)} />
        <Arrow d={at(0.62)} />
        <Actor icon="🧾" name="レジ" d={at(0.62)} />
      </Row>
      <Pop d={at(0.74)}><Title size={50}>レジの人は 値札を見て お金を受け取る</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Row gap={60}>
        <Box changeAt={at(0.24)} />
        <Arrow d={at(0.46)} />
        <Actor icon="🧾" name="レジ" d={at(0.46)} />
        <Arrow d={at(0.74)} />
        <Pop d={at(0.76)}><Card color={C.red} style={{ textAlign: 'center', width: 420 }}><Title size={80} color={C.red}>1 円</Title><Title size={38}>で わたした</Title></Card></Pop>
      </Row>
      <Pop d={at(0.54)}><Title size={50} color={C.red}>レジの人は 値札だけを 見ている</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ['🏷️ 値札', '画面から届く値段', 'お客さんの手元（ブラウザ）を 通ってくる', 0.02],
    ['🧾 レジ', 'お店のサーバー', '支払いを 済ませるところ', 0.3],
  ];
  return (
    <Center gap={32}>
      {rows.map(([a, b, c, d]) => (
        <Pop key={a} d={at(d)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1500 }}>
            <Card style={{ width: 420, padding: '28px' }}><Title size={50}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '16px 28px', textAlign: 'center' }}>
              <Title size={50}>{b}</Title>
              <Title size={34} color={C.gold}>{c}</Title>
            </Card>
          </div>
        </Pop>
      ))}
      <Pop d={at(0.56)}><Title size={48} color={C.red}>手を通ったものは 変わっているかもしれない</Title></Pop>
    </Center>
  );
};

const PageScene = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Title size={50}>ブラウザに渡る 注文の画面（記録）</Title></Pop>
      <Pop d={at(0.04)}>
        <div style={{ background: '#0a0a0e', border: `3px solid ${C.line}`, borderRadius: 16, padding: '26px 44px', lineHeight: 1.9 }}>
          {EX.page.map((l, i) => {
            const [head, v] = l.split('value=');
            return <div key={l} style={{ whiteSpace: 'nowrap' }}><Mono size={44} color={C.dim}>{head}value=</Mono><Mono size={44} color={i ? C.red : C.gold}>{v.replace('>', '')}</Mono><Mono size={44} color={C.dim}>&gt;</Mono></div>;
          })}
        </div>
      </Pop>
      <Row gap={40}>
        <Pop d={at(0.42)}><Card style={{ width: 760, boxSizing: 'border-box', textAlign: 'center' }}><Label>type="hidden"</Label><Title size={42}>🙈 画面に 出ないだけ</Title></Card></Pop>
        <Pop d={at(0.66)}><Card color={C.red} style={{ width: 760, boxSizing: 'border-box', textAlign: 'center' }}><Label>ブラウザの開発者ツール</Label><Title size={42} color={C.red}>✏️ 読める・書き換えられる</Title></Card></Pop>
      </Row>
    </Center>
  );
};

const code = (snippet: typeof K.CODE, fontSize: number, ...steps: [number[], number][]) => () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={snippet} steps={[{ lines: [], at: 0 }, ...steps.map(([lines, d]) => ({ lines, at: at(d) }))]} fontSize={fontSize} width={1780} />
    </Center>
  );
};
const Code = code(K.CODE, 34, [[7, 8], 0.16], [[16, 17], 0.46], [[18], 0.68]);
const Fix = code(K.FIX, 34, [[7, 8], 0.14], [[16, 17], 0.44]);

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={50}>直す前（記録）</Title></Pop>
      <Line1 what="そのまま「注文する」を押す" r={EX.own} d={at(0.14)} color={GREEN} />
      <Pop d={at(0.82)}><Title size={48} color={GREEN}>ここまでは 正しい</Title></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50} color={C.red}>直す前 × 値段を書き換え（記録）</Title></Pop>
      <Line1 what="そのまま「注文する」を押す" r={EX.own} d={0} color={C.dim} />
      <Line1 what="✏️ 値段を 1 に書き換え" r={EX.one} d={at(0.08)} color={C.red} valueColor={C.red} />
      <Pop d={at(0.62)}><Title size={50} color={C.red}>お店からは ふつうの注文に見える</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={38}>
      <Pop><Mono size={64} color={C.gold}>CVE-2024-3649</Mono></Pop>
      <Pop d={at(0.2)}><Card color={C.fire} style={{ width: 1000, textAlign: 'center' }}><Title size={70}>WPForms</Title><Title size={38} color={C.dim}>WordPress に フォームを付ける部品</Title></Card></Pop>
      <Row gap={50}>
        <Actor icon="✉️" name="問い合わせ" d={at(0.66)} size={110} />
        <Actor icon="💳" name="支払い" d={at(0.74)} size={110} />
      </Row>
      <Pop d={at(0.04)}><Title size={42} color={C.fn}>2024 年 5 月 公表</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop d={at(0.02)}><Card color={C.gold} style={{ width: 1640, boxSizing: 'border-box', textAlign: 'center' }}><Label>影響するところ</Label><Title size={50} color={C.gold}>💳 Stripe を使う支払い（1.8.7.2 以前）</Title></Card></Pop>
      <Arrow d={at(0.4)} down />
      <Pop d={at(0.42)}><Card color={C.red} style={{ width: 1640, boxSizing: 'border-box', textAlign: 'center' }}><Label>起きること</Label><Title size={50} color={C.red}>値段・商品の情報・個数を 書き換えられる</Title></Card></Pop>
      <Pop d={at(0.6)}><Title size={32} color={C.dim}>NVD の説明より。くわしい仕組みは 書かれていない</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard source="CVSS 3.1（NVD 掲載）" score="5.3" sev="Medium" at={at} chips={[['PR:N', 'ログインが 要らない'], ['C:N / I:L', '漏れないが 変えられる'], ['対策', '新しい版へ 更新']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Row gap={60}>
        <Box changeAt={0} />
        <Arrow d={at(0.18)} />
        <Pop d={at(0.18)}><Card style={{ width: 420, textAlign: 'center' }}><Title size={90}>🧾</Title><Title size={40}>見るのは<br />どの商品か だけ</Title></Card></Pop>
        <Arrow d={at(0.42)} />
        <Pop d={at(0.44)}><Card color={GREEN} style={{ width: 560, textAlign: 'center' }}><Label>📒 お店の値段表</Label><Title size={46} color={GREEN}>🎂 3,200 円</Title><Title size={46} color={C.dim}>🍪 400 円</Title></Card></Pop>
      </Row>
      <Pop d={at(0.7)}><Title size={52} color={GREEN}>値札に何と書いてあっても 3,200 円</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50} color={GREEN}>直した後（記録）</Title></Pop>
      <Line1 what="✏️ 値段を 1 と書いて送る" r={SO.one} d={at(0.16)} color={GREEN} valueColor={C.red} />
      <Line1 what="そのまま「注文する」を押す" r={SO.own} d={at(0.62)} color={GREEN} />
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🧮 送料・割引・合計も サーバーで計算し直す', '画面の計算は 見せるためだけ', 0.03],
    ['👀 支払う前に その合計を見せる', '画面を開いた後に 値段が変わることもある', 0.5],
  ];
  return (
    <Center gap={40}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1640, boxSizing: 'border-box', textAlign: 'center' }}><Title size={54}>{a}</Title><Title size={38} color={C.dim}>{b}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.1)}><Title size={62}>画面から受け取るのは 何を買うかだけ</Title></Pop>
      <Pop d={at(0.6)}><Title size={62} color={GREEN}>いくらかは お店が決める</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-472', '変わらないはずの値を 外から変えられる'],
        ['OWASP A06:2025', '安全でない設計'],
        ['ASVS V2.2.2', '入力の検証は サーバー側で行う'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.08)}><Card style={{ textAlign: 'center' }}><Label>直す前のコードに 足した決まり</Label><Title size={54} color={C.gold}>100 円より安ければ 断る</Title></Card></Pop>
      <Pop d={at(0.54)}><Title size={54}>これで 防げる？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.7)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>A</Label><Title size={50}>防げる</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>B</Label><Title size={50}>防げない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  const [one, hundred] = REC.floor;
  return (
    <Center gap={30}>
      <Title size={72} color={GREEN}>B　防げない</Title>
      <Line1 what="✏️ 値段を 1 に書き換え" r={one} d={at(0.12)} color={GREEN} />
      <Line1 what="✏️ 値段を 100 に書き換え" r={hundred} d={at(0.3)} color={C.red} valueColor={C.red} />
      <Pop d={at(0.76)}><Title size={46} color={C.red}>値段を決めているのは まだお客さん</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="お店の値札" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab72_hidden_price" />,
  page: PageScene,
  code: Code,
  normal: Normal,
  attack: Attack,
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
  outro: () => <OutroCard lab="lab72_hidden_price" at={useAt()} />,
};
