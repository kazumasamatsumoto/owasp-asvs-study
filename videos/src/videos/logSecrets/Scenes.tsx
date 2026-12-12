import { useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab38.json';

type Found = { password?: string; token?: string; card_number?: string };
type Side = {
  token: string;
  steps: { what: string; status: number }[];
  log: string[];
  attack: { found: Found; useToken?: { status: number; user?: string } };
  typoLog: string;
};
const EX = REC.exercise as Side;
const SO = REC.solution as Side;
const SECRETS = [REC.password, EX.token, REC.card];

/** ログの 1 行。秘密の文字を赤く塗る */
const LogLine: React.FC<{ line: string; size: number; mark: boolean }> = ({ line, size, mark }) => {
  const parts: { t: string; s: boolean }[] = [];
  let rest = line;
  while (rest.length) {
    let best = -1;
    let hit = '';
    for (const s of SECRETS) {
      const i = rest.indexOf(s);
      if (i >= 0 && (best < 0 || i < best)) {
        best = i;
        hit = s;
      }
    }
    if (best < 0 || !mark) {
      parts.push({ t: rest, s: false });
      break;
    }
    if (best > 0) parts.push({ t: rest.slice(0, best), s: false });
    parts.push({ t: hit, s: true });
    rest = rest.slice(best + hit.length);
  }
  return (
    <div style={{ fontFamily: 'monospace', fontSize: size, color: C.text, whiteSpace: 'pre-wrap', lineHeight: 1.35 }}>
      {parts.map((p, i) => (
        <span key={i} style={p.s ? { background: C.red, color: '#111', fontWeight: 900, borderRadius: 6, padding: '0 4px', whiteSpace: 'nowrap' } : undefined}>{p.t}</span>
      ))}
    </div>
  );
};

/** ログのファイル（黒い窓） */
const LogBox: React.FC<{ lines: string[]; title: string; size?: number; width?: number; mark?: number; d?: (i: number) => number; color?: string }> = ({ lines, title, size = 30, width = 1760, mark = 1, d, color = C.line }) => (
  <div style={{ width, borderRadius: 18, overflow: 'hidden', border: `3px solid ${color}`, boxShadow: '0 24px 60px #0008', background: '#0d0d14' }}>
    <div style={{ background: '#22222e', padding: '10px 22px', display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ display: 'flex', gap: 8 }}>{['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}</div>
      <Mono size={26} color={C.dim}>{title}</Mono>
    </div>
    <div style={{ padding: '18px 26px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {lines.map((l, i) => (
        <Pop key={i} d={d ? d(i) : 0}><LogLine line={l} size={size} mark={mark > 0} /></Pop>
      ))}
    </div>
  </div>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const found = EX.attack.found;
  return (
    <Center gap={34}>
      <Pop><LogBox lines={EX.log} title="app.log（直す前・記録）" size={25} width={1860} /></Pop>
      <div style={{ display: 'flex', gap: 30, transform: `translateX(${shake(f, at(0.5), 14, 14)}px)` }}>
        {[
          ['🔑 パスワード', found.password],
          ['🎫 トークン', found.token],
          ['💳 カード番号', found.card_number],
        ].map(([k, v], i) => (
          <Pop key={k} d={at(0.15 + i * 0.1)}>
            <Card color={C.red} style={{ width: 520, textAlign: 'center', padding: '14px 20px' }}>
              <Label>{`ログから拾えた ${k}`}</Label>
              <Mono size={34} color={C.red}>{v ?? '—'}</Mono>
            </Card>
          </Pop>
        ))}
      </div>
      <Pop d={at(0.45)}>
        <Card color={C.red} style={{ padding: '12px 40px' }}>
          <Title size={44} color={C.red}>{`拾ったトークンで「自分は誰？」→ ${EX.attack.useToken?.user ?? '—'}`}</Title>
        </Card>
      </Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={110}>ログへの機密情報の書き込み</Title>
      <Pop d={at(0.15)}><Title size={52} color={C.dim}>まるごと書いたログが 秘密の置き場所になる</Title></Pop>
      <Pop d={at(0.5)}><Sticker>CWE-532</Sticker></Pop>
    </Center>
  );
};

/** 来客ノート */
const Note: React.FC<{ rows: [string, string, boolean?][]; d?: (i: number) => number; ok?: boolean }> = ({ rows, d, ok }) => (
  <div style={{ width: 860, background: '#fff7e0', borderRadius: 20, padding: '30px 44px', boxShadow: '0 24px 60px #0008' }}>
    <div style={{ fontFamily: 'sans-serif', fontWeight: 900, fontSize: 52, color: '#78350f', textAlign: 'center', marginBottom: 16 }}>📒 来客ノート</div>
    {rows.map(([k, v, bad], i) => (
      <Pop key={k} d={d ? d(i) : 0}>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '3px dashed #d6b98a', padding: '12px 4px', fontFamily: 'sans-serif', fontSize: 38, fontWeight: 700 }}>
          <span style={{ color: '#78350f' }}>{k}</span>
          <span style={{ color: bad ? '#dc2626' : ok ? '#15803d' : '#1f2937', fontWeight: 900 }}>{v}</span>
        </div>
      </Pop>
    ))}
  </div>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop><Note rows={[['名前', '佐藤さま'], ['時刻', '10:05'], ['用件', '打ち合わせ']]} d={(i) => at(0.1 + i * 0.12)} /></Pop>
      <Pop d={at(0.5)}><Card color={C.gold} style={{ width: 560, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🔎</div><Title size={42}>あとで調べるため</Title><Title size={42} color={C.gold}>誰が いつ来たか</Title></Card></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop>
        <Note rows={[['名前', '佐藤さま'], ['時刻', '10:05'], ['用件', '打ち合わせ'], ['金庫の番号', '4-7-1-9', true], ['合い鍵', '304号室', true]]} d={(i) => (i < 3 ? 0 : at(0.2 + (i - 3) * 0.2))} />
      </Pop>
      <Pop d={at(0.6)}><Card color={C.red} style={{ width: 560, textAlign: 'center' }}><div style={{ fontSize: 90 }}>✍️</div><Title size={42}>聞いたことを</Title><Title size={42} color={C.red}>全部書いた</Title></Card></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  const who: [string, string][] = [['👮', '警備'], ['🧹', '清掃の委託先'], ['🌙', '夜の当番']];
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', gap: 40 }}>
        {who.map(([i, t], k) => (
          <Pop key={t} d={at(0.05 + k * 0.12)}><Card style={{ width: 440, textAlign: 'center' }}><div style={{ fontSize: 100 }}>{i}</div><Title size={42}>{t}</Title><Mono size={28} color={C.dim}>ノートを読める</Mono></Card></Pop>
        ))}
      </div>
      <Arrow down d={at(0.45)} />
      <Pop d={at(0.55)}><Card color={C.red} style={{ padding: '14px 40px' }}><Title size={52} color={C.red}>🔓 読んだ人は 誰でも金庫を開けられる</Title></Card></Pop>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['📒 来客ノート', 'ログ', 'app.log'],
    ['🔢 金庫の番号', 'パスワード', `'password': '${REC.password}'`],
    ['🗝️ 合い鍵', 'ログイン中のトークン', 'Authorization: Bearer …'],
  ];
  return (
    <Center gap={24}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at(0.05 + i * 0.22)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 520, padding: '12px 28px' }}><Title size={40}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '8px 28px' }}>
              <Title size={42}>{b}</Title>
              <div style={{ textAlign: 'center' }}><Mono size={30} color={C.gold}>{c}</Mono></div>
            </Card>
          </div>
        </Pop>
      ))}
      <Pop d={at(0.75)}><Title size={44} color={C.dim}>ノートを読める人 ＞ 利用者</Title></Pop>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  const where: [string, string][] = [['🖥️', 'サーバー'], ['🧑‍💻', '運用の担当'], ['☁️', '集めるサービス'], ['💾', 'バックアップ']];
  return (
    <Center gap={50}>
      <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
        {where.map(([i, t], k) => (
          <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            {k > 0 && <Arrow d={at(0.05 + k * 0.15)} />}
            <Pop d={at(0.05 + k * 0.15)}><Card color={C.fire} style={{ width: 340, textAlign: 'center' }}><div style={{ fontSize: 90 }}>{i}</div><Title size={36}>{t}</Title></Card></Pop>
          </div>
        ))}
      </div>
      <Pop d={at(0.7)}><Title size={60} color={C.fire}>⏳ そして 何年も残る</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [11, 13], at: at(0.1) }, { lines: [14, 15], at: at(0.4) }]} fontSize={30} width={1860} />
    </Center>
  );
};

const Use = () => {
  const at = useAt();
  const icons = ['🔐', '👤', '💳'];
  return (
    <Center gap={30}>
      <Pop><Label>👩 alice の普通の使い方（直す前・記録）</Label></Pop>
      <div style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
        {EX.steps.map((s, i) => (
          <div key={s.what} style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
            {i > 0 && <Arrow d={at(0.1 + i * 0.2)} />}
            <Pop d={at(0.1 + i * 0.2)}>
              <Card color={GREEN} style={{ width: 420, textAlign: 'center' }}>
                <div style={{ fontSize: 90 }}>{icons[i]}</div>
                <Title size={40}>{s.what}</Title>
                <Mono size={40} color={GREEN}>{`→ ${s.status}`}</Mono>
              </Card>
            </Pop>
          </div>
        ))}
      </div>
    </Center>
  );
};

const Log = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Label>そのときのログ（直す前・記録）</Label></Pop>
      <LogBox lines={EX.log} title="app.log" size={25} width={1860} d={(i) => at(0.05 + i * 0.15)} color={C.red} />
      <Pop d={at(0.6)}><Title size={44} color={C.red}>パスワード ・ トークン ・ カード番号が そのまま</Title></Pop>
    </Center>
  );
};

/** 記録の 1 行 */
const Row: React.FC<{ k: string; v: string; bad?: boolean; good?: boolean; d: number }> = ({ k, v, bad, good, d }) => (
  <Pop d={d}>
    <Card color={bad ? C.red : good ? GREEN : C.line} style={{ width: 1500, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 36px' }}>
      <Title size={40}>{k}</Title>
      <Mono size={42} color={bad ? C.red : good ? GREEN : C.gold}>{v}</Mono>
    </Card>
  </Pop>
);

const Steal = () => {
  const at = useAt();
  const f = EX.attack.found;
  const u = EX.attack.useToken;
  return (
    <Center gap={22}>
      <Pop><Label>🕵️ ログを読める人のまね（reader.py）・記録</Label></Pop>
      <Row k="🔑 拾ったパスワード" v={f.password ?? 'なし'} bad={!!f.password} d={at(0.05)} />
      <Row k="🎫 拾ったトークン" v={f.token ?? 'なし'} bad={!!f.token} d={at(0.15)} />
      <Row k="💳 拾ったカード番号" v={f.card_number ?? 'なし'} bad={!!f.card_number} d={at(0.25)} />
      <Row k="❓ 拾ったトークンで「自分は誰？」" v={u ? `${u.status} ・ ${u.user}` : '使えない'} bad={!!u?.user} d={at(0.45)} />
    </Center>
  );
};

const Impact = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🎭</div><Title size={42}>パスワードを知らなくても</Title><Title size={42} color={C.red}>トークンで本人になれる</Title></Card></Pop>
      <Pop d={at(0.45)}><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><div style={{ fontSize: 100 }}>💳</div><Title size={42}>カード番号は</Title><Title size={42} color={C.red}>それだけで被害</Title></Card></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2019-11250</Mono></Pop>
      <Pop d={at(0.12)}><Title size={120}>Kubernetes</Title></Pop>
      <Pop d={at(0.3)}><Title size={44} color={C.dim}>コンテナを動かす仕組み ・ 2019 年</Title></Pop>
      <Pop d={at(0.55)}><Card color={C.red} style={{ padding: '14px 36px' }}><Title size={40}>ログを詳しくすると リクエストのヘッダごとログに</Title></Card></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center row gap={36}>
      <Pop><Card color={C.red} style={{ width: 500, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🎫</div><Title size={38}>ヘッダには</Title><Title size={38}>認証のトークン</Title></Card></Pop>
      <Arrow d={at(0.15)} />
      <Pop d={at(0.2)}><Card color={GREEN} style={{ width: 500, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🩹</div><Title size={38}>1.16.0 で直る</Title><Mono size={26} color={C.dim}>CVE-2019-11250</Mono></Card></Pop>
      <Arrow d={at(0.45)} />
      <Pop d={at(0.5)}><Card color={C.fire} style={{ width: 560, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🔁</div><Title size={36}>翌年 もっと詳しいログで</Title><Title size={36}>まだ書かれていた</Title><Mono size={26} color={C.dim}>CVE-2020-8565</Mono></Card></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="6.5" sev="Medium" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:L', 'ログを読める権限は要る'], ['C:H', '守るべき情報がまるごと']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop><Note ok rows={[['名前', '佐藤さま'], ['時刻', '10:05'], ['用件', '打ち合わせ']]} /></Pop>
      <Pop d={at(0.4)}>
        <Card color={GREEN} style={{ width: 600, textAlign: 'center' }}>
          <div style={{ fontSize: 90 }}>🙅</div>
          <Title size={42}>欄に無いことは</Title>
          <Title size={42} color={GREEN}>聞いても書かない</Title>
        </Card>
      </Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={20}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [14, 15], at: at(0.1) }]} fontSize={30} width={1860} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const n = Object.keys(SO.attack.found).length;
  return (
    <Center gap={30}>
      <Pop><Label>直した後・同じ使い方のログ（記録）</Label></Pop>
      <LogBox lines={SO.log} title="app.log" size={40} width={1300} d={(i) => at(0.05 + i * 0.12)} color={GREEN} />
      <Pop d={at(0.5)}>
        <Card color={n ? C.red : GREEN} style={{ padding: '14px 40px' }}>
          <Title size={48} color={n ? C.red : GREEN}>{`🕵️ ログから拾えた秘密：${n} 個`}</Title>
        </Card>
      </Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows = ['ログを読める人を絞る', 'ログを残す期間を決める', '漏れたパスワード・トークンは 変えて無効にする'];
  return (
    <Center gap={26}>
      <Pop><Label>あわせて</Label></Pop>
      {rows.map((t, i) => (
        <Pop key={t} d={at(0.1 + i * 0.2)}>
          <Card color={C.gold} style={{ width: 1500, textAlign: 'center', padding: '18px 30px' }}><Title size={44}>{t}</Title></Card>
        </Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={52} color={C.red}>まるごとログに書く → 読める人みんなに秘密を配る</Title></Pop>
      <Pop d={at(0.45)}><Title size={60} color={GREEN}>ログに書く項目を 先に決めておく</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-532', 'ログファイルに 機密の情報を書き込む'],
        ['OWASP', 'Logging Cheat Sheet'],
        ['ASVS V16.2.5', '認証情報や支払いの情報は ログに書かない'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Sticker>QUIZ</Sticker>
      <Pop><Title size={46}>直した後 alice が名前の欄にパスワードを打って ログインに失敗</Title></Pop>
      <Pop d={at(0.12)}><Card color={C.gold} style={{ padding: '14px 36px' }}><Mono size={44} color={C.gold}>{`名前：${REC.password} ／ パスワード：（空）`}</Mono></Card></Pop>
      <Pop d={at(0.3)}><Title size={60}>ログにパスワードは出る？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.45)}><Card style={{ width: 600, textAlign: 'center' }}><Label>A</Label><Title size={48}>出る</Title></Card></Pop>
        <Pop d={at(0.5)}><Card style={{ width: 600, textAlign: 'center' }}><Label>B</Label><Title size={48}>出ない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  const leaked = SO.typoLog.includes(REC.password);
  return (
    <Center gap={30}>
      <Title size={90} color={GREEN}>{leaked ? 'A' : 'B'}</Title>
      <Pop d={at(0.1)}><Label>直した後のログ（記録）</Label></Pop>
      <Pop d={at(0.15)}><LogBox lines={[SO.typoLog]} title="app.log" size={44} width={900} color={GREEN} /></Pop>
      <Pop d={at(0.35)}><Mono size={36} color={C.dim}>{`直す前：${EX.typoLog}`}</Mono></Pop>
      <Pop d={at(0.55)}><Title size={44} color={C.dim}>書くのは ログインできた利用者だけ（失敗の名前の欄は書かない）</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="受付の来客ノートで考える" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: Map,
  why: Why,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab38_log_secrets" />,
  code: Code,
  use: Use,
  log: Log,
  steal: Steal,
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
  outro: () => <OutroCard lab="lab38_log_secrets" at={useAt()} />,
};
