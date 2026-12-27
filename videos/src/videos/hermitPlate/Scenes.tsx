import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab177.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const NEXT = REC.half;
const LAB = 'lab177_hermit_plate';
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

const YEN = REC.guests * REC.deposit;
const man = (n: number) => `${num(n / 10000)} 万円`;

/** 予約した人の並び。hit の数だけ、赤くなる */
const People: React.FC<{ hit: number; w?: number; cols?: number }> = ({ hit, w = 860, cols = 31 }) => {
  const s = w / cols;
  return (
    <div style={{ width: w, display: 'flex', flexWrap: 'wrap', flexShrink: 0 }}>
      {Array.from({ length: REC.guests }, (_, i) => <div key={i} style={{ width: s - 6, height: s - 6, margin: 3, borderRadius: '50%', background: i < hit ? C.red : '#3a3a52' }} />)}
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  const n = useCount(at(0.02), at(0.2), 0, REC.guests);
  return (
    <Center gap={34}>
      <Row gap={50}>
        <Pop d={0}><Card color={C.gold} style={{ ...box(560, 400), ...col, gap: 30 }}><Big size={140}>🍱🏮</Big><Title size={52} color={C.gold}>うなぎ屋さん</Title><Title size={38}>土用の 丑の日</Title></Card></Pop>
        <Pop d={at(0.03)}><Card style={{ ...box(1040, 400), ...col, gap: 26 }}><People hit={n} w={930} /><Title size={56} color={C.red}>予約した {n} 人が 来た</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Card color={C.red} style={{ ...box(1650, 170), ...col }}><Title size={60}>👩‍🍳「予約は、<span style={{ color: C.red }}>{REC.exercise.bookCalls['花子']} 件</span>です」</Title></Card></Pop>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（店も 人も 架空）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.03)}><Bar c={C.red} h={190} w={1560}><Title size={60}>💴 前金 {man(YEN)}</Title><Title size={60} color={C.red}>→ 知らない 人の 口座</Title></Bar></Pop>
      <Row gap={36}>
        <Pop d={at(0.44)}><Who icon="🥷" name="カゲロウさん" size={130} w={300} /></Pop>
        <Pop d={at(0.54)}><Say c={C.gold} w={760} h={170} size={48}>👆「この店の、オーナーです」</Say></Pop>
        <Arrow d={at(0.78)} />
        <Pop d={at(0.8)}><Say c={C.red} w={360} h={170} size={48}>👑 オーナー</Say></Pop>
      </Row>
    </Center>
  );
};
const S1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={70}>
        <Pop d={at(0.02)}><Who icon="🐚🐚🐚" name="貝の 家" size={130} w={520} /></Pop>
        <Pop d={at(0.2)}><Who icon="🦀" name="名札の 係の カニ" size={180} w={460} /></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.38)}><Say c={C.gold} w={780} h={170} size={46}>「わたしの 家です」<br />→ 🏷️ 名札を 書く</Say></Pop>
        <Pop d={at(0.7)}><Say c={GREEN} w={780} h={170} size={46}>🏷️ 名札の ある 家は<br />もう だれにも 渡さない</Say></Pop>
      </Row>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={60}>
        <Pop d={at(0.01)}><Who icon="🐚👵" name="ヤドカリの おばあさん" size={130} w={480} /></Pop>
        <Pop d={at(0.22)}><Who icon="🐍" name="ウツボ" size={140} w={300} c={C.red} /></Pop>
        <Pop d={at(0.42)}><Who icon="🦀" name="カニ" size={140} w={300} /></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.3)}><Say c={C.red} w={760} h={150} size={44}>「この 家は、わたしのです」</Say></Pop>
        <Pop d={at(0.46)}><Say w={860} h={150} size={44}>「名札は、まだ ないですね。どうぞ」</Say></Pop>
      </Row>
      <Pop d={at(0.74)}><Bar c={C.red} h={130}><Title size={50} color={C.red}>✉️ おばあさんへの 手紙が、全部 ウツボに</Title></Bar></Pop>
    </Center>
  );
};
const Form = () => {
  const at = useAt();
  const cells: [string, React.ReactNode, number, string][] = [['📒➡️🗺️', <>ページは<br />電話帳から 作った</>, 0.12, C.line], ['👩‍🍳❓', <>花子さんは<br />ページを 知らない</>, 0.38, C.gold], ['👑✏️', <>オーナーは<br />電話と 振込先を 変える</>, 0.62, GREEN]];
  return (
    <Center gap={54}>
      <Title size={58} color={C.gold}>🗺️ お店の 地図の サイト</Title>
      <Row gap={36}>{cells.map(([i, k, d, c]) => <Pop key={i} d={at(d)}><Card color={c} style={{ ...box(530, 380), padding: '14px 10px', ...col, gap: 34 }}><Big size={100}>{i}</Big><Title size={42} color={c === C.line ? C.text : c}>{k}</Title></Card></Pop>)}</Row>
    </Center>
  );
};
const Guard = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.03)}><Bar c={GREEN} h={180}><Title size={46}>✏️ ボタンを 押さずに 書きかえ</Title><Pop d={at(0.24)}><Title size={46} color={GREEN}>「{REC.exercise.before}」</Title></Pop></Bar></Pop>
      <Pop d={at(0.42)}><Bar c={GREEN} h={180}><Title size={46}>👑 もう オーナーが いる 店で 押す</Title><Pop d={at(0.68)}><Title size={46} color={GREEN}>「{REC.year.fakeWhy}」</Title></Pop></Bar></Pop>
      <Pop d={at(0.86)}><Title size={60} color={GREEN}>✔ ちゃんと、断る</Title></Pop>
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
      <CodePanel snippet={K.CODE} maxLines={13} steps={[{ lines: [], at: 0 }, { lines: [14], at: at(0.08) }, { lines: [16], at: at(0.36) }]} fontSize={26} width={1220} />
      <CodeTags ds={[at(0.12), at(0.4), at(0.76)]} tags={[['14 行目', 'もう いるか？', C.gold], ['16 行目', '早い者勝ち', C.red], ['どこにも 無い', '本当に 店の 人？', C.red]]} />
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  const n = useCount(at(0.4), at(0.6), 0, REC.exercise.bookCalls['カゲロウ']);
  const yen = useCount(at(0.64), at(0.76), 0, REC.exercise.thief / 10000);
  return (
    <Center gap={34}>
      <Row gap={36}>
        <Pop d={at(0)}><Who icon="🥷" name="カゲロウさん" size={130} w={300} /></Pop>
        <Pop d={at(0.06)}><Say c={C.gold} w={500} h={200} size={46}>👆 ボタンを 押す<br />👑 {REC.exercise.owner}</Say></Pop>
        <Arrow d={at(0.18)} />
        <Pop d={at(0.2)}><Say c={C.red} w={640} h={200} size={46}>☎️ 電話番号 → 自分の<br />🏦 振込先 → 自分の</Say></Pop>
      </Row>
      <Pop d={at(0.38)}><Card color={C.red} style={{ ...box(1660, 280), padding: '16px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><People hit={n} w={840} /><div style={{ ...col, gap: 18, width: 680 }}><Title size={52} color={C.red}>☎️ 予約 {n} 本</Title><Title size={52} color={C.red}>💴 前金 {yen} 万円</Title></div></Card></Pop>
      <Pop d={at(0.82)}><Title size={50} color={C.dim}>👩‍🍳 花子さんの 電話　{REC.exercise.bookCalls['花子']} 回</Title></Pop>
    </Center>
  );
};
const Year = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.03)}><Bar c={GREEN}><Title size={46}>📅 1 年に 登録した 店 {num(REC.year.shops)}</Title><Title size={48} color={GREEN}>✔ 本物 {num(REC.year.real)}</Title></Bar></Pop>
      <Pop d={at(0.34)}><Bar c={GREEN}><Title size={46}>🥷 後から 来た にせもの {num(REC.year.fakeTried)}</Title><Title size={48} color={GREEN}>✔ 断った {num(REC.year.fakeRefused)}</Title></Bar></Pop>
      <Pop d={at(0.7)}><Bar c={C.red}><Title size={50}>⚠️ あぶないのは</Title><Title size={54} color={C.red}>まだ 登録していない 店</Title></Bar></Pop>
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
const Zammad = () => {
  const at = useAt();
  return <Case id="CVE-2026-84458（Zammad）" name="メールアドレスの 持ち主を、確かめない" ds={[at(0.26), at(0.44), at(0.72)]} note="CVSS 4.0 は 9.1（GitHub が 付けた 値）。「自動でつなぐ」設定が 有効の とき。7.1.2 で 修正ずみ" cells={[['🪪📧', '外の アカウント', C.line], ['📧📧', 'アドレスが 同じ', C.gold], ['🔗🔓', '確かめずに つなぐ', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={50}>
        <Pop d={at(0)}><Who icon="🦀" name="カニ" size={150} w={260} /></Pop>
        <Pop d={at(0.18)}><Say c={C.gold} w={520} h={230} size={48}>📝 合言葉を<br />書いた 紙</Say></Pop>
        <Arrow d={at(0.32)} />
        <Pop d={at(0.34)}><Say c={GREEN} w={560} h={230} size={48}>📮 その家の<br />ポストに 入れる</Say></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.64)}><Say c={C.red} w={760} h={160} size={48}>ウツボ → 読めない</Say></Pop>
        <Pop d={at(0.78)}><Say c={GREEN} w={760} h={160} size={48}>🐚 住んでいる 人 → 読める</Say></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <CodePanel snippet={K.FIX} maxLines={13} steps={[{ lines: [], at: 0 }, { lines: [19], at: at(0.1) }, { lines: [21], at: at(0.3) }, { lines: [28], at: at(0.74) }]} fontSize={26} width={1220} />
      <CodeTags ds={[at(0.14), at(0.36), at(0.78)]} tags={[['19 行目', '番号を 作る', GREEN], ['21 行目', 'お店の 電話へ', GREEN], ['28 行目', '番号が 合った 人', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={40}>
        <Pop d={at(0.12)}><Say c={GREEN} w={785} h={210} size={48}>☎️ 花子さんの 店<br />鳴った {REC.solution.codeCalls['花子']} 回</Say></Pop>
        <Pop d={at(0.3)}><Say c={GREEN} w={785} h={210} size={48}>🥷 カゲロウさん<br />「{REC.solution.why}」</Say></Pop>
      </Row>
      <Pop d={at(0.38)}><Bar c={GREEN} h={130} w={1610}><Title size={50} color={GREEN}>✔ とられた 前金 {REC.solution.thief} 円　花子さんへ {man(REC.solution.hanako)}</Title></Bar></Pop>
      <Pop d={at(0.54)}><Bar c={C.gold} h={150} w={1610}><Title size={44}>📵 電話が 古い {REC.yearGood.shops - REC.yearGood.real} の 店は 登録できない</Title><Pop d={at(0.84)}><Title size={44} color={C.gold}>→ ✉️ はがき・📄 書類</Title></Pop></Bar></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '26px 10px' };
  return (
    <Center gap={50}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>番号の 送り先を、こうした。防げる？</Title></Row>
      <Row gap={40}>
        <Pop d={at(0.12)}><Say w={480} h={220} size={50}>🔢 確認の 番号</Say></Pop>
        <Arrow d={at(0.28)} />
        <Pop d={at(0.32)}><Say c={C.gold} w={820} h={220} size={50}>📝 申し込みに 書いてもらった<br />☎️ 電話</Say></Pop>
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
  const yen = useCount(at(0.86), at(0.95), 0, REC.half.thief / 10000);
  return (
    <Center gap={34}>
      <Title size={52} color={C.red}>B　防げない</Title>
      <Row gap={36}>
        <Pop d={at(0.12)}><Say c={C.gold} w={760} h={190} size={46}>📝 申し込みの 電話<br />🥷 自分の 番号</Say></Pop>
        <Arrow d={at(0.32)} />
        <Pop d={at(0.34)}><Say c={C.red} w={760} h={190} size={46}>☎️ 番号が 届いた 回数<br />🥷 {REC.half.codeCalls['カゲロウ']} 回　👩‍🍳 {REC.half.codeCalls['花子']} 回</Say></Pop>
      </Row>
      <Pop d={at(0.5)}><Bar h={120}><Title size={46}>確かめたのは「自分の 電話に 出られる」だけ</Title></Bar></Pop>
      <Pop d={at(0.84)}><Bar c={C.red} h={130} w={1200}><Title size={58} color={C.red}>💴 また {yen} 万円</Title></Bar></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={50}>
        <Pop d={at(0.06)}><Who icon="🥷☎️" name="だます 人" size={130} w={380} c={C.red} /></Pop>
        <Pop d={at(0.3)}><Say c={C.red} w={1080} h={230} size={50}>「地図の 会社です。<br />今 届いた 番号を、教えてください」</Say></Pop>
      </Row>
      <Pop d={at(0.68)}><Bar c={GREEN} h={200}><Title size={52} color={GREEN}>🔢 番号と 一緒に「だれにも、教えないで」</Title></Bar></Pop>
    </Center>
  );
};
const Places = () => {
  const at = useAt();
  const cells: [string, string, number][] = [['🏢🌐', '会社の ドメイン', 0.2], ['📧', 'メールアドレス', 0.32], ['☑️', '公式マーク', 0.44]];
  return (
    <Center gap={56}>
      <Title size={60} color={C.gold}>「わたしのです」と 言う 所</Title>
      <Row gap={36}>{cells.map(([i, n, d]) => <Pop key={n} d={at(d)}><Card color={C.fire} style={{ ...box(530, 300), padding: '14px 10px', ...col, gap: 26 }}><Big size={110}>{i}</Big><Title size={42}>{n}</Title></Card></Pop>)}</Row>
      <Pop d={at(0.56)}><Title size={52}>🏪 お店の 人は、ページを 見て <span style={{ color: GREEN }}>先に 登録</span></Title></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.08)}><Card color={C.gold} style={{ ...box(1660), padding: '40px 20px' }}><Title size={54}>🦀「わたしのです」は、<span style={{ color: C.red }}>証拠では ない</span></Title></Card></Pop>
      <Pop d={at(0.5)}><Card color={GREEN} style={{ ...box(1660), padding: '44px 10px' }}><Title size={54}><span style={{ color: GREEN }}>持ち主しか 受け取れない 所</span>に、番号を 送る</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-283', '持ち主を、確かめない'], ['ASVS V8.2.2', '許された 人だけが、その データに さわれる'], ['ASVS V6.6.1', '番号は、前に 確かめた 電話に 送る']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ヤドカリの、名札" />,
  s1: S1,
  s2: S2,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub={`labs/${LAB}`} />,
  form: Form,
  guard: Guard,
  code: Code,
  run: Run,
  year: Year,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  zammad: Zammad,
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
