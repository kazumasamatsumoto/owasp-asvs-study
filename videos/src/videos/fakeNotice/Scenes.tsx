import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab83.json';

type Sent = { body: string; sign: string; status: number; result: string; received: number; order: { no: number; yen: number; state: string } };
const EX: Record<string, Sent> = REC.exercise;
const SO: Record<string, Sent> = REC.solution;
const yen = (n: number) => n.toLocaleString('en-US') + ' 円';

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;

/** 記録の知らせ 1 通。body の中身と、付いていた署名をそのまま出す */
const Notice: React.FC<{ v: Sent; from: string; color?: string; sign?: boolean; mark?: string; width?: number }> = ({ v, from, color = C.line, sign = true, mark, width = 720 }) => {
  const b = JSON.parse(v.body) as { order: number; yen: number; status: string };
  const line = (k: string, val: string) => (
    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 20 }}>
      <Mono size={36} color={C.dim}>{k}</Mono>
      <Mono size={36} color={mark === k ? C.red : C.text}>{val}</Mono>
    </div>
  );
  return (
    <Card color={color} style={{ width, boxSizing: 'border-box' }}>
      <Label><span style={{ marginRight: 14 }}>📨</span>{from}</Label>
      {line('order', String(b.order))}
      {line('yen', String(b.yen))}
      {line('status', b.status)}
      {sign ? (
        <div style={{ borderTop: `2px solid ${C.line}`, marginTop: 14, paddingTop: 14, display: 'flex', justifyContent: 'space-between' }}>
          <Title size={34} color={C.dim}>署名</Title>
          <Mono size={36} color={v.sign ? C.gold : C.red}>{v.sign ? v.sign.slice(0, 12) + '…' : 'なし'}</Mono>
        </div>
      ) : null}
    </Card>
  );
};

/** お店の返事 */
const Reply: React.FC<{ v: Sent; color: string; label?: string }> = ({ v, color, label = 'お店の返事（記録）' }) => (
  <Card color={color} style={{ width: 620, boxSizing: 'border-box', textAlign: 'center' }}>
    <Label>{label}</Label>
    <Mono size={64} color={color}>{v.status}</Mono>
    <Title size={52} color={color}>{v.result}</Title>
  </Card>
);

const Money: React.FC<{ label: string; value: string; color: string; icon: string }> = ({ label, value, color, icon }) => (
  <Card color={color} style={{ width: 660, boxSizing: 'border-box', textAlign: 'center' }}>
    <div style={{ fontSize: 130, lineHeight: 1.2 }}>{icon}</div>
    <Label>{label}</Label>
    <Title size={84} color={color}>{value}</Title>
  </Card>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={30} color={C.dim}>手元のテスト用アプリの記録（お店も会員も架空）</Title>
      <Row gap={60}>
        <Money icon="🍱" label="太郎さんに 発送した おせち" value={yen(EX.attack.order.yen)} color={C.fire} />
        <Pop d={at(0.62)}><Money icon="💰" label="お店に 届いた お金" value={yen(EX.attack.received)} color={C.red} /></Pop>
      </Row>
      <Pop d={at(0.3)}><Row><Title size={46} color={C.dim}>注文 {EX.attack.order.no} の状態</Title><Title size={54} color={C.red}>{EX.attack.order.state}</Title></Row></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={50}>
        <Actor icon="🧑" name="太郎さん" />
        <Arrow d={at(0.2)} />
        <Pop d={at(0.4)}><Notice v={EX.attack} from="「支払いました」の知らせ" color={C.red} sign={false} /></Pop>
        <Arrow d={at(0.8)} />
        <Pop d={at(0.8)}><Actor icon="🏪" name="お店" /></Pop>
      </Row>
      <Pop d={at(0.62)}><Row gap={40}><Title size={54}>自分で書いた 1 通だけ</Title><Sticker>CWE-345</Sticker></Row></Pop>
    </Center>
  );
};

/** お知らせの紙。stamp があれば、銀行の判子が押してある */
const Paper: React.FC<{ stamp?: boolean; by: string; color?: string }> = ({ stamp, by, color = '#222' }) => (
  <div style={{ position: 'relative', width: 520, height: 400, boxSizing: 'border-box', background: '#f6f1e3', borderRadius: 12, padding: '34px 40px', fontFamily: sans, fontWeight: 900, color: '#222', boxShadow: '0 24px 60px #0008' }}>
    <div style={{ fontSize: 40 }}>入金の お知らせ</div>
    <div style={{ fontSize: 38, marginTop: 30, lineHeight: 1.6 }}>おせち代<br />30,000 円</div>
    <div style={{ fontSize: 32, position: 'absolute', left: 40, bottom: 34, color }}>{by}</div>
    {stamp ? (
      <div style={{ position: 'absolute', right: 34, bottom: 34, width: 130, height: 130, borderRadius: 65, border: '7px solid #d22', color: '#d22', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 42, transform: 'rotate(-12deg)' }}>銀行</div>
    ) : null}
  </div>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={50}>
        <Actor icon="🏦" name="銀行" />
        <Arrow d={at(0.12)} />
        <Pop d={at(0.2)}><Paper by="銀行より" /></Pop>
        <Arrow d={at(0.62)} />
        <Pop d={at(0.62)}><Actor icon="🧑‍🍳" name="店長" /></Pop>
        <Pop d={at(0.84)}><Actor icon="🍱" name="発送" /></Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={54}>紙が 届いたら おせちを 送る</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={50}>
        <Pop d={at(0.38)}><Actor icon="🧑" name="太郎さん" /></Pop>
        <Arrow d={at(0.42)} />
        <Pop d={at(0.46)}><Paper by="銀行より（うそ）" color={'#d22'} /></Pop>
        <Arrow d={at(0.1)} />
        <Actor icon="📮" name="お店のポスト" />
        <Pop d={at(0.82)}><Actor icon="🍱" name="発送" /></Pop>
      </Row>
      <Pop d={at(0.1)}><Title size={54} color={C.red}>ポストには だれでも 紙を入れられる</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🏦 銀行', '決済会社', 0.02],
    ['📮 ポスト', '知らせの 受け取り口（URL）', 0.16],
    ['🧑‍🍳 店長', 'お店の サーバー', 0.42],
  ];
  return (
    <Center gap={28}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1500 }}>
            <Card style={{ width: 560, boxSizing: 'border-box' }}><Title size={50}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1 }}><Title size={50}>{b}</Title></Card>
          </div>
        </Pop>
      ))}
      <Pop d={at(0.66)}><Title size={50} color={C.red}>受け取り口には だれでも 送れる</Title></Pop>
    </Center>
  );
};

const code = (snippet: typeof K.CODE, fontSize: number, ...steps: [number[], number][]) => () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={snippet} maxLines={19} steps={[{ lines: [], at: 0 }, ...steps.map(([lines, d]) => ({ lines, at: at(d) }))]} fontSize={fontSize} width={1720} />
    </Center>
  );
};
const Code = code(K.CODE, 38, [[12], 0.18], [[13], 0.38], [[15], 0.68]);
const Fix = code(K.FIX, 32, [[12], 0.13], [[13, 14], 0.5], [[18, 19], 0.72]);

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={40}>
        <Pop d={at(0.08)}><Actor icon="👩" name="花子さん" size={120} /></Pop>
        <Pop d={at(0.24)}><Title size={46} color={C.gold}>{yen(EX.normal.received)} →</Title></Pop>
        <Pop d={at(0.24)}><Actor icon="🏦" name="決済会社" size={120} /></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.48)}><Notice v={EX.normal} from="決済会社からの 知らせ" color={C.fn} sign={false} /></Pop>
        <Arrow d={at(0.64)} />
        <Pop d={at(0.68)}><Reply v={EX.normal} color={GREEN} /></Pop>
      </Row>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={50}>
        <Title size={46} color={C.dim}>直す前（記録）</Title>
        <Pop d={at(0.14)}><Title size={50}>🧑 太郎さんが 払ったお金 <span style={{ color: C.red }}>{yen(EX.attack.received)}</span></Title></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.26)}><Notice v={EX.attack} from="太郎さんが 自分で書いた 知らせ" color={C.red} sign={false} /></Pop>
        <Arrow d={at(0.6)} />
        <Pop d={at(0.72)}><Reply v={EX.attack} color={C.red} /></Pop>
      </Row>
      <Pop d={at(0.86)}><Title size={50}>🍱 {yen(EX.attack.order.yen)} の おせちが 出ていく</Title></Pop>
    </Center>
  );
};

const Sign = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={60}>
        <Pop d={at(0.02)}><Notice v={EX.normal} from="決済会社からの 本物" color={GREEN} width={780} /></Pop>
        <Pop d={at(0.42)}><Notice v={EX.attack} from="太郎さんが 書いた 偽物" color={C.red} width={780} /></Pop>
      </Row>
      <Pop d={at(0.7)}><Title size={54} color={C.red}>お店は 署名を 一度も 見ていない</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Mono size={64} color={C.gold}>CVE-2026-118377</Mono></Pop>
      <Pop d={at(0.26)}><Title size={72}>mews/pos</Title></Pop>
      <Pop d={at(0.5)}><Card color={C.fire} style={{ textAlign: 'center' }}><Label><span style={{ marginRight: 14 }}>🏦</span>トルコの銀行向け</Label><Title size={50}>お店のサイトで 支払いを受ける 部品（PHP）</Title></Card></Pop>
      <Pop d={at(0.7)}><Title size={36} color={C.dim}>2.0.0 までの版</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={40}>
        <Pop d={at(0.02)}><Card style={{ textAlign: 'center' }}><div style={{ fontSize: 100, lineHeight: 1.2 }}>📨</div><Title size={46}>支払いの 結果</Title></Card></Pop>
        <Arrow d={at(0.2)} />
        <Pop d={at(0.24)}><Card color={C.red} style={{ textAlign: 'center' }}><div style={{ fontSize: 100, lineHeight: 1.2 }}>🙈</div><Title size={46} color={C.red}>一部の銀行で 確かめずに 受け取る</Title></Card></Pop>
      </Row>
      <Pop d={at(0.5)}><Title size={52}>金額・注文番号を 書き換えて <span style={{ color: C.red }}>払わずに 注文を完了</span></Title></Pop>
      <Pop d={at(0.8)}><Title size={38} color={C.dim}>開発元は 2026-10-25 に 確かめる処理を 足した</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="7.5" sev="High" source="CVSS 3.1（NVD に掲載）" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', '事前の権限 不要'], ['CWE-345', '本物か 確かめない']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={120}>
        <Pop d={at(0.18)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}><Paper by="銀行より" stamp /><Title size={48} color={GREEN}>⭕ 判子が ある</Title></Pop>
        <Pop d={at(0.56)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}><Paper by="銀行より（うそ）" color="#d22" /><Title size={48} color={C.red}>❌ 判子が ない</Title></Pop>
      </Row>
      <Pop d={at(0.74)}><Title size={50}>何が 書いてあっても 信じない</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const line = (v: Sent, label: string, note: string, color: string, d: number) => (
    <Pop d={d}>
      <Card color={color} style={{ width: 1720, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 30, padding: '26px 40px' }}>
        <div style={{ width: 480, flexShrink: 0 }}><Title size={42}>{label}</Title></div>
        <div style={{ flex: 1 }}><Title size={34} color={C.dim}>{note}</Title></div>
        <Mono size={50} color={color}>{v.status}</Mono>
        <div style={{ width: 380, flexShrink: 0 }}><Title size={42} color={color}>{v.result}</Title></div>
      </Card>
    </Pop>
  );
  return (
    <Center gap={32}>
      <Title size={46} color={GREEN}>直した後（記録）</Title>
      {line(SO.attack, '太郎さんの 偽の知らせ', '署名 なし', C.red, at(0.04))}
      {line(SO.oneYen, '1 円だけ 払った 知らせ', `署名は 本物・値段は ${yen(SO.oneYen.order.yen)}`, C.gold, at(0.34))}
      {line(SO.normal, '花子さんの 知らせ', `署名は 本物・${yen(SO.normal.received)}`, GREEN, at(0.72))}
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const card = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={44}>
      <Pop d={at(0.04)}><Card color={GREEN} style={card}><Label>自分で 書かなくて よい</Label><Title size={52} color={GREEN}>📦 公式ライブラリの 署名を確かめる関数</Title></Card></Pop>
      <Pop d={at(0.62)}><Card color={C.gold} style={card}><Label><span style={{ marginRight: 14 }}>🔑</span>鍵を 設定し忘れたら</Label><Title size={52} color={C.gold}>「確かめずに 通す」ではなく「止める」</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.08)}><Title size={64} color={C.gold}>「支払いました」は だれでも 書ける</Title></Pop>
      <Pop d={at(0.48)}><Title size={60} color={GREEN}>署名と 金額を 確かめてから 発送</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-345', '届いたものが 本物か 確かめが足りない'],
        ['ASVS V4.1.5', '大事な知らせは 1 通ごとに 署名'],
        ['ASVS V2.3.1', '決めた順番を 飛ばせない ようにする'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  const w = { width: 600, height: 150, boxSizing: 'border-box' as const, textAlign: 'center' as const, padding: '18px 40px' };
  return (
    <Center gap={26}>
      <Sticker size={40}>QUIZ</Sticker>
      <Row gap={36}>
        <Pop d={at(0.18)}><Notice v={SO.normal} from="花子さんの 本物の 知らせ" color={GREEN} /></Pop>
        <Arrow d={at(0.32)} />
        <Pop d={at(0.36)}><Notice v={SO.changed} from="order だけ 書き換え" color={C.red} mark="order" /></Pop>
      </Row>
      <Pop d={at(0.6)}><Title size={44}>直した後の お店に 送ると？</Title></Pop>
      <Row gap={40}>
        <Pop d={at(0.76)}><Card style={w}><Label>A</Label><Title size={46}>発送される</Title></Card></Pop>
        <Pop d={at(0.86)}><Card style={w}><Label>B</Label><Title size={46}>断られる</Title></Card></Pop>
      </Row>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={64} color={GREEN}>B　断られる</Title>
      <Row gap={50}>
        <Pop d={at(0.08)}><Notice v={SO.changed} from="書き換えた 知らせ" color={C.red} mark="order" /></Pop>
        <Arrow d={at(0.1)} />
        <Pop d={at(0.12)}><Reply v={SO.changed} color={GREEN} label="直した後（記録）" /></Pop>
      </Row>
      <Pop d={at(0.5)}><Title size={48}>中身を 1 文字でも 変えると <span style={{ color: C.gold }}>署名が 合わない</span></Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="銀行からの 入金のお知らせ" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab83_fake_payment_notice" />,
  code: Code,
  normal: Normal,
  attack: Attack,
  sign: Sign,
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
  outro: () => <OutroCard lab="lab83_fake_payment_notice" at={useAt()} />,
};
