import { interpolate, interpolateColors, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab143.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const BLUE = '#7c9cff';
const PW = BAD.sample[0][1] as string;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const ramp = (f: number, a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], clamp);

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 48 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 68 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** 店から届いたメール */
const Mail: React.FC<{ body: React.ReactNode; w?: number }> = ({ body, w = 860 }) => (
  <div style={{ width: w, background: '#f3f5fa', borderRadius: 26, overflow: 'hidden', boxShadow: '0 24px 60px #0008' }}>
    <div style={{ background: '#b3262e', padding: '18px 30px' }}><Title size={40}>📩 りんごの お取り寄せの店</Title></div>
    <div style={{ padding: '30px 40px 38px', fontFamily: sans, fontWeight: 900, color: '#222', fontSize: 36, lineHeight: 1.6, textAlign: 'center' }}>{body}</div>
  </div>
);
const MailPw = () => <Mail body={<><div style={{ color: '#667', fontSize: 32 }}>花子さま</div>パスワードは<div style={{ marginTop: 8 }}><Mono size={58} color="#d3123d">{PW}</Mono></div>です</>} />;

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [at(0.68), at(0.9)], [0, BAD.found], clamp));
  return (
    <Center gap={34}>
      <Caps size={56} items={[[0, '「パスワードを 忘れた」を 押したら…', C.text], [at(0.62), `会員 ${REC.people} 人の パスワードが、読まれた`, C.red]]} />
      <Row gap={60}>
        <Pop d={at(0.18)}><MailPw /></Pop>
        <Pop d={at(0.64)}>
          <Card color={C.red} style={{ ...box(720), padding: '30px 20px' }}>
            {BAD.sample.slice(0, 4).map(([m, p], i) => (
              <div key={m} style={{ opacity: ramp(f, at(0.68 + i * 0.05)), display: 'flex', justifyContent: 'space-between', padding: '4px 14px' }}><Mono size={34} color={C.dim}>{m}</Mono><Mono size={34} color={C.gold}>{p}</Mono></div>
            ))}
            <div style={{ height: 14 }} />
            <Title size={88} color={C.red}>{n} 人</Title>
          </Card>
        </Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（店も 人も パスワードも 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const w = { ...box(760), padding: '34px 10px' };
  return (
    <Center gap={48}>
      <Row gap={40}><Title size={56}>親切？</Title><Pop d={at(0.2)}><Title size={64} color={C.red}>⚠️ 危ない 店の 印</Title></Pop></Row>
      <Row gap={30}>
        <Pop d={at(0.38)}><Card color={C.gold} style={w}><div style={{ fontSize: 120, lineHeight: 1.15 }}>🍎</div><Title size={44}>店が 元の パスワードを <span style={{ color: C.gold }}>読める</span></Title></Card></Pop>
        <Pop d={at(0.62)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.66)}><Card color={C.red} style={w}><div style={{ fontSize: 120, lineHeight: 1.15 }}>🥷</div><Title size={44}>店に 入った 人も <span style={{ color: C.red }}>読める</span></Title></Card></Pop>
      </Row>
    </Center>
  );
};

/** 合い言葉を書いた紙 */
const Paper: React.FC<{ children: React.ReactNode; w?: number }> = ({ children, w = 420 }) => <div style={{ width: w, background: '#fbf6e6', borderRadius: 8, padding: '18px 20px', boxSizing: 'border-box', boxShadow: '0 12px 30px #0008', fontFamily: sans, fontWeight: 900, fontSize: 36, color: '#222', textAlign: 'center' }}>{children}</div>;
/** 金庫。open で扉が開き、中の紙が見える */
const Safe: React.FC<{ open: number; w?: number; papers?: string[] }> = ({ open, w = 520, papers = ['しろと さんぽ'] }) => (
  <div style={{ position: 'relative', width: w, height: w * 0.8, background: '#4a5268', borderRadius: 22, border: '10px solid #6b7590', boxSizing: 'border-box', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 22, background: '#171b26', borderRadius: 10, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center', justifyContent: 'center' }}>{papers.map((p) => <Paper key={p} w={w * 0.7}>{p}</Paper>)}</div>
    <div style={{ position: 'absolute', inset: 14, background: '#8792ad', borderRadius: 10, transform: `translateX(${-open * 105}%)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: w * 0.3, height: w * 0.3, borderRadius: '50%', border: '14px solid #4a5268', background: '#c5cde0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: w * 0.13 }}>🔒</div>
    </div>
  </div>
);
const J1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const inside = ramp(f, at(0.4), 18);
  const open = interpolate(f, [at(0.3), at(0.36), at(0.5), at(0.56), at(0.72), at(0.8)], [0, 1, 1, 0, 0, 1], clamp);
  return (
    <Center gap={40}>
      <Caps items={[[0, '花子さんと 店の、合い言葉', C.text], [at(0.27), '紙に 書いて、金庫に しまう', C.gold], [at(0.66), '忘れたら、開けて、読んで 教えてくれる', GREEN]]} />
      <Row gap={90}>
        <Pop><div style={{ textAlign: 'center', width: 380 }}><div style={{ fontSize: 190, lineHeight: 1.1 }}>👩</div><Title size={42}>花子さん</Title></div></Pop>
        <div style={{ width: 420, height: 110, opacity: 1 - inside, transform: `translateX(${inside * 260}px)` }}><Pop d={at(0.12)}><Paper>しろと さんぽ</Paper></Pop></div>
        <div style={{ position: 'relative' }}>
          <Safe open={open} papers={f > at(0.48) ? ['しろと さんぽ'] : []} />
        </div>
      </Row>
      <div style={{ height: 76 }}><Pop d={at(0.82)}><Title size={50} color={GREEN}>🧑‍💼「合い言葉は『しろと さんぽ』ですよ」</Title></Pop></div>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const open = ramp(f, at(0.5), 20);
  return (
    <Center gap={40}>
      <Caps items={[[0, '鍵は、店の 引き出しの 中', C.gold], [at(0.25), 'どろぼうが、両方 持っていったら…', C.red], [at(0.72), '金庫が どんなに 丈夫でも、同じこと', C.red]]} />
      <Row gap={70}>
        <Pop d={at(0.04)}><Card color={C.gold} style={{ ...box(400), padding: '30px 10px' }}><div style={{ fontSize: 150, lineHeight: 1.15 }}>🔑</div><Title size={42} color={C.gold}>引き出しの 鍵</Title></Card></Pop>
        <Title size={90} color={C.fire}>＋</Title>
        <Safe open={open} papers={['しろと さんぽ', 'とりと あめ', 'ゆきと やま']} />
        <Pop d={at(0.27)}><div style={{ textAlign: 'center', width: 380 }}><div style={{ fontSize: 190, lineHeight: 1.1 }}>🥷</div><Pop d={at(0.52)}><Title size={42} color={C.red}>全員の 紙が 読める</Title></Pop></div></Pop>
      </Row>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number, c: string) => (
    <Pop d={d}><Card color={c} style={{ width: 1560, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '26px 40px' }}><div style={{ flex: 1 }}><Title size={46}>{a}</Title></div><Title size={56} color={C.fire}>＝</Title><div style={{ flex: 1, textAlign: 'center' }}><Title size={46} color={c}>{b}</Title></div></Card></Pop>
  );
  return (
    <Center gap={30}>
      {row('📄 紙', 'パスワード', at(0.03), BLUE)}
      {row('🔒 金庫', '暗号化', at(0.14), BLUE)}
      {row('🔑 引き出しの 鍵', '元に 戻せる', at(0.28), C.red)}
      <Pop d={at(0.52)}><Title size={52} color={C.red}>元に 戻せる 形での、パスワードの 保存　CWE-257</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <CodePanel snippet={K.CODE} maxLines={9} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.12) }, { lines: [12], at: at(0.35) }, { lines: [17], at: at(0.64) }]} fontSize={38} width={1700} />
      <Caps items={[[at(0.12), '7　暗号化して、しまう', C.gold], [at(0.35), '12　元に 戻して、くらべる', C.gold], [at(0.64), '17　元に 戻して、メールに 書く', C.red]]} />
    </Center>
  );
};
const LogScene = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const back = f > at(0.52);
  return (
    <Center gap={24}>
      <Row gap={30}>
        <Pop d={at(0.18)}><Card color={C.gold} style={{ ...box(560), padding: '18px 10px' }}><Title size={42} color={C.gold}>📒 名簿（{REC.people} 人）</Title></Card></Pop>
        <Pop d={at(0.3)}><Card color={C.gold} style={{ ...box(860), padding: '18px 10px' }}><Title size={42} color={C.gold}>⚙️ 設定ファイル（🔑 鍵）</Title></Card></Pop>
      </Row>
      <Card color={back ? C.red : C.line} style={{ width: 1450, boxSizing: 'border-box', padding: '24px 44px' }}>
        {BAD.saved.map(([m, s], i) => {
          const on = f > at(0.52) + i * 5;
          return <div key={m} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0' }}><Mono size={42} color={C.dim}>{m}</Mono><Mono size={42} color={on ? C.gold : C.text}>{on ? BAD.sample[i][1] : `${s}…`}</Mono></div>;
        })}
      </Card>
      <Pop d={at(0.6)}><Title size={58} color={C.red}>{REC.people} 人中 {BAD.found} 人　<span style={{ color: C.text }}>かかった 時間 {(BAD.ms / 1000).toFixed(4)} 秒</span></Title></Pop>
    </Center>
  );
};
const Album = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Card color={C.gold} style={{ ...box(1300), padding: '26px 20px' }}><Mono size={76} color={C.gold}>{PW}</Mono><Title size={42} color={C.dim}>{PW.length} 文字。長くて、当てるのは 難しい</Title></Card></Pop>
      <Pop d={at(0.42)}><Title size={54} color={C.red}>それでも、読まれた</Title></Pop>
      <Pop d={at(0.58)}><Card color={C.red} style={{ width: 1300, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 50, padding: '26px 30px' }}>
        <div style={{ fontSize: 130, lineHeight: 1.1 }}>🖼️</div>
        <div><Title size={42} color={C.dim}>別の 会社の 写真アルバム</Title><Title size={50} color={C.red}><Mono size={56} color={C.red}>{BAD.album[0]}</Mono>　{BAD.album[1]}</Title></div>
      </Card></Pop>
      <Note>同じ パスワードを 使っていると、ほかの 店の 扉まで 開く</Note>
    </Center>
  );
};
const Blue = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={52} color={C.gold}>Explorance Blue　CVE-2025-57796</Title></Pop>
      <Row gap={40}>
        <Pop d={at(0.34)}><Card color={BLUE} style={{ ...box(720), padding: '30px 10px' }}><div style={{ fontSize: 100, lineHeight: 1.15 }}>🔒</div><Title size={44} color={BLUE}>元に 戻せる 暗号</Title></Card></Pop>
        <Pop d={at(0.52)}><Card color={C.red} style={{ ...box(720), padding: '30px 10px' }}><div style={{ fontSize: 100, lineHeight: 1.15 }}>🔑</div><Title size={44} color={C.red}>鍵は、プログラムに 固定</Title></Card></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.66)}><Card color={C.fire} style={{ ...box(720), padding: '22px 10px' }}><Title size={50} color={C.fire}>危険度 6.8 / 10</Title></Card></Pop>
        <Pop d={at(0.86)}><Card color={GREEN} style={{ ...box(720), padding: '22px 10px' }}><Title size={50} color={GREEN}>8.14.12 で 修正</Title></Card></Pop>
      </Row>
      <Note>2026-01-28 公開。CVSS 3.1（NVD に 掲載）。NVD の 説明に、悪用の 報告は 書かれていない</Note>
    </Center>
  );
};

/** 絵の具のつぼ */
const Pot: React.FC<{ color: string; w?: number; label?: string }> = ({ color, w = 150, label }) => (
  <div style={{ textAlign: 'center' }}>
    <svg width={w} height={w} viewBox="0 0 100 100">
      <path d="M12 30 H88 L80 88 Q79 95 72 95 H28 Q21 95 20 88 Z" fill="#dfe5f2" />
      <path d="M17 42 H83 L77 84 Q76 89 71 89 H29 Q24 89 23 84 Z" fill={color} />
      <rect x={8} y={22} width={84} height={11} rx={5} fill="#aab4cb" />
    </svg>
    {label ? <Title size={36} color={C.dim}>{label}</Title> : null}
  </div>
);
const PAINT: [string, string][] = [['し', '#e8465a'], ['ろ', '#3f7de0'], ['と', '#f2c230'], ['…', '#f3f3f3']];
const MIXED = '#8a6fa8';
const J3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const mix = ramp(f, at(0.36), 26);
  return (
    <Center gap={44}>
      <Caps items={[[0, '紙に 書くのを、やめる', C.text], [at(0.2), '合い言葉の とおりに、絵の具を 混ぜる', C.gold], [at(0.46), '残すのは、できた 色だけ', GREEN], [at(0.68), '次に 来たら、もう 1 度 混ぜて、くらべる', GREEN]]} />
      <Row gap={50}>
        <Row gap={16}>{PAINT.map(([l, c], i) => <Pop key={l} d={at(0.22 + i * 0.03)}><Pot color={c} label={l} /></Pop>)}</Row>
        <Pop d={at(0.34)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.36)}><Pot color={interpolateColors(mix, [0, 1], ['#e8465a', MIXED])} w={300} label="店に 残る 色" /></Pop>
        <Pop d={at(0.72)}><Title size={90} color={GREEN}>＝</Title></Pop>
        <Pop d={at(0.72)}><Pot color={MIXED} w={300} label="今日 混ぜた 色" /></Pop>
      </Row>
      <div style={{ height: 70 }}><Pop d={at(0.86)}><Title size={52} color={GREEN}>✅ 花子さん、本人です</Title></Pop></div>
    </Center>
  );
};
const J4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={56}>
        <Pop><Pot color={MIXED} w={320} /></Pop>
        <Pop d={at(0.12)}><Title size={110} color={C.red}>✕ →</Title></Pop>
        <div style={{ opacity: 0.35 }}><Row gap={16}>{PAINT.map(([l, c]) => <Pot key={l} color={c} />)}</Row></div>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.34)}><Card style={{ ...box(720), padding: '26px 10px' }}><Title size={46}>🧑‍💼 店の 人にも、できない</Title></Card></Pop>
        <Pop d={at(0.6)}><Card color={GREEN} style={{ ...box(880), padding: '26px 10px' }}><Title size={46} color={GREEN}>🥷 盗んでも、合い言葉は 読めない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <CodePanel snippet={K.FIX} maxLines={11} steps={[{ lines: [], at: 0 }, { lines: [10], at: at(0.12) }, { lines: [16], at: at(0.46) }, { lines: [21], at: at(0.72) }]} fontSize={34} width={1780} />
      <Caps items={[[at(0.12), '10　絵の具を 混ぜる 所 ＝ ハッシュ', GREEN], [at(0.46), '16　混ぜた 後だけを、しまう', GREEN], [at(0.72), '21　もう 1 度 混ぜて、くらべる', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  const [head, url] = GOOD.mail.split(': ');
  return (
    <Center gap={18}>
      <Title size={44} color={GREEN}>直した 後の 記録</Title>
      <Pop d={at(0.12)}><Card color={GREEN} style={{ ...box(1500), padding: '14px 10px' }}><Title size={42} color={C.dim}>同じ 名簿と 鍵を 盗まれても</Title><Title size={76} color={GREEN}>元に 戻せた 人　{GOOD.found} 人</Title></Card></Pop>
      <Pop d={at(0.42)}><Mail w={1500} body={<>{head}<div><Mono size={42} color="#1d5fd1">{url}</Mono></div></>} /></Pop>
      <Note>正しい パスワードなら、今までどおり ログインできる（確かめるのは 1 回 0.3 秒ほど）</Note>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(800), padding: '30px 10px' };
  return (
    <Center gap={40}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>鍵を 別の 場所に 移した。安心？</Title></Row>
      <Row gap={40}>
        <Pop d={at(0.1)}><Card color={C.gold} style={{ ...box(620), padding: '24px 10px' }}><div style={{ fontSize: 100, lineHeight: 1.15 }}>🍎</div><Title size={42}>店：名簿と アプリ</Title></Card></Pop>
        <Pop d={at(0.22)}><Title size={80} color={C.fire}>⇠ ⇢</Title></Pop>
        <Pop d={at(0.22)}><Card color={C.gold} style={{ ...box(620), padding: '24px 10px' }}><div style={{ fontSize: 100, lineHeight: 1.15 }}>🔑</div><Title size={42}>別の 場所：鍵だけ</Title></Card></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.44)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　名簿だけでは 読めない。安心</Title></Card></Pop>
        <Pop d={at(0.76)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ {REC.people} 人分 読める</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [at(0.5), at(0.85)], [0, BAD.mails_with_password], clamp));
  return (
    <Center gap={36}>
      <Title size={58} color={C.red}>B　まだ、読める</Title>
      <Row gap={30}>
        <Pop d={at(0.12)}><Card color={C.gold} style={{ ...box(720), padding: '26px 10px' }}><Title size={46} color={C.gold}>🔑 アプリは、鍵を 使える</Title></Card></Pop>
        <Pop d={at(0.3)}><Card color={C.red} style={{ ...box(860), padding: '26px 10px' }}><Title size={46} color={C.red}>🥷「忘れた」を 全員分 動かす</Title></Card></Pop>
      </Row>
      <Pop d={at(0.46)}><Card style={{ ...box(1610), padding: '26px 10px' }}><Mono size={48} color={C.gold}>{BAD.mail}</Mono><div style={{ height: 14 }} /><Title size={64} color={C.red}>パスワードが 出てきた メール　{n} 通</Title></Card></Pop>
      <Note>直した 後の アプリで 同じことを すると、{GOOD.mails_with_password} 通</Note>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  const row = (i: string, t: React.ReactNode, d: number) => <Pop d={d}><Card color={GREEN} style={{ width: 1600, boxSizing: 'border-box', padding: '34px 30px' }}><Title size={48}>{i}　{t}</Title></Card></Pop>;
  return (
    <Center gap={40}>
      <Pop><Title size={52} color={C.gold}>📩 自分の パスワードが、メールで 届いたら</Title></Pop>
      {row('1', <>同じものを 使っている、<span style={{ color: GREEN }}>ほかの サイトを 先に 変える</span></>, at(0.3))}
      {row('2', <>サイトごとに、<span style={{ color: GREEN }}>違う パスワード</span>に する</>, at(0.72))}
      <Note>覚えきれない 分は、パスワード管理アプリに 任せる</Note>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={C.red} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}>店が 読めるものは、<span style={{ color: C.red }}>どろぼうも 読める</span></Title></Card></Pop>
      <Pop d={at(0.5)}><Card color={GREEN} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}>パスワードは、<span style={{ color: GREEN }}>店にも 元に 戻せない 形</span>で</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-257', '元に 戻せる 形での パスワードの 保存'], ['ASVS V11.4.2', 'パスワード用の ハッシュで しまう'], ['ASVS V6.4.3', '忘れた時は、安全な 手順で 決め直す']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="金庫の中の紙" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab143_mailed_password" />,
  code: Code,
  log: LogScene,
  album: Album,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  blue: Blue,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  j4: J4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab143_mailed_password" at={useAt()} />,
};
