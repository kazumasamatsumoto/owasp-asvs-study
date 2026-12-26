import { interpolate, useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab135.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const INK = '#222';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;
const ramp = (f: number, a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], clamp);

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 46 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 60 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

const ICON: Record<string, string> = { 卵焼き: '🍳', オムレツ: '🍳', ゆで卵: '🥚', 茶わん蒸し: '🍮', スクランブルエッグ: '🍳', 親子丼の具: '🍚', ごはん: '🍚', みかん: '🍊', うどん: '🍜', えびフライ: '🍤', ヨーグルト: '🥛' };
type Egg = { name: string; made_of: string; place: number; mark: string };
const pick = (r: { egg: Egg[] }, name: string) => r.egg.find((e) => e.name === name)!;
/** 印の札。wrong なら赤、正しければ緑 */
const Mark: React.FC<{ mark: string; wrong: boolean; size?: number }> = ({ mark, wrong, size = 44 }) => (
  <span style={{ background: wrong ? '#d9103a' : '#15803d', color: '#fff', borderRadius: 12, padding: '4px 20px', fontSize: size, whiteSpace: 'nowrap' }}>卵 {mark}</span>
);
/** 献立アプリの画面 */
const App: React.FC<{ rec: { egg: Egg[] }; names: string[]; ds: number[]; w?: number; size?: number; pad?: number }> = ({ rec, names, ds, w = 980, size = 44, pad = 14 }) => (
  <div style={{ width: w, boxSizing: 'border-box', background: '#fff', borderRadius: 26, border: '6px solid #64748b', overflow: 'hidden', fontFamily: sans, fontWeight: 900, color: INK }}>
    <div style={{ background: '#e2e8f0', padding: '14px 26px', fontSize: 34 }}>🏫 給食の 献立アプリ</div>
    <div style={{ padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      {names.map((n, i) => {
        const e = pick(rec, n);
        return (
          <Pop key={n} d={ds[i]}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f1f5f9', borderRadius: 16, padding: `${pad}px 24px`, fontSize: size }}>
              <span style={{ whiteSpace: 'nowrap' }}>{ICON[n]} {n}</span>
              <Mark mark={e.mark} wrong={(e.mark === 'あり') !== (e.place >= 0)} size={size} />
            </div>
          </Pop>
        );
      })}
    </div>
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Caps size={54} items={[[0, '卵焼きが「卵 なし」？', C.red], [at(0.62), '親子丼は、正しく「卵 あり」なのに', C.gold]]} />
      <App rec={BAD} names={['卵焼き', 'オムレツ', 'ゆで卵', '親子丼の具']} ds={[0, at(0.32), at(0.42), at(0.62)]} w={1100} size={52} pad={16} />
      <Note>手元の テスト用アプリの 記録（学校も 献立も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const egg = BAD.egg.filter((e) => e.place >= 0);
  const f = useCurrentFrame();
  return (
    <Center gap={26}>
      <Title size={42} color={C.dim}>1 か月の 献立 {REC.dishes} 品のうち、卵が 入った 料理 <span style={{ color: C.gold, fontSize: 70 }}>{BAD.foods.卵.has} 品</span></Title>
      <div style={{ width: 1700, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
        {egg.map((e, i) => {
          const miss = e.mark === 'なし' && f >= at(0.3);
          return <Pop key={e.name} d={2 + i}><div style={{ background: miss ? '#5a0b1c' : C.panel, border: `4px solid ${miss ? C.red : GREEN}`, borderRadius: 16, padding: '14px 4px', textAlign: 'center', fontFamily: sans, fontWeight: 900, fontSize: 30, color: C.text, whiteSpace: 'nowrap' }}>{e.name}<div style={{ fontSize: 34, color: miss ? C.red : GREEN }}>{miss ? '卵 なし ✕' : f >= at(0.3) ? '卵 あり' : '🥚'}</div></div></Pop>;
        })}
      </div>
      <Row gap={50}>
        <Pop d={at(0.34)}><Title size={54} color={C.red}>見落とし {BAD.foods.卵.missed.length} 品</Title></Pop>
        <Pop d={at(0.62)}><Title size={46}>👧 花子さん（卵アレルギー）は、この印を 見ている</Title></Pop>
      </Row>
    </Center>
  );
};

/** 電車の絵。x は電車の左、駅は 4 つ。sea 番目が海の駅 */
const T: React.FC<{ x: number; y: number; size: number; fill?: string; anchor?: 'start' | 'middle'; children: React.ReactNode }> = ({ x, y, size, fill = C.text, anchor = 'middle', children }) => <text x={x} y={y} textAnchor={anchor} fontSize={size} fill={fill} fontFamily={sans} fontWeight={900}>{children}</text>;
const ST = [230, 640, 1050, 1460];
const Rail: React.FC<{ x: number; door: number; rider: string; off?: number; children?: React.ReactNode }> = ({ x, door, rider, off = 0, children }) => (
  <svg width={1700} height={600} viewBox="0 0 1700 600">
    <rect x={1290} y={470} width={410} height={130} fill="#0369a1" opacity={0.55} /><T x={1610} y={560} size={60}>🌊</T>
    <rect x={0} y={462} width={1700} height={12} fill="#64748b" />
    {ST.map((s, i) => (
      <g key={s}>
        <circle cx={s} cy={468} r={18} fill={i === 3 ? C.gold : '#fff'} />
        <T x={s} y={530} size={36} fill={i === 3 ? C.gold : C.dim}>{i === 3 ? '海の 駅' : ['町の 駅', '川の 駅', '森の 駅'][i]}</T>
      </g>
    ))}
    <g transform={`translate(${x - 190} 250)`}>
      <rect x={0} y={0} width={380} height={190} rx={28} fill="#16a34a" /><rect x={0} y={130} width={380} height={18} fill="#fef3c7" />
      <rect x={26} y={34} width={90} height={78} rx={10} fill="#bae6fd" /><rect x={264} y={34} width={90} height={78} rx={10} fill="#bae6fd" />
      <T x={309} y={96} size={56}>🧑‍✈️</T>
      {off < 1 ? <T x={71} y={96} size={56}>{rider}</T> : null}
      <rect x={140} y={30} width={100} height={160} fill="#0b2e18" />
      <rect x={140} y={30} width={50 - door * 40} height={160} fill="#22c55e" stroke="#0b2e18" strokeWidth={3} /><rect x={190 + door * 40} y={30} width={50 - door * 40} height={160} fill="#22c55e" stroke="#0b2e18" strokeWidth={3} />
      <circle cx={80} cy={204} r={20} fill="#334155" /><circle cx={300} cy={204} r={20} fill="#334155" />
    </g>
    {children}
  </svg>
);
const Say: React.FC<{ x: number; y: number; w: number; text: string; fill?: string; ink?: string; o: number; size?: number }> = ({ x, y, w, text, fill = '#fff', ink = INK, o, size = 42 }) => (
  <g opacity={o}><rect x={x} y={y} width={w} height={size * 2} rx={24} fill={fill} /><T x={x + w / 2} y={y + size * 1.35} size={size} fill={ink}>{text}</T></g>
);
const J1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const x = interpolate(f, [at(0.66), at(0.72), at(0.75), at(0.81), at(0.84), at(0.9)], [ST[0], ST[1], ST[1], ST[2], ST[2], ST[3]], clamp);
  const off = ramp(f, at(0.94), 8);
  return (
    <Center gap={6}>
      <Caps items={[[0, '太郎さんは、電車で 海に 行く', C.text], [at(0.24), '「海の 駅まで、あと 何駅ですか」', C.gold], [at(0.52), '返事は「3」', C.gold], [at(0.66), '3 つ目の 駅で 降りて、海に 着いた', GREEN]]} />
      <Rail x={x} door={ramp(f, at(0.9), 8)} rider="👦" off={off}>
        <Say x={40} y={130} w={330} text="あと 何駅？" o={ramp(f, at(0.24)) * (1 - ramp(f, at(0.64)))} />
        <Say x={400} y={130} w={130} text="3" fill={C.gold} o={ramp(f, at(0.52)) * (1 - ramp(f, at(0.64)))} />
        {[1, 2, 3].map((n) => <g key={n} opacity={ramp(f, at(0.54) + n * 4)}><T x={(ST[n - 1] + ST[n]) / 2} y={530} size={44} fill={C.gold}>{n}</T></g>)}
        {off >= 1 ? <T x={1230} y={440} size={90}>👦</T> : null}
      </Rail>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const away = interpolate(f, [at(0.8), at(1)], [0, 330], clamp);
  return (
    <Center gap={6}>
      <Caps items={[[0, '次の 日。いねむりから 起きて、また 聞いた', C.text], [at(0.3), '返事は「0」', C.gold], [at(0.42), '「0 なら、無いのか」と 座ったまま', C.red], [at(0.66), 'ドアが 閉まる', C.red], [at(0.76), '0 は「ここです」だったのに', C.gold]]} />
      <Rail x={ST[3] + away} door={1 - ramp(f, at(0.64), 10)} rider={f < at(0.12) ? '😴' : '👦'}>
        <Say x={1040} y={130} w={330} text="あと 何駅？" o={ramp(f, at(0.14)) * (1 - ramp(f, at(0.38)))} />
        <Say x={1480} y={130} w={130} text="0" fill={C.gold} o={ramp(f, at(0.3)) * (1 - ramp(f, at(0.76)))} />
        <Say x={960} y={130} w={440} text="💭 0… 無いのか" fill="#fecdd3" o={ramp(f, at(0.42)) * (1 - ramp(f, at(0.76)))} />
        <Say x={420} y={270} w={760} text="0 駅 ＝ この駅です！" fill={C.gold} o={ramp(f, at(0.78))} size={60} />
      </Rail>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number, col = C.gold) => <Pop d={d}><Row gap={36}><Card style={box(700)}><Title size={42}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={col} style={box(860)}><Title size={42} color={col === C.gold ? C.text : col}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={26}>
      {row('「あと 何駅？」', '「卵は、前から 何文字目？」', at(0.06))}
      {row('「0」 ＝ この駅', '「0」 ＝ いちばん 前に ある', at(0.32))}
      {row('「無いのか」と 座ったまま', '「卵 なし」と 印を 付けた', at(0.52), C.red)}
      <Pop d={at(0.7)}><Title size={60} color={C.red}>返事の 読み違え　CWE-253</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.12) }, { lines: [7], at: at(0.58) }]} fontSize={38} width={1700} />
      <Caps items={[[at(0.13), '6　何文字目に あるかを 答える', C.gold], [at(0.36), '数え始めは 0。無ければ -1', C.gold], [at(0.59), '7　0 より 大きい 時だけ「あり」', C.red], [at(0.82), '「いちばん 前」の 0 が、抜けている', C.red]]} />
    </Center>
  );
};
/** 原材料を 1 文字ずつの升に入れて、番号を付ける */
const Cells: React.FC<{ e: Egg; d: number; hit: number; max?: number }> = ({ e, d, hit, max = 11 }) => {
  const f = useCurrentFrame();
  const wrong = (e.mark === 'あり') !== (e.place >= 0);
  const on = f >= hit;
  const cs = [...e.made_of].slice(0, max);
  return (
    <Pop d={d}>
      <div style={{ width: 1720, display: 'flex', alignItems: 'center', gap: 24 }}>
        <div style={{ width: 330, textAlign: 'right' }}><Title size={40}>{ICON[e.name]} {e.name}</Title></div>
        <div style={{ width: 830, display: 'flex', gap: 6 }}>
          {cs.map((c, i) => {
            const h = on && i === e.place;
            return <div key={i} style={{ width: 68, textAlign: 'center' }}><div style={{ fontFamily: sans, fontWeight: 900, fontSize: 42, lineHeight: '70px', height: 70, borderRadius: 10, color: h ? INK : C.text, background: h ? C.gold : C.panel, border: `3px solid ${h ? C.gold : C.line}` }}>{c}</div><div style={{ fontFamily: mono, fontWeight: 800, fontSize: 28, color: h ? C.gold : C.dim }}>{i}</div></div>;
          })}
        </div>
        <Pop d={hit}><Mono size={64} color={C.gold}>{String(e.place)}</Mono></Pop>
        <Pop d={hit + 10}><Title size={46} color={wrong ? C.red : GREEN}>→ {e.mark} {wrong ? '✕' : '○'}</Title></Pop>
      </div>
    </Pop>
  );
};
const Count = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={30}><Mono size={46} color={C.gold}>{'made_of.find("卵")'}</Mono><Title size={42} color={C.dim}>の 返事（記録）</Title></Row>
      <Cells e={pick(BAD, '親子丼の具')} d={2} hit={at(0.2)} />
      <Cells e={pick(BAD, '卵焼き')} d={at(0.36)} hit={at(0.54)} />
      <Cells e={pick(BAD, 'ごはん')} d={at(0.7)} hit={at(0.76)} />
      <Caps size={42} items={[[at(0.56), '0 は「いちばん 前に ある」。なのに「なし」', C.red]]} />
    </Center>
  );
};
const Month = () => {
  const at = useAt();
  const foods = [['卵', '🥚', '卵焼き・オムレツ など'], ['小麦', '🌾', 'うどん・食パン など'], ['えび', '🦐', 'えびフライ・えびシュウマイ'], ['乳', '🥛', 'ヨーグルト']] as const;
  const ds = [at(0.22), at(0.44), at(0.58), at(0.72)];
  return (
    <Center gap={22}>
      <Pop><Card color={C.gold} style={{ ...box(1560), padding: '20px 30px' }}><Title size={40}>原材料は、<span style={{ color: C.gold }}>多く 使う ものから 順に</span> 書く → いちばん 多い ものが、いちばん 前</Title></Card></Pop>
      {foods.map(([k, icon, ex], i) => {
        const v = BAD.foods[k];
        return <Pop key={k} d={ds[i]}><Card color={C.red} style={{ width: 1560, boxSizing: 'border-box', padding: '14px 36px', display: 'flex', alignItems: 'center' }}><div style={{ width: 230, textAlign: 'left' }}><Title size={42}>{icon} {k}</Title></div><div style={{ flex: 1 }}><Title size={36} color={C.dim}>{ex}</Title></div><Title size={42} color={C.red}>見落とし {v.missed.length} ／ {v.has} 品</Title></Card></Pop>;
      })}
      <Pop d={at(0.84)}><Title size={58} color={C.red}>見落としは 全部で {BAD.missed_total} か所</Title></Pop>
    </Center>
  );
};
const Guard = () => {
  const at = useAt();
  const row = (text: string, mark: string, d: number) => {
    const pass = mark === 'なし';
    return <Pop d={d}><Card color={pass ? C.red : GREEN} style={{ width: 1500, boxSizing: 'border-box', padding: '26px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><Title size={46}>💬 {text}</Title><Title size={46} color={pass ? C.red : GREEN}>{pass ? '素通り ✕' : '✋ 断った'}</Title></Card></Pop>;
  };
  return (
    <Center gap={40}>
      <Pop><Title size={52}>掲示板の 見張りに 使うと…</Title></Pop>
      <Pop d={at(0.16)}><Title size={42} color={C.dim}>断る 言葉：<span style={{ color: C.gold }}>{REC.word}</span></Title></Pop>
      {row(`急募 ${REC.post}`, BAD.post_middle, at(0.3))}
      {row(REC.post, BAD.post_front, at(0.6))}
      <Pop d={at(0.78)}><Title size={46} color={C.red}>いちばん 前に 書くだけで、見つからない</Title></Pop>
    </Center>
  );
};

const Saml = () => (
  <>
    <div style={{ position: 'absolute', top: 60, left: 0, right: 0 }}><Title size={46} color={C.gold}>CVE-2018-7711　SimpleSAMLphp</Title><div style={{ height: 10 }} /><Title size={38} color={C.dim}>署名の 確認で エラー → 返事は <span style={{ color: C.red }}>-1</span> → PHP では「はい」→ 偽の 署名が 通る</Title><div style={{ height: 8 }} /><Note>1.15.4 より 前の 版。NVD の 分類は CWE-347（署名の 確かめ方の 不備）</Note></div>
    <CvssCard score="8.1" sev="High" source="NVD CVSS 3.0" at={useAt()} chips={[['AV:N', 'ネットの 向こうから'], ['PR:N', 'ログインは 要らない'], ['I:H', '偽の 署名が 通る']]} />
  </>
);
const Openssl = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={48} color={C.gold}>CVE-2008-5077　OpenSSL</Title></Pop>
      <Row gap={26}>
        <Pop d={at(0.28)}><Card style={box(480, 250)}><div style={{ fontSize: 90, lineHeight: 1.2 }}>📜💥</div><Title size={36}>壊れた 署名を 送る</Title></Card></Pop>
        <Pop d={at(0.44)}><Title size={70} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.46)}><Card color={C.red} style={box(480, 250)}><div style={{ fontSize: 90, lineHeight: 1.2 }}>🙉</div><Title size={36} color={C.red}>返事を 読み違える</Title></Card></Pop>
        <Pop d={at(0.7)}><Title size={70} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.72)}><Card color={C.red} style={box(480, 250)}><div style={{ fontSize: 90, lineHeight: 1.2 }}>🔓</div><Title size={36} color={C.red}>証明書の 確認を 素通り</Title></Card></Pop>
      </Row>
      <Title size={42}>NVD CVSS 2.0　<span style={{ color: C.fire, fontSize: 84 }}>5.8</span></Title>
      <Note>0.9.8i 以前。DSA・ECDSA の 鍵の 署名。NVD の 分類は CWE-20</Note>
    </Center>
  );
};

const J3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const good = f >= at(0.42);
  return (
    <Center gap={6}>
      <Caps items={[[0, '「あと 何駅？」と 数を 聞くから、読み違える', C.red], [at(0.42), '「海の 駅で、降りられますか」と 聞く', C.gold], [at(0.62), '返事は「はい」か「いいえ」', GREEN], [at(0.84), '0 の 出番が 無い', GREEN]]} />
      <Rail x={ST[3]} door={1} rider="👦" off={ramp(f, at(0.8), 6)}>
        {good ? <Say x={860} y={130} w={540} text="海の 駅で 降りられる？" o={ramp(f, at(0.42))} /> : <Say x={1040} y={130} w={330} text="あと 何駅？" o={1} />}
        {good ? <Say x={1450} y={130} w={200} text="はい！" fill={GREEN} o={ramp(f, at(0.64))} /> : <Say x={1480} y={130} w={130} text="0" fill={C.gold} o={ramp(f, at(0.16))} />}
        {f >= at(0.8) + 6 ? <T x={1230} y={440} size={90}>👦</T> : null}
      </Rail>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.14) }]} fontSize={38} width={1700} />
      <Caps items={[[at(0.16), '6　in で「あるか、無いか」だけを 聞く', GREEN], [at(0.66), '何文字目かは、もう 聞かない', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Row gap={70}>
        <App rec={OK} names={['卵焼き', 'オムレツ', 'ゆで卵', '親子丼の具']} ds={[at(0.14), at(0.2), at(0.26), at(0.3)]} w={920} size={46} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
          <Pop d={at(0.44)}><Card color={GREEN} style={box(660)}><Title size={36} color={C.dim}>「卵 あり」と 出た 料理</Title><Title size={76} color={GREEN}>{OK.foods.卵.has - OK.foods.卵.missed.length} / {OK.foods.卵.has} 品</Title></Card></Pop>
          <Pop d={at(0.66)}><Card color={GREEN} style={box(660)}><Title size={36} color={C.dim}>4 つの 食べ物の 見落とし</Title><Title size={76} color={GREEN}>{BAD.missed_total} → {OK.missed_total} か所</Title></Card></Pop>
        </div>
      </Row>
      <Note>本物の 献立は「たまご」「鶏卵」など 書き方が いろいろ。アレルギーの 項目を 別に 持ち、人の 目でも 確かめる</Note>
    </Center>
  );
};

const Quiz = () => {
  const at = useAt();
  const w = { ...box(760), padding: '30px 20px' };
  return (
    <Center gap={40}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>これでも 直る？</Title></Row>
      <Pop d={at(0.08)}><Card color={C.gold} style={box(1560)}><Title size={42} color={C.dim}>7 行目の「&gt; 0」を 消す</Title><div style={{ height: 14 }} /><Row gap={40}><Mono size={50} color={C.dim}>{'if place > 0:'}</Mono><Title size={50} color={C.fire}>→</Title><Mono size={50} color={C.gold}>if place:</Mono></Row></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.48)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　これで 直る</Title></Card></Pop>
        <Pop d={at(0.62)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　ごはんまで「卵 あり」</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const row = (n: string, d: number) => {
    const e = pick(HALF, n);
    return <Pop d={d}><Card color={C.red} style={{ width: 1300, boxSizing: 'border-box', padding: '20px 40px', display: 'flex', alignItems: 'center' }}><div style={{ width: 380, textAlign: 'left' }}><Title size={46}>{ICON[n]} {n}</Title></div><div style={{ flex: 1 }}><Mono size={42} color={C.gold}>{`place = ${e.place}`}</Mono></div><Title size={46} color={C.red}>卵 {e.mark} ✕</Title></Card></Pop>;
  };
  return (
    <Center gap={26}>
      <Title size={60} color={C.red}>B　ごはんまで「卵 あり」に なる</Title>
      <Pop d={at(0.1)}><Row gap={40}><Card style={{ ...box(630), padding: '18px 10px' }}><Title size={44}><span style={{ color: C.gold }}>0</span> は「いいえ」</Title></Card><Card style={{ ...box(630), padding: '18px 10px' }}><Title size={44}><span style={{ color: C.gold }}>-1</span> は「はい」</Title></Card></Row></Pop>
      {row('卵焼き', at(0.44))}
      {row('ごはん', at(0.6))}
      {row('みかん', at(0.68))}
      <Pop d={at(0.84)}><Title size={46} color={C.gold}>-1 が「はい」に なる。さっきの 事件と 同じ</Title></Pop>
      <Note>卵の 入っていない {HALF.foods.卵.false_alarm.length} 品 全部が「卵 あり」に なった</Note>
    </Center>
  );
};
const TestScene = () => {
  const at = useAt();
  const card = (t: string, ex: string, r: string, d: number) => <Pop d={d}><Card color={GREEN} style={box(530, 300)}><Title size={44} color={GREEN}>{t}</Title><div style={{ height: 24 }} /><Title size={38}>{ex}</Title><div style={{ height: 24 }} /><Title size={42} color={C.gold}>{r}</Title></Card></Pop>;
  return (
    <Center gap={46}>
      <Pop><Title size={56}>テストは、<span style={{ color: C.gold }}>はしっこ</span>で</Title></Pop>
      <Row gap={34}>
        {card('いちばん 前に ある', '卵、だし、砂糖…', '→ あり', at(0.2))}
        {card('途中に ある', '鶏肉、玉ねぎ、卵', '→ あり', at(0.36))}
        {card('無い', '米', '→ なし', at(0.48))}
      </Row>
      <Pop d={at(0.68)}><Title size={46} color={GREEN}>「&gt; 0」も「if place」も、ここで 見つかる</Title></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Title size={60}><span style={{ color: C.gold }}>0</span> や <span style={{ color: C.gold }}>-1</span> が、何を 意味する 返事か 確かめる</Title></Pop>
      <Pop d={at(0.54)}><Card color={GREEN} style={box(1400)}><Title size={50} color={GREEN}>「あるか、無いか」は、そのまま 聞く</Title><div style={{ height: 18 }} /><Mono size={48} color={C.gold}>if food in made_of:</Mono></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-253', '返り値の 確かめ方の 間違い'], ['CWE-754', '例外的な 状況の 確かめの 不備（親）'], ['ASVS V16.5.3', '失敗した 時に、通してしまわない']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="あと何駅ですか" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab135_zero_stations" />,
  code: Code,
  count: Count,
  month: Month,
  guard: Guard,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  saml: Saml,
  openssl: Openssl,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  test: TestScene,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab135_zero_stations" at={useAt()} />,
};
