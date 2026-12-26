import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab166.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const LAB = 'lab166_polite_goat';
const IDLE = '#26304a';
const num = (n: number) => n.toLocaleString('en-US');
const plain = (s: string | number) => String(s).replace(/^\w+: /, '');
/** 191,430,000 → 1 億 9,143 万円 */
const oku = (n: number) => (n === 0 ? '0 円' : `${Math.floor(n / 1e8)} 億 ${num((n % 1e8) / 1e4)} 万円`);

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const Big: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 150 }) => <div style={{ fontSize: size, lineHeight: 1.1, textAlign: 'center', whiteSpace: 'nowrap' }}>{children}</div>;

/** from から to のフレームで a → b に変わる数 */
const useCount = (from: number, to: number, a: number, b: number) => Math.round(interpolate(useCurrentFrame(), [from, to], [a, b], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

/** 240 の口座。n 番目まで空になった（または守られた）印が付く */
const Accounts: React.FC<{ n: number; c: string; w?: number }> = ({ n, c, w = 34 }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `repeat(24, ${w}px)`, gap: 7 }}>{Array.from({ length: BAD.people }, (_, i) => <div key={i} style={{ width: w, height: w * 0.8, borderRadius: 6, background: i < n ? c : IDLE }} />)}</div>
);
/** スマホの残高の画面 */
const Phone: React.FC<{ yen: number; w?: number }> = ({ yen, w = 560 }) => {
  const c = yen === 0 ? C.red : GREEN;
  return (
    <Card color={c} style={{ ...box(w), padding: '0 0 28px', overflow: 'hidden' }}>
      <div style={{ background: c, padding: '10px 20px', marginBottom: 24 }}><Title size={34} color="#111">花子さんの 残高</Title></div>
      <Title size={92} color={c}>{num(yen)} 円</Title>
    </Card>
  );
};
/** 紙の張り紙 */
const Poster: React.FC<{ head: string; items: string[]; c: string; w?: number; size?: number }> = ({ head, items, c, w = 560, size = 46 }) => (
  <div style={{ ...box(w), ...col, background: '#fff8e7', border: `10px solid ${c}`, borderRadius: 12, padding: '26px 20px', gap: 16, boxShadow: '0 24px 60px #0008' }}>
    <Title size={size + 6} color={c}>{head}</Title>
    {items.map((s) => <Title key={s} size={size} color="#222">{s}</Title>)}
  </div>
);
/** アプリの機能 1 つ */
const Feature: React.FC<{ icon: string; name: string; c: string; mark?: string; w?: number; h?: number }> = ({ icon, name, c, mark, w = 250, h = 230 }) => (
  <Card color={c} style={{ ...box(w, h), padding: 10, ...col, gap: 12 }}><Big size={76}>{icon}</Big><Title size={34}>{name}</Title>{mark ? <Title size={32} color={c}>{mark}</Title> : null}</Card>
);
const LOOK: [string, string][] = [['👀', '残高'], ['📜', '明細']];
const DENY: [string, string][] = [['💸', '振り込み'], ['🏧', '引き出し'], ['📈', '限度額'], ['🚪', '解約']];

const Hook = () => {
  const at = useAt();
  const yen = useCount(at(0.34), at(0.46), BAD.hanakoBefore, BAD.hanako);
  return (
    <Center gap={40}>
      <Row gap={70}>
        <div style={{ ...col, gap: 14 }}><Big size={170}>👩📱</Big><Title size={42}>「<span style={{ color: C.gold }}>見るだけ</span>」で 見せた</Title></div>
        <Phone yen={yen} w={660} />
      </Row>
      <Pop d={at(0.56)}><Card color={C.red} style={{ ...box(1500, 220), ...col, gap: 18 }}><Title size={44} color={C.dim}>{BAD.empty} 人の 口座から</Title><Title size={92} color={C.red}>{oku(BAD.lost)}</Title></Card></Pop>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（銀行も 人も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={50}>
        <div style={{ ...col, gap: 12 }}><Big size={170}>🕵️</Big><Title size={40}>「見るだけ」の 人</Title></div>
        <Pop d={at(0.12)}><Feature icon="💸" name="振り込み" c={GREEN} mark="✔ 断った" w={400} h={320} /></Pop>
        <Pop d={at(0.34)}><Feature icon="🏧" name="引き出し" c={GREEN} mark="✔ 断った" w={400} h={320} /></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={90} color={C.gold}>では、どうやって？</Title></Pop>
    </Center>
  );
};
const S1 = () => {
  const at = useAt();
  const turn = (d: number, icon: string) => <Pop d={d}><Card color={GREEN} style={{ ...box(250, 260), padding: 12, ...col, gap: 16 }}><Big size={120}>{icon}</Big><Title size={38} color={GREEN}>帰った</Title></Card></Pop>;
  return (
    <Center gap={50}>
      <Row gap={60}>
        <Big size={210}>💐🏠</Big>
        <Pop d={at(0.14)}><Poster head="お断り" items={['犬・猫・カラス']} c="#d62246" w={620} size={64} /></Pop>
      </Row>
      <Row gap={40}>{turn(at(0.58), '🐕')}{turn(at(0.66), '🐈')}{turn(at(0.74), '🐦‍⬛')}</Row>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  const n = useCount(at(0.72), at(0.92), 5, 0);
  return (
    <Center gap={46}>
      <Row gap={60}>
        <Big size={260}>🐐</Big>
        <Pop d={at(0.2)}><Poster head="お断り" items={['犬・猫・カラス']} c="#d62246" w={620} size={64} /></Pop>
      </Row>
      <Pop d={at(0.42)}><Title size={60}>「<span style={{ color: C.gold }}>ヤギ</span>、とは 書いてない」</Title></Pop>
      <Pop d={at(0.62)}><Card color={n ? C.line : C.red} style={{ ...box(1100, 190), ...col }}>{n ? <Big size={110}>{['🌷', '🌹', '🌻', '💐', '🌼'].slice(0, n).join('')}</Big> : <Title size={64} color={C.red}>花は、全部 食べられた</Title>}</Card></Pop>
    </Center>
  );
};
const Form = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={52} color={C.gold}>銀行の アプリの「見るだけ」</Title>
      <Row gap={50}>
        <Pop d={at(0.38)}><Card color={GREEN} style={{ padding: '24px 26px', ...col, gap: 22 }}><Title size={42} color={GREEN}>見てよい</Title><Row gap={20}>{LOOK.map(([i, s]) => <Feature key={s} icon={i} name={s} c={GREEN} w={220} />)}</Row></Card></Pop>
        <Pop d={at(0.56)}><Card color={C.red} style={{ padding: '24px 26px', ...col, gap: 22 }}><Title size={42} color={C.red}>だめ</Title><Row gap={20}>{DENY.map(([i, s]) => <Feature key={s} icon={i} name={s} c={C.red} w={220} />)}</Row></Card></Pop>
      </Row>
      <Pop d={at(0.12)}><Title size={42}>👩 花子さん　→　🕵️ 家計の 相談員・カゲロウさん</Title></Pop>
    </Center>
  );
};
const CodeTags: React.FC<{ a: [string, string, string]; b: [string, string, string]; da: number; db: number }> = ({ a, b, da, db }) => (
  <Row gap={40}>
    {[a, b].map(([k, s, c], i) => <Pop key={k} d={i ? db : da}><Card color={c} style={{ ...box(790, 150), padding: 8, ...col, gap: 8 }}><Title size={30} color={C.dim}>{k}</Title><Title size={44} color={c}>{s}</Title></Card></Pop>)}
  </Row>
);
const Code = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.14) }, { lines: [9, 10], at: at(0.5) }]} fontSize={34} width={1680} />
      <CodeTags a={['張り紙：5 行目', '🚫 させないこと、4 つ', C.red]} b={['確かめ：9 行目', '4 つに あれば、断る', C.gold]} da={at(0.18)} db={at(0.54)} />
    </Center>
  );
};
const Later = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={50} color={C.dim}>アプリの 機能</Title>
      <Row gap={22}>
        {[...LOOK, ...DENY].map(([i, s]) => <Feature key={s} icon={i} name={s} c={C.line} w={220} />)}
        <Pop d={at(0.6)}><Feature icon="📅💸" name="予約振込" c={C.gold} mark="新しい！" w={270} h={270} /></Pop>
      </Row>
      <Pop d={at(0.8)}><Row gap={40}><Poster head="お断り" items={['振り込み・引き出し・限度額・解約']} c="#d62246" w={900} size={46} /><Title size={46} color={C.red}>← そのまま</Title></Row></Pop>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  const step = (d: number, icon: string, s: string, res: string, c: string) => <Pop d={d}><Card color={c} style={{ ...box(780, 270), padding: 14, ...col, gap: 20 }}><Row gap={24}><Big size={90}>{icon}</Big><Title size={50}>{s}</Title></Row><Title size={36} color={c}>{res}</Title></Card></Pop>;
  return (
    <Center gap={26}>
      <Row gap={30}><Big size={90}>🕵️</Big><Title size={46}>カゲロウさん（見るだけ）→ 花子さんの 口座</Title></Row>
      <Row gap={40}>
        {step(at(0.3), '💸', '振り込み', plain(REC.small.refusals.send), GREEN)}
        {step(at(0.5), '📅', '予約振込', `「${plain(BAD.first)}」`, C.red)}
      </Row>
      <Pop d={at(0.72)}><Card color={C.red} style={{ ...box(1600, 130), ...col }}><Title size={52}>{num(BAD.hanakoBefore / 10000)} 万円　→　あて先：<span style={{ color: C.red }}>カゲロウさん</span></Title></Card></Pop>
    </Center>
  );
};
const Total = () => {
  const at = useAt();
  const n = useCount(at(0.58), at(0.86), 0, BAD.empty);
  return (
    <Center gap={36}>
      <Pop d={at(0.42)}><Title size={56}>🌅 朝 6 時、<span style={{ color: C.gold }}>予約が 動く</span></Title></Pop>
      <Accounts n={n} c={C.red} w={48} />
      <Title size={56}>0 円に なった 口座　<span style={{ color: C.red }}>{n} ／ {BAD.people}</span></Title>
    </Center>
  );
};
const Small = () => {
  const at = useAt();
  const S = REC.small;
  const cell = (d: number, top: string, s: string, sub: string) => <Pop d={d}><Card color={GREEN} style={{ ...box(540, 270), padding: 14, ...col, gap: 20 }}><Title size={36} color={C.dim}>{top}</Title><Title size={50} color={GREEN}>{s}</Title><Title size={30} color={C.dim}>{sub}</Title></Card></Pop>;
  return (
    <Center gap={44}>
      <Title size={56} color={C.gold}>作った 人は、気づかない</Title>
      <Row gap={36}>
        {cell(at(0.18), '禁止した 4 つ', `✔ ${S.refused} つとも 断る`, '振り込み・引き出し・限度額・解約')}
        {cell(at(0.46), `見るだけの 1 か月（${S.days} 日）`, `✔ ${num(S.looks)} 回 見られる`, `試した数も ${num(S.asked)} 回`)}
        {cell(at(0.72), '知らない 人', '✔ 断る', `「${plain(S.stranger)}」`)}
      </Row>
      <Pop d={at(0.86)}><Card color={C.red} style={{ ...box(1690, 140), ...col }}><Title size={56}>張り紙に <span style={{ color: C.red }}>無いものは、試していない</span></Title></Card></Pop>
    </Center>
  );
};
const Case: React.FC<{ id: string; name: string; cells: [React.ReactNode, string, string][]; ds: number[]; note: string }> = ({ id, name, cells, ds, note }) => (
  <Center gap={36}>
    <Pop><Card color={C.fire} style={{ ...box(1660, 210), ...col, gap: 18 }}><Mono size={60} color={C.gold}>{id}</Mono><Title size={42}>{name}</Title></Card></Pop>
    <Row gap={50}>{cells.map(([top, s, c], i) => <Pop key={s} d={ds[i]}><Card color={c} style={{ ...box(520, 260), padding: '20px 14px', ...col, gap: 24 }}><div style={{ height: 100, ...col }}>{top}</div><Title size={36} color={c === C.line ? C.text : c}>{s}</Title></Card></Pop>)}</Row>
    <Note>{note}</Note>
  </Center>
);
const Rowboat = () => {
  const at = useAt();
  return <Case id="CVE-2026-158948" name="Rowboat（AI の 助手）" ds={[at(0.26), at(0.44), at(0.76)]} note="NVD に 載っている CVSS 3.1 は 7.5（VulnCheck が 付けた 値）。0.7.0 で 直っている" cells={[[<Mono size={56}>{'&&  ;  |'}</Mono>, '区切る 記号の 一覧', C.line], [<Mono size={90} color={C.gold}>{'&'}</Mono>, 'これが、無かった', C.gold], [<Big size={96}>🤖💥</Big>, '別の 命令も 動く', C.red]]} />;
};
const OpenClaw = () => {
  const at = useAt();
  return <Case id="CVE-2026-101884" name="OpenClaw の Windows 版の 部品" ds={[at(0.26), at(0.5), at(0.82)]} note="NVD に 載っている CVSS 3.1 は 7.5（VulnCheck が 付けた 値）。2026.7.1 で 直っている" cells={[[<Big size={96}>📋🚫</Big>, '危ない 設定の 名前の 一覧', C.line], [<Mono size={36} color={C.gold}>{'GIT_CONFIG_*\nJAVA_TOOL_OPTIONS'}</Mono>, 'もれていた 名前', C.gold], [<Big size={96}>🖥️💥</Big>, '乗っ取られる おそれ', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  const no = (d: number, icon: string) => <Pop d={d}><Card color={GREEN} style={{ ...box(270, 250), padding: 12, ...col, gap: 16 }}><Big size={120}>{icon}</Big><Title size={38} color={GREEN}>入れない</Title></Card></Pop>;
  return (
    <Center gap={50}>
      <Row gap={60}><Big size={210}>💐🏠</Big><Pop d={at(0.24)}><Poster head="人だけ、どうぞ" items={['🧑 👩 👴']} c="#15803d" w={680} size={70} /></Pop></Row>
      <Row gap={40}>{no(at(0.44), '🐐')}{no(at(0.52), '🐻')}{no(at(0.62), '❓')}</Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.2) }, { lines: [9, 10], at: at(0.6) }]} fontSize={34} width={1680} />
      <CodeTags a={['張り紙：5 行目', '👀 してよいこと、2 つ', GREEN]} b={['確かめ：9 行目', '2 つに 無ければ、断る', C.gold]} da={at(0.24)} db={at(0.64)} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  const n = useCount(at(0.1), at(0.42), 0, GOOD.refused);
  return (
    <Center gap={34}>
      <Accounts n={n} c={GREEN} w={44} />
      <Title size={52}>予約振込を 断った　<span style={{ color: GREEN }}>{n} ／ {GOOD.people}</span></Title>
      <Row gap={40}>
        <Pop d={at(0.52)}><Card color={GREEN} style={{ ...box(760, 200), ...col, gap: 14 }}><Title size={36} color={C.dim}>消えた お金</Title><Title size={80} color={GREEN}>{oku(GOOD.lost)}</Title></Card></Pop>
        <Pop d={at(0.7)}><Card color={GREEN} style={{ ...box(760, 200), ...col, gap: 14 }}><Title size={36} color={C.dim}>残高を 見る（1 か月）</Title><Title size={64} color={GREEN}>✔ {num(REC.smallGood.looks)} 回</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '26px 10px' };
  return (
    <Center gap={34}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>書き足せば、安全？</Title></Row>
      <Pop d={at(0.24)}><Row gap={20}><Poster head="お断り" items={['振り込み・引き出し・限度額・解約']} c="#d62246" w={960} size={48} /><Pop d={at(0.38)}><div style={{ background: '#ffd23f', borderRadius: 12, padding: '34px 30px', transform: 'rotate(3deg)' }}><Title size={56} color="#222">＋ 予約振込</Title></div></Pop></Row></Pop>
      <Pop d={at(0.54)}><Title size={48}>📅 予約振込　<span style={{ color: GREEN }}>✔ {REC.patched.refused} 回とも 断った</span></Title></Pop>
      <Row gap={40}>
        <Pop d={at(0.76)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.86)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const side = (head: string, r: typeof REC.patchedNext | typeof REC.solutionNext, c: string) => (
    <Card color={c} style={{ ...box(810, 330), padding: '22px 20px', ...col, gap: 22 }}>
      <Title size={40} color={C.dim}>{head}</Title>
      <Title size={46}>チャージを 断った <span style={{ color: c }}>{r.refused} 回</span></Title>
      <Title size={62} color={c}>消えた {oku(r.lost)}</Title>
    </Card>
  );
  return (
    <Center gap={40}>
      <Title size={56} color={C.red}>B　まだ 危ない</Title>
      <Pop d={at(0.12)}><Card color={C.gold} style={{ ...box(1660), padding: '22px 20px' }}><Title size={48}>次の 月の 新機能：<span style={{ color: C.gold }}>📱 スマホ決済に チャージ</span></Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.42)}>{side('🚫 禁止の 一覧（書き足した）', REC.patchedNext, C.red)}</Pop>
        <Pop d={at(0.68)}>{side('👀 してよいことの 一覧', REC.solutionNext, GREEN)}</Pop>
      </Row>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  const side = (icon: string, head: string, s: string, sub: string, c: string) => <Card color={c} style={{ ...box(790, 400), padding: 16, ...col, gap: 24 }}><Title size={42} color={C.dim}>{head}</Title><Big size={120}>{icon}</Big><Title size={50} color={c}>{s}</Title><Title size={36}>{sub}</Title></Card>;
  return (
    <Center gap={44}>
      <Title size={56} color={C.gold}>一覧に 書き忘れたら？</Title>
      <Row gap={40}>
        <Pop d={at(0.2)}>{side('🔓🤫', '禁止の 一覧', 'だまって 開く', 'エラーは 出ない', C.red)}</Pop>
        <Pop d={at(0.44)}>{side('🔒🙋', '許す 一覧', '「使えません」', '使おうとした 人が 気づく', GREEN)}</Pop>
      </Row>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.1)}><Card color={C.red} style={{ ...box(1640), padding: '40px 20px' }}><Title size={60}>だめなものは、<span style={{ color: C.red }}>数え切れない</span></Title></Card></Pop>
      <Pop d={at(0.48)}><Card color={GREEN} style={{ ...box(1640), padding: '40px 20px' }}><Title size={60}>よいものだけを 書いて、<span style={{ color: GREEN }}>残りは 全部 断る</span></Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-184', '禁止の 一覧に、書きもれが ある'], ['ASVS V8.2.1', '機能を 使えるのは、許した 人だけ'], ['ASVS V2.2.1', '入力は、よいものの 一覧で 確かめる']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="お断りの張り紙に、無いヤギ" />,
  s1: S1,
  s2: S2,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub={`labs/${LAB}`} />,
  form: Form,
  code: Code,
  later: Later,
  run: Run,
  total: Total,
  small: Small,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  rowboat: Rowboat,
  openclaw: OpenClaw,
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
