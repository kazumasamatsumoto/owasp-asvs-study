import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab154.json';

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

/** コード。元のカードと違う文字だけ、色を付ける */
const Diff: React.FC<{ text: string; size?: number; base?: string }> = ({ text, size = 46, base = REC.card }) => (
  <span>{[...text].map((c, i) => <Mono key={i} size={size} color={c === base[i] ? C.text : C.red}>{c}</Mono>)}</span>
);
const GiftCard: React.FC<{ w?: number }> = ({ w = 560 }) => (
  <div style={{ width: w, height: w * 0.58, boxSizing: 'border-box', borderRadius: 26, background: 'linear-gradient(135deg, #3b5bdb, #7048e8)', padding: 20, ...col, gap: w * 0.03 }}>
    <Title size={w * 0.08}>🎮 ギフトカード</Title>
    <Title size={w * 0.14} color={C.gold}>{num(REC.price)} 円</Title>
    <Mono size={w * 0.07}>{REC.card}</Mono>
  </div>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const p = interpolate(f, [at(0.18), at(0.5)], [0, 1], clamp);
  return (
    <Center gap={36}>
      <Caps size={56} items={[[0, 'ギフトカード 1 枚で、500 万円', C.red], [at(0.62), '同じ カードを、1,000 回 使った', C.gold]]} />
      <Row gap={50}>
        <Pop><GiftCard w={620} /></Pop>
        <Title size={90} color={C.fire}>→</Title>
        <Pop d={4}><Card color={C.red} style={{ ...box(800, 400), ...col, gap: 24 }}>
          <Title size={42} color={C.dim}>チャージされた 金額</Title>
          <Title size={104} color={C.red}>{num(Math.round(p * BAD.case.ok) * REC.price)} 円</Title>
          <Title size={46} color={C.gold}>{num(Math.round(p * BAD.case.ok))} 回</Title>
        </Card></Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（お店も カードも 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Card color={GREEN} style={{ ...box(1560, 200), ...col, gap: 14 }}><Title size={42} color={C.dim}>同じ コードを もう一度 入れると</Title><Title size={60} color={GREEN}>✔ 断る 仕組みは ある</Title></Card></Pop>
      <Pop d={at(0.46)}><Card color={C.red} style={{ ...box(1560, 400), ...col, gap: 22 }}>
        <Title size={42} color={C.dim}>変えたのは、大文字と 小文字だけ</Title>
        {BAD.first3.map(([t], i) => <Pop key={i} d={at(0.5 + i * 0.1)}><Row gap={40}><Diff text={String(t)} size={60} /><Title size={44} color={C.red}>+{num(REC.price)} 円</Title></Row></Pop>)}
      </Card></Pop>
    </Center>
  );
};

/** 屋台：紙 → 係とノート → たこ焼き */
const Paper: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 60 }) => <div style={{ background: '#fff8e6', borderRadius: 10, padding: '14px 34px', transform: 'rotate(-3deg)' }}><Title size={size} color="#3a2a10">{children}</Title></div>;
const Stall: React.FC<{ paper: string; notes: [string, number, string][]; right: React.ReactNode; dr?: number; cr?: string; mid?: React.ReactNode; dm?: number; next?: [string, number] }> = ({ paper, notes, right, dr = 0, cr = C.line, mid, dm = 0, next }) => {
  const f = useCurrentFrame();
  return (
  <Row gap={24}>
    <Pop><Card style={{ ...box(mid ? 350 : 440, 480), padding: '16px 10px', ...col, gap: 30 }}><Big size={150}>👧</Big><Paper>{next && f >= next[1] ? next[0] : paper}</Paper></Card></Pop>
    <Title size={60} color={C.fire}>→</Title>
    {mid ? <><Pop d={dm}>{mid}</Pop><Title size={60} color={C.fire}>→</Title></> : null}
    <Pop><Card color={C.gold} style={{ ...box(mid ? 430 : 480, 480), padding: '16px 10px', ...col, gap: 18 }}><Row gap={14}><Big size={80}>🧑‍🍳</Big><Big size={80}>📒</Big></Row><Title size={38} color={C.dim}>もらった 人の ノート</Title><div style={{ height: 210, ...col, justifyContent: 'flex-start', gap: 8 }}>{notes.map(([t, d, c]) => <Pop key={t} d={d}><Title size={52} color={c}>{t}</Title></Pop>)}</div></Card></Pop>
    <Title size={60} color={C.fire}>→</Title>
    <Pop d={dr}><Card color={cr} style={{ ...box(mid ? 310 : 440, 480), padding: '16px 10px', ...col, gap: 26 }}>{right}</Card></Pop>
  </Row>
  );
};
const J1 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, 'たこ焼きは、1 人 1 皿まで 無料', C.gold], [at(0.36), 'ノートに 無ければ、書き写して 渡す', C.gold]]} />
      <Stall paper="はなこ" notes={[['はなこ', at(0.72), C.text]]} dr={at(0.8)} right={<><Big size={150}>🐙</Big><Title size={46}>1 皿目</Title></>} />
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, 'また 来た', C.gold], [at(0.3), '今度は、カタカナで「ハナコ」', C.red], [at(0.62), 'ノートの どこにも、同じ 字は 無い', C.red]]} />
      <Stall paper="ハナコ" notes={[['はなこ', 0, C.text]]} right={<><Big size={150}>🤔</Big><Title size={44}>「ハナコ」は…</Title><Pop d={at(0.62)}><Title size={44} color={C.red}>無い</Title></Pop></>} />
    </Center>
  );
};
const J3 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '「初めての 人」だと 思った', C.red], [at(0.4), '書き方が 違うだけで、同じ 人', C.gold], [at(0.8), '次は、漢字で 来る', C.red]]} />
      <Stall paper="ハナコ" next={['花子', at(0.8)]} notes={[['はなこ', 0, C.text], ['ハナコ', at(0.12), C.red], ['花子', at(0.86), C.red]]} dr={at(0.2)} cr={C.red} right={<><Big size={150}>🐙</Big><Title size={46} color={C.red}>もう 1 皿</Title><Pop d={at(0.88)}><Title size={40} color={C.red}>さらに もう 1 皿</Title></Pop></>} />
    </Center>
  );
};

/** コードと例えの対応 */
const Match: React.FC<{ items: [string, string, string, number][] }> = ({ items }) => (
  <Row gap={30}>{items.map(([a, b, c, d]) => <Pop key={a} d={d}><Card color={c} style={{ ...box(items.length > 2 ? 545 : 840, 170), padding: '10px', ...col, gap: 12 }}><Mono size={42} color={c}>{a}</Mono><Title size={38}>{b}</Title></Card></Pop>)}</Row>
);
const Clean = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <CodePanel snippet={K.CLEAN} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.62) }]} fontSize={42} width={1700} />
      <Row gap={40}>
        <div style={{ ...col, gap: 20 }}>
          {['hktm-7rqp-wxnb', 'HKTM7RQPWXNB', 'HKTM 7RQP WXNB'].map((t, i) => <Pop key={t} d={at(0.2 + i * 0.12)}><Card style={{ ...box(620, 100), padding: 0, ...col }}><Mono size={46}>{t}</Mono></Card></Pop>)}
        </div>
        <Pop d={at(0.62)}><Title size={80} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.66)}><Card color={GREEN} style={{ ...box(700, 200), ...col, gap: 16 }}><Title size={38} color={C.dim}>そろえると、同じ 形</Title><Mono size={56} color={GREEN}>HKTM7RQPWXNB</Mono></Card></Pop>
      </Row>
    </Center>
  );
};
const Code = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [12], at: at(0.16) }, { lines: [14], at: at(0.44) }, { lines: [15], at: at(0.64) }]} fontSize={38} width={1700} />
      <Match items={[['text in USED', 'ノートと くらべる', C.gold, at(0.16)], ['USED.add', 'ノートに 書く', C.gold, at(0.44)], ['clean', 'ひらがなに 直す', C.red, at(0.64)]]} />
    </Center>
  );
};
const Through = () => {
  const at = useAt();
  const low = String(BAD.first3[1][0]);
  const step = (d: number, no: string, t: React.ReactNode, sub: string, color: string) => (
    <Pop d={d}><Card color={color} style={{ ...box(405, 380), padding: '16px 6px', ...col, gap: 24 }}><Title size={36} color={C.dim}>{no}</Title><div style={{ height: 130, ...col }}>{t}</div><Title size={38} color={color === C.line ? C.text : color}>{sub}</Title></Card></Pop>
  );
  return (
    <Center gap={40}>
      <Caps items={[[0, '1 文字目だけ、小文字に する', C.gold], [at(0.24), '一覧の 文字とは 違うので、通る', C.red], [at(0.5), 'その 後で、同じ カードに 戻る', C.red], [at(0.78), 'また 5,000 円', C.red]]} />
      <Row gap={24}>
        {step(0, '入れる', <Diff text={low} size={40} />, 'h だけ 小文字', C.line)}
        {step(at(0.24), '12 行目', <><Mono size={40} color={C.dim}>{REC.card}</Mono><Title size={40} color={C.dim}>だけが 使用済み</Title></>, '一覧に 無い → 通る', C.red)}
        {step(at(0.5), '15 行目', <Mono size={44} color={C.gold}>HKTM7RQPWXNB</Mono>, '同じ カードに 戻る', C.gold)}
        {step(at(0.78), '16 行目', <Big size={110}>💴</Big>, `+${num(BAD.first3[1][1] as number)} 円`, C.red)}
      </Row>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.round(ramp(f, at(0.1), 60) * BAD.case.ok);
  return (
    <Center gap={34}>
      <Caps items={[[0, `大文字と 小文字を 変えて、${num(BAD.case.tried)} 通り`, C.gold], [at(0.4), `${num(BAD.case.ok)} 回とも、チャージ できた`, C.red]]} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(50, 26px)', gap: 6 }}>
        {Array.from({ length: BAD.case.tried }, (_, i) => <div key={i} style={{ height: 15, borderRadius: 4, background: i < n ? C.red : '#33334a' }} />)}
      </div>
      <Pop d={at(0.66)}><Card color={C.red} style={{ ...box(1300, 170), ...col }}><Title size={70} color={C.red}>カード 1 枚が、{num(BAD.case.yen)} 円</Title></Card></Pop>
    </Center>
  );
};
const Small = () => {
  const at = useAt();
  const r = (d: number, t: string, v: string) => <Pop d={d}><Card color={GREEN} style={{ ...box(1560, 140), padding: '10px 50px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><Title size={46}>{t}</Title><Title size={46} color={GREEN}>{v}</Title></Card></Pop>;
  return (
    <Center gap={32}>
      <Caps items={[[0, '作った 人は、気づかない', C.gold], [at(0.84), 'どれも、思った とおり', C.red]]} />
      {r(at(0.2), '1 回目', `✔ ${num(BAD.sameTwice[0])} 円`)}
      {r(at(0.42), '同じ 文字を 貼り付けて、2 回目', `✔ ${BAD.sameTwice[1]} 円（断る）`)}
      {r(at(0.7), 'お客さんが 小文字で 入れる', '✔ 使える（親切）')}
      <Note>試して いないのは、「書き方を 変えた、2 回目」</Note>
    </Center>
  );
};
const Wss = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Card color={C.fire} style={{ ...box(1660, 230), ...col, gap: 18 }}><Mono size={64} color={C.gold}>CVE-2026-92899</Mono><Title size={44}>Apache WSS4J（通信の 確かめを する 部品）</Title></Card></Pop>
      <Pop d={at(0.55)}><Card style={{ ...box(1660, 280), ...col, gap: 24 }}><Title size={42} color={C.dim}>1 回だけの 合い言葉（Nonce）</Title><Title size={52}>1 度 使ったら、覚えて おく → <span style={{ color: GREEN }}>2 度目は 断る</span></Title></Card></Pop>
      <Note>CVSS 3.1 は 4.8（付けたのは CISA。NVD に 掲載）　直した 版：4.0.2 ／ 3.0.6 ／ 2.4.4</Note>
    </Center>
  );
};
const Wss2 = () => {
  const at = useAt();
  const b = REC.base64;
  return (
    <Center gap={36}>
      <Caps items={[[0, '覚えて いたのは、届いた 文字の まま', C.gold], [at(0.3), '空白を 1 つ 足す', C.red], [at(0.74), '盗み見た 通信を、もう一度 使えた', C.red]]} />
      <Pop d={at(0.04)}><Card style={{ ...box(1500, 140), ...col }}><Mono size={56}>{b.a}</Mono></Card></Pop>
      <Pop d={at(0.3)}><Card color={C.red} style={{ ...box(1500, 140), ...col }}><div style={{ display: 'flex', alignItems: 'center' }}><Mono size={56}>{b.b.slice(0, 4)}</Mono><span style={{ display: 'inline-block', width: 34, height: 60, background: C.red, borderRadius: 6 }} /><Mono size={56}>{b.b.slice(5)}</Mono></div></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.44)}><Card color={GREEN} style={{ ...box(730, 150), ...col }}><Title size={46}>元に 戻した 中身　<span style={{ color: GREEN }}>{b.sameBytes ? '同じ' : '違う'}</span></Title></Card></Pop>
        <Pop d={at(0.6)}><Card color={C.red} style={{ ...box(730, 150), ...col }}><Title size={46}>文字と しては　<span style={{ color: C.red }}>{b.sameText ? '同じ' : '違う'}</span></Title></Card></Pop>
      </Row>
      <Note>文字は、手元の Python で base64 に した 例。本物の 部品や 通信は 使って いない</Note>
    </Center>
  );
};
const J4 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '先に、ひらがなに 直す', GREEN], [at(0.28), 'それから、ノートと くらべる', GREEN], [at(0.56), 'どう 書いても、2 皿目だと 分かる', GREEN]]} />
      <Stall paper="ハナコ" dm={at(0.08)} mid={<Card color={GREEN} style={{ ...box(290, 480), padding: '16px 10px', ...col, gap: 24 }}><Big size={90}>✏️</Big><Title size={38} color={C.dim}>直すと</Title><Paper size={54}>はなこ</Paper></Card>} notes={[['はなこ ✔', 0, GREEN]]} dr={at(0.6)} cr={GREEN} right={<><Big size={110}>🙅</Big><Title size={42} color={GREEN}>2 皿目は</Title><Title size={42} color={GREEN}>ありません</Title></>} />
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [12], at: at(0.18) }, { lines: [13], at: at(0.56) }, { lines: [15], at: at(0.68) }]} fontSize={38} width={1700} />
      <Match items={[['clean', '先に そろえる', GREEN, at(0.2)], ['code in USED', 'そろえた 形で くらべる', GREEN, at(0.56)], ['USED.add', 'そろえた 形で 書く', GREEN, at(0.68)]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  const c = (d: number, a: string, b: string, was: string) => <Pop d={d}><Card color={GREEN} style={{ ...box(800, 360), padding: '10px', ...col, gap: 20 }}><Title size={42} color={C.dim}>{a}</Title><Title size={110} color={GREEN}>{b}</Title><Title size={38} color={C.dim}>{was}</Title></Card></Pop>;
  return (
    <Center gap={36}>
      <Row gap={40}>
        {c(at(0.04), `${num(GOOD.case.tried)} 通りで 使えた 回数`, `${GOOD.case.ok} 回`, `直す前は ${num(BAD.case.ok)} 回`)}
        {c(at(0.5), 'ほかの お客さん', `${num(GOOD.people.ok)} 人`, `${num(GOOD.people.tried)} 人の うち。直す前と 同じ`)}
      </Row>
      <Pop d={at(0.3)}><Card color={GREEN} style={{ ...box(1640), padding: '26px 20px' }}><Title size={44}>「-」の 場所を 変えた {num(GOOD.hyphen.tried)} 通りでも、{GOOD.hyphen.ok} 回だけ</Title></Card></Pop>
      <Note>800 人の 打ち方は、そのまま・小文字・「-」なし・空白で 区切る、の 4 とおり</Note>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '32px 10px' };
  const ln = (t: string, c: string = C.text) => <div><Mono size={42} color={c}>{t}</Mono></div>;
  return (
    <Center gap={36}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>くらべる 前に、大文字に そろえた。安全？</Title></Row>
      <Pop><Card style={{ ...box(1640), padding: '28px 60px', textAlign: 'left' }}>
        <Pop d={at(0.3)} style={{ background: '#ffd23f22', borderLeft: `6px solid ${C.gold}`, marginLeft: -20, paddingLeft: 14 }}>{ln('text = text.upper()', C.gold)}</Pop>
        {ln('if text in USED:')}{ln('    return 0')}{ln('USED.add(text)')}{ln('code = clean(text)')}{ln('return add_money(code)')}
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
    <Center gap={36}>
      <Title size={58} color={C.red}>B　まだ 危ない（「-」が 残って いる）</Title>
      <Row gap={30}>
        {REC.hyphen3.map((t, i) => <Pop key={t} d={at(0.2 + i * 0.1)}><Card color={C.red} style={{ ...box(530, 170), padding: '10px', ...col, gap: 12 }}><Mono size={46}>{t}</Mono><Title size={36} color={C.red}>+{num(REC.price)} 円</Title></Card></Pop>)}
      </Row>
      <Pop d={at(0.48)}><Card color={C.red} style={{ ...box(1650, 180), ...col }}><Title size={70} color={C.red}>{num(REC.upperOnly.hyphen.ok)} 回で、また {num(REC.upperOnly.hyphen.yen)} 円</Title></Card></Pop>
      <Note>大文字と 小文字の {num(REC.upperOnly.case.tried)} 通りは、{REC.upperOnly.case.ok} 回だけに なった。「-」の 場所は、まだ 変えられる</Note>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Card color={GREEN} style={{ ...box(1660), padding: '34px 20px', ...col, gap: 26 }}><Title size={50}>台帳の <span style={{ color: C.gold }}>カードの ほうに</span>「使用済み」と 付ける</Title><Row gap={40}><Mono size={46}>HKTM7RQPWXNB</Mono><Sticker size={38} delay={at(0.35)} color={GREEN}>使用済み</Sticker></Row><Title size={38} color={C.dim}>どう 書いても、たどり着く カードは 1 枚</Title></Card></Pop>
      <Pop d={at(0.58)}><Card color={GREEN} style={{ ...box(1660), padding: '34px 20px', ...col, gap: 20 }}><Title size={50}>テストは、<span style={{ color: C.gold }}>書き方を 変えた、2 回目</span></Title><Title size={38} color={C.dim}>小文字・「-」なし・空白 入り</Title></Card></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={GREEN} style={{ ...box(1640), padding: '40px 20px' }}><Title size={58}>先に <span style={{ color: GREEN }}>そろえて</span>、それから <span style={{ color: GREEN }}>確かめる</span></Title></Card></Pop>
      <Pop d={at(0.5)}><Card color={C.gold} style={{ ...box(1640), padding: '40px 20px' }}><Title size={58}><span style={{ color: C.gold }}>確かめた 形</span>と、<span style={{ color: C.gold }}>使う 形</span>は、同じに する</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-180', '形を そろえる 前に 確かめる'], ['OWASP Top 10:2025 A06', '安全でない 設計（近い 項目）'], ['ASVS V1.1.1', '処理の 前に、1 度だけ 形を そろえる']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="「はなこ」と「ハナコ」" />,
  j1: J1,
  j2: J2,
  j3: J3,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab154_two_spellings" />,
  clean: Clean,
  code: Code,
  through: Through,
  run: Run,
  small: Small,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  wss: Wss,
  wss2: Wss2,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j4: J4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab154_two_spellings" at={useAt()} />,
};
