import { interpolate, useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab121.json';


const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const INK = '#222';
const num = (n: number) => n.toLocaleString('en-US');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;
const useCount = (from: number, to: number, a: number, b: number) => Math.round(interpolate(useCurrentFrame(), [from, Math.max(from + 1, to)], [a, b], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][] }> = ({ items }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 60, marginBottom: 24 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={44} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** お店。auto は、係の代わりに返事をするプログラム */
const Shop: React.FC<{ icon: string; name: string; sub?: string; color?: string; w?: number }> = ({ icon, name, sub, color = '#cbd5e1', w = 330 }) => (
  <div style={{ width: w, background: '#fff', border: `6px solid ${color}`, borderRadius: 24, boxSizing: 'border-box', overflow: 'hidden', textAlign: 'center', fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 18px 50px #0009' }}>
    <div style={{ height: 26, background: 'repeating-linear-gradient(90deg, #ef4444 0 33px, #fff 33px 66px)' }} />
    <div style={{ fontSize: w * 0.32, lineHeight: 1.25 }}>{icon}</div>
    <div style={{ fontSize: 38, paddingBottom: sub ? 4 : 16 }}>{name}</div>
    {sub ? <div style={{ fontSize: 26, color: '#64748b', paddingBottom: 14 }}>{sub}</div> : null}
  </div>
);
/** 2 つのお店の間を、封筒が行ったり来たりする道。from から動き、to で止まる */
const Lane: React.FC<{ from?: number; to?: number; w?: number; period?: number }> = ({ from = 0, to = 1e9, w = 620, period = 26 }) => {
  const f = useCurrentFrame();
  const on = f >= from && f < to;
  const t = ((f - from) % period) / period;
  const mail = (x: number, up: boolean) => <span style={{ position: 'absolute', left: x * (w - 80), top: up ? 0 : 110, fontSize: 70, opacity: on ? 1 : 0 }}>✉️</span>;
  return (
    <div style={{ position: 'relative', width: w, height: 200 }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 84, height: 5, background: C.line }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 194, height: 5, background: C.line }} />
      {mail(t, true)}
      {mail(1 - t, false)}
    </div>
  );
};
/** 22:00 から数えた時計。k は 0〜1（22:00〜3:33） */
const clockAt = (k: number) => {
  const m = Math.floor(22 * 60 + k * (5 * 60 + 33)) % 1440;
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
};
const useK = (a: number, b: number) => interpolate(useCurrentFrame(), [a, Math.max(a + 1, b)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

/** 店先の人形。say のふきだしが、turn の番のときだけ出る */
const Doll: React.FC<{ say?: string; on?: boolean; tag?: boolean; shop: string }> = ({ say = 'いらっしゃいませ', on, tag, shop }) => (
  <div style={{ width: 420, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
    <div style={{ opacity: on ? 1 : 0, background: '#fff', color: INK, borderRadius: 24, padding: '12px 24px', fontFamily: sans, fontWeight: 900, fontSize: 38, whiteSpace: 'nowrap' }}>{say}</div>
    <div style={{ fontSize: 190, lineHeight: 1.1, transform: `rotate(${on ? -6 : 0}deg)` }}>🤖</div>
    {tag ? <div style={{ background: C.gold, color: '#111', borderRadius: 10, padding: '4px 22px', fontFamily: sans, fontWeight: 900, fontSize: 36 }}>人形です</div> : null}
    <Title size={36} color={C.dim}>{shop}</Title>
  </div>
);

const Hook = () => {
  const at = useAt();
  const k = useK(at(0.42), at(0.86));
  return (
    <Center gap={30}>
      <Title size={64} color={C.gold}>🕙 {clockAt(k)}</Title>
      <Row gap={30}>
        <Pop><Shop icon="🎂" name="ケーキ屋さん" sub="自動返信" /></Pop>
        <Lane from={at(0.3)} period={16} />
        <Pop><Shop icon="💐" name="花屋さん" sub="自動返信" /></Pop>
      </Row>
      <Title size={110} color={C.red}>{num(1 + Math.round(k * (BAD.delivered - 1)))} 通</Title>
      <Note>手元の テスト用アプリの 記録（お店も 人も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Pop><Card style={box(1300)}><Title size={54}>✍️ 書いていた 人　<span style={{ color: C.dim }}>→ いない</span></Title></Card></Pop>
      <Pop d={at(0.24)}><Title size={60}>🤖 自動返信　<span style={{ color: C.fire }}>⇄</span>　自動返信 🤖</Title></Pop>
      <Pop d={at(0.56)}><Card color={C.red} style={box(1300)}><Title size={54}>朝の 予約 {REC.customers} 人　<span style={{ color: C.red }}>確認メール {BAD.confirmed} 通</span></Title></Card></Pop>
      <Pop d={at(0.75)}><Sticker>CWE-835</Sticker></Pop>
    </Center>
  );
};

const St1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={34}>
      <Title size={46} color={C.dim}>声を かけると、返事を する 人形</Title>
      <Row gap={140}>
        <Doll on={f >= at(0.3) && f < at(0.78)} shop="🎂 ケーキ屋さんの 店先" />
        <Pop d={at(0.12)}><Title size={190}>👩</Title><Title size={40}>「こんばんは」</Title></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={56} color={GREEN}>1 回 返して、おしまい</Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const from = at(0.5);
  const turn = f < from ? -1 : Math.floor((f - from) / 20);
  return (
    <Center gap={34}>
      <Row gap={90}>
        <Doll on={turn >= 0 && turn % 2 === 0} shop="🎂 ケーキ屋さん" />
        <div style={{ width: 380, textAlign: 'center' }}>
          {f >= at(0.27) && f < from ? <Pop d={at(0.27)}><Title size={130}>🚶</Title><Title size={40}>「こんばんは」</Title></Pop> : null}
          {turn >= 0 ? <><Title size={44} color={C.dim}>返事の 回数</Title><Title size={130} color={C.red}>{turn + 1}</Title></> : null}
        </div>
        <Pop d={at(0.06)}><Doll on={turn > 0 && turn % 2 === 1} shop="💐 向かいの 花屋さん" /></Pop>
      </Row>
      <Pop d={at(0.78)}><Title size={56} color={C.red}>だれも いないのに、終わらない</Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={40}><Card style={box(700)}><Title size={46}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(820)}><Title size={46}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={34}>
      {row('🤖 店先の 人形', 'メールの 自動返信', 0)}
      {row('🚶 1 回の「こんばんは」', '最初の 1 通の メール', at(0.2))}
      <Pop d={at(0.5)}><Title size={72} color={C.red}>CWE-835</Title></Pop>
      <Pop d={at(0.56)}><Title size={36} color={C.dim}>終わる 条件に、たどり着けない くり返し（無限ループ）</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.14) }, { lines: [12], at: at(0.52) }]} fontSize={34} width={1700} />
      <Caps items={[[at(0.15), '9　届いた メールの 差出人に、返事を する', C.red], [at(0.53), '12　送る', GREEN], [at(0.68), '相手が 人か、プログラムかは、見ていない', C.gold]]} />
    </Center>
  );
};
const SUBJECT: Record<string, string> = { [REC.cake]: '🎂 ケーキ屋さん', [REC.flower]: '💐 花屋さん' };
const MailRow: React.FC<{ r: { at: string; from: string; subject: string }; fake?: boolean; w?: number }> = ({ r, fake, w = 1560 }) => (
  <Card color={fake ? C.red : r.from === REC.cake ? C.gold : '#f472b6'} style={{ width: w, boxSizing: 'border-box', padding: '13px 32px', display: 'flex', alignItems: 'center', gap: 34 }}>
    <Mono size={36} color={C.dim}>{r.at}</Mono>
    <div style={{ width: 420, flexShrink: 0, fontFamily: sans, fontWeight: 900, fontSize: 38, color: C.text }}>{fake ? '🥷 花屋さんを 名乗る' : SUBJECT[r.from]}</div>
    <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 36, color: C.text }}>{r.subject}</div>
  </Card>
);
const Start = () => {
  const at = useAt();
  const ds = [0.08, 0.46, 0.66, 0.8, 0.87, 0.94];
  return (
    <Center gap={14}>
      <Title size={44} color={C.dim}>届いた メールの 記録（差出人と 件名）</Title>
      {BAD.first.map((r, i) => <Pop key={r.at} d={at(ds[i])}><MailRow r={r} fake={i === 0} /></Pop>)}
    </Center>
  );
};
const Night = () => {
  const at = useAt();
  const k = useK(at(0.04), at(0.44));
  const sent = Math.round(k * BAD.cakeSent);
  return (
    <Center gap={30}>
      <Row gap={70}>
        <Title size={90} color={C.gold}>🕙 {clockAt(k)}</Title>
        <Card style={box(560)}><Title size={44}>1 時間で {num(BAD.oneHour)} 通</Title></Card>
      </Row>
      <Title size={46}>ケーキ屋さんが 送った 自動返信</Title>
      <div style={{ width: 1500, height: 90, background: C.panel, border: `4px solid ${C.line}`, borderRadius: 20, overflow: 'hidden' }}><div style={{ width: `${k * 100}%`, height: '100%', background: k >= 1 ? '#dc2626' : C.fire }} /></div>
      <Title size={80} color={k >= 1 ? C.red : C.text}>{num(sent)} / {num(REC.limit)} 通</Title>
      <Pop d={at(0.72)}><Title size={50} color={C.red}>⛔ 止まったのは、1 日の 上限に 当たったから</Title></Pop>
      <Note>1 通が 届く 時間（1 秒）と 上限は、この 演習で 決めた 値</Note>
    </Center>
  );
};
/** 予約した 60 人（1 マスが 1 人） */
const People: React.FC<{ done: number; ok?: boolean }> = ({ done, ok }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(20, 64px)', gap: 10 }}>
    {Array.from({ length: REC.customers }, (_, k) => (
      <div key={k} style={{ height: 64, borderRadius: 12, background: k < done ? (ok ? '#15803d' : '#7f1d1d') : '#334155', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36 }}>{k < done ? (ok ? '✉️' : '❌') : '👤'}</div>
    ))}
  </div>
);
const Morning = () => {
  const at = useAt();
  const done = useCount(at(0.28), at(0.52), 0, REC.customers);
  return (
    <Center gap={34}>
      <Title size={60} color={C.gold}>🌅 8:00　🎂 予約 {REC.customers} 人</Title>
      <People done={done} />
      <Pop d={at(0.42)}><Title size={64} color={C.red}>送れた 確認メール　{BAD.confirmed} 通</Title></Pop>
      <Pop d={at(0.62)}><Card color={C.red} style={box(1240)}><Title size={46}>📥 受信箱　自動返信などで {num(BAD.cakeReceived)} 通</Title></Card></Pop>
    </Center>
  );
};

const Argo = () => {
  const at = useAt();
  return (
    <>
      <div style={{ position: 'absolute', top: 88, left: 0, right: 0 }}><Title size={48} color={C.gold}>CVE-2002-1005　ArGoSoft Mail Server（1.8.1.7 以前）</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>自動返信を 使ったまま、自分に 転送すると、無限ループに なる</Title></div>
      <CvssCard score="5.0" sev="Medium" source="NVD CVSS 2.0" at={at} chips={[['AV:N', 'ネット越しに 届く'], ['AC:L', 'むずかしい 条件は 無い'], ['A:P', '動きが 悪くなる']]} />
      <div style={{ position: 'absolute', bottom: 290, left: 0, right: 0 }}><Note>CISA の「悪用が 確認された 弱点」の 一覧には 無い（2026 年 12 月 26 日 時点）</Note></div>
    </>
  );
};
const LoopDos = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={48} color={C.gold}>CVE-2024-2169　Loop DoS（2024 年 3 月 公表）</Title>
      <Row gap={30}>
        <Card style={col(300, 220)}><Title size={90}>🖥️</Title><Title size={36}>サーバー A</Title></Card>
        <Lane from={at(0.2)} w={560} period={18} />
        <Card style={col(300, 220)}><Title size={90}>🖥️</Title><Title size={36}>サーバー B</Title></Card>
      </Row>
      <Pop d={at(0.52)}><Title size={50} color={C.red}>始めた 本人にも、止められない</Title></Pop>
      <Row gap={40}>
        <Pop d={at(0.7)}><Card color={C.red} style={box(680)}><Title size={46}>影響 およそ <span style={{ color: C.red }}>30 万台</span></Title></Card></Pop>
        <Pop d={at(0.78)}><Card color={C.fire} style={box(680)}><Title size={46}>CVSS 3.1　<span style={{ color: C.fire }}>7.5</span></Title></Card></Pop>
      </Row>
      <Note>台数は 発見した CISPA（ドイツの 研究所）の 推定。分類は CWE-406、採点は CISA</Note>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={120}><Doll tag shop="🎂 ケーキ屋さん" /><Doll tag shop="💐 花屋さん" /></Row>
      <Row gap={40}>
        <Pop d={at(0.26)}><Card color={GREEN} style={col(780, 150)}><Title size={42}>① 名札の ある 相手には 返さない</Title></Card></Pop>
        <Pop d={at(0.72)}><Card color={GREEN} style={col(780, 150)}><Title size={42}>② 同じ 相手には、1 日 1 回だけ</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <CodePanel snippet={K.FIX} maxLines={13} steps={[{ lines: [], at: 0 }, { lines: [7, 8], at: at(0.12) }, { lines: [9, 10], at: at(0.42) }, { lines: [12], at: at(0.7) }]} fontSize={27} width={1700} />
      <Caps items={[[at(0.13), '7　自動返信の 印が あれば、返事を しない', GREEN], [at(0.43), '9　同じ 相手には、1 日 1 通まで', GREEN], [at(0.71), '12　自分の 返事にも、印を 付ける', GREEN]]} />
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  const done = useCount(at(0.72), at(0.9), 0, OK.confirmed);
  const ds = [0.04, 0.3, 0.38];
  return (
    <Center gap={16}>
      {OK.first.map((r, i) => <Pop key={r.at} d={at(ds[i])}><MailRow r={r} fake={i === 0} /></Pop>)}
      <Pop d={at(0.5)}><Title size={48} color={GREEN}>🤫 2 通目は 返さない。やり取りは 3 通で おしまい</Title></Pop>
      <div style={{ height: 6 }} />
      <People done={done} ok />
      <Title size={46} color={GREEN}>朝の 確認メール　{done} / {REC.customers} 通</Title>
    </Center>
  );
};
const Check = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={36}>
        {([['✉️', '自動返信'], ['💬', 'チャットの ボット'], ['🔔', 'システムの 通知']] as const).map(([i, t], n) => <Pop key={t} d={at(0.04 + n * 0.15)}><Card style={col(500, 230)}><Title size={90}>{i}</Title><Title size={42}>{t}</Title></Card></Pop>)}
      </Row>
      <Pop d={at(0.52)}><Title size={62} color={C.gold}>「相手も 自動だったら？」</Title></Pop>
      <Pop d={at(0.76)}><Title size={56} color={GREEN}>回数の 上限を 決めておく</Title></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><Title size={64}>自動返信は、相手も 自動だと 終わらない</Title></Pop>
      <Pop d={at(0.56)}><Title size={84} color={C.gold}>印を 見て、回数で 止める</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-835', '終わる 条件に たどり着けない くり返し'], ['ASVS V2.4.1', '呼ばれすぎて 上限を 使い切るのを 防ぐ'], ['RFC 3834', '自動返信の 決まり（Auto-Submitted）']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(620, 88), padding: '12px 30px' };
  return (
    <Center gap={20}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={46}>件名に「自動返信」とあれば、返事を しない</Title></Row>
      <Pop d={at(0.04)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [7, 8], at: at(0.14) }]} fontSize={22} width={1300} /></Pop>
      <Pop d={at(0.48)}><Title size={46}>花屋さんとの やり取りは、<span style={{ color: C.gold }}>止まる？</span></Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.68)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　止まる</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　止まらない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Title size={62} color={C.red}>B　止まらない</Title>
      <Pop d={at(0.14)}><MailRow r={HALF.first[2]} /></Pop>
      <Pop d={at(0.36)}><Title size={46} color={C.dim}>「自動返信」とは、書いていない</Title></Pop>
      <Pop d={at(0.58)}><Card color={C.red} style={box(1300)}><Title size={50} color={C.red}>{HALF.stopped} に、また {num(HALF.cakeSent)} 通の 上限</Title></Card></Pop>
      <Pop d={at(0.76)}><Title size={56} color={GREEN}>件名に 頼らず、回数で 止める</Title></Pop>
      <Note>halfway.py を 手元で 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="あいさつを返す 2 体の人形" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab121_reply_forever" />,
  code: Code,
  start: Start,
  night: Night,
  morning: Morning,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  argo: Argo,
  loop: LoopDos,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st3: St3,
  fix: Fix,
  fixRec: FixRec,
  check: Check,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab121_reply_forever" at={useAt()} />,
};
