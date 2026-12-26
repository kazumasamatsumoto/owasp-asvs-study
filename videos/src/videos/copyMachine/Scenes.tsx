import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab137.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const INK = '#222';
const BLUE = '#7c9cff';
const count = (a: boolean[]) => a.filter(Boolean).length;
const N = BAD.names.length;
const SEEN = count(BAD.before.seen);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const ramp = (f: number, a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], clamp);
const T: React.FC<{ x: number; y: number; size: number; fill?: string; children: React.ReactNode }> = ({ x, y, size, fill = C.text, children }) => <text x={x} y={y} textAnchor="middle" fontSize={size} fill={fill} fontFamily={sans} fontWeight={900}>{children}</text>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 48 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 68 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** 本棚アプリの画面。who はだれの画面か */
const Shelf: React.FC<{ who: string; color: string; rows: string[]; hot?: string; opened?: number; width?: number }> = ({ who, color, rows, hot, opened = 0, width = 1060 }) => (
  <div style={{ width, background: '#f4f1ea', borderRadius: 26, overflow: 'hidden', border: `6px solid ${color}`, boxShadow: '0 24px 60px #0008' }}>
    <div style={{ background: '#2f5d50', padding: '14px 30px', display: 'flex', justifyContent: 'space-between' }}><Title size={36}>📚 学校の 本棚</Title><Title size={34} color="#cfe8df">{who}</Title></div>
    {rows.map((r) => {
      const on = r === hot;
      return (
        <div key={r} style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '14px 30px', borderTop: '2px solid #ddd6c8', background: on ? `rgba(255,45,85,${0.18 + opened * 0.25})` : undefined }}>
          <span style={{ fontSize: 40 }}>📄</span>
          <span style={{ fontFamily: sans, fontWeight: 900, fontSize: 38, color: INK }}>{r}</span>
          {on ? <span style={{ marginLeft: 'auto', fontSize: 46, opacity: opened }}>👆</span> : null}
        </div>
      );
    })}
  </div>
);
const Paper: React.FC<{ title: string; body: string }> = ({ title, body }) => (
  <div style={{ width: 470, height: 460, background: '#fff', borderRadius: 10, padding: 34, boxSizing: 'border-box', boxShadow: '0 24px 60px #000c', transform: 'rotate(3deg)' }}>
    <Title size={36} color={INK}>{title}</Title>
    <div style={{ height: 4, background: INK, margin: '18px 0 26px' }} />
    <Title size={32} color={C.red}>{body}</Title>
    {[0, 1, 2, 3].map((i) => <div key={i} style={{ height: 14, background: '#cfcfd6', borderRadius: 7, margin: '26px 0', width: `${[96, 80, 90, 60][i]}%` }} />)}
  </div>
);
const MATH = '今年の 期末テスト 2 年 数学';
const LIST = BAD.before.listing.filter((t) => t.includes('2 年')).slice(0, 5);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={26}>
      <Caps size={56} items={[[0, '期末テストの 前の 週。生徒の 画面に、今年の 問題', C.red], [at(0.72), '押すと、そのまま 読めた', C.gold]]} />
      <Row gap={50}>
        <div style={{ textAlign: 'center' }}><div style={{ fontSize: 170 }}>👦</div><Title size={42}>太郎さん</Title></div>
        <Shelf who="生徒の 画面" color={C.red} rows={LIST} hot={MATH} opened={ramp(f, at(0.6), 8)} width={900} />
        <Pop d={at(0.7)}><Paper title="2 年 数学" body="今年の 問題" /></Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（学校も テストも 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [at(0.12), at(0.26)], [0, SEEN], clamp));
  return (
    <Center gap={40}>
      <Pop><Title size={50} color={C.dim}>期末テスト {N} 本のうち</Title></Pop>
      <Pop d={at(0.1)}><Title size={180} color={C.red}>{n} 本</Title></Pop>
      <Pop d={at(0.27)}><Title size={52}>が、生徒 {REC.students} 人の 全員に 見えていた</Title></Pop>
      <Row gap={40}>
        <Pop d={at(0.5)}><Card style={box(700)}><Title size={44}>👩‍🏫 だれも 公開していない</Title></Card></Pop>
        <Pop d={at(0.74)}><Card color={C.gold} style={box(760)}><Title size={44} color={C.gold}>📄 去年の 問題を コピーしただけ</Title></Card></Pop>
      </Row>
    </Center>
  );
};

/** 引き出し → コピー機 → 机 */
const Cabinet: React.FC<{ x: number; label: string; open?: number; lock?: number }> = ({ x, label, open = 0, lock = 1 }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={0} y={150} width={340} height={360} rx={18} fill="#6b7a90" stroke="#3d4757" strokeWidth={6} />
    <rect x={24} y={174} width={292} height={140} rx={10} fill={open ? '#1c222c' : '#8595ad'} stroke="#3d4757" strokeWidth={5} />
    <rect x={24} y={346} width={292} height={140} rx={10} fill="#8595ad" stroke="#3d4757" strokeWidth={5} />
    <rect x={130} y={410} width={80} height={16} rx={8} fill="#3d4757" />
    <g opacity={lock}><T x={170} y={280} size={90}>{open ? '🔓' : '🔒'}</T></g>
    <T x={170} y={570} size={40}>{label}</T>
  </g>
);
const Sheet: React.FC<{ x: number; y: number; label: string; o?: number; r?: number }> = ({ x, y, label, o = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={o}>
    <rect x={-75} y={-95} width={150} height={190} rx={6} fill="#fff" stroke="#999" strokeWidth={3} />
    <T x={0} y={-48} size={30} fill={INK}>{label}</T>
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-55} y={-22 + i * 26} width={[110, 90, 100, 70][i]} height={9} rx={4} fill="#b8b8c2" />)}
  </g>
);
const Copier: React.FC<{ x: number; glow: number }> = ({ x, glow }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={0} y={260} width={380} height={250} rx={20} fill="#e5e7eb" stroke="#9ca3af" strokeWidth={6} />
    <rect x={-10} y={225} width={400} height={44} rx={14} fill="#9ca3af" />
    <rect x={20} y={262} width={340} height={12} fill="#bff7ff" opacity={glow} />
    <rect x={50} y={400} width={280} height={22} rx={8} fill="#374151" />
    <circle cx={320} cy={320} r={20} fill={GREEN} />
    <T x={190} y={570} size={40}>コピー機</T>
  </g>
);
const J1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const go = interpolate(f, [at(0.28), at(0.46)], [0, 1], clamp);
  const out = interpolate(f, [at(0.54), at(0.66)], [0, 1], clamp);
  return (
    <Center gap={14}>
      <Caps items={[[0, '去年の テストは、鍵の かかった 引き出しに', C.text], [at(0.28), '紙を 出して、コピー機に かける', C.text], [at(0.54), '同じ 中身の 紙が、出てくる', C.gold], [at(0.78), '鍵は、付いてこない', C.red]]} />
      <svg width={1600} height={600} viewBox="0 0 1600 600">
        <Cabinet x={60} label="去年の テスト" open={f >= at(0.26) ? 1 : 0} />
        <Copier x={610} glow={Math.sin(ramp(f, at(0.44), 26) * Math.PI)} />
        <Sheet x={230 + go * 570} y={130 - Math.sin(go * Math.PI) * 30} label="去年" o={ramp(f, at(0.24), 8)} />
        <Sheet x={960 + out * 340} y={380 - out * 50} label="コピー" o={ramp(f, at(0.54), 6)} />
        <g opacity={ramp(f, at(0.78))}><T x={1300} y={170} size={100}>🔒</T><path d="M1230 80 L1370 200 M1370 80 L1230 200" stroke={C.red} strokeWidth={16} strokeLinecap="round" /></g>
        <g opacity={ramp(f, at(0.78))}><T x={1300} y={520} size={46} fill={C.red}>鍵は 無い</T></g>
      </svg>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={14}>
      <Caps items={[[0, 'コピーを、廊下の 机に 置いたら', C.text], [at(0.3), 'だれでも 読める', C.red], [at(0.56), '元の 紙の しまい方は、関係ない', C.gold]]} />
      <svg width={1600} height={600} viewBox="0 0 1600 600">
        <Cabinet x={80} label="元の 紙" />
        <rect x={620} y={390} width={860} height={34} rx={8} fill="#b07a45" /><rect x={680} y={424} width={30} height={110} fill="#8a5c31" /><rect x={1390} y={424} width={30} height={110} fill="#8a5c31" />
        <T x={1050} y={580} size={40}>廊下の 机</T>
        <Sheet x={1050} y={290} label="コピー" />
        {([[800, '👦'], [930, '👧'], [1170, '🧒'], [1300, '👦']] as const).map(([x, e], i) => <g key={x} opacity={ramp(f, at(0.26) + i * 5, 8)}><T x={x} y={370} size={120}>{e}</T></g>)}
        {[830, 1275].map((x) => <g key={x} opacity={ramp(f, at(0.36))}><T x={x} y={230} size={64}>👀</T></g>)}
      </svg>
    </Center>
  );
};

/** 文書 1 つ分の札。題・中身・見てよい人 */
const DocCard: React.FC<{ name: string; viewers: string; color: string; o?: number[] }> = ({ name, viewers, color, o = [1, 1, 1] }) => (
  <Card color={color} style={{ ...box(640), padding: '26px 30px' }}>
    <Title size={42} color={C.gold}>{name}</Title>
    {[['題', '期末テスト 数学'], ['中身', '問題の 文'], ['見てよい人', viewers]].map(([k, v], i) => (
      <div key={k} style={{ display: 'flex', alignItems: 'center', marginTop: 20, opacity: o[i], background: i === 2 ? '#ffffff12' : undefined, borderRadius: 12, padding: '10px 14px' }}>
        <div style={{ width: 210, textAlign: 'left', fontFamily: sans, fontWeight: 900, fontSize: 36, color: C.dim }}>{k}</div>
        <div style={{ flex: 1 }}><Title size={38} color={i === 2 ? color : C.text}>{v}</Title></div>
      </div>
    ))}
  </Card>
);
const MapScene = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const mark = (d: number, t: string, col: string) => <Pop d={d}><Title size={44} color={col}>{t}</Title></Pop>;
  return (
    <Center gap={34}>
      <Title size={48}>アプリの「コピーを 作る」</Title>
      <Row gap={30}>
        <DocCard name="去年の テスト" viewers="🔒 先生だけ" color={GREEN} />
        <div style={{ width: 230, paddingTop: 66, display: 'flex', flexDirection: 'column', gap: 36 }}>
          {mark(at(0.22), '写す →', GREEN)}{mark(at(0.28), '写す →', GREEN)}{mark(at(0.42), '写さない', C.red)}
        </div>
        <DocCard name="今年の テスト" viewers="👀 全員" color={C.red} o={[ramp(f, at(0.24)), ramp(f, at(0.3)), ramp(f, at(0.5))]} />
      </Row>
      <Pop d={at(0.66)}><Title size={56} color={C.red}>権限の 引き継ぎの 間違い　CWE-281</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.14) }]} fontSize={38} width={1700} />
      <CodePanel snippet={K.NEW} steps={[{ lines: [], at: 0 }, { lines: [28], at: at(0.52) }]} fontSize={38} width={1700} />
      <Caps items={[[at(0.16), '6　渡すのは、題と 中身だけ', C.gold], [at(0.42), '28　見てよい人が 無ければ（None）、EVERYONE ＝ 全員', C.red], [at(0.8), 'お便りや 時間割を 置くための 決まり', C.dim]]} />
    </Center>
  );
};

type Rec = typeof BAD.before.math;
const Log: React.FC<{ rec: Rec; ds: number[] }> = ({ rec, ds }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
    {([['生徒', 'old', '去年の テスト', false], ['生徒', 'now', '今年の テスト（コピー）', false], ['先生', 'now', '今年の テスト（コピー）', true]] as const).map(([who, k, name, should], i) => {
      const opened = rec[`${who}:${k}`];
      const col = opened === should ? GREEN : C.red;
      return (
        <Pop key={who + k} d={ds[i]}>
          <Card color={col} style={{ width: 1560, boxSizing: 'border-box', padding: '24px 40px', display: 'flex', alignItems: 'center' }}>
            <div style={{ width: 260, textAlign: 'left' }}><Title size={46}>{who === '生徒' ? '👦 生徒' : '👩‍🏫 先生'}</Title></div>
            <div style={{ flex: 1 }}><Title size={42} color={C.dim}>{name}</Title></div>
            <div style={{ width: 460 }}><Title size={46} color={col}>{opened ? '🔓 開いた' : '🔒 断られた'} {opened === should ? '○' : '✕'}</Title></div>
          </Card>
        </Pop>
      );
    })}
  </div>
);
const LogScene = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={50} color={C.gold}>2 年 数学の テストを、開いてみる</Title>
      <Log rec={BAD.before.math} ds={[at(0.26), at(0.72), 99999]} />
    </Center>
  );
};

/** 24 本のテスト（3 学年 × 8 教科） */
const Grid: React.FC<{ seen: boolean[]; newAt: number; copyAt: number; h?: number }> = ({ seen, newAt, copyAt, h = 124 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 190px)', gap: 14 }}>
      {BAD.names.map(([g, s], i) => {
        const copied = BAD.copied[i];
        const on = ramp(f, (copied ? copyAt : newAt) + (i % 8) * 2, 8);
        const col = seen[i] ? C.red : GREEN;
        return (
          <div key={i} style={{ height: h, borderRadius: 14, background: C.panel, border: `4px solid ${on > 0.5 ? col : C.line}`, textAlign: 'center', paddingTop: 10, boxSizing: 'border-box' }}>
            <Title size={30}>{g} 年 {s === '技術家庭' ? '技術' : s}</Title>
            <div style={{ opacity: on, marginTop: 6 }}><Title size={30} color={col}>{copied ? '📄' : '✏️'} {seen[i] ? '👀 見える' : '🔒'}</Title></div>
          </div>
        );
      })}
    </div>
  );
};
const GridScene = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Caps items={[[0, `今年の 期末テスト ${N} 本。生徒に 見えるか？`, C.text], [at(0.22), `✏️ 新しく 作った ${N - SEEN} 本は、閉じている`, GREEN], [at(0.6), `📄 コピーして 作った ${SEEN} 本は、全部 見える`, C.red]]} />
      <Grid seen={BAD.before.seen} newAt={at(0.26)} copyAt={at(0.62)} />
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  const line = (t: string, ok: string, col: string, d: number) => <Pop d={d}><div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 10px', gap: 30 }}><Title size={40}>{t}</Title><Title size={40} color={col}>{ok}</Title></div></Pop>;
  return (
    <Center gap={40}>
      <Pop><Title size={56} color={C.gold}>先生は、気づけない</Title></Pop>
      <Row gap={40}>
        <Card color={GREEN} style={{ ...box(760, 330) }}><Title size={46}>👩‍🏫 先生の 画面</Title>{line('去年の テスト', '開く', GREEN, at(0.4))}{line('今年の テスト', '開く', GREEN, at(0.52))}</Card>
        <Card color={C.red} style={{ ...box(760, 330) }}><Title size={46}>👦 生徒の 画面</Title>{line('去年の テスト', '断られる', GREEN, at(0.4))}{line('今年の テスト', '開いてしまう', C.red, at(0.52))}</Card>
      </Row>
      <Pop d={at(0.74)}><Title size={48} color={C.dim}>エラーは、1 つも 出ない</Title></Pop>
    </Center>
  );
};

const Case: React.FC<{ head: string; line: React.ReactNode; note: string; children: React.ReactNode }> = ({ head, line, note, children }) => (
  <>
    <div style={{ position: 'absolute', top: 60, left: 0, right: 0 }}><Title size={48} color={C.gold}>{head}</Title><div style={{ height: 12 }} /><Title size={40} color={C.dim}>{line}</Title><div style={{ height: 10 }} /><Note>{note}</Note></div>
    {children}
  </>
);
const Php = () => (
  <Case head="CVE-2020-7063　PHP" line={<>「自分だけ」の ファイルも、箱に 入れると <span style={{ color: C.red }}>0666（全員が 読み書き）</span></>} note="7.2.28・7.3.15・7.4.3 より 前の 版。箱は、PHAR や tar の まとめファイル">
    <CvssCard score="5.3" sev="Medium" at={useAt()} chips={[['AV:N', 'ネットの 向こうから'], ['PR:N', 'ログインは いらない'], ['I:L', '書きかえの 影響は 小']]} />
  </Case>
);
const Next = () => (
  <Case head="CVE-2024-37882　Nextcloud Server" line={<>「見るだけ」で 受け取って、<span style={{ color: C.red }}>もっと 強い 権限で ほかの 人へ</span></>} note="26.0.13・27.1.8・28.0.4 より 前の 版。「見る」と「共有」を 許された 人から">
    <CvssCard score="8.1" sev="High" at={useAt()} chips={[['AV:N', 'ネットの 向こうから'], ['PR:L', 'ふつうの 利用者から'], ['C:H I:H', '読み書きの 影響が 大']]} />
  </Case>
);

const J3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const m = ramp(f, at(0.34), 20);
  return (
    <Center gap={14}>
      <Caps items={[[0, '紙を 写したら……', C.text], [at(0.32), '同じ 鍵の 引き出しも、もう 1 つ', C.gold], [at(0.7), '紙と 鍵は、いつも 一緒に 運ぶ', GREEN]]} />
      <svg width={1600} height={600} viewBox="0 0 1600 600">
        <Cabinet x={230} label="去年の テスト" />
        <T x={800} y={360} size={120} fill={C.fire}>→</T>
        <g opacity={m}><Cabinet x={1030} label="今年の テスト" lock={ramp(f, at(0.5))} /></g>
        <Sheet x={400} y={104} label="去年" /><Sheet x={1200} y={104} label="コピー" o={ramp(f, at(0.12))} />
      </svg>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.12) }]} fontSize={34} width={1760} />
      <Caps items={[[at(0.14), '6　見てよい人（viewers）も、渡す', GREEN], [at(0.4), '6　set( )：一覧を 新しく 写す', C.gold]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Log rec={OK.before.math} ds={[2, at(0.24), at(0.46)]} />
      <Pop d={at(0.7)}><Card color={GREEN} style={{ ...box(1000), padding: '18px 20px' }}><Title size={38} color={C.dim}>生徒に 見える、今年の テスト</Title><Title size={76} color={GREEN}>{SEEN} → {count(OK.before.seen)} 本</Title></Card></Pop>
    </Center>
  );
};

const Quiz = () => {
  const at = useAt();
  const w = { ...box(760), padding: '30px 20px' };
  return (
    <Center gap={36}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>これでも 直る？</Title></Row>
      <Pop d={at(0.08)}><Card color={C.gold} style={box(1560)}><Title size={42} color={C.dim}>set を 付けずに、元の 一覧を そのまま 渡す</Title><div style={{ height: 16 }} /><Row gap={40}><Mono size={50} color={C.dim}>set(src.viewers)</Mono><Title size={50} color={C.fire}>→</Title><Mono size={50} color={C.gold}>src.viewers</Mono></Row><div style={{ height: 16 }} /><Pop d={at(0.36)}><Title size={42}>コピーした 直後は、<span style={{ color: GREEN }}>ちゃんと「先生だけ」</span></Title></Pop></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.58)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　これで 直る</Title></Card></Pop>
        <Pop d={at(0.7)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　あとで 開いてしまう</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const shown = f >= at(0.52);
  const both = f >= at(0.72);
  const doc = (name: string, open: boolean, col: string) => <Card color={open ? col : GREEN} style={{ ...box(560), padding: '22px 10px' }}><Title size={42}>{name}</Title><div style={{ height: 10 }} /><Title size={44} color={open ? col : GREEN}>{open ? '👀 生徒も 見える' : '🔒 先生だけ'}</Title></Card>;
  return (
    <Center gap={26}>
      <Title size={60} color={C.red}>B　あとで 開いてしまう</Title>
      <Pop d={at(0.12)}><Card color={C.gold} style={{ ...box(900), padding: '20px 10px' }}><Title size={36} color={C.dim}>見てよい人の 一覧は、1 つだけ</Title><Title size={52} color={C.gold}>{shown ? HALF.after.viewers.old.join('・') : HALF.before.viewers.old.join('・')}</Title></Card></Pop>
      <svg width={900} height={70} viewBox="0 0 900 70"><path d="M450 0 L170 66 M450 0 L730 66" stroke={C.gold} strokeWidth={8} opacity={ramp(f, at(0.18))} /></svg>
      <Row gap={60}><Pop d={at(0.18)}>{doc('去年の テスト', shown, BLUE)}</Pop><Pop d={at(0.24)}>{doc('今年の テスト', both, C.red)}</Pop></Row>
      <Caps items={[[at(0.4), '勉強用に、去年の テストを 生徒に 見せた', BLUE], [at(0.7), `今年の テストも、${count(HALF.before.seen)} → ${count(HALF.after.seen)} 本 開いた`, C.red]]} />
    </Center>
  );
};
const TestScene = () => {
  const at = useAt();
  const card = (icon: string, t: string, d: number) => <Pop d={d}><Card color={C.gold} style={box(400, 230)}><div style={{ fontSize: 80 }}>{icon}</div><Title size={38}>{t}</Title></Card></Pop>;
  return (
    <Center gap={50}>
      <Pop><Title size={56}><span style={{ color: C.gold }}>見てはいけない 人</span>で、開いてみる</Title></Pop>
      <Row gap={28}>
        {card('📄', 'コピーする', at(0.3))}
        {card('⏪', 'バックアップ', at(0.44))}
        {card('📦', '箱に まとめる', at(0.6))}
        {card('🚚', '場所を 移す', at(0.7))}
      </Row>
      <Pop d={at(0.82)}><Title size={46} color={GREEN}>中身を 運ぶ 所は、全部 試す</Title></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={C.gold} style={box(1400)}><Title size={58}>中身を 写す 時は、<span style={{ color: C.gold }}>見てよい人</span>も 写す</Title></Card></Pop>
      <Pop d={at(0.54)}><Card color={GREEN} style={box(1400)}><Title size={58}><span style={{ color: GREEN }}>見てはいけない 人</span>で、開いてみる</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-281', '権限の 引き継ぎの 間違い'], ['CWE-732', '間違った 権限の 割り当て（親）'], ['ASVS V8.2.2', '許された 人だけに、見せる']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="コピー機と、鍵" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab137_copy_machine" />,
  code: Code,
  log: LogScene,
  grid: GridScene,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  php: Php,
  next: Next,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  test: TestScene,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab137_copy_machine" at={useAt()} />,
};
