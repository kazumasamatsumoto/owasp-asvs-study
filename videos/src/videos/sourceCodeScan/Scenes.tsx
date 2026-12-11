import { useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab37.json';

type Alert = [string, string, string, number];
type Checks = { sql: string[][]; count: number; shell: string; secret: boolean; owner: string | null };
type Run = { lines: number; alerts: Alert[]; ignored: Alert[]; checks: Checks };
type Scan = { lines: number; alerts: Alert[]; ignored: Alert[] };
const EX = REC.exercise as unknown as Run;
const SO = REC.solution as unknown as Run;
const QK = REC.quiz.kept as unknown as Scan;
const QR = REC.quiz.removed as unknown as Scan;

const sevColor = (s: string) => (s === '高' ? C.red : s === '中' ? C.fire : C.gold);
/** 直す前の exercise.py の n 行目（画面のコードの切り出しから取る） */
const exLine = (n: number) => {
  for (const s of [K.TOP, K.SHOP]) {
    const lines = s.code.split('\n');
    if (n >= s.start && n < s.start + lines.length) return lines[n - s.start].trim();
  }
  return '';
};
const short = (s: string, n = 58) => (s.length > n ? s.slice(0, n) + '…' : s);
const FP_LINE = 23;

/** 警告の一覧（記録） */
const Alerts: React.FC<{ run: Scan; d?: number; step?: number; title: string; size?: number; width?: number; code?: boolean; fpAt?: number }> = ({ run, d = 0, step = 0.15, title, size = 34, width = 1800, code = true, fpAt }) => {
  const f = useCurrentFrame();
  return (
    <Card style={{ width }}>
      <Label>{title}</Label>
      {run.alerts.length === 0 && <Title size={52} color={GREEN}>警告 0 件</Title>}
      {run.alerts.map(([sev, cwe, rule, line], i) => {
        const fp = fpAt !== undefined && line === FP_LINE && f >= fpAt;
        return (
          <Pop key={`${rule}-${line}`} d={d + i * step}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, margin: '8px 0', opacity: fp ? 0.55 : 1 }}>
              <div style={{ width: 66, textAlign: 'center', background: sevColor(sev), borderRadius: 10 }}><Title size={size} color="#111">{sev}</Title></div>
              <div style={{ width: 180 }}><Mono size={size * 0.8} color={C.gold}>{cwe}</Mono></div>
              <div style={{ width: 340 }}><Mono size={size * 0.8} color={C.fn}>{rule}</Mono></div>
              <div style={{ width: 130, fontFamily: sans, fontWeight: 900, fontSize: size * 0.85, color: C.text }}>{`${line} 行目`}</div>
              {code && <div style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}><Mono size={size * 0.62} color={C.dim}>{short(exLine(line))}</Mono></div>}
              {fp && <div style={{ background: C.gold, borderRadius: 10, padding: '0 14px' }}><Title size={size * 0.85} color="#111">誤検知</Title></div>}
            </div>
          </Pop>
        );
      })}
    </Card>
  );
};

/** 呼んだものと、結果（記録） */
const Try: React.FC<{ label: string; call: string; result: string; d: number; bad?: boolean; width?: number; size?: number }> = ({ label, call, result, d, bad = true, width = 1720, size = 34 }) => (
  <Pop d={d}>
    <Card color={bad ? C.red : GREEN} style={{ width, padding: '14px 30px' }}>
      <Label>{label}</Label>
      <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
        <Mono size={size} color={C.fire}>{call}</Mono>
        <Title size={36} color={C.fire}>→</Title>
        <div style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}><Mono size={size} color={bad ? C.red : GREEN}>{result}</Mono></div>
      </div>
    </Card>
  </Pop>
);

const rows = (r: string[][]) => (r.length ? r.map((x) => x[1]).join('  ') : '[]（0 件）');
const out = (s: string) => s.trimEnd().split('\n').join(' ⏎ ');

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={24}>
      <Pop><Alerts run={EX} d={at(0.06)} step={0.07} title={`ソース ${EX.lines} 行に ルールを当てた：警告 ${EX.alerts.length} 件（記録）`} fpAt={at(0.4)} /></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.68), 10, 10)}px)` }}>
        <Pop d={at(0.62)}><Card color={C.red} style={{ width: 1800, display: 'flex', alignItems: 'center', gap: 30, padding: '16px 34px' }}><Label>他人の注文が見える</Label><Mono size={40} color={C.fn}>get_order</Mono><Title size={52} color={C.red}>警告なし</Title></Card></Pop>
      </div>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Sticker>診断編</Sticker></Pop>
      <Pop d={at(0.05)}><Title size={104}>ソースコード診断は 何を見逃す？</Title></Pop>
      <Pop d={at(0.4)}><Title size={56} color={C.gold}>Semgrep と同じ考え方の 小さな検査で</Title></Pop>
    </Center>
  );
};

const Paper: React.FC<{ lines: [string, boolean][]; color?: string; width?: number; size?: number }> = ({ lines, color = C.line, width = 520, size = 38 }) => (
  <div style={{ width, background: '#f5f1e6', border: `5px solid ${color}`, borderRadius: 16, padding: '26px 30px' }}>
    {lines.map(([t, mark], i) => (
      <div key={i} style={{ fontFamily: sans, fontWeight: 900, fontSize: size, color: '#222', margin: '10px 0', textDecoration: mark ? `underline wavy ${C.red}` : 'none', textDecorationThickness: 4, textUnderlineOffset: 10 }}>{t}</div>
    ))}
  </div>
);

const Proof1 = () => {
  const at = useAt();
  const pages: [string, boolean][][] = [
    [['朝ごはんを', false], ['食べれる', true], ['ように なった', false]],
    [['駅まで', false], ['来れる', true], ['人は 手を挙げて', false]],
    [['明日は', false], ['見れる', true], ['かもしれない', false]],
  ];
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', gap: 40 }}>
        {pages.map((p, i) => <Pop key={i} d={at(0.05 + i * 0.15)}><Paper lines={p} /></Pop>)}
      </div>
      <Pop d={at(0.5)}><Title size={54} color={C.gold}>決まった言い回しに 全部のページで 赤線</Title></Pop>
      <Pop d={at(0.72)}><Title size={44} color={C.dim}>声に出して読まなくても 紙を見るだけ</Title></Pop>
    </Center>
  );
};

const Proof2 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop>
        <Card color={C.gold} style={{ width: 800, textAlign: 'center' }}>
          <Paper width={700} lines={[['祖母は 笑って言った', false], ['「もう 見れるよ」', true]]} color={C.gold} />
          <div style={{ marginTop: 20 }}><Title size={46} color={C.gold}>わざと使った所にも 線</Title></div>
          <Title size={38} color={C.dim}>＝ 誤検知</Title>
        </Card>
      </Pop>
      <Pop d={at(0.45)}>
        <Card color={C.red} style={{ width: 800, textAlign: 'center' }}>
          <Paper width={700} lines={[['犬が ニャーと', false], ['鳴きました', false]]} color={C.red} />
          <div style={{ marginTop: 20 }}><Title size={46} color={C.red}>中身の間違いは 線なし</Title></div>
          <Title size={38} color={C.dim}>＝ 見逃し</Title>
        </Card>
      </Pop>
    </Center>
  );
};

const Sast = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Pop><Card style={{ width: 440, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📄</div><Title size={44}>ソース</Title><Title size={30} color={C.dim}>読むだけ</Title></Card></Pop>
        <Arrow d={at(0.15)} />
        <Pop d={at(0.2)}><Card color={C.gold} style={{ width: 440, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🔍</div><Title size={44}>危ない書き方</Title><Title size={30} color={C.dim}>を探す</Title></Card></Pop>
        <Arrow d={at(0.3)} />
        <Pop d={at(0.35)}><Card color={C.red} style={{ width: 440, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🚫▶️</div><Title size={44}>アプリは</Title><Title size={30} color={C.dim}>動かさない</Title></Card></Pop>
      </div>
      <Pop d={at(0.6)}><Card color={C.fn} style={{ width: 1400, textAlign: 'center' }}><Title size={56}>Semgrep</Title><Title size={36} color={C.dim}>無料で使える オープンソースの ソースコード検査の道具</Title></Card></Pop>
    </Center>
  );
};

const STEPS: [string, string, string][] = [['📝', 'ルールを書く', '探す書き方'], ['🌳', 'コードの形に当てる', '全部の場所'], ['🧑‍💻', '人が仕分ける', '本物 ／ 誤検知']];

const Steps = () => {
  const at = useAt();
  return (
    <Center row gap={20}>
      {STEPS.map(([icon, t, s], i) => (
        <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {i > 0 && <Arrow d={at(0.1 + i * 0.22)} />}
          <Pop d={at(0.08 + i * 0.22)}><Card color={i === 2 ? C.gold : C.fn} style={{ width: 500, textAlign: 'center', padding: '28px 10px' }}><div style={{ fontSize: 90 }}>{icon}</div><Title size={46}>{t}</Title><Title size={34} color={C.dim}>{s}</Title></Card></Pop>
        </div>
      ))}
    </Center>
  );
};

const Shop = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.SHOP} steps={[{ lines: [18, 19], at: at(0.12) }, { lines: [22, 23], at: at(0.3) }, { lines: [26, 27, 28], at: at(0.45) }, { lines: [35, 36, 37], at: at(0.62) }]} fontSize={20} width={1860} />
    </Center>
  );
};

const Rule = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <CodePanel snippet={K.RULE} steps={[{ lines: [11], at: at(0.1) }, { lines: [12, 13], at: at(0.25) }]} fontSize={24} width={1860} />
      <CodePanel snippet={K.RULES} steps={[{ lines: [26], at: at(0.4) }, { lines: [27, 28], at: at(0.6) }]} fontSize={28} width={1400} />
    </Center>
  );
};

const ScanScene = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <CodePanel snippet={K.SCAN} steps={[{ lines: [36], at: at(0.15) }, { lines: [37, 38], at: at(0.35) }, { lines: [40], at: at(0.55) }]} fontSize={24} width={1860} />
      <Pop d={at(0.7)}><Card color={C.red} style={{ padding: '12px 40px' }}><Title size={46} color={C.red}>アプリは 1 回も 動かさない</Title></Card></Pop>
    </Center>
  );
};

const AlertsScene = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Alerts run={EX} d={at(0.08)} step={0.14} size={38} title={`警告の一覧・直す前（記録）：${EX.lines} 行を検査 → ${EX.alerts.length} 件`} />
    </Center>
  );
};

const Confirm = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={26}>
      <Pop><Title size={52}>手元の DB で 警告の行を確かめる（記録）</Title></Pop>
      <Try label="19 行目：SQL" call={`find_user("' OR '1'='1")`} result={rows(EX.checks.sql)} d={at(0.15)} size={32} />
      <div style={{ transform: `translateX(${shake(f, at(0.55), 10, 10)}px)` }}>
        <Try label="28 行目：シェル" call={'label("box; echo HACKED")'} result={out(EX.checks.shell)} d={at(0.5)} size={32} />
      </div>
      <Try label="6 行目：パスワードの直書き" call={'is_admin("shop-admin-2024")'} result={`${EX.checks.secret ? 'True' : 'False'}（管理者になれる）`} d={at(0.72)} size={32} />
    </Center>
  );
};

const Fp = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.TOP} steps={[{ lines: [5], at: at(0.1) }]} fontSize={28} width={1700} />
      <Pop d={at(0.25)}><Card style={{ width: 1700 }}><Label>23 行目（警告：sql-fstring）</Label><Mono size={30} color={C.fn}>{exLine(FP_LINE)}</Mono></Card></Pop>
      <Pop d={at(0.55)}><Card color={C.gold} style={{ width: 1700, display: 'flex', alignItems: 'center', gap: 30, padding: '16px 34px' }}><Title size={50} color={C.gold}>誤検知</Title><Title size={40}>入るのは 決まった表の名前だけ</Title><Mono size={32} color={C.dim}>{`count_orders → ${EX.checks.count}`}</Mono></Card></Pop>
    </Center>
  );
};

const Miss = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <CodePanel snippet={{ ...K.SHOP, start: 35, code: K.SHOP.code.split('\n').slice(17).join('\n') }} steps={[{ lines: [36], at: at(0.1) }]} fontSize={26} width={1860} />
      <div style={{ transform: `translateX(${shake(f, at(0.45), 10, 10)}px)` }}>
        <Try label="alice のまま bob の注文 2 を開く（記録）" call={'get_order(db, "alice", 2)'} result={`"${EX.checks.owner}"`} d={at(0.35)} size={40} />
      </div>
      <Pop d={at(0.7)}><Title size={54} color={C.gold}>警告の一覧には 無い</Title></Pop>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><Card color={GREEN} style={{ width: 800, textAlign: 'center' }}><Label>ルールが見る：書き方</Label><Mono size={40} color={C.fn}>{'WHERE id = ?'}</Mono><Title size={46} color={GREEN}>プレースホルダ → 当たらない</Title></Card></Pop>
      <Pop d={at(0.4)}><Card color={C.red} style={{ width: 800, textAlign: 'center' }}><Label>ルールに見えない：意味</Label><div style={{ fontSize: 90 }}>🧾❓</div><Title size={46} color={C.red}>誰の注文か 確かめていない</Title></Card></Pop>
    </Center>
  );
};

const Read = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Card color={C.red} style={{ width: 1500, textAlign: 'center' }}><Title size={54}>「高」から直す</Title></Card></Pop>
      <Pop d={at(0.22)}><Card color={C.gold} style={{ width: 1500, textAlign: 'center' }}><Title size={48}>誤検知 → 理由を書いた印をつけて外す</Title><Mono size={34} color={C.dim}># nosast: TABLE は定数（人が確かめた）</Mono></Card></Pop>
      <Pop d={at(0.55)}><Card color={C.fn} style={{ width: 1500, textAlign: 'center' }}><Title size={48}>警告 0 件でも 認可は人が読む</Title></Card></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [21], at: at(0.12) }, { lines: [30], at: at(0.3) }, { lines: [38], at: at(0.48) }, { lines: [25], at: at(0.68) }]} fontSize={20} width={1860} />
    </Center>
  );
};

const Retest = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <Pop><Card color={GREEN} style={{ width: 1760, display: 'flex', alignItems: 'center', gap: 30, padding: '14px 34px' }}><Label>再検査・直した後（記録）</Label><Title size={52} color={GREEN}>{`警告 ${SO.alerts.length} 件`}</Title><Title size={40} color={C.gold}>{`印で外した ${SO.ignored.length} 件（${SO.ignored[0][3]} 行目）`}</Title></Card></Pop>
      <Try label="SQL" call={`find_user("' OR '1'='1")`} result={rows(SO.checks.sql)} d={at(0.2)} bad={false} size={28} width={1760} />
      <Try label="シェル" call={'label("box; echo HACKED")'} result={out(SO.checks.shell)} d={at(0.32)} bad={false} size={28} width={1760} />
      <Try label="パスワード（環境変数から読む）" call={'is_admin("shop-admin-2024")'} result={SO.checks.secret ? 'True' : 'False'} d={at(0.44)} bad={false} size={28} width={1760} />
      <Try label="他人の注文" call={'get_order(db, "alice", 2)'} result={SO.checks.owner === null ? 'None' : SO.checks.owner} d={at(0.56)} bad={false} size={28} width={1760} />
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><Card color={C.fn} style={{ width: 780, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🔍</div><Title size={50}>ルールの検査</Title><Title size={38} color={C.dim}>全部の行を</Title><Title size={38} color={C.dim}>動かさずに</Title><Title size={46} color={C.fn}>速く</Title></Card></Pop>
      <Title size={70} color={C.fire}>＋</Title>
      <Pop d={at(0.45)}><Card color={C.gold} style={{ width: 780, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🧑‍💻</div><Title size={50}>人</Title><Title size={38} color={C.dim}>本物か 誤検知か</Title><Title size={38} color={C.dim}>誰が使ってよいか</Title><Title size={46} color={C.gold}>意味を見る</Title></Card></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-89 ・ CWE-78', 'SQL インジェクション ・ OS コマンドインジェクション'],
        ['CWE-798', 'パスワードをコードに書く'],
        ['CWE-639', '他人の注文が見える（ルールでは見つからない）'],
        ['OWASP Top 10:2025', 'A05 Injection ・ A07 ・ A01'],
        ['ASVS', 'V1.2.4 ・ V1.2.5 ・ V13.3.1 ・ V8.2.2'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Sticker>QUIZ</Sticker>
      <Pop>
        <Card style={{ width: 1800 }}>
          <Label>直した後の count_orders を 書き換える（印は残す）</Label>
          <Mono size={32} color={C.fn}>{'def count_orders(db, table: str) -> int:'}</Mono>
          <div><Mono size={25} color={C.fn}>{'    ' + REC.quiz.line}</Mono></div>
        </Card>
      </Pop>
      <Pop d={at(0.5)}><Title size={66}>警告は 出る？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Title size={80} color={C.red}>出ない</Title>
      <Pop d={at(0.1)}><Card color={C.gold} style={{ width: 1600, display: 'flex', alignItems: 'center', gap: 30, padding: '16px 34px' }}><Label>印あり（記録）</Label><Title size={52}>{`警告 ${QK.alerts.length} 件`}</Title><Title size={38} color={C.dim}>{`印で外した ${QK.ignored.length} 件`}</Title></Card></Pop>
      <Pop d={at(0.4)}><Card color={C.red} style={{ width: 1600, display: 'flex', alignItems: 'center', gap: 30, padding: '16px 34px' }}><Label>印を外す（記録）</Label><Title size={52} color={C.red}>{`警告 ${QR.alerts.length} 件`}</Title><Mono size={34} color={C.gold}>{QR.alerts.map((a) => `${a[0]} ${a[1]} ${a[2]} ${a[3]} 行目`).join(' ')}</Mono></Card></Pop>
      <Pop d={at(0.7)}><Title size={54} color={C.gold}>コードを変えたら 印も見直す</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="校正ツールで考える" />,
  proof1: Proof1,
  proof2: Proof2,
  ch2: () => <ChapterCard no="2" title="ソースコード診断は何をするか" />,
  sast: Sast,
  steps: Steps,
  ch3: () => <ChapterCard no="3" title="手元でやってみる" sub="labs/lab37_source_code_scan" />,
  shop: Shop,
  rule: Rule,
  scan: ScanScene,
  alerts: AlertsScene,
  confirm: Confirm,
  fp: Fp,
  miss: Miss,
  why: Why,
  ch4: () => <ChapterCard no="4" title="結果の読み方・直し方" />,
  read: Read,
  fix: Fix,
  retest: Retest,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab37_source_code_scan" at={useAt()} />,
};
