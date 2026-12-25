import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab68.json';

const EX = REC.exercise;
const SO = REC.solution;
type Rec = { code: number; body: string; balance: number };
const yen = (n: number) => `${n.toLocaleString('ja-JP')} 円`;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;

/** 戻りの URL（署名は長いので、頭の 8 文字だけ見せる） */
const SIG = REC.url.split('sig=')[1].slice(0, 8);
const Url: React.FC<{ size?: number; amount?: string; amountColor?: string }> = ({ size = 38, amount = '1000', amountColor = C.gold }) => (
  <div style={{ display: 'inline-block', background: '#0a0a0e', border: `3px solid ${C.line}`, borderRadius: 16, padding: '16px 30px' }}>
    <Mono size={size} color={C.dim}>/charged?pay=</Mono><Mono size={size} color={C.fn}>P-7001</Mono>
    <Mono size={size} color={C.dim}>&user=</Mono><Mono size={size}>hanako</Mono>
    <Mono size={size} color={C.dim}>&yen=</Mono><Mono size={size} color={amountColor}>{amount}</Mono>
    <Mono size={size} color={C.dim}>&sig=</Mono><Mono size={size} color={GREEN}>{SIG}…</Mono>
  </div>
);

/** 残高の棒。1,000 円で 1 目盛り */
const Bar: React.FC<{ n: string; r: Rec; d: number; color: string }> = ({ n, r, d, color }) => (
  <Pop d={d}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 28, width: 1640 }}>
      <div style={{ width: 170, fontFamily: sans, fontWeight: 900, fontSize: 42, color: C.text, textAlign: 'right', whiteSpace: 'nowrap' }}>{n}</div>
      <Mono size={48} color={color}>{r.code}</Mono>
      <div style={{ flex: 1, height: 60, background: '#1c1c28', borderRadius: 10, overflow: 'hidden' }}><div style={{ width: `${r.balance / 50}%`, height: '100%', background: color, borderRadius: 10 }} /></div>
      <div style={{ width: 270, fontFamily: sans, fontWeight: 900, fontSize: 50, color, textAlign: 'right', whiteSpace: 'nowrap' }}>{yen(r.balance)}</div>
    </div>
  </Pop>
);

/** 1 件の記録：何をしたか → 番号と残高 */
const Line1: React.FC<{ what: React.ReactNode; r: Rec; d: number; color: string }> = ({ what, r, d, color }) => (
  <Pop d={d}>
    <Card color={color} style={{ width: 1700, boxSizing: 'border-box', padding: '18px 36px', display: 'flex', alignItems: 'center', gap: 28 }}>
      <div style={{ width: 640, flexShrink: 0 }}><Title size={40}>{what}</Title></div>
      <Mono size={54} color={color}>{r.code}</Mono>
      <div style={{ flex: 1 }}><Title size={36} color={color}>{r.body}</Title><Title size={32} color={C.dim}>残高 {yen(r.balance)}</Title></div>
    </Card>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const starts = [0.02, 0.1, 0.18, 0.26, 0.34].map(at);
  const n = Math.max(1, starts.filter((s) => f >= s).length);
  return (
    <Center gap={44}>
      <Pop><Title size={50}>🔄 同じ URL を 開き直す（記録）</Title></Pop>
      <Pop><Url size={36} /></Pop>
      <Row gap={90}>
        <Pop><Card style={{ width: 460, textAlign: 'center' }}><Label>開いた回数</Label><Title size={100}>{n} 回</Title></Card></Pop>
        <Pop><Card color={n > 1 ? C.red : GREEN} style={{ width: 640, textAlign: 'center' }}><Label>チャージの残高</Label><Title size={100} color={n > 1 ? C.red : GREEN}>{yen(EX.opens[n - 1].balance)}</Title></Card></Pop>
      </Row>
      <Pop d={at(0.42)}><Title size={54}>払ったのは {yen(EX.opens[0].balance)}</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={80}>本物を もう一度 送る</Title>
      <Row gap={36}>
        <Pop d={at(0.3)}><Card color={GREEN} style={{ width: 520, textAlign: 'center' }}><Label>1 回目</Label><Title size={50} color={GREEN}>✉️ 本物の知らせ</Title></Card></Pop>
        <Arrow d={at(0.46)} />
        <Pop d={at(0.5)}><Card color={C.red} style={{ width: 620, textAlign: 'center' }}><Label>2 回目</Label><Title size={50} color={C.red}>✉️ 同じ 本物の知らせ</Title></Card></Pop>
      </Row>
      <Pop d={at(0.68)}><Title size={56}>リプレイ攻撃</Title></Pop>
      <Pop d={at(0.78)}><Sticker>CWE-294</Sticker></Pop>
    </Center>
  );
};

/** 店長のメモ。はんこは朱色の丸 */
const Memo: React.FC<{ bags?: string; fixed?: boolean; no?: string; stampAt?: number }> = ({ bags = '1', fixed, no, stampAt = 0 }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [stampAt, stampAt + 6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'relative', width: 420, height: 270, background: '#fdf6e3', borderRadius: 10, boxShadow: '0 18px 40px #0009', boxSizing: 'border-box', padding: '26px 30px', fontFamily: sans, fontWeight: 900, color: '#292524' }}>
      <div style={{ fontSize: 30, color: '#1d4ed8', height: 42 }}>{no ?? ''}</div>
      <div style={{ fontSize: 46, lineHeight: 1.4 }}>お米を<br />{fixed ? <span style={{ color: '#dc2626' }}><s style={{ color: '#78716c' }}>1</s> {bags}</span> : bags} 袋 わたす</div>
      <div style={{ position: 'absolute', right: 22, bottom: 20, width: 96, height: 96, borderRadius: 48, border: '6px solid #dc2626', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, transform: `rotate(-10deg) scale(${1.6 - s * 0.6})`, opacity: s }}>店長</div>
    </div>
  );
};

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={60}>
        <Actor icon="👩‍💼" name="店長" d={0} />
        <Pop d={at(0.08)}><Memo stampAt={at(0.36)} /></Pop>
        <Arrow d={at(0.5)} />
        <Actor icon="👷" name="倉庫の係" d={at(0.5)} />
        <Arrow d={at(0.78)} />
        <Actor icon="🌾" name="お米 1 袋" d={at(0.8)} />
      </Row>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={80}>
        <Pop d={at(0.04)}><Memo bags="9" fixed /></Pop>
        <Arrow d={at(0.3)} />
        <Actor icon="👷" name="倉庫の係" d={at(0.3)} />
        <Pop d={at(0.38)}><Card color={GREEN}><Title size={56} color={GREEN}>「これは だめ」</Title></Card></Pop>
      </Row>
      <Pop d={at(0.56)}><Title size={48}>書き直した跡で ばれる</Title></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={70}>
        <Pop d={at(0.04)}><Memo /></Pop>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
          <Pop d={at(0.08)}><Card color={GREEN} style={{ width: 920, padding: '20px 36px' }}><Title size={46}>1 日目　👷 → 🌾　メモは返す</Title></Card></Pop>
          <Pop d={at(0.44)}><Card color={C.red} style={{ width: 920, padding: '20px 36px' }}><Title size={46} color={C.red}>2 日目　👷 → 🌾　メモは返す</Title></Card></Pop>
        </div>
      </Row>
      <Pop d={at(0.68)}><Title size={54} color={C.red}>はんこは 本物なので 通る</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['📝 メモ', '決済の会社から 戻る URL', '支払いのあとに 開くページ'],
    ['🔴 はんこ', '署名', '決済の会社だけが 作れる文字'],
    ['🌾 お米', 'チャージの残高', '1 回わたすごとに 増える'],
  ];
  return (
    <Center gap={26}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.44, 0.68][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1500 }}>
            <Card style={{ width: 480, padding: '28px' }}><Title size={46}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '14px 28px', textAlign: 'center' }}>
              <Title size={46}>{b}</Title>
              <Title size={32} color={C.gold}>{c}</Title>
            </Card>
          </div>
        </Pop>
      ))}
    </Center>
  );
};

const UrlScene = () => {
  const at = useAt();
  const parts: [string, string, string, number][] = [
    ['pay', '支払いの番号', C.fn, 0.32],
    ['user', '名前', C.text, 0.46],
    ['yen', '金額', C.gold, 0.54],
    ['sig', '決済の会社の 署名', GREEN, 0.66],
  ];
  return (
    <Center gap={60}>
      <Pop><Title size={50}>支払いのあとに お店へ戻る URL</Title></Pop>
      <Pop d={at(0.04)}><Url size={42} /></Pop>
      <Row gap={30}>
        {parts.map(([k, v, color, d]) => (
          <Pop key={k} d={at(d)}><Card color={color} style={{ width: 400, boxSizing: 'border-box', padding: '24px 10px', textAlign: 'center' }}><Mono size={52} color={color}>{k}</Mono><Title size={38}>{v}</Title></Card></Pop>
        ))}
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
const Code = code(K.CODE, 38, [[11, 12], 0.22], [[14, 15], 0.46], [[13], 0.74]);
const Fix = code(K.FIX, 33, [[16], 0.12], [[18, 19], 0.66]);

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50}>直す前（記録）</Title></Pop>
      <Line1 what={<>金額を <span style={{ color: C.red }}>9000</span> に 書き換え</>} r={EX.tampered} d={at(0.16)} color={GREEN} />
      <Line1 what="本物の URL（1 回目）" r={EX.opens[0]} d={at(0.6)} color={GREEN} />
      <Pop d={at(0.84)}><Title size={48} color={GREEN}>ここまでは 正しい</Title></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={22}>
      <Pop><Title size={50} color={C.red}>直す前 × 同じ URL を 5 回（記録）</Title></Pop>
      {EX.opens.map((r, i) => <Bar key={i} n={`${i + 1} 回目`} r={r} d={at([0, 0.24, 0.38, 0.54, 0.62][i])} color={i === 0 ? GREEN : C.red} />)}
      <Pop d={at(0.78)}><Title size={50} color={C.red}>署名は 5 回とも 本物</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={38}>
      <Pop><Mono size={64} color={C.gold}>CVE-2022-27254</Mono></Pop>
      <Pop d={at(0.26)}><Row gap={50}><Title size={130}>🔑</Title><Title size={70} color={C.fire}>→</Title><Title size={130}>🚗</Title></Row></Pop>
      <Pop d={at(0.3)}><Title size={60}>車の リモコンキー</Title></Pop>
      <Pop d={at(0.64)}><Title size={46} color={C.fn}>ホンダ シビック（2018 年式）</Title></Pop>
    </Center>
  );
};

/** 電波の形（どの回も同じ） */
const Wave: React.FC<{ color: string }> = ({ color }) => (
  <svg width="620" height="90" viewBox="0 0 620 90"><path d="M0 70 H40 V20 H80 V70 H100 V20 H180 V70 H240 V20 H270 V70 H290 V20 H320 V70 H400 V20 H480 V70 H500 V20 H530 V70 H580 V20 H600 V70 H620" fill="none" stroke={color} strokeWidth="7" /></svg>
);

const Cve2 = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ['🔑 きのう', '開く', GREEN, 0.02],
    ['🔑 きょう', '開く', GREEN, 0.14],
    ['📻 録って 流し直す', '区別が つかない', C.red, 0.46],
  ];
  return (
    <Center gap={28}>
      {rows.map(([a, b, color, d]) => (
        <Pop key={a} d={at(d)}>
          <Card color={color} style={{ width: 1700, boxSizing: 'border-box', padding: '20px 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ width: 460 }}><Title size={46}>{a}</Title></div>
            <Wave color={color} />
            <div style={{ width: 420 }}><Title size={46} color={color}>{b}</Title></div>
          </Card>
        </Pop>
      ))}
      <Pop d={at(0.22)}><Title size={50}>いつも 同じ電波</Title></Pop>
      <Pop d={at(0.24)}><Title size={34} color={C.dim}>NVD の説明より。波の形は 説明のための絵</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard source="CVSS 3.1（NVD）" score="5.3" sev="Medium" at={at} chips={[['AV:A', '電波の届く 近さ'], ['AC:H', '成功の条件が 難しい'], ['対策', '毎回変わる 番号']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={80}>
        <Pop d={at(0.02)}><Memo no="番号 7001" /></Pop>
        <Actor icon="👷" name="倉庫の係" d={at(0.18)} />
        <Pop d={at(0.24)}><Card color={GREEN} style={{ width: 560, textAlign: 'center' }}><Label>📒 わたした番号の ノート</Label><Mono size={60} color={GREEN}>7000{'\n'}7001 ✓</Mono></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={54} color={GREEN}>もう 7001 がある → わたさない</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={22}>
      <Pop><Title size={50} color={GREEN}>直した後 × 同じ URL を 5 回（記録）</Title></Pop>
      {SO.opens.map((r, i) => <Bar key={i} n={`${i + 1} 回目`} r={r} d={at(0.04 + i * 0.08)} color={i === 0 ? GREEN : C.dim} />)}
      <Pop d={at(0.6)}><Row gap={20}><Title size={44} color={GREEN}>別の支払い（P-7002） →</Title><Mono size={48} color={GREEN}>{SO.other.code}</Mono><Title size={44} color={GREEN}>残高 {yen(SO.other.balance)}</Title></Row></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🏦 会社から サーバーへ 直接届く知らせで 増やす', '画面の URL は 「戻ってきた」の案内だけに使う', 0.05],
    ['🔁 その知らせも 2 回届くことがある', '支払いの番号を 必ず確かめる', 0.56],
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
      <Pop d={at(0.08)}><Title size={62} color={C.red}>署名で分かるのは 本物かどうかだけ</Title></Pop>
      <Pop d={at(0.5)}><Title size={62} color={GREEN}>初めてかどうかは 番号を記録して確かめる</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-294', '録って流し直すと 認証を通れる'],
        ['OWASP A07:2025', '認証の失敗'],
        ['ASVS V2.3.2', '「1 回だけ」などの上限を 実装する'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.08)}><Card style={{ textAlign: 'center' }}><Label>直す前のコードに 足した決まり</Label><Title size={50}>作ってから 5 分を過ぎた URL は 断る</Title></Card></Pop>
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
  const T = REC.time_only;
  const rows: [string, Rec, number, string][] = [
    [`${T[0].sec} 秒後`, T[0], 0.16, GREEN],
    [`${T[2].sec} 秒後`, T[2], 0.26, C.red],
    [`${T[4].sec} 秒後`, T[4], 0.42, C.red],
    [`${T[5].sec} 秒後`, T[5], 0.62, C.dim],
  ];
  return (
    <Center gap={24}>
      <Title size={72} color={GREEN}>B　防げない</Title>
      <Pop d={at(0.12)}><Title size={40}>期限だけを足して 10 秒ごとに開く（記録）</Title></Pop>
      {rows.map(([n, r, d, color]) => <Bar key={n} n={n} r={r} d={at(d)} color={color} />)}
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="はんこ付きの引換メモ" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab68_replay" />,
  url: UrlScene,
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
  outro: () => <OutroCard lab="lab68_replay" at={useAt()} />,
};
