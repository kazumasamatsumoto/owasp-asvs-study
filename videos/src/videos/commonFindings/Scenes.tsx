import { useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab43.json';

type Kind = [string, string, string, string[]];
type Scan = { pages: number; hits: number; kinds: Kind[] };
type Resp = { status: number; headers: Record<string, string>; body: string };
const EX = REC.exercise.scan as unknown as Scan;
const SO = REC.solution.scan as unknown as Scan;
const QZ = REC.quiz.scan as unknown as Scan;
const EXR = REC.exercise.responses as unknown as Record<string, Resp>;
const SOR = REC.solution.responses as unknown as Record<string, Resp>;
const QR = REC.quiz.response as unknown as Resp;
const PAGES = REC.pages as string[];
const sevColor = (s: string) => (s === '中' ? C.fire : s === '低' ? C.gold : C.fn);
const count = (s: string) => EX.kinds.filter((k) => k[0] === s).length;

/** 応答 1 つ（記録）。bad の行に赤い印、good の行に緑の印 */
const Response: React.FC<{ url: string; r: Resp; bad?: (k: string) => boolean; good?: (k: string) => boolean; badBody?: boolean; goodBody?: boolean; d?: number; size?: number; width?: number; color?: string }> = ({ url, r, bad, good, badBody, goodBody, d = 0, size = 28, width = 1800, color }) => {
  const f = useCurrentFrame();
  const on = f >= d;
  const row = (text: string, hot?: boolean, ok?: boolean, key?: string) => (
    <div key={key} style={{ padding: '3px 12px', borderRadius: 8, background: on && hot ? '#ff4d4d22' : on && ok ? '#4ade8022' : 'transparent', outline: on && hot ? `2px solid ${C.red}` : on && ok ? `2px solid ${GREEN}` : 'none', margin: '3px 0', whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
      <Mono size={size} color={hot ? C.red : ok ? GREEN : C.text}>{text}</Mono>
    </div>
  );
  return (
    <Card color={color} style={{ width, padding: '16px 28px' }}>
      <Label>{`GET ${url} の応答（記録）`}</Label>
      {row(`HTTP/1.1 ${r.status}`, r.status >= 500 && badBody, false, 'st')}
      {Object.entries(r.headers).map(([k, v]) => row(`${k}: ${v}`, bad?.(k), good?.(k), k))}
      <div style={{ height: 10 }} />
      {row(r.body, badBody, goodBody, 'body')}
    </Card>
  );
};

const Kinds: React.FC<{ run: Scan; title: string; d?: number; step?: number; size?: number; showPages?: boolean; markAt?: number }> = ({ run, title, d = 0, step = 0.07, size = 32, showPages, markAt = 1e9 }) => {
  const f = useCurrentFrame();
  return (
    <Card style={{ width: 1840, padding: '16px 30px' }}>
      <Label>{title}</Label>
      {run.kinds.length === 0 && <Title size={56} color={GREEN}>指摘 0 件</Title>}
      {run.kinds.map(([sev, cwe, what, urls], i) => {
        const all = urls.length === run.pages;
        const hot = all && f >= markAt;
        return (
          <Pop key={`${cwe}-${what}`} d={d + i * step}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, margin: '5px 0', padding: '2px 10px', borderRadius: 10, outline: hot ? `3px solid ${C.fire}` : 'none', background: hot ? '#ffffff10' : 'transparent' }}>
              <div style={{ width: 100, textAlign: 'center', background: sevColor(sev), borderRadius: 10 }}><Title size={size} color="#111">{sev}</Title></div>
              <div style={{ width: 200 }}><Mono size={size * 0.8} color={C.gold}>{cwe}</Mono></div>
              <div style={{ width: 760, fontFamily: sans, fontWeight: 900, fontSize: size * 0.9, color: C.text }}>{what}</div>
              {showPages ? (
                <div style={{ display: 'flex', gap: 6 }}>
                  {PAGES.map((p) => (
                    <div key={p} style={{ width: 120, height: size * 1.1, borderRadius: 6, background: urls.includes(p) ? (hot ? C.fire : C.red) : C.line + '55' }} />
                  ))}
                </div>
              ) : (
                <Title size={size * 0.85} color={C.dim}>{`${urls.length} ページ`}</Title>
              )}
            </div>
          </Pop>
        );
      })}
    </Card>
  );
};

const Big: React.FC<{ n: string; unit: string; label: string; color: string }> = ({ n, unit, label, color }) => (
  <Card color={color} style={{ width: 520, textAlign: 'center', padding: '24px 10px' }}>
    <Title size={40} color={C.dim}>{label}</Title>
    <div><span style={{ fontFamily: sans, fontWeight: 900, fontSize: 150, color }}>{n}</span><span style={{ fontFamily: sans, fontWeight: 900, fontSize: 56, color }}>{unit}</span></div>
  </Card>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={36}>
      <Pop><Title size={50} color={C.gold}>小さな会員サイトを 受け身の検査で診た（記録）</Title></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
        <div style={{ transform: `translateX(${shake(f, at(0.05), 10, 10)}px)` }}><Pop d={at(0.03)}><Big n={String(EX.hits)} unit=" か所" label={`${EX.pages} ページの指摘`} color={C.red} /></Pop></div>
        <Arrow d={at(0.3)} />
        <Pop d={at(0.32)}><Big n={String(EX.kinds.length)} unit=" 種類" label="まとめると" color={C.gold} /></Pop>
        <Arrow d={at(0.6)} />
        <Pop d={at(0.62)}><Big n="1" unit=" か所" label="直した場所" color={GREEN} /></Pop>
      </div>
      <Pop d={at(0.8)}><Title size={46} color={C.dim}>ヘッダ・Cookie・エラー表示</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Sticker>診断編</Sticker></Pop>
      <Pop d={at(0.05)}><Title size={96}>診断でよく指摘されること</Title></Pop>
      <div style={{ display: 'flex', gap: 30 }}>
        {[['📨', 'ヘッダ'], ['🍪', 'Cookie'], ['⚠️', 'エラー表示']].map(([i, t], k) => (
          <Pop key={t} d={at(0.2 + k * 0.08)}><Card color={C.fn} style={{ width: 420, textAlign: 'center' }}><div style={{ fontSize: 80 }}>{i}</div><Title size={50}>{t}</Title></Card></Pop>
        ))}
      </div>
      <Pop d={at(0.6)}><Title size={54} color={C.gold}>何を見て どう直す？</Title></Pop>
    </Center>
  );
};

const HOUSE: [string, string, string][] = [['🪟', '窓に 補助錠がない', 'ヘッダ'], ['🪴🔑', '合鍵を 植木鉢の下に', 'Cookie'], ['📝', '玄関に 旅行の予定', 'エラー表示']];

const House1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Card color={C.gold} style={{ width: 1200, textAlign: 'center' }}><Label>🏠 家の防犯診断</Label><Title size={56}>よく言われることは 決まっている</Title></Card></Pop>
      <div style={{ display: 'flex', gap: 34 }}>
        {HOUSE.map(([icon, t], i) => (
          <Pop key={t} d={at(0.2 + i * 0.22)}><Card color={C.red} style={{ width: 540, textAlign: 'center', padding: '28px 10px' }}><div style={{ fontSize: 110 }}>{icon}</div><Title size={46}>{t}</Title></Card></Pop>
        ))}
      </div>
    </Center>
  );
};

const House2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <div style={{ display: 'flex', gap: 34 }}>
        {HOUSE.map(([icon, t, web], i) => (
          <Card key={t} color={C.line} style={{ width: 540, textAlign: 'center', padding: '18px 10px' }}>
            <div style={{ fontSize: 70 }}>{icon}</div><Title size={38}>{t}</Title>
            <Pop d={at(0.6 + i * 0.08)}><Title size={42} color={C.fn}>{`＝ ${web}`}</Title></Pop>
          </Card>
        ))}
      </div>
      <Pop d={at(0.05)}><Title size={54}>それだけで 入られるわけではない</Title></Pop>
      <Pop d={at(0.3)}><Title size={60} color={C.red}>でも 入ろうとする人を ずっと楽にする</Title></Pop>
    </Center>
  );
};

const Look = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Pop><Card color={C.fn} style={{ width: 420, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🔎</div><Title size={44}>ふつうに開く</Title><Title size={32} color={C.dim}>攻撃の入力は 送らない</Title></Card></Pop>
        <Arrow d={at(0.2)} />
        <Pop d={at(0.22)}><Card style={{ width: 420, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🌐</div><Title size={44}>手元のサイト</Title></Card></Pop>
        <Arrow d={at(0.35)} />
        <Pop d={at(0.38)}><Card color={C.gold} style={{ width: 460, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📨</div><Title size={44}>応答を見るだけ</Title><Title size={32} color={C.dim}>ヘッダ・Cookie・本文</Title></Card></Pop>
      </div>
      <Pop d={at(0.65)}><Card color={C.fn} style={{ padding: '14px 40px' }}><Title size={46} color={C.fn}>OWASP ZAP の「受け身の検査」と同じやり方</Title></Card></Pop>
    </Center>
  );
};

const THREE: [string, string, string, string][] = [
  ['📨', '守りのヘッダ', 'CSP・HSTS・nosniff', 'Server に版を出さない'],
  ['🍪', 'Cookie の 3 つの印', 'Secure・HttpOnly', 'SameSite'],
  ['⚠️', 'エラーの画面', '例外の中身・版が', '出ていないか'],
];

const Three = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={60}>見るのは 3 つ</Title></Pop>
      <div style={{ display: 'flex', gap: 34 }}>
        {THREE.map(([icon, t, a, b], i) => (
          <Pop key={t} d={at(0.1 + i * 0.25)}><Card color={C.fn} style={{ width: 560, textAlign: 'center', padding: '28px 10px' }}><div style={{ fontSize: 100 }}>{icon}</div><Title size={48}>{t}</Title><Title size={34} color={C.dim}>{a}</Title><Title size={34} color={C.dim}>{b}</Title></Card></Pop>
        ))}
      </div>
    </Center>
  );
};

const App = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.APP} steps={[{ lines: [20, 21], at: at(0.1) }, { lines: [22], at: at(0.45) }, { lines: [27, 28], at: at(0.62) }, { lines: [25, 26], at: at(0.8) }]} fontSize={22} width={1860} />
    </Center>
  );
};

const CheckCode = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.CHECK} steps={[{ lines: [15], at: at(0.12) }, { lines: [16, 17], at: at(0.32) }, { lines: [18, 19, 20], at: at(0.5) }, { lines: [21, 22], at: at(0.7) }]} fontSize={21} width={1860} maxLines={17} />
    </Center>
  );
};

const Resp1 = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop><Response url="/login" r={EXR['/login']} bad={(k) => k === 'Set-Cookie' || k === 'Server'} d={at(0.15)} size={30} /></Pop>
      <Pop d={at(0.45)}><Response url="/item?id=abc" r={EXR['/item?id=abc']} bad={(k) => k === 'Server'} badBody d={at(0.6)} size={30} /></Pop>
    </Center>
  );
};

const Found = () => {
  const at = useAt();
  return (
    <Center gap={20}>
      <Kinds run={EX} d={at(0.05)} title={`検査の結果（記録）：${EX.pages} ページで ${EX.hits} か所 → ${EX.kinds.length} 種類`} />
      <div style={{ display: 'flex', gap: 30 }}>
        {(['中', '低', '情報'] as const).map((s, i) => (
          <Pop key={s} d={at(0.6 + i * 0.1)}><div style={{ background: sevColor(s), borderRadius: 12, padding: '4px 30px' }}><Title size={44} color="#111">{`${s} ${count(s)}`}</Title></div></Pop>
        ))}
      </div>
    </Center>
  );
};

const Pages = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <div style={{ display: 'flex', gap: 6, marginLeft: 1150 }}>
        {PAGES.map((p) => (<div key={p} style={{ width: 120, textAlign: 'center' }}><Mono size={17} color={C.dim}>{p}</Mono></div>))}
      </div>
      <Kinds run={EX} size={30} showPages markAt={at(0.15)} title="指摘が出たページ（記録）" />
      <Pop d={at(0.55)}><Card color={C.fire} style={{ padding: '12px 40px' }}><Title size={46} color={C.fire}>全部のページ ＝ 共通の後処理に無い</Title></Card></Pop>
    </Center>
  );
};

const Read = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card color={C.fire} style={{ width: 1600, display: 'flex', alignItems: 'center', gap: 30 }}><div style={{ background: C.fire, borderRadius: 10, padding: '0 20px' }}><Title size={50} color="#111">中</Title></div><Title size={50}>エラー表示から 直す</Title></Card></Pop>
      <Pop d={at(0.25)}><Card color={C.gold} style={{ width: 1600, textAlign: 'center' }}><Title size={46} color={C.gold}>低・情報も ほかの弱点と組み合わさると効く</Title></Card></Pop>
      <Pop d={at(0.55)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <Card color={C.red} style={{ width: 460, textAlign: 'center' }}><Title size={40}>XSS がある</Title></Card>
          <Title size={60} color={C.fire}>＋</Title>
          <Card color={C.gold} style={{ width: 560, textAlign: 'center' }}><Title size={40}>HttpOnly が無い</Title></Card>
          <Arrow d={at(0.7)} />
          <Pop d={at(0.72)}><Card color={C.red} style={{ width: 420, textAlign: 'center' }}><Title size={40} color={C.red}>🍪 盗まれる</Title></Card></Pop>
        </div>
      </Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={10}>
      <div style={{ marginTop: -170, display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
        <CodePanel snippet={K.HDRS} steps={[{ lines: [9, 10, 11], at: at(0.08) }, { lines: [6], at: at(0.75) }]} fontSize={18} width={1860} />
        <CodePanel snippet={K.FIX} steps={[{ lines: [30], at: at(0.1) }, { lines: [36, 37], at: at(0.45) }, { lines: [34, 35], at: at(0.7) }]} fontSize={18} width={1860} />
      </div>
    </Center>
  );
};

const FixResp = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop><Title size={48} color={C.gold}>直した後・同じ入力</Title></Pop>
      <Response url="/item?id=abc" r={SOR['/item?id=abc']} good={(k) => k !== 'Content-Type'} goodBody d={at(0.3)} size={30} color={GREEN} />
      <Pop d={at(0.55)}><Title size={40} color={C.dim}>例外の中身は サーバーのログ（ERROR_LOG）にだけ</Title></Pop>
    </Center>
  );
};

const Retest = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={56}>再検査・直した後（記録）</Title></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop d={at(0.1)}><Big n={String(EX.hits)} unit=" か所" label="直す前" color={C.red} /></Pop>
        <Arrow d={at(0.25)} />
        <Pop d={at(0.28)}><Big n={String(SO.hits)} unit=" か所" label={`直した後（${SO.pages} ページ）`} color={GREEN} /></Pop>
      </div>
      <Pop d={at(0.55)}><Card color={GREEN} style={{ padding: '12px 40px' }}><Title size={48} color={GREEN}>直したのは 共通の後処理 handle の 1 か所</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><Card color={C.fn} style={{ width: 780, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📨🍪⚠️</div><Title size={50}>よく出る指摘は</Title><Title size={44} color={C.fn}>応答を見るだけで 分かる</Title></Card></Pop>
      <Title size={70} color={C.fire}>＋</Title>
      <Pop d={at(0.45)}><Card color={GREEN} style={{ width: 780, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🧰</div><Title size={50}>全部のページに出るなら</Title><Title size={44} color={GREEN}>共通の後処理で まとめて直す</Title></Card></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-693・209・200', 'ヘッダが無い・エラーや版で中が見える'],
        ['CWE-614・1004・1275', 'Cookie の Secure・HttpOnly・SameSite'],
        ['OWASP Top 10:2025', 'A02 Security Misconfiguration'],
        ['ASVS', 'V3.4・V3.3・V16.5.1・V13.4.6'],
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
        <Card style={{ width: 1500, textAlign: 'center' }}>
          <Label>直した後に 新しいページを 1 つ足す（後処理には触らない）</Label>
          <div><Mono size={60} color={C.fn}>{`GET ${REC.quiz.page}`}</Mono></div>
        </Card>
      </Pop>
      <Pop d={at(0.5)}><Title size={66}>ヘッダの指摘は 増える？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Title size={80} color={GREEN}>{`増えない（${QZ.pages} ページで ${QZ.hits} 件）`}</Title>
      <Pop d={at(0.15)}><Response url={REC.quiz.page} r={QR} good={(k) => k !== 'Content-Type'} d={at(0.35)} size={30} color={GREEN} /></Pop>
      <Pop d={at(0.6)}><Title size={48} color={C.gold}>新しいページも 共通の後処理を通る</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="家の防犯診断で考える" />,
  house1: House1,
  house2: House2,
  ch2: () => <ChapterCard no="2" title="診断では何を見るか" />,
  look: Look,
  three: Three,
  ch3: () => <ChapterCard no="3" title="手元でやってみる" sub="labs/lab43_common_findings" />,
  app: App,
  checkcode: CheckCode,
  resp: Resp1,
  found: Found,
  pages: Pages,
  ch4: () => <ChapterCard no="4" title="結果の読み方・直し方" />,
  read: Read,
  fix: Fix,
  fixresp: FixResp,
  retest: Retest,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab43_common_findings" at={useAt()} />,
};
