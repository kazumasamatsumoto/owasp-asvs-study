import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { interpolate, useCurrentFrame } from 'remotion';
import { Card, Center, CvssCard, GREEN, Label, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab99.json';

type Try = { cookie: string; status: number; text: string | null; off: number | null; price: number | null };
type Run = { honest: Try; attack: { cookie: string; places: number; tries: Try[]; best: number } };
const EX = REC.exercise as Run;
const HALF = REC.halfway as Run;
const SO = REC.solution as Run;
const WIN = EX.attack.tries[EX.attack.tries.length - 1];
const LIST = 98000; // labs/lab99_flip_cookie/_shop.py の TV
const INK = '#222';
const SHOP = '#0f766e';
const num = (n: number) => n.toLocaleString('en-US');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const wide = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });

/** お店の、テレビのページ */
const Page: React.FC<{ t: Try; d?: number; w?: number }> = ({ t, d = 0, w = 640 }) => {
  const bad = (t.off ?? 0) > 5;
  return (
    <div style={{ width: w, background: '#fff', borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 60px #0008', fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center' }}>
      <div style={{ background: SHOP, color: '#fff', fontSize: 34, padding: '14px 30px' }}>🎍 まつかぜ電器 初売り</div>
      <div style={{ padding: '20px 30px 28px' }}>
        <div style={{ fontSize: 110, lineHeight: 1.1 }}>📺</div>
        <div style={{ fontSize: 40, color: '#777', textDecoration: 'line-through' }}>{num(LIST)} 円</div>
        <Pop d={d}>
          <div style={{ fontSize: 40, color: bad ? '#c1121f' : SHOP }}>あなたは {t.off}% 引き</div>
          <div style={{ fontSize: 88, lineHeight: 1.2, color: bad ? '#c1121f' : INK }}>{num(t.price ?? 0)} 円</div>
        </Pop>
      </div>
    </div>
  );
};

/** Cookie の文字。base と違う文字だけ赤くする */
const Cookie: React.FC<{ v: string; base?: string; size?: number; on?: boolean }> = ({ v, base, size = 44, on = true }) => (
  <div style={{ fontFamily: mono, fontWeight: 800, fontSize: size, color: C.dim, whiteSpace: 'nowrap', fontVariantLigatures: 'none' }}>
    {[...v].map((c, i) => (base && on && base[i] !== c ? <span key={i} style={{ color: '#fff', background: C.red, borderRadius: 6 }}>{c}</span> : <span key={i}>{c}</span>))}
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Row gap={50}>
        <Page t={EX.honest} w={620} />
        <Pop d={at(0.46)}><div><Title size={40}>Cookie を</Title><Title size={56} color={C.gold}>1 文字</Title><Title size={90} color={C.fire}>→</Title></div></Pop>
        <Pop d={at(0.68)}><Page t={WIN} w={620} /></Pop>
      </Row>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（店も 人も 架空。通信は していない）</Title>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Card style={{ ...wide, width: 1660 }}><Label>太郎さんが お店から もらった Cookie（暗号）</Label><Cookie v={EX.attack.cookie} size={48} /></Card>
      <Row gap={40}>
        <Pop d={at(0.27)}><Card color={C.line} style={col(540, 240)}><div style={{ fontSize: 90 }}>🔑</div><Title size={44}>鍵は <span style={{ color: C.gold }}>知らない</span></Title></Card></Pop>
        <Pop d={at(0.47)}><Card color={C.line} style={col(540, 240)}><div style={{ fontSize: 90 }}>🙈</div><Title size={44}>中身も <span style={{ color: C.gold }}>読めない</span></Title></Card></Pop>
        <Pop d={at(0.74)}><Card color={C.red} style={col(540, 240)}><div style={{ fontSize: 90 }}>✍️</div><Title size={44} color={C.red}>でも、書き換えられた</Title></Card></Pop>
      </Row>
      <Pop d={at(0.84)}><Sticker>CWE-649</Sticker></Pop>
    </Center>
  );
};

/** 中が見えない箱。右の外側に、つまみが 2 つ。open で中の数字を見せる。turn は十の位のつまみの回り（0〜9） */
const Box: React.FC<{ turn?: number; open?: boolean; seal?: 'ok' | 'torn'; w?: number }> = ({ turn = 0, open = false, seal, w = 560 }) => {
  const digit = String(Math.round(turn));
  const knob = (t: number, hot: boolean) => (
    <div style={{ width: 110, height: 110, borderRadius: 110, background: hot ? C.gold : '#cbd5e1', border: '8px solid #475569', boxSizing: 'border-box', transform: `rotate(${t * 36}deg)`, display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: 12, height: 42, background: '#1e293b', borderRadius: 6, marginTop: 4 }} />
    </div>
  );
  return (
    <div style={{ position: 'relative', width: w, height: 380 }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: w - 80, height: 380, background: open ? '#fff7ed' : '#7c4a1e', border: '14px solid #5b3413', borderRadius: 20, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingRight: seal ? 130 : 0, boxShadow: '0 24px 60px #0008' }}>
        {!seal && <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 32, color: open ? '#777' : '#fcd9b6' }}>{open ? '割引（%）' : '中は 見えない'}</div>}
        {open ? <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 170, lineHeight: 1.1, color: turn > 0 ? '#c1121f' : INK }}>{digit}5</div> : <div style={{ fontSize: 130, lineHeight: 1.3 }}>🔒</div>}
      </div>
      <div style={{ position: 'absolute', right: 0, top: 60, display: 'flex', flexDirection: 'column', gap: 40 }}>{knob(turn, true)}{knob(0, false)}</div>
      {seal && (
        <div style={{ position: 'absolute', left: w - 262, top: 128, width: 190, height: 82, transform: 'rotate(-6deg)', display: 'flex', fontFamily: sans, fontWeight: 900, fontSize: 48, color: '#fff' }}>
          <div style={{ flex: 1, background: C.red, textAlign: 'center', lineHeight: '82px', transform: seal === 'torn' ? 'translate(-12px, 16px) rotate(-14deg)' : undefined }}>封</div>
          <div style={{ flex: 1, background: C.red, textAlign: 'center', lineHeight: '82px', transform: seal === 'torn' ? 'translate(16px, -14px) rotate(12deg)' : undefined }}>印</div>
        </div>
      )}
    </div>
  );
};
const useTurn = (from: number, to: number) => interpolate(useCurrentFrame(), [from, to], [0, 9], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
const Who: React.FC<{ icon: string; text: string; color?: string }> = ({ icon, text, color = C.text }) => <div style={{ textAlign: 'center', width: 340 }}><div style={{ fontSize: 130, whiteSpace: 'nowrap' }}>{icon}</div><Title size={38} color={color}>{text}</Title></div>;

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={40}>
        <Who icon="🧑‍💼" text="お店" />
        <Pop d={at(0.12)}><Box /></Pop>
        <Pop d={at(0.42)}><Who icon="👨" text="太郎さんに 渡す" color="#7dd3fc" /></Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={54}>ふたは、<span style={{ color: C.gold }}>お店の 鍵 🔑 でしか 開かない</span></Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  const t = useTurn(at(0.46), at(0.64));
  return (
    <Center gap={40}>
      <Row gap={70}>
        <div><Title size={40}>外から 見ると</Title><div style={{ height: 16 }} /><Box turn={t} /></div>
        <Pop d={at(0.66)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.66)}><div><Title size={40}>箱の 中では</Title><div style={{ height: 16 }} /><Box turn={9} open /></div></Pop>
      </Row>
      <Pop d={at(0.7)}><Title size={52}>外の つまみと、中の 数字は <span style={{ color: C.red }}>つながっている</span></Title></Pop>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  const t = useTurn(at(0.12), at(0.3));
  return (
    <Center gap={40}>
      <Row gap={30}>
        <Who icon="👨🤏" text="見ないで 回す" color="#7dd3fc" />
        <Box turn={t} w={430} />
        <Pop d={at(0.56)}><Title size={80} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.56)}><Box turn={9} open w={430} /></Pop>
        <Pop d={at(0.68)}><Who icon="🧑‍💼🔑" text="「95% 引きですね」" /></Pop>
      </Row>
      <Pop d={at(0.74)}><Title size={54}>鍵で 開いたから、<span style={{ color: C.red }}>中身も 正しいと 思ってしまう</span></Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const line = (a: string, b: string, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={box(640)}><Title size={46}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={box(800)}><Title size={46}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={30}>
      {line('📦 中が見えない 箱', '暗号', at(0.02))}
      {line('🎛️ 外の つまみ', '暗号文の 1 文字', at(0.15))}
      <Pop d={at(0.38)}><Title size={50}>隠しただけで、<span style={{ color: C.red }}>書き換えを 確かめない</span></Title></Pop>
      <Pop d={at(0.7)}><Title size={76} color={C.red}>CWE-649</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [11], at: at(0.22) }, { lines: [16], at: at(0.5) }]} fontSize={27} width={1560} />
      <Pop d={at(0.76)}><Title size={46}>変えられていても、<span style={{ color: C.red }}>そのまま 元の文に 戻してしまう</span></Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [11], at: at(0.12) }, { lines: [16], at: at(0.62) }]} fontSize={27} width={1760} />
      <Pop d={at(0.42)}><Title size={46}>書き換えると、<span style={{ color: GREEN }}>印が 合わなくなる</span></Title></Pop>
    </Center>
  );
};

/** 1 か所ずつ試した記録。1 マスが 1 回。from から to フレームにかけて順に出す */
const Tries: React.FC<{ tries: Try[]; from?: number; to?: number; cols: number; w?: number; h?: number }> = ({ tries, from = 0, to = 1, cols, w = 180, h = 104 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${w}px)`, gap: 10, justifyContent: 'center' }}>
      {tries.map((t, i) => {
        const cheap = t.price !== null && t.price < (EX.honest.price ?? 0);
        const color = cheap ? C.red : t.price !== null ? C.gold : C.line;
        return (
          <div key={i} style={{ width: w, height: h, boxSizing: 'border-box', border: `3px solid ${color}`, background: cheap ? C.red : C.panel, borderRadius: 12, fontFamily: sans, fontWeight: 900, textAlign: 'center', opacity: f >= from + ((to - from) * i) / tries.length ? 1 : 0 }}>
            <div style={{ fontSize: h * 0.23, color: cheap ? '#fff' : C.dim, marginTop: h * 0.08 }}>{i + 1} 回目</div>
            <div style={{ fontSize: h * 0.33, color: cheap ? '#fff' : t.price !== null ? C.gold : C.dim }}>{t.price !== null ? `${num(t.price)}円` : 'エラー'}</div>
          </div>
        );
      })}
    </div>
  );
};
const Attack = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={46}>Cookie を 1 か所 変えて、開いてみた 結果（記録）</Title>
      <Tries tries={EX.attack.tries} from={at(0.16)} to={at(0.74)} cols={9} />
      <Pop d={at(0.8)}><Title size={64}>{EX.attack.tries.length} 回目で <span style={{ color: C.red }}>{num(WIN.price ?? 0)} 円</span></Title></Pop>
    </Center>
  );
};
const Diff = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const show = f >= at(0.32);
  const line = (label: string, t: string, hot: boolean) => (
    <Card color={hot ? C.red : C.line} style={box(800)}><Label>{label}</Label><div style={{ fontFamily: mono, fontWeight: 800, fontSize: 52, color: C.text }}>{t.slice(0, -2)}<span style={{ color: hot ? C.red : C.gold }}>{t.slice(-2)}</span></div></Card>
  );
  return (
    <Center gap={34}>
      <Card style={{ ...wide, width: 1700 }}>
        <Label>もらった Cookie（{EX.attack.cookie.length} 文字）</Label><Cookie v={EX.attack.cookie} size={50} />
        <div style={{ height: 24 }} />
        <Label>{EX.attack.tries.length} 回目に 送った Cookie</Label><Cookie v={WIN.cookie} base={EX.attack.cookie} on={show} size={50} />
      </Card>
      <Pop d={at(0.58)}><Row gap={40}>{line('お店が 元に 戻した文（もとは）', EX.honest.text ?? '', false)}{line('お店が 元に 戻した文（変えた後）', WIN.text ?? '', true)}</Row></Pop>
      <Pop d={at(0.78)}><Title size={54}>割引 5% → <span style={{ color: C.red }}>{WIN.off}%</span></Title></Pop>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={60}>暗号が 守るもの</Title>
      <Row gap={50}>
        <Pop d={at(0.12)}><Card color={GREEN} style={col(720, 370)}><div style={{ fontSize: 110 }}>🙈</div><Title size={52}>中身を 読まれない</Title><Title size={60} color={GREEN}>守れる</Title></Card></Pop>
        <Pop d={at(0.52)}><Card color={C.red} style={col(720, 370)}><div style={{ fontSize: 110 }}>✍️</div><Title size={52}>中身を 変えられない</Title><Title size={60} color={C.red}>これだけでは 守れない</Title></Card></Pop>
      </Row>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={48}>
      <Title size={58} color={C.gold}>CVE-2026-149853（2026 年 12 月 15 日 公表）</Title>
      <Pop d={at(0.42)}><Card color={C.fire} style={wide}><Label>Perl で Cookie を 扱うための 部品</Label><Title size={96}>Cookie</Title></Card></Pop>
      <Title size={30} color={C.dim}>CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Title>
    </Center>
  );
};
const Cause = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={40}>
        <Pop d={at(0.04)}><Card color={GREEN} style={col(700, 230)}><Title size={48}>Cookie を 暗号に する</Title><Title size={60} color={GREEN}>していた</Title></Card></Pop>
        <Pop d={at(0.28)}><Card color={C.red} style={col(700, 230)}><Title size={48}>書き換えを 確かめる</Title><Title size={60} color={C.red}>していなかった</Title></Card></Pop>
      </Row>
      <Pop d={at(0.56)}><Card color={C.fire} style={wide}><Label>鍵がなくても 変えられる おそれ</Label><Title size={64}>👤 役割　🔢 利用者の 番号</Title></Card></Pop>
    </Center>
  );
};
const Cvss = () => <CvssCard score="9.1" sev="Critical" source="CVSS 3.1（CISA-ADP）" at={useAt()} chips={[['PR:N', 'ログイン なしで できる'], ['C:H', '情報が 漏れる'], ['I:H', '書き換えられる']]} />;

const St4 = () => {
  const at = useAt();
  const t = useTurn(at(0.42), at(0.56));
  return (
    <Center gap={40}>
      <Row gap={50}>
        <Pop d={at(0.04)}><Box seal="ok" w={480} /></Pop>
        <Pop d={at(0.38)}><Title size={80} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.38)}><Box turn={t} seal={t > 1 ? 'torn' : 'ok'} w={480} /></Pop>
        <Pop d={at(0.76)}><Who icon="🙅" text="開けずに 断る" color={GREEN} /></Pop>
      </Row>
      <Pop d={at(0.12)}><Title size={54}>この 封の シールは、<span style={{ color: C.gold }}>お店だけが 作れる</span></Title></Pop>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={46}>直した後の 記録（{SO.attack.places} か所を 1 つずつ 変えた）</Title>
      <Tries tries={SO.attack.tries} from={at(0.16)} to={at(0.66)} cols={14} w={112} h={92} />
      <Pop d={at(0.72)}><Row gap={50}><Title size={64} color={GREEN}>断った {SO.attack.tries.filter((t) => t.status === 400).length} / {SO.attack.tries.length} 回</Title><Title size={44} color={C.dim}>もらったままなら {num(SO.honest.price ?? 0)} 円</Title></Row></Pop>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.06)}><Card color={GREEN} style={wide}><Title size={50}>🔏 <span style={{ color: GREEN }}>書き換えに 気づける 暗号</span>を 使う</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>認証付き暗号（AES-GCM など）。自分で 作らず、実績のある ライブラリで</Title></Card></Pop>
      <Pop d={at(0.5)}><Card color={GREEN} style={wide}><Title size={50}>🏪 大事な値は <span style={{ color: GREEN }}>お店の側に 置く</span></Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>Cookie に 入れるのは、推測できない 番号だけ</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.1)}><Title size={64}>暗号は、<span style={{ color: C.gold }}>読まれない</span> ための もの</Title></Pop>
      <Pop d={at(0.5)}><Title size={64}><span style={{ color: GREEN }}>変えられていないか</span>は、別に 確かめる</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-649', '暗号だけで、書き換えを 確かめない'], ['OWASP Top 10:2025 A08', 'データの 完全性の 不備（近い 項目）'], ['ASVS V11.3.3', '暗号化した データの 改ざんを 防ぐ']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(700, 110), padding: '24px 30px' };
  return (
    <Center gap={20}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>鍵の 長さを 2 倍に。これで 守れる？</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.3) }]} fontSize={24} width={1400} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.68)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　守れる</Title></Card></Pop>
        <Pop d={at(0.78)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　守れない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const last = HALF.attack.tries[HALF.attack.tries.length - 1];
  return (
    <Center gap={30}>
      <Title size={64} color={GREEN}>B　守れない</Title>
      <Pop d={at(0.14)}><Title size={48}>鍵を 破ったのではなく、<span style={{ color: C.gold }}>外の つまみを 回しただけ</span></Title></Pop>
      <Pop d={at(0.42)}><Tries tries={HALF.attack.tries} cols={9} w={160} h={84} /></Pop>
      <Pop d={at(0.62)}><Title size={56}>鍵を 長くしても {HALF.attack.tries.length} 回目で <span style={{ color: C.red }}>{num(last.price ?? 0)} 円</span></Title></Pop>
      <Title size={28} color={C.dim}>惜しい 直し方（halfway.py）を 動かした 記録</Title>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="つまみの付いた、中が見えない箱" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab99_flip_cookie" />,
  code: Code,
  attack: Attack,
  diff: Diff,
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
  outro: () => <OutroCard lab="lab99_flip_cookie" at={useAt()} />,
};
