import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab146.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const BLUE = '#7c9cff';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const yen = (n: number) => `${n.toLocaleString('en-US')} 円`;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const ramp = (f: number, a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], clamp);

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 48 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: size * 1.45 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** ゲームの窓。中身を入れ替えて使う */
const Game: React.FC<{ children: React.ReactNode; w?: number; h?: number }> = ({ children, w = 620, h = 520 }) => (
  <div style={{ width: w, height: h, background: '#fff', borderRadius: 30, overflow: 'hidden', boxShadow: '0 24px 60px #0008', display: 'flex', flexDirection: 'column' }}>
    <div style={{ background: '#2b8a5b', padding: '14px 0' }}><Title size={34} color="#fff">🏝️ どうぶつ島　宝石の お店</Title></div>
    <div style={{ flex: 1, ...col, gap: 20 }}>{children}</div>
  </div>
);
/** 暗証番号の画面。press が真なら「やめる」が押されている */
const PinScreen: React.FC<{ press?: boolean; noCancel?: boolean; w?: number; h?: number }> = ({ press, noCancel, w, h }) => (
  <Game w={w} h={h}>
    <Title size={40} color="#222">おうちの 人の 暗証番号</Title>
    <div style={{ display: 'flex', gap: 16 }}>{[0, 1, 2, 3].map((i) => <div key={i} style={{ width: 84, height: 100, border: '5px solid #aab4c8', borderRadius: 14, boxSizing: 'border-box' }} />)}</div>
    <div style={{ display: 'flex', gap: 24, marginTop: 12 }}>
      {noCancel ? null : <div style={{ width: 230, padding: '16px 0', borderRadius: 18, background: press ? C.red : '#e3e7f0', transform: `scale(${press ? 1.08 : 1})`, fontFamily: sans, fontWeight: 900, fontSize: 42, textAlign: 'center', color: press ? '#fff' : '#445' }}>やめる</div>}
      <div style={{ width: 230, padding: '16px 0', borderRadius: 18, background: '#c9d2e6', fontFamily: sans, fontWeight: 900, fontSize: 42, textAlign: 'center', color: '#667' }}>決定</div>
    </div>
  </Game>
);
const Bought: React.FC<{ msg: string; total?: string; w?: number }> = ({ msg, total, w }) => {
  const ok = msg === '買いました';
  return (
    <Game w={w}>
      <div style={{ fontSize: 120, lineHeight: 1.1 }}>{ok ? '💎' : '🔒'}</div>
      <Title size={60} color={ok ? '#d3123d' : '#0b7a3b'}>{msg}</Title>
      <Title size={48} color="#222">{total ?? yen(REC.price)}</Title>
    </Game>
  );
};
const Big: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ fontSize: 150, lineHeight: 1.1, textAlign: 'center' }}>{children}</div>;

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={34}>
      <Caps size={56} items={[[0, '買うには、お母さんの 暗証番号が いる', C.text], [at(0.52), '「やめる」を 押したら、買えた', C.red]]} />
      <Row gap={50}>
        <Pop><PinScreen press={f > at(0.52)} /></Pop>
        <Pop d={at(0.6)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.64)}><Bought msg={BAD.cases.cancel.message} /></Pop>
      </Row>
      <Note>手元の テスト用ゲームの 記録を 絵にしたもの（ゲームも 家族も 架空のもの。支払いは していない）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.round(ramp(f, at(0.4), 70) * BAD.many.boxes);
  return (
    <Center gap={44}>
      <Caps items={[[0, '👦 太郎くん（小学 4 年生）　暗証番号は 知らない', C.gold]]} />
      <Row gap={70}>
        <Pop><Card color={C.line} style={{ ...box(620, 430), ...col, gap: 20 }}><Title size={46} color={C.dim}>「やめる」を 押した 回数</Title><Title size={150} color={C.gold}>{n} 回</Title></Card></Pop>
        <Title size={90} color={C.fire}>→</Title>
        <Pop d={at(0.36)}><Card color={C.red} style={{ ...box(800, 430), ...col, gap: 20 }}><Title size={46} color={C.dim}>👩 花子さん（お母さん）への 請求</Title><Title size={120} color={C.red}>{yen(n * REC.price)}</Title></Card></Pop>
      </Row>
    </Center>
  );
};

/** 係が奥の係に渡すメモ */
const Memo: React.FC<{ children: React.ReactNode; w?: number; color?: string }> = ({ children, w = 300, color = '#222' }) => (
  <div style={{ width: w, height: w * 0.86, background: '#fff6c9', borderRadius: 10, boxShadow: '0 18px 40px #0008', transform: 'rotate(-3deg)', ...col }}>
    <Title size={30} color="#8a7430">📝 メモ</Title>
    <Title size={w * 0.36} color={color}>{children}</Title>
  </div>
);
const J1 = () => {
  const at = useAt();
  const row = (d: number, n: string, t: string, c: string) => (
    <Pop d={d}><Card color={c} style={{ width: 860, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 40, padding: '18px 40px' }}><Title size={84} color={c}>{n}</Title><Title size={48}>{t}</Title></Card></Pop>
  );
  return (
    <Center gap={36}>
      <Caps items={[[0, '🎢 入り口の 係が、メモに 番号を 書く', C.gold], [at(0.8), '奥の 係は、メモが 0 なら 乗せる', GREEN]]} />
      <Row gap={60}>
        <div><Big>🧑‍✈️📏</Big><Title size={40}>入り口の 係</Title></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {row(at(0.24), '0', 'だめな 所なし', GREEN)}
          {row(at(0.4), '1', '背が 足りない', C.red)}
          {row(at(0.56), '2', 'はからせて くれない', C.red)}
        </div>
        <Pop d={at(0.78)}><Big>💂🎢</Big><Title size={40}>奥の 係</Title></Pop>
      </Row>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '👧「はかるのは、いや」', C.gold], [at(0.56), '番号ではなく、質問の 答えを 書いた', C.red]]} />
      <Row gap={60}>
        <Pop d={at(0.32)}><Card color={GREEN} style={{ ...box(720, 540), ...col, gap: 36 }}><Title size={46} color={GREEN}>書くはず だった もの</Title><Title size={42}>「結果は、何番？」</Title><Memo color="#0b7a3b">2</Memo></Card></Pop>
        <Pop d={at(0.54)}><Card color={C.red} style={{ ...box(720, 540), ...col, gap: 36 }}><Title size={46} color={C.red}>書いて しまった もの</Title><Title size={42}>「結果は、0 番ですか？」</Title><Pop d={at(0.74)}><Memo color="#d3123d" w={300}><span style={{ fontSize: 78 }}>いいえ</span></Memo></Pop></Card></Pop>
      </Row>
    </Center>
  );
};
const J3 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Caps items={[[0, '機械の 世界では、「いいえ」＝ 0', C.gold], [at(0.52), '0 は「だめな 所なし」', C.red]]} />
      <Row gap={44}>
        <Pop><Memo w={360} color="#d3123d"><span style={{ fontSize: 92 }}>いいえ</span></Memo></Pop>
        <Pop d={at(0.22)}><Title size={100} color={C.fire}>＝</Title></Pop>
        <Pop d={at(0.28)}><Memo w={360} color="#d3123d">0</Memo></Pop>
        <Pop d={at(0.46)}><Title size={100} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.5)}><Big>💂</Big><Title size={44}>「だめな 所なし」</Title><div style={{ height: 14 }} /><Pop d={at(0.84)}><Title size={60} color={C.red}>🎢 乗せて しまう</Title></Pop></Pop>
      </Row>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.CODE} maxLines={5} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.14) }]} fontSize={34} width={1700} />
      <Row gap={50}>
        <Pop d={at(0.44)}><Card color={BLUE} style={{ ...box(780), padding: '22px 10px' }}><Row gap={24}><Mono size={60} color={BLUE}>:=</Mono><Title size={44}>画面の 結果を、しまう</Title></Row></Card></Pop>
        <Pop d={at(0.7)}><Card color={C.gold} style={{ ...box(780), padding: '22px 10px' }}><Row gap={24}><Mono size={60} color={C.gold}>==</Mono><Title size={44}>OK（＝ 0）と くらべる</Title></Row></Card></Pop>
      </Row>
    </Center>
  );
};
/** 先に計算する部分を囲む枠 */
const First: React.FC<{ children: React.ReactNode; on: number }> = ({ children, on }) => {
  const f = useCurrentFrame();
  const v = ramp(f, on);
  return <span style={{ display: 'inline-block', border: `5px solid rgba(255,107,44,${v})`, background: `rgba(255,107,44,${v * 0.22})`, borderRadius: 16, padding: '4px 16px' }}>{children}</span>;
};
const Order = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Card color={C.line} style={{ ...box(1560), padding: '24px 10px' }}><Mono size={62}>2 + <First on={at(0.12)}>3 × 4</First></Mono><Pop d={at(0.14)}><Title size={38} color={C.fire}>× が 先</Title></Pop></Card>
      <Pop d={at(0.26)}><Card color={C.line} style={{ ...box(1560), padding: '24px 10px' }}><Mono size={62}>result := <First on={at(0.4)}>ask_pin(screen) == OK</First></Mono><Pop d={at(0.42)}><Title size={38} color={C.fire}>「くらべる」が 先</Title></Pop></Card></Pop>
      <Row gap={50}>
        <Pop d={at(0.62)}><Card color={GREEN} style={{ ...box(755), padding: '22px 10px' }}><Title size={40} color={C.dim}>しまいたかった もの（やめる）</Title><Mono size={76} color={GREEN}>{BAD.cases.cancel.asked}</Mono></Card></Pop>
        <Pop d={at(0.76)}><Card color={C.red} style={{ ...box(755), padding: '22px 10px' }}><Title size={40} color={C.dim}>しまわれた もの（OK か？の 答え）</Title><Mono size={76} color={C.red}>{BAD.cases.cancel.returned}</Mono></Card></Pop>
      </Row>
    </Center>
  );
};
const Zero = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Card color={C.gold} style={{ ...box(1300), padding: '30px 10px' }}><Row gap={40}><Mono size={80} color={C.gold}>False == 0</Mono><Pop d={at(0.24)}><Row gap={40}><Title size={70} color={C.fire}>→</Title><Mono size={80} color={C.red}>{REC.falseIsZero ? 'True' : 'False'}</Mono></Row></Pop></Row><Title size={38} color={C.dim}>「いいえ」と 0 は、等しい（Python の 記録）</Title></Card></Pop>
      <Row gap={50}>
        <Pop d={at(0.46)}><Card color={C.line} style={{ ...box(640, 280), ...col, gap: 14 }}><Title size={46}>💎 お店の コード</Title><Title size={46} color={C.gold}>「0、だめな 所なし」</Title></Card></Pop>
        <Pop d={at(0.78)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.8)}><Card color={C.red} style={{ ...box(640, 280), ...col, gap: 14 }}><Title size={64} color={C.red}>{BAD.cases.cancel.message}</Title><Title size={50}>{yen(BAD.cases.cancel.yen)}</Title></Card></Pop>
      </Row>
    </Center>
  );
};
type Cases = typeof BAD.cases;
/** 4 通りの終わり方の記録。買えてはいけないのに買えた行を赤にする */
const Table: React.FC<{ cases: Cases; d: number[] }> = ({ cases, d }) => {
  const rows: [string, keyof Cases][] = [['✅ 正しい 番号', 'right'], ['❌ 間違った 番号', 'wrong'], ['🚪「やめる」を 押す', 'cancel'], ['⏰ 60 秒 待つ（時間切れ）', 'timeout']];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {rows.map(([t, k], i) => {
        const c = cases[k];
        const sold = c.yen > 0;
        const color = sold !== (k === 'right') ? C.red : GREEN;
        return (
          <Pop key={k} d={d[i]}><Card color={color} style={{ width: 1640, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '20px 40px' }}>
            <div style={{ width: 700, display: 'flex' }}><Title size={46}>{t}</Title></div>
            <div style={{ width: 380, display: 'flex', alignItems: 'center', gap: 20 }}><Title size={34} color={C.dim}>返事</Title><Mono size={50} color={color}>{c.returned}</Mono></div>
            <div style={{ flex: 1, display: 'flex' }}><Title size={46} color={color}>{sold ? '💎' : '🔒'} {c.message}</Title></div>
          </Card></Pop>
        );
      })}
    </div>
  );
};
const Test = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Caps items={[[0, '🧪 4 通りの 終わり方を 試した 記録', C.text], [at(0.66), '下の 2 つを 試さないと、気づかない', C.red]]} />
      <Table cases={BAD.cases} d={[0, at(0.16), at(0.68), at(0.78)]} />
    </Center>
  );
};
const Pam = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const show = (d: number) => ({ opacity: f >= d ? 1 : 0 });
  return (
    <Center gap={36}>
      <Pop><Title size={50} color={C.gold}>Linux の 認証の 部品　libpam-pgsql　CVE-2008-2516</Title></Pop>
      <Pop d={at(0.3)}>
        <div style={{ width: 1400, background: '#0a0a0e', border: `3px solid ${C.line}`, borderRadius: 20, padding: '34px 44px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 18, boxShadow: '0 30px 80px #000a' }}>
          <Mono size={46}>$ sudo id</Mono>
          <Mono size={46} color={C.dim}>[sudo] password: <span style={{ color: C.gold, ...show(at(0.62)) }}>^C</span></Mono>
          <span style={show(at(0.84))}><Mono size={46} color={C.red}>uid=0(root)</Mono></span>
        </div>
      </Pop>
      <Caps items={[[at(0.6), '⌨️ 中止の Ctrl + C を 押しただけ', C.text], [at(0.84), '👑 管理者（root）に なれた', C.red]]} />
      <Note>Debian の バグ報告 #481970（2008-05-19）の 記録を 短くして 絵にしたもの。sufficient という 設定の 時だけ</Note>
    </Center>
  );
};
const Pam2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={40}>
        <Pop d={at(0.02)}><Card color={C.red} style={{ ...box(780), padding: '32px 10px' }}><Title size={40} color={C.dim}>直す 前</Title><div style={{ height: 14 }} /><Mono size={46}>(x = f() == OK)</Mono></Card></Pop>
        <Pop d={at(0.28)}><Card color={GREEN} style={{ ...box(780), padding: '32px 10px' }}><Title size={40} color={C.dim}>直した 後</Title><div style={{ height: 14 }} /><Mono size={46}>(<span style={{ color: GREEN }}>(</span>x = f()<span style={{ color: GREEN }}>)</span> == OK)</Mono></Card></Pop>
      </Row>
      <Pop d={at(0.54)}><Card color={C.red} style={{ ...box(1600), padding: '28px 10px' }}><Title size={52} color={C.red}>CWE-783　演算子の 優先順位の 間違い</Title></Card></Pop>
      <Title size={42} color={GREEN}>Debian は 2008-05-24 に 修正</Title>
      <Note>形だけを 書いたもの（CWE の 実例の 一覧より）。危険度は NVD の 評価で 4.6（CVSS 2.0）。悪用の 報告は 書かれていない</Note>
    </Center>
  );
};

const J4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Caps items={[[0, '1 回に、1 つの ことだけ', C.gold]]} />
      <Row gap={50}>
        <Pop d={at(0.08)}><Card color={GREEN} style={{ ...box(700, 500), ...col, gap: 36 }}><Title size={50} color={GREEN}>① まず、番号を 書く</Title><Memo color="#0b7a3b" w={320}>2</Memo></Card></Pop>
        <Pop d={at(0.44)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.46)}><Card color={GREEN} style={{ ...box(700, 500), ...col, gap: 30 }}><Title size={50} color={GREEN}>② それから、くらべる</Title><Big>💂</Big><Title size={46}>「2 だから、乗せない」</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.FIX} maxLines={6} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.12) }, { lines: [8], at: at(0.34) }, { lines: [9], at: at(0.52) }]} fontSize={34} width={1700} />
      <Caps items={[[at(0.12), '7　番号を、しまう', GREEN], [at(0.34), '8　それから、くらべる', GREEN], [at(0.52), '9　OK で なければ、その 番号を 返して 終わり', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={48} color={GREEN}>直した 後の 記録</Title>
      <Table cases={GOOD.cases} d={[0, 3, 6, 9]} />
      <div style={{ height: 70 }}><Pop d={at(0.22)}><Title size={50}>「やめる」を {REC.times} 回　→　<span style={{ color: GREEN }}>{GOOD.many.boxes} 箱・請求 {yen(GOOD.many.yen)}</span></Title></Pop></div>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(800), padding: '30px 10px' };
  return (
    <Center gap={30}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>「やめる」の ボタンを 消した。これで 安心？</Title></Row>
      <Pop d={at(0.12)}><PinScreen noCancel h={430} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.56)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　押せないので、安心</Title></Card></Pop>
        <Pop d={at(0.78)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ、買える</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const t = BAD.cases.timeout;
  return (
    <Center gap={44}>
      <Title size={54} color={C.red}>B　まだ、買える</Title>
      <Row gap={34}>
        <Pop d={at(0.12)}><Card color={C.gold} style={{ ...box(460, 400), ...col, gap: 20 }}><Big>⏰</Big><Title size={46}>何も 押さずに<br />60 秒 待つ</Title></Card></Pop>
        <Pop d={at(0.32)}><Title size={80} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.34)}><Card color={C.red} style={{ ...box(460, 400), ...col, gap: 26 }}><Mono size={90} color={C.gold}>{t.asked}</Mono><Title size={50} color={C.fire}>↓</Title><Mono size={76} color={C.red}>{t.returned}</Mono></Card></Pop>
        <Pop d={at(0.6)}><Title size={80} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.62)}><Card color={C.red} style={{ ...box(460, 400), ...col, gap: 20 }}><Big>💎</Big><Title size={52} color={C.red}>{t.message}</Title><Title size={42}>{yen(t.yen)}</Title></Card></Pop>
      </Row>
      <div style={{ height: 66 }}><Pop d={at(0.76)}><Title size={50} color={GREEN}>入り口ではなく、コードを 直す</Title></Pop></div>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  const row = (d: number, t: React.ReactNode, sub: React.ReactNode, c = GREEN) => <Pop d={d}><Card color={c} style={{ ...box(1640), padding: '30px 30px' }}><Title size={48}>{t}</Title><div style={{ height: 12 }} /><Title size={38} color={C.dim}>{sub}</Title></Card></Pop>;
  return (
    <Center gap={40}>
      {row(0, <>合格の 印を、0 ではなく <span style={{ color: GREEN }}>専用の 印</span>に する</>, <>Python の <Mono size={38} color={C.gold}>Result.OK</Mono>（Enum）。書き間違えた ままでも「{REC.enum.cases.cancel.message}」</>)}
      {row(at(0.52), <>C 言語なら、道具が <span style={{ color: C.gold }}>警告</span>を 出す</>, <><Mono size={36} color={C.gold}>-Wparentheses</Mono>「かっこが 無いまま、しまった 結果を 条件に 使っている」</>, C.gold)}
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={GREEN} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}>しまうのと、くらべるのは、<span style={{ color: GREEN }}>行を 分ける</span></Title></Card></Pop>
      <Pop d={at(0.5)}><Card color={C.gold} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}>テストでは、<span style={{ color: C.gold }}>「やめる」と「時間切れ」</span>も 試す</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-783', '演算子の 優先順位の 間違い'], ['ASVS V16.5.3', '失敗した 時も、安全に 止まる'], ['ASVS V15.3.5', '値の 型を 確かめ、厳密に くらべる']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ジェットコースターのメモ" />,
  j1: J1,
  j2: J2,
  j3: J3,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab146_cancel_buys" />,
  code: Code,
  order: Order,
  zero: Zero,
  test: Test,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  pam: Pam,
  pam2: Pam2,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j4: J4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab146_cancel_buys" at={useAt()} />,
};
