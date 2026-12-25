import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab82.json';

type Draw = { member: string; cookies: { drawn?: string }; status: number; result: string };
const EX = REC.exercise;
const SO = REC.solution;
const NAME: Record<string, string> = { taro: '太郎さん', hanako: '花子さん' };
const cookieOf = (v: Draw) => (v.cookies.drawn ? `drawn=${v.cookies.drawn}` : 'なし');
/** くじの等（1等・2等・参加賞） */
const rankOf = (prize: string) => prize.split(' ')[0];
const WON = Object.entries(EX.attack.won);

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;

const RANK: Record<string, { bg: string; fg: string; icon: string }> = {
  '1等': { bg: C.gold, fg: '#111', icon: '1等' },
  '2等': { bg: C.fire, fg: '#111', icon: '2等' },
  参加賞: { bg: '#2b3a2b', fg: C.text, icon: '🍊' },
};

/** 100 本のくじ。order は引いた順の記録。from〜to のあいだに、1 本ずつめくられる。引かれていない分は灰色 */
const Tickets: React.FC<{ order: string[]; from: number; to: number; size?: number; cols?: number }> = ({ order, from, to, size = 62, cols = 20 }) => {
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [from, to], [0, order.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap: 8 }}>
      {Array.from({ length: 100 }, (_, i) => {
        const r = i < n ? RANK[rankOf(order[i])] : null;
        return (
          <div key={i} style={{ width: size, height: size, borderRadius: 10, boxSizing: 'border-box', background: r ? r.bg : C.panel, border: `2px solid ${r ? r.bg : '#44445a'}`, color: r ? r.fg : '#55556e', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 900, fontSize: size * 0.4 }}>
            {r ? r.icon : '？'}
          </div>
        );
      })}
    </div>
  );
};

const Won: React.FC<{ d: (i: number) => number; size?: number }> = ({ d, size = 42 }) => (
  <Row gap={30}>
    {WON.map(([p, n], i) => (
      <Pop key={p} d={d(i)}><Card color={RANK[rankOf(p)].bg === '#2b3a2b' ? C.line : RANK[rankOf(p)].bg} style={{ padding: '18px 34px' }}><Title size={size}>{p}　<span style={{ color: C.gold }}>×{n}</span></Title></Card></Pop>
    ))}
  </Row>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Row gap={40}>
        <Title size={58}>1 人 1 回の 福引を</Title>
        <Pop d={at(0.36)}><Sticker size={54}>1 人で {EX.attack.ok} 回</Sticker></Pop>
      </Row>
      <Title size={30} color={C.dim}>手元のテスト用アプリの記録（お店も会員も架空）</Title>
      <Tickets order={EX.attack.order} from={at(0.06)} to={at(0.5)} />
      <Won d={(i) => at(0.56 + i * 0.12)} />
    </Center>
  );
};

const What = () => {
  const at = useAt();
  const card = { width: 1300, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={44}>
      <Pop d={at(0.1)}><Card style={card}><Title size={54}>🍪 引くたびに Cookie を 消しただけ</Title></Card></Pop>
      <Pop d={at(0.45)}><Card color={C.red} style={card}><Title size={54} color={C.red}>「引いた印」は お客さんの ブラウザの中</Title></Card></Pop>
      <Pop d={at(0.75)}><Sticker>CWE-837</Sticker></Pop>
    </Center>
  );
};

/** 手首の紙の輪 */
const Wrist: React.FC<{ band: boolean; note: string; color: string }> = ({ band, note, color }) => (
  <Card color={color} style={{ width: 430, height: 400, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26 }}>
    <div style={{ position: 'relative', fontSize: 180, lineHeight: 1.1 }}>
      ✋
      {band ? <div style={{ position: 'absolute', left: '50%', bottom: -14, transform: 'translateX(-50%)', width: 150, height: 40, borderRadius: 20, background: C.gold, border: '4px solid #b58900', boxSizing: 'border-box' }} /> : null}
    </div>
    <div style={{ height: 6 }} />
    <Title size={42} color={color}>{note}</Title>
  </Card>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={60}>
        <Actor icon="🧑‍💼" name="係の人" d={at(0.02)} />
        <Pop d={at(0.02)}><Card color={C.fire} style={{ textAlign: 'center' }}><Label>商店街の福引</Label><div style={{ fontSize: 120, lineHeight: 1.2 }}>🎁</div><Title size={52}>1 人 1 回</Title></Card></Pop>
        <Pop d={at(0.36)}><Wrist band color={C.gold} note="引いた印" /></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={54} color={GREEN}>輪が ある人は もう 引けない</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Wrist band color={C.gold} note="輪が ある" />
        <Arrow d={at(0.24)} />
        <Pop d={at(0.26)}><Wrist band={false} color={C.red} note="自分で 外した" /></Pop>
        <Arrow d={at(0.78)} />
        <Pop d={at(0.82)}><Title size={60} color={C.red}>🎁 また引ける</Title></Pop>
      </Row>
      <Pop d={at(0.6)}><Title size={54}>係の人が 見るのは <span style={{ color: C.gold }}>手首だけ</span></Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['⭕ 紙の輪', 'Cookie（drawn=yes）', 0.02],
    ['✋ 手首', 'お客さんの ブラウザ', 0.22],
    ['🧑‍💼 係の人', 'お店の サーバー', 0.42],
  ];
  return (
    <Center gap={28}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1500 }}>
            <Card style={{ width: 600, boxSizing: 'border-box' }}><Title size={50}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1 }}><Title size={50}>{b}</Title></Card>
          </div>
        </Pop>
      ))}
      <Pop d={at(0.7)}><Title size={50} color={C.red}>輪は お客さんが 自分で 外せる</Title></Pop>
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
const Code = code(K.CODE, 38, [[10, 11], 0.18], [[12], 0.56]);
const Fix = code(K.FIX, 38, [[11], 0.14], [[12, 13], 0.62]);

/** 記録 1 行：だれが・送った Cookie・返事 */
const Rec: React.FC<{ v: Draw; label: string; color: string; d?: number }> = ({ v, label, color, d = 0 }) => (
  <Pop d={d}>
    <Card color={color} style={{ width: 1720, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 30, padding: '24px 40px' }}>
      <div style={{ width: 420, flexShrink: 0 }}><Title size={42}>{label}</Title></div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'baseline', gap: 20 }}><Title size={32} color={C.dim}>Cookie</Title><Mono size={42} color={v.cookies.drawn ? C.gold : C.dim}>{cookieOf(v)}</Mono></div>
      <Mono size={50} color={color}>{v.status}</Mono>
      <div style={{ width: 480, flexShrink: 0 }}><Title size={42} color={color}>{v.result}</Title></div>
    </Card>
  </Pop>
);

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={44} color={C.dim}>{NAME[EX.normal.first.member]}が ふつうに引く　直す前（記録）</Title>
      <Rec v={EX.normal.first} label="1 回目" color={C.fn} d={at(0.1)} />
      <Rec v={EX.normal.second} label="2 回目" color={GREEN} d={at(0.46)} />
      <Pop d={at(0.8)}><Title size={50} color={GREEN}>ここまでは ねらいどおり</Title></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Row gap={40}>
        <Title size={46} color={C.dim}>直す前（記録）</Title>
        <Title size={50}>Cookie を消して 引く <span style={{ color: C.gold }}>×{EX.attack.tries}</span></Title>
      </Row>
      <Tickets order={EX.attack.order} from={at(0.26)} to={at(0.62)} />
      <Pop d={at(0.5)}><Title size={46}>引けた <span style={{ color: C.red }}>{EX.attack.ok}</span> 回　／　断られた <span style={{ color: C.red }}>{EX.attack.refused}</span> 回　／　残り <span style={{ color: C.red }}>{EX.attack.left}</span> 本</Title></Pop>
      <Won d={() => at(0.7)} size={38} />
    </Center>
  );
};

const Hanako = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={70}>
        <Actor icon="👩" name="花子さん" size={170} />
        <Pop d={at(0.04)}><Card style={{ textAlign: 'center' }}><Label>これまでに引いた回数</Label><Title size={76}>0 回</Title></Card></Pop>
        <Arrow d={at(0.32)} />
        <Pop d={at(0.36)}><Card color={C.red} style={{ textAlign: 'center' }}><Label>初めて引いた 返事（記録）</Label><Title size={60} color={C.red}>{EX.attack.hanako.result}</Title></Card></Pop>
      </Row>
      <Pop d={at(0.66)}><Title size={52}>ほかの お客さんの 分まで なくなる</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Mono size={64} color={C.gold}>CVE-2026-105850</Mono></Pop>
      <Pop d={at(0.26)}><Title size={64}>Payload</Title></Pop>
      <Pop d={at(0.62)}><Card color={C.fire} style={{ textAlign: 'center' }}><Label>🛒 ネットショップ用の 部品</Label><Mono size={48}>@payloadcms/plugin-ecommerce</Mono></Card></Pop>
      <Pop d={at(0.7)}><Title size={36} color={C.dim}>3.90.0 より 前の版（Stripe の支払いを 使うとき）</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={40}>
        <Pop d={at(0.02)}><Card style={{ textAlign: 'center' }}><div style={{ fontSize: 100, lineHeight: 1.2 }}>🧾</div><Title size={46}>注文の確認 1 つ</Title></Card></Pop>
        <Arrow d={at(0.26)} />
        <Pop d={at(0.3)}><Card color={C.red} style={{ textAlign: 'center' }}><div style={{ fontSize: 100, lineHeight: 1.2 }}>⚙️⚙️</div><Title size={46} color={C.red}>2 回以上 処理される ことがある</Title></Card></Pop>
      </Row>
      <Pop d={at(0.64)}><Card color={GREEN} style={{ textAlign: 'center' }}><Label>開発元の対処</Label><Title size={50} color={GREEN}>3.90.0 以上に 更新</Title></Card></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="8.2" sev="High" source="CVSS 3.1（NVD の評価）" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', '事前の権限 不要'], ['CWE-837', '1 回だけを 守れない']]} />;
};

/** 係の人の名簿 */
const Book: React.FC<{ d: number }> = ({ d }) => (
  <div style={{ width: 520, height: 400, boxSizing: 'border-box', background: '#f6f1e3', borderRadius: 14, padding: '30px 44px', fontFamily: sans, fontWeight: 900, fontSize: 52, lineHeight: 1.7, color: '#222' }}>
    <div style={{ fontSize: 34, color: '#777' }}>📒 引いた人の 名簿</div>
    <Pop d={d} style={{ transformOrigin: 'left' }}><div>太郎</div></Pop>
  </div>
);

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={70}>
        <Actor icon="🧑‍💼" name="係の人" />
        <Book d={at(0.28)} />
        <Pop d={at(0.46)}><Wrist band={false} color={C.dim} note="輪を 外しても…" /></Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={56} color={GREEN}>名簿の名前は お客さんには 消せない</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const big = (label: string, n: number, unit: string, color: string) => (
    <Card color={color} style={{ width: 520, boxSizing: 'border-box', textAlign: 'center' }}><Label>{label}</Label><Title size={96} color={color}>{n}<span style={{ fontSize: 48 }}> {unit}</span></Title></Card>
  );
  return (
    <Center gap={36}>
      <Title size={46} color={GREEN}>直した後（記録）　Cookie を消して 引く ×{SO.attack.tries}</Title>
      <Row gap={36}>
        <Pop d={at(0.32)}>{big('引けた', SO.attack.ok, '回', C.gold)}</Pop>
        <Pop d={at(0.48)}>{big('403 で断られた', SO.attack.refused, '回', GREEN)}</Pop>
        <Pop d={at(0.56)}>{big('残りのくじ', SO.attack.left, '本', C.fn)}</Pop>
      </Row>
      <Rec v={SO.attack.hanako} label="そのあと 花子さん" color={GREEN} d={at(0.74)} />
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const step = (t: string, color: string) => <Card color={color} style={{ width: 420, boxSizing: 'border-box', textAlign: 'center' }}><Title size={44} color={color}>{t}</Title></Card>;
  const line = (label: string, steps: string[], end: string, color: string) => (
    <Card color={color} style={{ width: 1720, boxSizing: 'border-box' }}>
      <Label color={color}>{label}</Label>
      <Row gap={24}>
        {step(steps[0], C.text)}<div style={{ fontSize: 56, color: C.fire }}>→</div>{step(steps[1], C.text)}<div style={{ fontSize: 56, color: C.fire }}>→</div>
        <div style={{ width: 500 }}><Title size={42} color={color}>{end}</Title></div>
      </Row>
    </Card>
  );
  return (
    <Center gap={44}>
      <Pop d={at(0.02)}>{line('❌ 見てから 書く', ['名簿を見る', 'いなければ書く'], '同時に押すと 2 回', C.red)}</Pop>
      <Pop d={at(0.62)}>{line('✅ 先に 書く', ['名簿に書く', '書けた人に渡す'], '同じ名前は 2 行 書けない', GREEN)}</Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.08)}><Title size={64} color={C.gold}>1 人 1 回の印を お客さんに 預けない</Title></Pop>
      <Pop d={at(0.52)}><Title size={60} color={GREEN}>お店の名簿に くじを渡す前に 書く</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-837', '1 回だけの はずの 操作を 守れていない'],
        ['ASVS V2.3.2', '決めた 上限を サーバーで 守らせる'],
        ['ASVS V2.3.4', '数に限りが あるものを 二重に 取らせない'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  const w = { width: 600, height: 170, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={36}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.12)}>
        <Card color={C.gold} style={{ width: 1300, boxSizing: 'border-box', textAlign: 'center' }}>
          <Label>直した後のコードで、同じ太郎さんが</Label>
          <Title size={56}>📱 で引いたあと　💻 でも ログインして 引く</Title>
        </Card>
      </Pop>
      <Pop d={at(0.58)}><Title size={50}>どうなる？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.78)}><Card style={w}><Label>A</Label><Title size={50}>引ける</Title></Card></Pop>
        <Pop d={at(0.88)}><Card style={w}><Label>B</Label><Title size={50}>引けない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={64} color={GREEN}>B　引けない</Title>
      <Rec v={SO.twoDevices.pc} label="直した後 💻" color={GREEN} d={at(0.12)} />
      <Pop d={at(0.24)}><Title size={44} color={C.dim}>名簿は 会員の名前で 見る。機械を替えても 同じ人</Title></Pop>
      <Rec v={EX.twoDevices.pc} label="直す前 💻" color={C.red} d={at(0.56)} />
      <Pop d={at(0.72)}><Title size={44} color={C.red}>💻 には Cookie が 無いので 引けてしまう</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="福引の 手首の紙の輪" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab82_one_draw" />,
  code: Code,
  normal: Normal,
  attack: Attack,
  hanako: Hanako,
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
  outro: () => <OutroCard lab="lab82_one_draw" at={useAt()} />,
};
