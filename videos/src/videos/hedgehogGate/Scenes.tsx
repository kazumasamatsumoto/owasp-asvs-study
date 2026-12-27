import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab175.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const NEXT = REC.halfNext;
const LAB = 'lab175_hedgehog_gate';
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

/** d フレームを過ぎたか */
const useAfter = (d: number) => useCurrentFrame() >= d;

/** 部屋の並び。open の数だけ、錠が開く */
const Rooms: React.FC<{ open: number; w?: number; cols?: number }> = ({ open, w = 1000, cols = 30 }) => {
  const s = w / cols;
  return (
    <div style={{ width: w, display: 'flex', flexWrap: 'wrap', flexShrink: 0 }}>
      {Array.from({ length: REC.rooms }, (_, i) => <div key={i} style={{ width: s - 6, height: s - 6, margin: 3, borderRadius: 5, boxSizing: 'border-box', border: `2px solid ${i < open ? C.red : '#55556d'}`, background: i < open ? C.red : '#23233a' }} />)}
    </div>
  );
};
const House: React.FC<{ n?: number; size?: number; w?: number; c?: string }> = ({ n = 1, size = 130, w = 300, c }) => <Who icon="🚪" name={`${n} 号館の 扉`} size={size} w={w} c={c} />;
/** 2 人の間の、上下 2 本の矢印つきの言葉 */
const Lane: React.FC<{ d: number; dir: '→' | '←'; c?: string; children: React.ReactNode; w?: number; h?: number }> = ({ d, dir, c = C.line, children, w = 760, h = 104 }) => (
  <Pop d={d}><Card color={c} style={{ ...box(w, h), padding: '4px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
    <Title size={52} color={dir === '←' ? C.fire : 'transparent'}>←</Title><Title size={38} color={c === C.line ? C.text : c}>{children}</Title><Title size={52} color={dir === '→' ? C.fire : 'transparent'}>→</Title>
  </Card></Pop>
);

const Hook = () => {
  const at = useAt();
  const n = useCount(at(0.3), at(0.52), 0, BAD.opened);
  return (
    <Center gap={34}>
      <Row gap={50}>
        <Pop d={0}><Card color={C.gold} style={{ ...box(420, 380), ...col, gap: 20 }}><Big size={120}>🌙🏢</Big><Title size={60} color={C.gold}>夜中の 2 時</Title></Card></Pop>
        <Pop d={at(0.1)}><Card style={{ ...box(1140, 380), ...col, gap: 18 }}><Rooms open={n} /><Title size={56} color={C.red}>🔓 {n} 室</Title></Card></Pop>
      </Row>
      <Pop d={at(0.6)}><Card color={C.red} style={{ ...box(1610, 180), ...col }}><Title size={62}>合言葉を <span style={{ color: C.red }}>知らない人</span>{useAfter(at(0.82)) ? <>　教えたのは <span style={{ color: C.red }}>🚪 扉</span></> : null}</Title></Card></Pop>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（会社も 人も 架空）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Row gap={36}>
        <Pop d={at(0.04)}><Say w={520} h={220} size={46}>🔑 鍵は<br />盗まれていない</Say></Pop>
        <Pop d={at(0.28)}><Say w={520} h={220} size={46}>🎲 でたらめでも<br />ない</Say></Pop>
        <Pop d={at(0.5)}><Say c={C.red} w={520} h={220} size={52}>1 回目で<br />開いた</Say></Pop>
      </Row>
      <Pop d={at(0.68)}><Bar c={GREEN} h={180}><Title size={52}>📋 扉の 記録</Title><Title size={64} color={GREEN}>「{BAD.log[0]}」</Title></Bar></Pop>
    </Center>
  );
};
const S1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={60}>
        <Pop d={at(0.02)}><Who icon="🌰🏠" name="木の実の 蔵" size={140} w={400} /></Pop>
        <Pop d={at(0.18)}><Who icon="🦔" name="門番の ハリネズミ" size={170} w={400} /></Pop>
        <Pop d={at(0.62)}><Who icon="🐿️" name="仲間" size={170} w={400} /></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.44)}><Say w={740} h={140} size={46}>🦔 ♪ 歌の、とちゅう…？</Say></Pop>
        <Pop d={at(0.66)}><Say c={GREEN} w={740} h={140} size={46}>🐿️ ♪ その 続き</Say></Pop>
      </Row>
      <Pop d={at(0.86)}><Title size={56} color={GREEN}>⭕ 仲間だ。門を 開ける</Title></Pop>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Row gap={40}>
        <Pop d={at(0)}><Who icon="🦝" name="アライグマ" size={160} w={320} /></Pop>
        <div style={{ ...col, gap: 16 }}>
          <Lane d={at(0.1)} dir="←" w={960} h={90}>「どんぐり、ひとつ？」</Lane>
          <Lane d={at(0.34)} dir="→" w={960} h={90} c={C.gold}>「本物の 門番？ どんぐり、ひとつ？」</Lane>
          <Lane d={at(0.68)} dir="←" w={960} h={90} c={C.red}>「ポケットに、ふたつ ♪」</Lane>
          <Lane d={at(0.82)} dir="→" w={960} h={90} c={C.red}>「ポケットに、ふたつ ♪」</Lane>
        </div>
        <Pop d={at(0)}><Who icon="🦔" name="ハリネズミ" size={160} w={320} /></Pop>
      </Row>
      <Pop d={at(0.9)}><Title size={60} color={C.red}>🔓 門が、開いた</Title></Pop>
    </Center>
  );
};
const Form = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={54} color={C.gold}>🏢 本部と 扉は、同じ 鍵　<span style={{ color: C.text }}>鍵そのものは、送らない</span></Title>
      <Row gap={34}>
        <Pop d={at(0.02)}><Who icon="🖥️" name="本部　🔑" size={150} w={320} /></Pop>
        <div style={{ ...col, gap: 22 }}>
          <Lane d={at(0.28)} dir="←" w={900}>問題「本物の 本部ですか」</Lane>
          <Lane d={at(0.42)} dir="→" w={900} c={GREEN}>鍵で 作った 答え</Lane>
          <Lane d={at(0.62)} dir="→" w={900}>問題「本物の 扉ですか」</Lane>
          <Lane d={at(0.86)} dir="←" w={900} c={GREEN}>鍵で 作った 答え</Lane>
        </div>
        <Pop d={at(0.1)}><Who icon="🚪" name="扉　🔑" size={150} w={320} /></Pop>
      </Row>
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
      <CodePanel snippet={K.CODE} maxLines={13} steps={[{ lines: [], at: 0 }, { lines: [11], at: at(0.08) }, { lines: [22], at: at(0.36) }, { lines: [35], at: at(0.6) }]} fontSize={26} width={1220} />
      <CodeTags ds={[at(0.14), at(0.42), at(0.66)]} tags={[['11 行目', '問題と 鍵だけ', C.red], ['22 行目', '扉が 答える', C.gold], ['35 行目', '本部と 同じ 答え', C.red]]} />
    </Center>
  );
};
const Guard = () => {
  const at = useAt();
  const n = useCount(at(0.04), at(0.3), 0, REC.guards.guesses);
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Pop d={at(0.02)}><Say w={660} h={200} size={46}>🎲 でたらめな 答え<br />{num(n)} 回</Say></Pop>
        <Arrow d={at(0.3)} />
        <Pop d={at(0.32)}><Say c={GREEN} w={820} h={200} size={48}>✔ 開いた 回数　{REC.guards.guessOpened} 回<br />「{REC.guards.guessWhy}」</Say></Pop>
      </Row>
      <Row gap={50}>
        <Pop d={at(0.5)}><Say w={660} h={200} size={46}>👂 きのう 盗み聞きした<br />答え</Say></Pop>
        <Arrow d={at(0.7)} />
        <Pop d={at(0.72)}><Say c={GREEN} w={820} h={200} size={48}>✔ 問題は、毎回 変わる<br />「{REC.guards.newQuestion}」</Say></Pop>
      </Row>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  const n = useCount(at(0.86), at(0.94), 0, BAD.opened);
  return (
    <Center gap={34}>
      <Row gap={36}>
        <Pop d={at(0)}><Who icon="🥷" name="カゲロウさん" size={150} w={320} /></Pop>
        <div style={{ ...col, gap: 20 }}>
          <Lane d={at(0.12)} dir="←" w={960}>① 1 本目の つなぎ：問題　<Mono size={38} color={C.gold}>{BAD.question}…</Mono></Lane>
          <Lane d={at(0.34)} dir="→" w={960} c={C.gold}>② 2 本目：本物の 扉ですか　<Mono size={38} color={C.gold}>{BAD.question}…</Mono></Lane>
          <Lane d={at(0.68)} dir="←" w={960} c={C.red}>② 扉の 答え　<Mono size={38} color={C.red}>{BAD.reply}…</Mono></Lane>
          <Lane d={at(0.78)} dir="→" w={960} c={C.red}>① 答え　<Mono size={38} color={C.red}>{BAD.reply}…</Mono></Lane>
        </div>
        <Pop d={at(0)}><House size={150} w={320} /></Pop>
      </Row>
      <Pop d={at(0.85)}><Bar c={C.red} h={140} w={1100}><Title size={64} color={C.red}>🔓 {n} 室が 開いた</Title></Bar></Pop>
    </Center>
  );
};
const Year = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.03)}><Bar c={GREEN}><Title size={46}>📅 1 年の 点検　{REC.houses} の 館で {REC.year.visits} 回</Title><Title size={50} color={GREEN}>✔ {REC.year.right} 回とも 正しい</Title></Bar></Pop>
      <Pop d={at(0.52)}><Bar><Title size={46}>📋 点検の 日の 記録</Title><Title size={50}>「{REC.year.log}」</Title></Bar></Pop>
      <Pop d={at(0.64)}><Bar c={C.red}><Title size={46}>📋 夜中の 2 時の 記録</Title><Title size={50} color={C.red}>「{BAD.log[0]}」</Title></Bar></Pop>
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
const Smb = () => {
  const at = useAt();
  return <Case id="CVE-2008-4037（Windows）" name="ファイル共有（SMB）の、答えの 反射" ds={[at(0.24), at(0.42), at(0.6)]} note="CVSS 2.0 は 9.3（NVD）。2025 年は CVE-2025-33073（CVSS 3.1 は Microsoft の 値で 8.8、CISA が 悪用を 確認）" cells={[['💻🔗', '悪い人の サーバーに つなぐ', C.line], ['🔁💻', '自分の 答えが 返ってくる', C.gold], ['⚙️🔓', 'プログラムを 動かされる', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.04)}><Title size={54} color={C.gold}>決まり：歌の 頭に、<span style={{ color: GREEN }}>だれが 歌うか</span>を 付ける</Title></Pop>
      <Row gap={36}>
        <Pop d={at(0)}><Who icon="🦝" name="アライグマ" size={150} w={300} /></Pop>
        <div style={{ ...col, gap: 24 }}>
          <Lane d={at(0.4)} dir="←" w={980} c={GREEN}>「<b>もんばん</b>、ポケットに、ふたつ ♪」</Lane>
          <Lane d={at(0.66)} dir="→" w={980} c={C.red}>「もんばん、ポケットに、ふたつ ♪」</Lane>
          <Lane d={at(0.86)} dir="←" w={980} c={GREEN}>「門番は、ぼくだよ」</Lane>
        </div>
        <Pop d={at(0)}><Who icon="🦔" name="ハリネズミ" size={150} w={300} /></Pop>
      </Row>
      <Pop d={at(0.92)}><Title size={56} color={GREEN}>✔ 門は、開かない</Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <CodePanel snippet={K.FIX} maxLines={13} steps={[{ lines: [], at: 0 }, { lines: [12], at: at(0.1) }, { lines: [24], at: at(0.46) }, { lines: [37], at: at(0.7) }]} fontSize={26} width={1220} />
      <CodeTags ds={[at(0.18), at(0.52), at(0.76)]} tags={[['12 行目', 'だれが・どの 扉', GREEN], ['24 行目', '「扉」の 答え', GREEN], ['37 行目', '「本部」の 答え', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={50}>
        <Pop d={at(0.02)}><Card style={{ ...box(640, 330), ...col }}><Rooms open={GOOD.opened} w={560} cols={24} /></Card></Pop>
        <div style={{ ...col, gap: 30 }}>
          <Pop d={at(0.2)}><Say c={GREEN} w={920} h={150} size={52}>「{GOOD.why}」</Say></Pop>
          <Pop d={at(0.34)}><Say c={GREEN} w={920} h={150} size={56}>✔ 開いた 部屋　{GOOD.opened} 室</Say></Pop>
        </div>
      </Row>
      <Pop d={at(0.44)}><Bar c={C.gold} h={170} w={1610}><Title size={44}>古い 扉は、新しい 本部に「{REC.oldDoor}」</Title><Pop d={at(0.8)}><Title size={46} color={C.gold}>{REC.houses} の 館を そろえて</Title></Pop></Bar></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '26px 10px' };
  return (
    <Center gap={50}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>答えの 形は そのまま、これだけ 足した。防げる？</Title></Row>
      <Row gap={40}>
        <Pop d={at(0.28)}><Say w={620} h={220} size={50}>🚪 自分が 出した<br />問題には</Say></Pop>
        <Arrow d={at(0.42)} />
        <Pop d={at(0.44)}><Say c={GREEN} w={620} h={220} size={50}>答えない</Say></Pop>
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
  const n = useCount(at(0.88), at(0.95), 0, NEXT.opened);
  return (
    <Center gap={18}>
      <Title size={52} color={C.red}>B　防げない</Title>
      <Row gap={40}>
        <Pop d={at(0.12)}><House n={1} size={95} /></Pop>
        <Pop d={at(0.16)}><Say c={GREEN} w={1100} h={150} size={48}>🤐「{REC.half.silent}」</Say></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.38)}><House n={2} size={95} c={C.red} /></Pop>
        <Pop d={at(0.56)}><Say c={C.red} w={1100} h={150} size={48}>自分の 問題ではない → 答える　<Mono size={44} color={C.red}>{NEXT.reply}…</Mono></Say></Pop>
      </Row>
      <Pop d={at(0.86)}><Bar c={C.red} h={130} w={1100}><Title size={60} color={C.red}>🔓 1 号館が また {n} 室</Title></Bar></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  const all = Array.from({ length: REC.houses }, (_, i) => i);
  const lost = useAfter(at(0.62));
  return (
    <Center gap={50}>
      <Row gap={50}>
        <Pop d={at(0.32)}><Say c={C.red} w={560} h={300} size={46}>🥷🚪🔑<br />1 台 盗まれて<br />鍵を 取り出された</Say></Pop>
        <Arrow d={at(0.6)} />
        <Pop d={at(0.08)}><Card color={lost ? C.red : C.line} style={{ ...box(860, 300), padding: 16, ...col, gap: 18 }}>
          <div style={{ width: 780, display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>{all.map((i) => <div key={i} style={{ width: 130, textAlign: 'center', fontSize: 70, lineHeight: 1.3 }}>{lost ? '🔓' : '🔒'}</div>)}</div>
          <Title size={38} color={lost ? C.red : C.text}>{REC.houses} の 館が、同じ 鍵</Title>
        </Card></Pop>
      </Row>
      <Pop d={at(0.8)}><Bar c={GREEN} h={150} w={1300}><Title size={56} color={GREEN}>🔑 鍵も、扉ごとに 変える</Title></Bar></Pop>
    </Center>
  );
};
const Places = () => {
  const at = useAt();
  const cells: [string, string, number][] = [['🖥️🖥️', 'サーバー どうし', 0.24], ['📡📟', '無線の 機械 どうし', 0.36], ['🏬🏪', '本店と 支店', 0.48]];
  return (
    <Center gap={56}>
      <Title size={60} color={C.gold}>同じ 鍵で、確かめ合う 所</Title>
      <Row gap={36}>{cells.map(([i, n, d]) => <Pop key={n} d={at(d)}><Card color={C.fire} style={{ ...box(530, 300), padding: '14px 10px', ...col, gap: 26 }}><Big size={110}>{i}</Big><Title size={40}>{n}</Title></Card></Pop>)}</Row>
      <Pop d={at(0.62)}><Title size={54}>自分で 作らずに、<span style={{ color: GREEN }}>相互 TLS</span> などを 使う</Title></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.08)}><Card color={C.gold} style={{ ...box(1660), padding: '40px 20px' }}><Title size={60}>🦔 <span style={{ color: C.red }}>聞き返されても</span>、使えない 答えに する</Title></Card></Pop>
      <Pop d={at(0.56)}><Card color={GREEN} style={{ ...box(1660), padding: '44px 10px' }}><Title size={60}>「<span style={{ color: GREEN }}>だれが、だれに</span>」を、答えに 混ぜる</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-301', '認証での、反射攻撃'], ['ASVS V12.3.5', '内部の サービスどうしも、強い 方法で 確かめ合う']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ハリネズミの、合言葉" />,
  s1: S1,
  s2: S2,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub={`labs/${LAB}`} />,
  form: Form,
  code: Code,
  guard: Guard,
  run: Run,
  year: Year,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  smb: Smb,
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
