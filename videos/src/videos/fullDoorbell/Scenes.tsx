import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab139.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const n = (x: number) => x.toLocaleString('en-US');
const hm = (s: string) => s.slice(11, 16);
const INK = '#222';
const BLUE = '#7c9cff';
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

/** 記録の画面（黒い表） */
const LogBox: React.FC<{ title: string; color: string; width?: number; children: React.ReactNode }> = ({ title, color, width = 1000, children }) => (
  <div style={{ width, background: '#0b0f18', border: `5px solid ${color}`, borderRadius: 22, overflow: 'hidden', boxShadow: '0 24px 60px #0008' }}>
    <div style={{ background: '#1d2740', padding: '14px 28px' }}><Title size={36}>{title}</Title></div>
    <div style={{ padding: '20px 28px', minHeight: 330, boxSizing: 'border-box' }}>{children}</div>
  </div>
);
const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={26}>
      <Caps size={56} items={[[0, '給料日に、給料が 届かない', C.text], [at(0.28), 'だれかが、振込先を 変えていた', C.gold], [at(0.55), 'いつ？ どこから？ 記録には、1 行も 無い', C.red]]} />
      <Row gap={60}>
        <div style={{ textAlign: 'center', width: 430 }}>
          <div style={{ fontSize: 170 }}>👩‍💼</div><Title size={42}>花子さん</Title><div style={{ height: 20 }} />
          <Card style={{ padding: '18px 20px' }}><Title size={32} color={C.dim}>給料の 振込先</Title><div style={{ height: 8 }} /><Title size={40} color={f > at(0.28) ? C.red : GREEN}>{f > at(0.28) ? '知らない 口座' : '花子さんの 口座'}</Title></Card>
        </div>
        <LogBox title="🔎 記録を 調べる" color={C.red}>
          {['ログイン　山田花子', '振込先の 変更　山田花子'].map((t, i) => (
            <div key={t} style={{ opacity: ramp(f, at(0.5) + i * 14, 10), display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #2b3550', padding: '30px 6px' }}><Title size={38}>{t}</Title><Title size={44} color={C.red}>見つからない</Title></div>
          ))}
          <div style={{ paddingTop: 24, opacity: ramp(f, at(0.8)) }}><Title size={32} color={C.dim}>出てくるのは「ページが 無い」の 行ばかり</Title></div>
        </LogBox>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（会社も 社員も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const c = Math.round(interpolate(f, [at(0.42), at(0.76)], [0, BAD.flood.flood], clamp));
  return (
    <Center gap={44}>
      <Pop><Title size={56}>記録は、<span style={{ color: C.gold }}>だれも 消していない</span></Title></Pop>
      <Pop d={at(0.32)}><Card color={C.red} style={{ ...box(1400), padding: '36px 20px' }}><Title size={44} color={C.dim}>無い ページを 開いた 回数</Title><Title size={190} color={C.red}>{n(c)} 回</Title></Card></Pop>
      <Pop d={at(0.8)}><Title size={64} color={C.gold}>⏱ たった {BAD.flood.minutes} 分</Title></Pop>
    </Center>
  );
};

/** 写真の並び：shots 枚まで撮ったところで、最新の 30 枚だけを見せる。face 番目だけが顔 */
const Album: React.FC<{ shots: number; face: number; normal?: boolean }> = ({ shots, face, normal }) => {
  const whole = Math.floor(shots);
  const first = Math.max(0, whole - 30);
  return (
    <svg width={1160} height={450} viewBox="0 0 1160 450">
      {Array.from({ length: 30 }, (_, i) => {
        const id = first + i;
        const x = (i % 10) * 116 + 4;
        const y = Math.floor(i / 10) * 148 + 6;
        const isFace = id === face;
        return (
          <g key={i}>
            <rect x={x} y={y} width={106} height={134} rx={10} fill={id < whole ? (isFace ? '#5a2030' : '#2c425c') : 'none'} stroke={isFace && id < whole ? C.red : C.line} strokeWidth={isFace && id < whole ? 7 : 3} />
            {id < whole ? <T x={x + 53} y={y + 76} size={58}>{isFace ? '😈' : id < face || normal ? ['📦', '🧒', '👵', '📮'][id % 4] : '👆'}</T> : null}
            {id < whole ? <T x={x + 53} y={y + 120} size={24} fill={C.dim}>{id + 1}</T> : null}
          </g>
        );
      })}
    </svg>
  );
};
const J1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const shots = interpolate(f, [0, at(0.42), at(0.6), at(0.68)], [4, 30, 30, 31], clamp);
  return (
    <Center gap={26}>
      <Caps items={[[0, '写真は、30 枚まで 残る', C.text], [at(0.6), '31 枚目を 撮ると……', C.gold], [at(0.76), 'いちばん 古い 1 枚が、自動で 消える', C.red]]} />
      <Row gap={50}>
        <div style={{ textAlign: 'center', width: 320 }}><div style={{ fontSize: 170 }}>🔔</div><Title size={42}>インターホン</Title><div style={{ height: 16 }} /><Title size={72} color={shots > 30 ? C.red : GREEN}>{Math.min(30, Math.floor(shots))} 枚</Title></div>
        <Album shots={shots} face={-1} normal />
      </Row>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const press = interpolate(f, [at(0.56), at(0.86)], [0, 30], clamp);
  const shots = (f > at(0.2) ? 13 : 12) + press;
  return (
    <Center gap={26}>
      <Caps items={[[0, '留守の 家に、泥棒が 来た', C.text], [at(0.2), '顔が 1 枚、写った', C.gold], [at(0.4), '顔を かくして、ピンポンを 30 回', C.gold], [at(0.86), '顔の 写真は、押し出されて 消えた', C.red]]} />
      <Row gap={50}>
        <div style={{ textAlign: 'center', width: 320 }}><div style={{ fontSize: 170 }}>{f > at(0.4) ? '👆' : '😈'}</div><Title size={42}>{f > at(0.4) ? 'ピンポン' : '泥棒'}</Title><div style={{ height: 16 }} /><Title size={72} color={C.red}>{f > at(0.4) ? `${Math.floor(press)} 回` : '　'}</Title></div>
        <Album shots={shots} face={12} />
      </Row>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number, c: string) => (
    <Pop d={d}><Card color={c} style={{ width: 1500, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '26px 40px' }}><div style={{ flex: 1 }}><Title size={46}>{a}</Title></div><Title size={56} color={C.fire}>＝</Title><div style={{ flex: 1 }}><Title size={46} color={c}>{b}</Title></div></Card></Pop>
  );
  return (
    <Center gap={30}>
      {row('👆 ピンポンの 写真', 'どうでも いい 出来事', at(0.12), BLUE)}
      {row('😈 顔の 写真', '大事な 1 行', at(0.36), C.gold)}
      {row('🗑 30 枚で 押し出す', '古い 順に 消える', at(0.48), C.red)}
      <Pop d={at(0.62)}><Title size={54} color={C.red}>記録の しすぎ　CWE-779</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.12) }, { lines: [8], at: at(0.54) }]} fontSize={28} width={1780} />
      <Caps items={[[at(0.12), '7　5 万バイト × 5 つまで（4 つは 古い 分）', C.gold], [at(0.33), '7　いっぱいに なると、いちばん 古い ファイルが 消える', C.red], [at(0.54), '8　ログインも、振込先も、ページも、同じ 置き場', C.red]]} />
    </Center>
  );
};
type Rec = { flood: number; minutes: number; left: number; proof: string[] };
const Proof: React.FC<{ head: string; rec: Rec; d: number; d2: number; good: string[]; width?: number }> = ({ head, rec, d, d2, good, width = 850 }) => {
  const ok = rec.proof.length === 2;
  const col = ok ? GREEN : C.red;
  return (
    <Pop d={d}><Card color={col} style={{ width, boxSizing: 'border-box', padding: '28px 30px' }}>
      <Title size={42}>{head}</Title><div style={{ height: 22 }} />
      {good.map((r, i) => (
        <Pop key={r} d={d2 + i * 10}><div style={{ background: '#0b0f18', borderRadius: 14, padding: '22px 20px', marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Title size={34} color={ok ? C.text : C.dim}>{ok ? `${hm(r)}　${r.slice(20).split(' ')[0]}` : r.slice(20).split(' ')[0]}</Title><Title size={34} color={col}>{ok ? `${r.split(' ').pop()} ○` : '0 行 ✕'}</Title>
        </div></Pop>
      ))}
      <Title size={32} color={C.dim}>残った 記録：全部で {n(rec.left)} 行</Title>
    </Card></Pop>
  );
};
const LogScene = () => {
  const at = useAt();
  const good = BAD.quiet.proof;
  return (
    <Center gap={36}>
      <Title size={50} color={C.gold}>花子さんの 12 月 16 日の 記録を、探す</Title>
      <Row gap={40}>
        <Proof head="何も されない 時" rec={BAD.quiet} d={at(0.16)} d2={at(0.26)} good={good} />
        <Proof head={`無い ページを ${n(BAD.flood.flood)} 回`} rec={BAD.flood} d={at(0.6)} d2={at(0.82)} good={good} />
      </Row>
      <Note>{BAD.quiet.proof[0].split(' ').pop()} は、知らない 人の 番地（説明用の 番地）</Note>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const gone = ramp(f, at(0.4), 20);
  return (
    <Center gap={20}>
      <Caps items={[[0, `残った 記録は、${n(BAD.flood.left)} 行も ある`, C.text], [at(0.42), `でも、いちばん 古い 行が ${hm(BAD.flood.oldest)}`, C.gold], [at(0.74), '知りたい 2 分前は、もう 無い', C.red]]} />
      <svg width={1640} height={520} viewBox="0 0 1640 520">
        <rect x={60} y={230} width={660} height={120} rx={14} fill={C.red} opacity={0.12 + 0.13 * gone} stroke={C.red} strokeWidth={5} strokeDasharray="18 12" />
        <T x={390} y={308} size={50} fill={C.red}>押し出されて 消えた</T>
        <rect x={730} y={230} width={850} height={120} rx={14} fill="#2c425c" stroke={BLUE} strokeWidth={5} />
        <T x={1155} y={308} size={50}>残っている {n(BAD.flood.left)} 行</T>
        <g opacity={ramp(f, at(0.74))}><path d="M470 160 L470 222" stroke={C.gold} strokeWidth={8} /><T x={470} y={70} size={44} fill={C.gold}>{hm(BAD.quiet.proof[0])} ログイン</T><T x={470} y={130} size={44} fill={C.gold}>{hm(BAD.quiet.proof[1])} 振込先の 変更</T></g>
        <g opacity={ramp(f, at(0.42))}><path d="M730 360 L730 420" stroke={BLUE} strokeWidth={8} /><T x={730} y={475} size={46} fill={BLUE}>{hm(BAD.flood.oldest)}</T></g>
        <T x={120} y={475} size={36} fill={C.dim}>12/1</T><T x={1540} y={475} size={36} fill={C.dim}>12/25</T>
      </svg>
      <Note>帯の 長さは、だいたいの 絵です</Note>
    </Center>
  );
};

const Case: React.FC<{ head: string; line: React.ReactNode; note: string; children?: React.ReactNode }> = ({ head, line, note, children }) => (
  <>
    <div style={{ position: 'absolute', top: 60, left: 0, right: 0 }}><Title size={48} color={C.gold}>{head}</Title><div style={{ height: 12 }} /><Title size={40} color={C.dim}>{line}</Title><div style={{ height: 10 }} /><Note>{note}</Note></div>
    {children}
  </>
);
const Weblogic = () => (
  <Case head="CVE-2007-0421　WebLogic Server" line={<>おかしい ヘッダで、<span style={{ color: C.red }}>記録が 大量に 書かれ、ディスクが いっぱいに</span></>} note="6.1〜6.1 SP7 と、7.0〜7.0 SP7。CWE-779 の 実例として、MITRE が 挙げている">
    <CvssCard score="6.4" sev="Medium" source="NVD CVSS 2.0" at={useAt()} chips={[['AV:N', 'ネットの 向こうから'], ['Au:N', 'ログインは いらない'], ['A:P', '止まる 影響は 一部']]} />
  </Case>
);
const Auditd = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={54} color={C.gold}>Linux の 記録係　auditd</Title></Pop>
      <Pop d={at(0.2)}><Card color={GREEN} style={{ ...box(1500), padding: '34px 20px' }}><Title size={36} color={C.dim}>いっぱいに なった 時の 設定</Title><div style={{ height: 18 }} /><Mono size={50} color={GREEN}>max_log_file_action = keep_logs</Mono></Card></Pop>
      <Pop d={at(0.55)}><Card color={C.gold} style={{ ...box(1500), padding: '34px 20px' }}><Mono size={36} color={C.dim}>This prevents audit logs from being overwritten.</Mono><div style={{ height: 18 }} /><Title size={46}>監査の 記録が、<span style={{ color: C.gold }}>上書きされるのを 防ぐ</span></Title></Card></Pop>
      <Note>説明書 auditd.conf(5) より。消さないので、空き容量の 見張りも いる</Note>
    </Center>
  );
};

const J3 = () => {
  const at = useAt();
  const book = (icon: string, t: string, keep: string, pics: string[], c: string, d: number, d2: number) => (
    <Pop d={d}><Card color={c} style={{ ...box(780), padding: '30px 24px' }}><Title size={46}>{icon} {t}</Title><div style={{ height: 24, }} /><div style={{ display: 'flex', justifyContent: 'center', gap: 14 }}>{pics.map((p, i) => <div key={i} style={{ width: 120, height: 150, borderRadius: 12, background: '#2c425c', fontSize: 72, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{p}</div>)}</div><div style={{ height: 24 }} /><Pop d={d2}><Title size={58} color={c}>{keep}</Title></Pop></Card></Pop>
  );
  return (
    <Center gap={40}>
      <Caps items={[[0, 'アルバムを、2 冊に 分ける', C.gold], [at(0.82), '何回 押されても、こちらは 消えない', GREEN]]} />
      <Row gap={40}>
        {book('🔔', 'ピンポンの 写真', '30 枚まで', ['👆', '👆', '👆', '👆', '👆'], BLUE, at(0.32), at(0.44))}
        {book('🚪', 'ドアが 開いた 時', '1 年分 残す', ['👩', '😈', '👩', '👨', '👩'], GREEN, at(0.56), at(0.84))}
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.12) }, { lines: [8], at: at(0.56) }, { lines: [9], at: at(0.77) }]} fontSize={26} width={1800} />
      <Caps items={[[at(0.12), '7　大事な 記録は、日数で 残す（400 日分）', GREEN], [at(0.56), '8　ページの 記録は、今までどおり 量で', C.text], [at(0.77), '9　書く 場所を、分ける', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50} color={GREEN}>直した 後</Title>
      <Proof head={`無い ページを ${n(OK.flood.flood)} 回`} rec={OK.flood} d={at(0.12)} d2={at(0.4)} good={OK.flood.proof} width={1200} />
      <Pop d={at(0.62)}><Title size={48}>いつ・どこから・何をしたかが、<span style={{ color: GREEN }}>分かる</span></Title></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(760), padding: '30px 20px' };
  return (
    <Center gap={40}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>これでも 残る？</Title></Row>
      <Pop d={at(0.12)}><Card color={C.gold} style={box(1560)}><Title size={42} color={C.dim}>置き場は 分けずに、広げるだけ</Title><div style={{ height: 18 }} /><Title size={60} color={C.gold}>ファイル 5 つ → 50</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.62)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　これで 残る</Title></Card></Pop>
        <Pop d={at(0.78)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　やっぱり 消せる</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const row = (r: Rec, d: number) => {
    const ok = r.proof.length === 2;
    return <Pop d={d}><Card color={ok ? GREEN : C.red} style={{ width: 1600, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '34px 40px' }}><div style={{ width: 560 }}><Title size={54}>{n(r.flood)} 回</Title></div><div style={{ width: 360 }}><Title size={48} color={C.gold}>⏱ {r.minutes} 分</Title></div><div style={{ flex: 1 }}><Title size={50} color={ok ? GREEN : C.red}>{ok ? '2 行とも 残る ○' : '0 行 ✕'}</Title></div></Card></Pop>;
  };
  return (
    <Center gap={36}>
      <Title size={60} color={C.red}>B　やっぱり 消せる</Title>
      <Title size={38} color={C.dim}>置き場を 10 倍に した 時</Title>
      {row(HALF.flood, at(0.14))}
      {row(HALF.ten, at(0.36))}
      <Pop d={at(0.7)}><Title size={46}>かかる 時間が、延びただけ</Title></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  const row = (i: string, t: React.ReactNode, d: number) => <Pop d={d}><Card color={GREEN} style={{ width: 1560, boxSizing: 'border-box', padding: '34px 40px' }}><Title size={50}>{i}　{t}</Title></Card></Pop>;
  return (
    <Center gap={36}>
      <Pop><Title size={48} color={C.gold}>本物の アプリでは</Title></Pop>
      {row('📤', <>大事な 記録は、すぐに <span style={{ color: GREEN }}>別の サーバーへも</span></>, at(0.1))}
      {row('🧾', <>同じ 出来事は、<span style={{ color: GREEN }}>「× 5,000 回」と 1 行に</span></>, at(0.42))}
      {row('🚨', <>記録が 急に 増えたら、<span style={{ color: GREEN }}>警報</span></>, at(0.7))}
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={C.gold} style={{ ...box(1560), padding: '34px 20px' }}><Title size={54}><span style={{ color: C.gold }}>だれでも 増やせる</span> 記録と、大事な 記録を 分ける</Title></Card></Pop>
      <Pop d={at(0.6)}><Card color={GREEN} style={{ ...box(1560), padding: '34px 20px' }}><Title size={54}>大事な 記録は、量ではなく、<span style={{ color: GREEN }}>日数で 残す</span></Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-779', '記録の しすぎ'], ['OWASP A09:2025', '記録と 警報の 失敗'], ['ASVS V16.4.2', '記録を 守り、変えられない ように する']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ピンポン 30 回" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab139_full_doorbell" />,
  code: Code,
  log: LogScene,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の例" />,
  weblogic: Weblogic,
  auditd: Auditd,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab139_full_doorbell" at={useAt()} />,
};
