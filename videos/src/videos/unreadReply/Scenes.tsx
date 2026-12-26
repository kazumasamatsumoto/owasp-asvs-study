import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab115.json';

const BAD = REC.exercise;
const OK = REC.solution;
const HALF = REC.halfway;
const INK = '#222';
const yen = (n: number) => `${n.toLocaleString('en-US')} 円`;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number; down?: boolean }> = ({ d = 0, down }) => <Pop d={d}><Title size={down ? 56 : 80} color={C.fire}>{down ? '↓' : '→'}</Title></Pop>;
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;

/** 送金の画面。message は記録した返事 */
const Phone: React.FC<{ from: string; to: string; amount: number; message: string; bad?: boolean; d?: number; w?: number }> = ({ from, to, amount, message, bad, d = 0, w = 620 }) => (
  <div style={{ background: '#fff', borderRadius: 30, width: w, overflow: 'hidden', border: `6px solid ${bad ? '#ef4444' : '#cbd5e1'}`, boxShadow: '0 18px 50px #0009', boxSizing: 'border-box', fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center' }}>
    <div style={{ background: '#e2e8f0', padding: '12px 24px', fontSize: 30 }}>🏦 ひだまり銀行　お金を送る</div>
    <div style={{ padding: '20px 30px 8px', fontSize: 34, lineHeight: 1.4 }}>{from} → {to}<div style={{ fontSize: 52 }}>{yen(amount)}</div></div>
    <div style={{ minHeight: 96, padding: '0 30px 20px' }}><Pop d={d}><div style={{ background: message === '送りました' ? '#dcfce7' : '#fee2e2', color: message === '送りました' ? '#166534' : '#b91c1c', borderRadius: 16, padding: '12px 0', fontSize: 40 }}>{message}</div></Pop></div>
  </div>
);
/** 口座の残高 */
const Balance: React.FC<{ name: string; from: number; to: number; color?: string; w?: number }> = ({ name, from, to, color = C.text, w = 760 }) => (
  <Card color={color === C.text ? C.line : color} style={{ ...box(w), padding: '20px 30px' }}>
    <Title size={34} color={C.dim}>{name}</Title>
    <Title size={52} color={color}><span style={{ color: C.dim, fontSize: 40 }}>{yen(from)} → </span>{yen(to)}</Title>
  </Card>
);
const Stack: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 24 }) => <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap }}>{children}</div>;
/** お皿。白い丸いお餅を n 個のせる。added は増えた分 */
const Plate: React.FC<{ name: string; n: number; added?: boolean; d?: number }> = ({ name, n, added, d = 0 }) => {
  const mochi = (k: number, hot: boolean) => <div key={k} style={{ width: 96, height: 64, borderRadius: '50% 50% 46% 46%', background: hot ? '#fde68a' : '#fffdf5', border: `5px solid ${hot ? C.fire : '#d6c9a8'}`, boxSizing: 'border-box' }} />;
  return (
    <div style={{ width: 460 }}>
      <div style={{ height: 74, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 10 }}>
        {Array.from({ length: n }, (_, k) => mochi(k, false))}
        {added ? <Pop d={d}>{mochi(99, true)}</Pop> : null}
      </div>
      <div style={{ height: 34, background: '#7dd3fc', borderRadius: '8px 8px 120px 120px' }} />
      <div style={{ height: 14 }} />
      <Title size={38}>{name}</Title>
    </div>
  );
};
const Say: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = '#cbd5e1' }) => (
  <div style={{ background: '#fff', border: `6px solid ${color}`, borderRadius: 26, padding: '12px 30px', fontFamily: sans, fontWeight: 900, fontSize: 40, color: INK, whiteSpace: 'nowrap' }}>{children}</div>
);

const A = BAD.attack.after;
const Hook = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={50}>
        <Pop><Phone from="太郎の普通" to="太郎の貯金" amount={REC.yen} message={BAD.attack.message} bad d={at(0.18)} /></Pop>
        <Stack>
          <Pop><Balance name="送り元（太郎の普通）" from={REC.start.太郎の普通} to={A.太郎の普通} /></Pop>
          <Pop d={at(0.62)}><Balance name="送り先（太郎の貯金）" from={REC.start.太郎の貯金} to={A.太郎の貯金} color={C.red} /></Pop>
        </Stack>
      </Row>
      <Pop d={at(0.7)}><Title size={60} color={C.red}>{yen(REC.yen)}が、どこからともなく 増えた</Title></Pop>
      <Note>手元の テスト用アプリの 記録（銀行も 人も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Row gap={36}><Title size={50}>残高の 確認</Title><Title size={50} color={GREEN}>✅ 動いていた</Title></Row></Pop>
      <Pop d={at(0.3)}><Row gap={36}><Title size={100}>🔍</Title><Say color="#ef4444">「できません」</Say></Row></Pop>
      <Pop d={at(0.58)}><Title size={72} color={C.red}>その返事を、だれも 見ていない</Title></Pop>
      <Pop d={at(0.8)}><Sticker>CWE-252</Sticker></Pop>
    </Center>
  );
};

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop><Title size={50}>お餅を 1 つ、右の皿から 左の皿へ</Title></Pop>
      <Row gap={120}><Pop><Plate name="左の皿" n={2} added d={at(0.82)} /></Pop><Pop d={at(0.04)}><Title size={90} color={C.fire}>←</Title></Pop><Pop><Plate name="右の皿" n={3} /></Pop></Row>
      <Row gap={50}>
        <Pop d={at(0.7)}><Card color={C.gold} style={col(620, 170)}><Title size={44}>🧑‍🍳 2 人目</Title><Title size={38} color={C.dim}>台所の お餅を、左に 足す</Title></Card></Pop>
        <Pop d={at(0.48)}><Card color={C.gold} style={col(620, 170)}><Title size={44}>🧑‍🍳 1 人目</Title><Title size={38} color={C.dim}>右の皿から 取る</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Row gap={160}><Pop><Plate name="左の皿" n={2} added d={at(0.8)} /></Pop><Pop><Plate name="右の皿（空っぽ）" n={0} /></Pop></Row>
      <Pop d={at(0.18)}><Row gap={30}><Title size={42}>🧑‍🍳 1 人目</Title><Say color="#ef4444">「ありません」</Say></Row></Pop>
      <Pop d={at(0.38)}><Title size={46} color={C.red}>🙉 頼んだ人は、聞いていない</Title></Pop>
      <Pop d={at(0.6)}><Row gap={30}><Title size={42}>2 人目に</Title><Say>「1 つ 足して」</Say></Row></Pop>
      <Pop d={at(0.82)}><Title size={54} color={C.gold}>お餅が、1 つ 増えた</Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: React.ReactNode, d: number) => <Pop d={d}><Row gap={40}><Card style={box(560)}><Title size={46}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(760)}><Title size={46}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={34}>
      {row('お餅', 'お金', 0)}
      {row('係の 人', 'プログラムの 関数', at(0.14))}
      {row('「ありません」', <>関数の 返事　<Mono size={46} color={C.red}>False</Mono></>, at(0.3))}
      <Pop d={at(0.66)}><Title size={64} color={C.red}>CWE-252</Title></Pop>
      <Pop d={at(0.7)}><Title size={36} color={C.dim}>関数の 返事（返り値）を、確かめない</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.15) }, { lines: [8], at: at(0.28) }, { lines: [7], at: at(0.42) }]} fontSize={34} width={1600} />
      <Pop d={at(0.17)}><Title size={38} color={C.gold}>7　送る側の 口座から、引き出す</Title></Pop>
      <Pop d={at(0.3)}><Title size={38} color={C.gold}>8　受け取る側の 口座に、入れる</Title></Pop>
      <Pop d={at(0.46)}><Row gap={30}><Mono size={40}>withdraw(…)</Mono><Title size={50} color={C.fire}>→</Title><Mono size={46} color={C.red}>{REC.reply ? 'True' : 'False'}</Mono><Title size={36} color={C.dim}>（残高が 足りないときの 返事）</Title></Row></Pop>
      <Pop d={at(0.76)}><Title size={46} color={C.red}>受け取る人が、いない</Title></Pop>
    </Center>
  );
};
const N = BAD.normal.after;
const Self = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={50}>
        <Pop><Phone from="太郎の普通" to="お店" amount={3000} message={BAD.normal.message} d={at(0.4)} /></Pop>
        <Stack>
          <Pop><Balance name="太郎の普通" from={5000} to={N.太郎の普通} color={GREEN} /></Pop>
          <Pop d={at(0.5)}><Balance name="お店" from={REC.start.お店} to={N.お店} color={GREEN} w={860} /></Pop>
        </Stack>
      </Row>
      <Pop d={at(0.66)}><Title size={46} color={GREEN}>普通に 使うと、おかしな所は 見えない</Title></Pop>
    </Center>
  );
};
const Forged = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={50}>
        <Pop><Phone from="太郎の普通" to="太郎の貯金" amount={REC.yen} message={BAD.attack.message} bad d={at(0.5)} /></Pop>
        <Stack>
          <Pop d={at(0.06)}><Balance name="太郎の普通" from={REC.start.太郎の普通} to={A.太郎の普通} /></Pop>
          <Pop d={at(0.68)}><Balance name="太郎の貯金" from={REC.start.太郎の貯金} to={A.太郎の貯金} color={C.red} /></Pop>
        </Stack>
      </Row>
      <Pop d={at(0.72)}><Row gap={24}><Mono size={36} color={C.dim}>withdraw → False（引き出せない）</Mono><Title size={44} color={C.fire}>→</Title><Mono size={36} color={C.red}>deposit（それでも 入れる）</Mono></Row></Pop>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  const R = BAD.repeat.after;
  return (
    <Center gap={34}>
      <Pop><Card color={C.gold} style={{ ...box(1500), padding: '20px 30px' }}><Title size={42}>🛍️ 増えた お金で、お店に 支払い　→　<span style={{ color: C.red }}>「{BAD.pay.message}」</span></Title></Card></Pop>
      <Pop d={at(0.36)}><Card color={C.red} style={{ ...box(1500), padding: '20px 30px' }}><Title size={42}>🔁 {BAD.repeat.ok} 回 くり返した 後の 貯金</Title><Title size={84} color={C.red}>{yen(R.太郎の貯金)}</Title></Card></Pop>
      <Pop d={at(0.68)}><Card color={C.fire} style={{ ...box(1500), padding: '20px 30px' }}><Title size={42}>🏦 銀行全体の お金</Title><Title size={56}><span style={{ color: C.dim }}>{yen(REC.startTotal)} → </span>{yen(R.合計)}</Title></Card></Pop>
      <Note>どれも、直す前の コードを 動かした 記録</Note>
    </Center>
  );
};

const Nasa = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50} color={C.gold}>CVE-2025-46672（2025 年 4 月 NVD に 登録）</Title>
      <Pop d={at(0.04)}><Card color={C.fire} style={box(1500)}><Title size={54}>🛰️ NASA CryptoLib</Title><div style={{ height: 8 }} /><Title size={36} color={C.dim}>宇宙船との 通信を 暗号で 守る 部品（1.3.2 より 前の 版）</Title></Card></Pop>
      <Row gap={30}>
        <Pop d={at(0.4)}><Card color={C.gold} style={col(700, 220)}><Title size={42}>🔑 無線で 鍵を 入れ替える</Title><Title size={34} color={C.dim}>OTAR という 手順</Title></Card></Pop>
        <Go d={at(0.56)} />
        <Pop d={at(0.58)}><Card color={C.red} style={col(660, 220)}><Title size={42}>暗号の 関数の 返事を</Title><Title size={46} color={C.red}>見ていなかった</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Cvss = () => (
  <>
    <CvssCard score="8.8" sev="High" at={useAt()} chips={[['PR:L', '低い 権限は 必要'], ['C:H', '中身を 大きく 読まれる'], ['I:H', '大きく 書き換えられる']]} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 750 }}><Note>NVD の 採点。CVE を 登録した MITRE の 採点は 3.5 Low で、見方が 分かれている</Note></div>
  </>
);
const Bind = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50} color={C.gold}>CVE-2009-0265（2009 年 1 月 NVD に 登録）</Title>
      <Row gap={36}>
        <Pop d={at(0.06)}><Card color={C.fire} style={col(700, 300)}><Title size={80}>📒</Title><Title size={48}>BIND（9.6.0 以前）</Title><Title size={34} color={C.dim}>名前から 住所を 引く、DNS の ソフト</Title></Card></Pop>
        <Go d={at(0.4)} />
        <Pop d={at(0.44)}><Card color={C.red} style={col(740, 300)}><Title size={42}>署名を 確かめる 関数の 返事を</Title><Title size={46} color={C.red}>正しく 見ていなかった</Title></Card></Pop>
      </Row>
      <Pop d={at(0.74)}><Title size={46}>偽の 署名が 通る おそれ　CVSS <span style={{ color: C.fire }}>7.5 High</span>（NVD CVSS 3.1）</Title></Pop>
      <Note>どちらも、CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Note>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop><Title size={56}>👂 1 人目の 返事を、<span style={{ color: GREEN }}>必ず 聞く</span></Title></Pop>
      <Row gap={40}>
        <Pop d={at(0.1)}><Card color={C.gold} style={col(700, 280)}><Title size={44}>🧑‍🍳 1 人目</Title><Say color="#ef4444">「ありません」</Say></Card></Pop>
        <Go d={at(0.5)} />
        <Pop d={at(0.54)}><Card color={GREEN} style={col(700, 280)}><Title size={80}>✋</Title><Title size={44} color={GREEN}>2 人目には、頼まない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.12) }, { lines: [8], at: at(0.5) }, { lines: [9], at: at(0.68) }]} fontSize={32} width={1700} />
      <Pop d={at(0.15)}><Title size={42} color={GREEN}>7　返事を 見る。「できた」（True）か？</Title></Pop>
      <Pop d={at(0.53)}><Title size={42} color={GREEN}>8　できていなければ、断る</Title></Pop>
      <Pop d={at(0.7)}><Title size={42} color={GREEN}>9　入金には、進まない</Title></Pop>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={50}>
        <Pop><Phone from="太郎の普通" to="太郎の貯金" amount={REC.yen} message={OK.attack.message} d={at(0.16)} /></Pop>
        <Pop d={at(0.62)}><Phone from="太郎の普通" to="お店" amount={3000} message={OK.normal.message} d={at(0.72)} /></Pop>
      </Row>
      <Row gap={50}>
        <Pop d={at(0.38)}><Card color={GREEN} style={{ ...box(620), padding: '18px 20px' }}><Title size={34} color={C.dim}>増えた お金</Title><Title size={60} color={GREEN}>{yen(OK.attack.after.合計 - REC.startTotal)}</Title></Card></Pop>
        <Pop d={at(0.76)}><Card color={GREEN} style={{ ...box(620), padding: '18px 20px' }}><Title size={34} color={C.dim}>残高 5,000 円の とき</Title><Title size={50} color={GREEN}>✅ これまでどおり</Title></Card></Pop>
      </Row>
      <Note>直した コードを 動かした 記録</Note>
    </Center>
  );
};
const Check = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <CodePanel snippet={K.CHECK} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.2) }, { lines: [9, 10], at: at(0.5) }]} fontSize={28} width={1600} />
      <Pop d={at(0.6)}><Card color={C.red} style={{ ...box(1600), padding: '18px 30px' }}>
        <Title size={40}>直す前　<span style={{ color: C.red }}>{REC.unread.exercise[0]} 行目が、返事を 捨てている</span>　／　直した後　<span style={{ color: GREEN }}>{REC.unread.solution.length} 件</span></Title>
      </Card></Pop>
      <Pop d={at(0.74)}><Title size={34} color={C.gold}>「残高 0 円で 送る」のような、失敗する 場合の テストも 書く</Title></Pop>
      <Note>点検の 道具（unread_check.py）を 動かした 記録</Note>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><div><Title size={56}>確認する 関数は</Title><Title size={80} color={C.gold}>返事を 見て、はじめて 役に立つ</Title></div></Pop>
      <Pop d={at(0.54)}><Title size={60}>「できた」と 分かるまで、<span style={{ color: GREEN }}>次へ 進まない</span></Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-252', '関数の 返事を、確かめない'], ['OWASP Top 10:2025 A10', '例外的な 状況の 扱いの 不備'], ['ASVS V16.5.3', '失敗したら、安全な 側に 止まる'], ['ASVS V2.3.3', '全部 できるか、何も しないか']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(620, 84), padding: '12px 30px' };
  return (
    <Center gap={16}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>返事を 文字にして、if で 見た</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.TAKE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.14) }]} fontSize={27} width={1400} /></Pop>
      <Pop d={at(0.42)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [11], at: at(0.46) }]} fontSize={27} width={1400} /></Pop>
      <Pop d={at(0.56)}><Title size={44}>残高 0 円からの 送金は、これで 止まる？</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.68)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　止まる</Title></Card></Pop>
        <Pop d={at(0.78)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　止まらない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const t = (s: string, v: boolean, d: number, hot?: boolean) => <Pop d={d}><Row gap={30}><div style={{ width: 760, textAlign: 'right' }}><Mono size={46}>if "{s}":</Mono></div><Title size={56} color={C.fire}>→</Title><div style={{ width: 420, textAlign: 'left' }}><span style={{ fontFamily: sans, fontWeight: 900, fontSize: 50, color: hot ? C.red : GREEN }}>{v ? '「はい」' : '「いいえ」'}</span></div></Row></Pop>;
  return (
    <Center gap={36}>
      <Title size={58} color={C.red}>B　止まらない</Title>
      {t('OK', true, at(0.14))}
      {t(REC.halfReply, REC.halfTruth, at(0.42), true)}
      <Pop d={at(0.2)}><Title size={38} color={C.dim}>Python の if は、空でない 文字を、全部「はい」と 見る</Title></Pop>
      <Pop d={at(0.68)}><Balance name="太郎の貯金" from={REC.start.太郎の貯金} to={HALF.attack.after.太郎の貯金} color={C.red} w={900} /></Pop>
      <Note>惜しい 直し方（halfway.py）を 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="お餅を移す係" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab115_unread_reply" />,
  code: Code,
  self: Self,
  forged: Forged,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  nasa: Nasa,
  cvss: Cvss,
  bind: Bind,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st3: St3,
  fix: Fix,
  fixRec: FixRec,
  check: Check,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab115_unread_reply" at={useAt()} />,
};
