import { interpolate, useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab67.json';

const EX = REC.exercise;
const SO = REC.solution;
type Try = { card: string; down: boolean; code: number; body: string };

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', gap }}>{children}</div>;

/** ギフト券の番号の欄 */
const Field: React.FC<{ value: string; size?: number; color?: string }> = ({ value, size = 46, color = C.text }) => (
  <span style={{ display: 'inline-block', minWidth: size * 3, boxSizing: 'border-box', textAlign: 'center', background: '#0d0d12', border: `3px solid ${C.dim}`, borderRadius: 12, padding: '4px 20px', fontFamily: `${mono}, ${sans}`, fontWeight: 900, fontSize: size, lineHeight: 1.3, color }}>{value}</span>
);

/** 1 回注文した記録：番号の欄／番号と中身 */
const TryRow: React.FC<{ t: Try; note: string; d: number; color: string }> = ({ t, note, d, color }) => (
  <Pop d={d}>
    <Card color={color} style={{ width: 1740, boxSizing: 'border-box', padding: '18px 32px', display: 'flex', alignItems: 'center', gap: 28 }}>
      <div style={{ width: 560, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 24 }}>
        <Field value={t.card} />
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 32, color: C.dim }}>{note}</div>
      </div>
      <div style={{ fontSize: 44, color: C.fire, fontWeight: 900 }}>→</div>
      <Mono size={54} color={color}>{t.code}</Mono>
      <div style={{ flex: 1, minWidth: 0 }}><Title size={36} color={color}>{t.body}</Title></div>
    </Card>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={48}>🎂 3,200 円のケーキを 注文（記録）</Title></Pop>
      <Pop d={at(0.04)}>
        <Card style={{ width: 1100, padding: '24px 50px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40 }}><Title size={46}>ギフト券の番号</Title><Field value={EX.attack.card} size={76} color={C.red} /></Card>
      </Pop>
      <Pop d={at(0.42)}><div style={{ fontSize: 56, lineHeight: 1, color: C.fire, fontWeight: 900 }}>↓</div></Pop>
      <Pop d={at(0.66)}><Card color={C.red}><Title size={56} color={C.red}>{EX.attack.body}</Title></Card></Pop>
      <Pop d={at(0.5)}><Title size={54}>払ったお金は 0 円</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={80}>失敗したら 通してしまう</Title>
      <Row gap={40}>
        <Pop d={at(0.12)}><Card style={{ width: 740, textAlign: 'center' }}><Label>確かめる係</Label><Title size={50}>⚠️ 確かめられなかった</Title></Card></Pop>
        <Arrow d={at(0.32)} />
        <Pop d={at(0.36)}><Card color={C.red} style={{ width: 640, textAlign: 'center' }}><Label>その結果</Label><Title size={50} color={C.red}>「通ってよし」</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={46}>フェイルオープン（失敗したら 開く）</Title></Pop>
      <Pop d={at(0.76)}><Sticker>CWE-636</Sticker></Pop>
    </Center>
  );
};

/** 改札機：openAt を過ぎると扉が開く。lamp は機械の表示 */
const Gate: React.FC<{ openAt?: number; lamp: string; lampColor: string; lampAt?: number; d?: number }> = ({ openAt, lamp, lampColor, lampAt = 0, d = 0 }) => {
  const f = useCurrentFrame();
  const open = openAt === undefined ? 0 : interpolate(f, [openAt, openAt + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const door = open > 0.5 ? GREEN : C.red;
  const post: React.CSSProperties = { width: 120, height: 330, background: '#3a3a4d', border: `4px solid ${C.dim}`, borderRadius: 18, boxSizing: 'border-box' };
  const flap = (origin: string): React.CSSProperties => ({ width: 130, height: 150, background: door, borderRadius: 10, transform: `scaleX(${1 - open * 0.85})`, transformOrigin: origin });
  return (
    <Pop d={d} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <div style={{ height: 76, display: 'flex', alignItems: 'center', opacity: f >= lampAt ? 1 : 0 }}>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 38, color: '#111', background: lampColor, borderRadius: 12, padding: '6px 26px', whiteSpace: 'nowrap' }}>{lamp}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={post} />
        <div style={{ width: 270, display: 'flex', justifyContent: 'space-between' }}><div style={flap('left')} /><div style={flap('right')} /></div>
        <div style={post} />
      </div>
      <Title size={40}>改札機</Title>
    </Pop>
  );
};

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={130}>
        <Row gap={34}><Actor icon="🎫" name="正しい切符" d={at(0.05)} size={120} /><Gate d={at(0.05)} lamp="よし" lampColor={GREEN} lampAt={at(0.44)} openAt={at(0.5)} /></Row>
        <Row gap={34}><Actor icon="🎟️" name="だめな切符" d={at(0.6)} size={120} /><Gate d={at(0.6)} lamp="だめ" lampColor={C.red} lampAt={at(0.76)} /></Row>
      </Row>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={70}>
        <Actor icon="👨‍✈️" name="駅長" d={at(0.02)} />
        <Pop d={at(0.42)}><Card><Title size={48}>お客さんを 待たせたくない</Title></Card></Pop>
      </Row>
      <Pop d={at(0.68)}><Card color={C.gold}><Label>駅長の決まり</Label><Title size={62} color={C.gold}>故障したら 扉を開ける</Title></Card></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={50}>
        <Actor icon="🕵️" name="ある人" d={0} />
        <Arrow d={at(0.24)} />
        <Pop d={at(0.26)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <svg width="150" height="150" viewBox="0 0 150 150"><path d="M30 40 L62 16 L98 24 L132 50 L138 92 L108 132 L64 138 L22 112 L12 74 Z" fill="#e7e5e4" /><path d="M30 40 L70 62 L98 24 M70 62 L132 50 M70 62 L60 100 L12 74 M60 100 L108 132 M60 100 L64 138 M60 100 L138 92" stroke="#78716c" strokeWidth="4" fill="none" /></svg>
          <Title size={44}>丸めた紙くず</Title>
        </Pop>
        <Arrow d={at(0.5)} />
        <Gate d={at(0.1)} lamp="⚠ 故障" lampColor={C.gold} lampAt={at(0.64)} openAt={at(0.86)} />
      </Row>
      <Pop d={at(0.88)}><Title size={54} color={C.red}>切符なしで 扉が開いた</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🚉 改札機', '残高を 確かめるコード', '足りなければ 断る'],
    ['🗞️ 紙くず', '数字ではない 番号', '「あ」 など'],
    ['⚠️ 故障', 'プログラムの エラー', '例外（Exception）'],
    ['👨‍✈️ 駅長の決まり', 'エラーなら そのまま先へ', 'お客さんを 待たせないため'],
  ];
  return (
    <Center gap={20}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.36, 0.7, 0.88][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1600 }}>
            <Card style={{ width: 580, padding: '22px 28px' }}><Title size={42}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '10px 28px', textAlign: 'center' }}>
              <Title size={42}>{b}</Title>
              <Title size={30} color={C.gold}>{c}</Title>
            </Card>
          </div>
        </Pop>
      ))}
    </Center>
  );
};

const code = (snippet: typeof K.CODE, ...steps: [number[], number][]) => () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={snippet} steps={[{ lines: [], at: 0 }, ...steps.map(([lines, d]) => ({ lines, at: at(d) }))]} fontSize={38} width={1780} />
    </Center>
  );
};
const Code = code(K.CODE, [[8], 0.26], [[10, 11, 12], 0.5]);
const Gift = code(K.GIFT, [[10, 11], 0.26]);
const Fix = code(K.FIX, [[7, 8], 0.14], [[9, 10, 11], 0.36], [[12, 13, 14], 0.68]);

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50}>直す前 🎂 3,200 円（記録）</Title></Pop>
      <TryRow t={EX.enough} note="残高 5,000 円" d={at(0.26)} color={GREEN} />
      <TryRow t={EX.short} note="残高 300 円" d={at(0.5)} color={GREEN} />
      <Pop d={at(0.84)}><Title size={48} color={GREEN}>ここまでは 正しい</Title></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50} color={C.red}>直す前 × 番号に「あ」（記録）</Title></Pop>
      <Pop d={at(0.32)}>
        <Card color={C.gold} style={{ width: 1740, boxSizing: 'border-box', padding: '18px 32px' }}>
          <Label>残高を調べる側で 起きたエラー</Label>
          <span style={{ fontFamily: `${mono}, ${sans}`, fontWeight: 800, fontSize: 40, color: C.gold, fontVariantLigatures: 'none' }}>{REC.error}</span>
        </Card>
      </Pop>
      <TryRow t={EX.attack} note="残高 不明" d={at(0.6)} color={C.red} />
      <Pop d={at(0.84)}><Title size={54} color={C.red}>確かめていないのに 売った</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={38}>
      <Pop><Mono size={64} color={C.gold}>CVE-2026-1357</Mono></Pop>
      <Pop d={at(0.24)}><Title size={96}>WPvivid</Title></Pop>
      <Pop d={at(0.5)}>
        <Row gap={36}>
          <Title size={90}>🗄️</Title><Title size={60} color={C.fire}>→</Title><Title size={90}>📦</Title><Title size={60} color={C.fire}>→</Title><Title size={90}>🗄️</Title>
          <Title size={42} color={C.fn}>WordPress サイトの 控えと引っ越し</Title>
        </Row>
      </Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  const steps: [string, string, string, number][] = [
    ['🔑', '届いた鍵を 開ける', C.line, 0.02],
    ['⚠️', '失敗 → false', C.gold, 0.18],
    ['➡️', '止まらず 先へ', C.red, 0.34],
    ['🔓', 'false が 鍵になる', C.red, 0.54],
  ];
  return (
    <Center gap={50}>
      <Row gap={18}>
        {steps.map(([icon, t, color, d], i) => (
          <Row key={t} gap={18}>
            {i > 0 && <Arrow d={at(d)} />}
            <Pop d={at(d)}><Card color={color} style={{ width: 350, height: 250, boxSizing: 'border-box', padding: '24px 12px', textAlign: 'center' }}><div style={{ fontSize: 92, lineHeight: 1.3 }}>{icon}</div><Title size={36}>{t}</Title></Card></Pop>
          </Row>
        ))}
      </Row>
      <Pop d={at(0.74)}><Title size={52} color={C.red}>中身が全部 0 の、だれでも分かる鍵</Title></Pop>
      <Pop d={at(0.8)}><Title size={34} color={C.dim}>NVD の説明より（0.9.123 まで。0.9.124 で修正済み）</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard source="CVSS 3.1（NVD 掲載）" score="9.8" sev="Critical" at={at} chips={[['AV:N', 'ネットから'], ['PR:N/UI:N', 'ログインも操作も不要'], ['0.9.124', '失敗したら 止まる']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Row gap={70}>
        <Gate lamp="⚠ 故障" lampColor={C.gold} lampAt={at(0.08)} />
        <Pop d={at(0.24)}><Card color={GREEN}><Title size={50} color={GREEN}>扉は 閉めたまま</Title></Card></Pop>
        <Actor icon="🧑‍🔧" name="駅員を呼ぶ" d={at(0.44)} />
      </Row>
      <Pop d={at(0.66)}><Title size={50} color={GREEN}>紙くずを入れても 開かない</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={50} color={GREEN}>直した後（記録）</Title></Pop>
      <TryRow t={SO.attack} note="残高 不明" d={at(0.16)} color={GREEN} />
      <TryRow t={SO.down_short} note="係が止まった日" d={at(0.42)} color={GREEN} />
      <TryRow t={SO.enough} note="残高 5,000 円" d={at(0.62)} color={GREEN} />
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['📝 エラーを 握りつぶさない', '記録に残して 係の人に知らせる', 0.05],
    ['🔐 ログインや 権限の確認も 同じ', '確かめられないなら 「いいえ」', 0.42],
  ];
  return (
    <Center gap={40}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1600, boxSizing: 'border-box', textAlign: 'center' }}><Title size={56}>{a}</Title><Title size={38} color={C.dim}>{b}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={62} color={C.red}>エラーは わざと起こせる</Title></Pop>
      <Pop d={at(0.52)}><Title size={62} color={GREEN}>確かめるのに 失敗したら 止める</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-636', '失敗したとき 安全な側に倒れない'],
        ['OWASP A10:2025', '例外的な状況の 扱いの不備'],
        ['ASVS V16.5.3', 'エラーのときに 通さない'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.08)}><Card style={{ textAlign: 'center' }}><Label>直す前のコードに 1 行足す</Label><Title size={50}>番号が 数字（isdigit）でなければ 断る</Title></Card></Pop>
      <Pop d={at(0.5)}><Title size={54}>これで 防げる？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.7)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>A</Label><Title size={50}>防げる</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>B</Label><Title size={50}>防げない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Title size={72} color={GREEN}>B　防げない</Title>
      <Pop d={at(0.12)}><Title size={40}>数字の検査を足した後（記録）</Title></Pop>
      <TryRow t={REC.digits_first.a} note="検査で止まる" d={at(0.14)} color={GREEN} />
      <TryRow t={REC.digits_first.square} note="検査を通る" d={at(0.34)} color={C.red} />
      <TryRow t={REC.digits_first.down_short} note="係が止まった日" d={at(0.72)} color={C.red} />
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="駅の改札機" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab67_fail_open" />,
  code: Code,
  gift: Gift,
  normal: Normal,
  attack: Attack,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  cve: Cve,
  cve2: Cve2,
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
  outro: () => <OutroCard lab="lab67_fail_open" at={useAt()} />,
};
