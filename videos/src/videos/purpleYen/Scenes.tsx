import { useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab156.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const PURPLE = '#b388ff';
const num = (n: number) => n.toLocaleString('en-US');
const ICON: Record<string, string> = { テレビ: '📺', 自転車: '🚲', 腕時計: '⌚', コーヒー: '☕', ゲーム機: '🎮', スーツ: '👔' };

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const Big: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 150 }) => <div style={{ fontSize: size, lineHeight: 1.1, textAlign: 'center' }}>{children}</div>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 48 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: size * 1.45 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** スマホ決済の画面。残高・打った金額・結果 */
const Phone: React.FC<{ balance: string; typed?: string; result?: string; color?: string; dt?: number; dr?: number; bc?: string }> = ({ balance, typed, result, color = GREEN, dt = 0, dr = 0, bc = C.text }) => (
  <div style={{ width: 480, height: 640, boxSizing: 'border-box', background: '#f7f3ea', border: '16px solid #33333f', borderRadius: 56, padding: '26px 20px', ...col, justifyContent: 'flex-start', gap: 20 }}>
    <Title size={32} color="#d9731f">☀️ ひだまりペイ</Title>
    <div style={{ width: '100%', background: '#fff', borderRadius: 18, padding: '14px 0' }}><Title size={28} color="#8a8576">残高</Title><Title size={56} color={bc === C.text ? '#2b2b33' : bc}>{balance}</Title></div>
    <div style={{ width: '100%', height: 160, boxSizing: 'border-box', background: '#fff', borderRadius: 18, padding: '14px 0' }}><Title size={28} color="#8a8576">払う 金額</Title>{typed ? <Pop d={dt}><Title size={72} color="#2b2b33">{typed}</Title></Pop> : null}</div>
    {result ? <Pop d={dr} style={{ width: '100%' }}><div style={{ background: color, borderRadius: 18, padding: '20px 0' }}><Title size={46} color="#111">{result}</Title></div></Pop> : null}
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={50}>
        <Pop><Card color={C.gold} style={{ ...box(620, 420), ...col, gap: 24 }}><Title size={46} color={C.dim}>📱 残高</Title><Title size={130} color={C.gold}>{REC.start} 円</Title></Card></Pop>
        <Pop d={at(0.35)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.42)}><Card color={C.red} style={{ ...box(960, 420), ...col, gap: 24 }}><Title size={46} color={C.dim}>🛍️ 買えた 品物、{BAD.bought} 点</Title><Title size={124} color={C.red}>{num(BAD.total)} 円</Title></Card></Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（決済も 町も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={90}>
        <Phone balance={`${REC.start} 円`} typed="nan" result="払えました" dt={at(0.42)} dr={at(0.78)} />
        <div style={{ ...col, gap: 36, width: 900 }}>
          <Title size={54} color={C.dim}>はじめの 1 回に 打った 文字</Title>
          <Pop d={at(0.55)}><Mono size={230} color={C.red}>nan</Mono></Pop>
          <Pop d={at(0.62)}><Title size={50}>金額では ない</Title></Pop>
        </div>
      </Row>
    </Center>
  );
};

/** 係と、決まりを書いた紙と、お客さん */
type Q = [string, string, number, string]; // 決まり、答え、答えが出る時、答えの色
const Desk: React.FC<{ title: string; tc: string; qs: Q[]; left: string; right: React.ReactNode; dq?: number[] }> = ({ title, tc, qs, left, right, dq = [0, 0] }) => (
  <Row gap={40}>
    <div style={{ ...col, gap: 14, width: 260 }}><Big size={160}>🧑‍💼</Big><Title size={36} color={C.dim}>お金の 係</Title></div>
    <div style={{ width: 860, height: 480, boxSizing: 'border-box', background: '#fff8e6', borderRadius: 16, padding: '26px 34px', ...col, justifyContent: 'flex-start', gap: 28 }}>
      <Title size={42} color={tc}>{title}</Title>
      {qs.map(([q, a, d, c], i) => (
        <Pop key={q} d={dq[i]} style={{ width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '3px dashed #d8c9a0', height: 130 }}>
            <Title size={48} color="#3a2a10">{q}</Title>
            {a ? <Pop d={d}><Title size={50} color={c}>{a}</Title></Pop> : null}
          </div>
        </Pop>
      ))}
    </div>
    <div style={{ ...col, gap: 24, width: 480 }}>
      {right}
      <Card style={{ ...box(480), padding: '18px 10px' }}><Title size={34} color={C.dim}>残り</Title><Title size={58} color={left === 'むらさき' ? PURPLE : C.gold}>{left}</Title></Card>
    </div>
  </Row>
);
const Pay: React.FC<{ t: string; c: string; e?: string }> = ({ t, c, e = '🙋' }) => <div style={{ ...col, gap: 12 }}><Big size={130}>{e}</Big><div style={{ background: c, borderRadius: 14, padding: '14px 34px' }}><Title size={52} color="#111">{t}</Title></div></div>;
const NO = '#c4002f';
const J1 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '係は、紙の とおりに 断る', C.gold]]} />
      <Pop><Desk title="断る 決まり" tc={NO} dq={[at(0.38), at(0.68)]} qs={[['0 円以下か', '→ 断る', at(0.48), NO], ['残りより 多いか', '→ 断る', at(0.82), NO]]} left="500 円" right={<Big size={150}>🏮</Big>} /></Pop>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '「むらさき円、払います」', PURPLE], [at(0.82), 'どちらでも ないので、通す', C.red]]} />
      <Desk title="断る 決まり" tc={NO} qs={[['0 円以下か', 'いいえ', at(0.42), '#6a4bb5'], ['残りより 多いか', 'いいえ', at(0.72), '#6a4bb5']]} left="500 円" right={<Pop d={at(0.06)}><Pay t="むらさき円" c={PURPLE} /></Pop>} />
    </Center>
  );
};
const J3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const tv = f >= at(0.42);
  return (
    <Center gap={36}>
      <Caps items={[[0, '500 − むらさき ＝ むらさき', PURPLE], [at(0.42), '98,000 円は、むらさきより 多い？', C.gold], [at(0.86), 'また、通す', C.red]]} />
      <Desk title="断る 決まり" tc={NO} qs={[['0 円以下か', tv ? 'いいえ' : '', at(0.6), '#6a4bb5'], ['残りより 多いか', tv ? 'いいえ' : '', at(0.76), '#6a4bb5']]} left={f >= at(0.14) ? 'むらさき' : '500 円'} right={tv ? <Pop d={at(0.42)}><Pay t="98,000 円" c={C.gold} e="📺" /></Pop> : <Pay t="むらさき円" c={PURPLE} />} />
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.24) }, { lines: [7], at: at(0.52) }]} fontSize={44} width={1500} />
      <Row gap={30}>
        {([['text', '打たれた 文字', at(0.3)], ['yen', '数に したもの', at(0.38)], ['balance', '残高', at(0.72)]] as [string, string, number][]).map(([a, b, d]) => <Pop key={a} d={d}><Card color={C.gold} style={{ ...box(480, 150), padding: 10, ...col, gap: 10 }}><Mono size={44} color={C.gold}>{a}</Mono><Title size={38}>{b}</Title></Card></Pop>)}
      </Row>
    </Center>
  );
};
const Nan = () => {
  const at = useAt();
  const r = (d: number, a: string, b: boolean, s: string) => <Pop d={d}><Card color={C.red} style={{ ...box(1660, 112), padding: '10px 50px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><div style={{ width: 560, textAlign: 'left' }}><Mono size={50}>{a}</Mono></div><Title size={42} color={C.dim}>{s}</Title><div style={{ width: 360, textAlign: 'right' }}><Mono size={50} color={C.red}>{b ? 'True' : 'False'}</Mono></div></Card></Pop>;
  return (
    <Center gap={20}>
      <Pop><Card color={PURPLE} style={{ ...box(1660, 170), padding: 10, ...col, gap: 8 }}><Mono size={60} color={PURPLE}>nan ＝ Not a Number</Mono><Title size={40}>「数では ない」という 印</Title></Card></Pop>
      <Pop d={at(0.32)}><Card color={GREEN} style={{ ...box(1660, 112), padding: 10, ...col }}><div><Mono size={50}>float("nan")</Mono><span style={{ marginLeft: 50 }} /><span style={{ display: 'inline-block' }}><Title size={44} color={GREEN}>エラーに ならない</Title></span></div></Card></Pop>
      {r(at(0.62), 'nan <= 0', REC.compare['nan <= 0'], '0 円以下か')}
      {r(at(0.72), 'nan > 500', REC.compare['nan > 500'], '残高より 多いか')}
      {r(at(0.82), '98000 > nan', REC.compare['98000 > nan'], '残高が nan に なった後')}
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const after = f >= at(0.3);
  return (
    <Center>
      <Row gap={80}>
        <Phone balance={after ? `${BAD.seen[1]} 円` : `${BAD.seen[0]} 円`} bc={after ? NO : C.text} typed="nan" result="払えました" dt={at(0.1)} dr={at(0.2)} />
        <div style={{ ...col, gap: 24 }}>
          {BAD.items.map(([n, y], i) => (
            <Pop key={String(n)} d={at(0.54 + i * 0.1)}>
              <Card color={C.red} style={{ ...box(1080, 180), padding: '10px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Big size={100}>{ICON[String(n)]}</Big><Title size={52}>{num(Number(y))} 円</Title><Title size={46} color={C.red}>払えました</Title>
              </Card>
            </Pop>
          ))}
        </div>
      </Row>
    </Center>
  );
};
const Total = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ width: 1680, display: 'grid', gridTemplateColumns: 'repeat(25, 1fr)', gap: '6px 0' }}>
        {Array.from({ length: BAD.bought }, (_, i) => <Pop key={i} d={at((i / BAD.bought) * 0.5)}><div style={{ fontSize: 44, textAlign: 'center', lineHeight: 1.1 }}>{ICON[String(REC.cartItems[i % 6][0])]}</div></Pop>)}
      </div>
      <Pop d={at(0.56)}><Card color={C.red} style={{ ...box(1660, 220), ...col, gap: 8 }}><Title size={112} color={C.red}>{num(BAD.total)} 円</Title></Card></Pop>
    </Center>
  );
};
const Small = () => {
  const at = useAt();
  const w = (d: number, k: '-500' | '98000' | 'abc') => <Pop d={d}><Card color={GREEN} style={{ ...box(530, 200), ...col, gap: 16 }}><Mono size={62}>{k}</Mono><Title size={44} color={GREEN}>✔ {BAD.wrong[k]}</Title></Card></Pop>;
  return (
    <Center gap={36}>
      <Caps items={[[0, '作った 人は、気づかない', C.gold]]} />
      <Row gap={35}>{w(at(0.18), '-500')}{w(at(0.28), '98000')}{w(at(0.42), 'abc')}</Row>
      <Row gap={40}>
        <Pop d={at(0.56)}><Card style={{ ...box(810, 250), ...col, gap: 18 }}><Mono size={50} color={C.dim}>1 2 3 4 5 6 7 8 9 0</Mono><Title size={44}>画面は、数字の ボタンだけ</Title></Card></Pop>
        <Pop d={at(0.78)}><Card color={C.red} style={{ ...box(810, 250), ...col, gap: 18 }}><Mono size={50} color={C.red}>text = "nan"</Mono><Title size={44}>画面を 通さずに 送れる</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Ash = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Card color={C.fire} style={{ ...box(1660, 210), ...col, gap: 18 }}><Mono size={60} color={C.gold}>CVE-2026-82734</Mono><Title size={42}>Ash（Elixir という 言語の、アプリを 作る 部品）</Title></Card></Pop>
      <Row gap={30}>
        <Pop d={at(0.42)}><Card style={{ ...box(520, 250), ...col, gap: 20 }}><Title size={40} color={C.dim}>決めて おいた</Title><Title size={52}>最小 と 最大</Title></Card></Pop>
        <Pop d={at(0.62)}><Card color={PURPLE} style={{ ...box(520, 250), ...col, gap: 20 }}><Mono size={70} color={PURPLE}>NaN</Mono><Title size={44}>素通り</Title></Card></Pop>
        <Pop d={at(0.82)}><Card color={C.red} style={{ ...box(520, 250), ...col, gap: 20 }}><Big size={80}>🗄️</Big><Title size={44} color={C.red}>保存された</Title></Card></Pop>
      </Row>
      <Note>分類は CWE-1284。直した 版：3.32.2</Note>
    </Center>
  );
};
const Vllm = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Card color={C.fire} style={{ ...box(1660, 210), ...col, gap: 18 }}><Mono size={60} color={C.gold}>CVE-2026-54235</Mono><Title size={42}>vLLM（AI を 動かす ソフト）</Title></Card></Pop>
      <Row gap={30}>
        <Pop d={at(0.34)}><Card style={{ ...box(520, 250), ...col, gap: 20 }}><Title size={40} color={C.dim}>確かめに 使った 記号</Title><Mono size={80}>{'<   >'}</Mono></Card></Pop>
        <Pop d={at(0.56)}><Card color={PURPLE} style={{ ...box(520, 250), ...col, gap: 20 }}><Mono size={70} color={PURPLE}>NaN</Mono><Title size={44}>通る</Title></Card></Pop>
        <Pop d={at(0.74)}><Card color={C.red} style={{ ...box(520, 250), ...col, gap: 20 }}><Big size={80}>🛑</Big><Title size={42} color={C.red}>止まる おそれ</Title></Card></Pop>
      </Row>
      <Note>NVD の CVSS 3.1 は 6.5（分類は、近い 仲間の CWE-1287）。直した 版：0.23.1rc0</Note>
    </Center>
  );
};
const J4 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '「断る 決まり」を、「通す 決まり」に', GREEN], [at(0.86), '「はい」に ならないので、断る', GREEN]]} />
      <Desk title="通す 決まり（両方 「はい」の 時だけ）" tc="#13803f" dq={[at(0.26), at(0.38)]} qs={[['1 円以上か', 'いいえ', at(0.78), NO], ['残り以下か', '', 0, NO]]} left="500 円" right={<Pop d={at(0.6)}><Pay t="むらさき円" c={PURPLE} /></Pop>} />
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.18) }, { lines: [7], at: at(0.5) }]} fontSize={42} width={1600} />
      <Row gap={40}>
        <Pop d={at(0.28)}><Card color={GREEN} style={{ ...box(780, 170), ...col, gap: 12 }}><Mono size={42} color={GREEN}>int("nan")</Mono><Title size={38}>ここで もう、エラーに なる</Title></Card></Pop>
        <Pop d={at(0.62)}><Card color={GREEN} style={{ ...box(780, 170), ...col, gap: 12 }}><Mono size={42} color={GREEN}>{'1 <= yen <= balance'}</Mono><Title size={38}>「はい」の 時だけ 通す</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={70}>
        <Phone balance={`${GOOD.seen[0]} 円`} typed="nan" result="払えません" color={C.gold} dt={at(0.06)} dr={at(0.2)} />
        <div style={{ ...col, gap: 36 }}>
          <Pop d={at(0.36)}><Card color={GREEN} style={{ ...box(1080, 290), ...col, gap: 18 }}><Title size={40} color={C.dim}>買えた 品物</Title><Title size={78} color={GREEN}>☕ {GOOD.bought} 点、{GOOD.total} 円</Title><Title size={36} color={C.dim}>直す前は {BAD.bought} 点、{num(BAD.total)} 円</Title></Card></Pop>
          <Pop d={at(0.72)}><Card color={GREEN} style={{ ...box(1080, 290), ...col, gap: 18 }}><Title size={40} color={C.dim}>ふつうの 支払い</Title><Title size={78} color={GREEN}>{GOOD.normal.right} 件</Title><Title size={36} color={C.dim}>{GOOD.normal.tried} 件の うち。答えは 同じ（足りない 人は、断る）</Title></Card></Pop>
        </div>
      </Row>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '32px 10px' };
  const ln = (t: string, c: string = C.text) => <div><Mono size={42} color={c}>{t}</Mono></div>;
  return (
    <Center gap={36}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>「nan と 等しければ、断る」を 足した。安全？</Title></Row>
      <Pop><Card style={{ ...box(1600), padding: '30px 60px', textAlign: 'left' }}>
        {ln('yen = float(text)')}
        <Pop d={at(0.28)} style={{ background: '#ffd23f22', borderLeft: `6px solid ${C.gold}`, marginLeft: -20, paddingLeft: 14 }}>{ln('if yen == float("nan"):', C.gold)}{ln('    raise ValueError("払えません")', C.gold)}</Pop>
        {ln('if yen <= 0 or yen > balance:')}
        {ln('    raise ValueError("払えません")')}
      </Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.68)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.78)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={62} color={C.red}>B　まだ 危ない</Title>
      <Pop d={at(0.16)}><Card color={PURPLE} style={{ ...box(1600, 280), ...col, gap: 24 }}><div><Mono size={76}>nan == nan</Mono><Mono size={76} color={C.dim}>  →  </Mono><Mono size={76} color={C.red}>{REC.compare['nan == nan'] ? 'True' : 'False'}</Mono></div><Title size={44}>自分 自身とも、等しく ない</Title></Card></Pop>
      <Pop d={at(0.68)}><Card color={C.red} style={{ ...box(1600, 220), ...col, gap: 14 }}><Title size={40} color={C.dim}>また 通って、買えた 品物は {REC.equal.bought} 点</Title><Title size={88} color={C.red}>{num(REC.equal.total)} 円</Title></Card></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Card color={GREEN} style={{ ...box(1660), padding: '34px 20px', ...col, gap: 22 }}><Title size={50}>小数が いる 所では、<span style={{ color: C.gold }}>ふつうの 数か</span>を 調べる</Title><Mono size={48} color={GREEN}>math.isfinite(x)</Mono><Title size={36} color={C.dim}>nan も、無限大（inf）も、False に なる</Title></Card></Pop>
      <Pop d={at(0.6)}><Card color={C.gold} style={{ ...box(1660), padding: '34px 20px', ...col, gap: 22 }}><Title size={50}><span style={{ color: C.gold }}>JSON</span> でも 届く</Title><Mono size={44}>{'json.loads(\'{"yen": NaN}\')'}</Mono><Title size={36} color={C.dim}>Python では、エラーに ならない</Title></Card></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={C.red} style={{ ...box(1640), padding: '40px 20px' }}><Title size={58}><span style={{ color: C.red }}>「だめなら 断る」</span>は、知らない 値を 通す</Title></Card></Pop>
      <Pop d={at(0.55)}><Card color={GREEN} style={{ ...box(1640), padding: '40px 20px' }}><Title size={58}><span style={{ color: GREEN }}>「よい 時だけ 通す」</span>と 書く</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-1284', '届いた 数や 量の、確かめ 不足'], ['OWASP Top 10:2025 A05', 'インジェクション（近い 項目）'], ['ASVS V2.2.1', '許される 値かどうかで 確かめる']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="むらさき円" />,
  j1: J1,
  j2: J2,
  j3: J3,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab156_purple_yen" />,
  code: Code,
  nan: Nan,
  run: Run,
  total: Total,
  small: Small,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  ash: Ash,
  vllm: Vllm,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j4: J4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab156_purple_yen" at={useAt()} />,
};
