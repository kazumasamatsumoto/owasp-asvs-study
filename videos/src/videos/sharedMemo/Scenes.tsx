import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { interpolate, useCurrentFrame } from 'remotion';
import { Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab98.json';

type Visit = { who: string; start: number; end: number; shown: string; bonus: number };
type Count = { staff: number; wrong: number; ok: boolean[] };
type Run = { two: Visit[]; oneByOne: Count; together: Count };
const EX = REC.exercise as Run;
const HALF = REC.halfway as Run;
const SO = REC.solution as Run;
const INK = '#222';
const NAVY = '#1d4e89';
const TARO = '#7dd3fc';
const num = (n: number) => n.toLocaleString('en-US');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const wide = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });

/** 会社のサイトの、ボーナスの明細のページ */
const Slip: React.FC<{ v: Visit; d?: number; w?: number }> = ({ v, d = 0, w = 820 }) => {
  const bad = v.shown !== v.who;
  return (
    <div style={{ width: w, background: '#fff', borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 60px #0008', fontFamily: sans, fontWeight: 900, color: INK }}>
      <div style={{ background: NAVY, color: '#fff', fontSize: 34, padding: '14px 30px', display: 'flex', justifyContent: 'space-between' }}><span>🏢 こだま商事</span><span>見ている人：{v.who}</span></div>
      <div style={{ padding: '24px 36px 32px', textAlign: 'center', minHeight: 270, boxSizing: 'border-box' }}>
        <div style={{ fontSize: 34, color: '#777' }}>冬の ボーナスの 明細</div>
        <Pop d={d}>
          <div style={{ fontSize: 60, color: bad ? '#c1121f' : INK }}>{v.shown} さん</div>
          <div style={{ fontSize: 84, color: bad ? '#c1121f' : INK }}>{num(v.bonus)} 円</div>
        </Pop>
      </div>
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={50}>
        <div style={{ textAlign: 'center' }}><div style={{ fontSize: 190 }}>👨</div><Title size={52} color={TARO}>太郎さん</Title></div>
        <Slip v={EX.two[0]} d={at(0.3)} w={960} />
      </Row>
      <Pop d={at(0.62)}><Title size={60}>自分の 明細を 開いたら、<span style={{ color: C.red }}>花子さんの 明細</span></Title></Pop>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（会社も 人も 架空。通信は していない）</Title>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Card color={TARO} style={col(620, 330)}><div style={{ fontSize: 120 }}>👨📱</div><Title size={46}>自分の 明細を 開いた</Title></Card>
        <Pop d={at(0.4)}><Title size={100} color={C.fire}>＋</Title></Pop>
        <Pop d={at(0.42)}><Card color={C.gold} style={col(620, 330)}><div style={{ fontSize: 120 }}>👩📱</div><Title size={46}>同じころに 開いた</Title></Card></Pop>
      </Row>
      <Pop d={at(0.72)}><Row gap={40}><Title size={60}>攻撃した人：<span style={{ color: C.gold }}>0 人</span></Title><Sticker>CWE-488</Sticker></Row></Pop>
    </Center>
  );
};

/** 店に 1 枚だけのホワイトボード。old を消して name を書く */
const Board: React.FC<{ name: string; old?: string; d?: number; w?: number }> = ({ name, old, d = 0, w = 560 }) => {
  const f = useCurrentFrame();
  const gone = old && f >= d;
  return (
    <div style={{ width: w, height: w * 0.62, boxSizing: 'border-box', background: '#f8fafc', border: '16px solid #9aa4b2', borderRadius: 16, color: INK, fontFamily: sans, fontWeight: 900, textAlign: 'center', boxShadow: '0 24px 60px #0008', padding: '20px 0' }}>
      <div style={{ fontSize: 32, color: '#777' }}>今の お客さん</div>
      {old && !gone ? <div style={{ fontSize: 110, color: NAVY }}>{old}</div> : <Pop d={d}><div style={{ fontSize: 110, color: old ? '#c1121f' : NAVY }}>{name}</div></Pop>}
    </div>
  );
};
const Who: React.FC<{ icon: string; text: string; color?: string }> = ({ icon, text, color = C.text }) => <div style={{ textAlign: 'center', width: 420 }}><div style={{ fontSize: 160 }}>{icon}</div><Title size={44} color={color}>{text}</Title></div>;

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={40}>
        <Who icon="👨" text="太郎さん" color={TARO} />
        <Board name="太郎" d={at(0.22)} />
        <Pop d={at(0.55)}><Who icon="🧑‍💼📦" text="店員は 奥の棚へ" /></Pop>
      </Row>
      <Pop d={at(0.55)}><Title size={52}>店員が 戻るまで、<span style={{ color: C.gold }}>ボードは そのまま</span></Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={40}>
        <Who icon="👨" text="太郎さん（待ち）" color={TARO} />
        <Board name="花子" old="太郎" d={at(0.72)} />
        <Pop d={at(0.12)}><Who icon="👩" text="花子さんが 来た" color={C.gold} /></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={56}>ボードは <span style={{ color: C.red }}>1 枚しか ない</span></Title></Pop>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={36}>
        <Board name="花子" w={460} />
        <Pop d={at(0.18)}><Title size={80} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.18)}><Who icon="🧑‍💼" text="「花子さんですね」" /></Pop>
        <Pop d={at(0.6)}><Title size={80} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.6)}><Card color={C.red} style={col(500, 330)}><div style={{ fontSize: 110 }}>👨🖼️</div><Title size={42}>太郎さんに</Title><Title size={42} color={C.red}>花子さんの 写真</Title></Card></Pop>
      </Row>
      <Pop d={at(0.78)}><Title size={54}>店員は <span style={{ color: C.gold }}>ボードを 信じただけ</span></Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const line = (a: string, b: string, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={box(640)}><Title size={46}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={box(860)}><Title size={46}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={30}>
      {line('📋 1 枚の ボード', 'サイト全体で 1 つの 変数', at(0.02))}
      {line('📦 奥の棚を 見に行く', 'データベースの 返事を 待つ', at(0.18))}
      <Pop d={at(0.38)}><Title size={50}>ある人の 情報が、<span style={{ color: C.red }}>別の人の ところへ 出る</span></Title></Pop>
      <Pop d={at(0.72)}><Title size={76} color={C.red}>CWE-488</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [3], at: at(0.15) }, { lines: [7], at: at(0.42) }, { lines: [8], at: at(0.56) }, { lines: [9], at: at(0.76) }]} fontSize={38} width={1760} />
      <Pop d={at(0.8)}><Title size={46}>待っている 間に、<span style={{ color: C.red }}>メモが 書き換わっている かもしれない</span></Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.14) }, { lines: [7], at: at(0.68) }]} fontSize={34} width={1780} />
      <Pop d={at(0.44)}><Title size={48}>1 回 呼ばれる ごとに、<span style={{ color: GREEN }}>自分だけの 名前</span></Title></Pop>
    </Center>
  );
};

/** 2 人が開いてから終わるまでの帯と、その下にメモの中身。目盛りは記録のもの */
const Attack = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const [t, h] = EX.two;
  const W = 1200;
  const x = (k: number) => (k / 9) * W;
  const cur = interpolate(f, [at(0.08), at(0.74)], [0, 9], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bar = (v: Visit, color: string) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      <div style={{ width: 200 }}><Title size={44} color={color}>{v.who}さん</Title></div>
      <div style={{ position: 'relative', width: W, height: 74, background: '#ffffff10', borderRadius: 14 }}>
        <div style={{ position: 'absolute', left: x(v.start), width: Math.max(0, x(Math.min(cur, v.end)) - x(v.start)), top: 0, bottom: 0, background: color, borderRadius: 14 }} />
        {cur > v.start + 1.6 && <div style={{ position: 'absolute', left: x(v.start) + 20, top: 14, fontFamily: sans, fontWeight: 900, fontSize: 34, color: '#111' }}>返事を 待つ…</div>}
      </div>
    </div>
  );
  return (
    <Center gap={24}>
      {bar(t, TARO)}
      {bar(h, C.gold)}
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <div style={{ width: 200 }}><Title size={44}>メモ</Title></div>
        <div style={{ position: 'relative', width: W, height: 74 }}>
          <div style={{ position: 'absolute', left: 0, width: x(Math.min(cur, h.start)), height: 74, overflow: 'hidden', border: `3px solid ${TARO}`, borderRadius: 14, boxSizing: 'border-box' }}><Title size={46} color={TARO}>太郎</Title></div>
          {cur > h.start && <div style={{ position: 'absolute', left: x(h.start), width: x(cur) - x(h.start), height: 74, overflow: 'hidden', border: `3px solid ${C.gold}`, borderRadius: 14, boxSizing: 'border-box' }}><Title size={46} color={C.gold}>花子</Title></div>}
        </div>
      </div>
      <Row gap={50}>
        <Pop d={at(0.62)}><Slip v={t} w={760} /></Pop>
        <Pop d={at(0.78)}><Slip v={h} w={760} /></Pop>
      </Row>
    </Center>
  );
};
/** 社員 1 人を 1 つの点にした一覧。赤は、ほかの人の明細が出た人 */
const Dots: React.FC<{ ok: boolean[]; size?: number; cols?: number }> = ({ ok, size = 26, cols = 40 }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap: 8, justifyContent: 'center' }}>
    {ok.map((o, i) => <div key={i} style={{ width: size, height: size, borderRadius: size, background: o ? GREEN : C.red }} />)}
  </div>
);
const All = () => {
  const at = useAt();
  const r = EX.together;
  return (
    <Center gap={36}>
      <Pop d={at(0.04)}><Card color={C.red} style={{ ...wide, width: 1560 }}><Label>● ＝ 社員 1 人（赤は ほかの人の 明細が 出た人。記録）</Label><Dots ok={r.ok} /></Card></Pop>
      <Pop d={at(0.55)}><Card color={C.red} style={box(1100)}><Label>ほかの人の 明細が 出た</Label><Title size={96} color={C.red}>{r.wrong} / {r.staff} 人</Title></Card></Pop>
      <Title size={28} color={C.dim}>開く 時刻と 待ち時間を 決めて 動かした、この 演習での 数</Title>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  const b = (l: string, c: Count, color: string) => <Card color={color} style={{ ...box(800), padding: '24px 20px' }}><Title size={46}>{l}</Title><div style={{ height: 18 }} /><Dots ok={c.ok} size={24} cols={20} /><div style={{ height: 18 }} /><Title size={64} color={color}>間違い {c.wrong} 人</Title></Card>;
  return (
    <Center gap={34}>
      <Row gap={40}>
        <Pop d={0}>{b('次々と 開いた', EX.together, C.red)}</Pop>
        <Pop d={at(0.16)}>{b('1 人ずつ 開いた', EX.oneByOne, GREEN)}</Pop>
      </Row>
      <Pop d={at(0.68)}><Title size={54}>1 人で 試す テストは <span style={{ color: C.gold }}>合格してしまう</span></Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={48}>
      <Title size={58} color={C.gold}>CVE-2025-1247（2025 年 2 月 13 日 公表）</Title>
      <Pop d={at(0.36)}><Card color={C.fire} style={wide}><Label>Java で Web の サービスを 作るための 土台</Label><Title size={96}>Quarkus</Title></Card></Pop>
      <Pop d={at(0.62)}><Title size={44}>同時に 来た リクエストの 間で、<span style={{ color: C.red }}>届いた 値が もれる</span></Title></Pop>
    </Center>
  );
};
const Cause = () => {
  const at = useAt();
  const b = (no: string, head: string, val: string, color: string) => <Card color={color} style={{ ...col(500, 330), padding: '20px 16px' }}><Title size={40} color={color}>{no}</Title><Title size={38}>{head}</Title><Mono size={40} color={color}>{val}</Mono></Card>;
  return (
    <Center gap={34}>
      <Title size={42}>開発元に 届いた 報告（2025 年 1 月 22 日）</Title>
      <Row gap={24}>
        <Pop d={at(0.04)}>{b('1 回目', '値を 送らない', 'null', GREEN)}</Pop>
        <Pop d={at(0.3)}>{b('2 回目', '値を 送る', 'my filter', C.gold)}</Pop>
        <Pop d={at(0.62)}>{b('3 回目', '値を 送らない', 'my filter', C.red)}</Pop>
      </Row>
      <Pop d={at(0.7)}><Title size={52}>送っていないのに、<span style={{ color: C.red }}>前の 値が 残っている</span></Title></Pop>
      <Title size={28} color={C.dim}>CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Title>
    </Center>
  );
};
const Cvss = () => <CvssCard score="8.3" sev="High" source="CVSS 3.1（Red Hat）" at={useAt()} chips={[['PR:L', 'ログインは 必要'], ['C:H', '情報が 漏れる'], ['I:H', '書き換えられる']]} />;

const Ticket: React.FC<{ name: string; color: string }> = ({ name, color }) => (
  <div style={{ width: 300, background: '#fffbe8', color: INK, fontFamily: sans, fontWeight: 900, textAlign: 'center', padding: '20px 0', borderTop: `18px solid ${color}`, boxShadow: '0 16px 40px #0008' }}><div style={{ fontSize: 30, color: '#777' }}>伝票</div><div style={{ fontSize: 80 }}>{name}</div></div>
);
const St4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <div style={{ position: 'relative' }}><Board name="" w={460} /><Pop d={at(0.1)} style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Title size={220} color={C.red}>✘</Title></Pop></div>
        <Pop d={at(0.42)}><Card color={TARO} style={{ ...col(460, 380) }}><Ticket name="太郎" color={TARO} /><Title size={38}>🧑‍💼 店員が 持つ</Title></Card></Pop>
        <Pop d={at(0.56)}><Card color={C.gold} style={{ ...col(460, 380) }}><Ticket name="花子" color={C.gold} /><Title size={38}>👩‍💼 店員が 持つ</Title></Card></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={56}>1 人に 1 枚。<span style={{ color: GREEN }}>だれも 書き換えない</span></Title></Pop>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={44}>直した後の 記録</Title>
      <Row gap={50}>
        <Pop d={at(0.18)}><Slip v={SO.two[0]} w={760} /></Pop>
        <Pop d={at(0.26)}><Slip v={SO.two[1]} w={760} /></Pop>
      </Row>
      <Pop d={at(0.52)}><Card color={GREEN} style={{ ...wide, width: 1570 }}><Row gap={50}><Dots ok={SO.together.ok} size={16} cols={40} /><Title size={58} color={GREEN}>間違い {SO.together.wrong} / {SO.together.staff} 人</Title></Row></Card></Pop>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.06)}><Card color={GREEN} style={wide}><Title size={50}>🙅 ログイン中の人を <span style={{ color: GREEN }}>全員で 使う 変数に 置かない</span></Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>引数で 渡しにくい ときは contextvars（Python）・AsyncLocalStorage（Node.js）</Title></Card></Pop>
      <Pop d={at(0.5)}><Card color={GREEN} style={wide}><Title size={50}>👥 テストは <span style={{ color: GREEN }}>2 人で 同時に</span></Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>片方を 待たせて、もう 片方を 割り込ませる</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.1)}><div><Title size={64}>1 人分の 情報は</Title><Title size={64} color={GREEN}>1 回の 呼び出しの 中だけに 置く</Title></div></Pop>
      <Pop d={at(0.66)}><Title size={64}>テストは <span style={{ color: C.gold }}>同時に 動かす</span></Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-488', '情報が 別の人の ところへ 出る'], ['OWASP Top 10:2025 A01', 'アクセス制御の不備（近い 項目）'], ['ASVS V15.4.1', '共有するものを 安全に 扱う（近い 項目）']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(700, 110), padding: '24px 30px' };
  return (
    <Center gap={22}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>スレッドは 1 つ。スレッドごとの メモで 守れる？</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [4], at: at(0.12) }]} fontSize={30} width={1600} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.74)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　守れる</Title></Card></Pop>
        <Pop d={at(0.83)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　守れない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={64} color={GREEN}>B　守れない</Title>
      <Row gap={40}>
        <Pop d={at(0.14)}><Card style={box(560)}><Label>スレッド</Label><Title size={80}>1 つ</Title></Card></Pop>
        <Pop d={at(0.24)}><Title size={80} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.26)}><Card color={C.red} style={box(560)}><Label>メモ</Label><Title size={80} color={C.red}>1 つの まま</Title></Card></Pop>
      </Row>
      <Pop d={at(0.52)}><Card color={C.red} style={{ ...wide, width: 1570 }}><Row gap={50}><Dots ok={HALF.together.ok} size={18} cols={40} /><Title size={60} color={C.red}>{HALF.together.wrong} / {HALF.together.staff} 人</Title></Row></Card></Pop>
      <Title size={28} color={C.dim}>惜しい 直し方（halfway.py）を 動かした 記録</Title>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ホワイトボードが 1 枚の写真館" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab98_shared_memo" />,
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
  outro: () => <OutroCard lab="lab98_shared_memo" at={useAt()} />,
};
