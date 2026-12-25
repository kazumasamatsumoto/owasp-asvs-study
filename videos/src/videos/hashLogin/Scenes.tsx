import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab97.json';

type Try = { typed: string; login: boolean; before: number; after: number };
type Run = { honest: Try; wrong: Try; attack: Try; everyone: { members: number; logins: number; taken: number } };
const EX = REC.exercise as Run;
const HALF = REC.halfway as Run;
const SO = REC.solution as Run;
const INK = '#222';
const BAD = '#c1121f';
const JUICE = '#e8703a';
const num = (n: number) => n.toLocaleString('en-US');
const man = (n: number) => `${num(Math.floor(n / 10000))} 万 ${num(n % 10000)} 円`;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const wide = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });

/** アプリのログイン画面。typed は、パスワードの欄に入れた文字 */
const Phone: React.FC<{ typed: string; d?: number; w?: number; size?: number; note?: string }> = ({ typed, d = 0, w = 860, size = 34, note }) => (
  <div style={{ width: w, background: '#fff', borderRadius: 28, overflow: 'hidden', boxShadow: '0 24px 60px #0008', fontFamily: sans, fontWeight: 900, color: INK }}>
    <div style={{ background: BAD, color: '#fff', fontSize: 40, padding: '14px 0', textAlign: 'center' }}>🧧 こづち貯金</div>
    <div style={{ padding: '22px 36px 30px' }}>
      <div style={{ fontSize: 28, color: '#777' }}>名前</div>
      <div style={{ fontSize: 38, border: '3px solid #bbb', borderRadius: 12, padding: '8px 18px' }}>花子</div>
      <div style={{ fontSize: 28, color: '#777', marginTop: 16 }}>パスワード{note ? `（${note}）` : ''}</div>
      <div style={{ border: `4px solid ${BAD}`, borderRadius: 12, padding: '10px 18px', minHeight: size * 2.8, boxSizing: 'border-box' }}>
        <Pop d={d}><div style={{ fontFamily: mono, fontSize: size, lineHeight: 1.35, wordBreak: 'break-all', fontVariantLigatures: 'none' }}>{typed}</div></Pop>
      </div>
    </div>
  </div>
);

const Hook = () => {
  const at = useAt();
  const r = EX.attack;
  return (
    <Center gap={30}>
      <Row gap={50}>
        <Phone typed={r.typed} />
        <Card color={C.red} style={box(700)}>
          <Label>花子さんの お年玉</Label>
          <Title size={76}>{num(r.before)} 円</Title>
          <Pop d={at(0.3)}><Title size={56} color={C.fire}>↓</Title></Pop>
          <Pop d={at(0.34)}><Title size={130} color={C.red}>{num(r.after)} 円</Title></Pop>
        </Card>
      </Row>
      <Pop d={at(0.6)}><Title size={54}>犯人は パスワードを <span style={{ color: C.gold }}>今も 知らない</span></Title></Pop>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（アプリも 人も 架空。通信は していない）</Title>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop d={at(0.02)}><Card color={C.gold} style={wide}><Label>もれた 名簿の 控え：花子さんの 行</Label><Mono size={34} color={C.gold}>{EX.attack.typed}</Mono></Card></Pop>
      <Row gap={30}>
        <Pop d={at(0.3)}><Card style={box(560)}><Label>パスワード</Label><Title size={60}>🔑 ？？？</Title></Card></Pop>
        <Pop d={at(0.36)}><div style={{ textAlign: 'center' }}><Title size={50} color={GREEN}>作れる →</Title><Title size={50} color={C.red}>← 戻せない</Title></div></Pop>
        <Pop d={at(0.3)}><Card color={C.gold} style={box(560)}><Label>ハッシュ</Label><Title size={60} color={C.gold}>478788…</Title></Card></Pop>
      </Row>
      <Pop d={at(0.78)}><Row gap={40}><Title size={54}>なのに <span style={{ color: C.red }}>ハッシュで 入れた</span></Title><Sticker>CWE-836</Sticker></Row></Pop>
    </Center>
  );
};

/** コップのジュース */
const Glass: React.FC<{ color?: string; size?: number }> = ({ color = JUICE, size = 150 }) => (
  <svg width={size} height={size * 1.25} viewBox="0 0 100 125">
    <path d="M12 6 L88 6 L78 119 L22 119 Z" fill="#ffffff22" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
    <path d="M17 34 L83 34 L76 114 L24 114 Z" fill={color} />
  </svg>
);
const St1 = () => {
  const at = useAt();
  const step = (d: number, head: string, body: React.ReactNode, foot: string) => (
    <Pop d={d}><Card style={{ ...box(460, 440), display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center' }}><Title size={40} color={C.gold}>{head}</Title>{body}<Title size={38}>{foot}</Title></Card></Pop>
  );
  return (
    <Center gap={30}>
      <Row gap={30}>
        {step(at(0.14), '① 果物を 渡す', <div style={{ fontSize: 100 }}>🍊🍓🍌</div>, '自分だけが 知る')}
        <Pop d={at(0.56)}><Title size={70} color={C.fire}>→</Title></Pop>
        {step(at(0.58), '② ミキサー', <Glass />, '受付が 作る')}
        <Pop d={at(0.76)}><Title size={70} color={C.fire}>＝</Title></Pop>
        {step(at(0.78), '③ 棚の 見本', <Glass />, '色が 同じなら 通す')}
      </Row>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={70}>
        <div style={{ textAlign: 'center' }}><Glass size={200} /><Title size={44}>盗まれた 見本</Title></div>
        <Pop d={at(0.36)}><Title size={130} color={C.red}>✘→</Title></Pop>
        <Pop d={at(0.36)}><div style={{ textAlign: 'center' }}><div style={{ fontSize: 150 }}>🍊🍓🍌</div><Title size={44}>元の 果物</Title></div></Pop>
      </Row>
      <Pop d={at(0.7)}><Title size={56}>果物は 分からない ＝ <span style={{ color: GREEN }}>安心な はず</span></Title></Pop>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop d={at(0.12)}><Title size={56} color={C.gold}>「もう ジュースに してきました」</Title></Pop>
      <Row gap={60}>
        <Pop d={at(0.18)}><Card color={C.red} style={{ ...box(520, 400), display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 14 }}><Glass /><Title size={42}>盗んだ 見本</Title></Card></Pop>
        <Pop d={at(0.46)}><Title size={100} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.5)}><Card color={GREEN} style={{ ...box(620, 400), display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 14 }}><div style={{ fontSize: 110 }}>🙆</div><Title size={50} color={GREEN}>色が 同じ。どうぞ</Title></Card></Pop>
      </Row>
      <Pop d={at(0.78)}><Title size={54}>果物を 知らなくても <span style={{ color: C.red }}>入れる</span></Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const line = (a: string, b: string, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={box(560)}><Title size={48}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={box(860)}><Title size={48}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={32}>
      {line('🍊🍓🍌 果物', '🔑 パスワード', at(0.02))}
      {line('🥤 ジュース', '🔢 ハッシュ', at(0.18))}
      <Pop d={at(0.36)}><Title size={50}>ハッシュを パスワードの 代わりに 受け取ってしまう</Title></Pop>
      <Pop d={at(0.7)}><Title size={70} color={C.red}>CWE-836</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={16}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [14], at: at(0.2) }, { lines: [12, 13], at: at(0.56) }]} fontSize={34} width={1760} />
      <Pop d={at(0.8)}><Title size={42}>届いた 文字を <span style={{ color: C.red }}>そのままでも 比べている</span></Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return <Center><CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [15, 16], at: at(0.26) }, { lines: [8, 9, 10], at: at(0.62) }]} fontSize={38} width={1780} /></Center>;
};

const Attack = () => {
  const at = useAt();
  const r = EX.attack;
  return (
    <Center>
      <Row gap={50}>
        <Phone typed={r.typed} d={at(0.2)} note={`${r.typed.length} 文字`} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 30, alignItems: 'center' }}>
          <Pop d={at(0.55)}><Card color={C.red} style={box(700)}><Label>ログイン（記録）</Label><Title size={70} color={C.red}>{r.login ? '成功' : '失敗'}</Title></Card></Pop>
          <Pop d={at(0.7)}><Card color={C.red} style={box(700)}><Label>残高（記録）</Label><Title size={64}>{num(r.before)} 円 <span style={{ color: C.fire }}>→</span> <span style={{ color: C.red }}>{num(r.after)} 円</span></Title></Card></Pop>
        </div>
      </Row>
    </Center>
  );
};
/** 会員 1 人を 1 つの点にした一覧 */
const Dots: React.FC<{ n: number; color: string }> = ({ n, color }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(52, 22px)', gap: 6, justifyContent: 'center' }}>
    {Array.from({ length: n }, (_, i) => <div key={i} style={{ width: 22, height: 22, borderRadius: 11, background: color }} />)}
  </div>
);
const All = () => {
  const at = useAt();
  const r = EX.everyone;
  return (
    <Center gap={34}>
      <Pop d={at(0.02)}><Card color={C.red} style={{ ...wide, width: 1620 }}><Label>● ＝ 控えに あった 会員 1 人（赤は 入れた 人。記録）</Label><Dots n={r.logins} color={C.red} /></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.24)}><Card color={C.red} style={box(700)}><Label>入れた 人</Label><Title size={76} color={C.red}>{r.logins} / {r.members} 人</Title></Card></Pop>
        <Pop d={at(0.44)}><Card color={C.red} style={box(880)}><Label>引き出された お金</Label><Title size={72} color={C.red}>{man(r.taken)}</Title></Card></Pop>
      </Row>
      <Pop d={at(0.74)}><Title size={46}>パスワードを 当てた 回数：<span style={{ color: C.gold }}>0 回</span></Title></Pop>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop d={at(0.02)}><Card color={GREEN} style={wide}><Label>花子さんの パスワード（{EX.honest.typed.length} 文字）</Label><Mono size={56} color={GREEN}>{EX.honest.typed}</Mono><div style={{ height: 8 }} /><Title size={42}>長くて 当てられない</Title></Card></Pop>
      <Pop d={at(0.54)}><Card color={C.red} style={wide}><Label>でも、これでも 通る</Label><Mono size={34} color={C.red}>{EX.attack.typed}</Mono><div style={{ height: 8 }} /><Title size={42}>ハッシュが もう 1 本の 鍵に なっている</Title></Card></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={48}>
      <Title size={58} color={C.gold}>CVE-2026-145676（番号の公表：2026 年 12 月 6 日）</Title>
      <Pop d={at(0.38)}><Card color={C.fire} style={wide}><Label>いろいろな 会社の AI を 1 つの 窓口で 使うための ソフト</Label><Title size={96}>LiteLLM</Title></Card></Pop>
      <Pop d={at(0.6)}><Title size={44}>ログインの 入り口が、ハッシュを <span style={{ color: C.red }}>パスワードとして 受け付けた</span></Title></Pop>
    </Center>
  );
};
const Cause = () => {
  const at = useAt();
  const b = (no: string, a: string, c: string, color: string) => <Card color={color} style={{ ...box(720, 330), display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}><Title size={44} color={color}>{no}</Title><Title size={46}>{a}</Title><Title size={46} color={color}>{c}</Title></Card>;
  return (
    <Center gap={38}>
      <Title size={44}>開発元の 発表から</Title>
      <Row gap={30}>
        <Pop d={at(0.04)}>{b('① のぞく', 'API の 返事に', 'ほかの人の ハッシュ', C.gold)}</Pop>
        <Pop d={at(0.42)}><Title size={80} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.44)}>{b('② 送る', 'ハッシュを そのまま', 'パスワードの 欄に', C.red)}</Pop>
      </Row>
      <Pop d={at(0.8)}><Title size={52}>通信は <span style={{ color: C.red }}>3 回だけ</span></Title></Pop>
      <Pop d={at(0.84)}><Title size={28} color={C.dim}>この 弱点が 悪用されたという 発表は 見つかっていない（2026 年 12 月 26 日 時点）</Title></Pop>
    </Center>
  );
};
const Cvss = () => <CvssCard score="8.1" sev="High" source="CVSS 3.1（VulnCheck）" at={useAt()} chips={[['PR:L', 'ログインは 必要'], ['C:H', '情報が 漏れる'], ['I:H', '設定を 書き換えられる']]} />;

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={60}>
        <Pop d={at(0.04)}><Card color={GREEN} style={{ ...box(720, 400), display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 14 }}><div style={{ fontSize: 120 }}>🍊🍓🍌</div><Title size={48}>果物だけ 受け取る</Title><Title size={60} color={GREEN}>○</Title></Card></Pop>
        <Pop d={at(0.38)}><Card color={C.red} style={{ ...box(720, 400), display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 14 }}><Glass size={130} /><Title size={48}>持ってきた ジュース</Title><Title size={60} color={C.red}>✘</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={56}>ジュースは <span style={{ color: GREEN }}>必ず 自分の ミキサーで</span></Title></Pop>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  const w = { ...box(560, 440), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', gap: 18 };
  const b = (l: string, a: string, c: string, color: string) => <Card color={color} style={w}><Title size={38}>{l}</Title><Title size={84} color={color}>{a}</Title><Title size={42}>{c}</Title></Card>;
  return (
    <Center gap={36}>
      <Title size={44}>直した後の 記録</Title>
      <Row gap={30}>
        <Pop d={at(0.14)}>{b('ハッシュを 貼り付けた', SO.attack.login ? '成功' : '入れない', `残高 ${num(SO.attack.after)} 円の まま`, GREEN)}</Pop>
        <Pop d={at(0.4)}>{b('控えの 全員で 試した', `${SO.everyone.logins} / ${SO.everyone.members} 人`, `引き出された お金 ${num(SO.everyone.taken)} 円`, GREEN)}</Pop>
        <Pop d={at(0.62)}>{b('花子さん 本人', SO.honest.login ? '入れる' : '失敗', '自分の パスワードで', C.gold)}</Pop>
      </Row>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.08)}><Card color={GREEN} style={wide}><Title size={50}>🙈 ハッシュを 画面や API の 返事に <span style={{ color: GREEN }}>入れない</span></Title><div style={{ height: 8 }} /><Title size={38} color={C.dim}>本人にも、管理者にも 返さない</Title></Card></Pop>
      <Pop d={at(0.5)}><Card color={GREEN} style={wide}><Title size={50}>🔁 もれたら 全員の パスワードを <span style={{ color: GREEN }}>変えてもらう</span></Title><div style={{ height: 8 }} /><Title size={38} color={C.dim}>「ハッシュだから 大丈夫」と 言わない</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.1)}><div><Title size={64}>届いた 文字は 必ず サーバーで</Title><Title size={64} color={GREEN}>ハッシュに してから 比べる</Title></div></Pop>
      <Pop d={at(0.62)}><Title size={64}>ハッシュも <span style={{ color: C.gold }}>秘密として 守る</span></Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-836', 'ハッシュが パスワード代わりに なる'], ['OWASP Top 10:2025 A07', '認証の失敗（近い 項目）'], ['ASVS V11.4.2', 'パスワードは 専用の 関数で 保存']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(700, 140), padding: '14px 30px' };
  return (
    <Center gap={34}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>強い ハッシュに 替えた。守れる？</Title></Row>
      <Pop d={at(0.08)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [17], at: at(0.14) }, { lines: [14, 15], at: at(0.4) }]} fontSize={36} width={1600} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.72)}><Card style={w}><Label>A</Label><Title size={44}>守れる</Title></Card></Pop>
        <Pop d={at(0.82)}><Card style={w}><Label>B</Label><Title size={44}>守れない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const r = HALF.attack.typed;
  const row = (l: string, d: number, color: string) => (
    <Pop d={d}><Card color={color} style={wide}><Label>{l}</Label><Mono size={34} color={color}>{`${r.slice(0, 62)}…`}</Mono></Card></Pop>
  );
  return (
    <Center gap={26}>
      <Title size={64} color={GREEN}>B　守れない</Title>
      {row('名簿に 残した 強い ハッシュ（塩つき）', at(0.14), C.gold)}
      <Pop d={at(0.5)}><Title size={50} color={C.red}>＝ 同じ</Title></Pop>
      {row('貼り付けた 文字', at(0.36), C.red)}
      <Pop d={at(0.74)}><Title size={56} color={C.red}>{HALF.everyone.logins} / {HALF.everyone.members} 人とも 入れた（記録）</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="果物と、ジュースの受付" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab97_hash_login" />,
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
  outro: () => <OutroCard lab="lab97_hash_login" at={useAt()} />,
};
