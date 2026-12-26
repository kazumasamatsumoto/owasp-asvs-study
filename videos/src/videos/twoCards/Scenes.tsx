import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab148.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const ramp = (f: number, a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], clamp);

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 48 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: size * 1.45 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

const Big: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 150 }) => <div style={{ fontSize: size, lineHeight: 1.1, textAlign: 'center' }}>{children}</div>;
const CLOSED = 'この日記は 表示できません';

/** スマホの日記アプリの画面。owner さんの日記を開いたところ */
const Phone: React.FC<{ who: string; owner: string; text: string; bad?: boolean; w?: number; h?: number }> = ({ who, owner, text, bad, w = 760, h = 470 }) => (
  <div style={{ ...col, gap: 18 }}>
    <Title size={40}>{who}</Title>
    <div style={{ width: w, height: h - 66, background: '#fff', borderRadius: 34, overflow: 'hidden', boxShadow: '0 24px 60px #0008', border: `6px solid ${bad ? C.red : '#3f7d5a'}`, boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: '#3f7d5a', padding: '12px 0' }}><Title size={32} color="#fff">🌳 こもれび日記　{owner}</Title></div>
      <div style={{ flex: 1, padding: '0 30px', ...col }}>
        {text === CLOSED ? <><Big size={70}>🚫</Big><div style={{ height: 14 }} /><Title size={42} color="#667">{text}</Title></> : <><Big size={70}>☕</Big><div style={{ height: 14 }} /><Title size={42} color="#222">{text.split('。').map((t) => <div key={t}>{t}</div>)}</Title></>}
      </div>
    </div>
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Caps size={56} items={[[0, 'しつこい 人を ブロックした', C.text], [at(0.52), '相手には、見えたまま', C.red]]} />
      <Row gap={50}>
        <Pop><Card color={GREEN} style={{ ...box(660, 470), ...col, gap: 30 }}><Big size={110}>👩📱</Big><Title size={42} color={C.dim}>花子さんが<br />「ブロックする」を 押すと</Title><Pop d={at(0.26)}><Title size={56} color={GREEN}>{BAD.message}</Title></Pop></Card></Pop>
        <Pop d={at(0.54)}><Phone who="🕵️ しつこい 人の 画面" owner="花子さんの 日記" text={BAD.strangerSees} bad /></Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（アプリも 会員も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.round(ramp(f, at(0.24), 45) * BAD.stillVisible);
  return (
    <Center gap={44}>
      <Pop><Card color={C.red} style={{ ...box(1560, 330), ...col, gap: 18 }}><Title size={46} color={C.dim}>ブロックした {REC.blockers} 人の うち、日記が 相手に 見えたまま</Title><Title size={140} color={C.red}>{n} 人</Title></Card></Pop>
      <div style={{ height: 190 }}><Pop d={at(0.62)}><Row gap={40}><Card color={C.gold} style={{ ...box(420), padding: '26px 10px' }}><Title size={54} color={C.gold}>相手</Title></Card><Title size={90} color={C.fire}>⇄</Title><Card color={C.gold} style={{ ...box(420), padding: '26px 10px' }}><Title size={54} color={C.gold}>自分</Title></Card><Title size={54} color={C.red}>渡す 順番が 逆</Title></Row></Pop></div>
      <Note>会員 {REC.members.toLocaleString('en-US')} 人の うち、{REC.blockers} 人が、1 人ずつ ブロックした</Note>
    </Center>
  );
};

/** 紙の名札 */
const Tag: React.FC<{ name: string; role?: string; no?: string; w?: number }> = ({ name, role, no, w = 330 }) => (
  <div style={{ ...col, gap: 14 }}>
    {no ? <Title size={38} color={C.gold}>{no}</Title> : null}
    <div style={{ width: w, height: 170, background: '#fbf4e2', borderRadius: 14, boxShadow: '0 16px 40px #0008', boxSizing: 'border-box', borderTop: '16px solid #c9803a', ...col, gap: 8 }}>
      {role ? <Title size={34} color="#a8481c">{role}</Title> : null}
      <Title size={42} color="#222">{name}</Title>
    </div>
  </div>
);
const House: React.FC<{ name: string; visitor: string; ok: boolean; bad?: boolean; note: string; w?: number }> = ({ name, visitor, ok, bad, note, w = 720 }) => (
  <Card color={bad ? C.red : C.line} style={{ ...box(w, 430), padding: '20px', ...col, gap: 22 }}>
    <Title size={42}>{name}</Title>
    <Row gap={24}><Big size={110}>{visitor}</Big><Title size={80} color={ok ? C.fire : C.red}>{ok ? '→' : '✕'}</Title><Big size={130}>🏠</Big></Row>
    <Title size={42} color={bad ? C.red : C.dim}>{note}</Title>
  </Card>
);
const J1 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Caps items={[[0, '門番に、名札を 2 枚 渡す', C.gold], [at(0.74), '門番は、順番だけを 見る', C.red]]} />
      <Row gap={60}>
        <Pop d={at(0.24)}><Tag no="1 枚目" name="家の 人" /></Pop>
        <Pop d={at(0.42)}><Tag no="2 枚目" name="入れない 人" /></Pop>
        <Title size={90} color={C.fire}>→</Title>
        <Pop><Big size={200}>💂</Big><Title size={44}>門番</Title></Pop>
      </Row>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Caps items={[[0, '花子さんは、逆に 渡した', C.red], [at(0.32), '「分かりました」', C.gold], [at(0.55), '止められるのは、花子さんの ほう', C.red]]} />
      <Row gap={44}>
        <Pop><Tag no="1 枚目＝家の 人" name="しつこい 人" /></Pop>
        <Pop d={at(0.1)}><Tag no="2 枚目＝入れない 人" name="花子さん" /></Pop>
        <Pop d={at(0.28)}><Big size={150}>💂</Big></Pop>
        <Pop d={at(0.55)}><House name="しつこい 人の 家" visitor="👩" ok={false} note="花子さんは 入れない" /></Pop>
      </Row>
    </Center>
  );
};
const J3 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Caps items={[[0, '花子さんの 家には、そのまま 入れる', C.red], [at(0.42), '門番は、言われたとおりに 働いた', C.gold], [at(0.7), 'だれも、おかしいと 言わない', C.red]]} />
      <Row gap={60}>
        <Pop><House name="花子さんの 家" visitor="🕵️" ok bad note="しつこい 人が 入れる" /></Pop>
        <Pop d={at(0.42)}><Card color={C.gold} style={{ ...box(720, 430), ...col, gap: 24 }}><Big size={150}>💂</Big><Title size={44} color={C.gold}>「言われたとおりです」</Title></Card></Pop>
      </Row>
    </Center>
  );
};

/** 渡した値が、どの役目に入ったか */
const Slot: React.FC<{ role: string; name: string; value: string; color: string }> = ({ role, name, value, color }) => (
  <Card color={color} style={{ ...box(780), padding: '16px 20px' }}><Row gap={24}><Mono size={38} color={C.dim}>{name}</Mono><Title size={38}>{role}</Title>{value ? <Title size={42} color={color}>＝ {value}</Title> : null}</Row></Card>
);
const Code = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <CodePanel snippet={K.CODE} maxLines={13} steps={[{ lines: [], at: 0 }, { lines: [4, 5], at: at(0.08) }]} fontSize={25} width={1600} />
      <Row gap={30}>
        <Pop d={at(0.55)}><Slot name="owner" role="日記の 持ち主" value="" color={GREEN} /></Pop>
        <Pop d={at(0.72)}><Slot name="reader" role="見せない 人" value="" color={GREEN} /></Pop>
      </Row>
    </Center>
  );
};
const Swap = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <CodePanel snippet={K.CODE} maxLines={13} steps={[{ lines: [15], at: 0 }]} fontSize={25} width={1600} />
      <Row gap={30}>
        <Pop d={at(0.22)}><Slot name="owner" role="日記の 持ち主" value="相手" color={C.red} /></Pop>
        <Pop d={at(0.32)}><Slot name="reader" role="見せない 人" value="自分" color={C.red} /></Pop>
      </Row>
    </Center>
  );
};
const Num = () => {
  const at = useAt();
  const row = (d: number, t: string, code: string, v: string, c: string) => <Pop d={d}><Card color={c} style={{ width: 1600, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '26px 44px' }}><Title size={42}>{t}</Title><Mono size={42} color={C.gold}>{code}</Mono><Title size={42} color={c}>{v}</Title></Card></Pop>;
  return (
    <Center gap={40}>
      <Caps items={[[0, 'エラーは 出ない', C.red], [at(0.22), 'どちらも、ただの 会員番号', C.gold]]} />
      <Row gap={60}>
        <Pop d={at(0.22)}><Tag name="花子さん" role="0 番" /></Pop>
        <Pop d={at(0.28)}><Tag name="しつこい 人" role="1 番" /></Pop>
      </Row>
      {row(at(0.45), 'したかった こと', 'add_block(blocks, 0, 1)', '動く', GREEN)}
      {row(at(0.55), '実際に した こと', 'add_block(blocks, 1, 0)', 'これも 動く', C.red)}
    </Center>
  );
};
const Test = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Caps items={[[0, '花子さんの 画面だけ 見ると、効いている', C.gold], [at(0.52), '相手の 画面には、店の 名前も 時間も', C.red]]} />
      <Row gap={60}>
        <Pop><Phone who="👩 花子さんの 画面" owner="しつこい 人の 日記" text={BAD.hanakoSees} /></Pop>
        <Pop d={at(0.52)}><Phone who="🕵️ しつこい 人の 画面" owner="花子さんの 日記" text={BAD.strangerSees} bad /></Pop>
      </Row>
      <Note>ブロックを 押した 後に、両側から 開いた 記録</Note>
    </Center>
  );
};
const Wikka = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={54} color={C.gold}>WikkaWiki（1.1.6.2 より 前）　CVE-2006-7049</Title></Pop>
      <Row gap={36}>
        <Pop d={at(0.04)}><Card style={{ ...box(500, 330), padding: '20px 10px', ...col, gap: 24 }}><Big size={110}>📝</Big><Title size={42}>みんなで<br />ページを 書く</Title></Card></Pop>
        <Pop d={at(0.42)}><Card color={C.gold} style={{ ...box(560, 330), padding: '20px 10px', ...col, gap: 24 }}><Mono size={44} color={C.gold}>strstr　strrpos</Mono><Title size={42}>渡す 順番が 違う</Title></Card></Pop>
        <Pop d={at(0.7)}><Card color={C.red} style={{ ...box(500, 330), padding: '20px 10px', ...col, gap: 24 }}><Big size={110}>📂</Big><Title size={42} color={C.red}>開けないはずの<br />PHP ファイル</Title></Card></Pop>
      </Row>
      <Note>危険度は NVD の 評価で 7.5（CVSS 2.0）。NVD の 説明に、悪用されたという 記述は ない</Note>
    </Center>
  );
};
const Wikka2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const row = (d: number, t: string, a: string, b: string, r: string, c: string) => <Pop d={d}><Card color={c} style={{ ...box(1640, 200), padding: '16px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><Title size={42} color={c}>{t}</Title><Row gap={24}><Mono size={48} color={C.gold}>{a}</Mono><Title size={40}>の 中に</Title><Mono size={48} color={C.gold}>{b}</Mono><Title size={40}>は あるか</Title></Row><Title size={54} color={c}>{r}</Title></Card></Pop>;
  return (
    <Center gap={36}>
      <Caps items={[[0, '探す 関数は、渡す 順番で 意味が 変わる', C.gold], [at(0.8), '見張りが 効かない', C.red]]} />
      {row(0, '正しい', '../page', '/', 'ある', GREEN)}
      {f >= at(0.3) ? row(at(0.3), '逆', '/', '../page', '無い', C.red) : <div style={{ height: 200 }} />}
      <Note>関数の 働きを 説明する ための 例で、WikkaWiki の 実際の コードでは ない</Note>
    </Center>
  );
};
const J4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Caps items={[[0, '名札に、役目を 書く', C.gold], [at(0.36), 'どちらを 先に 渡しても、間違えない', GREEN], [at(0.72), '書いていない 名札は、受け取らない', GREEN]]} />
      <Row gap={50}>
        <Pop d={at(0.12)}><Tag role="家の 人" name="花子さん" w={320} /></Pop>
        <Pop d={at(0.22)}><Tag role="入れない 人" name="しつこい 人" w={320} /></Pop>
        <Title size={90} color={C.fire}>→</Title>
        <Big size={150}>💂</Big>
        <Pop d={at(0.4)}><House name="花子さんの 家" visitor="🕵️" ok={false} note="しつこい 人は 入れない" w={560} /></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <CodePanel snippet={K.FIX} maxLines={13} steps={[{ lines: [], at: 0 }, { lines: [4], at: at(0.12) }, { lines: [15], at: at(0.52) }]} fontSize={25} width={1600} />
      <Caps items={[[at(0.12), '4　* の 後ろは、名前を 付けないと 渡せない', GREEN], [at(0.52), '15　持ち主は 自分、見せない 人は 相手', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Row gap={50}>
        <Pop><Phone who="🕵️ しつこい 人の 画面" owner="花子さんの 日記" text={GOOD.strangerSees} h={400} /></Pop>
        <Pop d={at(0.2)}><Card color={GREEN} style={{ ...box(760, 400), ...col, gap: 18 }}><Title size={42} color={C.dim}>日記が 相手に 見えたまま</Title><Title size={130} color={GREEN}>{GOOD.stillVisible} 人</Title><Title size={42} color={C.dim}>{REC.blockers} 人の うち</Title></Card></Pop>
      </Row>
      <Pop d={at(0.58)}><Card color={C.gold} style={{ ...box(1620), padding: '22px 20px', ...col, gap: 16 }}><Title size={42}>順番だけで 渡すと、エラーで 止まる</Title><Mono size={32} color={C.gold}>{REC.byOrder.error}</Mono></Card></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '32px 10px' };
  return (
    <Center gap={44}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>「整数か」を 確かめれば、気づける？</Title></Row>
      <Pop d={at(0.12)}><Card color={C.gold} style={{ ...box(1600), padding: '34px 10px', ...col, gap: 20 }}><Row gap={50}><Title size={50}>1 つ目は 整数か ✅</Title><Title size={50}>2 つ目は 整数か ✅</Title></Row><Title size={40} color={C.dim}>順番は、逆の まま</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.62)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　気づける</Title></Card></Pop>
        <Pop d={at(0.76)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　気づけない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const way = (d: number, t: string, n: number, c: string) => <Pop d={d}><Card color={c} style={{ ...box(780, 300), ...col, gap: 20 }}><Title size={44}>{t}</Title><Title size={110} color={c}>{n} 人</Title></Card></Pop>;
  return (
    <Center gap={36}>
      <Title size={54} color={C.red}>B　気づけない</Title>
      <Row gap={40}>
        {way(at(0.3), '整数かだけ 確かめる', REC.typed.stillVisible, C.red)}
        {way(at(0.42), '名前を 付けて 渡す', GOOD.stillVisible, GREEN)}
      </Row>
      <div style={{ height: 66 }}><Pop d={at(0.7)}><Title size={50} color={C.gold}>形は 同じでも、役目が 違う</Title></Pop></div>
      <Note>人数は、日記が 相手に 見えたままの 人（{REC.blockers} 人の うち）</Note>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  const side = (d: number, icon: string, t: string, r: string) => <Pop d={d}><Card color={GREEN} style={{ ...box(780, 400), ...col, gap: 26 }}><Big size={120}>{icon}</Big><Title size={44}>{t}</Title><Title size={52} color={GREEN}>{r}</Title></Card></Pop>;
  return (
    <Center gap={40}>
      <Title size={54} color={C.gold}>テストは、両側から</Title>
      <Row gap={40}>
        {side(at(0.22), '🕵️', '相手の 側で 開く', '見えない')}
        {side(at(0.56), '👩', '自分の 側で 開く', '閉め出されて いない')}
      </Row>
      <Note>ログインなしで 読める 日記は、ブロックだけでは 守れない。公開の 範囲も 見ておく</Note>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={GREEN} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}>似た 値を 2 つ 渡す 時は、<span style={{ color: GREEN }}>名前を 付ける</span></Title></Card></Pop>
      <Pop d={at(0.5)}><Card color={C.gold} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}>ブロックは、<span style={{ color: C.gold }}>相手の 側から</span> 見て 確かめる</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-683', '関数に 渡す 値の、順番の 間違い'], ['OWASP Top 10:2025 A01', 'アクセス制御の 不備'], ['ASVS V8.2.2', '見てよい 人だけに、データを 見せる']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="門番に渡す、2 枚の名札" />,
  j1: J1,
  j2: J2,
  j3: J3,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab148_two_cards" />,
  code: Code,
  swap: Swap,
  number: Num,
  test: Test,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  wikka: Wikka,
  wikka2: Wikka2,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j4: J4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab148_two_cards" at={useAt()} />,
};
