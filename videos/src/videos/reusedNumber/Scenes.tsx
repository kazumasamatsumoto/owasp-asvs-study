import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab122.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const INK = '#222';
type Page = { number: number; name: string; count: number; diary: (string | number)[][] };
const NO = BAD.hanakoBefore.number;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][] }> = ({ items }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 60, marginBottom: 24 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={44} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

const dayOf = (d: string | number) => { const [, m, x] = String(d).split('-'); return `${Number(m)}/${Number(x)}`; };
/** スマホの日記アプリ。page は録った記録。from〜to で、下へ送っていく。only を渡すと、最後の only 日分だけ見せる */
const Phone: React.FC<{ page: Page | null; from?: number; to?: number; only?: number; color?: string; w?: number; h?: number }> = ({ page, from = 0, to = 0, only, color = '#94a3b8', w = 620, h = 700 }) => {
  const f = useCurrentFrame();
  const list = page ? (only ? page.diary.slice(-only) : page.diary) : [];
  const rowH = 86;
  const view = h - 130;
  const y = to > from ? interpolate(f, [from, to], [0, Math.max(0, list.length * rowH - view + 14)], clamp) : 0;
  return (
    <div style={{ width: w, height: h, boxSizing: 'border-box', background: '#fffbeb', border: `12px solid ${color}`, borderRadius: 48, overflow: 'hidden', boxShadow: '0 18px 50px #0009', fontFamily: sans, color: INK }}>
      <div style={{ height: 106, background: '#0e7490', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px', fontWeight: 900, fontSize: 36, position: 'relative', zIndex: 1 }}>
        <span>📔 {page ? `${page.name}さんの 日記` : '日記'}</span>
        <span>{page ? `${page.count} 日分` : ''}</span>
      </div>
      {list.length ? (
        <div style={{ transform: `translateY(${-y}px)`, paddingTop: 8 }}>
          {list.map(([d, t]) => (
            <div key={d} style={{ minHeight: rowH, boxSizing: 'border-box', borderBottom: '3px dashed #e7d9a8', padding: '10px 30px', display: 'flex', gap: 22, alignItems: 'center' }}>
              <span style={{ fontWeight: 900, fontSize: 32, width: 92, flexShrink: 0, color: '#0e7490' }}>{dayOf(d)}</span>
              <span style={{ fontWeight: 700, fontSize: String(t).length > 12 ? 23 : 31, lineHeight: 1.25 }}>{t}</span>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ height: view, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 38, color: '#64748b', textAlign: 'center' }}>{page ? 'まだ 日記は ありません' : '🚫 会員が 見つかりません'}</div>
      )}
    </div>
  );
};

/** ロッカー。開くと中の荷物が見える */
const Locker: React.FC<{ no: number; open?: boolean; items?: string; color?: string; dead?: boolean; s?: number }> = ({ no, open, items = '', color = '#0e7490', dead, s = 1 }) => (
  <div style={{ width: 250 * s, height: 430 * s, boxSizing: 'border-box', background: open ? '#0b1220' : dead ? '#475569' : color, border: `${8 * s}px solid #cbd5e1`, borderRadius: 14, position: 'relative', fontFamily: sans, fontWeight: 900, color: '#fff', textAlign: 'center', boxShadow: '0 18px 50px #0009' }}>
    <div style={{ marginTop: 22 * s, fontSize: 64 * s }}>{no}</div>
    {open ? <div style={{ fontSize: 84 * s, lineHeight: 1.25, marginTop: 14 * s, whiteSpace: 'pre' }}>{items || <span style={{ fontSize: 40 * s, color: '#94a3b8' }}>からっぽ</span>}</div>
      : dead ? <div style={{ fontSize: 42 * s, marginTop: 70 * s }}>もう<br />使わない</div>
        : <div style={{ position: 'absolute', right: 20 * s, top: 210 * s, width: 18 * s, height: 62 * s, borderRadius: 9, background: '#e2e8f0' }} />}
  </div>
);

/** データベースの表を 1 枚の札にしたもの */
const Table: React.FC<{ icon: string; name: string; body: React.ReactNode; color?: string; w?: number }> = ({ icon, name, body, color = C.line, w = 500 }) => (
  <Card color={color} style={col(w, 330)}><Title size={74}>{icon}</Title><Title size={38} color={C.dim}>{name}</Title><Title size={42} color={color === C.line ? C.text : color}>{body}</Title></Card>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center row gap={90}>
      <Pop><Phone page={BAD.taroFirst} color={C.red} from={at(0.62)} to={at(0.98)} /></Pop>
      <div style={{ width: 800, display: 'flex', flexDirection: 'column', gap: 40, alignItems: 'center' }}>
        <Title size={56} color={C.gold}>🎍 1 月 1 日　登録した ばかり</Title>
        <Pop d={at(0.38)}><Title size={46}>👨 太郎さんが 書いた 日記　0 日分</Title></Pop>
        <Pop d={at(0.66)}><Title size={56}>画面に 出た 日記</Title><Title size={150} color={C.red}>{BAD.taroFirst.count} 日分</Title></Pop>
        <Note>手元の テスト用アプリの 記録（人も 日記も 架空のもの）</Note>
      </div>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const last = BAD.taroFirst.diary[30];
  return (
    <Center gap={44}>
      <Pop><div style={{ width: 1400, background: '#fffbeb', borderRadius: 24, padding: '34px 50px', boxSizing: 'border-box', fontFamily: sans, color: INK, fontWeight: 900 }}><div style={{ fontSize: 38, color: '#0e7490' }}>📔 {dayOf(last[0])}</div><div style={{ fontSize: 47, lineHeight: 1.4 }}>{last[1]}</div></div></Pop>
      <Pop d={at(0.48)}><Title size={56}>書いたのは　👩 きのう 退会した <span style={{ color: C.gold }}>花子さん</span></Title></Pop>
      <Pop d={at(0.74)}><Title size={50} color={C.dim}>👨 太郎さんは、登録して 開いただけ</Title></Pop>
      <Pop d={at(0.86)}><Sticker>CWE-226</Sticker></Pop>
    </Center>
  );
};

const St1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const gone = f >= at(0.52);
  return (
    <Center gap={36}>
      <Row gap={100}>
        <Pop><Card style={{ width: 640, boxSizing: 'border-box' }}><Title size={42} color={C.dim}>📋 会員の 名簿</Title><div style={{ height: 18 }} />
          {[[50, '次郎'], [51, '春子'], [52, '花子']].map(([n, name]) => <div key={n} style={{ padding: '8px 0', opacity: n === 52 && gone ? 0.35 : 1, textDecoration: n === 52 && gone ? 'line-through' : undefined, textDecorationColor: C.red, textDecorationThickness: 8, fontFamily: sans, fontWeight: 900, fontSize: 52, color: C.text, textAlign: 'center' }}>{n}　{name}さん</div>)}
        </Card></Pop>
        <Pop d={at(0.1)}><Locker no={52} open={f >= at(0.78)} items={'👟\n📔'} /></Pop>
      </Row>
      <Caps items={[[at(0.52), '名簿からは、消した', GREEN], [at(0.8), 'ロッカーの 中は、見ていない', C.red]]} />
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={36}>
      <Row gap={90}>
        <Pop><Title size={170}>👨</Title><Title size={42}>太郎さん</Title></Pop>
        <Pop d={at(0.26)}><Card color={C.gold} style={box(620)}><Title size={46}>「52 番が 空いています」</Title><Title size={100}>🔑</Title></Card></Pop>
        <Locker no={52} open={f >= at(0.66)} items={'👟\n📔'} />
      </Row>
      <Pop d={at(0.76)}><Title size={56} color={C.red}>前の人の 荷物が、そのまま</Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={40}><Card style={box(640)}><Title size={46}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(820)}><Title size={46}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={30}>
      {row('🚪 ロッカーの 番号', '会員番号', 0)}
      {row('👟 残った 荷物', '残った 日記・写真・注文', at(0.14))}
      {row('🔑 返していない 鍵', 'スマホに 残った ログイン', at(0.28))}
      <Pop d={at(0.52)}><Title size={72} color={C.red}>CWE-226</Title></Pop>
      <Pop d={at(0.58)}><Title size={36} color={C.dim}>使い回す 前に、前の 情報を 消していない</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [10], at: at(0.12) }, { lines: [4], at: at(0.46) }]} fontSize={27} width={1740} />
      <Caps items={[[at(0.13), '10　消すのは、会員の 名簿の 1 行だけ', C.red], [at(0.47), '4　番号は、データベースに おまかせ', C.gold]]} />
    </Center>
  );
};
const Leave = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const gone = f >= at(0.42);
  return (
    <Center gap={40}>
      <Title size={52} color={C.gold}>12 月 31 日　👩 花子さん（{NO} 番）が 退会</Title>
      <Row gap={36}>
        <Pop><Table icon="📋" name="会員の 名簿" color={gone ? GREEN : C.line} body={gone ? `${NO} 番　${BAD.left.members} 行` : `${NO} 番　花子`} /></Pop>
        <Pop d={at(0.06)}><Table icon="📔" name="日記" color={f >= at(0.58) ? C.red : C.line} body={`${NO} 番　${BAD.left.diary} 日分`} /></Pop>
        <Pop d={at(0.12)}><Table icon="🔑" name="ログインの 印" color={f >= at(0.84) ? C.red : C.line} body={`${NO} 番　${BAD.left.logins} 件`} /></Pop>
      </Row>
      <Caps items={[[at(0.42), '名簿の 行は 消えた', GREEN], [at(0.6), `「${NO} 番の人の 日記」が、残っている`, C.red]]} />
    </Center>
  );
};
const Join = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const cell = (n: number, who: string, color: string, o = 1) => <div key={n} style={{ opacity: o, width: 230, height: 190, boxSizing: 'border-box', background: C.panel, border: `5px solid ${color}`, borderRadius: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}><Title size={64} color={color === C.line ? C.text : color}>{n}</Title><Title size={34} color={C.dim}>{who}</Title></div>;
  const taken = f >= at(0.5);
  return (
    <Center gap={44}>
      <Title size={52} color={C.gold}>🎍 1 月 1 日　👨 太郎さんが 登録</Title>
      <Row gap={24}>
        {cell(49, '👤', C.line)}{cell(50, '👤', C.line)}{cell(51, '👤', C.line)}
        {taken ? <Pop key="t" d={at(0.5)}>{cell(NO, '👨 太郎', C.red)}</Pop> : <div style={{ borderRadius: 20, outline: `5px dashed ${C.dim}` }}>{cell(NO, '空き', '#0000', 0.6)}</div>}
      </Row>
      <Pop d={at(0.52)}><Title size={58} color={C.red}>また {BAD.taroFirst.number} 番が 付いた</Title></Pop>
      <Pop d={at(0.76)}><Card style={box(1500)}><Title size={38}>SQLite の 説明書にも、消した 行の 番号を また 使うことが あると 書いてある</Title></Card></Pop>
      <Note>いちばん 大きい 番号の 行を 消したとき。番号の 付け方は、データベースに よって 違う</Note>
    </Center>
  );
};
const Open = () => {
  const at = useAt();
  return (
    <Center row gap={80}>
      <div style={{ width: 860, display: 'flex', flexDirection: 'column', gap: 34, alignItems: 'center' }}>
        <Pop><Card style={box(820)}><Title size={44}>👨 太郎さんは　<span style={{ color: C.gold }}>{BAD.taroFirst.number} 番</span></Title></Card></Pop>
        <Pop d={at(0.24)}><Title size={60} color={C.fire}>↓</Title><Card style={box(820)}><Title size={44}>{NO} 番の 日記を、全部 出す</Title></Card></Pop>
        <Pop d={at(0.48)}><Title size={60} color={C.fire}>↓</Title><Card color={C.red} style={box(820)}><Title size={44} color={C.red}>花子さんの {BAD.taroFirst.count} 日分が 出る</Title></Card></Pop>
      </div>
      <Pop d={at(0.44)}><Phone page={BAD.taroFirst} color={C.red} from={at(0.55)} to={at(0.92)} /></Pop>
    </Center>
  );
};

const Aws = () => {
  const at = useAt();
  return (
    <>
      <div style={{ position: 'absolute', top: 80, left: 0, right: 0 }}><Title size={48} color={C.gold}>CVE-2026-133199　AWS ssosync（2.9.5 より 前）</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>会社の 名簿を、AWS に 写す 道具。使い回した アドレスで、前の人の 権限を 引き継ぐ</Title></div>
      <CvssCard score="8.5" sev="High" source="CVSS 3.1（AWS）" at={at} chips={[['PR:L', 'ふつうの 社員の 権限で'], ['AC:H', '条件が そろったとき'], ['C:H', '情報が 大きく もれる']]} />
      <div style={{ position: 'absolute', bottom: 290, left: 0, right: 0 }}><Note>採点は 開発元の AWS（NVD の 採点は まだ）。2.9.5 で 直っている。2026 年 12 月 26 日 時点</Note></div>
    </>
  );
};
const PhoneNo = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [at(0.58), at(0.8)], [0, 171], clamp));
  return (
    <Center gap={34}>
      <Title size={50} color={C.gold}>📱 空いている 電話番号 259 個を 調べた</Title>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(37, 34px)', gap: 7 }}>
        {Array.from({ length: 259 }, (_, k) => <div key={k} style={{ height: 34, borderRadius: 8, background: k < n ? '#dc2626' : '#334155' }} />)}
      </div>
      <Pop d={at(0.56)}><Title size={60} color={C.red}>{n} 個　前の人の アカウントに つながったまま</Title></Pop>
      <Pop d={at(0.8)}><Title size={40}>SMS で「パスワードを 忘れた」を 受け取れるかも しれない</Title></Pop>
      <Note>プリンストン大学の 研究（2021 年）。アメリカの 携帯電話会社の 番号と、6 つの 有名な サイト</Note>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const dead = f >= at(0.76);
  return (
    <Center gap={36}>
      <Row gap={70}>
        <Locker no={52} open={!dead} items={f < at(0.42) ? '👟\n📔' : ''} dead={dead} />
        <Pop d={at(0.8)}><Locker no={53} color="#15803d" /></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.38)}><Card color={GREEN} style={col(780, 130)}><Title size={38}>① 中を 空にして、鍵も 返してもらう</Title></Card></Pop>
        <Pop d={at(0.74)}><Card color={GREEN} style={col(780, 130)}><Title size={38}>② その 番号は、もう 使わない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [4], at: at(0.1) }, { lines: [10], at: at(0.5) }, { lines: [11], at: at(0.64) }, { lines: [12], at: at(0.75) }]} fontSize={31} width={1740} />
      <Caps items={[[at(0.11), '4　一度 使った 番号は、二度と 使わない', GREEN], [at(0.51), '10　ログインの 印を 消す', GREEN], [at(0.65), '11　日記を 消す', GREEN], [at(0.76), '12　名簿から 消す', GREEN]]} />
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  const left = (icon: string, t: string, n: number, d: number) => <Pop d={d}><Card color={GREEN} style={{ ...box(820), display: 'flex', justifyContent: 'space-between', padding: '20px 40px' }}><Title size={42}>{icon} {NO} 番の {t}</Title><Title size={42} color={GREEN}>{n} 件</Title></Card></Pop>;
  return (
    <Center row gap={80}>
      <Pop d={at(0.18)}><Phone page={OK.taroFirst as Page} color="#22c55e" h={620} /></Pop>
      <div style={{ width: 860, display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center' }}>
        <Pop d={at(0.2)}><Title size={60}>👨 太郎さん　<span style={{ color: GREEN }}>{OK.taroFirst.number} 番</span></Title></Pop>
        <Pop d={at(0.44)}><Title size={52} color={GREEN}>日記　{OK.taroFirst.count} 日分</Title></Pop>
        {left('📔', '日記', OK.left.diary, at(0.6))}
        {left('🔑', 'ログインの 印', OK.left.logins, at(0.7))}
      </div>
    </Center>
  );
};
const Check = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={30}>
        <Pop d={at(0.2)}><Card style={col(480, 150)}><Title size={46}>👋 退会する</Title></Card></Pop>
        <Title size={70} color={C.fire}>→</Title>
        <Pop d={at(0.32)}><Card style={col(480, 150)}><Title size={46}>🆕 登録する</Title></Card></Pop>
        <Title size={70} color={C.fire}>→</Title>
        <Pop d={at(0.4)}><Card color={GREEN} style={col(480, 150)}><Title size={46} color={GREEN}>空っぽか 見る</Title></Card></Pop>
      </Row>
      <Pop d={at(0.52)}><Title size={46} color={C.gold}>ほかの 場所にも、残っていないか</Title></Pop>
      <Row gap={36}>
        {([['🖼️', '写真'], ['🔍', '検索の 索引'], ['💾', 'バックアップ']] as const).map(([i, t], n) => <Pop key={t} d={at(0.54 + n * 0.1)}><Card style={col(460, 210)}><Title size={80}>{i}</Title><Title size={42}>{t}</Title></Card></Pop>)}
      </Row>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><Title size={62}>名簿から 消しても、番号に 付いた 物は 残る</Title></Pop>
      <Pop d={at(0.56)}><Title size={80} color={C.gold}>全部 消して、番号は 使い回さない</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-226', '使い回す 前に、前の 情報を 消していない'], ['ASVS V7.4.2', '退会したら、ログインを 全部 終わらせる'], ['ASVS V14.2.7', '要らなくなった 大事な データは 消す']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(620, 88), padding: '12px 30px' };
  return (
    <Center gap={22}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={46}>退会のときに、日記も 消すように 直した</Title></Row>
      <Pop d={at(0.04)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.14) }, { lines: [3], at: at(0.42) }]} fontSize={27} width={1400} /></Pop>
      <Pop d={at(0.6)}><Title size={46}>番号は 使い回したまま。<span style={{ color: C.gold }}>これで 安心？</span></Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.7)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　安心</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const after = f >= at(0.6);
  return (
    <Center row gap={80}>
      <div style={{ width: 640 }}>
        <Title size={40} color={C.dim}>👩 花子さんの 古い スマホ</Title><div style={{ height: 16 }} />
        <Phone page={after ? (HALF.oldPhoneAfterTaro as Page) : null} color={after ? C.red : '#94a3b8'} h={480} />
      </div>
      <div style={{ width: 880, display: 'flex', flexDirection: 'column', gap: 32, alignItems: 'center' }}>
        <Title size={64} color={C.red}>B　まだ 危ない</Title>
        <Pop d={at(0.18)}><Card style={box(860)}><Title size={42}>🔑 {NO} 番の ログインの 印　<span style={{ color: C.red }}>{HALF.left.logins} 件</span></Title></Card></Pop>
        <Pop d={at(0.62)}><Title size={46} color={C.red}>こんどは 太郎さんの 日記が 読まれる</Title></Pop>
        <Note>直後は「会員が 見つかりません」なので、気づきにくい</Note>
        <Note>halfway.py を 手元で 動かした 記録</Note>
      </div>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ジムのロッカー" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab122_reused_number" />,
  code: Code,
  leave: Leave,
  join: Join,
  open: Open,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  aws: Aws,
  phone: PhoneNo,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st3: St3,
  fix: Fix,
  fixRec: FixRec,
  check: Check,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab122_reused_number" at={useAt()} />,
};
