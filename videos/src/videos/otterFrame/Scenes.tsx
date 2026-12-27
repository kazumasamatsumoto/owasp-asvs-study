import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab174.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const LINK = REC.halfLink;
const LAB = 'lab174_otter_frame';
const num = (n: number) => n.toLocaleString('en-US');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const Big: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 150 }) => <div style={{ fontSize: size, lineHeight: 1.1, textAlign: 'center', whiteSpace: 'nowrap' }}>{children}</div>;
/** from から to のフレームで a → b に変わる数 */
const useCount = (from: number, to: number, a: number, b: number) => Math.round(interpolate(useCurrentFrame(), [from, to], [a, b], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

/** 絵文字の下に名前 */
const Who: React.FC<{ icon: string; name: string; size?: number; w?: number; c?: string }> = ({ icon, name, size = 150, w = 260, c = C.text }) => (
  <div style={{ width: w, ...col, gap: 12 }}><Big size={size}>{icon}</Big><Title size={36} color={c}>{name}</Title></div>
);

const Bar: React.FC<{ c?: string; h?: number; w?: number; children: React.ReactNode }> = ({ c = C.line, h = 150, w = 1640, children }) => (
  <Card color={c} style={{ ...box(w, h), padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36 }}>{children}</Card>
);

const Say: React.FC<{ children: React.ReactNode; c?: string; w?: number; h?: number; size?: number }> = ({ children, c = C.line, w = 480, h = 110, size = 40 }) => (
  <Card color={c} style={{ ...box(w, h), padding: '6px 12px', ...col }}><Title size={size} color={c === C.line ? C.text : c}>{children}</Title></Card>
);

/** QR コードに見える飾り（読み取れる本物ではない） */
const Qr: React.FC<{ size?: number; c?: string }> = ({ size = 150, c = '#111' }) => {
  const N = 11;
  const eye = (x: number, y: number) => [[0, 0], [N - 4, 0], [0, N - 4]].some(([a, b]) => x >= a && x < a + 4 && y >= b && y < b + 4 && (x === a || x === a + 3 || y === b || y === b + 3));
  const inEye = (x: number, y: number) => (x < 4 && y < 4) || (x >= N - 4 && y < 4) || (x < 4 && y >= N - 4);
  return (
    <svg width={size} height={size} viewBox={`-1 -1 ${N + 2} ${N + 2}`} style={{ background: '#fff', borderRadius: 8, flexShrink: 0 }}>
      {Array.from({ length: N * N }, (_, i) => [i % N, Math.floor(i / N)]).filter(([x, y]) => eye(x, y) || (!inEye(x, y) && (x * 7 + y * 5 + x * y) % 3 === 0)).map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={c} />)}
    </svg>
  );
};

/** 駅前の大きな画面 */
const Screen: React.FC<{ fake?: boolean; trap?: boolean; off?: boolean; w?: number; h?: number }> = ({ fake, trap = fake, off, w = 860, h = 400 }) => (
  <div style={{ width: w, height: h, boxSizing: 'border-box', borderRadius: 18, border: `14px solid #3b3b4f`, background: off ? '#050508' : fake ? '#fef08a' : '#fce7f3', display: 'flex', alignItems: 'center', justifyContent: 'space-evenly', boxShadow: '0 24px 60px #000a' }}>
    {off ? <Title size={44} color={C.dim}>（出さない）</Title> : (
      <>
        <div style={{ ...col, gap: 12 }}>
          <Big size={h * 0.33}>{fake ? '💴' : '🐱☕'}</Big>
          <Title size={h * 0.13} color={fake ? '#b91c1c' : '#9d174d'}>{fake ? REC.fake : <>ねこカフェ<br />きょう開店</>}</Title>
        </div>
        <Qr size={h * 0.44} c={trap ? '#b91c1c' : '#111'} />
      </>
    )}
  </div>
);
const Seal: React.FC<{ size?: number }> = ({ size = 90 }) => <div style={{ fontSize: size, lineHeight: 1 }}>💮</div>;
/** 額ぶち。seal は、額ぶちの上の、はなまる */
const Frame: React.FC<{ pic: string; name: string; seal?: boolean; w?: number; c?: string; sealD?: number }> = ({ pic, name, seal, w = 440, c = '#b45309', sealD = 0 }) => (
  <div style={{ ...col, gap: 16, position: 'relative', width: w }}>
    <div style={{ width: w, height: w * 0.66, boxSizing: 'border-box', border: `24px solid ${c}`, borderRadius: 10, background: '#fdf6e3', ...col }}><Big size={w * 0.27}>{pic}</Big></div>
    {seal && <div style={{ position: 'absolute', right: -26, top: -34 }}><Pop d={sealD}><Seal size={100} /></Pop></div>}
    <Title size={36}>{name}</Title>
  </div>
);
/** a まで前の絵、その後は後ろの絵 */
const useAfter = (d: number) => useCurrentFrame() >= d;

const Hook = () => {
  const at = useAt();
  const n = useCount(at(0.5), at(0.68), 0, BAD.trapped);
  return (
    <Center gap={34}>
      <Row gap={50}>
        <Pop d={0}><Card color={C.gold} style={{ ...box(420, 400), ...col, gap: 20 }}><Big size={120}>🚉🌅</Big><Title size={76} color={C.gold}>朝 8 時</Title></Card></Pop>
        <Pop d={at(0.16)}><Screen fake w={1140} h={400} /></Pop>
      </Row>
      <Pop d={at(0.48)}><Card color={C.red} style={{ ...box(1610, 180), ...col }}><Title size={76}>📱 <span style={{ color: C.red }}>{num(n)} 人</span>が 読み取った{useAfter(at(0.8)) ? <span style={{ color: C.red }}>　にせ物！</span> : null}</Title></Card></Pop>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（会社も 人も 架空、QR は 飾り）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={50}>
        <Pop d={at(0.18)}><Who icon="🧑‍💼🔍" name="審査の 係" size={150} w={380} /></Pop>
        <Arrow d={at(0.3)} />
        <Pop d={at(0.68)}><Screen w={860} h={380} /></Pop>
      </Row>
      <Pop d={at(0.5)}><Bar c={GREEN} h={180}><Title size={52}>📋 審査の 記録</Title><Title size={84} color={GREEN}>⭕ {BAD.status}</Title></Bar></Pop>
    </Center>
  );
};
const S1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={70}>
        <Pop d={at(0.14)}><Who icon="🦦" name="カワウソ" size={170} w={300} /></Pop>
        <Pop d={at(0.22)}><Frame pic="🌊🐟" name="海の 絵" seal={useAfter(at(0.78))} sealD={at(0.78)} w={540} /></Pop>
        <Pop d={at(0.42)}><Who icon="🦉" name="フクロウ先生" size={170} w={340} /></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.54)}><Say w={480} h={130} size={48}>🦉「よろしい」</Say></Pop>
        <Pop d={at(0.76)}><Say c={C.gold} w={800} h={130} size={48}>💮 はなまるは、額ぶちに</Say></Pop>
      </Row>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={60}>
        <Pop d={at(0.02)}><Who icon="🌙🦦" name="その夜" size={130} w={360} /></Pop>
        <Pop d={at(0.1)}><Frame pic="🌊🐟" name="海の 絵" seal w={440} /></Pop>
        <Pop d={at(0.34)}><Title size={44} color={C.fire}>入れかえる<br />→</Title></Pop>
        <Pop d={at(0.6)}><Frame pic="🦉💤" name="フクロウ先生の ねぞう" seal w={440} c="#b91c1c" /></Pop>
      </Row>
      <Pop d={at(0.84)}><Bar c={C.red} h={140} w={1300}><Title size={52}>💮 はなまるは、<span style={{ color: C.red }}>ついたまま</span></Title></Bar></Pop>
    </Center>
  );
};
const Form = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={54} color={C.gold}>🚉 駅前の 画面の、広告の 受け付け</Title>
      <Row gap={34}>
        <div style={{ ...col, gap: 24 }}>
          <Pop d={at(0.26)}><Say w={600} h={150} size={42}>🖼️ 画像<br /><span style={{ fontSize: 34, color: C.gold }}>{REC.cat}</span></Say></Pop>
          <Pop d={at(0.34)}><Say w={600} h={150} size={42}>🔗 リンク先<br /><Mono size={32} color={C.gold}>https://neko.example/</Mono></Say></Pop>
        </div>
        <Arrow d={at(0.72)} />
        <Pop d={at(0.74)}><Card color={GREEN} style={{ ...box(250, 324), padding: 10, ...col, gap: 18 }}><Big size={100}>🧑‍💼</Big><Title size={40} color={GREEN}>⭕ 審査</Title></Card></Pop>
        <Arrow d={at(0.88)} />
        <Pop d={at(0.88)}><Screen w={620} h={324} /></Pop>
      </Row>
      <Pop d={at(0.48)}><Title size={42}>QR コードは、<span style={{ color: C.gold }}>リンク先から</span> 機械が 作る</Title></Pop>
    </Center>
  );
};
const CodeTags: React.FC<{ tags: [string, string, string][]; ds: number[]; w?: number }> = ({ tags, ds, w = 440 }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 34 }}>
    {tags.map(([k, s, c], i) => <Pop key={k} d={ds[i]}><Card color={c} style={{ ...box(w, 136), padding: 6, ...col, gap: 10 }}><Title size={28} color={C.dim}>{k}</Title><Title size={36} color={c}>{s}</Title></Card></Pop>)}
  </div>
);
const Code = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <CodePanel snippet={K.CODE} maxLines={13} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.08) }, { lines: [15, 16], at: at(0.36) }, { lines: [22], at: at(0.72) }]} fontSize={26} width={1220} />
      <CodeTags ds={[at(0.14), at(0.44), at(0.76)]} tags={[['7 行目', '番号に「合格」', C.red], ['15・16 行目', '後から 直せる', C.gold], ['22 行目', '文字しか 見ない', C.red]]} />
    </Center>
  );
};
const Guard = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Pop d={at(0.04)}><Screen fake w={620} h={300} /></Pop>
        <Arrow d={at(0.32)} />
        <Pop d={at(0.36)}><Say c={GREEN} w={820} h={200} size={48}>✔ 出ない<br />「{REC.guards.waiting}」</Say></Pop>
      </Row>
      <Row gap={50}>
        <Pop d={at(0.6)}><Say w={620} h={200} size={46}>👩 花子さんの 広告を<br />カゲロウさんが 直す</Say></Pop>
        <Arrow d={at(0.74)} />
        <Pop d={at(0.78)}><Say c={GREEN} w={820} h={200} size={48}>✔ 直せない<br />「{REC.guards.others}」</Say></Pop>
      </Row>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  const swapped = useAfter(at(0.52));
  const n = useCount(at(0.78), at(0.88), 1, BAD.shown);
  return (
    <Center gap={40}>
      <Row gap={50}>
        <div style={{ ...col, gap: 26 }}>
          <Pop d={at(0.06)}><Say w={620} h={120} size={44}>🥷 カゲロウさんの 広告</Say></Pop>
          <Pop d={at(0.24)}><Say c={GREEN} w={620} h={120} size={52}>⭕ {BAD.status}</Say></Pop>
          <Pop d={at(0.4)}><Say c={C.red} w={620} h={120} size={44}>🖼️🔗 差し替える</Say></Pop>
        </div>
        <Pop d={at(0.14)}><Screen fake={swapped} w={930} h={420} /></Pop>
      </Row>
      <Pop d={at(0.64)}><Bar c={C.red} h={160} w={1600}><Title size={58} color={C.gold}>🕗 朝 8 時、そのまま 出た</Title><Pop d={at(0.76)}><Title size={58} color={C.red}>6 分おきに {n} 回</Title></Pop></Bar></Pop>
    </Center>
  );
};
const Year = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.03)}><Bar c={GREEN}><Title size={48}>📋 広告の 一覧</Title><Title size={64} color={GREEN}>⭕ {BAD.status}のまま</Title></Bar></Pop>
      <Pop d={at(0.26)}><Bar c={GREEN}><Title size={46}>📅 ふつうの 1 年　{num(REC.year.ads)} 本</Title><Title size={50} color={GREEN}>✔ {num(REC.year.right)} 本とも 正しい</Title></Bar></Pop>
      <Pop d={at(0.58)}><Bar c={C.gold}><Title size={46}>🕙 開店の 時刻を、後から 直す</Title><Title size={50} color={C.gold}>いつもの こと</Title></Bar></Pop>
    </Center>
  );
};
const Case: React.FC<{ id: string; name: string; cells: [string, string, string][]; ds: number[]; note: string }> = ({ id, name, cells, ds, note }) => (
  <Center gap={36}>
    <Pop><Card color={C.fire} style={{ ...box(1660, 210), ...col, gap: 18 }}><Mono size={60} color={C.gold}>{id}</Mono><Title size={42}>{name}</Title></Card></Pop>
    <Row gap={26}>{cells.map(([icon, s, c], i) => <Row key={s} gap={26}>{i ? <Arrow d={ds[i]} /> : null}<Pop d={ds[i]}><Card color={c} style={{ ...box(480, 260), padding: '20px 10px', ...col, gap: 24 }}><Big size={90}>{icon}</Big><Title size={36} color={c === C.line ? C.text : c}>{s}</Title></Card></Pop></Row>)}</Row>
    <Note>{note}</Note>
  </Center>
);
const Cursor = () => {
  const at = useAt();
  return <Case id="CVE-2025-54136（Cursor）" name="AI で プログラムを 書く 道具" ds={[at(0.38), at(0.62), at(0.86)]} note="CVSS 3.1 は 8.8（NVD）。NVD の 分類は CWE-78。1.2.4 以前が 対象、1.3 で 対策" cells={[['🧑‍💻⭕', '見て、許可する', GREEN], ['⚙️🔁', '中身を 差し替え', C.gold], ['🔓', 'もう一度 聞かない', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={60}>
        <Pop d={at(0.02)}><Who icon="🦉" name="フクロウ先生" size={150} w={320} /></Pop>
        <Pop d={at(0.24)}><Frame pic="🌊🐟" name="写し" seal={useAfter(at(0.4))} sealD={at(0.4)} w={430} c="#15803d" /></Pop>
        <Pop d={at(0.7)}><Title size={100} color={C.red}>≠</Title></Pop>
        <Pop d={at(0.6)}><Frame pic="🦉💤" name="けさの 絵" w={430} c="#b91c1c" /></Pop>
      </Row>
      <Pop d={at(0.84)}><Bar c={GREEN} h={140} w={1300}><Title size={52} color={GREEN}>✔ ちがう 絵なら、幕を 開けない</Title></Bar></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <CodePanel snippet={K.FIX} maxLines={13} steps={[{ lines: [], at: 0 }, { lines: [10, 11], at: at(0.12) }, { lines: [16], at: at(0.44) }, { lines: [31], at: at(0.72) }]} fontSize={26} width={1220} />
      <CodeTags ds={[at(0.2), at(0.5), at(0.78)]} tags={[['10・11 行目', '全部を 指紋に', GREEN], ['16 行目', '見た 物の 指紋', GREEN], ['31 行目', '出す 直前に くらべる', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={50}>
        <Pop d={at(0.02)}><Screen off w={640} h={330} /></Pop>
        <div style={{ ...col, gap: 30 }}>
          <Pop d={at(0.12)}><Say c={GREEN} w={920} h={150} size={48}>「{GOOD.why}」</Say></Pop>
          <Pop d={at(0.36)}><Say c={GREEN} w={920} h={150} size={56}>✔ 出た 回数　{GOOD.shown} 回</Say></Pop>
        </div>
      </Row>
      <Pop d={at(0.5)}><Bar c={C.gold} h={170} w={1610}><Title size={46}>🕙 時刻を 1 文字 直しても、また 審査</Title><Pop d={at(0.84)}><Title size={56} color={C.gold}>1 年に {REC.yearGood.again} 本</Title></Pop></Bar></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '26px 10px' };
  return (
    <Center gap={50}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>指紋は 使わず、これだけ 足した。防げる？</Title></Row>
      <Row gap={40}>
        <Pop d={at(0.26)}><Say w={620} h={220} size={50}>🖼️ 画像を<br />差し替えたら</Say></Pop>
        <Arrow d={at(0.42)} />
        <Pop d={at(0.44)}><Say c={GREEN} w={620} h={220} size={50}>「審査待ち」に 戻す</Say></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.72)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　防げる</Title></Card></Pop>
        <Pop d={at(0.84)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　防げない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const n = useCount(at(0.8), at(0.89), 0, LINK.trapped);
  return (
    <Center gap={26}>
      <Title size={52} color={C.red}>B　防げない</Title>
      <Row gap={50}>
        <div style={{ ...col, gap: 30 }}>
          <Pop d={at(0.16)}><Say c={GREEN} w={680} h={150} size={46}>🖼️ 画像　さわらない → ⭕</Say></Pop>
          <Pop d={at(0.32)}><Say c={C.red} w={680} h={150} size={46}>🔗 リンク先だけ 変える</Say></Pop>
        </div>
        <Pop d={at(0.46)}><Screen trap={useAfter(at(0.62))} w={860} h={340} /></Pop>
      </Row>
      <Pop d={at(0.64)}><Bar c={C.red} h={140} w={1590}><Title size={52}>📱 QR の 行き先は、にせの ページ</Title><Pop d={at(0.8)}><Title size={60} color={C.red}>また {num(n)} 人</Title></Pop></Bar></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.04)}><Bar c={GREEN} h={170}><Title size={50}>🖼️ 画像 ＋ 🔗 リンク先</Title><Title size={56} color={C.fire}>→</Title><Title size={50} color={GREEN}>まとめて 1 つの 指紋</Title></Bar></Pop>
      <Row gap={30}>
        <Pop d={at(0.36)}><Say w={480} h={260} size={44}>🔗 リンク先<br /><span style={{ color: GREEN }}>指紋は 同じ</span></Say></Pop>
        <Arrow d={at(0.42)} />
        <Pop d={at(0.44)}><Say c={C.gold} w={1030} h={260} size={48}>🌐 リンクの 先の ページ<br />会社の 外（中身は 変えられる）</Say></Pop>
      </Row>
      <Pop d={at(0.84)}><Title size={56} color={C.gold}>👀 ときどき、見に 行く</Title></Pop>
    </Center>
  );
};
const Places = () => {
  const at = useAt();
  const cells: [string, string, number][] = [['🧾💴', '認めた 後の、金額', 0.24], ['📄🖊️', '確認した 後の、契約書', 0.44], ['🧑‍💻➕', 'レビューの 後の、コード', 0.6]];
  return (
    <Center gap={56}>
      <Title size={60} color={C.gold}>同じことが 起きる 所</Title>
      <Row gap={36}>{cells.map(([i, n, d]) => <Pop key={n} d={at(d)}><Card color={C.fire} style={{ ...box(530, 300), padding: '14px 10px', ...col, gap: 26 }}><Big size={110}>{i}</Big><Title size={40}>{n}</Title></Card></Pop>)}</Row>
      <Pop d={at(0.82)}><Title size={60}>「<span style={{ color: GREEN }}>何を</span> 認めたか」を 残す</Title></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.08)}><Card color={C.gold} style={{ ...box(1660), padding: '40px 20px' }}><Title size={64}>💮 はなまるは、<span style={{ color: C.red }}>額ぶち</span>ではなく <span style={{ color: GREEN }}>絵に</span> 付ける</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.5)}><Card color={GREEN} style={{ ...box(810), padding: '44px 10px' }}><Title size={48}>合格した 中身の <span style={{ color: GREEN }}>指紋</span></Title></Card></Pop>
        <Pop d={at(0.76)}><Card color={GREEN} style={{ ...box(810), padding: '44px 10px' }}><Title size={48}><span style={{ color: GREEN }}>使う 直前</span>に くらべる</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-471', '変わらないはずの 物が、変えられてしまう'], ['ASVS V2.3.1', '決まった 順番の 手順を、飛ばさせない']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="カワウソの、額ぶち" />,
  s1: S1,
  s2: S2,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub={`labs/${LAB}`} />,
  form: Form,
  code: Code,
  guard: Guard,
  run: Run,
  year: Year,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  cursor: Cursor,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  s4: S4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  places: Places,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab={LAB} at={useAt()} />,
};
