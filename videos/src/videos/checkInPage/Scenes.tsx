import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { interpolate, useCurrentFrame } from 'remotion';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab112.json';

const BAD = REC.exercise;
const OK = REC.solution;
const HALF = REC.halfway;
const INK = '#222';

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;
const Who: React.FC<{ icon: string; children: React.ReactNode; w?: number }> = ({ icon, children, w = 330 }) => <div style={{ width: w, textAlign: 'center' }}><div style={{ fontSize: 150, lineHeight: 1.15 }}>{icon}</div><Title size={38}>{children}</Title></div>;

type R = { no: string; name: string; code: string; result: string };
const paper = { background: '#fff', borderRadius: 24, fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 18px 50px #0009', boxSizing: 'border-box' as const };

/** 「ページのソースを表示」に並んでいた行（花子さんの前後）。from から 1 行ずつ出る */
const Source: React.FC<{ from: number; until: number; size?: number; rows?: R[] }> = ({ from, until, size = 31, rows = REC.source }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [from, Math.max(from + 1, until)], [0, rows.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ width: 1500, boxSizing: 'border-box', background: '#0a0a0e', border: `3px solid ${C.red}`, borderRadius: 20, overflow: 'hidden', fontFamily: mono, fontWeight: 700, fontSize: size, lineHeight: 1.6 }}>
      <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 28, color: C.dim, padding: '12px 28px', borderBottom: `2px solid ${C.line}` }}>📄 ページの ソース</div>
      <div style={{ padding: '16px 28px', whiteSpace: 'pre' }}>
        {rows.map((r, i) => (
          <div key={r.no} style={{ opacity: k > i ? 1 : 0, color: C.text, background: r.name === '花子' ? '#ff2d5533' : undefined }}>
            {'{"no": "'}{r.no}{'", "name": "'}<span style={{ color: C.gold }}>{r.name}</span>{'", "code": "'}{r.code}{'", "result": "'}<span style={{ color: r.result === '合格' ? GREEN : C.fire }}>{r.result}</span>{'"},'}
          </div>
        ))}
      </div>
    </div>
  );
};
/** 合格発表の画面 */
const Screen: React.FC<{ code: string; out?: string; ok?: boolean; d?: number; w?: number }> = ({ code, out, ok, d = 0, w = 740 }) => {
  const field = (l: string, v: string) => <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 34, marginTop: 16 }}><span style={{ width: 170 }}>{l}</span><span style={{ flex: 1, border: '3px solid #94a3b8', borderRadius: 10, padding: '6px 16px', fontFamily: mono, minHeight: 50, boxSizing: 'content-box' as const, height: 50, lineHeight: '50px' }}>{v}</span></div>;
  return (
    <div style={{ ...paper, width: w, padding: '26px 40px' }}>
      <div style={{ fontSize: 40, textAlign: 'center' }}>🌸 みなと中学校 合格発表</div>
      {field('受験番号', REC.source[3].no)}
      {field('暗証番号', code)}
      <div style={{ height: 84, marginTop: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{out && <Pop d={d}><span style={{ fontSize: 46, color: ok ? '#15803d' : '#b91c1c' }}>{out}</span></Pop>}</div>
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={64}>📄 受験生 <span style={{ color: C.red }}>{BAD.names} 人</span>の 名前と 合否が 見えた</Title></Pop>
      <Source from={at(0.02)} until={at(0.3)} />
      <Pop d={at(0.45)}><Title size={48}>暗証番号 <span style={{ color: C.gold }}>なし</span>。「ページの ソースを 表示」を 押しただけ</Title></Pop>
      <Note>手元の テスト用アプリの 記録（学校も 人も 架空のもの。全員分の うち 7 人分）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Screen code="" />
        <Pop d={at(0.62)}><Card color={C.red} style={col(740, 360)}><Title size={90}>🔒❓</Title><Title size={46} color={C.red}>確認が、ページの 中だけ</Title><Title size={38}>サーバーは 確かめていない</Title></Card></Pop>
      </Row>
      <Pop d={at(0.85)}><Sticker>CWE-603</Sticker></Pop>
    </Center>
  );
};

const BoxCard: React.FC<{ open?: boolean }> = ({ open }) => (
  <div style={{ width: 620, textAlign: 'center' }}>
    <div style={{ fontSize: 210, lineHeight: 1.1 }}>📦</div>
    <div style={{ background: '#fffdf5', border: '4px solid #d6c9a8', borderRadius: 12, padding: '14px 24px', fontFamily: sans, fontWeight: 900, fontSize: 38, color: INK, transform: `rotate(${open ? -7 : -2}deg)`, opacity: open ? 0.55 : 1 }}>自分の 分だけ、見てください</div>
  </div>
);
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Who icon="🏫">学校</Who>
        <Go d={at(0.05)} />
        <Pop d={at(0.08)}><BoxCard /></Pop>
        <Pop d={at(0.36)}><Card color={C.gold} style={col(500, 280)}><Title size={38} color={C.dim}>箱の 中身</Title><Title size={76}>✉️ × {REC.total}</Title><Title size={38}>全員の 通知</Title></Card></Pop>
      </Row>
      <Pop d={at(0.68)}><Title size={46}>ふたには、<span style={{ color: C.gold }}>張り紙だけ</span></Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={84}>
      <Row gap={50}>
        <Who icon="🏠">太郎さんの 家</Who>
        <BoxCard open />
        <Pop d={at(0.68)}><Card color={C.red} style={col(560, 280)}><Title size={84}>✉️✉️✉️</Title><Title size={46} color={C.red}>全部 読める</Title></Card></Pop>
      </Row>
      <Pop d={at(0.05)}><Title size={46}>張り紙は、<span style={{ color: C.gold }}>守る人しか</span> 止められない</Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const line = (a: string, b: string, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={box(740)}><Title size={44}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={box(740)}><Title size={44}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={34}>
      {line('📦 届いた 箱', '🌐 届いた ページ', at(0.02))}
      {line('📝 ふたの 張り紙', 'ページの 中の JavaScript', at(0.3))}
      <Pop d={at(0.62)}><Title size={64} color={C.red}>CWE-603</Title></Pop>
      <Pop d={at(0.68)}><Title size={36} color={C.dim}>本人かどうかの 確認を、使う人の 側だけで している</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [11], at: at(0.14) }, { lines: [7], at: at(0.5) }]} fontSize={34} width={1700} />
      <Pop d={at(0.18)}><Title size={42} color={GREEN}>11　暗証番号が 合っているか、確かめている</Title></Pop>
      <Pop d={at(0.54)}><Title size={42} color={C.red}>7　でも、ここに 全員分の 一覧が 入って 届く（{BAD.leaked.names} 人分）</Title></Pop>
    </Center>
  );
};
const Tries = () => {
  const at = useAt();
  const hanako = REC.source[3];
  return (
    <Center gap={34}>
      <Row gap={50}>
        <Pop d={at(0.18)}><div><Title size={44}>👩 花子さん</Title><div style={{ height: 16 }} /><Screen code={hanako.code} out={BAD.hanako} ok d={at(0.45)} /></div></Pop>
        <Pop d={at(0.54)}><div><Title size={44}>👨 太郎さん（でたらめ）</Title><div style={{ height: 16 }} /><Screen code="00000000" out={BAD.wrong} d={at(0.82)} /></div></Pop>
      </Row>
      <Note>届いた ページの JavaScript を、そのまま 動かした 記録</Note>
    </Center>
  );
};
const SourceScene = () => {
  const at = useAt();
  const tag = (t: string, n: number, d: number) => <Pop d={d}><Card color={C.red} style={{ ...box(460), padding: '18px 24px' }}><Title size={40}>{t} <span style={{ color: C.red }}>{n}</span></Title></Card></Pop>;
  return (
    <Center gap={30}>
      <Row gap={30}><div style={{ ...paper, padding: '16px 32px', fontSize: 38, borderRadius: 14 }}>🖱️ ページの ソースを 表示</div><Title size={44} color={C.dim}>← 右クリックの メニュー</Title></Row>
      <Source from={at(0.34)} until={at(0.55)} size={31} />
      <Row gap={30}>{tag('名前', BAD.leaked.names, at(0.62))}{tag('暗証番号', BAD.leaked.codes, at(0.7))}{tag('合否', BAD.results, at(0.8))}</Row>
      <Note>届いた ページの 中を 数えた 記録</Note>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={36}>
        <Card color={GREEN} style={col(620, 330)}><Title size={40} color={C.dim}>画面に 出ている もの</Title><Title size={80}>🖥️ 1 人分</Title></Card>
        <Pop d={at(0.42)}><Title size={100} color={C.fire}>≠</Title></Pop>
        <Pop d={at(0.45)}><Card color={C.red} style={col(620, 330)}><Title size={40} color={C.dim}>もう 届いている もの</Title><Title size={80} color={C.red}>📦 {BAD.names} 人分</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={54}>送った ものは、<span style={{ color: C.red }}>もう 相手の 手の 中</span></Title></Pop>
    </Center>
  );
};

const Mesr = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50} color={C.gold}>CVE-2017-7909（2017 年 5 月 NVD に 登録）</Title>
      <Pop d={at(0.2)}><Card color={C.fire} style={box(1500)}><Title size={54}>🏭 Advantech B+B SmartWorx MESR901</Title><div style={{ height: 8 }} /><Title size={36} color={C.dim}>工場などの 機器を ネットワークに つなぐ 装置（1.5.2 以前）</Title></Card></Pop>
      <Row gap={30}>
        <Pop d={at(0.55)}><Card color={C.gold} style={col(700, 220)}><Title size={40}>ログインしたか どうかを</Title><Title size={42} color={C.gold}>画面の JavaScript が 確かめる</Title></Card></Pop>
        <Go d={at(0.8)} />
        <Pop d={at(0.82)}><Card color={C.red} style={col(660, 220)}><Title size={42} color={C.red}>確認を 飛ばせる</Title><Mono size={40} color={C.dim}>CWE-603</Mono></Card></Pop>
      </Row>
    </Center>
  );
};
const Cvss = () => <CvssCard score="9.8" sev="Critical" source="NVD CVSS 3.0" at={useAt()} chips={[['PR:N', 'ログインは いらない'], ['UI:N', '人が 押すのを 待たない'], ['C:H', '情報が 大きく もれる']]} />;
const Taiko = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={50} color={C.gold}>CVE-2026-9139（2026 年 5 月 NVD に 登録）</Title>
      <Row gap={36}>
        <Pop d={at(0.2)}><Card color={C.fire} style={col(720, 320)}><Title size={90}>📟</Title><Title size={46}>Taiko AG1000-01A</Title><Title size={36} color={C.dim}>SMS で 警報を 送る 機器</Title></Card></Pop>
        <Go d={at(0.48)} />
        <Pop d={at(0.52)}><Card color={C.red} style={col(720, 320)}><Title size={40}>ログイン画面の ソースに</Title><Title size={48} color={C.red}>管理者の パスワード</Title><Title size={36} color={C.dim}>確認も 全部 JavaScript</Title></Card></Pop>
      </Row>
      <Note>どちらも、CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Note>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop><Title size={50} color={C.dim}>📦 箱を 送るのは <span style={{ color: C.red }}>✕ やめる</span></Title></Pop>
      <Row gap={36}>
        <Pop d={at(0.25)}><Who icon="👩">花子さん</Who></Pop>
        <Pop d={at(0.45)}><Card color={C.gold} style={col(480, 280)}><Title size={90}>🏫🔍</Title><Title size={40}>窓口で 受験票を<br />確かめる</Title></Card></Pop>
        <Go d={at(0.68)} />
        <Pop d={at(0.72)}><Card color={GREEN} style={col(480, 280)}><Title size={90}>✉️</Title><Title size={42} color={GREEN}>本人の 1 枚だけ</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={16}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.12) }, { lines: [15], at: at(0.42) }, { lines: [17], at: at(0.68) }]} fontSize={27} width={1640} />
      <Pop d={at(0.16)}><Title size={34} color={GREEN}>9　最初に 渡すのは、入力欄だけ</Title></Pop>
      <Pop d={at(0.45)}><Title size={34} color={GREEN}>15　番号は、サーバーが 確かめる</Title></Pop>
      <Pop d={at(0.7)}><Title size={34} color={GREEN}>17　本人の 分だけを 返す</Title></Pop>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  const c = (icon: string, t: React.ReactNode, v: React.ReactNode, sub: string, d: number) => <Pop d={d}><Card color={GREEN} style={col(540, 400)}><Title size={90}>{icon}</Title><Title size={38}>{t}</Title><Title size={84} color={GREEN}>{v}</Title><Title size={32} color={C.dim}>{sub}</Title></Card></Pop>;
  return (
    <Center gap={40}>
      <Row gap={36}>
        {c('📄', 'ソースの 中の 名前', `${OK.names} 人`, `直す 前は ${BAD.names} 人`, at(0.16))}
        {c('👨', 'でたらめな 番号', <span style={{ fontFamily: mono }}>{OK.wrongPost}</span>, '断られた', at(0.45))}
        {c('👩', '花子さん', OK.hanako.split('：')[1], 'これまでどおり 見られた', at(0.74))}
      </Row>
      <Note>同じ ことを、直した コードで 動かした 記録</Note>
    </Center>
  );
};
const Check = () => {
  const at = useAt();
  const cell = (n: number, d: number) => <Pop d={d}><Title size={50} color={n ? C.red : GREEN}>{n}</Title></Pop>;
  return (
    <Center gap={30}>
      <CodePanel snippet={K.CHECK} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.2) }, { lines: [7, 8], at: at(0.42) }]} fontSize={32} width={1300} />
      <Card style={{ width: 1300, boxSizing: 'border-box', padding: '18px 36px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px 260px', rowGap: 8, alignItems: 'center' }}>
          <Title size={32} color={C.dim}>届いた ページの 中に あった 数</Title><Title size={32} color={C.dim}>直す 前</Title><Title size={32} color={C.dim}>直した 後</Title>
          <Title size={40}>名前</Title>{cell(BAD.leaked.names, at(0.5))}{cell(OK.leaked.names, at(0.6))}
          <Title size={40}>暗証番号</Title>{cell(BAD.leaked.codes, at(0.54))}{cell(OK.leaked.codes, at(0.64))}
        </div>
      </Card>
      <Pop d={at(0.8)}><Title size={44}>1 つでも あれば、<span style={{ color: C.red }}>公開しない</span></Title></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><div><Title size={56}>送った ものは、</Title><Title size={84} color={C.red}>もう 見られている</Title></div></Pop>
      <Pop d={at(0.48)}><Title size={60}>サーバーで <span style={{ color: GREEN }}>確かめてから 送る</span></Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-603', '使う人の 側だけでの 本人確認'], ['OWASP Top 10:2025 A06', '安全でない 設計（近い CWE-602 が 載る）'], ['ASVS V8.3.1', '見てよいかは、サーバー側で 確かめる']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(700, 110), padding: '24px 30px' };
  return (
    <Center gap={34}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>番号の 確認は、サーバーに 移した</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [11, 12], at: at(0.36) }]} fontSize={32} width={1720} /></Pop>
      <Pop d={at(0.36)}><Title size={42} color={C.gold}>全員分の 名前と 合否は、ページに 入れた まま</Title></Pop>
      <Row gap={40}>
        <Pop d={at(0.76)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　見えない</Title></Card></Pop>
        <Pop d={at(0.86)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　見える</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={58} color={C.red}>B　見える</Title>
      <Row gap={36}>
        <Pop d={at(0.14)}><Card color={C.gold} style={col(700, 300)}><Title size={40}>確認は サーバーへ</Title><Title size={56}>📦 箱は 届いた まま</Title></Card></Pop>
        <Go d={at(0.42)} />
        <Pop d={at(0.46)}><Card color={C.red} style={col(700, 300)}><Title size={40} color={C.dim}>ソースに あった 名前と 合否</Title><Title size={90} color={C.red}>{HALF.names} 人</Title></Card></Pop>
      </Row>
      <Pop d={at(0.74)}><Title size={50}><span style={{ color: GREEN }}>確認と 中身は、両方 サーバーに</span></Title></Pop>
      <Note>惜しい 直し方（halfway.py）を 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="全員分の箱が届く" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab112_check_in_page" />,
  code: Code,
  tries: Tries,
  source: SourceScene,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  mesr: Mesr,
  cvss: Cvss,
  taiko: Taiko,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st3: St3,
  fix: Fix,
  fixRec: FixRec,
  check: Check,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab112_check_in_page" at={useAt()} />,
};
