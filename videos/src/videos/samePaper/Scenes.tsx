import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab149.json';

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
const CLOSED = 'このカードは 使えません';

/** 玄関の読み取り機の画面 */
const Gate: React.FC<{ who: string; card: string; text: string; bad?: boolean; w?: number; h?: number }> = ({ who, card, text, bad, w = 700, h = 470 }) => {
  const shut = text === CLOSED;
  return (
    <div style={{ ...col, gap: 18 }}>
      <Title size={40}>{who}</Title>
      <div style={{ width: w, height: h - 66, background: '#16202c', borderRadius: 30, boxShadow: '0 24px 60px #0008', border: `6px solid ${bad ? C.red : '#5c7488'}`, boxSizing: 'border-box', ...col, gap: 20 }}>
        <Row gap={30}><Big size={100}>{shut ? '🚪🔒' : '🚪🚶'}</Big><Plate n={card} paper={Number(card) > 256} s={0.7} /></Row>
        <div style={{ background: shut ? '#7c2430' : '#1d6b45', borderRadius: 14, padding: '16px 30px' }}><Title size={44} color="#fff">{text}</Title></div>
      </div>
    </div>
  );
};
/** 番号の札。木の札（使い回し）か、紙のメモ（毎回書く） */
const Plate: React.FC<{ n: string; paper?: boolean; s?: number; label?: string }> = ({ n, paper, s = 1, label }) => (
  <div style={{ ...col, gap: 12 }}>
    <div style={{ width: 250 * s, height: 170 * s, boxSizing: 'border-box', borderRadius: paper ? 4 : 22 * s, background: paper ? '#fdf8e6' : '#b9793f', border: paper ? '2px solid #cfc6a4' : `${8 * s}px solid #7d4a20`, boxShadow: '0 14px 34px #0008', ...col }}><Title size={74 * s} color={paper ? '#223' : '#fff4dd'}>{n}</Title></div>
    {label ? <Title size={36} color={C.dim}>{label}</Title> : null}
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Caps size={56} items={[[0, 'なくした カードを 止めた', C.text], [at(0.5), '止めた カードで、玄関が 開いた', C.red]]} />
      <Row gap={50}>
        <Pop><Card color={GREEN} style={{ ...box(660, 470), ...col, gap: 30 }}><Big size={110}>👩💳</Big><Title size={42} color={C.dim}>花子さんの カード 1412 番を<br />止める 手続きを すると</Title><Pop d={at(0.24)}><Title size={56} color={GREEN}>{BAD.message}</Title></Pop></Card></Pop>
        <Pop d={at(0.52)}><Gate who="🕵️ 拾った 人が かざすと" card="1412" text={BAD.hanako} bad /></Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（マンションも カードも 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.round(ramp(f, at(0.2), 40) * BAD.opened);
  return (
    <Center gap={44}>
      <Pop><Card color={C.red} style={{ ...box(1560, 330), ...col, gap: 18 }}><Title size={46} color={C.dim}>止めた カード {REC.lost} 枚の うち、玄関が 開いた</Title><Title size={140} color={C.red}>{n} 枚</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.42)}><Card color={C.gold} style={{ ...box(760, 170), ...col }}><Title size={50} color={C.gold}>{BAD.firstOpen} 番から 先が、全部 開く</Title></Card></Pop>
        <Pop d={at(0.76)}><Card color={C.red} style={{ ...box(760, 170), ...col }}><Row gap={30}><Title size={46}>原因は</Title><Mono size={76} color={C.red}>is</Mono></Row></Card></Pop>
      </Row>
      <Note>住人の カードは {REC.cards.toLocaleString('en-US')} 枚。75 枚は 「なくした」と 届けが あった もの</Note>
    </Center>
  );
};
const J1 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Caps items={[[0, '受付に、番号の 札が ある', C.gold], [at(0.24), '256 番までは、木の 札を 使い回す', C.gold], [at(0.7), '大きい 番号は、毎回 紙に 書く', C.red]]} />
      <Row gap={60}>
        <Pop d={at(0.2)}><Card color={C.gold} style={{ ...box(780, 440), ...col, gap: 30 }}><Row gap={24}><Plate n="7" s={0.85} /><Plate n="8" s={0.85} /><Plate n="256" s={0.85} /></Row><Title size={42} color={C.gold}>木の 札は、1 つの 番号に 1 枚だけ</Title></Card></Pop>
        <Pop d={at(0.7)}><Card color={C.red} style={{ ...box(780, 440), ...col, gap: 30 }}><Row gap={24}><Plate n="1412" paper /><Title size={70}>✏️</Title><Plate n="1412" paper /></Row><Title size={42} color={C.red}>紙は、書くたびに 新しい 1 枚</Title></Card></Pop>
      </Row>
    </Center>
  );
};
/** 見張りの人が、一覧の札と、かざした札を比べる */
const Guard: React.FC<{ left: React.ReactNode; right?: React.ReactNode; say: string; d: number; color: string }> = ({ left, right, say, d, color }) => (
  <Row gap={50}>
    <Card style={{ ...box(480, 420), ...col, gap: 30 }}><Title size={40} color={C.dim}>止めた 一覧</Title>{left}</Card>
    <div style={{ width: 560, height: 420, ...col, gap: 24 }}><Big size={170}>💂</Big><div style={{ height: 110 }}><Pop d={d}><Card color={color} style={{ padding: '18px 34px' }}><Title size={46} color={color}>{say}</Title></Card></Pop></div></div>
    <Card style={{ ...box(480, 420), ...col, gap: 30 }}><Title size={40} color={C.dim}>かざした カード</Title>{right}</Card>
  </Row>
);
const J2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Caps items={[[0, '見張りは、数字を 読まない', C.red], [at(0.28), '「同じ 1 枚の 札か」だけを 見る', C.gold], [at(0.58), '7 番は、同じ 木の 札', GREEN]]} />
      <Guard left={<Plate n="7" />} right={<Plate n="7" />} say="止めた 番号だ" d={at(0.8)} color={GREEN} />
      <Note>木の 札は 1 枚しか ないので、一覧が 指すのも、カードが 指すのも、同じ 札</Note>
    </Center>
  );
};
const J3 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Caps items={[[0, '1412 番は、紙が 2 枚', C.gold], [at(0.36), '数字は 同じでも、別の 紙', C.red], [at(0.86), '通して しまう', C.red]]} />
      <Guard left={<Plate n="1412" paper />} right={<Plate n="1412" paper />} say="違う ものです" d={at(0.6)} color={C.red} />
      <Note>見張りは、言われた とおりに 比べている。だから、だれも おかしいと 言わない</Note>
    </Center>
  );
};
const Code = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <CodePanel snippet={K.CODE} maxLines={13} steps={[{ lines: [6], at: 0 }, { lines: [14], at: at(0.42) }]} fontSize={27} width={1600} />
      <Caps items={[[0, '6　止める 番号を、一覧に 足す', GREEN], [at(0.42), '14　一覧の 番号と、かざした 番号を is で 比べる', C.red]]} />
    </Center>
  );
};
const CmpRow: React.FC<{ d: number; code: string; note: string; ans: boolean; bad?: boolean }> = ({ d, code, note, ans, bad }) => (
  <Pop d={d}><Card color={bad ? C.red : GREEN} style={{ width: 1600, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '30px 44px' }}><div style={{ width: 640 }}><Mono size={46} color={C.gold}>{code}</Mono></div><Title size={40}>{note}</Title><Mono size={52} color={bad ? C.red : GREEN}>{ans ? 'True' : 'False'}</Mono></Card></Pop>
);
const Is = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Caps items={[[0, 'is は、「同じ 1 つの 物か」を 調べる', C.gold], [at(0.5), '同じ 1412 でも、別々に 作れば 「違う」', C.red]]} />
      <Row gap={60}>
        <Pop d={at(0.06)}><Plate n="1412" paper label="メモリの ある 場所" /></Pop>
        <Pop d={at(0.6)}><Title size={90} color={C.red}>≠</Title></Pop>
        <Pop d={at(0.12)}><Plate n="1412" paper label="メモリの 別の 場所" /></Pop>
      </Row>
      <CmpRow d={at(0.7)} code="number is card" note="同じ 物か" ans={REC.cmp1412.is} bad />
      <CmpRow d={at(0.78)} code="number == card" note="同じ 番号か" ans={REC.cmp1412.eq} />
    </Center>
  );
};
const Small = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={34}>
      <Caps items={[[0, '256 までの 数は、1 つだけ 作って 使い回す', C.gold], [at(0.46), '7 番で 試すと、正しく 止まる', GREEN], [at(0.78), '作った 人は、安心して しまう', C.red]]} />
      {f < at(0.45) ? (
        <div style={{ height: 482, ...col, gap: 40 }}>
          <Row gap={24}>{['0', '1', '2'].map((n, k) => <Pop key={n} d={at(0.04) + k * 4}><Plate n={n} s={0.9} /></Pop>)}<Title size={70} color={C.dim}>…</Title><Pop d={at(0.12)}><Plate n="256" s={0.9} /></Pop><Pop d={at(0.24)}><Plate n="257" paper s={0.9} /></Pop></Row>
          <Pop d={at(0.24)}><Title size={42} color={C.dim}>256 までは 木の 札、257 からは 毎回 新しい 紙と 同じ</Title></Pop>
        </div>
      ) : (
      <Row gap={60}>
        <Pop d={at(0.46)}><Gate who="🧑‍💻 7 番で 試した" card="7" text={BAD.seven} /></Pop>
        <Pop d={at(0.86)}><Gate who="花子さんの 1412 番" card="1412" text={BAD.hanako} bad /></Pop>
      </Row>
      )}
      <Note>Python {REC.python}（CPython）の 記録。使い回す 範囲は 版で 変わることが あるので、頼っては いけない</Note>
    </Center>
  );
};
/** 75 枚のカードを並べる。順番は番号の小さい順 */
const Grid: React.FC<{ refused: number; upto: number }> = ({ refused, upto }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(15, 96px)', gap: 12, justifyContent: 'center' }}>
    {Array.from({ length: REC.lost }, (_, i) => {
      const on = i < upto;
      const shut = i < refused;
      return <div key={i} style={{ height: 66, borderRadius: 10, background: !on ? '#ffffff14' : shut ? '#1d6b45' : '#a32c3c', ...col }}><Title size={30} color="#fff">{12 + i * 20}</Title></div>;
    })}
  </div>
);
const Run = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={38}>
      <Caps items={[[0, '止めた 75 枚を、全部 かざす', C.gold], [at(0.42), '62 枚は 「どうぞ お入りください」', C.red], [at(0.76), 'エラーは、1 つも 出ない', C.red]]} />
      <Grid refused={BAD.refused} upto={Math.round(ramp(f, 6, at(0.36)) * REC.lost)} />
      <Row gap={40}>
        <Pop d={at(0.22)}><Card color={GREEN} style={{ ...box(700), padding: '20px' }}><Title size={50} color={GREEN}>止まった {BAD.refused} 枚</Title></Card></Pop>
        <Pop d={at(0.42)}><Card color={C.red} style={{ ...box(700), padding: '20px' }}><Title size={50} color={C.red}>開いた {BAD.opened} 枚</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Mask = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={54} color={C.gold}>Net::Netmask（1.9104 〜 3.000 より 前）　CVE-2026-158686</Title></Pop>
      <Row gap={36}>
        <Pop d={at(0.04)}><Card style={{ ...box(500, 330), padding: '20px 10px', ...col, gap: 24 }}><Big size={110}>🌐</Big><Title size={42}>通信の 番地を 調べる<br />Perl の 部品</Title></Card></Pop>
        <Pop d={at(0.38)}><Card color={C.gold} style={{ ...box(500, 330), padding: '20px 10px', ...col, gap: 24 }}><Big size={110}>📋</Big><Title size={42} color={C.gold}>断る 相手の 一覧に<br />入れた</Title></Card></Pop>
        <Pop d={at(0.62)}><Card color={C.red} style={{ ...box(500, 330), padding: '20px 10px', ...col, gap: 24 }}><Big size={110}>🚶</Big><Title size={42} color={C.red}>IPv6 の 番地は<br />必ず 「一覧に 無い」</Title></Card></Pop>
      </Row>
      <Note>2026-12-24 公表。12-27 の 時点で NVD の 点数は まだ 無く、悪用されたという 記述も ない</Note>
    </Center>
  );
};
const Mask2 = () => {
  const at = useAt();
  const row = (d: number, t: string, zero: boolean, r: string, c: string) => <Pop d={d}><Card color={c} style={{ width: 1600, height: 190, boxSizing: 'border-box', padding: '16px 50px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><div style={{ width: 300, textAlign: 'left' }}><Title size={46} color={c}>{t}</Title></div><Row gap={8}>{zero ? <Mono size={64} color={C.red}>0</Mono> : null}<Mono size={56} color={C.gold}>2001:db8::</Mono></Row><div style={{ width: 420 }}><Title size={42} color={c}>{r}</Title></div></Card></Pop>;
  return (
    <Center gap={36}>
      <Caps items={[[0, 'しまう 名前と、探す 名前が 違う', C.gold], [at(0.46), '絶対に、見つからない', C.red], [at(0.7), 'is とは 別の、比べ方の 間違い', C.gold]]} />
      {row(0, 'しまう 時', true, '頭に 0 を 付ける', C.gold)}
      {row(at(0.26), '探す 時', false, '付けない → 無い', C.red)}
      <Note>NVD の 説明を もとにした 絵。番地は 説明用の もの。分類は CWE-595 の 親の、CWE-1025（比べる ものの 間違い）</Note>
    </Center>
  );
};
const J4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Caps items={[[0, '見張りに、数字を 読んで もらう', C.gold], [at(0.28), '木の 札でも、紙でも', C.gold], [at(0.55), '番号が 同じなら、気づける', GREEN]]} />
      <Guard left={<Plate n="1412" paper />} right={<Plate n="1412" paper />} say="1412 だ。止めた 番号" d={at(0.6)} color={GREEN} />
      <Note>紙が 別でも、かまわない。書いて ある ことを 比べる</Note>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <CodePanel snippet={K.FIX} maxLines={13} steps={[{ lines: [], at: 0 }, { lines: [14], at: at(0.14) }]} fontSize={27} width={1600} />
      <Caps items={[[at(0.14), '14　is を == に 変えた', GREEN], [at(0.58), '置き場所では なく、番号の 中身を 比べる', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={50}>
        <Pop><Gate who="🕵️ 拾った 人が かざすと" card="1412" text={GOOD.hanako} h={450} /></Pop>
        <Pop d={at(0.2)}><Card color={GREEN} style={{ ...box(760, 450), ...col, gap: 18 }}><Title size={42} color={C.dim}>止めた カードで 開いた</Title><Title size={130} color={GREEN}>{GOOD.opened} 枚</Title><Title size={42} color={C.dim}>{REC.lost} 枚の うち</Title></Card></Pop>
      </Row>
      <Pop d={at(0.5)}><Card color={C.gold} style={{ ...box(1510), padding: '26px 20px' }}><Title size={46}>止めて いない カードは、<span style={{ color: C.gold }}>{GOOD.others.toLocaleString('en-US')} 枚の うち {GOOD.othersOpen.toLocaleString('en-US')} 枚</span> 開く</Title></Card></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '32px 10px' };
  return (
    <Center gap={44}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>変換し直せば、1412 番は 止まる？</Title></Row>
      <Pop d={at(0.12)}><Card color={C.gold} style={{ ...box(1600), padding: '40px 10px', ...col, gap: 24 }}><Mono size={54} color={C.gold}>int(…) is int(…)</Mono><Title size={42} color={C.dim}>両方を 整数に 変換し直す。比べ方は is の まま</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.68)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　止まる</Title></Card></Pop>
        <Pop d={at(0.82)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　止まらない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const way = (d: number, t: string, n: number, c: string) => <Pop d={d}><Card color={c} style={{ ...box(780, 300), ...col, gap: 20 }}><Title size={44}>{t}</Title><Title size={110} color={c}>{n} 枚</Title></Card></Pop>;
  return (
    <Center gap={36}>
      <Title size={54} color={C.red}>B　止まらない</Title>
      <div style={{ height: 66 }}><Pop d={at(0.2)}><Title size={50} color={C.gold}>新しい 紙が、2 枚 できるだけ</Title></Pop></div>
      <Row gap={40}>
        {way(at(0.55), '変換し直して、is で 比べる', REC.again.opened, C.red)}
        {way(at(0.68), '== で 比べる', GOOD.opened, GREEN)}
      </Row>
      <Note>枚数は、止めたのに 玄関が 開いた カード（{REC.lost} 枚の うち）</Note>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  const side = (d: number, top: React.ReactNode, t: React.ReactNode, c: string) => <Pop d={d}><Card color={c} style={{ ...box(780, 420), ...col, gap: 40 }}>{top}<Title size={46}>{t}</Title></Card></Pop>;
  return (
    <Center gap={40}>
      <Caps items={[[0, 'テストは、小さい 番号と 大きい 番号で', C.gold], [at(0.45), 'is は、None かどうかを 調べる 時に', C.gold]]} />
      <Row gap={40}>
        {side(at(0.08), <Row gap={30}><Plate n="7" /><Plate n="1412" paper /></Row>, '両方で 試す', GREEN)}
        {side(at(0.45), <Mono size={64} color={C.gold}>x is None</Mono>, <>None は、いつも 1 つだけ。<br />だから is で よい</>, GREEN)}
      </Row>
      <Note>Java でも、Integer どうしを == で 比べると 同じことが 起きる。equals で 中身を 比べる</Note>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={GREEN} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}>番号は、<span style={{ color: GREEN }}>== で 中身を</span> 比べる</Title></Card></Pop>
      <Pop d={at(0.48)}><Card color={C.gold} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}>止めた カードは、<span style={{ color: C.gold }}>かざして</span> 確かめる</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-595', '中身ではなく、置き場所を 比べて しまう'], ['OWASP Top 10:2025 A01', 'アクセス制御の 不備'], ['ASVS V15.3.5', '型を 確かめ、あいまいで ない 比べ方を する']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="木の札と、紙のメモ" />,
  j1: J1,
  j2: J2,
  j3: J3,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab149_same_paper" />,
  code: Code,
  is: Is,
  small: Small,
  run: Run,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  mask: Mask,
  mask2: Mask2,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j4: J4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab149_same_paper" at={useAt()} />,
};
