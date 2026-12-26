import { interpolate, useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { Terminal } from '../../parts/Terminal';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab129.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const INK = '#222';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 12 });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][] }> = ({ items }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 60 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={46} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** 120 組。1 マスが 1 組。予約中＝緑、取り消し＝赤 */
const Groups: React.FC<{ gone: number[]; from: number; to: number; cols?: number; size?: number }> = ({ gone, from, to, cols = 30, size = 44 }) => {
  const f = useCurrentFrame();
  const k = Math.floor(interpolate(f, [from, to], [0, REC.count], clamp));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap: 7 }}>
      {Array.from({ length: REC.count }, (_, i) => <div key={i} style={{ width: size, height: size, borderRadius: 8, background: i < k && gone.includes(i + 1) ? C.red : GREEN }} />)}
    </div>
  );
};
const Count: React.FC<{ label: string; n: number; unit?: string; color: string; w?: number }> = ({ label, n, unit = '組', color, w = 520 }) => (
  <Card color={color} style={{ ...col(w, 180), padding: 16 }}><Title size={34} color={C.dim}>{label}</Title><Title size={76} color={color}>{n} <span style={{ fontSize: 40 }}>{unit}</span></Title></Card>
);

/** 花子さんの予約の札。状態は記録したまま */
const Booking: React.FC<{ status: string; w?: number }> = ({ status, w = 660 }) => {
  const ng = status !== '予約中';
  return (
    <div style={{ width: w, background: '#fff', border: `8px solid ${ng ? C.red : GREEN}`, borderRadius: 18, overflow: 'hidden', boxSizing: 'border-box', fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center' }}>
      <div style={{ background: '#dcefd2', fontSize: 34, padding: '12px 0' }}>⛺ キャンプ場の 予約</div>
      <div style={{ padding: '24px 24px 28px', lineHeight: 1.4 }}>
        <div style={{ fontSize: 50 }}>山田 花子 様</div>
        <div style={{ fontSize: 72, color: ng ? '#d9103a' : '#15803d' }}>{status}</div>
      </div>
    </div>
  );
};
/** 届いたメール。文とリンクは記録したまま */
const Mail: React.FC<{ w?: number }> = ({ w = 700 }) => {
  const [a, b] = [...BAD.mail.matchAll(/>([^<>]+)</g)].map((m) => m[1]);
  return (
    <div style={{ width: w, background: '#fff', borderRadius: 18, overflow: 'hidden', boxSizing: 'border-box', fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center', border: '8px solid #cbd5e1' }}>
      <div style={{ background: '#e2e8f0', fontSize: 34, padding: '12px 0' }}>📩 花子さんへの メール</div>
      <div style={{ padding: '30px 24px 34px', fontSize: 40, lineHeight: 1.7 }}>{a}<div style={{ color: '#1d4ed8', textDecoration: 'underline' }}>{b}</div></div>
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={70}>
        <Pop><Booking status={BAD.status} w={700} /></Pop>
        <Pop d={at(0.66)}><Mail /></Pop>
      </Row>
      <Row gap={50}>
        <Pop d={at(0.36)}><Card color={C.gold} style={{ padding: '22px 44px' }}><Title size={46}>リンクを 押した 回数　<span style={{ color: C.gold, fontSize: 68 }}>{BAD.pushed} 回</span></Title></Card></Pop>
        <Pop d={at(0.76)}><Card color={C.gold} style={{ padding: '22px 44px' }}><Title size={46}>メールは <span style={{ color: C.gold, fontSize: 68 }}>まだ 未開封</span></Title></Card></Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録（キャンプ場も 人も メール会社も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={52}>確認の メールを、{REC.count} 組に 送っただけ</Title></Pop>
      <Pop d={4}><Groups gone={BAD.canceled} from={at(0.2)} to={at(0.5)} /></Pop>
      <Row gap={50}>
        <Pop d={at(0.42)}><Count label="消えた 予約" n={BAD.count} color={C.red} /></Pop>
        <Pop d={at(0.6)}><Count label="リンクを 押した 人" n={BAD.pushed} unit="人" color={C.gold} /></Pop>
      </Row>
      <Pop d={at(0.78)}><Row gap={36}><Title size={50}>では、だれが 開いた？</Title><Sticker>CWE-650</Sticker></Row></Pop>
    </Center>
  );
};

/** 店のドアが並ぶ廊下。警備員が左から順に開けて見る */
const DOORS = ['事務所', '倉庫', '更衣室', '冷凍室'];
const Shop: React.FC<{ opens: number[]; cut?: number; button?: boolean; press?: number }> = ({ opens, cut, button, press }) => {
  const f = useCurrentFrame();
  const W = 330;
  const off = (cut !== undefined && f >= cut) || (press !== undefined && f >= press);
  const xs = opens.map((_, i) => i * W + W / 2);
  const x = opens.length > 1 ? interpolate(f, opens, xs, clamp) : xs[0];
  return (
    <div style={{ width: W * 4, position: 'relative' }}>
      <div style={{ display: 'flex' }}>
        {DOORS.map((d, i) => {
          const o = interpolate(f, [opens[i], opens[i] + 10], [0, 1], clamp);
          const ice = i === 3;
          return (
            <div key={d} style={{ width: W, padding: '0 22px', boxSizing: 'border-box' }}>
              <div style={{ height: 56 }}><Title size={36} color={ice ? '#7dd3fc' : C.dim}>{d}</Title></div>
              <div style={{ height: 262, position: 'relative', border: '8px solid #64748b', background: ice ? (off ? '#3b2f2f' : '#164e63') : '#1e293b', boxSizing: 'border-box', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, opacity: o }}>
                  <div style={{ fontSize: 76, lineHeight: 1.2 }}>{ice ? (off ? '💧' : '🍨') : ['🗄️', '📦', '👕'][i]}</div>
                  {ice && <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 32, color: '#fff', background: off ? C.red : '#15803d', borderRadius: 8, padding: '2px 16px' }}>電源 {off ? '切' : '入'}</div>}
                  {ice && button && <div style={{ fontSize: 32, fontFamily: sans, fontWeight: 900, color: INK, background: C.gold, borderRadius: 30, padding: '4px 20px', transform: `scale(${press !== undefined && f >= press && f < press + 8 ? 0.82 : 1})` }}>切る ボタン</div>}
                </div>
                <div style={{ position: 'absolute', inset: 0, background: ice ? '#0e7490' : '#475569', transformOrigin: 'left', transform: `scaleX(${1 - o * 0.9})`, borderRight: '8px solid #cbd5e1' }} />
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ height: 12, background: '#94a3b8' }} />
      <div style={{ height: 104, position: 'relative' }}>
        <div style={{ position: 'absolute', left: x - 45, top: 2, fontSize: 86, lineHeight: 1.1 }}>{press !== undefined && f >= press - 14 ? '🧑‍🍳' : '💂'}</div>
      </div>
    </div>
  );
};
const J1 = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Title size={50}>🔦 夜の 見回り：ドアを 開けて、<span style={{ color: C.gold }}>見るだけ</span></Title></Pop>
      <Pop d={4}><Shop opens={[at(0.24), at(0.36), at(0.48), 99999]} /></Pop>
      <Pop d={at(0.78)}><Title size={50} color={GREEN}>「見るだけ」の 約束だから、どのドアも 開ける</Title></Pop>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Title size={50}>冷凍室は、<span style={{ color: C.red }}>ドアを 開けると 電源が 切れる</span> 作り</Title></Pop>
      <Pop d={4}><Shop opens={[-40, -30, -20, at(0.5)]} cut={at(0.66)} /></Pop>
      <Pop d={at(0.76)}><Title size={50} color={C.red}>見ただけなのに、アイスが 全部 溶けた</Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={40}><Card style={box(660)}><Title size={44}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(880)}><Title size={44}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={28}>
      {row('💂 見回りの 警備員さん', 'メールを 点検する プログラム', 0)}
      {row('🚪 ドアを 開けて 見る', 'リンクを 開く（GET）', at(0.26))}
      {row('🔌 開けると 電源が 切れる', '開かれただけで 予約を 取り消す', at(0.44))}
      <Pop d={at(0.76)}><Title size={72} color={C.red}>CWE-650</Title></Pop>
      <Pop d={at(0.8)}><Title size={36} color={C.dim}>「GET なら 何も 変わらない」という 思いこみに 頼る</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.32) }, { lines: [9], at: at(0.48) }]} fontSize={38} width={1760} />
      <Caps items={[[at(0.33), '6　リンクの 合言葉（token）で、予約を 探す', C.gold], [at(0.49), '9　すぐに 取り消す', C.red], [at(0.72), 'だれが どう 開いたか（method・agent）は 見ていない', C.gold]]} />
    </Center>
  );
};
const Log = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={30}>
        <Pop><Card style={col(400, 200)}><Title size={60}>⛺</Title><Title size={36}>予約サイト</Title></Card></Pop>
        <Pop d={at(0.06)}><Title size={44} color={C.fire}>📩 →</Title></Pop>
        <Pop d={at(0.08)}><Card color={C.gold} style={col(520, 200)}><Title size={60}>🔍</Title><Title size={36}>メール会社の 点検が 開く</Title></Card></Pop>
        <Pop d={at(0.62)}><Title size={44} color={C.dim}>→</Title></Pop>
        <Pop d={at(0.62)}><Card style={col(400, 200)}><Title size={60}>👩</Title><Title size={36}>花子さんは まだ</Title></Card></Pop>
      </Row>
      <Pop d={at(0.2)}><Terminal title="サーバーの 記録" lines={[...BAD.log]} at={at(0.24)} perLine={10} fontSize={36} width={1640} /></Pop>
      <Pop d={at(0.78)}><Row gap={30}><Title size={52}>花子さんの 予約</Title><Title size={52} color={C.fire}>→</Title><Title size={72} color={C.red}>{BAD.status}</Title></Row></Pop>
    </Center>
  );
};
type By = Record<string, { all: number; gone: number }>;
const Mailers: React.FC<{ by: By; ds: number[] }> = ({ by, ds }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
    {Object.entries(by).map(([m, v], i) => {
      const agent = (REC.agents as Record<string, string | null>)[m];
      const color = v.gone ? C.red : GREEN;
      return (
        <Pop key={m} d={ds[i]}>
          <Card color={color} style={{ width: 1640, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 30, padding: '18px 36px' }}>
            <div style={{ width: 360, textAlign: 'left', fontFamily: sans, fontWeight: 900, fontSize: 42, color: C.text }}>{m}</div>
            <div style={{ flex: 1, fontFamily: sans, fontWeight: 900, fontSize: 30, color: C.dim }}>{agent ? <>🔍 点検あり<br /><span style={{ fontFamily: mono, fontSize: 25 }}>{agent}</span></> : '点検なし'}</div>
            <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 34, color: C.dim }}>{v.all} 組 のうち</div>
            <div style={{ width: 290, textAlign: 'right', fontFamily: sans, fontWeight: 900, fontSize: 46, color }}>{v.gone} 組 消えた</div>
          </Card>
        </Pop>
      );
    })}
  </div>
);
const All = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={48}>{REC.count} 組に、確認の メールを 送る</Title></Pop>
      <Mailers by={BAD.by} ds={[at(0.16), at(0.38), at(0.7)]} />
      <Pop d={at(0.56)}><Title size={56} color={C.red}>合わせて {BAD.count} 組が 取り消し</Title></Pop>
    </Center>
  );
};

const Google = () => {
  const at = useAt();
  const link = (t: string, d: number, bad?: boolean) => {
    const f = useCurrentFrame();
    const hit = f >= d;
    return <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 40, color: hit ? (bad ? '#d9103a' : '#7c3aed') : '#1d4ed8', textDecoration: 'underline', background: hit ? (bad ? '#fecdd3' : '#ede9fe') : 'transparent', borderRadius: 8, padding: '6px 16px' }}>{t}{hit ? '　👈 開いた' : ''}</div>;
  };
  return (
    <Center gap={34}>
      <Pop><Title size={52} color={C.gold}>2005 年 5 月　Google Web Accelerator</Title></Pop>
      <Row gap={70}>
        <Pop d={at(0.12)}><div style={{ width: 700, background: '#fff', borderRadius: 18, padding: '30px 40px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Title size={34} color="#555">メモの ページ</Title>
          {link('次の ページ', at(0.28))}{link('編集する', at(0.36))}{link('削除する', at(0.58), true)}
        </div></Pop>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
          <Pop d={at(0.2)}><Card color={C.gold} style={box(820)}><Title size={40}>先に 開いておき、表示を 速くする</Title></Card></Pop>
          <Pop d={at(0.76)}><Card color={C.red} style={box(820)}><Title size={40} color={C.red}>Backpack の ページが 消えた</Title></Card></Pop>
          <Pop d={at(0.84)}><Card style={box(820)}><Title size={34}>「本当に 削除しますか？」の<br />JavaScript の 確認も、効かなかった</Title></Card></Pop>
        </div>
      </Row>
      <Note>Backpack の 開発元の ブログ（2005 年 5 月 6 日）から。左の ページは イメージ</Note>
    </Center>
  );
};
const Cve = () => (
  <>
    <div style={{ position: 'absolute', top: 80, left: 0, right: 0 }}><Title size={48} color={C.gold}>CVE-2026-135387　HortusFox（植物の 管理ソフト）</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>管理者の 操作を、GET でも 受け付けていた（CWE-650・CWE-352）</Title></div>
    <CvssCard source="CVSS 3.1" score="7.1" sev="High" at={useAt()} chips={[['AV:N', 'ネットワークから'], ['PR:N', 'ログインは いらない'], ['UI:R', '管理者が リンクを 開く']]} />
    <div style={{ position: 'absolute', bottom: 285, left: 0, right: 0 }}><Note>GitHub が 付けた 値（NVD に 掲載。2026 年 12 月 26 日 時点）。6.2 で、GET の 道は ふさがれた</Note></div>
  </>
);

const J3 = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Title size={50}>ドアは 開けても <span style={{ color: GREEN }}>何も 起きない</span>。電源は <span style={{ color: C.gold }}>中の ボタン</span>で</Title></Pop>
      <Pop d={4}><Shop opens={[-40, -30, -20, at(0.16)]} button press={at(0.84)} /></Pop>
      <Caps items={[[at(0.52), '見回りの 人は、ボタンは 押さない', GREEN], [at(0.76), '切りたい 人だけが、押す', C.gold]]} />
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={22}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [10, 11], at: at(0.14) }, { lines: [2], at: at(0.52) }, { lines: [12], at: at(0.74) }]} fontSize={25} width={1720} />
      <Caps items={[[at(0.15), '10　POST でなければ、見せるだけ', GREEN], [at(0.53), '2　押すと POST が 届く ボタン', C.gold], [at(0.75), '12　POST のときだけ、取り消す', GREEN]]} />
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Groups gone={OK.canceled} from={at(0.1)} to={at(0.4)} cols={40} size={32} /></Pop>
      <Row gap={50}>
        <Pop d={at(0.2)}><Count label="点検が 開いた" n={OK.requests} unit="回" color={C.gold} /></Pop>
        <Pop d={at(0.42)}><Count label="消えた 予約" n={OK.count} color={GREEN} /></Pop>
      </Row>
      <Pop d={at(0.6)}><Terminal title="花子さんが 自分で リンクを 開き、ボタンを 押す" lines={[...OK.person.log]} at={at(0.62)} perLine={16} fontSize={32} width={1560} /></Pop>
      <Pop d={at(0.8)}><Title size={48} color={GREEN}>取り消されたのは、花子さんの {OK.person.canceled.length} 組だけ</Title></Pop>
    </Center>
  );
};
const Check = () => {
  const at = useAt();
  const line = (icon: string, a: string, b: string, d: number) => <Pop d={d}><Card color={GREEN} style={{ ...box(1660), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36, padding: '24px 40px' }}><Title size={64}>{icon}</Title><Title size={42} color={C.dim}>{a}</Title><Title size={56} color={C.fire}>→</Title><Title size={42} color={GREEN}>{b}</Title></Card></Pop>;
  return (
    <Center gap={34}>
      {line('🗑️', '削除・承認・配信停止', '変える 操作は、GET で 受けない', at(0.02))}
      {line('🎫', 'ログイン中の ボタン', 'CSRF の 対策（トークンなど）も 足す', at(0.46))}
      {line('📨', '取り消した 後', '本人に 知らせて、元に もどせるように', at(0.76))}
      <Note>メールの「ワンクリックで 配信停止」も、同じ 理由で POST と 決められている（RFC 8058、2017 年）</Note>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><Title size={68}>リンクを 開くのは、<span style={{ color: C.red }}>人だけではない</span></Title></Pop>
      <Pop d={at(0.44)}><Title size={62} color={C.gold}>GET は 見せるだけ。<br />変えるのは、ボタンの POST で</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-650', '「GET なら 変わらない」に 頼る'], ['ASVS V3.5.3', '大事な 操作は、POST などで 受ける'], ['RFC 9110 9.2.1', 'GET は「見るだけ」の 要求']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(720, 88), padding: '12px 30px' };
  return (
    <Center gap={22}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={46}>点検の プログラムを、<span style={{ color: C.gold }}>名前で 断る</span></Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [6, 7], at: at(0.16) }]} fontSize={25} width={1600} /></Pop>
      <Pop d={at(0.56)}><Title size={46}>これで 直る？</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.68)}><Card style={w}><Title size={42}><span style={{ color: C.gold }}>A</span>　直る</Title></Card></Pop>
        <Pop d={at(0.78)}><Card style={w}><Title size={42}><span style={{ color: C.gold }}>B</span>　まだ 予約が 消える</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={64} color={C.red}>B　まだ 予約が 消える</Title>
      <Mailers by={HALF.by} ds={[at(0.1), at(0.14), at(0.18)]} />
      <Pop d={at(0.64)}><Title size={56} color={C.red}>花子さんも 入れて、まだ {HALF.count} 組が 取り消し</Title></Pop>
      <Note>halfway.py を 手元で 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="開けただけで切れる電源" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab129_opened_door" />,
  code: Code,
  log: Log,
  all: All,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  google: Google,
  cve: Cve,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  fixRec: FixRec,
  check: Check,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab129_opened_door" at={useAt()} />,
};
