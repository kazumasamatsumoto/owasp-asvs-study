import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab176.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const NEXT = REC.halfMethod;
const LAB = 'lab176_owl_basket';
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

/** 開いた人の並び。hit の数だけ、赤くなる */
const People: React.FC<{ hit: number; w?: number; cols?: number }> = ({ hit, w = 900, cols = 42 }) => {
  const s = w / cols;
  return (
    <div style={{ width: w, display: 'flex', flexWrap: 'wrap', flexShrink: 0 }}>
      {Array.from({ length: REC.readers }, (_, i) => <div key={i} style={{ width: s - 6, height: s - 6, margin: 3, borderRadius: '50%', background: i < hit ? C.red : '#3a3a52' }} />)}
    </div>
  );
};
/** みんなに見せる札 */
const Tag: React.FC<{ children: React.ReactNode; size?: number; w?: number; h?: number; c?: string }> = ({ children, size = 54, w = 900, h = 130, c = GREEN }) => (
  <Card color={c} style={{ ...box(w, h), padding: '6px 16px', ...col }}><Title size={size} color={c}>🏷️ {children}</Title></Card>
);

const Hook = () => {
  const at = useAt();
  const n = useCount(at(0.46), at(0.66), 0, BAD.hit);
  return (
    <Center gap={34}>
      <Row gap={50}>
        <Pop d={0}><Card color={C.gold} style={{ ...box(640, 400), ...col, gap: 26 }}><Big size={120}>🏮📦</Big><Title size={48} color={C.gold}>夏まつりの お知らせ</Title><Title size={38} color={GREEN}>🏷️ {BAD.tag}</Title></Card></Pop>
        <Pop d={at(0.42)}><Card style={{ ...box(960, 400), ...col, gap: 24 }}><People hit={n} w={860} /><Title size={56} color={C.red}>{n} 人が 開いた</Title></Card></Pop>
      </Row>
      <Pop d={at(0.72)}><Card color={C.red} style={{ ...box(1650, 170), ...col }}><Title size={62}>中に、<span style={{ color: C.red }}>🦠 ウイルス</span>が 入っていた</Title></Card></Pop>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（町も 人も 架空。ウイルスは ただの 目印の 文字）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={36}>
        <Pop d={at(0.04)}><Say w={760} h={230} size={50}>🦠 新しい ウイルスでは ない<br />係が よく 知っている</Say></Pop>
        <Pop d={at(0.44)}><Say c={C.red} w={760} h={230} size={54}>📦 でも、箱を<br />開けられなかった</Say></Pop>
      </Row>
      <Pop d={at(0.7)}><Bar c={C.red} h={190} w={1560}><Title size={68} color={GREEN}>「0 件」</Title><Title size={60}>＝</Title><Title size={68} color={C.red}>見ていない</Title></Bar></Pop>
    </Center>
  );
};
const S1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={70}>
        <Pop d={at(0.02)}><Who icon="🧺🧺" name="みんなの カゴ" size={140} w={420} /></Pop>
        <Pop d={at(0.14)}><Who icon="🦉" name="調べる 係の フクロウ" size={180} w={460} /></Pop>
        <Pop d={at(0.34)}><Who icon="🍄" name="毒キノコを 数える" size={140} w={420} /></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.5)}><Say c={C.red} w={760} h={160} size={50}>「2 こ」→ お店に 出せない</Say></Pop>
        <Pop d={at(0.74)}><Say c={GREEN} w={760} h={160} size={50}>「0 こ」→ 🏷️ 安心の 札</Say></Pop>
      </Row>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={60}>
        <Pop d={at(0.03)}><Who icon="🦊" name="キツネ" size={150} w={300} /></Pop>
        <Pop d={at(0.12)}><Who icon="🔒🧰" name="鍵の かかった 箱" size={140} w={440} c={C.gold} /></Pop>
        <Pop d={at(0.02)}><Who icon="🦉" name="フクロウ" size={150} w={300} /></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.38)}><Say w={660} h={170} size={46}>📔 日記<br />「開かなかった」</Say></Pop>
        <Pop d={at(0.64)}><Say c={C.red} w={920} h={170} size={46}>🏪 お店には<br />「見つけた 毒キノコは、0 こです」</Say></Pop>
      </Row>
      <Pop d={at(0.86)}><Title size={50} color={C.dim}>うそは、ついていない</Title></Pop>
    </Center>
  );
};
const Form = () => {
  const at = useAt();
  return (
    <Center gap={54}>
      <Title size={58} color={C.gold}>🏘️ 町の サイトの、おたより棚</Title>
      <Row gap={30}>
        <Pop d={at(0.18)}><Card style={{ ...box(460, 340), ...col, gap: 30 }}><Big size={120}>🧑📦</Big><Title size={42}>資料を ZIP で 置く</Title></Card></Pop>
        <Arrow d={at(0.38)} />
        <Pop d={at(0.4)}><Card style={{ ...box(460, 340), ...col, gap: 30 }}><Big size={120}>🔍🦠</Big><Title size={42}>中を 調べる</Title></Card></Pop>
        <Arrow d={at(0.58)} />
        <Pop d={at(0.6)}><Card color={GREEN} style={{ ...box(460, 340), ...col, gap: 30 }}><Big size={120}>🏷️👀</Big><Title size={42} color={GREEN}>0 件なら みんなに</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Guard = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={40}>
        <Pop d={at(0.06)}><Say w={620} h={260} size={48}>📦 ふつうの ZIP<br />＋<br />🦠 ウイルスの 見本</Say></Pop>
        <Arrow d={at(0.5)} />
        <Pop d={at(0.52)}><Say c={GREEN} w={860} h={260} size={42}>「{REC.plain.why}」</Say></Pop>
      </Row>
      <Pop d={at(0.82)}><Title size={60} color={GREEN}>✔ ちゃんと、断る</Title></Pop>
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
      <CodePanel snippet={K.CODE} maxLines={13} steps={[{ lines: [], at: 0 }, { lines: [16], at: at(0.08) }, { lines: [22], at: at(0.28) }, { lines: [23], at: at(0.48) }, { lines: [24], at: at(0.64) }]} fontSize={26} width={1220} />
      <CodeTags ds={[at(0.12), at(0.52), at(0.68)]} tags={[['16 行目', '空の 一覧', C.gold], ['23 行目', '記録に 書くだけ', C.gold], ['24 行目', '「0 件」に 見える', C.red]]} />
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  const n = useCount(at(0.84), at(0.94), 0, BAD.hit);
  return (
    <Center gap={34}>
      <Row gap={40}>
        <Pop d={at(0)}><Who icon="🥷" name="カゲロウさん" size={140} w={320} /></Pop>
        <Pop d={at(0.14)}><Say c={C.gold} w={560} h={230} size={46}>🔒📦 合言葉つきの ZIP<br />＋<br />🦠 同じ ウイルス</Say></Pop>
        <Arrow d={at(0.4)} />
        <div style={{ ...col, gap: 24 }}>
          <Pop d={at(0.44)}><Tag w={620} h={110} size={40} c={C.red}>{BAD.tag}</Tag></Pop>
          <Pop d={at(0.62)}><Say w={620} h={96} size={38}>説明「合言葉は {REC.word}」</Say></Pop>
        </div>
      </Row>
      <Pop d={at(0.82)}><Card color={C.red} style={{ ...box(1660, 300), padding: '16px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><People hit={n} w={940} /><Title size={60} color={C.red}>🏠 {n} 人が 開けた</Title></Card></Pop>
    </Center>
  );
};
const Year = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.03)}><Bar c={GREEN}><Title size={46}>📅 1 年 {num(REC.year.posts)} 件　🦠 ウイルス入り {REC.viruses} 件</Title><Title size={48} color={GREEN}>✔ {REC.year.virusRefused} 件とも 断った</Title></Bar></Pop>
      <Pop d={at(0.44)}><Bar h={170}><div style={{ ...col, gap: 14 }}><Title size={40}>📔 係の 記録（だれも 見ない）</Title><Mono size={34} color={C.gold}>{BAD.log[0]}</Mono></div></Bar></Pop>
      <Pop d={at(0.7)}><Bar c={C.red}><Title size={46}>🖥️ みんなの 画面</Title><Title size={50} color={C.red}>「{BAD.tag}」</Title></Bar></Pop>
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
const Tomcat = () => {
  const at = useAt();
  return <Case id="CVE-2024-52316（Apache Tomcat）" name="ログインの 確かめの、失敗が 伝わらない" ds={[at(0.2), at(0.46), at(0.72)]} note="CVSS 3.1 は 9.8（CISA が 付けた 値）。そう動く 部品は、知られていない。2024 年に 修正ずみ" cells={[['🧩🔑', '自分で 足した 部品', C.line], ['💥🤐', '「失敗」と 言わない', C.gold], ['🚪🔓', '確かめを 通った ことに', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  const cells: [string, string, string, number, string][] = [['🍄', 'あった', 'お店に 出せない', 0.26, C.red], ['✨', 'なかった', '🏷️ 安心の 札', 0.36, GREEN], ['🔒', '見られなかった', '札は、はらない', 0.52, C.gold]];
  return (
    <Center gap={50}>
      <Row gap={40}><Pop d={at(0)}><Big size={150}>🦉</Big></Pop><Pop d={at(0.06)}><Title size={62}>返事を <span style={{ color: C.gold }}>3 つ</span>に した</Title></Pop></Row>
      <Row gap={36}>{cells.map(([i, k, v, d, c]) => <Pop key={k} d={at(d)}><Card color={c} style={{ ...box(530, 360), padding: '14px 10px', ...col, gap: 26 }}><Big size={110}>{i}</Big><Title size={52} color={c}>{k}</Title><Title size={40}>{v}</Title></Card></Pop>)}</Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <CodePanel snippet={K.FIX} maxLines={13} steps={[{ lines: [], at: 0 }, { lines: [28], at: at(0.1) }, { lines: [35], at: at(0.46) }, { lines: [36], at: at(0.62) }]} fontSize={26} width={1220} />
      <CodeTags ds={[at(0.18), at(0.5), at(0.68)]} tags={[['28 行目', '頼んだ人に 伝える', GREEN], ['35 行目', '受け取る', GREEN], ['36 行目', '断る', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={50}>
        <Pop d={at(0.02)}><Card style={{ ...box(700, 330), ...col }}><People hit={GOOD.hit} w={620} cols={30} /></Card></Pop>
        <div style={{ ...col, gap: 30 }}>
          <Pop d={at(0.12)}><Say c={GREEN} w={860} h={150} size={48}>「{GOOD.why}」</Say></Pop>
          <Pop d={at(0.32)}><Say c={GREEN} w={860} h={150} size={56}>✔ 開いた 人　{GOOD.hit} 人</Say></Pop>
        </div>
      </Row>
      <Pop d={at(0.5)}><Bar c={C.gold} h={170} w={1610}><Title size={46}>🔒 悪くない 合言葉つき {REC.locked} 件も 断る</Title><Pop d={at(0.78)}><Title size={46} color={C.gold}>→ はずして 置き直す</Title></Pop></Bar></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '26px 10px' };
  return (
    <Center gap={50}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>係の 返事は そのまま、これだけ 足した。防げる？</Title></Row>
      <Row gap={40}>
        <Pop d={at(0.28)}><Say w={620} h={220} size={50}>🔒📦 合言葉つきの<br />ZIP は</Say></Pop>
        <Arrow d={at(0.4)} />
        <Pop d={at(0.42)}><Say c={GREEN} w={620} h={220} size={50}>断る</Say></Pop>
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
  const n = useCount(at(0.86), at(0.95), 0, NEXT.hit);
  return (
    <Center gap={30}>
      <Title size={52} color={C.red}>B　防げない</Title>
      <Row gap={36}>
        <Pop d={at(0.12)}><Say w={560} h={170} size={44}>🥷 合言葉は やめて<br />🗜️ 縮め方を 変えた</Say></Pop>
        <Arrow d={at(0.36)} />
        <Pop d={at(0.38)}><Card color={C.gold} style={{ ...box(960, 170), padding: '6px 12px', ...col, gap: 14 }}><Title size={44}>サイトの 道具は、知らない</Title><Mono size={30} color={C.gold}>{NEXT.log[0]}</Mono></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Tag w={1000} h={120} c={C.red}>{NEXT.tag}</Tag></Pop>
      <Pop d={at(0.78)}><Bar c={C.red} h={130} w={1200}><Title size={58} color={C.red}>🏠 家では 開く → また {n} 人</Title></Bar></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Pop d={at(0.08)}><Bar h={170}><Title size={58} color={GREEN}>「0 件」</Title><Title size={50}>＝</Title><Title size={50}>知っている ウイルスは、なかった</Title></Bar></Pop>
      <Pop d={at(0.46)}><Bar c={C.red} h={170}><Title size={52}>🆕🦠 新しい ウイルスは</Title><Title size={52} color={C.red}>見つからない</Title></Bar></Pop>
      <Pop d={at(0.7)}><Bar c={GREEN} h={170}><Title size={52} color={GREEN}>🏷️ いつ、何で 調べたかも 書く</Title></Bar></Pop>
    </Center>
  );
};
const Places = () => {
  const at = useAt();
  const cells: [string, string, number][] = [['🖥️🔍', '脆弱性の 検査', 0.2], ['🌙💾', '夜中の バックアップ', 0.32], ['🔥🔔', '火災の 警報', 0.46]];
  return (
    <Center gap={56}>
      <Title size={60} color={C.gold}>「0 件」を 返す 所</Title>
      <Row gap={36}>{cells.map(([i, n, d]) => <Pop key={n} d={at(d)}><Card color={C.fire} style={{ ...box(530, 300), padding: '14px 10px', ...col, gap: 26 }}><Big size={110}>{i}</Big><Title size={42}>{n}</Title></Card></Pop>)}</Row>
      <Pop d={at(0.6)}><Title size={54}>調べた 数も 出す：<span style={{ color: C.red }}>0 件中</span>の 0 件</Title></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.08)}><Card color={C.gold} style={{ ...box(1660), padding: '40px 20px' }}><Title size={54}>🦉「なかった」と「<span style={{ color: C.red }}>調べられなかった</span>」を 分ける</Title></Card></Pop>
      <Pop d={at(0.62)}><Card color={GREEN} style={{ ...box(1660), padding: '44px 10px' }}><Title size={60}>調べられなかったら、<span style={{ color: GREEN }}>止める</span></Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-392', '失敗したことを、伝えない'], ['ASVS V16.5.3', 'エラーの 時も、安全な 側に 倒れる'], ['ASVS V5.4.3', '届いた ファイルは、検査してから 配る']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="フクロウの、開かない箱" />,
  s1: S1,
  s2: S2,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub={`labs/${LAB}`} />,
  form: Form,
  guard: Guard,
  code: Code,
  run: Run,
  year: Year,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  tomcat: Tomcat,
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
