import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab165.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const LAB = 'lab165_cook_first';
const num = (n: number) => n.toLocaleString('en-US');
const plain = (s: string) => s.replace(/^\w+: /, '');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const Big: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 150 }) => <div style={{ fontSize: size, lineHeight: 1.1, textAlign: 'center', whiteSpace: 'nowrap' }}>{children}</div>;

/** from から to のフレームで a → b に増える数 */
const useCount = (from: number, to: number, a: number, b: number) => Math.round(interpolate(useCurrentFrame(), [from, to], [a, b], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

/** 予算の残り。減るほど赤くなる */
const Budget: React.FC<{ yen: number; w?: number }> = ({ yen, w = 1500 }) => {
  const c = yen === 0 ? C.red : yen < REC.budget / 2 ? C.gold : GREEN;
  return (
    <Card color={c} style={{ ...box(w), padding: '18px 34px' }}>
      <Row gap={30}>
        <Title size={40} color={C.dim}>今月の 予算</Title>
        <div style={{ flex: 1, height: 34, borderRadius: 17, background: IDLE, overflow: 'hidden' }}><div style={{ width: `${(yen / REC.budget) * 100}%`, height: '100%', background: c }} /></div>
        <div style={{ width: 280, textAlign: 'right' }}><Title size={56} color={c}>{num(yen)} 円</Title></div>
      </Row>
    </Card>
  );
};
/** カエルの声 50 本。n 本目まで断った印が付く */
const Frogs: React.FC<{ n: number; w?: number }> = ({ n, w = 76 }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `repeat(10, ${w}px)`, gap: 10 }}>{Array.from({ length: BAD.frogs }, (_, i) => <div key={i} style={{ width: w, height: w * 0.86, borderRadius: 10, background: i < n ? '#5b6072' : IDLE, ...col }}><Big size={w * 0.52}>{i < n ? '🐸' : ''}</Big></div>)}</div>
);
/** 受付の一覧 */
const Desk: React.FC<{ n: number; w?: number }> = ({ n, w = 640 }) => {
  const c = n === 0 ? C.red : GREEN;
  return (
    <Card color={c} style={{ ...box(w), padding: '0 0 26px', overflow: 'hidden' }}>
      <div style={{ background: c, padding: '10px 20px', marginBottom: 22 }}><Title size={34} color="#111">受付：声の 連絡</Title></div>
      <Title size={120} color={c}>{n} 件</Title>
    </Card>
  );
};
const IDLE = '#26304a';

const Hook = () => {
  const at = useAt();
  const n = useCount(at(0.36), at(0.56), 0, BAD.families);
  return (
    <Center gap={36}>
      <Row gap={60}>
        <div style={{ ...col, gap: 12 }}><Big size={180}>🏥</Big><Title size={42}>朝の 小児科</Title></div>
        <Desk n={BAD.desk} w={700} />
        <Pop d={at(0.34)}><Card color={C.gold} style={{ ...box(560, 270), ...col, gap: 16 }}><Title size={40} color={C.dim}>声を 送った 親</Title><Title size={120} color={C.gold}>{n} 人</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Card color={C.red} style={{ ...box(1500, 170), ...col }}><Row gap={36}><Big size={90}>🤒</Big><Title size={52}>「{REC.fever}」<span style={{ color: C.red }}> 届いていない</span></Title></Row></Card></Pop>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（小児科も 人も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const n = useCount(at(0.2), at(0.5), 0, BAD.frogs);
  return (
    <Center gap={44}>
      <Row gap={70}>
        <div style={{ ...col, gap: 16 }}><Big size={200}>🌙🐸</Big><Title size={46}>「{REC.frogText}」</Title></div>
        <Frogs n={n} />
      </Row>
      <Pop d={at(0.6)}><Card color={GREEN} style={{ ...box(1500, 170), ...col }}><Title size={62}>{BAD.frogs} 本とも、<span style={{ color: GREEN }}>正しく 断っていた</span></Title></Card></Pop>
    </Center>
  );
};
const S1 = () => {
  const at = useAt();
  const step = (d: number, icon: string, s: string, c: string) => <Pop d={d}><Card color={c} style={{ ...box(490, 400), padding: 14, ...col, gap: 34 }}><Big size={150}>{icon}</Big><Title size={42} color={c === C.line ? C.text : c}>{s}</Title></Card></Pop>;
  return (
    <Center gap={50}>
      <Title size={54} color={C.gold}>予約だけの レストラン</Title>
      <Row gap={40}>
        {step(at(0.24), '👨‍🍳🍝', '1. まず、作る', C.gold)}
        {step(at(0.5), '🙋‍♂️❓', '2.「ご予約は？」', C.line)}
        {step(at(0.7), '🗑️', '3. 断って、捨てる', C.red)}
      </Row>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  const n = useCount(at(0.08), at(0.42), 0, 50);
  const food = Math.ceil((50 - n) / 10);
  return (
    <Center gap={40}>
      <Row gap={60}>
        <div style={{ ...col, ...box(420), gap: 16 }}><Big size={170}>🕵️</Big><Title size={44}>断った <span style={{ color: C.gold }}>{n} 回</span></Title></div>
        <Card color={food ? C.fn : C.red} style={{ ...box(860, 330), padding: 14, ...col, gap: 26 }}><Title size={40} color={C.dim}>冷蔵庫</Title><div style={{ height: 130, ...col }}>{food ? <Big size={110}>{['🥩', '🐟', '🥬', '🍅', '🧀'].slice(0, food).join('')}</Big> : <Title size={90} color={C.red}>空っぽ</Title>}</div></Card>
      </Row>
      <Pop d={at(0.7)}><Card color={C.red} style={{ ...box(1360, 190), ...col }}><Row gap={36}><Big size={110}>👩</Big><Title size={50}>予約した 花子さんに、<span style={{ color: C.red }}>出す物が 無い</span></Title></Row></Card></Pop>
    </Center>
  );
};
const Form = () => {
  const at = useAt();
  const step = (d: number, icon: string, top: string, sub: string, c: string) => <Pop d={d}><Card color={c} style={{ ...box(470, 350), padding: 12, ...col, gap: 22 }}><Big size={120}>{icon}</Big><Title size={44} color={c === C.line ? C.text : c}>{top}</Title><Title size={30} color={C.dim}>{sub}</Title></Card></Pop>;
  return (
    <Center gap={36}>
      <Title size={52} color={C.gold}>小児科の「声の 連絡」</Title>
      <Row gap={24}>
        {step(at(0.16), '👩📱', '親が、声で 送る', '画面は、いつも「送りました」', C.line)}
        <Pop d={at(0.28)}><Title size={70} color={C.fire}>→</Title></Pop>
        {step(at(0.3), '🤖', 'AI が 文字に', `1 分 ${REC.price} 円`, C.gold)}
        <Pop d={at(0.42)}><Title size={70} color={C.fire}>→</Title></Pop>
        {step(at(0.44), '🏥📋', '受付の 一覧へ', '看護師さんが 読む', GREEN)}
      </Row>
      <Pop d={at(0.78)}><Budget yen={REC.budget} /></Pop>
      <Note>AI は、録音に 付けた 文を 返して、料金を 引くだけの 代役</Note>
    </Center>
  );
};
const Code = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.12) }, { lines: [8, 9], at: at(0.6) }]} fontSize={34} width={1640} />
      <Row gap={40}>
        <Pop d={at(0.32)}><Card color={C.gold} style={{ ...box(700, 150), padding: 8, ...col, gap: 8 }}><Title size={30} color={C.dim}>先：7 行目</Title><Title size={46} color={C.gold}>💰 お金が かかる</Title></Card></Pop>
        <Pop d={at(0.62)}><Card color={C.red} style={{ ...box(700, 150), padding: 8, ...col, gap: 8 }}><Title size={30} color={C.dim}>後：8 行目</Title><Title size={46} color={C.red}>登録の ある人か</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  const n = useCount(at(0.52), at(0.86), 0, BAD.refused);
  return (
    <Center gap={32}>
      <Row gap={50}>
        <div style={{ ...col, ...box(640), gap: 20 }}>
          <Row gap={20}><Big size={120}>🕵️</Big><Title size={40}>カゲロウさん<br /><span style={{ color: C.red }}>（登録 なし）</span></Title></Row>
          <Pop d={at(0.42)}><Card color={C.gold} style={{ ...box(620, 150), padding: 8, ...col, gap: 8 }}><Title size={38}>🐸 1 本 {BAD.minutes} 分 × {REC.price} 円</Title><Title size={52} color={C.gold}>= {BAD.minutes * REC.price} 円</Title></Card></Pop>
        </div>
        <Frogs n={n} />
      </Row>
      <Title size={46}>「{plain(BAD.frog)}」　<span style={{ color: GREEN }}>断った {n} 本</span></Title>
      <Budget yen={REC.budget - n * BAD.minutes * REC.price} />
    </Center>
  );
};
const Total = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={50}>
        <div style={{ ...col, ...box(480), gap: 16 }}><Big size={150}>🌅📱</Big><Title size={48}>{BAD.families} 人の 親が 送る</Title></div>
        <Pop d={at(0.3)}><Card color={C.red} style={{ ...box(560, 250), padding: 12, ...col, gap: 18 }}><Big size={90}>🤖💸</Big><Title size={34} color={C.red}>「{plain(BAD.hanako)}」</Title></Card></Pop>
        <Pop d={at(0.52)}><Desk n={BAD.desk} w={520} /></Pop>
      </Row>
      <Budget yen={BAD.left} />
      <Pop d={at(0.74)}><Title size={50}>親の 画面は、<span style={{ color: C.gold }}>「✔ 送りました」</span>のまま</Title></Pop>
    </Center>
  );
};
const Small = () => {
  const at = useAt();
  const S = REC.small;
  const cell = (d: number, top: string, s: string, sub: string) => <Pop d={d}><Card color={GREEN} style={{ ...box(540, 270), padding: 14, ...col, gap: 20 }}><Title size={36} color={C.dim}>{top}</Title><Title size={48} color={GREEN}>{s}</Title><Title size={30} color={C.dim}>{sub}</Title></Card></Pop>;
  return (
    <Center gap={44}>
      <Title size={56} color={C.gold}>作った 人は、気づかない</Title>
      <Row gap={36}>
        {cell(at(0.18), `ふつうの 1 か月（${S.days} 日）`, `✔ ${num(S.desk)} 件 載る`, `送った数も ${num(S.sent)} 件`)}
        {cell(at(0.44), '使った お金', `✔ ${num(S.spent)} 円`, `予算 ${num(REC.budget)} 円で 足りる`)}
        {cell(at(0.56), '登録の 無い人', '✔ 断る', `「${plain(S.other)}」`)}
      </Row>
      <Pop d={at(0.84)}><Card color={C.red} style={{ ...box(1690, 140), ...col }}><Title size={56}>結果は 正しい。違うのは、<span style={{ color: C.red }}>順番だけ</span></Title></Card></Pop>
    </Center>
  );
};
const Case: React.FC<{ id: string; name: string; cells: [string, string, string][]; ds: number[]; note: string }> = ({ id, name, cells, ds, note }) => (
  <Center gap={36}>
    <Pop><Card color={C.fire} style={{ ...box(1660, 210), ...col, gap: 18 }}><Mono size={60} color={C.gold}>{id}</Mono><Title size={42}>{name}</Title></Card></Pop>
    <Row gap={50}>{cells.map(([top, s, c], i) => <Pop key={s} d={ds[i]}><Card color={c} style={{ ...box(520, 260), padding: '20px 14px', ...col, gap: 20 }}><Big size={96}>{top}</Big><Title size={36} color={c === C.line ? C.text : c}>{s}</Title></Card></Pop>)}</Row>
    <Note>{note}</Note>
  </Center>
);
const OpenClaw = () => {
  const at = useAt();
  return <Case id="CVE-2026-41331 ／ 41374" name="OpenClaw（AI の 助手。Telegram と Discord の 音声）" ds={[at(0.36), at(0.56), at(0.8)]} note="NVD に 載っている CVSS 3.1 は、どちらも 5.3（VulnCheck が 付けた 値）。2026.3.31 で 直っている" cells={[['🎙️', '知らない人の 音声が 届く', C.line], ['🤖', '確かめる 前に、文字に', C.gold], ['💸', '料金が かかる', C.red]]} />;
};
const Spamd = () => {
  const at = useAt();
  return <Case id="CVE-2026-138548" name="Apache SpamAssassin の「spamd」（迷惑メールを 見分ける 係）" ds={[at(0.38), at(0.64), at(0.84)]} note="NVD に 載っている CVSS 3.1 は 7.5（CISA が 付けた 値）。4.0.3 で 直っている" cells={[['📋', 'つないでよい 相手の 表', C.line], ['🔌', '表に いない 相手が つなぐ', C.gold], ['🛑', '止められる', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={50}>
        <Card color={GREEN} style={{ ...box(700, 380), ...col, gap: 28 }}><Big size={150}>🚪🙋‍♀️</Big><Title size={48}>1. 入口で「ご予約は？」</Title><Pop d={at(0.42)}><Title size={44} color={GREEN}>聞くのは、ただ</Title></Pop></Card>
        <Pop d={at(0.66)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.68)}><Card color={C.gold} style={{ ...box(700, 380), ...col, gap: 28 }}><Big size={150}>👨‍🍳🍝</Big><Title size={48}>2. それから、作る</Title><Title size={44} color={C.gold}>高いのは、こちら</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7, 8], at: at(0.24) }, { lines: [9], at: at(0.58) }]} fontSize={34} width={1640} />
      <Row gap={40}>
        <Pop d={at(0.28)}><Card color={GREEN} style={{ ...box(700, 150), padding: 8, ...col, gap: 8 }}><Title size={30} color={C.dim}>先：7 行目</Title><Title size={46} color={GREEN}>登録の ある人か</Title></Card></Pop>
        <Pop d={at(0.6)}><Card color={C.gold} style={{ ...box(700, 150), padding: 8, ...col, gap: 8 }}><Title size={30} color={C.dim}>後：9 行目</Title><Title size={46} color={C.gold}>💰 お金が かかる</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  const n = useCount(at(0.08), at(0.36), 0, GOOD.refused);
  const d = useCount(at(0.68), at(0.88), 0, GOOD.desk);
  return (
    <Center gap={34}>
      <Row gap={60}>
        <div style={{ ...col, gap: 18 }}><Frogs n={n} w={70} /><Title size={42}>断った <span style={{ color: GREEN }}>{n} 本</span></Title></div>
        <Pop d={at(0.66)}><Desk n={Math.max(d, 1)} w={640} /></Pop>
      </Row>
      <Budget yen={GOOD.left} />
      <Pop d={at(0.42)}><Title size={50}>カエルの 声に 使った お金　<span style={{ color: GREEN }}>{GOOD.spent} 円</span></Title></Pop>
    </Center>
  );
};
const Flow: React.FC<{ items: [string, string][]; size?: number }> = ({ items, size = 42 }) => (
  <Row gap={20}>{items.map(([s, c], i) => <Row key={s} gap={20}>{i ? <Title size={50} color={C.fire}>→</Title> : null}<div style={{ border: `4px solid ${c}`, borderRadius: 16, padding: '14px 26px' }}><Title size={size} color={c}>{s}</Title></div></Row>)}</Row>
);
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '26px 10px' };
  return (
    <Center gap={30}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>予算は、守れる？</Title></Row>
      <Pop d={at(0.06)}><Card style={{ ...box(1640), padding: '22px 30px' }}><Title size={46}>🕵️ <span style={{ color: C.gold }}>登録を 済ませて</span>、また 🐸 {REC.limitAfter.frogs} 本（1 本 {REC.limitAfter.minutes} 分）</Title></Card></Pop>
      <Pop d={at(0.32)}><Card color={C.gold} style={{ ...box(1640), padding: '26px 30px', ...col, gap: 26 }}>
        <Title size={44}>足した 確かめ：<span style={{ color: C.gold }}>1 本 3 分、1 日 5 本まで</span></Title>
        <Pop d={at(0.54)}><Flow items={[['登録', C.text], ['🤖 AI', C.fn], ['3 分・5 本', C.gold]]} /></Pop>
      </Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.78)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　守れる</Title></Card></Pop>
        <Pop d={at(0.87)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　守れない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const side = (flow: [string, string][], r: typeof REC.limitAfter, c: string, d: number) => (
    <Card color={c} style={{ ...box(1640), padding: '22px 30px', ...col, gap: 20 }}>
      <Flow items={flow} size={38} />
      <Pop d={d}><Title size={44}>断った {r.refused} 本　使った <span style={{ color: c }}>{num(r.spent)} 円</span>　受付 <span style={{ color: c }}>{r.desk} 件</span></Title></Pop>
    </Card>
  );
  return (
    <Center gap={36}>
      <Title size={56} color={C.red}>B　守れない</Title>
      <Pop d={at(0.1)}>{side([['登録', C.text], ['🤖 AI', C.fn], ['3 分・5 本', C.red]], REC.limitAfter, C.red, at(0.2))}</Pop>
      <Pop d={at(0.46)}>{side([['登録', C.text], ['3 分・5 本', GREEN], ['🤖 AI', C.fn]], REC.limitBefore, GREEN, at(0.64))}</Pop>
      <Title size={38} color={C.dim}>「{plain(REC.limitBefore.frog)}」</Title>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={56} color={GREEN}>安い 確かめが 先、高い 仕事は 最後</Title>
      <Pop d={at(0.2)}><Flow size={48} items={[['登録', GREEN], ['長さ・本数', GREEN], ['予算', GREEN], ['🤖 AI', C.gold]]} /></Pop>
      <Pop d={at(0.52)}><Budget yen={REC.budget / 2} /></Pop>
      <Pop d={at(0.62)}><Title size={50}>🔔 半分に なったら、<span style={{ color: C.gold }}>人に 知らせる</span></Title></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.1)}><Card color={C.gold} style={{ ...box(1640), padding: '40px 20px' }}><Title size={54}>正しく 断っても、<span style={{ color: C.gold }}>その前に 使った お金は、戻らない</span></Title></Card></Pop>
      <Pop d={at(0.6)}><Card color={GREEN} style={{ ...box(1640), padding: '40px 20px' }}><Title size={64}>断るなら、<span style={{ color: GREEN }}>使う 前に</span></Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-408', '確かめる 前に、高くつく 仕事をする'], ['ASVS V2.4.1', 'お金の かかる 機能を、使い過ぎから 守る']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="作ってから、予約を見る料理人" />,
  s1: S1,
  s2: S2,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub={`labs/${LAB}`} />,
  form: Form,
  code: Code,
  run: Run,
  total: Total,
  small: Small,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  openclaw: OpenClaw,
  spamd: Spamd,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  s4: S4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab={LAB} at={useAt()} />,
};
