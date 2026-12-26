import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab123.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const INK = '#222';
type Rec = { rows: { n: number; name: string; day: string; nonce: string; read: boolean; text: string | null }[]; read: number };

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 14 });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][] }> = ({ items }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 60, marginBottom: 24 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={44} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** 便せん。録った手紙の文をそのまま出す */
const Letter: React.FC<{ who: string; text: string; w?: number; size?: number; color?: string }> = ({ who, text, w = 1200, size = 46, color = '#94a3b8' }) => (
  <div style={{ width: w, boxSizing: 'border-box', background: '#fffbeb', border: `8px solid ${color}`, borderRadius: 20, padding: '26px 44px', fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 18px 50px #0009' }}>
    <div style={{ fontSize: size * 0.8, color: '#0e7490', marginBottom: 8 }}>✉️ {who}</div>
    <div style={{ fontSize: size, lineHeight: 1.4 }}>{text}</div>
  </div>
);

/** 36 人の封筒。i 番目まで、読めたものが開く（録った read のとおり） */
const Grid: React.FC<{ rec: Rec; from: number; to: number; cell?: number; days?: boolean }> = ({ rec, from, to, cell = 112, days }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [from, to], [0, 36], clamp);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(9, ${cell}px)`, gap: 12 }}>
      {rec.rows.map((r, i) => {
        const me = r.n === 7;
        const open = r.read && i < k;
        return (
          <div key={r.n} style={{ height: cell, boxSizing: 'border-box', borderRadius: 16, background: open ? '#7f1d1d' : C.panel, border: `4px solid ${me ? C.gold : open ? C.red : days && r.day.endsWith('12') ? '#38bdf8' : C.line}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 900, color: me ? C.gold : C.text }}>
            <div style={{ fontSize: cell * 0.42, lineHeight: 1.1 }}>{me ? '👨' : open ? '📖' : '✉️'}</div>
            <div style={{ fontSize: 24 }}>{r.name}</div>
          </div>
        );
      })}
    </div>
  );
};

// --- 例え：ずらす数の表（五十音で本当にずらして計算する）
const KANA = [...'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん'];
const SHIFT = [3, 7, 2, 9, 4];
const MINE = [...'こんにちは'];
const HERS = [...'たろうすき'];
const shifted = (t: string[]) => t.map((c, i) => KANA[(KANA.indexOf(c) + SHIFT[i]) % KANA.length]);
const Tiles: React.FC<{ label: string; chars: (string | number)[]; color?: string; paper?: boolean }> = ({ label, chars, color = C.line, paper }) => (
  <Row gap={22}>
    <div style={{ width: 480 }}><Title size={40} color={color === C.line ? C.text : color}>{label}</Title></div>
    {chars.map((c, i) => <div key={i} style={{ width: 128, height: 118, boxSizing: 'border-box', borderRadius: 18, border: `5px solid ${color}`, background: paper ? '#fffbeb' : C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 900, fontSize: 66, color: paper ? INK : color === C.line ? C.text : color }}>{c}</div>)}
  </Row>
);
const plus = SHIFT.map((n) => `+${n}`);
const minus = SHIFT.map((n) => `−${n}`);

const Hook = () => {
  const at = useAt();
  return (
    <Center row gap={70}>
      <Pop><Grid rec={BAD as Rec} from={at(0.45)} to={at(0.8)} cell={100} /></Pop>
      <div style={{ width: 660, display: 'flex', flexDirection: 'column', gap: 36, alignItems: 'center' }}>
        <Title size={54} color={C.gold}>🔒 5 年後に 開く 手紙</Title>
        <Pop d={at(0.45)}><Title size={44}>今日、読めた 手紙</Title><Title size={150} color={C.red}>{BAD.read} 人分</Title></Pop>
        <Pop d={at(0.82)}><Title size={50}>🔑 鍵は <span style={{ color: C.red }}>持っていない</span></Title></Pop>
        <Note>手元の テスト用アプリの 記録<br />（人も 手紙も 架空のもの）</Note>
      </div>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Letter who="花子さんの 手紙" text={BAD.rows[11].text as string} color={C.red} w={1400} /></Pop>
      <Pop d={at(0.5)}><Title size={54} color={C.red}>👨 太郎さん 本人に、5 年 早く 読まれた</Title></Pop>
      <Pop d={at(0.74)}><Title size={48}>使ったのは、自分の 手紙 <span style={{ color: C.gold }}>1 通だけ</span></Title></Pop>
      <Pop d={at(0.86)}><Sticker>CWE-323</Sticker></Pop>
    </Center>
  );
};

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Tiles label="👨 太郎さんの 手紙" chars={MINE} paper /></Pop>
      <Pop d={at(0.2)}><Tiles label="ずらす数の 表" chars={plus} color={C.gold} /></Pop>
      <Pop d={at(0.42)}><Tiles label="✉️ 暗号" chars={shifted(MINE)} color="#38bdf8" /></Pop>
      <Pop d={at(0.6)}><Title size={46} color={GREEN}>表を 知らなければ、読めない</Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop d={at(0.32)}><Tiles label="👨 自分が 書いた 文字" chars={MINE} paper /></Pop>
      <Pop><Tiles label="✉️ 自分の 暗号" chars={shifted(MINE)} color="#38bdf8" /></Pop>
      <Pop d={at(0.66)}><Tiles label="ずらした 数" chars={plus} color={C.red} /></Pop>
      <Caps items={[[at(0.08), '全員の 手紙に、同じ 表を 使った', C.gold], [at(0.68), '引き算で、表が 分かった', C.red]]} />
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Tiles label="✉️ 花子さんの 暗号" chars={shifted(HERS)} color="#38bdf8" /></Pop>
      <Pop d={at(0.15)}><Tiles label="同じ 数だけ 戻す" chars={minus} color={C.gold} /></Pop>
      <Pop d={at(0.6)}><Tiles label="👩 花子さんの 手紙" chars={HERS} color={C.red} paper /></Pop>
      <Pop d={at(0.68)}><Title size={50} color={C.red}>読めてしまう</Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={40}><Card style={box(640)}><Title size={46}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(860)}><Title size={46}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={30}>
      {row('📄 ずらす数の 表', '鍵と nonce から できる「重ねる値」', 0)}
      {row('🔁 同じ 表を 全員に', '同じ nonce の 使い回し', at(0.2))}
      <Pop d={at(0.52)}><Title size={72} color={C.red}>CWE-323</Title></Pop>
      <Pop d={at(0.58)}><Title size={36} color={C.dim}>同じ 鍵と nonce の 組を、暗号で また 使っている</Title></Pop>
      <Note>nonce（ノンス）＝ 一度だけ 使う 値</Note>
    </Center>
  );
};

const App = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={52} color={C.gold}>🎍 2027 年 1 月 11 日（成人の日）と 12 日</Title>
      <Row gap={30}>
        <Pop d={at(0.1)}><Card style={col(480, 330)}><Title size={90}>📝</Title><Title size={42}>36 人が 書く</Title></Card></Pop>
        <Title size={70} color={C.fire}>→</Title>
        <Pop d={at(0.34)}><Card style={col(480, 330)}><Title size={90}>✉️📱</Title><Title size={40}>暗号の 封筒は<br />全員の スマホに</Title></Card></Pop>
        <Title size={70} color={C.fire}>→</Title>
        <Pop d={at(0.62)}><Card color={GREEN} style={col(480, 330)}><Title size={90}>🔑</Title><Title size={40} color={GREEN}>鍵は 5 年後に<br />運営が 配る</Title></Card></Pop>
      </Row>
      <Note>1〜20 番が 11 日、21〜36 番が 12 日に 書いた</Note>
    </Center>
  );
};
const Code = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.12) }, { lines: [4], at: at(0.48) }]} fontSize={38} width={1740} />
      <Caps items={[[at(0.13), '9　AES-GCM は、いまも 安全と される 暗号', GREEN], [at(0.49), '4　一度だけ 使う 値が、いつも 同じ', C.red]]} />
    </Center>
  );
};
const hex = (s: string, n = 12) => (s.slice(0, n * 2).match(/../g) ?? []).join(' ');
const utf8 = (s: string) => Array.from(new TextEncoder().encode(s), (b) => b.toString(16).padStart(2, '0')).join('');
const Hex: React.FC<{ label: string; v: string; color?: string }> = ({ label, v, color = C.line }) => (
  <Card color={color} style={{ width: 1640, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 40px' }}>
    <Title size={40} color={color === C.line ? C.text : color}>{label}</Title><Mono size={42} color={color === C.line ? C.text : color}>{hex(v)} …</Mono>
  </Card>
);
const MaskScene = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={48} color={C.gold}>同じ 鍵 ＋ 同じ nonce　→　いつも 同じ「重ねる値」</Title></Pop>
      <Pop d={at(0.42)}><Hex label={`👨 自分の 手紙「${REC.taroText.slice(0, 4)}…」`} v={utf8(REC.taroText)} /></Pop>
      <Pop d={at(0.55)}><Hex label="✉️ 自分の 封筒" v={BAD.taro} color="#38bdf8" /></Pop>
      <Pop d={at(0.76)}><Hex label="🎭 差 ＝ 重ねた 値" v={BAD.mask} color={C.red} /></Pop>
      <Note>最初の 12 バイト。差は XOR（ビットごとの 比べ算）で 計算した 記録</Note>
    </Center>
  );
};
const Read = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = BAD.rows.filter((r, i) => r.read && i < interpolate(f, [at(0.12), at(0.5)], [0, 36], clamp)).length;
  return (
    <Center row gap={60}>
      <Pop><Grid rec={BAD as Rec} from={at(0.12)} to={at(0.5)} cell={100} /></Pop>
      <div style={{ width: 680, display: 'flex', flexDirection: 'column', gap: 34, alignItems: 'center' }}>
        <Title size={46}>読めた 手紙</Title>
        <Title size={120} color={C.red}>{n} / 35</Title>
        <Pop d={at(0.42)}><Letter who={`${BAD.rows[24].name}さん`} text={BAD.rows[24].text as string} w={660} size={34} /></Pop>
        <Pop d={at(0.76)}><Title size={44} color={C.gold}>🔑 鍵を 使った 回数　0 回</Title></Pop>
      </div>
    </Center>
  );
};

const Krack = () => {
  const at = useAt();
  return (
    <>
      <div style={{ position: 'absolute', top: 80, left: 0, right: 0 }}><Title size={48} color={C.gold}>KRACK　CVE-2017-13077（2017 年 10 月）</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>📶 Wi-Fi の WPA2。規格 そのものの 弱点で、更新で 直せた</Title></div>
      <CvssCard score="6.8" sev="Medium" source="NVD CVSS 3.0" at={at} chips={[['AV:A', '電波の 届く 近さから'], ['PR:N', 'パスワード なしで'], ['C:H', '通信の 中身が もれる']]} />
      <div style={{ position: 'absolute', bottom: 290, left: 0, right: 0 }}><Note>NVD の 分類は CWE-330。発見者の 説明では「nonce の 使い回し」。https の 通信は、さらに 別の 暗号で 守られる</Note></div>
    </>
  );
};
const Strong = () => {
  const at = useAt();
  return (
    <>
      <div style={{ position: 'absolute', top: 80, left: 0, right: 0 }}><Title size={48} color={C.gold}>strongMan　CVE-2026-25998（CWE-323）</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>VPN の 管理画面。データベースの どの 欄も、同じ「重ねる値」で 暗号に</Title></div>
      <CvssCard score="7.5" sev="High" source="NVD CVSS 3.1" at={at} chips={[['AC:L', 'むずかしい 条件が ない'], ['PR:N', 'ログイン なしで'], ['C:H', '情報が 大きく もれる']]} />
      <div style={{ position: 'absolute', bottom: 290, left: 0, right: 0 }}><Note>読むには、データベースの 中身を 手に入れる 必要が ある。2026 年 12 月 26 日に 確認</Note></div>
    </>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.1) }, { lines: [10], at: at(0.48) }]} fontSize={30} width={1740} />
      <Caps items={[[at(0.11), '9　1 通ごとに、新しい nonce', GREEN], [at(0.49), '10　封筒の 先頭に 付けて 渡す', GREEN], [at(0.76), 'nonce は 見られても よい。2 回 使わない ことが 大事', C.gold]]} />
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop><Grid rec={OK as Rec} from={at(0.4)} to={at(0.6)} cell={100} /></Pop>
      <div style={{ width: 700, display: 'flex', flexDirection: 'column', gap: 30, alignItems: 'center' }}>
        <Pop d={at(0.2)}><Card color={GREEN} style={box(680)}><Title size={44}>nonce　<span style={{ color: GREEN }}>{OK.nonces} 種類</span></Title><div style={{ height: 10 }} />{[6, 11, 12].map((i) => <div key={i} style={{ textAlign: 'center' }}><Mono size={28} color={C.dim}>{OK.rows[i].name.padEnd(4, '　')} {OK.rows[i].nonce}</Mono></div>)}</Card></Pop>
        <Pop d={at(0.42)}><Title size={44}>👨 太郎さんが 読めた</Title><Title size={120} color={GREEN}>{OK.read} 人</Title></Pop>
        <Pop d={at(0.68)}><Title size={42} color={C.gold}>🔑 5 年後の 鍵で　{OK.opensIn2032} 人とも 開く</Title></Pop>
      </div>
    </Center>
  );
};
const Check = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={50} color={C.gold}>同じ 文を、2 回 暗号に してみる</Title>
      <Row gap={50}>
        <Pop d={at(0.38)}><Card color={C.red} style={col(720, 300)}><Title size={48} color={C.red}>同じ 結果</Title><Mono size={34}>{hex(BAD.taro, 8)}</Mono><Mono size={34}>{hex(BAD.taro, 8)}</Mono><Title size={42} color={C.red}>危ない</Title></Card></Pop>
        <Pop d={at(0.5)}><Card color={GREEN} style={col(720, 300)}><Title size={48} color={GREEN}>毎回 違う</Title><Mono size={34}>{hex(OK.taro, 8)}</Mono><Mono size={34}>{hex(OK.hanako, 8)}</Mono><Title size={42} color={GREEN}>よい しるし</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Card style={box(1500)}><Title size={42}>📦 nonce を 自動で 作る ライブラリを 選ぶ</Title></Card></Pop>
      <Note>結果の 値は、手紙の 先頭の 記録から（どちらも「五年後の」で 始まる）。乱数で 作るときも、1 つの 鍵で 使う 回数には 上限が ある</Note>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><Title size={60}>強い 暗号でも、nonce を 使い回すと 読める</Title></Pop>
      <Pop d={at(0.66)}><Title size={80} color={C.gold}>1 通ごとに、新しく 作る</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-323', '同じ 鍵と nonce の 組を、また 使う'], ['OWASP A04:2025', '暗号化の 失敗'], ['ASVS V11.3.4', '一度だけ 使う 値を、2 回 使わない']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(620, 88), padding: '12px 30px' };
  return (
    <Center gap={30}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={46}>nonce を、日付から 作るように 直した</Title></Row>
      <Pop d={at(0.04)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.14) }]} fontSize={34} width={1500} /></Pop>
      <Pop d={at(0.42)}><Title size={46}>毎日、違う 値に なる。<span style={{ color: C.gold }}>これで 安心？</span></Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.7)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　安心</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Grid rec={HALF as Rec} from={at(0.5)} to={at(0.75)} cell={100} days />
      <div style={{ width: 700, display: 'flex', flexDirection: 'column', gap: 32, alignItems: 'center' }}>
        <Title size={64} color={C.red}>B　まだ 危ない</Title>
        <Pop d={at(0.2)}><Card style={box(680)}><Title size={40}>1/11 の 20 人は、同じ nonce</Title></Card></Pop>
        <Pop d={at(0.55)}><Title size={44}>読めた 手紙</Title><Title size={120} color={C.red}>{HALF.read} 人</Title></Pop>
        <Title size={34} color="#38bdf8">青い 枠 ＝ 1/12 に 書いた 16 人</Title>
        <Note>halfway.py を 手元で 動かした 記録</Note>
      </div>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ずらす数の表" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab123_opened_early" />,
  app: App,
  code: Code,
  mask: MaskScene,
  read: Read,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  krack: Krack,
  strong: Strong,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  fix: Fix,
  fixRec: FixRec,
  check: Check,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab123_opened_early" at={useAt()} />,
};
