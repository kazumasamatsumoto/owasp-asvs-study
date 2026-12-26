import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { interpolate, useCurrentFrame } from 'remotion';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab110.json';

const BAD = REC.exercise;
const OK = REC.solution;
const HALF = REC.halfway;
const INK = '#222';
const n = (x: number) => x.toLocaleString('en-US');
const tel = (p: string) => `${p.slice(0, 3)}-${p.slice(3, 7)}-${p.slice(7)}`;
const MASTER = BAD.tries[2].code;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;
const Who: React.FC<{ icon: string; children: React.ReactNode; w?: number }> = ({ icon, children, w = 380 }) => <div style={{ width: w, textAlign: 'center' }}><div style={{ fontSize: 150, lineHeight: 1.15 }}>{icon}</div><Title size={38}>{children}</Title></div>;

/** 商品券アプリのログイン画面。code の数字が from から 1 つずつ入る */
const Login: React.FC<{ from?: number; w?: number }> = ({ from = 0, w = 660 }) => {
  const f = useCurrentFrame();
  const k = Math.max(0, Math.min(6, Math.floor((f - from) / 5)));
  return (
    <div style={{ width: w, boxSizing: 'border-box', background: '#fff', borderRadius: 24, padding: '34px 44px', fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center', boxShadow: '0 18px 50px #0009' }}>
      <div style={{ fontSize: 44 }}>🎫 商店街の 商品券</div>
      <div style={{ margin: '24px 0', background: '#f1f5f9', border: '3px solid #cbd5e1', borderRadius: 12, padding: '14px 0', fontFamily: mono, fontSize: 40 }}>{tel(REC.hanako)}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        {MASTER.split('').map((c, i) => <div key={i} style={{ width: 82, height: 100, lineHeight: '94px', boxSizing: 'border-box', border: '3px solid #cbd5e1', borderRadius: 12, fontFamily: mono, fontSize: 60, color: '#b91c1c' }}>{i < k ? c : ''}</div>)}
      </div>
      <div style={{ background: '#2563eb', color: '#fff', borderRadius: 16, padding: '18px 0', fontSize: 42 }}>ログイン</div>
    </div>
  );
};
/** 商品券の残り。from から until で 0 まで減る */
const Ticket: React.FC<{ from: number; until: number }> = ({ from, until }) => {
  const f = useCurrentFrame();
  const y = Math.round(interpolate(f, [from, Math.max(from + 1, until)], [BAD.pay.before, BAD.pay.after], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  return (
    <div style={{ width: 720, boxSizing: 'border-box', background: '#fff7ed', border: '6px dashed #fb923c', borderRadius: 20, padding: '40px 44px', fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center', boxShadow: '0 18px 50px #0009' }}>
      <div style={{ fontSize: 44 }}>👩 花子さんの 商品券</div>
      <div style={{ fontSize: 36, color: '#78716c', marginTop: 26 }}>残り</div>
      <div style={{ fontSize: 116, lineHeight: 1.2, color: y ? '#166534' : '#b91c1c', whiteSpace: 'nowrap' }}>{n(y)} 円</div>
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Pop><Login from={at(0.1)} /></Pop>
        <Title size={80} color={C.fire}>→</Title>
        <Pop><Ticket from={at(0.02)} until={at(0.24)} /></Pop>
      </Row>
      <Pop d={at(0.42)}><Title size={54}>入れたのは、電話番号と <span style={{ color: C.red, fontFamily: mono }}>{MASTER}</span> だけ</Title></Pop>
      <Note>手元のテスト用アプリの記録（お店も 人も 番号も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={50}>
        <Card color={GREEN} style={col(760, 360)}><Title size={90}>📱</Title><Title size={44} color={GREEN}>本当に いるもの</Title><Title size={40}>SMS で 届く、6 桁の 番号</Title></Card>
        <Pop d={at(0.4)}><Card color={C.red} style={col(760, 360)}><Mono size={90} color={C.red}>{MASTER}</Mono><Title size={44} color={C.red}>消し忘れていたもの</Title><Title size={40}>作った 人の、テスト用の 番号</Title></Card></Pop>
      </Row>
      <Pop d={at(0.78)}><Sticker>CWE-489</Sticker></Pop>
    </Center>
  );
};

const Houses: React.FC<{ from: number; to: number; open: string }> = ({ from, to, open }) => {
  const f = useCurrentFrame();
  const k = Math.floor(interpolate(f, [from, Math.max(from + 1, to)], [0, 8], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  return <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 190px)', gap: 20 }}>{Array.from({ length: 8 }, (_, i) => <Card key={i} color={i < k ? open : C.line} style={{ ...box(190, 190), padding: '16px 0' }}><div style={{ fontSize: 80, lineHeight: 1.2 }}>🏠</div><Title size={32} color={i < k ? open : C.dim}>{i < k ? '開いた' : '—'}</Title></Card>)}</div>;
};
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={36}>
        <Who icon="👷" w={330}>大工さん・<br />電気屋さん</Who>
        <Go d={at(0.5)} />
        <Pop d={at(0.55)}><Who icon="🔑" w={330}>工事用の 鍵<br />1 本</Who></Pop>
        <Go d={at(0.6)} />
        <Houses from={at(0.6)} to={at(0.85)} open={C.gold} />
      </Row>
      <Pop d={at(0.75)}><Title size={50}>建てている 間は、<span style={{ color: C.gold }}>便利</span></Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={36}>
        <Who icon="😈" w={330}>住み始めた<br />後に</Who>
        <Go d={at(0.12)} />
        <Pop d={at(0.15)}><Who icon="🔑" w={330}>同じ<br />工事用の 鍵</Who></Pop>
        <Go d={at(0.6)} />
        <Houses from={at(0.65)} to={at(0.9)} open={C.red} />
      </Row>
      <Pop d={at(0.4)}><Title size={50}>玄関の 鍵を 良い物に しても、<span style={{ color: C.red }}>関係ない</span></Title></Pop>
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
      {line('🔑 工事用の 鍵', `テスト用の 番号 ${MASTER}`, at(0.02))}
      {line('🏠 引き渡し', '🚀 アプリの 公開', at(0.36))}
      <Pop d={at(0.62)}><Title size={64} color={C.red}>CWE-489</Title></Pop>
      <Pop d={at(0.68)}><Title size={36} color={C.dim}>デバッグや テストの ための コードが、動く まま 製品に 残っている</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.26) }, { lines: [5, 6], at: at(0.58) }]} fontSize={38} width={1720} />
      <Pop d={at(0.28)}><Title size={42} color={GREEN}>7　本当に 送った 番号か、確かめる</Title></Pop>
      <Pop d={at(0.6)}><Title size={42} color={C.red}>5　{MASTER} なら、確かめずに 通す</Title></Pop>
    </Center>
  );
};
const Tries = () => {
  const at = useAt();
  const when = [0.24, 0.5, 0.72];
  return (
    <Center gap={36}>
      <Title size={44}>花子さんの 電話番号（<span style={{ fontFamily: mono }}>{tel(REC.hanako)}</span>）で、ログイン</Title>
      {BAD.tries.map((t, i) => {
        const hit = t.status === 200;
        return (
          <Pop key={t.code} d={at(when[i])}>
            <Card color={hit ? C.red : C.line} style={{ width: 1400, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '200px 460px 220px 1fr', alignItems: 'center' }}>
              <Title size={38} color={C.dim}>{i + 1} 回目</Title>
              <Mono size={60} color={C.gold}>{t.code}</Mono>
              <Mono size={50} color={hit ? C.red : C.dim}>{String(t.status)}</Mono>
              <Title size={46} color={hit ? C.red : C.dim}>{hit ? '入れた' : 'だめ'}</Title>
            </Card>
          </Pop>
        );
      })}
      <Note>401 ＝ 断る　200 ＝ 成功（手元の アプリに 送った 記録）</Note>
    </Center>
  );
};
const Pay = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Pop><Ticket from={at(0.08)} until={at(0.3)} /></Pop>
        <Pop d={at(0.68)}><Card style={col(720, 340)}><Title size={90}>📱</Title><Title size={40} color={C.dim}>花子さんに 届いた SMS</Title><Title size={90} color={C.red}>{BAD.pay.sms} 通</Title></Card></Pop>
      </Row>
      <Pop d={at(0.75)}><Title size={50}>「番号を 送る」を 押していないので、<span style={{ color: C.red }}>気づけない</span></Title></Pop>
    </Center>
  );
};
const Everyone = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const k = Math.floor(interpolate(f, [at(0.1), at(0.55)], [0, BAD.all.in], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  return (
    <Center gap={40}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 120px)', gap: 14 }}>
        {Array.from({ length: REC.people }, (_, i) => <div key={i} style={{ height: 92, borderRadius: 14, background: C.panel, border: `3px solid ${i < k ? C.red : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50 }}>{i < k ? '🔓' : '🔒'}</div>)}
      </div>
      <Title size={52}>{REC.people} 人の うち、入れたのは <span style={{ color: C.red }}>{k} 人</span></Title>
      <Pop d={at(0.68)}><Title size={64}>商品券　合わせて <span style={{ color: C.red }}>{n(BAD.all.yen)} 円</span></Title></Pop>
    </Center>
  );
};
const Useless = () => {
  const at = useAt();
  const rule = (icon: string, t: string, d: number) => <Pop d={d}><Card color={GREEN} style={col(480, 260)}><Title size={80}>{icon}</Title><Title size={42} color={GREEN}>{t}</Title></Card></Pop>;
  return (
    <Center gap={50}>
      <Row gap={36}>
        {rule('⏱️', '5 分で 切れる', at(0.12))}
        {rule('✋', '間違いは 5 回まで', at(0.26))}
        {rule('1️⃣', '使えるのは 1 回', at(0.4))}
      </Row>
      <Pop d={at(0.76)}><Card color={C.red} style={box(1512)}><Title size={50}>🚪 その 前に、<span style={{ color: C.red }}>裏口</span>（5 行目）</Title></Card></Pop>
    </Center>
  );
};

const Abb = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={52} color={C.gold}>CVE-2025-53187（2025 年 8 月 NVD に 登録）</Title>
      <Pop d={at(0.3)}><Card color={C.fire} style={box(1500)}><Title size={60}>ABB ASPECT</Title><div style={{ height: 10 }} /><Title size={38} color={C.dim}>建物の 管理システム（3.08.04-s01 より 前）</Title></Card></Pop>
      <Row gap={30}>
        <Pop d={at(0.55)}><Card style={col(720, 190)}><Title size={40}>デバッグ用の コードが、<br /><span style={{ color: C.red }}>売り物の 版に 入っていた</span></Title></Card></Pop>
        <Go d={at(0.75)} />
        <Pop d={at(0.78)}><Card color={C.red} style={col(720, 190)}><Title size={40}>ログインの 確認を<br /><span style={{ color: C.red }}>通らずに 使えた</span></Title></Card></Pop>
      </Row>
      <Note>CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Note>
    </Center>
  );
};
const Cvss = () => <CvssCard score="9.8" sev="Critical" source="CVSS 3.1（ABB の採点）" at={useAt()} chips={[['PR:N', 'ログインは いらない'], ['C:H', '情報が 漏れる'], ['I:H', '書き換えられる']]} />;
const AppCase = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={52} color={C.gold}>ある スマホの アプリ（2026 年 8 月 NVD に 登録）</Title>
      <Row gap={40}>
        <Pop d={at(0.36)}><Card style={col(560, 320)}><Title size={90}>👩👨👵</Title><Title size={42}>だれでも、いつでも</Title></Card></Pop>
        <Go d={at(0.5)} />
        <Pop d={at(0.55)}><Card color={C.red} style={col(760, 320)}><Title size={40} color={C.dim}>ログインの 番号</Title><Mono size={130} color={C.red}>0000</Mono></Card></Pop>
      </Row>
      <Note>直したと いう 発表を 確かめられていないので、アプリの 名前は 出さない</Note>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={40}>
        <Pop d={at(0.05)}><Card color={GREEN} style={col(620, 340)}><Title size={100}>👩🔑</Title><Title size={42} color={GREEN}>住む 人が、<br />自分の 鍵を 差す</Title></Card></Pop>
        <Go d={at(0.26)} />
        <Pop d={at(0.28)}><Card color={GREEN} style={col(620, 340)}><Title size={100}>👷🚫</Title><Title size={42} color={GREEN}>工事用の 鍵は、<br />もう 回らない</Title></Card></Pop>
      </Row>
      <Pop d={at(0.66)}><Title size={54}>アプリでも、公開の 前に <span style={{ color: GREEN }}>鍵穴ごと 無くす</span></Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.14) }, { lines: [10], at: at(0.5) }]} fontSize={36} width={1640} />
      <Pop d={at(0.16)}><Title size={42} color={GREEN}>5　本当に 送った 番号だけ</Title></Pop>
      <Pop d={at(0.52)}><Title size={42} color={GREEN}>10　テストは、送ったことに した SMS を 読む</Title></Pop>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  const c = (icon: string, t: React.ReactNode, v: React.ReactNode, sub: string, d: number) => <Pop d={d}><Card color={GREEN} style={col(530, 440)}><Title size={90}>{icon}</Title><Title size={38}>{t}</Title><Title size={90} color={GREEN}>{v}</Title><Title size={32} color={C.dim}>{sub}</Title></Card></Pop>;
  return (
    <Center gap={44}>
      <Row gap={36}>
        {c('😈', <span style={{ fontFamily: mono }}>{MASTER}</span>, <span style={{ fontFamily: mono }}>{OK.tries[2].status}</span>, '断られた', at(0.16))}
        {c('🏘️', `${REC.people} 人の うち`, `${OK.all.in} 人`, '入れた 数', at(0.45))}
        {c('👩', '花子さん 本人', <span style={{ fontFamily: mono }}>{OK.owner[0]}</span>, '届いた 番号で 入れた', at(0.7))}
      </Row>
      <Note>同じ ことを、直した コードで 動かした 記録</Note>
    </Center>
  );
};
const Check = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <CodePanel snippet={K.CHECK} steps={[{ lines: [], at: 0 }, { lines: [2], at: at(0.42) }, { lines: [7], at: at(0.55) }]} fontSize={34} width={1560} />
      <Row gap={36}>
        <Pop d={at(0.68)}><Card color={C.red} style={{ ...box(760), padding: '20px 30px' }}><Title size={36} color={C.dim}>直す 前</Title><Title size={44} color={C.red}><span style={{ fontFamily: mono }}>{BAD.check.join(' ')}</span> で 入れた → 止める</Title></Card></Pop>
        <Pop d={at(0.8)}><Card color={GREEN} style={{ ...box(760), padding: '20px 30px' }}><Title size={36} color={C.dim}>直した 後</Title><Title size={44} color={GREEN}>入れた 番号 {OK.check.length} 個 → 公開</Title></Card></Pop>
      </Row>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><div><Title size={56}>テスト用の 近道は、</Title><Title size={84} color={C.red}>だれでも 通れる 裏口</Title></div></Pop>
      <Pop d={at(0.55)}><Title size={60}>隠さずに、<span style={{ color: GREEN }}>消してから 公開</span></Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-489', 'デバッグ用の コードが 残っている'], ['OWASP Top 10:2025 A02', 'セキュリティの 設定ミス'], ['ASVS V15.2.3', '本番に テスト用の 機能を 出さない']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(700, 110), padding: '24px 30px' };
  return (
    <Center gap={32}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>本番で、{MASTER} は？</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.14) }]} fontSize={32} width={1720} /></Pop>
      <Pop d={at(0.45)}><Card color={C.gold} style={{ ...box(1100), padding: '18px 30px' }}><Title size={42}>本番の 設定　<span style={{ fontFamily: mono, color: C.gold }}>env = "{REC.env}"</span></Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.7)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　入れない</Title></Card></Pop>
        <Pop d={at(0.78)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　入れる</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Title size={58} color={C.red}>B　入れる</Title>
      <Row gap={36}>
        <Pop d={at(0.14)}><Card color={C.gold} style={col(720, 300)}><Mono size={46} color={C.gold}>{`"${REC.env}" != "production"`}</Mono><Title size={40}>違う 言葉なので、<br />本番だと 気づかない</Title></Card></Pop>
        <Go d={at(0.5)} />
        <Pop d={at(0.52)}><Card color={C.red} style={col(720, 300)}><Title size={40} color={C.dim}>{REC.people} 人の うち、入れたのは</Title><Title size={90} color={C.red}>{HALF.all.in} 人</Title><Title size={36} color={C.dim}>直す 前と 同じ</Title></Card></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={44}>公開前の 点検なら、<span style={{ color: GREEN, fontFamily: mono }}>{HALF.check.join(' ')}</span> で 入れると <span style={{ color: GREEN }}>見つけられた</span></Title></Pop>
      <Note>惜しい 直し方（halfway.py）を 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="工事用の鍵" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab110_test_code" />,
  code: Code,
  tries: Tries,
  pay: Pay,
  everyone: Everyone,
  useless: Useless,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  abb: Abb,
  cvss: Cvss,
  app: AppCase,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st3: St3,
  fix: Fix,
  fixRec: FixRec,
  check: Check,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab110_test_code" at={useAt()} />,
};
