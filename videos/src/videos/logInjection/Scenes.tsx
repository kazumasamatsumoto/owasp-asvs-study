import { useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab41.json';

type Run = { typed: string; results: boolean[]; lines: string[]; events: string[][]; logins: string[] };
const EX = REC.exercise as { lf: Run; cr: Run };
const SO = REC.solution as { lf: Run; cr: Run };

/** 入力の中の改行などを、目に見える記号にして見せる */
const show = (s: string) => s.replace(/\n/g, '⏎').replace(/\r/g, '↤');

/** ログのファイル（黒い窓）。bad の行は赤く、good の行は緑に塗る */
const LogBox: React.FC<{ lines: string[]; title: string; size?: number; width?: number; bad?: number[]; d?: (i: number) => number; color?: string; num?: boolean }> = ({
  lines,
  title,
  size = 34,
  width = 1760,
  bad = [],
  d,
  color = C.line,
  num = true,
}) => (
  <div style={{ width, borderRadius: 18, overflow: 'hidden', border: `3px solid ${color}`, boxShadow: '0 24px 60px #0008', background: '#0d0d14' }}>
    <div style={{ background: '#22222e', padding: '10px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ display: 'flex', gap: 8 }}>{['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}</div>
      <Mono size={26} color={C.dim}>{title}</Mono>
    </div>
    <div style={{ padding: '18px 26px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      {lines.map((l, i) => (
        <Pop key={i} d={d ? d(i) : 0}>
          <div style={{ display: 'flex', gap: 22, alignItems: 'baseline', background: bad.includes(i) ? '#7f1d1d' : 'transparent', borderRadius: 8, padding: '2px 10px' }}>
            {num && <span style={{ fontFamily: 'monospace', fontSize: size * 0.8, color: C.dim, width: size }}>{i + 1}</span>}
            <span style={{ fontFamily: 'monospace', fontSize: size, color: bad.includes(i) ? '#fecaca' : C.text, whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{l}</span>
          </div>
        </Pop>
      ))}
    </div>
  </div>
);

/** 監査の結果：ログインできた人 */
const Logins: React.FC<{ run: Run; d: number; size?: number }> = ({ run, d, size = 44 }) => (
  <Pop d={d}>
    <Card color={run.logins.some((x) => x.endsWith('admin')) ? C.red : GREEN} style={{ padding: '16px 40px', minWidth: 1100 }}>
      <Label>🔎 監査のまね（audit.py）：ログインできた人</Label>
      <div style={{ display: 'flex', gap: 40, justifyContent: 'center', marginTop: 8 }}>
        {run.logins.map((x) => (
          <Mono key={x} size={size} color={x.endsWith('admin') ? C.red : GREEN}>{x.split(' ').slice(1).join(' ')}</Mono>
        ))}
      </div>
    </Card>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={34}>
      <Pop><Label>名前の欄に入れた文字（⏎ は改行）</Label></Pop>
      <Pop d={at(0.05)}><Card color={C.gold} style={{ padding: '12px 30px' }}><Mono size={36} color={C.gold}>{show(EX.lf.typed)}</Mono></Card></Pop>
      <Arrow down d={at(0.15)} />
      <div style={{ transform: `translateX(${shake(f, at(0.4), 14, 14)}px)` }}>
        <Pop d={at(0.2)}><LogBox lines={EX.lf.lines} title="app.log（直す前・記録）" bad={[2]} size={40} width={1300} /></Pop>
      </div>
      <Logins run={EX.lf} d={at(0.5)} />
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={120}>ログインジェクション</Title>
      <Pop d={at(0.15)}><Title size={52} color={C.dim}>入力の改行で ログに偽の行を作られる</Title></Pop>
      <Pop d={at(0.5)}><Sticker>CWE-117</Sticker></Pop>
    </Center>
  );
};

/** 入館の記録帳 */
const Book: React.FC<{ rows: [string, string, string, ('bad' | 'ok' | 'quote')?][]; d?: (i: number) => number; title?: string }> = ({ rows, d, title = '📖 入館の記録帳' }) => (
  <div style={{ width: 1000, background: '#fff7e0', borderRadius: 20, padding: '30px 44px', boxShadow: '0 24px 60px #0008' }}>
    <div style={{ fontFamily: 'sans-serif', fontWeight: 900, fontSize: 50, color: '#78350f', textAlign: 'center', marginBottom: 12 }}>{title}</div>
    <div style={{ display: 'flex', fontFamily: 'sans-serif', fontSize: 30, color: '#a16207', fontWeight: 700, padding: '0 4px 6px', borderBottom: '4px solid #d6b98a' }}>
      <span style={{ width: 200 }}>時刻</span>
      <span style={{ flex: 1 }}>名前（本人が書く）</span>
      <span style={{ width: 160, textAlign: 'right' }}>結果</span>
    </div>
    {rows.map(([t, n, r, k], i) => (
      <Pop key={i} d={d ? d(i) : 0}>
        <div style={{ display: 'flex', borderBottom: '3px dashed #d6b98a', padding: '12px 4px', fontFamily: 'sans-serif', fontSize: 38, fontWeight: 700, background: k === 'bad' ? '#fecaca' : 'transparent', color: '#1f2937' }}>
          <span style={{ width: 200, color: k === 'bad' ? '#dc2626' : '#78350f' }}>{t}</span>
          <span style={{ flex: 1, color: k === 'bad' ? '#dc2626' : k === 'quote' ? '#15803d' : '#1f2937' }}>{n}</span>
          <span style={{ width: 160, textAlign: 'right', color: k === 'bad' ? '#dc2626' : '#15803d' }}>{r}</span>
        </div>
      </Pop>
    ))}
  </div>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop><Book rows={[['10:01', '佐藤', '入館'], ['10:02', '鈴木', '×']]} d={(i) => at(0.1 + i * 0.15)} /></Pop>
      <Pop d={at(0.5)}><Card color={C.gold} style={{ width: 520, textAlign: 'center' }}><div style={{ fontSize: 90 }}>📏</div><Title size={42}>1 行に 1 人</Title><Title size={38} color={C.gold}>時刻・名前・結果</Title></Card></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop>
        <Book rows={[['10:01', '佐藤', '入館'], ['10:02', '鈴木', '×'], ['10:02', '社長', '入館', 'bad']]} d={(i) => (i < 2 ? 0 : at(0.35))} />
      </Pop>
      <Pop d={at(0.55)}><Card color={C.red} style={{ width: 540, textAlign: 'center' }}><div style={{ fontSize: 90 }}>✍️</div><Title size={40}>名前のあと</Title><Title size={40} color={C.red}>次の行に続けて書いた</Title></Card></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Book rows={[['10:01', '佐藤', '入館'], ['10:02', '鈴木', '×'], ['10:02', '社長', '入館']]} title="📖 あとで読むと…" /></Pop>
      <Pop d={at(0.45)}><Card color={C.red} style={{ padding: '14px 40px' }}><Title size={50} color={C.red}>本物と見分けがつかない（社長は来ていない）</Title></Card></Pop>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['📖 記録帳', 'ログ', 'app.log'],
    ['↩️ 次の行へ', '改行の文字', '\\n ・ \\r'],
    ['🎭 偽の行', '読む人と 読む仕組みをだます', 'login ok user=admin'],
  ];
  return (
    <Center gap={24}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at(0.05 + i * 0.22)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 480, padding: '12px 28px' }}><Title size={40}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '8px 28px' }}>
              <Title size={42}>{b}</Title>
              <div style={{ textAlign: 'center' }}><Mono size={32} color={C.gold}>{c}</Mono></div>
            </Card>
          </div>
        </Pop>
      ))}
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🔍', '不正を調べる 証拠', C.gold],
    ['👉', '罪を なすりつける', C.red],
    ['🫥', '自分の跡を 隠す', C.red],
  ];
  return (
    <Center row gap={40}>
      {rows.map(([i, t, c], k) => (
        <Pop key={t} d={at(0.05 + k * 0.25)}><Card color={c} style={{ width: 500, textAlign: 'center' }}><div style={{ fontSize: 100 }}>{i}</div><Title size={42} color={c}>{t}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [14, 16], at: at(0.1) }, { lines: [17, 18], at: at(0.4) }]} fontSize={34} width={1800} />
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  const [name, fake] = EX.lf.typed.split('\n');
  return (
    <Center gap={30}>
      <Pop><Label>🦹 攻撃する人がログインの画面に入れたもの（記録）</Label></Pop>
      <Pop d={at(0.05)}>
        <Card color={C.gold} style={{ width: 1500, padding: '18px 36px' }}>
          <Label>名前の欄</Label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', marginTop: 8 }}>
            <Mono size={46} color={C.text}>{name}</Mono>
            <Pop d={at(0.2)}><span style={{ background: C.red, color: '#111', fontFamily: 'monospace', fontWeight: 900, fontSize: 40, borderRadius: 8, padding: '0 12px' }}>改行 \n</span></Pop>
            <Pop d={at(0.35)}><Mono size={40} color={C.red}>{fake}</Mono></Pop>
          </div>
        </Card>
      </Pop>
      <Pop d={at(0.5)}><Card style={{ width: 1500, padding: '14px 36px' }}><Label>パスワードの欄</Label><Mono size={44}>x（違う）</Mono></Card></Pop>
      <Pop d={at(0.7)}><Title size={50} color={C.dim}>{`ログインの結果 → ${EX.lf.results[1] ? '成功' : '失敗'}`}</Title></Pop>
    </Center>
  );
};

const Log = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Label>そのときのログ（直す前・記録）</Label></Pop>
      <LogBox lines={EX.lf.lines} title="app.log" bad={[2]} size={42} width={1400} d={(i) => at(0.05 + i * 0.15)} color={C.red} />
      <div style={{ display: 'flex', gap: 30 }}>
        <Pop d={at(0.5)}><Card style={{ padding: '12px 30px' }}><Title size={42}>ログイン 2 回</Title></Card></Pop>
        <Pop d={at(0.55)}><Card color={C.red} style={{ padding: '12px 30px' }}><Title size={42} color={C.red}>{`行は ${EX.lf.lines.length} 行`}</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Audit = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><LogBox lines={EX.lf.lines} title="app.log（直す前・記録）" bad={[2]} size={34} width={1200} /></Pop>
      <Arrow down d={at(0.1)} />
      <Logins run={EX.lf} d={at(0.15)} size={52} />
      <Pop d={at(0.55)}><Title size={46} color={C.red}>admin は 一度もログインしていない</Title></Pop>
    </Center>
  );
};

const Impact = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><Card color={C.red} style={{ width: 560, textAlign: 'center' }}><div style={{ fontSize: 100 }}>👉</div><Title size={42}>調べる人は</Title><Title size={42} color={C.red}>admin を疑う</Title></Card></Pop>
      <Pop d={at(0.3)}><Card color={C.red} style={{ width: 560, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🫥</div><Title size={42}>攻撃した人は</Title><Title size={42} color={C.red}>偽の行に紛れる</Title></Card></Pop>
      <Pop d={at(0.6)}><Card color={C.red} style={{ width: 560, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🗑️</div><Title size={42}>ログが</Title><Title size={42} color={C.red}>証拠にならない</Title></Card></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2025-48432</Mono></Pop>
      <Pop d={at(0.12)}><Title size={120}>Django</Title></Pop>
      <Pop d={at(0.3)}><Title size={44} color={C.dim}>Python の Web フレームワーク ・ 2025 年</Title></Pop>
      <Pop d={at(0.55)}><Card color={C.red} style={{ padding: '14px 36px' }}><Title size={42}>返事のログに リクエストのパスを そのまま</Title></Card></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center row gap={24}>
      <Pop><Card color={C.red} style={{ width: 460, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🔗</div><Title size={38}>細工した URL</Title><Mono size={28} color={C.dim}>パスに改行や制御文字</Mono></Card></Pop>
      <Arrow d={at(0.15)} />
      <Pop d={at(0.2)}><Card color={C.red} style={{ width: 460, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🎭</div><Title size={38}>偽のログの行</Title><Title size={38}>ターミナルの表示</Title></Card></Pop>
      <Arrow d={at(0.5)} />
      <Pop d={at(0.55)}><Card color={GREEN} style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🩹</div><Title size={38}>5.2.3 ・ 5.1.11</Title><Title size={38}>4.2.23 で直る</Title></Card></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="5.3" sev="Medium" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログインもいらない'], ['I:L', '変えられるのはログの中身']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop>
        <Book rows={[['10:01', '「佐藤」', '入館', 'quote'], ['10:02', '「鈴木 ↩ 10:02 社長 入館」', '×', 'quote']]} d={(i) => at(0.1 + i * 0.2)} />
      </Pop>
      <Pop d={at(0.5)}>
        <Card color={GREEN} style={{ width: 520, textAlign: 'center' }}>
          <div style={{ fontSize: 90 }}>「 」</div>
          <Title size={40}>はみ出した字も</Title>
          <Title size={40} color={GREEN}>かっこの中</Title>
        </Card>
      </Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={20}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [17, 18], at: at(0.1) }]} fontSize={34} width={1800} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Label>直した後・同じ攻撃のログ（記録）</Label></Pop>
      <LogBox lines={SO.lf.lines} title="app.log" size={29} width={1840} d={(i) => at(0.05 + i * 0.12)} color={GREEN} />
      <Pop d={at(0.35)}><Title size={44} color={C.dim}>{`ログイン 2 回 → 行も ${SO.lf.lines.length} 行`}</Title></Pop>
      <Logins run={SO.lf} d={at(0.55)} />
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows = ['構造化ログ（JSON など）で 区切りはライブラリに任せる', 'ログを見る画面でも 制御文字を解釈させない'];
  return (
    <Center gap={30}>
      <Pop><Label>あわせて</Label></Pop>
      {rows.map((t, i) => (
        <Pop key={t} d={at(0.1 + i * 0.3)}>
          <Card color={C.gold} style={{ width: 1600, textAlign: 'center', padding: '18px 30px' }}><Title size={44}>{t}</Title></Card>
        </Pop>
      ))}
      <Pop d={at(0.75)}><Mono size={36} color={C.gold}>{'{"event": "login", "result": "failed", "user": "mallory\\n…"}'}</Mono></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={56} color={C.red}>入力をそのままログに → 改行で偽の行</Title></Pop>
      <Pop d={at(0.45)}><Title size={60} color={GREEN}>改行は 見える形（\n）にしてから書く</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-117', 'ログへの出力を 無害化していない'],
        ['OWASP', 'Logging Cheat Sheet'],
        ['ASVS V16.4.1', 'ログに書くデータを エンコードする'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={22}>
      <Sticker>QUIZ</Sticker>
      <Pop><Title size={50}>直した後 改行のかわりに \r（行の頭に戻る文字）を入れた</Title></Pop>
      <Pop d={at(0.12)}><Card color={C.gold} style={{ padding: '14px 36px' }}><Mono size={34} color={C.gold}>{`名前：${show(SO.cr.typed)}（↤ は \\r）`}</Mono></Card></Pop>
      <Pop d={at(0.3)}><Title size={54}>偽の行はできる？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.45)}><Card style={{ width: 560, textAlign: 'center', padding: '10px 20px' }}><Label>A</Label><Title size={48}>できる</Title></Card></Pop>
        <Pop d={at(0.5)}><Card style={{ width: 560, textAlign: 'center', padding: '10px 20px' }}><Label>B</Label><Title size={48}>できない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  const forged = SO.cr.lines.length > 2;
  return (
    <Center gap={26}>
      <Title size={90} color={GREEN}>{forged ? 'A' : 'B'}</Title>
      <Pop d={at(0.1)}><Label>直した後のログ（記録）</Label></Pop>
      <Pop d={at(0.15)}><LogBox lines={SO.cr.lines} title="app.log" size={30} width={1820} color={GREEN} /></Pop>
      <Pop d={at(0.4)}><Label>直す前のログ（記録）</Label></Pop>
      <Pop d={at(0.45)}><LogBox lines={EX.cr.lines} title="app.log" size={30} width={1200} bad={[2]} color={C.red} /></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="入館の記録帳で考える" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: Map,
  why: Why,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab41_log_injection" />,
  code: Code,
  attack: Attack,
  log: Log,
  audit: Audit,
  impact: Impact,
  ch3: () => <ChapterCard no="3" title="実際の脆弱性" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab41_log_injection" at={useAt()} />,
};
