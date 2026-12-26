import { interpolate, useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { Terminal } from '../../parts/Terminal';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab128.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const NUM = REC.number;
const READ = REC.python[1];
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

/** 17 けたの番号。最後の mark 文字だけ色を変える */
const Num: React.FC<{ v: string; size?: number; mark?: number; color?: string; base?: string }> = ({ v, size = 64, mark = 0, color = C.gold, base = C.text }) => (
  <span style={{ fontFamily: mono, fontWeight: 800, fontVariantLigatures: 'none', fontSize: size, color: base, whiteSpace: 'pre' }}>
    {v.slice(0, v.length - mark)}<span style={{ color }}>{v.slice(v.length - mark)}</span>
  </span>
);

type P = { n: number; name: string; tel: string; result: string };
/** 検査センターの結果のページ。中身は記録したまま */
const Result: React.FC<{ p: P; color: string; w?: number }> = ({ p, color, w = 640 }) => (
  <div style={{ width: w, background: '#fff', border: `8px solid ${color}`, borderRadius: 18, overflow: 'hidden', boxSizing: 'border-box', fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center' }}>
    <div style={{ background: '#d6e6f2', fontSize: 32, padding: '10px 0' }}>🩺 検査の 結果</div>
    <div style={{ padding: '20px 24px 24px', lineHeight: 1.45 }}>
      <div style={{ fontSize: 52 }}>{p.name} 様</div>
      <div style={{ fontSize: 32, color: '#555', fontFamily: mono }}>{p.tel}</div>
      <div style={{ fontSize: 46 }}>{p.result}</div>
    </div>
  </div>
);

/** 240 人。1 マスが 1 人。自分の結果＝緑、他人の結果＝赤、見つからない＝灰 */
const People: React.FC<{ seen: number[]; from: number; to: number; cols?: number; size?: number }> = ({ seen, from, to, cols = 40, size = 34 }) => {
  const f = useCurrentFrame();
  const k = Math.floor(interpolate(f, [from, to], [0, seen.length], clamp));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap: 6 }}>
      {seen.map((m, i) => <div key={i} style={{ width: size, height: size, borderRadius: 6, background: i >= k ? '#334155' : m === i + 1 ? GREEN : m ? C.red : '#cbd5e1' }} />)}
    </div>
  );
};
const Count: React.FC<{ label: string; n: number; color: string; w?: number }> = ({ label, n, color, w = 520 }) => (
  <Card color={color} style={{ ...col(w, 180), padding: 16 }}><Title size={34} color={C.dim}>{label}</Title><Title size={76} color={color}>{n} <span style={{ fontSize: 40 }}>人</span></Title></Card>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Card color={C.gold} style={{ padding: '20px 50px' }}><Row gap={36}><Title size={44}>👩 花子さんが 入れた 番号</Title><Num v={NUM} size={54} /></Row></Card></Pop>
      <Row gap={70}>
        <Pop d={at(0.26)}><div style={{ textAlign: 'center' }}><Title size={42} color={C.red}>画面に 出た 結果</Title><div style={{ height: 14 }} /><Result p={BAD.hanako} color={C.red} /></div></Pop>
        <Pop d={at(0.72)}><div style={{ textAlign: 'center' }}><Title size={42} color={GREEN}>花子さんの 本当の 結果</Title><div style={{ height: 14 }} /><Result p={REC.me} color={GREEN} /></div></Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録（検査センターも 人も 結果も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={54}>検査を 受けた {REC.count} 人の うち</Title></Pop>
      <Pop d={at(0.3)}><Title size={96} color={C.red}>{BAD.other} 人に、他人の 結果</Title></Pop>
      <Pop d={6}><People seen={BAD.seen} from={at(0.12)} to={at(0.48)} /></Pop>
      <Pop d={at(0.62)}><Title size={48}>攻撃は ない。原因は、<span style={{ color: C.gold }}>番号の 読み方</span></Title></Pop>
      <Pop d={at(0.8)}><Sticker>CWE-681</Sticker></Pop>
    </Center>
  );
};

/** ロッカーの列と、床の目盛り。open の扉が at で開く */
const Lockers: React.FC<{ from: number; ticks: number[]; want: number; open: number; openAt: number; tickAt: number; ok: boolean; far?: boolean }> = ({ from, ticks, want, open, openAt, tickAt, ok, far }) => {
  const f = useCurrentFrame();
  const W = 168;
  const n = 9;
  const swing = interpolate(f, [openAt, openAt + 10], [0, 1], clamp);
  const color = ok ? GREEN : C.red;
  const nos = Array.from({ length: n }, (_, i) => from + i);
  return (
    <div style={{ width: W * n }}>
      <div style={{ display: 'flex' }}>
        {nos.map((no) => {
          const o = no === open ? swing : 0;
          return (
            <div key={no} style={{ width: W, height: 260, boxSizing: 'border-box', border: '5px solid #475569', background: o ? '#0a0a0e' : '#64748b', position: 'relative' }}>
              {o > 0 && <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80 }}>🎒</div>}
              <div style={{ position: 'absolute', inset: 0, transformOrigin: 'left', transform: `scaleX(${1 - o * 0.82})`, background: no === want ? '#a16207' : '#64748b', border: `6px solid ${no === want ? C.gold : no === open && o ? color : '#94a3b8'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontWeight: 800, fontSize: 54, color: '#fff' }}>{o < 0.5 ? no : ''}</div>
            </div>
          );
        })}
      </div>
      <div style={{ height: 92, background: '#e7c06a', borderRadius: '0 0 10px 10px', position: 'relative', overflow: 'hidden' }}>
        {nos.map((no, i) => ticks.includes(no) && f >= tickAt ? (
          <div key={no} style={{ position: 'absolute', left: i * W + W / 2 - 60, width: 120, top: 0, textAlign: 'center' }}>
            <div style={{ width: 8, height: 34, background: INK, margin: '0 auto' }} />
            <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 40, color: INK, lineHeight: 1.1 }}>{no}</div>
          </div>
        ) : null)}
      </div>
      <div style={{ height: 14 }} />
      <Title size={32} color={C.dim}>{far ? '↑ 廊下の ずっと 遠く' : '↑ 廊下の 手前'}の 床の 目盛り</Title>
    </div>
  );
};
const J1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={50}>🧑‍💼 係の人は、<span style={{ color: C.gold }}>床の 目盛り</span>を 見て、番号の 場所へ 行く</Title></Pop>
      <Pop d={4}><Lockers from={1} ticks={[1, 2, 3, 4, 5, 6, 7, 8, 9]} want={3} open={3} openAt={at(0.86)} tickAt={at(0.3)} ok /></Pop>
      <Pop d={at(0.72)}><Title size={50} color={GREEN}>「3 番」 → 3 番が 開く</Title></Pop>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={50}>ずっと 遠くは、目盛りが <span style={{ color: C.red }}>4 つごと</span></Title></Pop>
      <Pop d={4}><Lockers from={120} ticks={[120, 124, 128]} want={123} open={124} openAt={at(0.72)} tickAt={at(0.1)} ok={false} far /></Pop>
      <Pop d={at(0.42)}><Title size={50}><span style={{ color: C.gold }}>「123 番」</span>　→　<span style={{ color: C.red }}>近い 目盛りの 124 番が 開く</span></Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={40}><Card style={box(680)}><Title size={44}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(860)}><Title size={44}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={28}>
      {row('📏 床の 目盛り', 'コンピュータの 小数（float）', 0)}
      {row('遠くは 4 つごと', '大きい数ほど、粗くなる', at(0.22))}
      {row('🚪 隣の ロッカーが 開く', '最後の けたが、別の 数に 変わる', at(0.42))}
      <Pop d={at(0.72)}><Title size={72} color={C.red}>CWE-681</Title></Pop>
      <Pop d={at(0.76)}><Title size={36} color={C.dim}>数の 種類を 変えるときの、誤った 変換</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.18) }, { lines: [7], at: at(0.46) }]} fontSize={38} width={1760} />
      <Caps items={[[at(0.19), '6　「123.0」も 読めるように したかった', C.gold], [at(0.47), '7　float で 小数にして、int で 整数に もどす', C.gold]]} />
    </Center>
  );
};
const Short = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Row gap={36}><Title size={48}>開発中の テスト：4 けたの 番号</Title><Num v="0123" size={64} base={C.gold} /></Row></Pop>
      <Pop d={at(0.3)}><People seen={REC.short.seen} from={at(0.34)} to={at(0.6)} /></Pop>
      <Pop d={at(0.42)}><Count label="自分の 結果が 出た" n={REC.short.own} color={GREEN} w={600} /></Pop>
      <Pop d={at(0.74)}><Title size={48} color={C.gold}>全員 正しい。だから 気づかない</Title></Pop>
    </Center>
  );
};
const One = () => {
  const at = useAt();
  const seg = (v: string, label: string, color: string) => <div style={{ textAlign: 'center' }}><Num v={v} size={84} base={color} /><Title size={34} color={C.dim}>{label}</Title></div>;
  return (
    <Center gap={44}>
      <Pop><Card style={{ padding: '22px 50px' }}><Row gap={12}>{seg(NUM.slice(0, 8), '日付', C.gold)}{seg(NUM.slice(8, 13), '会場', '#7dd3fc')}{seg(NUM.slice(13), '順番', GREEN)}</Row></Card></Pop>
      <Pop d={at(0.38)}><Terminal title="手元の Mac で" lines={[...REC.python]} at={at(0.4)} perLine={14} fontSize={38} width={1500} /></Pop>
      <Pop d={at(0.62)}><Row gap={40}><Num v={NUM} size={62} mark={1} color={GREEN} /><Title size={60} color={C.fire}>→</Title><Num v={READ} size={62} mark={1} color={C.red} /></Row></Pop>
      <Pop d={at(0.84)}><Title size={44} color={C.red}>エラーは 何も 出ない</Title></Pop>
    </Center>
  );
};
const All = () => {
  const at = useAt();
  return (
    <Center gap={20}>
      <Pop><Title size={44}>{REC.count} 人が、自分の 番号を 正しく 入れる</Title></Pop>
      <Pop d={2}><People seen={BAD.seen} from={at(0.08)} to={at(0.4)} size={28} /></Pop>
      <Row gap={36}>
        <Pop d={at(0.2)}><Count label="自分の 結果" n={BAD.own} color={GREEN} /></Pop>
        <Pop d={at(0.38)}><Count label="他人の 結果" n={BAD.other} color={C.red} /></Pop>
        <Pop d={at(0.54)}><Count label="見つかりません" n={BAD.none} color="#cbd5e1" /></Pop>
      </Row>
      <Pop d={at(0.74)}>
        <Card style={{ padding: '18px 34px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '190px repeat(9, 124px)', rowGap: 8, alignItems: 'center' }}>
            <Title size={30} color={C.dim}>入れた</Title>{REC.asked.map((v) => <div key={v} style={{ textAlign: 'center' }}><Num v={`…${v.slice(-3)}`} size={38} /></div>)}
            <Title size={30} color={C.dim}>読んだ</Title>{BAD.read.map((v, i) => <div key={i} style={{ textAlign: 'center' }}><Num v={`…${v.slice(-3)}`} size={38} base={v === REC.asked[i] ? GREEN : C.red} /></div>)}
          </div>
        </Card>
      </Pop>
    </Center>
  );
};

const Ids = () => {
  const at = useAt();
  return (
    <Center gap={38}>
      <Pop><Title size={50} color={C.gold}>X や Discord の、投稿や 利用者の 番号も 長い</Title></Pop>
      <Pop d={at(0.26)}><Terminal title="JavaScript（Node.js）でも 同じ" lines={[...REC.node]} at={at(0.28)} perLine={12} fontSize={38} width={1500} /></Pop>
      <Pop d={at(0.6)}><Row gap={50}>
        <Card color={C.red} style={box(740)}><Title size={34} color={C.dim}>数として 渡す</Title><div style={{ height: 10 }} /><Num v={`{"id": ${NUM}}`} size={36} base={C.red} /></Card>
        <Card color={GREEN} style={box(740)}><Title size={34} color={C.dim}>文字として 渡す</Title><div style={{ height: 10 }} /><Num v={`{"id": "${NUM}"}`} size={36} base={GREEN} /></Card>
      </Row></Pop>
      <Note>X と Discord の 開発者向け 文書から（2026 年 12 月 26 日 時点）。番号は この演習の もの</Note>
    </Center>
  );
};
const Besu = () => (
  <>
    <div style={{ position: 'absolute', top: 80, left: 0, right: 0 }}><Title size={48} color={C.gold}>CVE-2022-36025　Besu（イーサリアムの ソフト）</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>整数の 種類の 取り違えで、使える 計算の 量を 間違えた（CWE-681）</Title></div>
    <CvssCard score="9.1" sev="Critical" at={useAt()} chips={[['AV:N', 'ネットワークから'], ['AC:L', '条件は やさしい'], ['PR:N', 'ログインは いらない']]} />
    <div style={{ position: 'absolute', bottom: 295, left: 0, right: 0 }}><Note>22.7.1 で 直っている。NVD の 値（2026 年 12 月 26 日 時点）</Note></div>
  </>
);

const J3 = () => {
  const at = useAt();
  const cell = (c: string, i: number, d: number) => <Pop key={i} d={d}><div style={{ width: 130, height: 150, borderRadius: 14, border: `6px solid ${GREEN}`, background: C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Num v={c} size={96} /></div></Pop>;
  const line = (label: string, d: (i: number) => number) => <Row gap={30}><div style={{ width: 420, textAlign: 'right' }}><Title size={44} color={C.dim}>{label}</Title></div>{[...'123'].map((c, i) => cell(c, i, d(i)))}</Row>;
  return (
    <Center gap={34}>
      <Pop d={at(0.12)}><Title size={50}><span style={{ color: C.red, textDecoration: 'line-through' }}>📏 目盛りで 測る</span>　→　<span style={{ color: GREEN }}>👀 扉の 番号を 見る</span></Title></Pop>
      {line('言われた 番号', (i) => at(0.3) + i * 4)}
      <Row gap={30}><div style={{ width: 420 }} />{[0, 1, 2].map((i) => <Pop key={i} d={at(0.48 + i * 0.07)}><div style={{ width: 130, textAlign: 'center' }}><Title size={54} color={GREEN}>＝</Title></div></Pop>)}</Row>
      {line('扉の 番号', (i) => at(0.34) + i * 4)}
      <Pop d={at(0.74)}><Title size={50} color={GREEN}>どんなに 遠くても、間違えない</Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.12) }, { lines: [8, 9], at: at(0.4) }, { lines: [10], at: at(0.64) }]} fontSize={31} width={1720} />
      <Caps items={[[at(0.13), '7　「.0」は、文字の まま 外す', GREEN], [at(0.41), '8　数字だけ、17 けたまで', GREEN], [at(0.65), '10　float を 通さず、そのまま 整数に', GREEN]]} />
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Row gap={36}><Title size={44}>👩 入れた 番号</Title><Num v={NUM} size={54} mark={1} color={GREEN} /></Row></Pop>
      <Row gap={60}>
        <Pop d={at(0.16)}><Result p={OK.hanako} color={GREEN} w={620} /></Pop>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Pop d={at(0.42)}><Count label="自分の 結果" n={OK.own} color={GREEN} /></Pop>
          <Pop d={at(0.72)}><Count label="他人の 結果" n={OK.other} color={GREEN} /></Pop>
        </div>
      </Row>
      <Pop d={at(0.38)}><People seen={OK.seen} from={at(0.4)} to={at(0.64)} cols={60} size={22} /></Pop>
    </Center>
  );
};
const Check = () => {
  const at = useAt();
  const line = (icon: string, a: string, b: string, d: number) => <Pop d={d}><Card color={GREEN} style={{ ...box(1660), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36, padding: '24px 40px' }}><Title size={64}>{icon}</Title><Title size={42} color={C.dim}>{a}</Title><Title size={56} color={C.fire}>→</Title><Title size={42} color={GREEN}>{b}</Title></Card></Pop>;
  return (
    <Center gap={34}>
      {line('🔤', '長い 番号', '数では なく、文字として 渡す', at(0.02))}
      {line('🧪', 'テストの 番号', '本番と 同じ けた数に する', at(0.24))}
      {line('🎂', '番号だけで 見せない', '誕生日なども 確かめる', at(0.46))}
      <Note>float が 整数を 1 つずつ 区別できるのは、2 の 53 乗（約 9,007 兆、16 けた）まで</Note>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><Title size={64}>長い 番号を 小数で 読むと、<br /><span style={{ color: C.red }}>最後の けたが、だまって 変わる</span></Title></Pop>
      <Pop d={at(0.54)}><Title size={62} color={C.gold}>計算しない 番号は、文字の まま</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-681', '数の 種類を 変えるときの、誤った 変換'], ['ASVS V2.2.1', '入力が、決めた 形に 合うかを 確かめる'], ['ASVS V8.2.2', '他人の データを 見せない']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(720, 88), padding: '12px 30px' };
  return (
    <Center gap={36}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={46}>int を、<span style={{ color: C.gold }}>四捨五入の round</span> に 変えた</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.28) }]} fontSize={38} width={1600} /></Pop>
      <Pop d={at(0.54)}><Title size={46}>これで 直る？</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.66)}><Card style={w}><Title size={42}><span style={{ color: C.gold }}>A</span>　直る</Title></Card></Pop>
        <Pop d={at(0.76)}><Card style={w}><Title size={42}><span style={{ color: C.gold }}>B</span>　まだ 他人の 結果が 出る</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const step = (label: string, v: string, color: string) => <Card color={color} style={{ ...col(500, 160), padding: 10 }}><Title size={34} color={C.dim}>{label}</Title><Num v={v} size={42} mark={1} color={color} /></Card>;
  return (
    <Center gap={38}>
      <Title size={64} color={C.red}>B　まだ 他人の 結果が 出る</Title>
      <Row gap={22}>
        <Pop d={at(0.08)}>{step('入れた 番号', NUM, GREEN)}</Pop>
        <Pop d={at(0.18)}><Title size={50} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.18)}>{step('float で 読んだ 時点', READ, C.red)}</Pop>
        <Pop d={at(0.42)}><Title size={50} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.42)}>{step('round の 後', HALF.read[3], C.red)}</Pop>
      </Row>
      <Pop d={at(0.66)}><People seen={HALF.seen} from={at(0.68)} to={at(0.86)} cols={60} size={22} /></Pop>
      <Pop d={at(0.74)}><Count label="他人の 結果" n={HALF.other} color={C.red} /></Pop>
      <Note>halfway.py を 手元で 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="長い廊下のロッカー" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab128_far_ruler" />,
  code: Code,
  short: Short,
  one: One,
  all: All,
  ch3: () => <ChapterCard no="3" title="実際のサービスでは" />,
  ids: Ids,
  besu: Besu,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  fixRec: FixRec,
  check: Check,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab128_far_ruler" at={useAt()} />,
};
