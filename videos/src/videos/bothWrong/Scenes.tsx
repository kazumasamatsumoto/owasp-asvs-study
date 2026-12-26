import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab152.json';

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

/** カメラの映像。on のフレームから映る（それまでは、鍵の画面） */
const Feed: React.FC<{ on: number; w?: number; h?: number }> = ({ on, w = 860, h = 440 }) => {
  const f = useCurrentFrame();
  const show = ramp(f, on, 10);
  return (
    <div style={{ position: 'relative', width: w, height: h, borderRadius: 20, overflow: 'hidden', border: `4px solid ${show > 0.5 ? C.red : C.line}`, background: '#0a0a10', boxShadow: '0 24px 60px #0008' }}>
      <div style={{ position: 'absolute', inset: 0, ...col, opacity: 1 - show }}><Big size={150}>🔒</Big></div>
      <div style={{ position: 'absolute', inset: 0, opacity: show, background: 'linear-gradient(#4a4060 0 66%, #6b4a38 66%)' }}>
        <div style={{ position: 'absolute', left: 60, top: 80, fontSize: 110 }}>🪟</div>
        <div style={{ position: 'absolute', left: 250, bottom: 40, fontSize: 190, lineHeight: 1 }}>🛋️</div>
        <div style={{ position: 'absolute', left: 510, bottom: 44, fontSize: 110, lineHeight: 1 }}>🐈</div>
        <div style={{ position: 'absolute', right: 40, bottom: 60, fontSize: 130, lineHeight: 1 }}>🪴</div>
        <div style={{ position: 'absolute', left: 24, top: 18 }}><Title size={32}>花子さんの 居間</Title></div>
        <div style={{ position: 'absolute', right: 24, top: 18, opacity: Math.floor(f / 15) % 2 ? 1 : 0.35 }}><Title size={32} color={C.red}>● LIVE</Title></div>
      </div>
    </div>
  );
};
const Field: React.FC<{ label: string; value: string; mark?: React.ReactNode; color?: string }> = ({ label, value, mark, color = C.text }) => (
  <div style={{ width: 600, boxSizing: 'border-box', background: '#ffffff10', borderRadius: 14, padding: '16px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <div style={{ textAlign: 'left' }}><div style={{ display: 'flex' }}><Title size={30} color={C.dim}>{label}</Title></div><Mono size={52} color={color}>{value}</Mono></div>{mark}
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Caps size={56} items={[[0, '花子さんの 部屋が、知らない 人の スマホに', C.red], [at(0.58), 'パスワードは、でたらめの「aaaa」', C.gold]]} />
      <Row gap={50}>
        <Pop><Card style={{ ...box(720, 480), ...col, gap: 24 }}><Row gap={20}><Big size={80}>🕵️</Big><Title size={44}>知らない 人の スマホ</Title></Row><Field label="会員名" value="hanako" /><Field label="パスワード" value={REC.wrongPassword} color={C.red} /></Card></Pop>
        <Pop d={4}><Feed on={at(0.22)} w={900} h={480} /></Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（会社も カメラも 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={40}>
      <Pop><Card color={C.red} style={{ ...box(1560, 330), ...col, gap: 10 }}><Title size={44} color={C.dim}>でたらめの パスワードで 開いた カメラ</Title><Title size={130} color={C.red}>{num(Math.round(ramp(f, at(0.12), 26) * BAD.stranger))} 台</Title><Title size={46} color={C.gold}>{num(REC.cameras)} 台の うち、全部</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.48)}><Card color={GREEN} style={{ ...box(760, 220), ...col, gap: 18 }}><Title size={42} color={C.dim}>パスワードの 確かめ</Title><Title size={60} color={GREEN}>✔ して いる</Title></Card></Pop>
        <Pop d={at(0.74)}><Card color={C.gold} style={{ ...box(760, 220), ...col, gap: 18 }}><Title size={42} color={C.dim}>間違って いた 所</Title><Title size={60} color={C.gold}>たった 1 語</Title></Card></Pop>
      </Row>
      <Note>会員名は、アプリの 口コミ欄に 出ていて、だれでも 分かる</Note>
    </Center>
  );
};

/** 預かり所：店長の頼み方／お客さん → 新人さん */
const Desk: React.FC<{ order: React.ReactNode; orderColor?: string; od?: number; left: React.ReactNode; mid: React.ReactNode; right: React.ReactNode; ld?: number; md?: number; rd?: number }> = ({ order, orderColor = C.gold, od = 0, left, mid, right, ld = 0, md = 0, rd = 0 }) => (
  <div style={{ ...col, gap: 30 }}>
    <div style={{ height: 120 }}><Pop d={od}><div style={{ background: '#ffffff12', border: `3px solid ${orderColor}`, borderRadius: 18, padding: '18px 40px', display: 'flex', alignItems: 'center', gap: 24 }}><Big size={64}>🧑‍💼</Big><Title size={46} color={orderColor}>{order}</Title></div></Pop></div>
    <Row gap={40}>
      <Pop d={ld}><Card style={{ ...box(500, 400), padding: '16px 10px', ...col, gap: 20 }}>{left}</Card></Pop>
      <Pop d={md}><Card style={{ ...box(560, 400), padding: '16px 10px', ...col, gap: 20 }}>{mid}</Card></Pop>
      <Pop d={rd}><Card style={{ ...box(500, 400), padding: '16px 10px', ...col, gap: 20 }}>{right}</Card></Pop>
    </Row>
  </div>
);
const Tag = () => <><Big size={130}>🧳</Big><Title size={44}>花子さんの かばん</Title><Title size={44} color={C.gold}>札は 52 番</Title></>;
const Checks: React.FC<{ d1: number; d2: number }> = ({ d1, d2 }) => (
  <><Row gap={16}><Big size={90}>🙋</Big><Title size={42}>新人さん</Title></Row>
    <Pop d={d1}><Title size={46}>番号　<span style={{ color: C.red }}>✘ 違う</span></Title></Pop>
    <Pop d={d2}><Title size={46}>名前　<span style={{ color: GREEN }}>✔ 合っている</span></Title></Pop></>
);
const J1 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Caps items={[[0, 'ホテルの、荷物の 預かり所', C.gold], [at(0.34), '返す 時に、名前と 番号を 確かめる', C.gold], [at(0.7), '店長が、新人さんに 頼む', C.gold]]} />
      <Desk order="断るのは、どんな 人？" od={at(0.72)} left={<Tag />} mid={<><Big size={130}>🙋</Big><Title size={44}>新人さん</Title></>} md={at(0.12)} right={<><Title size={44} color={C.dim}>確かめる こと</Title><Title size={56}>① 名前</Title><Title size={56}>② 札の 番号</Title></>} rd={at(0.38)} />
    </Center>
  );
};
const Stranger = () => <><Big size={130}>🕵️</Big><Title size={44}>「花子です」</Title><Title size={44} color={C.red}>「番号は… 9 番」</Title></>;
const J2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Caps items={[[0, '店長の 頼み方', C.gold], [at(0.4), 'そこへ、知らない 人が 来る', C.red]]} />
      <Desk order="名前も 番号も 違う 人は、断ってね" left={<Stranger />} ld={at(0.42)} mid={<><Big size={130}>🙋</Big><Title size={44}>「はい、店長」</Title></>} right={<Tag />} />
    </Center>
  );
};
const J3 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Caps items={[[0, '新人さんは、2 つとも 確かめた', C.gold], [at(0.4), '「両方 違う」わけでは ない', C.red], [at(0.68), '言われた とおり、渡した', C.red]]} />
      <Desk order="名前も 番号も 違う 人は、断ってね" left={<Stranger />} mid={<Checks d1={at(0.04)} d2={at(0.18)} />} right={<><Big size={130}>🧳</Big><Title size={44} color={C.red}>知らない 人へ</Title><Title size={44} color={C.red}>渡した ✘</Title></>} rd={at(0.7)} />
    </Center>
  );
};

/** 断る条件を、2 つの札と、つなぐ言葉で見せる */
const Cond: React.FC<{ word: string; mean: string; color: string; d1?: number; dw?: number; d2?: number; s1?: string; s2?: string }> = ({ word, mean, color, d1 = 0, dw = 0, d2 = 0, s1, s2 }) => (
  <Row gap={30}>
    <Pop d={d1}><Card style={{ ...box(560, 180), padding: '10px', ...col, gap: 10 }}><Title size={44}>会員名が 違う</Title>{s1 ? <Title size={36} color={C.dim}>{s1}</Title> : null}</Card></Pop>
    <Pop d={dw}><div style={{ ...col, width: 420, gap: 6 }}><Mono size={84} color={color}>{word}</Mono><Title size={38} color={color}>{mean}</Title></div></Pop>
    <Pop d={d2}><Card style={{ ...box(560, 180), padding: '10px', ...col, gap: 10 }}><Title size={44}>パスワードが 違う</Title>{s2 ? <Title size={36} color={C.dim}>{s2}</Title> : null}</Card></Pop>
  </Row>
);
const Code = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [7], at: 0 }, { lines: [8], at: at(0.82) }]} fontSize={38} width={1760} />
      <Cond word="and" mean="どちらも" color={C.red} d1={at(0.2)} dw={at(0.36)} d2={at(0.44)} />
    </Center>
  );
};
const Through = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Caps items={[[0, '会員名は、口コミ欄から 写す', C.gold], [at(0.3), 'パスワードは、でたらめ', C.gold], [at(0.6), '「両方 違う」では ないので、断らない', C.red], [at(0.84), '9　映る', C.red]]} />
      <Row gap={40}>
        <Pop><Card style={{ ...box(560, 420), padding: '20px', ...col, gap: 24 }}><Title size={40} color={C.dim}>アプリの 口コミ欄</Title><Big size={70}>⭐⭐⭐⭐⭐</Big><Mono size={50} color={C.gold}>hanako</Mono><Title size={36}>「猫の 留守番に 便利です」</Title></Card></Pop>
        <Pop d={at(0.18)}><Card style={{ ...box(680, 420), padding: '20px', ...col, gap: 28 }}><Field label="会員名" value="hanako" mark={<Title size={40} color={GREEN}>✔ 合う</Title>} /><Pop d={at(0.34)}><Field label="パスワード" value={REC.wrongPassword} color={C.red} mark={<Title size={40} color={C.red}>✘ 違う</Title>} /></Pop></Card></Pop>
        <Pop d={at(0.84)}><Card color={C.red} style={{ ...box(380, 420), padding: '20px', ...col, gap: 24 }}><Big size={130}>📹</Big><Title size={60} color={C.red}>映る</Title></Card></Pop>
      </Row>
      <Note>口コミは 説明用の もの</Note>
    </Center>
  );
};

const mark = (ok: boolean) => <span style={{ color: ok ? GREEN : C.red }}>{ok ? '✔ 正しい' : '✘ 違う'}</span>;
/** 組み合わせ 1 つ分。o は正しい、x は違う。1 つ目が会員名、2 つ目がパスワード */
const Combo: React.FC<{ k: 'oo' | 'ox' | 'xo' | 'xx'; opened: boolean; d: number; rd?: number; hot?: boolean; h?: number }> = ({ k, opened, d, rd = d, hot, h = 220 }) => {
  const right = opened === (k === 'oo');
  const c = right ? GREEN : C.red;
  return (
    <Pop d={d}><Card color={hot ? C.gold : C.line} style={{ ...box(780, h), padding: '10px 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ ...col, alignItems: 'flex-start', gap: 14 }}><Title size={40}>会員名　{mark(k[0] === 'o')}</Title><Title size={40}>パスワード　{mark(k[1] === 'o')}</Title></div>
      <Pop d={rd}><Title size={62} color={c}>{opened ? '映る' : '断る'}</Title></Pop>
    </Card></Pop>
  );
};
const Small = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Caps items={[[0, '作った人も、試した', C.gold], [at(0.64), '2 つとも、思った とおり', GREEN], [at(0.82), 'だから、安心して しまう', C.red]]} />
      <Row gap={40}><Combo k="oo" opened={BAD.combos.oo} d={at(0.16)} rd={at(0.3)} /><Combo k="xx" opened={BAD.combos.xx} d={at(0.38)} rd={at(0.54)} /></Row>
      <Row gap={40}>{[0, 1].map((i) => <div key={i} style={{ width: 780, height: 220, boxSizing: 'border-box', border: `4px dashed ${C.line}`, borderRadius: 24, ...col }}><Title size={90} color={C.dim}>？</Title></div>)}</Row>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Caps items={[[0, '組み合わせは、4 つ ある', C.gold], [at(0.24), '片方だけ 違う 2 つを、試して いない', C.gold], [at(0.58), 'そこも、映る', C.red], [at(0.74), '4 つの うち、3 つで 開く', C.red]]} />
      <Row gap={40}><Combo k="oo" opened={BAD.combos.oo} d={0} /><Combo k="xx" opened={BAD.combos.xx} d={0} /></Row>
      <Row gap={40}><Combo k="ox" opened={BAD.combos.ox} d={at(0.24)} rd={at(0.58)} hot /><Combo k="xo" opened={BAD.combos.xo} d={at(0.34)} rd={at(0.64)} hot /></Row>
    </Center>
  );
};
const Proxy = () => {
  const at = useAt();
  const c = (d: number, a: string, b: string) => <Pop d={d}><Card style={{ ...box(420, 260), padding: '10px', ...col, gap: 18 }}><Title size={46}>{a}</Title><Title size={34} color={C.dim}>{b}</Title></Card></Pop>;
  const and = <Pop d={at(0.76)}><Mono size={64} color={C.red}>and</Mono></Pop>;
  return (
    <Center gap={50}>
      <Pop><Title size={54} color={C.gold}>中継ソフト proxy.py　CVE-2021-3116</Title></Pop>
      <Row gap={30}>{c(at(0.32), '形が 違う', '2 つに 分かれない')}{and}{c(at(0.44), '方式が 違う', 'Basic では ない')}{and}{c(at(0.56), '合い言葉が 違う', '名前と パスワード')}</Row>
      <Caps items={[[at(0.76), '断るのは、3 つとも 違う 時だけ', C.red]]} />
      <Note>Python の 中継サーバー。2.3.1 で 修正</Note>
    </Center>
  );
};
const Proxy2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Caps items={[[0, '形さえ 合えば、どんな 名前でも 通る', C.red], [at(0.42), '直した 所は、and → or の 2 か所', GREEN], [at(0.78), 'NVD の CVSS 3.1 は 7.5（High）', C.gold]]} />
      <Row gap={40}>
        <Pop><Card color={C.red} style={{ ...box(780, 330), padding: '20px', ...col, gap: 28 }}><Title size={42} color={C.dim}>発見した 人の 試し</Title><Mono size={64}>x:x</Mono><Title size={46} color={C.red}>名前も パスワードも x で 通る</Title></Card></Pop>
        <Pop d={at(0.42)}><Card color={GREEN} style={{ ...box(780, 330), padding: '20px', ...col, gap: 30 }}><Title size={42} color={C.dim}>直した 所</Title>{[0, 1].map((i) => <div key={i}><Mono size={60} color={C.red}>and</Mono><Mono size={60} color={C.dim}>{'  →  '}</Mono><Mono size={60} color={GREEN}>or</Mono></div>)}</Card></Pop>
      </Row>
      <Note>NVD の 分類は CWE-697（正しくない 比べ方）。CWE-480 の 例に 挙げたのは MITRE</Note>
    </Center>
  );
};
const J4 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Caps items={[[0, '頼み方を、変える', GREEN], [at(0.68), '9 番の 人は、断れる', GREEN]]} />
      <Desk order="どちらか 1 つでも 違ったら、断ってね" orderColor={GREEN} od={at(0.16)} left={<Stranger />} mid={<Checks d1={at(0.6)} d2={at(0.66)} />} right={<><Big size={130}>✋</Big><Title size={44} color={GREEN}>「お渡し</Title><Title size={44} color={GREEN}>できません」</Title></>} rd={at(0.76)} />
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.18) }]} fontSize={38} width={1760} />
      <Cond word="or" mean="どちらか 1 つでも" color={GREEN} d1={at(0.3)} dw={at(0.5)} d2={at(0.34)} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={40}>
        <Pop><Card color={GREEN} style={{ ...box(780, 230), ...col, gap: 12 }}><Title size={40} color={C.dim}>でたらめで 開いた カメラ</Title><Pop d={at(0.36)}><Title size={100} color={GREEN}>{GOOD.stranger} 台</Title></Pop></Card></Pop>
        <Pop d={at(0.6)}><Card color={GREEN} style={{ ...box(780, 230), ...col, gap: 12 }}><Title size={40} color={C.dim}>見られる 持ち主</Title><Title size={100} color={GREEN}>{num(GOOD.owners)} 人</Title></Card></Pop>
      </Row>
      <Row gap={40}><Combo k="oo" opened={GOOD.combos.oo} d={at(0.1)} h={165} /><Combo k="xx" opened={GOOD.combos.xx} d={at(0.14)} h={165} /></Row>
      <Row gap={40}><Combo k="ox" opened={GOOD.combos.ox} d={at(0.18)} h={165} /><Combo k="xo" opened={GOOD.combos.xo} d={at(0.22)} h={165} /></Row>
    </Center>
  );
};
const Three: React.FC<{ d: number }> = ({ d }) => (
  <Row gap={20}>
    {['会員名が 違う', 'パスワードが 違う', '6 けたが 違う'].map((t, i) => (
      <Row key={t} gap={20}>{i ? <Pop d={i === 2 ? d : 0}><Mono size={56} color={C.red}>and</Mono></Pop> : null}<Pop d={i === 2 ? d : 0}><div style={{ width: 410, boxSizing: 'border-box', border: `3px solid ${i === 2 ? C.gold : C.line}`, borderRadius: 16, padding: '26px 6px' }}><Title size={40} color={i === 2 ? C.gold : C.text}>{t}</Title></div></Pop></Row>
    ))}
  </Row>
);
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '32px 10px' };
  return (
    <Center gap={44}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>3 つ目の 確かめを、and で 足すと？</Title></Row>
      <Pop><Card style={{ ...box(1640), padding: '36px 10px', ...col, gap: 28 }}><Title size={40} color={C.dim}>断る 条件（📱 スマホに 届く 6 けたの 数字を 足した）</Title><Three d={at(0.24)} /></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.76)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　安全に なる</Title></Card></Pop>
        <Pop d={at(0.86)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　ならない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const combos = Object.entries(REC.threeAnd.combos);
  return (
    <Center gap={32}>
      <Title size={54} color={C.red}>B　ならない（断るのは、3 つとも 違う 人だけ）</Title>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 390px)', gap: 22 }}>
        {combos.map(([k, open], i) => {
          const c = open === (k === 'ooo') ? GREEN : C.red;
          return (
            <Pop key={k} d={at(0.36) + i * 5}><div style={{ height: 190, boxSizing: 'border-box', background: C.panel, border: `3px solid ${c}`, borderRadius: 18, ...col, gap: 14 }}>
              <Row gap={22}>{['名', 'パ', '6'].map((t, j) => <Title key={t} size={38}>{t}<span style={{ color: k[j] === 'o' ? GREEN : C.red }}>{k[j] === 'o' ? '✔' : '✘'}</span></Title>)}</Row>
              <Title size={50} color={c}>{open ? '映る' : '断る'}</Title>
            </div></Pop>
          );
        })}
      </div>
      <Row gap={40}>
        <Pop d={at(0.6)}><Card color={C.red} style={{ ...box(780), padding: '20px 10px' }}><Title size={42}>2 つの 確かめ　4 通り中 {Object.values(BAD.combos).filter(Boolean).length} 通り</Title></Card></Pop>
        <Pop d={at(0.76)}><Card color={C.red} style={{ ...box(780), padding: '20px 10px' }}><Title size={42}>3 つの 確かめ　<span style={{ color: C.red }}>8 通り中 {REC.threeAnd.opens} 通り</span></Title></Card></Pop>
      </Row>
      <Note>名＝会員名　パ＝パスワード　6＝6 けたの 数字。全部 or に すると、開くのは {REC.threeOr.opens} 通り</Note>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, 'テストは、1 つだけ 間違える', C.gold], [at(0.44), '「許す 条件」で 書く', GREEN]]} />
      <Row gap={40}><Combo k="ox" opened={GOOD.combos.ox} d={at(0.1)} /><Combo k="xo" opened={GOOD.combos.xo} d={at(0.16)} /></Row>
      <Pop d={at(0.46)}><Card color={GREEN} style={{ ...box(1600), padding: '34px 20px', ...col, gap: 26 }}>
        <Title size={46}>会員名が <span style={{ color: GREEN }}>合っていて</span>、パスワードも <span style={{ color: GREEN }}>合っていたら</span>、見せる</Title>
        <Title size={42}>こちらは <Mono size={50} color={GREEN}>and</Mono> が 正解。声に 出して 読んだ とおりに なる</Title>
      </Card></Pop>
      <Note>どちらの 書き方でも、当てはまらない 時は 断る</Note>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={GREEN} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}>「どれか 1 つでも 違ったら 断る」は、<Mono size={64} color={GREEN}>or</Mono></Title></Card></Pop>
      <Pop d={at(0.5)}><Card color={C.gold} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}><span style={{ color: C.gold }}>1 つだけ 間違えた</span> テストを、必ず 入れる</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-480', '演算子の 間違い'], ['OWASP Top 10:2025 A07', '認証の 不備'], ['ASVS V8.2.2', '自分の データだけを 見られる こと']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="両方ちがう人だけ" />,
  j1: J1,
  j2: J2,
  j3: J3,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab152_both_wrong" />,
  code: Code,
  through: Through,
  small: Small,
  run: Run,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  proxy: Proxy,
  proxy2: Proxy2,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j4: J4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab152_both_wrong" at={useAt()} />,
};
