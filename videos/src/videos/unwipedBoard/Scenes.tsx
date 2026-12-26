import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab151.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const num = (n: number) => n.toLocaleString('en-US');
const TARO_NO = String(BAD.near[0][1]);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const ramp = (f: number, a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], clamp);
const Big: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 150 }) => <div style={{ fontSize: size, lineHeight: 1.1, textAlign: 'center' }}>{children}</div>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 48 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: size * 1.45 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** 黒板。write は字が書かれるフレーム（無ければ、はじめから書いてある）。wipe は、ふくフレーム */
const Board: React.FC<{ text: string; write?: number; wipe?: number; color?: string; w?: number; h?: number }> = ({ text, write, wipe, color = '#f4f4f6', w = 700, h = 330 }) => {
  const f = useCurrentFrame();
  const shown = write === undefined ? 1 : ramp(f, write, 18);
  const gone = wipe === undefined ? 0 : ramp(f, wipe, 18);
  return (
    <div style={{ position: 'relative', width: w, height: h, boxSizing: 'border-box', background: '#1f4a3a', border: '14px solid #8a5a34', borderRadius: 12, boxShadow: '0 24px 60px #0008', ...col, gap: 14 }}>
      <Title size={34} color="#b9d8c9">送り先の 口座</Title>
      <div style={{ height: 120, clipPath: `inset(0 ${(1 - shown) * 100}% 0 ${gone * 100}%)` }}><Mono size={w < 600 ? 72 : 92} color={color}>{text}</Mono></div>
      {wipe !== undefined && gone > 0 && gone < 1 ? <div style={{ position: 'absolute', left: 30 + gone * (w - 190), top: h / 2 - 20, fontSize: 90 }}>🧽</div> : null}
    </div>
  );
};
/** 事務室：書く係 → 黒板 → 送る係 */
const Office: React.FC<{ who: string; pay: string; whoColor?: string; writer: React.ReactNode; sender: React.ReactNode; board: React.ReactNode; sd: number; wd?: number }> = ({ who, pay, whoColor = C.gold, writer, sender, board, sd, wd = 0 }) => (
  <div style={{ ...col, gap: 26 }}>
    <div style={{ background: '#ffffff12', borderRadius: 14, padding: '12px 40px' }}><Title size={46} color={whoColor}>今の番：{who}　{pay} 円</Title></div>
    <Row gap={44}>
      <div style={{ ...col, width: 440, gap: 12 }}><Big size={120}>🧑‍🏫</Big><Title size={40}>書く係</Title><div style={{ height: 112 }}><Pop d={wd}><Title size={38} color={C.gold}>{writer}</Title></Pop></div></div>
      {board}
      <div style={{ ...col, width: 440, gap: 12 }}><Big size={120}>👩‍💼</Big><Title size={40}>送る係</Title><div style={{ height: 112 }}><Pop d={sd}><Title size={38}>{sender}</Title></Pop></div></div>
    </Row>
  </div>
);

const Hook = () => {
  const at = useAt();
  const row = (d: number, from: string, yen: number, c: string) => (
    <Pop d={d}><div style={{ width: 900, boxSizing: 'border-box', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: `${c}22`, border: `3px solid ${c}`, borderRadius: 14, padding: '20px 30px' }}><Title size={44}>{from}の 給料</Title><Title size={56} color={c}>＋{num(yen)} 円</Title></div></Pop>
  );
  return (
    <Center gap={34}>
      <Caps size={56} items={[[0, '花子さんの 給料が、届かない', C.text], [at(0.42), '太郎さんの 口座に 入って いた', C.red]]} />
      <Row gap={50}>
        <Pop><Card style={{ ...box(560, 480), ...col, gap: 24 }}><Big size={130}>👩</Big><Title size={46}>花子さんに 届いた 額</Title><Title size={84} color={C.red}>0 円</Title></Card></Pop>
        <Pop d={at(0.3)}><Card color={C.red} style={{ ...box(1000, 480), ...col, gap: 26 }}><Row gap={24}><Big size={80}>👨</Big><Title size={46}>太郎さんの 口座　<Mono size={44} color={C.dim}>{TARO_NO}</Mono></Title></Row>{row(at(0.32), '太郎', REC.taroPay, GREEN)}{row(at(0.46), '花子', REC.hanakoPay, C.red)}</Card></Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（会社も 口座も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={40}>
      <Pop><Card color={C.red} style={{ ...box(1560, 330), ...col, gap: 10 }}><Title size={44} color={C.dim}>他人の 口座に 入った 給料（{REC.staff} 人の うち）</Title><Title size={130} color={C.red}>{Math.round(ramp(f, at(0.12), 26) * BAD.wrong)} 人分</Title><Title size={46} color={C.gold}>合わせて {num(BAD.wrongYen)} 円</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.6)}><Card color={GREEN} style={{ ...box(760, 240), ...col, gap: 18 }}><Title size={42} color={C.dim}>送った 人数</Title><Title size={56}>{BAD.sent} 人　<span style={{ color: GREEN }}>✔ 名簿と 同じ</span></Title></Card></Pop>
        <Pop d={at(0.76)}><Card color={GREEN} style={{ ...box(760, 240), ...col, gap: 18 }}><Title size={42} color={C.dim}>送った 合計（円）</Title><Title size={56}>{num(BAD.total)}　<span style={{ color: GREEN }}>✔ 同じ</span></Title></Card></Pop>
      </Row>
      <Note>数を 合わせる 点検では、見つからない</Note>
    </Center>
  );
};
const J1 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '給料日の 事務室', C.gold], [at(0.26), '書く係が、1 人分の 口座を 書く', C.gold], [at(0.58), '送る係は、黒板を 見て 送る', GREEN]]} />
      <Office who="太郎さん" pay={num(REC.taroPay)} writer={<>太郎さんの<br />口座を 書く</>} wd={at(0.26)} sender={<span style={{ color: GREEN }}>太郎さんの 口座へ<br />送った ✔</span>} sd={at(0.74)} board={<Board text={TARO_NO} write={at(0.34)} />} />
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '次は、花子さんの 番', C.gold], [at(0.24), '口座の 登録が、まだ 無い', C.gold], [at(0.62), '書く ものが 無い。だから、何も 書かない', C.red]]} />
      <Office who="花子さん" pay={num(REC.hanakoPay)} writer={<>口座が 無い<br />→ 何も しない</>} wd={at(0.62)} sender={<span style={{ color: C.dim }}>待っている</span>} sd={0} board={<Board text={TARO_NO} />} />
    </Center>
  );
};
const J3 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '黒板には、太郎さんの 口座が 残って いる', C.red], [at(0.56), '花子さんの 給料が、太郎さんへ', C.red]]} />
      <Office who="花子さん" pay={num(REC.hanakoPay)} writer={<>何も<br />して いない</>} sender={<span style={{ color: C.red }}>太郎さんの 口座へ<br />送った ✘</span>} sd={at(0.62)} board={<Board text={TARO_NO} color={C.red} />} />
    </Center>
  );
};
const Code = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [7], at: 0 }, { lines: [8], at: at(0.27) }, { lines: [9], at: at(0.52) }, { lines: [10], at: at(0.74) }]} fontSize={34} width={1720} />
      <Caps items={[[0, '7　名簿の 人を、1 人ずつ', GREEN], [at(0.27), '8　口座の 登録が あるか', GREEN], [at(0.52), '9　あれば、黒板（account）に 書く', GREEN], [at(0.74), '10　黒板を 見て、一覧に 足す', C.gold]]} />
    </Center>
  );
};
const None = () => {
  const at = useAt();
  const lane = (d: number, icon: string, t: string, mid: React.ReactNode, end: React.ReactNode, c: string) => (
    <Pop d={d}><Card color={c} style={{ width: 1640, height: 200, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, width: 430 }}><Big size={86}>{icon}</Big><Title size={44} color={c}>{t}</Title></div>
      <div style={{ width: 560 }}>{mid}</div><div style={{ width: 520 }}>{end}</div>
    </Card></Pop>
  );
  return (
    <Center gap={34}>
      <Caps items={[[0, '登録が 無い 時は、どうするか', C.gold], [at(0.3), 'どこにも、書いて いない', C.red], [at(0.62), '10 行目は、前の 人の 口座を 使う', C.red]]} />
      {lane(0, '👨', '登録が ある', <Title size={40}>9 行目で 書く</Title>, <Title size={40} color={GREEN}>本人の 口座</Title>, GREEN)}
      {lane(at(0.1), '👩', '登録が 無い', <Pop d={at(0.3)}><div style={{ border: `4px dashed ${C.red}`, borderRadius: 12, padding: '18px 10px' }}><Title size={40} color={C.red}>（何も 書いて いない）</Title></div></Pop>, <Pop d={at(0.62)}><Title size={40} color={C.red}>前の 人の 口座</Title></Pop>, C.red)}
      <Note>Python の 変数は、繰り返しが 次の 人に 進んでも、消えない</Note>
    </Center>
  );
};
const Small = () => {
  const at = useAt();
  const card = (d: number, icon: string, t: string, said: React.ReactNode, c: string) => (
    <Pop d={d}><Card color={c} style={{ ...box(780, 400), padding: '20px 16px', ...col, gap: 24 }}><Big size={100}>{icon}</Big><Title size={44}>{t}</Title>{said}</Card></Pop>
  );
  return (
    <Center gap={40}>
      <Caps items={[[0, '作った人も、試した', C.gold], [at(0.78), 'だから、安心して しまう', C.red]]} />
      <Row gap={40}>
        {card(at(0.16), '👨👩🧑', '登録の ある 3 人', <Title size={42} color={GREEN}>{BAD.registeredOnly.sent} 人とも 正しい</Title>, GREEN)}
        {card(at(0.44), '👩', '登録の 無い 花子さん 1 人', <><Mono size={42} color={C.gold}>{BAD.hanakoAlone.error}</Mono><Title size={42} color={GREEN}>エラーで 止まる</Title></>, GREEN)}
      </Row>
      <Note>1 人だけなら、前の 人が いない。黒板が はじめから 空なので、間違えようが ない</Note>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.round(ramp(f, 6, at(0.3)) * BAD.sent);
  const stat = (d: number, t: string, v: string, c: string) => <Pop d={d}><Card color={c} style={{ ...box(500, 220), padding: '16px 8px', ...col, gap: 16 }}><Title size={38} color={C.dim}>{t}</Title><Title size={60} color={c}>{v}</Title></Card></Pop>;
  return (
    <Center gap={44}>
      <Caps items={[[0, `${REC.staff} 人の 名簿で 動かす`, C.gold], [at(0.26), 'エラーは 出ない', GREEN], [at(0.4), '合計も、名簿と 同じ', GREEN], [at(0.66), '23 人分が、1 つ前の 人の 口座に', C.red]]} />
      <div style={{ width: 1580 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}><Title size={44}>送った</Title><Title size={56} color={C.gold}>{n} 人</Title></div>
        <div style={{ height: 54, background: '#ffffff14', borderRadius: 10, overflow: 'hidden' }}><div style={{ height: '100%', width: `${(n / REC.staff) * 100}%`, background: C.gold }} /></div>
      </div>
      <Row gap={40}>
        {stat(at(0.28), 'エラー', '0 件', GREEN)}
        {stat(at(0.42), '名簿との 合計の 差', `${num(BAD.total - REC.payroll)} 円`, GREEN)}
        {stat(at(0.68), '他人の 口座へ', `${BAD.wrong} 人分`, C.red)}
      </Row>
    </Center>
  );
};
const Vips = () => {
  const at = useAt();
  const lane = (d: number, name: React.ReactNode, act: string, c: string) => (
    <Pop d={d}><Card color={c} style={{ width: 1600, height: 160, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 44px' }}><div style={{ width: 660, textAlign: 'left' }}>{name}</div><Title size={42} color={c}>{act}</Title></Card></Pop>
  );
  return (
    <Center gap={36}>
      <Pop><Title size={54} color={C.gold}>画像の 部品 libvips　CVE-2020-20739</Title></Pop>
      {lane(at(0.26), <Mono size={48}>photo<span style={{ color: C.gold }}>:</span>google</Mono>, '「:」の 後ろを、変数に 書く', GREEN)}
      {lane(at(0.62), <Mono size={48}>photo.dz</Mono>, '何も 書かずに、変数を 読む', C.red)}
      <Note>8.8.2 で 修正。「:」の 後ろは、画像の 分け方の 指定。ファイル名は 説明用の もの</Note>
    </Center>
  );
};
const Vips2 = () => {
  const at = useAt();
  const step = (d: number, icon: string, t: React.ReactNode, c: string) => <Pop d={d}><Card color={c} style={{ ...box(490, 320), padding: '20px 8px', ...col, gap: 24 }}><Big size={100}>{icon}</Big><Title size={42} color={c}>{t}</Title></Card></Pop>;
  return (
    <Center gap={38}>
      <Caps items={[[0, '残っていた 中身が、外に 出る', C.red], [at(0.74), 'NVD の CVSS 3.1 は 5.3（Medium）', C.gold]]} />
      <Row gap={36}>
        {step(0, '🧠', <>メモリに 残った<br />古い 中身</>, C.gold)}
        {step(at(0.26), '⚠️', <>エラーの 文に<br />混ざる</>, C.red)}
        {step(at(0.48), '📂', <>ファイルの 場所が<br />見える</>, C.red)}
      </Row>
      <Note>NVD の 分類は CWE-909（CWE-456 の 親）。CWE-456 の 例に 挙げたのは MITRE</Note>
    </Center>
  );
};
const J4 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '1 人ごとに、まず 黒板を ふく', GREEN], [at(0.28), '書く ものが 無ければ、空の まま', GREEN], [at(0.6), '空なら、送らずに 止める', GREEN]]} />
      <Office who="花子さん" pay={num(REC.hanakoPay)} writer={<>口座が 無い<br />→ 書かない</>} wd={at(0.3)} sender={<span style={{ color: GREEN }}>空だ。送らずに<br />保留に する ✋</span>} sd={at(0.66)} board={<Board text={TARO_NO} wipe={at(0.08)} />} />
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.14) }, { lines: [11], at: at(0.76) }]} fontSize={34} width={1660} />
      <Caps items={[[at(0.14), '8　足したのは、ここだけ', GREEN], [at(0.38), '8　1 人ごとに、空（None）を 入れる', GREEN], [at(0.76), '11　登録が 無ければ、空の まま 渡る', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Card color={GREEN} style={{ ...box(1560, 300), ...col, gap: 10 }}><Title size={44} color={C.dim}>他人の 口座に 入った 給料</Title><Pop d={at(0.18)}><Title size={130} color={GREEN}>{GOOD.wrong} 人分</Title></Pop></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.44)}><Card color={C.gold} style={{ ...box(760, 250), ...col, gap: 18 }}><Title size={42} color={C.dim}>口座の 登録を 待つ（保留）</Title><Title size={72} color={C.gold}>{GOOD.held} 人</Title></Card></Pop>
        <Pop d={at(0.68)}><Card color={GREEN} style={{ ...box(760, 250), ...col, gap: 18 }}><Title size={42} color={C.dim}>本人の 口座に 届いた</Title><Title size={72} color={GREEN}>{GOOD.sent} 人</Title></Card></Pop>
      </Row>
      <Note>保留の 人には、口座を 登録して もらってから 送る</Note>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '32px 10px' };
  return (
    <Center gap={44}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>ふくのは、朝の 1 回だけで いい？</Title></Row>
      <Pop d={at(0.12)}><Card color={C.gold} style={{ ...box(1600), padding: '36px 10px', ...col, gap: 24 }}><Title size={50}><span style={{ color: C.gold }}>🧽 ふく</span>　→　1 人目　→　2 人目　→　3 人目　→　…</Title><Title size={42} color={C.dim}>None を 入れるのは、繰り返しの 前に 1 回だけ</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.72)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　止まる</Title></Card></Pop>
        <Pop d={at(0.84)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　止まらない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const cell = (d: number, t: string, board: string, c: string) => <Pop d={d}><div style={{ ...col, gap: 14 }}><Title size={40}>{t}</Title><Board text={board} color={c} w={480} h={250} /></div></Pop>;
  return (
    <Center gap={36}>
      <Title size={54} color={C.red}>B　止まらない</Title>
      <Row gap={40}>
        {cell(at(0.14), '1 人目の 前', '', C.text)}
        {cell(at(0.32), '太郎さんの 番', TARO_NO, '#f4f4f6')}
        {cell(at(0.44), '花子さんの 番', TARO_NO, C.red)}
      </Row>
      <Row gap={40}>
        <Pop d={at(0.76)}><Card color={C.red} style={{ ...box(780), padding: '22px 10px' }}><Title size={44}>はじめに 1 回　<span style={{ color: C.red }}>{REC.once.wrong} 人分</span></Title></Card></Pop>
        <Pop d={at(0.84)}><Card color={GREEN} style={{ ...box(780), padding: '22px 10px' }}><Title size={44}>1 人ごとに ふく　<span style={{ color: GREEN }}>{GOOD.wrong} 人分</span></Title></Card></Pop>
      </Row>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  const head = (t: string, w: number) => <div style={{ width: w }}><Title size={34} color={C.dim}>{t}</Title></div>;
  const row = (d: number, t: string, a: string, b: string) => (
    <Pop d={d}><Card style={{ width: 1660, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '30px 30px' }}><div style={{ width: 640 }}><Title size={42} color={C.gold}>{t}</Title></div><div style={{ width: 440 }}><Title size={40} color={C.red}>{a}</Title></div><div style={{ width: 440 }}><Title size={40} color={GREEN}>{b}</Title></div></Card></Pop>
  );
  return (
    <Center gap={30}>
      <Caps items={[[0, 'ある人の すぐ後ろに、無い人を 並べる', C.gold], [at(0.54), '同じ 口座が 2 回 出て こないか', C.gold]]} />
      <div style={{ width: 1600, display: 'flex', justifyContent: 'space-between' }}>{head('試す こと', 640)}{head('直す 前', 440)}{head('直した 後', 440)}</div>
      {row(at(0.16), '太郎さん → 花子さん', `${BAD.pair.wrong} 人分 間違い`, `間違い ${GOOD.pair.wrong}・保留 ${GOOD.pair.held}`)}
      {row(at(0.56), '2 回 出てくる 口座', `${BAD.shared} 個`, `${GOOD.shared} 個`)}
      <Note>家族で 同じ 口座の ことも ある。見つけたら、自動で 消さず、人が 確かめる</Note>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={GREEN} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}>変数は、使う 前に、<span style={{ color: GREEN }}>毎回、空に する</span></Title></Card></Pop>
      <Pop d={at(0.5)}><Card color={C.gold} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}><span style={{ color: C.gold }}>「無い 時は どうするか」</span>を、必ず 書く</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-456', '変数に、はじめの 値を 入れ忘れる'], ['OWASP Top 10:2025 A10', '例外的な 状況の 扱いの 不備'], ['ASVS V16.5.3', 'うまく いかない 時は、安全な 側で 止まる']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ふき忘れた黒板" />,
  j1: J1,
  j2: J2,
  j3: J3,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab151_unwiped_board" />,
  code: Code,
  none: None,
  small: Small,
  run: Run,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  vips: Vips,
  vips2: Vips2,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j4: J4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab151_unwiped_board" at={useAt()} />,
};
