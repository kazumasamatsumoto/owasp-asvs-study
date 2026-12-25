import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { interpolate, useCurrentFrame } from 'remotion';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab101.json';

type Run = { opened: number; failed: number[]; logged: number[]; alarmAt: number | null; success: number; mostPerName: number };
type Rec = { holidays: Run; quiet: Run };
const EX = REC.exercise as Rec;
const HALF = REC.halfway as Rec;
const SO = REC.solution as Rec;
const INK = '#222';
const SKY = '#7dd3fc';
const LINE = 30; // 警報の線（labs の alarm と同じ）
const num = (n: number) => n.toLocaleString('en-US');
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const wide = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;

/** 店長の電話。警報が鳴ったかどうかだけを大きく出す */
const Phone: React.FC<{ rang: string | null; w?: number }> = ({ rang, w = 560 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: w, background: '#fff', borderRadius: 36, overflow: 'hidden', boxShadow: '0 24px 60px #0008', fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center' }}>
      <div style={{ background: rang ? '#c1121f' : '#475569', color: '#fff', fontSize: 36, padding: '14px 0' }}>📱 店長の 電話</div>
      <div style={{ padding: '20px 20px 28px' }}>
        <div style={{ fontSize: 110, lineHeight: 1.2, transform: rang ? `rotate(${Math.sin(f * 0.9) * 10}deg)` : undefined }}>{rang ? '🔔' : '🔕'}</div>
        <div style={{ fontSize: 56, color: rang ? '#c1121f' : INK }}>{rang ?? '警報 0 回'}</div>
      </div>
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={60}>
        <Card color={C.red} style={col(820, 330)}><Title size={42}>知らない人に ページを 開かれた 会員</Title><Title size={150} color={C.red}>{EX.holidays.opened} 人</Title></Card>
        <Pop d={at(0.55)}><Phone rang={null} /></Pop>
      </Row>
      <Pop d={at(0.7)}><Title size={60}>3 日間、<span style={{ color: C.gold }}>だれも 気づけなかった</span></Title></Pop>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（お店も 人も 架空。通信は していない）</Title>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Card color={C.red} style={col(740, 330)}><Title size={44}>本当に あった 失敗</Title><Title size={120} color={C.red}>{num(sum(EX.holidays.failed))} 回</Title></Card>
        <Pop d={at(0.5)}><Card color={C.gold} style={col(740, 330)}><Title size={44}>お店の 記録に ある 失敗</Title><Title size={120} color={C.gold}>{sum(EX.holidays.logged)} 行</Title></Card></Pop>
      </Row>
      <Pop d={at(0.75)}><Row gap={40}><Title size={56}>記録が 無いと、警報は 鳴らない</Title><Sticker>CWE-778</Sticker></Row></Pop>
    </Center>
  );
};

/** マンションのドア。n 枚を並べ、tried 枚目まで試した印、open 番目だけ開く */
const Doors: React.FC<{ n: number; cols: number; size: number; tried?: number; open?: number }> = ({ n, cols, size, tried = 0, open = -1 }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap: size * 0.2 }}>
    {Array.from({ length: n }, (_, i) => {
      const opened = i === open && i < tried;
      return (
        <div key={i} style={{ height: size * 1.35, borderRadius: 5, boxSizing: 'border-box', background: opened ? C.gold : i < tried ? '#7f1d1d' : '#92623a', border: `3px solid ${opened ? C.gold : i < tried ? C.red : '#5b3a12'}`, position: 'relative' }}>
          <div style={{ position: 'absolute', right: size * 0.1, top: '48%', width: size * 0.16, height: size * 0.16, borderRadius: size, background: opened ? '#5b3a12' : '#fde68a' }} />
        </div>
      );
    })}
  </div>
);
const Diary: React.FC<{ rows: { t: string; d: number; hot?: boolean; color?: string }[]; w?: number; h?: number }> = ({ rows, w = 640, h = 420 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: w, height: h, boxSizing: 'border-box', background: '#fffbeb', borderRadius: 18, borderLeft: '26px solid #b45309', boxShadow: '0 24px 60px #0008', fontFamily: sans, fontWeight: 900, color: INK, padding: '22px 34px' }}>
      <div style={{ fontSize: 38, color: '#92400e', marginBottom: 8 }}>📒 管理人の 日誌</div>
      {rows.map((r, i) => <div key={i} style={{ fontSize: 40, padding: '9px 0', borderBottom: '3px solid #e7d9b0', opacity: f >= r.d ? 1 : 0, color: r.color ?? (r.hot ? '#c1121f' : INK), whiteSpace: 'nowrap' }}>{r.t}</div>)}
    </div>
  );
};
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={80}>
        <Doors n={100} cols={20} size={34} />
        <Pop d={at(0.25)}><Diary rows={[{ t: '9:10　12 号室　開いた', d: at(0.4) }, { t: '9:32　47 号室　開いた', d: at(0.46) }, { t: '10:05　3 号室　開いた', d: at(0.52) }]} /></Pop>
      </Row>
      <Pop d={at(0.7)}><Title size={56}>「鍵が 合わなかった」は、<span style={{ color: C.red }}>書かない</span></Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const tried = Math.floor(interpolate(f, [at(0.4), at(0.95)], [0, 100], clamp));
  return (
    <Center gap={40}>
      <Row gap={70}>
        <div style={{ textAlign: 'center' }}><div style={{ fontSize: 190 }}>👤</div><Pop d={at(0.15)}><Title size={50}>🔑 鍵は 1 本</Title></Pop></div>
        <Doors n={100} cols={20} size={44} tried={tried} open={63} />
      </Row>
      <Pop d={at(0.55)}><Title size={56}>1 部屋に <span style={{ color: C.gold }}>1 回ずつ</span></Title></Pop>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={60}>
        <Card style={col(740, 420)}><div style={{ fontSize: 140, lineHeight: 1.2 }}>🛋️</div><Title size={50}>「ガチャッ」が 1 回</Title><Pop d={at(0.3)}><Title size={44} color={C.dim}>だれかが 部屋を 間違えたのかな</Title></Pop></Card>
        <Pop d={at(0.42)}><Diary w={740} rows={[{ t: '13:20　47 号室　開いた', d: 0 }, { t: '13:41　8 号室　開いた', d: 0 }, { t: '14:02　64 号室　開いた', d: at(0.55), hot: true }]} /></Pop>
      </Row>
      <Pop d={at(0.8)}><Title size={56}>99 回の 失敗は、<span style={{ color: C.red }}>どこにも 残らない</span></Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const line = (a: string, b: string, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={box(700)}><Title size={46}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={box(800)}><Title size={46}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={28}>
      {line('🔑 1 本の 鍵', 'よくある パスワード', at(0.02))}
      {line('📒 管理人の 日誌', 'お店の 記録（ログ）', at(0.2))}
      {line('合わなかったと 書かない', '失敗を 記録しない', at(0.42))}
      <Pop d={at(0.72)}><Title size={72} color={C.red}>CWE-778</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.22) }, { lines: [8], at: at(0.42) }, { lines: [12, 13], at: at(0.66) }]} fontSize={33} width={1500} />
      <Pop d={at(0.5)}><Title size={48}>失敗は、<span style={{ color: C.red }}>何も 書かずに 終わる</span></Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.14) }, { lines: [13, 14], at: at(0.64) }]} fontSize={31} width={1600} />
      <Pop d={at(0.42)}><Title size={44}>残すのは 時刻と 名前。<span style={{ color: GREEN }}>打った パスワードは 書かない</span></Title></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={30}>
        <Card color={SKY} style={col(480, 340)}><Title size={42}>会員</Title><Title size={92} color={SKY}>3,000 人</Title><Title size={38} color={C.dim}>1 人に 1 回ずつ</Title></Card>
        <Go d={at(0.3)} />
        <Pop d={at(0.32)}><Card color={C.gold} style={col(480, 340)}><Title size={42}>試した パスワード</Title><Mono size={92} color={C.gold}>123456</Mono></Card></Pop>
        <Go d={at(0.6)} />
        <Pop d={at(0.62)}><Card color={C.red} style={col(480, 340)}><Title size={42}>開いた ページ</Title><Title size={110} color={C.red}>{EX.holidays.opened} 人</Title></Card></Pop>
      </Row>
      <Pop d={at(0.8)}><Title size={54}>1 人 1 回なので、<span style={{ color: C.gold }}>会員も 気づかない</span></Title></Pop>
    </Center>
  );
};
/** 1 時間ごとの失敗の数（72 本）。高さは記録の数に比例。点線は警報の線 */
const Hours: React.FC<{ v: number[]; color: string; w?: number; h?: number; d?: number; label: string; sub: string; until?: number | null }> = ({ v, color, w = 1080, h = 230, d = 0, label, sub, until }) => {
  const f = useCurrentFrame();
  const top = 55;
  const shown = interpolate(f, [d, d + 40], [0, v.length], clamp);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
      <div style={{ width: 400 }}><Title size={42}>{label}</Title><Title size={52} color={color}>{sub}</Title></div>
      <div style={{ position: 'relative', width: w, height: h, borderBottom: `4px solid ${C.dim}`, display: 'flex', alignItems: 'flex-end', gap: 3 }}>
        {v.map((n, i) => <div key={i} style={{ flex: 1, height: i < shown ? (n / top) * h : 0, background: color, opacity: until && i >= until ? 0.3 : 1, borderRadius: '3px 3px 0 0' }} />)}
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: (LINE / top) * h, borderTop: `5px dashed ${C.text}` }} />
        <div style={{ position: 'absolute', right: -150, bottom: (LINE / top) * h - 22, fontFamily: sans, fontWeight: 900, fontSize: 30, color: C.text, width: 140, whiteSpace: 'nowrap' }}>{LINE} 回の 線</div>
      </div>
      <div style={{ width: 110 }} />
    </div>
  );
};
const All = () => {
  const at = useAt();
  const e = EX.holidays;
  return (
    <Center gap={40}>
      <Hours v={e.failed} color={C.red} d={at(0.05)} label="本当の 失敗" sub={`${Math.min(...e.failed)}〜${Math.max(...e.failed)} 回`} />
      <Pop d={at(0.62)}><Hours v={e.logged} color={C.gold} d={at(0.62)} label="記録に ある 失敗" sub={`ずっと ${Math.max(...e.logged)} 回`} /></Pop>
      <Title size={28} color={C.dim}>1 時間ごとの 回数（3 日間、72 時間。ふつうの 会員の 打ち間違いも 入っている）</Title>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={36}>
        <Card color={C.gold} style={col(560, 330)}><Title size={44}>お店の 記録</Title><Title size={52} color={GREEN}>成功　{num(EX.holidays.success)} 行</Title><Title size={52} color={C.red}>失敗　{sum(EX.holidays.logged)} 行</Title></Card>
        <Go d={at(0.12)} />
        <Pop d={at(0.14)}><Phone rang={null} /></Pop>
      </Row>
      <Pop d={at(0.58)}><Title size={52}>36 人の 分も、<span style={{ color: C.gold }}>ふつうの「成功」に まぎれている</span></Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  const b = (n: string, t: string) => <Card color={C.fire} style={col(760, 280)}><Title size={74}>{n}</Title><Title size={36} color={C.dim}>{t}</Title></Card>;
  return (
    <Center gap={48}>
      <Title size={58} color={C.gold}>CVE-2022-30305（2022 年 12 月 6 日 公表）</Title>
      <Row gap={40}>
        <Pop d={at(0.3)}>{b('FortiSandbox', '怪しい ファイルを 隔離して 調べる')}</Pop>
        <Pop d={at(0.45)}>{b('FortiDeceptor', 'おとりを 置いて 侵入に 気づく')}</Pop>
      </Row>
      <Pop d={at(0.72)}><Title size={46}>どちらも、<span style={{ color: C.gold }}>守るための 製品</span></Title></Pop>
    </Center>
  );
};
const Cause = () => {
  const at = useAt();
  const b = (icon: string, head: string, val: string, color: string) => <Card color={color} style={{ ...col(500, 330), padding: '20px 16px' }}><div style={{ fontSize: 80, lineHeight: 1.2 }}>{icon}</div><Title size={40}>{head}</Title><Title size={54} color={color}>{val}</Title></Card>;
  return (
    <Center gap={40}>
      <Row gap={24}>
        <Pop d={at(0.05)}>{b('🔑', 'パスワードの 間違い', '何度でも', C.gold)}</Pop>
        <Go d={at(0.25)} />
        <Pop d={at(0.28)}>{b('📒', '記録', '残らない', C.red)}</Pop>
        <Pop d={at(0.55)}>{b('🚧', '回数の 制限', '無い', C.red)}</Pop>
      </Row>
      <Pop d={at(0.74)}><Title size={52}>試され続けても、<span style={{ color: C.red }}>気づきにくい</span></Title></Pop>
      <Title size={28} color={C.dim}>CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Title>
    </Center>
  );
};
const Cvss = () => <CvssCard score="7.5" sev="High" source="CVSS 3.1（NVD）" at={useAt()} chips={[['PR:N', 'ログインは 不要'], ['I:H', '書き換えの 影響 大'], ['3.7 Low', 'Fortinet の 採点']]} />;

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={60}>
        <Pop d={at(0.02)}><Diary w={760} h={440} rows={[{ t: '13:58　60 号室　✘ 合わない', d: at(0.12), hot: true }, { t: '13:59　61 号室　✘ 合わない', d: at(0.18), hot: true }, { t: '14:00　62 号室　✘ 合わない', d: at(0.24), hot: true }, { t: '14:01　63 号室　✘ 合わない', d: at(0.3), hot: true }]} /></Pop>
        <Pop d={at(0.6)}><Card color={GREEN} style={col(680, 440)}><Title size={46}>マンション 全体で</Title><Title size={96} color={C.red}>63 回</Title><Title size={50} color={GREEN}>おかしい、と 気づける</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  const s = SO.holidays;
  return (
    <Center gap={34}>
      <Row gap={50}>
        <Pop d={at(0.1)}><Phone rang={`${s.alarmAt} 時間で 鳴った`} /></Pop>
        <Go d={at(0.3)} />
        <Pop d={at(0.55)}><Card color={GREEN} style={col(700, 300)}><Title size={42}>開かれた ページ</Title><Title size={70}><span style={{ color: C.red }}>{EX.holidays.opened} 人</span> → <span style={{ color: GREEN }}>{s.opened} 人</span></Title><Title size={28} color={C.dim}>1 時間めの 41 人に、123456 の 人は いなかった</Title></Card></Pop>
      </Row>
      <Pop d={at(0.8)}><Hours v={SO.quiet.logged} color={GREEN} d={at(0.8)} h={170} label="ふつうの 3 日間" sub={`${Math.min(...SO.quiet.logged)}〜${Math.max(...SO.quiet.logged)} 回`} /></Pop>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.06)}><Card color={GREEN} style={wide}><Title size={50}>📤 記録は、<span style={{ color: GREEN }}>別の 場所にも 送る</span></Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>お店の サーバーに 入られても、記録を 消されない</Title></Card></Pop>
      <Pop d={at(0.5)}><Card color={GREEN} style={wide}><Title size={50}>🔔 警報が <span style={{ color: GREEN }}>本当に 鳴るか</span>、試しておく</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>テスト用の 会員で、わざと 30 回 間違えてみる</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.1)}><div><Title size={64}>ログインは</Title><Title size={84} color={GREEN}>失敗も 記録する</Title></div></Pop>
      <Pop d={at(0.5)}><Title size={64}>警報は <span style={{ color: C.gold }}>全体の 数</span>で 見て、<span style={{ color: C.gold }}>鳴るか 試す</span></Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-778', '記録が 足りない'], ['OWASP Top 10:2025 A09', 'ログと 警報の 失敗'], ['ASVS V16.3.1', 'ログインの 成功も 失敗も 記録する']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(700, 110), padding: '24px 30px' };
  return (
    <Center gap={26}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>同じ人が 5 回 失敗したら 鳴る。気づける？</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.14) }, { lines: [11, 12], at: at(0.34) }]} fontSize={28} width={1600} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.72)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　気づける</Title></Card></Pop>
        <Pop d={at(0.82)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　気づけない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const h = HALF.holidays;
  const c = (l: string, v: string, color: string) => <Card color={color} style={col(480, 280)}><Title size={40}>{l}</Title><Title size={84} color={color}>{v}</Title></Card>;
  return (
    <Center gap={34}>
      <Title size={60} color={GREEN}>B　気づけない</Title>
      <Row gap={30}>
        <Pop d={at(0.3)}>{c('同じ人の 失敗（最大）', `${h.mostPerName} 回`, C.gold)}</Pop>
        <Pop d={at(0.62)}>{c('警報', h.alarmAt === null ? '0 回' : '鳴った', C.red)}</Pop>
        <Pop d={at(0.75)}>{c('開かれた ページ', `${h.opened} 人`, C.red)}</Pop>
      </Row>
      <Pop d={at(0.8)}><Title size={50}>1 人ずつでは なく、<span style={{ color: C.gold }}>お店 全体の 数</span>で 見る</Title></Pop>
      <Title size={28} color={C.dim}>惜しい 直し方（halfway.py）を 動かした 記録</Title>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="開いたドアしか書かない管理人" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab101_silent_failures" />,
  code: Code,
  attack: Attack,
  all: All,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  cve: Cve,
  cause: Cause,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab101_silent_failures" at={useAt()} />,
};
