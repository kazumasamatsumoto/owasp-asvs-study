import { interpolate, useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { Terminal } from '../../parts/Terminal';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab125.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const PHONE = `${REC.phone.slice(0, 3)}-${REC.phone.slice(3, 7)}-${REC.phone.slice(7)}`;
const INK = '#222';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 14 });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][] }> = ({ items }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 60 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={46} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

const day = (d: string) => d.split('-').map(Number).join('/');
const short = (m: string, n = 14) => (m.length > n + 2 ? `${m.slice(0, n)}…` : m);

/** 図書館が公開した表。mark と同じ印の行は、hitAt から赤くなる */
const Table: React.FC<{ rows: string[][]; mark?: string; hitAt?: number; w?: number; size?: number; title?: string }> = ({ rows, mark, hitAt = 0, w = 980, size = 32, title = '🏛️ 貸出の 記録（匿名）' }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: w, background: '#f8fafc', borderRadius: 22, overflow: 'hidden', boxShadow: '0 18px 50px #0009', fontFamily: sans, fontWeight: 900, color: INK }}>
      <div style={{ background: '#0e7490', color: '#fff', fontSize: 36, padding: '16px 30px' }}>{title}</div>
      {rows.map(([m, d, b], i) => {
        const hit = m === mark && f >= hitAt;
        return (
          <div key={i} style={{ display: 'flex', gap: 24, alignItems: 'center', padding: '12px 30px', fontSize: size, borderBottom: '2px solid #cbd5e1', background: hit ? '#fecaca' : undefined, whiteSpace: 'nowrap' }}>
            <span style={{ fontFamily: mono, fontSize: size * 0.86, width: size * 9.2, flexShrink: 0, color: hit ? '#b91c1c' : '#64748b', fontVariantLigatures: 'none' }}>{short(m)}</span>
            <span style={{ width: size * 2.9, flexShrink: 0 }}>{day(d)}</span>
            <span>{b}</span>
          </div>
        );
      })}
    </div>
  );
};
const booksOf = (m: string) => BAD.books.map(([d, b]) => [m, d, b]);

const Search: React.FC<{ d?: number }> = ({ d = 0 }) => {
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [d, d + 40], [0, PHONE.length], clamp));
  return <Card color={C.gold} style={{ ...box(640), padding: '18px 30px' }}><Title size={34} color={C.dim}>👨 太郎さんが 入れたもの</Title><Mono size={56} color={C.gold}>{PHONE.slice(0, n) || ' '}</Mono></Card>;
};

const Hook = () => {
  const at = useAt();
  return (
    <Center row gap={70}>
      <div style={{ width: 680, display: 'flex', flexDirection: 'column', gap: 44, alignItems: 'center' }}>
        <Pop><Title size={58}>🏛️ 図書館「<span style={{ color: GREEN }}>匿名です</span>」</Title></Pop>
        <Pop d={at(0.34)}><Search d={at(0.38)} /></Pop>
        <Pop d={at(0.66)}><Title size={62} color={C.red}>花子さんの 本が 出た</Title></Pop>
        <Note>手元の テスト用アプリの 記録<br />（人も 本も 番号も 架空のもの）</Note>
      </div>
      <Pop d={at(0.62)}><Table rows={booksOf(BAD.hanakoMark)} mark={BAD.hanakoMark} hitAt={at(0.66)} size={36} w={1000} title="🔍 同じ 印の 行" /></Pop>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [at(0.6), at(0.84)], [0, BAD.recovered], clamp));
  return (
    <Center gap={42}>
      <Row gap={40}>
        <Pop><Card style={col(560, 190)}><Title size={40} color={C.dim}>名前</Title><Title size={50}>消した</Title></Card></Pop>
        <Pop d={at(0.16)}><Card style={col(1000, 190)}><Title size={40} color={C.dim}>電話番号 → 64 文字</Title><Mono size={25} color={C.gold}>{BAD.hanakoMark}</Mono></Card></Pop>
      </Row>
      <Pop d={at(0.56)}><Title size={50}>元に 戻った 電話番号</Title><Title size={150} color={C.red}>{n} 人 <span style={{ fontSize: 64 }}>／ {BAD.people} 人</span></Title></Pop>
      <Pop d={at(0.84)}><Row><Title size={52} color={C.gold}>{BAD.seconds} 秒</Title><Sticker>CWE-759</Sticker></Row></Pop>
    </Center>
  );
};

/** ジュースのコップ。色は中身で決まる */
const Glass: React.FC<{ color: string; label?: React.ReactNode; s?: number; ring?: string }> = ({ color, label, s = 1, ring }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
    <div style={{ width: 150 * s, height: 200 * s, boxSizing: 'border-box', border: `${7 * s}px solid ${ring ?? '#e2e8f0'}`, borderTop: 'none', borderRadius: `0 0 ${34 * s}px ${34 * s}px`, position: 'relative', overflow: 'hidden', background: '#ffffff14' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '80%', background: color }} />
    </div>
    {label ? <Title size={40 * s}>{label}</Title> : null}
  </div>
);
const FRUITS: [string, string, string][] = [['🍎', 'りんご', '#eab308'], ['🍊', 'みかん', '#f97316'], ['🍓', 'いちご', '#fb7185'], ['🍇', 'ぶどう', '#7c3aed'], ['🥝', 'キウイ', '#84cc16']];
const SECRET = FRUITS[2];

const J1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={60}>
        <Pop><Title size={170}>{SECRET[0]}</Title></Pop>
        <Pop d={at(0.04)}><Title size={90} color={GREEN}>→</Title></Pop>
        <Pop d={at(0.08)}><Glass color={SECRET[2]} s={1.4} /></Pop>
        <Pop d={at(0.22)}><Title size={90} color={C.red}>✕→</Title></Pop>
        <Pop d={at(0.24)}><Title size={170} color={C.dim}>？</Title></Pop>
      </Row>
      <Caps items={[[at(0.22), '元の くだものには、戻せない', C.text], [at(0.5), 'だから、中身は 分からない？', C.gold]]} />
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const found = f >= at(0.84);
  return (
    <Center gap={44}>
      <Row gap={70}>
        <Pop><Glass color={SECRET[2]} label="ひみつの 1 杯" s={1.15} ring={C.gold} /></Pop>
        <Title size={70} color={C.fire}>＝？</Title>
        <Row gap={34}>
          {FRUITS.map(([e, name, c], i) => <Pop key={name} d={at(0.46 + i * 0.06)}><div style={{ opacity: found && name !== SECRET[1] ? 0.3 : 1 }}><Glass color={c} label={<>{e}<br />{name}</>} ring={found && name === SECRET[1] ? C.red : undefined} /></div></Pop>)}
        </Row>
      </Row>
      <Caps items={[[at(0.06), '同じ くだものからは、いつも 同じ 味', C.gold], [at(0.46), '5 種類なら、5 杯 作って 比べるだけ', C.gold], [at(0.84), '中身は いちご！', C.red]]} />
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={40}><Card style={box(640)}><Title size={46}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(820)}><Title size={46}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={30}>
      {row('🍓 くだもの', '電話番号', 0)}
      {row('🥤 ジュース', 'ハッシュ（64 文字の 印）', at(0.06))}
      {row('🥤🥤🥤 全部 作って 比べる', 'ありえる 番号を 全部 試す', at(0.34))}
      <Pop d={at(0.66)}><Title size={72} color={C.red}>CWE-759</Title></Pop>
      <Pop d={at(0.7)}><Title size={36} color={C.dim}>ソルト（混ぜ物）を 使わない ハッシュ</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.28) }]} fontSize={30} width={1760} />
      <Caps items={[[at(0.29), '7　電話番号を、SHA-256 に 通す', C.gold], [at(0.72), '材料は、電話番号だけ', C.red]]} />
    </Center>
  );
};
const Typed = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={46}>👨 太郎さん「花子さんの 番号は、<span style={{ color: C.gold }}>会社の 連絡網</span>に ある」</Title></Pop>
      <Pop d={at(0.3)}><Terminal title="太郎さんの パソコン" lines={[`$ printf ${REC.phone} | shasum -a 256`, BAD.typed]} at={at(0.36)} perLine={24} fontSize={34} width={1500} /></Pop>
      <Pop d={at(0.6)}><Table rows={BAD.sample.slice(1, 5)} mark={BAD.typed} hitAt={at(0.84)} w={1200} size={32} title={`🏛️ 図書館が 公開した 表（${BAD.rows.toLocaleString()} 行）`} /></Pop>
    </Center>
  );
};
const Books = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Table rows={booksOf(BAD.typed)} mark={BAD.typed} w={1400} size={46} title={`🔍 同じ 印の 行　${BAD.books.length} 件`} /></Pop>
      <Pop d={at(0.62)}><Title size={54} color={C.red}>👩 会社の だれにも、まだ 話していない</Title></Pop>
    </Center>
  );
};
const All = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const p = interpolate(f, [at(0.3), at(0.72)], [0, 1], clamp);
  const n = Math.floor(p * REC.tried);
  const got = Math.round(p * BAD.recovered);
  const fmt = (x: string) => `${x.slice(0, 3)}-${x.slice(3, 7)}-${x.slice(7)}`;
  const seen = BAD.phones.slice(0, 20);
  return (
    <Center gap={30}>
      <Row gap={50}>
        <Card style={col(760, 190)}><Title size={38} color={C.dim}>試した 番号</Title><Mono size={66} color={C.gold}>{n.toLocaleString()}</Mono></Card>
        <Card color={C.red} style={col(760, 190)}><Title size={38} color={C.dim}>戻った 番号</Title><Title size={84} color={C.red}>{got} 人</Title></Card>
      </Row>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 380px)', gap: '8px 20px' }}>
        {seen.map((x, i) => <div key={x} style={{ fontFamily: mono, fontWeight: 800, fontSize: 32, color: C.text, textAlign: 'center', opacity: p * seen.length > i ? 1 : 0.08 }}>{fmt(x)}</div>)}
      </div>
      <Pop d={at(0.72)}><Title size={52} color={C.gold}>{BAD.seconds} 秒で、{BAD.recovered} 人 全員</Title></Pop>
      <Note>番号は 演習用の 090-0 で 始まるものだけ。1 台の パソコンでの 記録。画面は {seen.length} 人分</Note>
    </Center>
  );
};

const Taxi = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50} color={C.gold}>🚕 ニューヨークの タクシーの 記録（2014 年）</Title>
      <Row gap={36}>
        <Pop d={at(0.16)}><Card style={col(520, 230)}><Title size={36} color={C.dim}>乗車の 記録</Title><Title size={56}>1 億 7,300 万回</Title></Card></Pop>
        <Pop d={at(0.38)}><Card style={col(520, 230)}><Title size={36} color={C.dim}>運転手と 車の 番号</Title><Title size={50}>MD5 の ハッシュ</Title></Card></Pop>
        <Pop d={at(0.62)}><Card color={C.red} style={col(520, 230)}><Title size={36} color={C.dim}>全部 戻すのに</Title><Title size={56} color={C.red}>2 時間 未満</Title></Card></Pop>
      </Row>
      <Pop d={at(0.5)}><Title size={44}>ありえる 番号は、合わせて 約 2,200 万だけ</Title></Pop>
      <Pop d={at(0.78)}><Title size={44} color={C.red}>運転手の 収入や、住む 場所まで 推測できる、と 指摘</Title></Pop>
      <Note>Vijay Pandurangan さんの 記事「On Taxis and Rainbows」（2014 年 6 月）から</Note>
    </Center>
  );
};
const Logo = () => {
  const at = useAt();
  return (
    <>
      <div style={{ position: 'absolute', top: 80, left: 0, right: 0 }}><Title size={48} color={C.gold}>CVE-2026-57263　Siemens LOGO! Soft Comfort（V9 より 前）</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>ファイルの パスワードを、ソルトなしの SHA-256 で 保存。分類は CWE-759</Title></div>
      <CvssCard score="6.8" sev="Medium" source="CVSS 3.1（Siemens）" at={at} chips={[['AV:L', 'ファイルを 得た人が'], ['PR:N', '権限なしで'], ['C:H', '情報が 大きく もれる']]} />
      <div style={{ position: 'absolute', bottom: 295, left: 0, right: 0 }}><Note>採点は 開発元の Siemens（NVD の 採点は 無し）。2026 年 12 月 26 日 時点</Note></div>
    </>
  );
};

const Ticket: React.FC<{ no: string; s?: number }> = ({ no, s = 1 }) => <div style={{ background: '#fef3c7', color: INK, border: `${6 * s}px dashed #b45309`, borderRadius: 20, padding: `${26 * s}px ${36 * s}px`, fontFamily: mono, fontWeight: 800, fontSize: 52 * s }}>{no}</div>;
const J3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={50}>
      <Row gap={70}>
        <Pop><div style={{ opacity: f >= at(0.36) ? 0.25 : 1 }}><Glass color={SECRET[2]} s={1.3} label="渡さない" /></div></Pop>
        <Pop d={at(0.5)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.52)}><Title size={110}>🎲</Title></Pop>
        <Pop d={at(0.58)}><Ticket no={OK.hanakoMark.slice(0, 6)} s={1.4} /></Pop>
      </Row>
      <Caps items={[[at(0.3), 'ジュースは、渡さない', GREEN], [at(0.5), '代わりに、くじで 引いた 番号札', GREEN], [at(0.76), '札を 調べても、くだものは 分からない', GREEN]]} />
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.12) }]} fontSize={31} width={1760} />
      <Caps items={[[at(0.13), '7　1 人に 1 つ、でたらめな 印を 引く', GREEN], [at(0.42), '電話番号は、材料に 使わない', GREEN], [at(0.64), '同じ人の 行には、同じ 印（研究に 使える）', GREEN]]} />
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop><Table rows={OK.sample} mark={BAD.typed} w={960} size={32} title="🏛️ 直した後の 表" /></Pop>
      <div style={{ width: 720, display: 'flex', flexDirection: 'column', gap: 34, alignItems: 'center' }}>
        <Pop d={at(0.12)}><Card style={box(700)}><Title size={34} color={C.dim}>花子さんの 番号の ハッシュ</Title><Mono size={40}>{short(OK.typed)}</Mono></Card></Pop>
        <Pop d={at(0.36)}><Title size={64} color={GREEN}>見つかった 行　{OK.books.length} 件</Title></Pop>
        <Pop d={at(0.56)}><Card color={GREEN} style={box(700)}><Title size={34} color={C.dim}>{REC.tried.toLocaleString()} 個を 全部 試す</Title><Title size={64} color={GREEN}>戻った 番号　{OK.recovered} 人</Title></Card></Pop>
      </div>
    </Center>
  );
};
const Check = () => {
  const at = useAt();
  const line = (icon: string, a: string, b: string, d: number) => <Pop d={d}><Card color={GREEN} style={{ ...box(1500), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40, padding: '20px 40px' }}><Title size={64}>{icon}</Title><Title size={44} color={C.dim}>{a}</Title><Title size={56} color={C.fire}>→</Title><Title size={46} color={GREEN}>{b}</Title></Card></Pop>;
  return (
    <Center gap={30}>
      <Pop><Title size={48} color={C.gold}>「あの日、あの本を 借りた人」で、分かることも ある</Title></Pop>
      {line('📅', '12 月 3 日', '12 月', at(0.38))}
      {line('📕', '1 人しか 借りていない 本', '表から 外す', at(0.54))}
      {line('✂️', '研究に 要らない 項目', '載せない', at(0.72))}
      <Note>次の 公開と つなげたいときは、番号と 印の 対応表を、図書館の 外に 出さない</Note>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><Title size={66}>ハッシュは、戻せなくても、<span style={{ color: C.red }}>当てられる</span></Title></Pop>
      <Pop d={at(0.46)}><Title size={62} color={C.gold}>電話番号や 誕生日は、<br />ハッシュにしても 匿名に ならない</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-759', 'ソルトを 使わない 一方向ハッシュ'], ['OWASP A04:2025', '暗号化の 失敗'], ['ASVS V14.1.1', '大事な データを 見つけて 分類する'], ['ASVS V14.2.6', '必要な 最小限だけを 返す']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(620, 88), padding: '12px 30px' };
  return (
    <Center gap={28}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={46}>もっと 長い SHA-512 に 換えた</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.14) }]} fontSize={29} width={1500} /></Pop>
      <Pop d={at(0.4)}><Title size={46}>印は 2 倍の {HALF.hanakoMark.length} 文字。<span style={{ color: C.gold }}>これで 安心？</span></Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.62)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　安心</Title></Card></Pop>
        <Pop d={at(0.7)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const r = (name: string, x: typeof BAD, d: number) => <Pop d={d}><Card color={C.red} style={{ ...box(1500), display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 44px' }}><Mono size={46} color={C.gold}>{name}</Mono><Title size={42} color={C.dim}>{x.hanakoMark.length} 文字</Title><Title size={46}>{x.seconds} 秒</Title><Title size={50} color={C.red}>{x.recovered} 人 全員</Title></Card></Pop>;
  return (
    <Center gap={36}>
      <Title size={68} color={C.red}>B　まだ 危ない</Title>
      <Pop d={at(0.18)}><Title size={50}>印が 長くなっても、電話番号の 数は 増えない</Title></Pop>
      {r('SHA-256', BAD, at(0.44))}
      {r('SHA-512', HALF, at(0.56))}
      <Note>halfway.py を 手元で 動かした 記録（どちらも 1,000 万個を 全部 試した）</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ミックスジュース" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab125_same_juice" />,
  code: Code,
  typed: Typed,
  books: Books,
  all: All,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  taxi: Taxi,
  logo: Logo,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  fixRec: FixRec,
  check: Check,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab125_same_juice" at={useAt()} />,
};
