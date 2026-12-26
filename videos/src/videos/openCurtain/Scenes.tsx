import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab131.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const INK = '#222';
const DARK_RED = '#d9103a';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const n = (x: number) => x.toLocaleString('en-US');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][] }> = ({ items }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 60 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={46} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** 白い画面の検索の欄 */
const SearchBox: React.FC<{ word: string; hits: number; at?: number; w?: number }> = ({ word, hits, at = 0, w = 1500 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: w, boxSizing: 'border-box', background: '#fff', border: '6px solid #94a3b8', borderRadius: 60, padding: '14px 44px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: sans, fontWeight: 900, color: INK }}>
      <span style={{ fontSize: 52 }}>🔍 {word}</span>
      <span style={{ fontSize: 44, color: hits ? DARK_RED : '#15803d', opacity: f >= at ? 1 : 0 }}>{hits} 軒 見つかりました</span>
    </div>
  );
};
type Home = (typeof BAD.first)[number];
/** 予定ボードの付せん 1 枚 */
const Fusen: React.FC<{ h: Home; big?: boolean }> = ({ h, big }) => (
  <div style={{ width: big ? 760 : 700, boxSizing: 'border-box', background: big ? '#fff3b0' : '#fff9db', borderRadius: 12, padding: big ? '24px 34px' : '10px 26px', fontFamily: sans, fontWeight: 900, color: INK, lineHeight: 1.45, fontSize: big ? 44 : 30, boxShadow: '0 16px 40px #0008', borderLeft: `14px solid ${big ? C.red : '#eab308'}` }}>
    <div>{h.name}{h.name.startsWith('お客さん') ? '' : ' さん'}</div>
    <div>🏠 {h.address}</div>
    <div>📅 {h.away}</div>
    <div style={{ color: DARK_RED }}>🔑 {h.memo}</div>
  </div>
);
const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><SearchBox word="鍵" hits={BAD.hits} at={at(0.14)} /></Pop>
      <Row gap={50}>
        <Pop d={at(0.18)}><Fusen h={BAD.first[0]} big /></Pop>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {BAD.first.slice(1, 3).map((h, i) => <Pop key={h.name} d={at(0.78 + i * 0.04)}><Fusen h={h} /></Pop>)}
        </div>
      </Row>
      <Note>ログインしていない 人の 画面。手元の テスト用アプリの 記録（人も お店も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={50}>
        <Pop><Card color={C.gold} style={box(680, 360)}><Title size={100}>🧹</Title><Title size={48}>{REC.shop}</Title><div style={{ height: 14 }} /><Title size={40} color={C.gold}>「仲間だけの つもり」</Title></Card></Pop>
        <Pop d={at(0.18)}><Title size={80} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.18)}><Card color={C.red} style={box(780, 360)}><Title size={38} color={C.dim}>予定ボード</Title><Title size={52}>{REC.shopForm.title}</Title><div style={{ height: 26 }} /><Pop d={at(0.62)}><Title size={40} color={C.dim}>公開範囲</Title><Title size={72} color={C.red}>🌐 だれでも</Title></Pop></Card></Pop>
      </Row>
      <Pop d={at(0.72)}><Title size={54} color={C.red}>作った 瞬間から、だれでも 見られた</Title></Pop>
      <Pop d={at(0.82)}><Sticker>CWE-1188</Sticker></Pop>
    </Center>
  );
};

/** 夜のマンション。20 部屋。open(i) が 0〜1 で、カーテンの開き具合 */
const CLOSED = [3, 6, 9, 12, 16, 19];
const PEOPLE = ['🧍', '👵', '🧑‍🍳', '👦', '🛋️', '🧘', '📺', '👩‍💻', '🐈', '🛏️'];
const Building: React.FC<{ open: (i: number) => number; size?: number }> = ({ open, size = 1 }) => {
  const W = 200;
  const H = 128;
  return (
    <svg width={1180 * size} height={640 * size} viewBox="0 0 1180 640">
      <rect x={10} y={10} width={1160} height={630} rx={14} fill="#3b4256" stroke="#64748b" strokeWidth={6} />
      {Array.from({ length: 20 }, (_, i) => {
        const x = 50 + (i % 5) * 220;
        const y = 34 + Math.floor(i / 5) * 151;
        const o = open(i);
        const cw = (W / 2) * (1 - o * 0.86);
        return (
          <g key={i}>
            <rect x={x} y={y} width={W} height={H} fill="#ffe9a3" />
            <text x={x + W / 2} y={y + 98} textAnchor="middle" fontSize={84} opacity={o}>{PEOPLE[i % PEOPLE.length]}</text>
            {[x, x + W - cw].map((cx, k) => (
              <g key={k}>
                <rect x={cx} y={y} width={cw} height={H} fill="#4f7fb5" />
                {[0.25, 0.5, 0.75].map((r) => <line key={r} x1={cx + cw * r} x2={cx + cw * r} y1={y} y2={y + H} stroke="#2f5a8a" strokeWidth={4} />)}
              </g>
            ))}
            <rect x={x} y={y} width={W} height={H} fill="none" stroke="#e2e8f0" strokeWidth={6} />
          </g>
        );
      })}
    </svg>
  );
};
const J1 = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <Pop><Title size={48}>🏢 入居した日、<span style={{ color: C.red }}>カーテンは 全部 開いている</span></Title></Pop>
      <Row gap={50}>
        <Pop d={4}><Building open={() => 1} size={0.84} /></Pop>
        <Pop d={at(0.6)}>
          <div style={{ width: 440, background: '#fff', borderRadius: 14, padding: '24px 30px', boxSizing: 'border-box', fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center' }}>
            <div style={{ fontSize: 34 }}>📖 説明書</div>
            {[92, 80, 88].map((w) => <div key={w} style={{ height: 12, width: `${w}%`, background: '#cbd5e1', borderRadius: 6, margin: '18px auto' }} />)}
            <div style={{ fontSize: 22, color: '#555' }}>カーテンは リモコンで 閉められます</div>
            {[84, 90].map((w) => <div key={w} style={{ height: 12, width: `${w}%`, background: '#cbd5e1', borderRadius: 6, margin: '18px auto' }} />)}
            <div style={{ fontSize: 40, color: DARK_RED }}>12 ページ</div>
          </div>
        </Pop>
      </Row>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={18}>
      <Pop><Title size={48}>🌙 夜、通りから 見上げると</Title></Pop>
      <Row gap={60}>
        <Pop d={4}><Building open={(i) => (CLOSED.includes(i) ? interpolate(f, [6, 26], [1, 0], clamp) : 1)} size={0.84} /></Pop>
        <div style={{ width: 460 }}>
          <Pop d={at(0.26)}><Title size={44} color={C.dim}>20 部屋の うち</Title><Title size={130} color={C.red}>14</Title><Title size={48} color={C.red}>部屋が 丸見え</Title></Pop>
          <div style={{ height: 34 }} />
          <Pop d={at(0.72)}><Title size={44} color={C.gold}>全員が うっかり？</Title></Pop>
        </div>
      </Row>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={40}><Card style={box(700)}><Title size={44}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(800)}><Title size={44}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={28}>
      <Pop><Title size={56} color={C.gold}>悪いのは、はじめの 向き</Title></Pop>
      {row('🪟 カーテン', 'ボードの 公開範囲', at(0.18))}
      {row('📦 入居した日の 向き', '初期設定', at(0.33))}
      <Pop d={at(0.72)}><Title size={72} color={C.red}>CWE-1188</Title></Pop>
      <Pop d={at(0.76)}><Title size={36} color={C.dim}>変えてもらう 前提の 初期設定が、危ない</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.28) }]} fontSize={38} width={1780} />
      <Caps items={[[at(0.3), '6　公開範囲を 選んでいなければ……', C.gold], [at(0.56), 'public ＝ ログインしていない 人にも 見える', C.red]]} />
    </Center>
  );
};
const Log = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const open = f >= at(0.24);
  return (
    <Center gap={30}>
      <Row gap={50}>
        <Pop>
          <div style={{ width: 800, background: '#fff', borderRadius: 18, padding: '28px 40px', boxSizing: 'border-box', fontFamily: sans, fontWeight: 900, color: INK }}>
            <div style={{ fontSize: 38, textAlign: 'center' }}>新しい ボード</div>
            <div style={{ fontSize: 28, color: '#666', marginTop: 16 }}>題</div>
            <div style={{ fontSize: 42, border: '4px solid #94a3b8', borderRadius: 10, padding: '8px 20px' }}>{REC.shopForm.title}</div>
            <div style={{ fontSize: 26, color: '#777', marginTop: 22, padding: '6px 12px', outline: open ? `6px solid ${C.fire}` : 'none', borderRadius: 8, width: 'fit-content' }}>▸ くわしい設定</div>
            <div style={{ fontSize: 42, background: '#2563eb', color: '#fff', borderRadius: 12, textAlign: 'center', padding: '12px 0', marginTop: 24 }}>作る</div>
          </div>
        </Pop>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <Pop d={at(0.04)}><Card style={box(820)}><Title size={34} color={C.dim}>送った もの</Title><Mono size={38}>{`{"title": "${REC.shopForm.title}"}`}</Mono></Card></Pop>
          <Pop d={at(0.58)}><Card color={C.red} style={box(820)}><Title size={34} color={C.dim}>保存された 公開範囲</Title><Mono size={76} color={C.red}>{BAD.shopVisibility}</Mono></Card></Pop>
        </div>
      </Row>
      <Caps items={[[at(0.24), '公開範囲は、「くわしい設定」を 開かないと 見えない', C.gold], [at(0.76), '「だれでも 見られます」とは、どこにも 出ない', C.red]]} />
    </Center>
  );
};
/** ボード 1,000 枚。1 マスが 1 枚 */
const Boards: React.FC<{ grid: string; from: number; to: number; w?: number; h?: number }> = ({ grid, from, to, w = 26, h = 15 }) => {
  const f = useCurrentFrame();
  const k = Math.floor(interpolate(f, [from, to], [0, grid.length], clamp));
  const color: Record<string, string> = { P: C.gold, x: C.red, '.': '#3f7f5a' };
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(50, ${w}px)`, gap: 4 }}>
      {[...grid].map((c, i) => <div key={i} style={{ width: w, height: h, borderRadius: 3, background: i >= k ? '#2a2a3a' : color[c] }} />)}
    </div>
  );
};
const Count: React.FC<{ label: string; v: number; color: string; w?: number; unit?: string }> = ({ label, v, color, w = 500, unit = '枚' }) => (
  <Card color={color} style={{ ...box(w), padding: '16px 14px' }}><Title size={32} color={C.dim}>{label}</Title><Title size={74} color={color}>{n(v)} <span style={{ fontSize: 40 }}>{unit}</span></Title></Card>
);
const All = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Title size={46}>ボード {n(REC.before)} 枚の 公開範囲</Title></Pop>
      <Pop d={4}><Boards grid={BAD.grid} from={at(0.04)} to={at(0.5)} /></Pop>
      <Row gap={34}>
        <Pop d={at(0.1)}><Count label="自分で「仲間だけ」を 選んだ" v={BAD.chosenPrivate} color={GREEN} /></Pop>
        <Pop d={at(0.24)}><Count label="自分で「だれでも」を 選んだ" v={BAD.chosenPublic} color={C.gold} /></Pop>
        <Pop d={at(0.52)}><Count label="選んでいないのに だれでも" v={BAD.exposedOld} color={C.red} /></Pop>
      </Row>
      <Note>1 マスが 1 枚。自分で 選ぶ 人の 割合は、この 演習で 決めた 値</Note>
    </Center>
  );
};

const Power = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={52} color={C.gold}>Microsoft Power Apps で 作られた サイト（2021 年）</Title></Pop>
      <Row gap={60}>
        <Pop d={at(0.36)}><Card color={C.fire} style={box(620)}><Title size={38} color={C.dim}>知らせを 受けた 組織</Title><Title size={130} color={C.fire}>47</Title></Card></Pop>
        <Pop d={at(0.52)}><Card color={C.red} style={box(860)}><Title size={38} color={C.dim}>合わせて</Title><Title size={130} color={C.red}>3,800 万 <span style={{ fontSize: 50 }}>件</span></Title></Card></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={46}>ログインなしで 見られる 状態だった</Title></Pop>
      <Note>予防接種の 予約、社会保障番号、名前と メールアドレスなど。UpGuard の 報告から</Note>
    </Center>
  );
};
const Switch: React.FC<{ on: boolean; label: string; sub: string }> = ({ on, label, sub }) => (
  <Card color={on ? GREEN : C.red} style={box(760)}>
    <Title size={40} color={C.dim}>{label}</Title>
    <div style={{ width: 230, height: 104, borderRadius: 60, background: on ? '#16a34a' : '#55556a', margin: '24px auto', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 10, left: on ? 136 : 10, width: 84, height: 84, borderRadius: 50, background: '#fff' }} />
    </div>
    <Title size={46} color={on ? GREEN : C.red}>{sub}</Title>
  </Card>
);
const Cause = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <Pop><Title size={46}>一覧の 設定「アクセス許可を 確かめる」</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.1)}><Switch on={false} label="はじめの 向き" sub="切。だれでも 読める" /></Pop>
        <Pop d={at(0.68)}><Title size={80} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.7)}><Switch on label="その後の 新しい サイト" sub="入。許可した 人だけ" /></Pop>
      </Row>
      <Pop d={at(0.38)}><Title size={46} color={C.gold}>最初の 答えは「仕様どおり（by design）」</Title></Pop>
    </Center>
  );
};
const Cve = () => (
  <>
    <div style={{ position: 'absolute', top: 80, left: 0, right: 0 }}><Title size={46} color={C.gold}>CVE-2023-27524　Apache Superset</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>初期設定の 鍵（SECRET_KEY）の まま 使うと、ログインの 印を 偽造される</Title></div>
    <CvssCard score="9.8" sev="Critical" at={useAt()} chips={[['AV:N', 'ネットから 届く'], ['PR:N', 'ログインは 要らない'], ['C:H', '中身を 読まれる']]} />
    <div style={{ position: 'absolute', bottom: 308, left: 0, right: 0 }}><Note>CWE-1188。2.0.1 までの 版。2024 年 1 月、CISA の「悪用が 確認された 弱点」の 一覧に 追加</Note></div>
  </>
);

const J3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const close = interpolate(f, [at(0.18), at(0.18) + 24], [1, 0], clamp);
  const reopen = interpolate(f, [at(0.46), at(0.46) + 18], [0, 1], clamp);
  return (
    <Center gap={18}>
      <Pop><Title size={48}>はじめから、<span style={{ color: GREEN }}>全部 閉めておく</span></Title></Pop>
      <Row gap={60}>
        <Pop d={4}><Building open={(i) => ([7, 13].includes(i) ? Math.max(close, reopen) : close)} size={0.84} /></Pop>
        <div style={{ width: 460 }}>
          <Pop d={at(0.46)}><Title size={44} color={C.gold}>見たい 人だけ<br />自分で 開ける</Title></Pop>
          <div style={{ height: 50 }} />
          <Pop d={at(0.74)}><Title size={48} color={GREEN}>何も しない 人が<br />いちばん 安全</Title></Pop>
        </div>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.14) }]} fontSize={38} width={1780} />
      <Row gap={40}>
        <Pop d={at(0.3)}><Title size={54}><span style={{ color: C.red }}>public</span> → <span style={{ color: GREEN }}>private</span></Title></Pop>
        <Pop d={at(0.62)}><Count w={520} label="うっかり公開（直す前）" v={BAD.exposedNew} color={C.red} /></Pop>
        <Pop d={at(0.76)}><Count w={520} label="うっかり公開（直した後）" v={HALF.exposedNew} color={GREEN} /></Pop>
      </Row>
    </Center>
  );
};

const Quiz = () => {
  const at = useAt();
  const w = { ...box(760), padding: '30px 30px' };
  return (
    <Center gap={36}>
      <Row gap={40}><Pop d={at(0.18)}><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>これで 終わり？</Title></Row>
      <Pop d={at(0.28)}><Card color={C.gold} style={box(1560)}><Title size={46}>初期設定を「仲間だけ」に 変えた</Title><div style={{ height: 10 }} /><Title size={50} color={C.gold}>前から ある、お店の ボードは どうなる？</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.62)}><Card style={w}><Title size={52}><span style={{ color: C.gold }}>A</span>　自動で 閉じる</Title></Card></Pop>
        <Pop d={at(0.74)}><Card style={w}><Title size={52}><span style={{ color: C.gold }}>B</span>　開いたまま</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Title size={64} color={C.red}>B　開いたまま</Title>
      <Pop d={at(0.14)}><Title size={46} color={C.gold}>初期設定が 効くのは、これから 作る 分だけ</Title></Pop>
      <Pop d={at(0.42)}><SearchBox word="鍵" hits={HALF.hits} at={at(0.54)} w={1300} /></Pop>
      <Pop d={at(0.72)}><Boards grid={HALF.grid} from={0} to={1} h={11} /></Pop>
      <Pop d={at(0.76)}><Title size={44} color={C.red}>{HALF.exposedOld} 枚は、選んでいないのに だれでも 見られる まま</Title></Pop>
    </Center>
  );
};
const Update = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.UPDATE} steps={[{ lines: [], at: 0 }, { lines: [13, 14], at: at(0.22) }, { lines: [15], at: at(0.5) }]} fontSize={36} width={1640} />
      <Caps items={[[at(0.23), '13・14　自分で 選んでいない ボードは 閉じる', GREEN], [at(0.51), `15　持ち主に 知らせる（${OK.mails} 通）`, C.gold]]} />
      <Pop d={at(0.7)}><SearchBox word="鍵" hits={OK.hits} at={at(0.76)} w={1300} /></Pop>
      <Pop d={at(0.84)}><Note>お店の 仲間は、これまでどおり {OK.staffHits} 軒 見える。自分で「だれでも」を 選んだ {OK.chosenPublic} 枚も、公開の まま</Note></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><Title size={64}>何も 選ばなかった 人が、<br /><span style={{ color: GREEN }}>いちばん 安全に なるように 作る</span></Title></Pop>
      <Pop d={at(0.58)}><Title size={56} color={C.gold}>初期設定を 変えたら、前から ある 分も 直す</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-1188', '危ない 初期設定'], ['OWASP Top 10 A02', '設定の まちがい（2025 年版）'], ['ASVS V8.2.2', 'データは、権限の ある 人にだけ']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="開いたままのカーテン" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab131_open_curtain" />,
  code: Code,
  log: Log,
  all: All,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  power: Power,
  cause: Cause,
  cve: Cve,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  quiz: Quiz,
  answer: AnswerScene,
  update: Update,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab131_open_curtain" at={useAt()} />,
};
