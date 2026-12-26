import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { useCurrentFrame } from 'remotion';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab106.json';

const EX = REC.exercise;
const HALF = REC.halfway;
const SO = REC.solution;
const INK = '#222';

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const wide = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;

type View = { depts: string[]; ages: string[]; status: number; people?: number; yes?: number };

/** 結果のページの、部署と年代のチェック。at より前は before の選び方を見せる */
const Checks: React.FC<{ v: View; before?: View; at?: number; w?: number }> = ({ v, before, at = 0, w = 700 }) => {
  const f = useCurrentFrame();
  const now = before && f < at ? before : v;
  const line = (name: string, all: string[], on: string[]) => (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: 28, color: '#64748b', marginBottom: 6 }}>{name}</div>
      <div style={{ display: 'flex', gap: 10 }}>
        {all.map((x) => {
          const y = on.includes(x);
          return <div key={x} style={{ flex: 1, boxSizing: 'border-box', border: `4px solid ${y ? '#2563eb' : '#cbd5e1'}`, background: y ? '#dbeafe' : '#fff', color: y ? '#1e3a8a' : '#94a3b8', borderRadius: 12, padding: '10px 0', textAlign: 'center', fontSize: 34, whiteSpace: 'nowrap' }}>{y ? '☑' : '☐'} {x}</div>;
        })}
      </div>
    </div>
  );
  return (
    <div style={{ width: w, boxSizing: 'border-box', background: '#fff', borderRadius: 20, padding: '24px 30px 16px', fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 18px 50px #0009' }}>
      <div style={{ fontSize: 34, marginBottom: 16 }}>📊 匿名アンケートの 結果</div>
      {line('部署', REC.depts, now.depts)}
      {line('年代', REC.ages, now.ages)}
    </div>
  );
};
/** 出てきた数字 */
const Result: React.FC<{ v: View; w?: number; bad?: boolean }> = ({ v, w = 640, bad }) => (
  <Card color={bad ? C.red : GREEN} style={col(w, 330)}>
    {v.status === 200 ? (
      <>
        <Title size={32} color={C.dim}>「転職を 考えていますか？」</Title>
        <Row gap={50}>
          <div><Title size={34} color={C.dim}>人数</Title><Title size={92}>{v.people} 人</Title></div>
          <div><Title size={34} color={C.dim}>「はい」</Title><Title size={92} color={bad ? C.red : C.gold}>{v.yes}%</Title></div>
        </Row>
      </>
    ) : (
      <><Mono size={110} color={GREEN}>{v.status}</Mono><Title size={42}>禁止</Title></>
    )}
  </Card>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={40}>
        <Pop><Checks v={EX.one} before={EX.all} at={at(0.4)} w={780} /></Pop>
        <Go d={at(0.5)} />
        <Pop d={at(0.55)}><Result v={EX.one} bad /></Pop>
      </Row>
      <Pop d={at(0.66)}><Title size={60}>花子さんは <span style={{ color: C.red }}>転職を 考えている</span></Title></Pop>
      <Note>手元のテスト用アプリの記録（会社も 人も 架空）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Card color={GREEN} style={col(740, 400)}><Title size={42} color={C.dim}>アンケートの 答え</Title><Title size={52}>部署・年代・答え</Title><Title size={44} color={GREEN}>名前は 入っていない</Title></Card>
        <Pop d={at(0.45)}><Card color={C.red} style={col(740, 400)}><Title size={42} color={C.dim}>社員なら 知っている こと</Title><Title size={52}>経理の 30代は</Title><Title size={64} color={C.red}>👩 花子さん 1 人</Title></Card></Pop>
      </Row>
      <Pop d={at(0.75)}><Sticker>CWE-202</Sticker></Pop>
    </Center>
  );
};

/** 大きな体重計。people を乗せ、数字を出す */
const Scale: React.FC<{ people: string[]; kg: string; w?: number; color?: string; size?: number; d?: number }> = ({ people, kg, w = 1300, color = C.gold, size = 130, d = 0 }) => (
  <div style={{ width: w, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <div style={{ display: 'flex', justifyContent: 'center', gap: 8, height: size * 1.3, alignItems: 'flex-end' }}>{people.map((p, i) => <span key={i} style={{ fontSize: size, lineHeight: 1.15 }}>{p}</span>)}</div>
    <div style={{ width: '100%', boxSizing: 'border-box', background: '#cbd5e1', borderRadius: 18, padding: '18px 0', display: 'flex', justifyContent: 'center', boxShadow: '0 18px 40px #0008' }}>
      <div style={{ background: '#0b1220', borderRadius: 12, padding: '6px 40px', minWidth: 300, minHeight: 100, textAlign: 'center' }}><Pop d={d}><Mono size={76} color={color}>{kg}</Mono></Pop></div>
    </div>
  </div>
);
const SEVEN = ['🧔', '👨', '👩‍🦱', '👴', '🧑', '👱', '👵'];
const EIGHT = [...SEVEN, '👩'];
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Scale people={EIGHT} kg="480 kg" d={at(0.34)} />
      <Pop d={at(0.62)}><Title size={54}>1 人ずつの 体重は、<span style={{ color: GREEN }}>分からない</span></Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={80}>
        <Pop d={at(0.08)}><div style={{ background: '#fff', color: INK, borderRadius: 30, padding: '26px 40px', fontFamily: sans, fontWeight: 900, fontSize: 48, lineHeight: 1.4, textAlign: 'center' }}>「花子さんだけ、<br />乗って ください」</div></Pop>
        <Scale people={['👩']} kg="58 kg" w={560} size={200} color={C.red} d={at(0.62)} />
      </Row>
      <Pop d={at(0.76)}><Title size={54}>「合計」が、<span style={{ color: C.red }}>花子さんの 体重</span>に なる</Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const line = (a: string, b: string, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={box(740)}><Title size={46}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={box(740)}><Title size={46}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={34}>
      {line('⚖️ 体重計', '集計の ページ', at(0.02))}
      {line('👉 乗る 人を 選ぶ', '絞り込み', at(0.2))}
      {line('58 kg と 出る', '1 人分の 答えが 出る', at(0.42))}
      <Pop d={at(0.7)}><Title size={44} color={C.dim}>集計から 1 人分を 割り出される　CWE-202</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.24) }, { lines: [9], at: at(0.54) }]} fontSize={36} width={1700} />
      <Row gap={70}>
        <Pop d={at(0.26)}><Title size={44} color={GREEN}>5　選んだ 人を 集める</Title></Pop>
        <Pop d={at(0.8)}><Title size={44} color={C.red}>9　1 人でも 出す</Title></Pop>
      </Row>
    </Center>
  );
};
const Dept = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={40}><Pop><Checks v={EX.dept} before={EX.all} at={at(0.14)} w={780} /></Pop><Go d={at(0.3)} /><Pop d={at(0.34)}><Result v={EX.dept} /></Pop></Row>
      <Pop d={at(0.68)}><Title size={54}>だれが「はい」かは、<span style={{ color: GREEN }}>分からない</span></Title></Pop>
    </Center>
  );
};
const One = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={40}><Pop><Checks v={EX.one} before={EX.dept} at={at(0.18)} w={780} /></Pop><Go d={at(0.32)} /><Pop d={at(0.36)}><Result v={EX.one} bad /></Pop></Row>
      <Pop d={at(0.66)}><Title size={54}>経理の 30代 ＝ 花子さん → <span style={{ color: C.red }}>転職を 考えている</span></Title></Pop>
    </Center>
  );
};
const Five = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <Title size={46}>社員 {REC.people} 人のうち、1 人だけに なる 組み合わせ</Title>
      {EX.direct.map((r, i) => (
        <Pop key={r.who} d={at(0.12 + i * 0.09)}>
          <Card color={C.red} style={{ width: 1500, boxSizing: 'border-box', padding: '10px 50px', display: 'flex', alignItems: 'center' }}>
            <div style={{ width: 420, textAlign: 'left' }}><Title size={44}>{r.dept} × {r.age}</Title></div>
            <div style={{ width: 380 }}><Title size={40} color={C.dim}>{r.people} 人・{r.yes}%</Title></div>
            <div style={{ flex: 1 }}><Title size={44}>{r.who}</Title></div>
            <div style={{ width: 200 }}><Title size={48} color={r.yes ? C.red : C.gold}>{r.yes ? 'はい' : 'いいえ'}</Title></div>
          </Card>
        </Pop>
      ))}
      <Pop d={at(0.68)}><Title size={54}><span style={{ color: C.red }}>{EX.direct.length} 人</span>の 答えが、名前と 結び付いた</Title></Pop>
      <Note>社員の 数と 答えは、この演習で 決めた 値</Note>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={50}>
        <Pop d={at(0.03)}><Card color={GREEN} style={col(740, 270)}><Title size={44}>データは 盗んで いない</Title><Title size={38} color={C.dim}>会社の ネットにも 侵入して いない</Title></Card></Pop>
        <Pop d={at(0.28)}><Card color={GREEN} style={col(740, 270)}><Title size={44}>見てよい ページを 使った</Title><Title size={38} color={C.dim}>チェックを 入れただけ</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={64}>名前の 欄を 消す <span style={{ color: C.red }}>≠ 匿名</span></Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={58} color={C.gold}>CVE-2026-101028（2026 年 10 月 公表）</Title>
      <Pop d={at(0.25)}><Card color={C.fire} style={wide}><Title size={74}>Ash</Title><div style={{ height: 10 }} /><Title size={38} color={C.dim}>Elixir で、アプリの データを 扱う ための 部品</Title></Card></Pop>
      <Pop d={at(0.6)}><Title size={40}>直した 版：<span style={{ color: GREEN }}>3.34.6</span></Title></Pop>
    </Center>
  );
};
const Cause = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={40}>
        <Pop d={at(0.03)}><Card color={GREEN} style={col(740, 280)}><Title size={42} color={C.dim}>📖 中身を 読む</Title><Title size={50} color={GREEN}>見てよい 人か 確かめる</Title></Card></Pop>
        <Pop d={at(0.32)}><Card color={C.red} style={col(740, 280)}><Title size={42} color={C.dim}>🔢「何件 ある？」と 数える</Title><Title size={50} color={C.red}>一部の 確かめが 抜けた</Title></Card></Pop>
      </Row>
      <Pop d={at(0.68)}><Title size={50}>質問を 重ねて、見えない はずの 値を <span style={{ color: C.red }}>割り出せる</span></Title></Pop>
      <Note>CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Note>
    </Center>
  );
};
const Cvss = () => <CvssCard score="6.0" sev="Medium" source="CVSS 4.0（EEF）" at={useAt()} chips={[['PR:L', 'ログインが いる'], ['VC:H', '読まれる 影響が 大きい'], ['VI:N', '書き換えは なし']]} />;

const St3 = () => {
  const at = useAt();
  const team = (name: string, n: string, d: number, ok = true) => (
    <Pop d={d}><Card color={ok ? GREEN : C.red} style={col(500, 330)}><Title size={46}>{name}</Title><Title size={64} color={ok ? GREEN : C.red}>{n}</Title><Title size={42}>{ok ? '⚖️ 量る' : '✋ 量らない'}</Title></Card></Pop>
  );
  return (
    <Center gap={50}>
      <Title size={54}>⚖️ 乗る 組は、<span style={{ color: C.gold }}>先に 決めて おく</span></Title>
      <Row gap={40}>
        {team('経理の 全員', `${SO.byDept[0].people} 人`, at(0.3))}
        {team('30代の 全員', `${SO.byAge[1].people} 人`, at(0.44))}
        {team('少ない 組', '5 人未満', at(0.64), false)}
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [4], at: at(0.12) }, { lines: [8], at: at(0.45) }, { lines: [11], at: at(0.66) }]} fontSize={31} width={1780} />
      <Row gap={60}>
        <Pop d={at(0.16)}><Title size={38} color={GREEN}>4　分け方を 決める</Title></Pop>
        <Pop d={at(0.47)}><Title size={38} color={GREEN}>8　それ以外は 断る</Title></Pop>
        <Pop d={at(0.68)}><Title size={38} color={GREEN}>11　5 人未満は 出さない</Title></Pop>
      </Row>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={40}><Pop><Checks v={SO.one} w={780} /></Pop><Go d={at(0.28)} /><Pop d={at(0.34)}><Result v={SO.one} /></Pop></Row>
      <Pop d={at(0.62)}><Row gap={24}>{SO.byDept.map((v) => <Card key={v.depts[0]} color={GREEN} style={{ ...box(370), padding: '16px 10px' }}><Title size={38}>{v.depts[0]}　{v.people} 人</Title><Title size={50} color={C.gold}>{v.yes}%</Title></Card>)}</Row></Pop>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.1)}><Card color={GREEN} style={wide}><Title size={46}>🙈 全員が 同じ 答えの 組は、割合も 出さない</Title><div style={{ height: 14 }} /><Title size={38} color={C.dim}>「10 人で 100%」なら、10 人とも「はい」だと 分かる</Title></Card></Pop>
      <Pop d={at(0.45)}><Card color={GREEN} style={wide}><Title size={46}>🎲 公表する 数字に、小さな ずれを 混ぜる</Title><div style={{ height: 14 }} /><Title size={38} color={C.dim}>差分プライバシー（アメリカの 2020 年の 国勢調査で 使われた）</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.1)}><div><Title size={60}>集計も、絞り込めば</Title><Title size={84} color={C.red}>1 人の 答えに なる</Title></div></Pop>
      <Pop d={at(0.52)}><Title size={60}><span style={{ color: GREEN }}>分け方</span>と <span style={{ color: GREEN }}>いちばん 少ない 人数</span>を、先に 決める</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-202', '集計からの 情報の 漏れ'], ['OWASP Top 10:2025 A01', 'アクセス制御の 不備（近い 分類）'], ['ASVS V14.2.6', '必要最小限の データだけを 返す']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(700, 110), padding: '24px 30px' };
  return (
    <Center gap={30}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>「5 人未満は 出さない」だけ。安全？</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.26) }]} fontSize={32} width={1600} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.64)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.76)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ 分かる</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const M = HALF.minus[0];
  const part = (name: string, v: View, n: number, d: number, d2: number) => (
    <Pop d={d}><Card color={C.gold} style={col(620, 330)}><Title size={44}>{name}</Title><Title size={44} color={C.dim}>{v.people} 人 の {v.yes}%</Title><Pop d={d2}><Title size={70} color={C.gold}>「はい」{n} 人</Title></Pop></Card></Pop>
  );
  return (
    <Center gap={36}>
      <Title size={58} color={C.red}>B　まだ 分かる</Title>
      <Row gap={36}>
        {part('経理の 全員', HALF.dept, M.whole, at(0.08), at(0.3))}
        <Title size={90} color={C.fire}>−</Title>
        {part('経理の 30代 以外', HALF.rest, M.rest, at(0.38), at(0.62))}
      </Row>
      <Pop d={at(0.74)}><Title size={60}>{M.whole} − {M.rest} ＝ {M.yes}　花子さんは「<span style={{ color: C.red }}>はい</span>」</Title></Pop>
      <Note>惜しい 直し方（halfway.py）を 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="みんなで乗る体重計" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab106_anonymous_survey" />,
  code: Code,
  dept: Dept,
  one: One,
  five: Five,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  cve: Cve,
  cause: Cause,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st3: St3,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab106_anonymous_survey" at={useAt()} />,
};
