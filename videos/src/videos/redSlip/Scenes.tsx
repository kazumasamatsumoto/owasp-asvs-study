import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab153.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const num = (n: number) => n.toLocaleString('en-US');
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

/** 貸金庫の壁。on のフレームから、箱が次々に開く。only を渡すと、その 1 個だけ開く */
const Vault: React.FC<{ on: number; cols?: number; rows?: number; only?: number; size?: number; open?: boolean; len?: number }> = ({ on, cols = 9, rows = 5, only, size = 78, open = true, len = 26 }) => {
  const f = useCurrentFrame();
  const n = cols * rows;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap: 10, background: '#0a0a10', border: `4px solid ${C.line}`, borderRadius: 18, padding: 18 }}>
      {Array.from({ length: n }, (_, i) => {
        const hit = only === undefined ? open : i === only && open;
        const p = hit ? ramp(f, on + (only === undefined ? (i / n) * len : 0), 6) : 0;
        return (
          <div key={i} style={{ height: size * 0.76, borderRadius: 8, boxSizing: 'border-box', border: `3px solid ${p > 0.5 ? C.red : '#5a5a72'}`, background: p > 0.5 ? '#3a0f1c' : '#2c2c3c', ...col, fontSize: size * 0.46, lineHeight: 1 }}>
            {p > 0.5 ? '💎' : <div style={{ width: 12, height: 12, borderRadius: 6, background: '#8b8ba0' }} />}
          </div>
        );
      })}
    </div>
  );
};
const PointCard: React.FC<{ w?: number }> = ({ w = 420 }) => (
  <div style={{ width: w, height: w * 0.6, boxSizing: 'border-box', borderRadius: 22, background: '#ffe8c2', padding: 20, ...col, gap: 8 }}>
    <Title size={w * 0.1} color="#7a4a12">🥐 パン屋さんの</Title>
    <Title size={w * 0.1} color="#7a4a12">ポイントカード</Title>
    <Mono size={w * 0.09} color="#7a4a12">{REC.card}</Mono>
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Caps size={56} items={[[0, '花子さんの 貸金庫が、知らない 人に 開けられた', C.red], [at(0.55), '入れたのは、パン屋さんの ポイントカード', C.gold]]} />
      <Row gap={60}>
        <Pop><Card style={{ ...box(620, 470), ...col, gap: 28 }}><Row gap={20}><Big size={90}>🕵️</Big><Title size={44}>知らない 人</Title></Row><Pop d={at(0.5)}><PointCard /></Pop></Card></Pop>
        <Pop d={4}><Vault on={at(0.22)} only={22} size={92} /></Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（銀行も カードも 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={40}>
      <Pop><Card color={C.red} style={{ ...box(1560, 330), ...col, gap: 10 }}><Title size={44} color={C.dim}>ポイントカードで 開いた 箱</Title><Title size={130} color={C.red}>{num(Math.round(ramp(f, at(0.08), 26) * BAD.bakery))} 個</Title><Title size={46} color={C.gold}>{num(REC.boxes)} 個の うち、全部</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.4)}><Card color={GREEN} style={{ ...box(760, 220), ...col, gap: 18 }}><Title size={42} color={C.dim}>カードの 確かめ</Title><Title size={60} color={GREEN}>✔ して いる</Title></Card></Pop>
        <Pop d={at(0.7)}><Card color={C.gold} style={{ ...box(760, 220), ...col, gap: 18 }}><Title size={42} color={C.dim}>「だめ」という 答え</Title><Title size={60} color={C.gold}>途中で 捨てられた</Title></Card></Pop>
      </Row>
    </Center>
  );
};

/** 乗り場：子ども → 1 人目の係（測る）→ 2 人目の係（ノート） */
const Slip: React.FC<{ size?: number }> = ({ size = 44 }) => <div style={{ background: C.red, borderRadius: 12, padding: '10px 34px', transform: 'rotate(-5deg)' }}><Title size={size}>だめ</Title></div>;
const Ride: React.FC<{ kid: React.ReactNode; one: React.ReactNode; two: React.ReactNode; d1?: number; d2?: number; hot?: 1 | 2; c2?: string }> = ({ kid, one, two, d1 = 0, d2 = 0, hot, c2 }) => (
  <Row gap={24}>
    <Pop><Card style={{ ...box(420, 470), padding: '16px 10px', ...col, gap: 20 }}>{kid}</Card></Pop>
    <Title size={60} color={C.fire}>→</Title>
    <Pop d={d1}><Card color={hot === 1 ? C.gold : C.line} style={{ ...box(520, 470), padding: '16px 10px', ...col, gap: 20 }}>{one}</Card></Pop>
    <Title size={60} color={C.fire}>→</Title>
    <Pop d={d2}><Card color={c2 ?? (hot === 2 ? C.gold : C.line)} style={{ ...box(560, 470), padding: '16px 10px', ...col, gap: 20 }}>{two}</Card></Pop>
  </Row>
);
const Kid = ({ cm }: { cm?: number }) => <><Big size={150}>🧒</Big><Title size={48} color={cm ? C.red : C.text}>{cm ? `${cm} センチ` : '乗りたい 子'}</Title></>;
const One: React.FC<{ d?: number; slip?: boolean }> = ({ d = 0, slip = true }) => <><Row gap={14}><Big size={90}>📏</Big><Big size={90}>🧑‍🔧</Big></Row><Title size={42}>1 人目　測る 係</Title><Title size={38} color={C.dim}>120 センチ から</Title><div style={{ height: 90 }}>{slip ? <Pop d={d}><Slip /></Pop> : null}</div></>;
const J1 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '1 人目の 係が、身長を 測る', C.gold], [at(0.36), '足りない 子には、「だめ」の 赤い札', C.red]]} />
      <Ride kid={<Kid />} one={<One d={at(0.7)} />} hot={1} two={<><Big size={120}>🎢</Big><Title size={42}>乗り場</Title></>} />
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '2 人目の 係は、名前を ノートに 書く', C.gold], [at(0.52), '最後に、だれにでも 「はい、どうぞ」', C.red]]} />
      <Ride kid={<Kid />} one={<One slip={false} />} hot={2} two={<><Row gap={14}><Big size={90}>📒</Big><Big size={90}>🙋</Big></Row><Title size={42}>2 人目　ノートの 係</Title><Pop d={at(0.2)}><Title size={42}>① 名前を 書く</Title></Pop><Pop d={at(0.68)}><Title size={42} color={C.red}>② 「はい、どうぞ」</Title></Pop></>} />
    </Center>
  );
};
const J3 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '赤い札を 持って 来た 子', C.gold], [at(0.58), '札は、ごみ箱へ', C.red], [at(0.8), '乗れて しまう', C.red]]} />
      <Ride kid={<Kid cm={105} />} one={<One />} c2={C.red} two={<><Row gap={14}><Big size={90}>📒</Big><Big size={90}>🙋</Big></Row><Pop d={at(0.42)}><Title size={42}>① 名前を 書く ✔</Title></Pop><Pop d={at(0.58)}><Row gap={20}><Slip size={36} /><Title size={42}>→ 🗑️</Title></Row></Pop><Pop d={at(0.8)}><Title size={46} color={C.red}>「はい、どうぞ」</Title></Pop></>} />
    </Center>
  );
};

/** コードと例えの対応 */
const Match: React.FC<{ items: [string, string, string, number][] }> = ({ items }) => (
  <Row gap={30}>{items.map(([a, b, c, d]) => <Pop key={a} d={d}><Card color={c} style={{ ...box(items.length > 2 ? 545 : 840, 170), padding: '10px', ...col, gap: 12 }}><Mono size={42} color={c}>{a}</Mono><Title size={38}>{b}</Title></Card></Pop>)}</Row>
);
const Code = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [8], at: 0 }]} fontSize={38} width={1700} />
      <Match items={[['check', '1 人目の 係（測る）', C.gold, at(0.12)], ['例外', '赤い札「だめ」', C.red, at(0.5)]]} />
    </Center>
  );
};
const Fin = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [9], at: 0 }, { lines: [10], at: at(0.5) }, { lines: [11], at: at(0.68) }]} fontSize={38} width={1700} />
      <Match items={[['finally', '必ず 最後に 動く', C.gold, at(0.14)], ['write_log', 'ノートに 書く', C.gold, at(0.5)], ['return True', '「はい、どうぞ」', C.red, at(0.68)]]} />
    </Center>
  );
};
const Through = () => {
  const at = useAt();
  const step = (d: number, no: string, t: React.ReactNode, sub: string, color: string) => (
    <Pop d={d}><Card color={color} style={{ ...box(400, 400), padding: '16px 10px', ...col, gap: 24 }}><Title size={36} color={C.dim}>{no}</Title><div style={{ height: 150, ...col }}>{t}</div><Title size={38} color={color === C.line ? C.text : color}>{sub}</Title></Card></Pop>
  );
  return (
    <Center gap={40}>
      <Caps items={[[0, 'ポイントカードを 入れる', C.gold], [at(0.2), '確かめは、札を 投げた', C.gold], [at(0.4), 'return で、札が 消える', C.red], [at(0.84), '扉が 開く', C.red]]} />
      <Row gap={28}>
        {step(0, '入れる', <PointCard w={250} />, '花子さんの 箱に', C.line)}
        {step(at(0.22), '8 行目', <Slip size={56} />, '例外を 投げた', C.gold)}
        {step(at(0.44), '11 行目', <Big size={120}>🗑️</Big>, 'return で 消える', C.red)}
        {step(at(0.84), '扉', <Big size={120}>🔓</Big>, '開く', C.red)}
      </Row>
      <Note>finally の 中で return すると、飛んで いる 例外は 捨てられる（Python の 決まり）</Note>
    </Center>
  );
};
const Small = () => {
  const at = useAt();
  const r = (d: number, t: string, v: string) => <Pop d={d}><Card color={GREEN} style={{ ...box(1560, 140), padding: '10px 50px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><Title size={46}>{t}</Title><Title size={46} color={GREEN}>{v}</Title></Card></Pop>;
  return (
    <Center gap={32}>
      <Caps items={[[0, '作った 人は、気づかない', C.gold], [at(0.84), 'どれも、思った とおり', C.red]]} />
      {r(at(0.2), '本物の カードを 入れる', '✔ 開く')}
      {r(at(0.42), 'check だけを 試す', '✔ 断る（例外）')}
      {r(at(0.7), '来た 人の 記録', '✔ 全部 ある')}
      <Note>check だけの 返事：「{REC.checkAlone}」</Note>
    </Center>
  );
};
const Lost = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Caps items={[[0, '消える 例外は、これだけでは ない', C.gold], [at(0.28), 'なくした カードでも 開く', C.red], [at(0.6), '故障の 間も 開く', C.red]]} />
      <Row gap={40}>
        <Pop d={at(0.26)}><Card color={C.red} style={{ ...box(780, 420), ...col, gap: 24 }}><Big size={110}>💳</Big><Title size={42}>なくしたと 届けた カード</Title><Title size={64} color={C.red}>{REC.lostCards} 枚中 {BAD.lost} 枚で 開く</Title></Card></Pop>
        <Pop d={at(0.56)}><Card color={C.red} style={{ ...box(780, 420), ...col, gap: 24 }}><Big size={110}>🔌</Big><Title size={42}>台帳に つながらない 間</Title><Title size={64} color={C.red}>{num(BAD.ledgerDown)} 個とも 開く</Title></Card></Pop>
      </Row>
      <Note>故障の 間は、ポイントカードで 試した 数</Note>
    </Center>
  );
};
const Pep = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const on = ramp(f, at(0.76), 24);
  return (
    <Center gap={34}>
      <Caps items={[[0, 'よく 使われる 部品 8,000 個を 調査', C.gold], [at(0.5), 'finally から 外へ 出る 所　203', C.gold], [at(0.76), 'うち 149 は、はっきりした 間違い', C.red]]} />
      <Pop d={at(0.44)}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(29, 44px)', gap: 10 }}>
          {Array.from({ length: 203 }, (_, i) => <div key={i} style={{ height: 44, borderRadius: 8, background: i < 149 * on ? C.red : '#5a5a72' }} />)}
        </div>
      </Pop>
      <Note>1 マスが 1 か所。残りは、わざと 書いた テスト（46）と、正しそうな もの（8）</Note>
      <Note>Python の 提案書 PEP 765（2024 年の 調査。約 1 億 2,096 万行）</Note>
    </Center>
  );
};
const Pep2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Caps items={[[0, 'Python 3.14 から、警告が 出る', GREEN], [at(0.44), 'さっきの コードにも、出て いた', C.gold], [at(0.68), '警告だけなので、動いて しまう', C.red]]} />
      <Pop d={at(0.12)}><Card color={C.gold} style={{ ...box(1660), padding: '44px 20px', ...col, gap: 26 }}><Title size={38} color={C.dim}>直す前の コードを 読み込んだ 時の 記録（Python {REC.python}）</Title><Mono size={42} color={C.gold}>{BAD.warnings[0]}</Mono></Card></Pop>
      <Pop d={at(0.68)}><Card color={C.red} style={{ ...box(1660), padding: '34px 20px' }}><Title size={50}>警告が 出た まま、{num(BAD.bakery)} 個の 箱が 開いた</Title></Card></Pop>
    </Center>
  );
};
const J4 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '2 人目の 係は、ノートに 書くだけ', GREEN], [at(0.5), '「どうぞ」は、測って 合格の 時だけ', GREEN]]} />
      <Ride kid={<Kid cm={105} />} one={<><Row gap={14}><Big size={90}>📏</Big><Big size={90}>🧑‍🔧</Big></Row><Title size={42}>1 人目　測る 係</Title><Pop d={at(0.54)}><Title size={40} color={GREEN}>合格なら 「どうぞ」</Title></Pop><Slip /></>} two={<><Row gap={14}><Big size={90}>📒</Big><Big size={90}>🙋</Big></Row><Title size={42}>① 名前を 書く ✔</Title><Title size={42} color={C.dim}><s>② 「はい、どうぞ」</s></Title><Pop d={at(0.78)}><Title size={44} color={GREEN}>赤い札は 残る → 乗れない</Title></Pop></>} c2={GREEN} />
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.2) }, { lines: [10, 11], at: at(0.7) }]} fontSize={38} width={1700} />
      <Match items={[['return True', '確かめが 通った 時だけ', GREEN, at(0.24)], ['finally', '記録だけ', GREEN, at(0.7)]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  const c = (d: number, a: string, b: string, was: string) => <Pop d={d}><Card color={GREEN} style={{ ...box(530, 330), padding: '10px', ...col, gap: 18 }}><Title size={40} color={C.dim}>{a}</Title><Title size={92} color={GREEN}>{b}</Title><Title size={34} color={C.dim}>{was}</Title></Card></Pop>;
  return (
    <Center gap={36}>
      <Row gap={30}>
        {c(0, 'ポイントカードで 開いた 箱', `${GOOD.bakery} 個`, `直す前は ${num(BAD.bakery)} 個`)}
        {c(at(0.42), '残った 記録', `${num(GOOD.log)} 件`, `直す前と 同じ`)}
        {c(at(0.64), '本物の カードで 開いた 人', `${num(GOOD.owners)} 人`, `直す前と 同じ`)}
      </Row>
      <Pop d={at(0.74)}><Card color={GREEN} style={{ ...box(1650), padding: '26px 20px' }}><Title size={44}>なくした カード　{GOOD.lost} 枚　／　故障の 間　{GOOD.ledgerDown} 個</Title></Card></Pop>
      <Note>900 人の うち 12 人は、カードを なくしたと 届けて いる。記録は、900 箱と 花子さんの 箱 1 回ぶん</Note>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '32px 10px' };
  const ln = (t: string, c: string = C.text) => <div><Mono size={42} color={c}>{t}</Mono></div>;
  return (
    <Center gap={36}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>「だめな 時は False」を 足すと、断れる？</Title></Row>
      <Pop><Card style={{ ...box(1640), padding: '28px 60px', textAlign: 'left' }}>
        {ln('try:')}{ln('    check(box, card)')}
        <Pop d={at(0.2)} style={{ background: '#ffd23f22', borderLeft: `6px solid ${C.gold}`, marginLeft: -20, paddingLeft: 14 }}>{ln('except Refused:', C.gold)}{ln('    return False', C.gold)}</Pop>
        {ln('finally:')}{ln('    write_log(box, card)')}{ln('    return True')}
      </Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.72)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　断れる</Title></Card></Pop>
        <Pop d={at(0.82)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　断れない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={58} color={C.red}>B　断れない（finally は、最後に 動く）</Title>
      <Row gap={30}>
        <Pop d={at(0.14)}><Card style={{ ...box(560, 230), ...col, gap: 18 }}><Title size={40} color={C.dim}>except の 返事</Title><Mono size={64}><s>False</s></Mono></Card></Pop>
        <Pop d={at(0.38)}><Title size={60} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.42)}><Card color={C.red} style={{ ...box(560, 230), ...col, gap: 18 }}><Title size={40} color={C.dim}>finally が 上書き</Title><Mono size={64} color={C.red}>True</Mono></Card></Pop>
      </Row>
      <Pop d={at(0.7)}><Card color={C.red} style={{ ...box(1300, 190), ...col }}><Title size={76} color={C.red}>また {num(REC.withExcept.bakery)} 個とも 開いた</Title></Card></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Card color={GREEN} style={{ ...box(1660), padding: '34px 20px', ...col, gap: 20 }}><Title size={50}>テストは、<span style={{ color: C.gold }}>だめな カード</span>で、<span style={{ color: C.gold }}>扉まで</span> 通す</Title><Title size={38} color={C.dim}>確かめの 部品だけの テストでは、気づけない</Title></Card></Pop>
      <Pop d={at(0.5)}><Card color={GREEN} style={{ ...box(1660), padding: '34px 20px', ...col, gap: 24 }}><Title size={50}>警告を エラーに して、止める</Title><Mono size={42} color={C.gold}>python3 -W error::SyntaxWarning …</Mono><Mono size={38} color={C.red}>{BAD.strict}</Mono></Card></Pop>
      <Note>Python 3.14 より 前は 警告が 出ない。Ruff などの 点検の 道具なら 見つけられる</Note>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={GREEN} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}><Mono size={62} color={GREEN}>finally</Mono> には、後片付けだけを 書く</Title></Card></Pop>
      <Pop d={at(0.46)}><Card color={C.gold} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}>「よし」は、<span style={{ color: C.gold }}>確かめが 通った すぐ 後ろ</span>で 返す</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-584', 'finally の 中の return'], ['OWASP Top 10:2025 A10', '例外的な 状況の 扱いの 不備'], ['ASVS V16.5.3', '失敗した 時は、安全な 側で 止まる こと']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="捨てられた赤い札" />,
  j1: J1,
  j2: J2,
  j3: J3,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab153_red_slip" />,
  code: Code,
  fin: Fin,
  through: Through,
  small: Small,
  lost: Lost,
  ch3: () => <ChapterCard no="3" title="本物のソフトを調べた結果" />,
  pep: Pep,
  pep2: Pep2,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j4: J4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab153_red_slip" at={useAt()} />,
};
