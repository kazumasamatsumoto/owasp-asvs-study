import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { interpolate, useCurrentFrame } from 'remotion';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab109.json';

const BAD = REC.exercise.abroad;
const OK = REC.solution.abroad;
const JP = REC.solution.japan;
const HALF = REC.halfway.abroad;
const INK = '#222';
const n = (x: number) => x.toLocaleString('en-US');
const SENT = BAD.taro['200'];

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;
const Who: React.FC<{ icon: string; children: React.ReactNode; w?: number }> = ({ icon, children, w = 380 }) => <div style={{ width: w, textAlign: 'center' }}><div style={{ fontSize: 150, lineHeight: 1.15 }}>{icon}</div><Title size={38}>{children}</Title></div>;

/** 0 から to まで数え上がる金額 */
const Count: React.FC<{ from: number; until: number; to: number }> = ({ from, until, to }) => {
  const f = useCurrentFrame();
  return <>{n(Math.round(interpolate(f, [from, Math.max(from + 1, until)], [0, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })))}</>;
};
/** お店に届いた請求書 */
const Bill: React.FC<{ yen: React.ReactNode; count: React.ReactNode; bad?: boolean; w?: number }> = ({ yen, count, bad = true, w = 720 }) => (
  <div style={{ width: w, boxSizing: 'border-box', background: '#fff', borderRadius: 16, padding: '32px 44px', fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 18px 50px #0009' }}>
    <div style={{ fontSize: 44, textAlign: 'center', borderBottom: '4px solid #cbd5e1', paddingBottom: 16 }}>📄 SMS の 請求書</div>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 38, margin: '24px 0 8px', color: '#475569' }}><span>送った 数</span><span>{count} 通</span></div>
    <div style={{ textAlign: 'right', fontSize: 96, lineHeight: 1.2, color: bad ? '#b91c1c' : '#166534', whiteSpace: 'nowrap' }}>{yen} 円</div>
  </div>
);
/** 会員登録の画面 */
const Form: React.FC<{ w?: number }> = ({ w = 640 }) => {
  const f = useCurrentFrame();
  const down = f % 15 < 5;
  return (
    <div style={{ width: w, boxSizing: 'border-box', background: '#fff', borderRadius: 24, padding: '34px 44px', fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center', boxShadow: '0 18px 50px #0009' }}>
      <div style={{ fontSize: 44 }}>🎍 会員登録</div>
      <div style={{ margin: '24px 0', background: '#f1f5f9', border: '3px solid #cbd5e1', borderRadius: 12, padding: '14px 0', fontFamily: mono, fontSize: 38 }}>{BAD.first[0].phone}</div>
      <div style={{ background: '#2563eb', color: '#fff', borderRadius: 16, padding: '20px 0', fontSize: 42, transform: `scale(${down ? 0.95 : 1})` }}>確認コードを 送る</div>
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Pop><Form /></Pop>
        <Title size={80} color={C.fire}>→</Title>
        <Pop><Bill count={<Count from={0} until={at(0.3)} to={SENT} />} yen={<Count from={0} until={at(0.3)} to={BAD.taroYen} />} w={780} /></Pop>
      </Row>
      <Pop d={at(0.42)}><Title size={54}>太郎さんは、<span style={{ color: C.red }}>一晩 押し続けただけ</span></Title></Pop>
      <Note>手元のテスト用アプリの記録（お店も 人も 架空。SMS は 1 通も 送っていない）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={40}>
        <Card color={GREEN} style={col(500, 300)}><Title size={80}>🏪</Title><Title size={42} color={GREEN}>入られていない</Title></Card>
        <Pop d={at(0.18)}><Card color={GREEN} style={col(500, 300)}><Title size={80}>🗂️</Title><Title size={42} color={GREEN}>漏れていない</Title></Card></Pop>
        <Pop d={at(0.45)}><Card color={C.red} style={col(500, 300)}><Title size={80}>💸</Title><Title size={42} color={C.red}>1 通ごとに、<br />お店が 払う</Title></Card></Pop>
      </Row>
      <Pop d={at(0.75)}><Sticker>CWE-799</Sticker></Pop>
    </Center>
  );
};

const Taxis: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const f = useCurrentFrame();
  const k = Math.max(0, Math.min(36, Math.floor(((f - from) / Math.max(1, to - from)) * 36)));
  return <div style={{ display: 'grid', gridTemplateColumns: 'repeat(9, 72px)', gap: 8, fontSize: 56, lineHeight: 1.2 }}>{Array.from({ length: 36 }, (_, i) => <div key={i} style={{ opacity: i < k ? 1 : 0.08 }}>🚕</div>)}</div>;
};
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={30}>
        <Who icon="🔴">お店の 前の<br />ボタン</Who>
        <Go d={at(0.05)} />
        <Pop d={at(0.1)}><Who icon="🚕">タクシーが<br />来る</Who></Pop>
        <Pop d={at(0.36)}><div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Card color={GREEN} style={box(560)}><Title size={42}>お客さん　<span style={{ color: GREEN }}>無料</span></Title></Card>
          <Pop d={at(0.52)}><Card color={C.gold} style={box(560)}><Title size={42}>料金は　<span style={{ color: C.gold }}>お店が 払う</span></Title></Card></Pop>
        </div></Pop>
      </Row>
      <Pop d={at(0.74)}><Title size={50}>だれでも 押せて、便利</Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={36}>
        <Who icon="😈" w={300}>太郎さん</Who>
        <Go d={at(0.08)} />
        <Taxis from={at(0.1)} to={at(0.5)} />
        <Go d={at(0.35)} />
        <Pop d={at(0.35)}><Who icon="🏔️" w={300}>遠くの 町</Who></Pop>
      </Row>
      <Pop d={at(0.6)}><Card color={C.red} style={box(1400)}><Title size={46}>🚕 タクシー会社　→　<span style={{ color: C.red }}>料金の 一部</span>　→　😈 太郎さん</Title></Card></Pop>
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
      {line('🚕 タクシー', '📱 SMS', at(0.02))}
      {line('🏔️ 遠くの 町', '料金の 高い 海外の 番号', at(0.2))}
      <Pop d={at(0.45)}><Title size={60} color={C.red}>SMS ポンピング</Title></Pop>
      <Pop d={at(0.7)}><Title size={36} color={C.dim}>CWE-799　やり取りの 回数や 頻度を、正しく 制限していない</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.24) }, { lines: [7], at: at(0.45) }]} fontSize={38} width={1720} />
      <Row gap={60}>
        <Pop d={at(0.26)}><Title size={42} color={C.gold}>6　6 桁の 番号を 作る</Title></Pop>
        <Pop d={at(0.47)}><Title size={42} color={C.red}>7　SMS を 送る</Title></Pop>
      </Row>
      <Pop d={at(0.65)}><Title size={42} color={C.dim}>何通目か・どこの 国かは、見ていない</Title></Pop>
    </Center>
  );
};
const Press = () => {
  const at = useAt();
  let sum = 0;
  return (
    <Center gap={36}>
      <Card style={{ width: 1560, boxSizing: 'border-box', padding: '26px 50px' }}>
        {BAD.first.map((r, i) => {
          sum += r.yen;
          return (
            <Pop key={r.at} d={at(0.1 + i * 0.1)}>
              <div style={{ display: 'grid', gridTemplateColumns: '260px 560px 220px 1fr', alignItems: 'center', padding: '12px 0', borderBottom: i < 4 ? `2px solid ${C.line}` : 'none' }}>
                <Mono size={40} color={C.dim}>{r.at}</Mono>
                <Mono size={40} color={C.gold}>{r.phone}</Mono>
                <Mono size={40} color={C.red}>{String(r.status)}</Mono>
                <div style={{ textAlign: 'right', fontFamily: sans, fontWeight: 900, fontSize: 40, color: C.text }}>合計 {sum} 円</div>
              </div>
            </Pop>
          );
        })}
      </Card>
      <Pop d={at(0.8)}><Title size={50}>1 通 <span style={{ color: C.red }}>{REC.price.abroad} 円</span>ずつ、増えていく</Title></Pop>
      <Note>+999 は どの 国にも 割り当てられていない 番号。料金は、この演習で 決めた 値</Note>
    </Center>
  );
};
const Night = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={36}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 36, height: 560 }}>
        {BAD.hourly.map((y, i) => {
          const start = i === 0 ? at(0.04) : at(0.3 + i * 0.06);
          const h = interpolate(f, [start, start + 10], [0, (y / BAD.taroYen) * 430], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div key={i} style={{ width: 210, textAlign: 'center' }}>
              <div style={{ opacity: f > start + 8 ? 1 : 0, fontFamily: sans, fontWeight: 900, fontSize: 34, color: i === 5 ? C.red : C.text, whiteSpace: 'nowrap', marginBottom: 8 }}>{n(y)} 円</div>
              <div style={{ height: h, background: i === 5 ? C.red : C.fire, borderRadius: '10px 10px 0 0' }} />
              <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 36, color: C.dim, borderTop: `4px solid ${C.line}`, paddingTop: 8 }}>{i + 1} 時</div>
            </div>
          );
        })}
      </div>
      <Pop d={at(0.74)}><Title size={56}>{n(SENT)} 通　＝　<span style={{ color: C.red }}>{n(BAD.taroYen)} 円</span></Title></Pop>
    </Center>
  );
};
const Guests = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={50}>
        <Card color={GREEN} style={{ ...col(740, 380) }}><Title size={90}>👩👨👵</Title><Title size={42}>ふつうの お客さん {REC.guests} 人</Title><Pop d={at(0.6)}><Title size={90} color={GREEN}>{n(BAD.guestYen)} 円</Title></Pop></Card>
        <Card color={C.red} style={{ ...col(740, 380) }}><Title size={90}>😈</Title><Title size={42}>太郎さん 1 人</Title><Title size={90} color={C.red}>{n(BAD.taroYen)} 円</Title></Card>
      </Row>
      <Note>国内あては 1 通 {REC.price.japan} 円（この演習で 決めた 値）</Note>
    </Center>
  );
};

const Okta = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={52} color={C.gold}>Okta の 報告（2025 年 10 月 14 日）</Title>
      <Row gap={30}>
        <Pop d={at(0.35)}><Card style={col(700, 230)}><Title size={66}>📝</Title><Title size={42}><span style={{ color: C.red }}>会員登録の ページ</span>を 狙う</Title></Card></Pop>
        <Go d={at(0.45)} />
        <Pop d={at(0.48)}><Card style={col(700, 230)}><Title size={66}>📱📱📱</Title><Title size={42}>SMS を 大量に 送らせる</Title></Card></Pop>
      </Row>
      <Pop d={at(0.7)}><Title size={56}>料金は、<span style={{ color: C.red }}>数十万ドルに なりうる</span></Title></Pop>
      <Note>攻撃者は、届け先の 側の 料金の 高い 業者と 組んで、利益を 得る</Note>
    </Center>
  );
};
const Cve = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={52} color={C.gold}>CVE-2026-106007（2026 年 11 月 NVD に 登録）</Title>
      <Pop d={at(0.12)}><Card color={C.fire} style={box(1500)}><Title size={60}>FraudLabs Pro SMS Verification</Title><div style={{ height: 10 }} /><Title size={38} color={C.dim}>WordPress に SMS の 確認を 足す 部品（1.12.1 まで）</Title></Card></Pop>
      <Row gap={30}>
        <Pop d={at(0.5)}><Card style={col(720, 190)}><Title size={40}>送り直しの 上限を、<br /><span style={{ color: C.red }}>サーバーで 守らせていない</span></Title></Card></Pop>
        <Go d={at(0.7)} />
        <Pop d={at(0.72)}><Card color={C.red} style={col(720, 190)}><Title size={40}>ログインなしで、<br /><span style={{ color: C.red }}>何通でも 送らせられる</span></Title></Card></Pop>
      </Row>
      <Note>CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Note>
    </Center>
  );
};
const Cvss = () => <CvssCard score="5.3" sev="Medium" source="CVSS 3.1（WPScan の採点）" at={useAt()} chips={[['PR:N', 'ログインは いらない'], ['C:N', '情報は 漏れない'], ['A:L', '止まる 影響は 小さい']]} />;

const St3 = () => {
  const at = useAt();
  const rule = (icon: string, a: React.ReactNode, b: string, d: number) => <Pop d={d}><Card color={GREEN} style={col(520, 360)}><Title size={110}>{icon}</Title><Title size={48} color={GREEN}>{a}</Title><Title size={34} color={C.dim}>{b}</Title></Card></Pop>;
  return (
    <Center gap={50}>
      <Title size={54}>🔴 ボタンに 付ける、3 つの 決まり</Title>
      <Row gap={36}>
        {rule('🏘️', '近所だけ', '遠くの 町へは 行かない', at(0.26))}
        {rule('🧍', '1 人 3 台まで', '1 時間に', at(0.46))}
        {rule('🏪', '全部で 60 台まで', '1 時間に', at(0.64))}
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.14) }, { lines: [10], at: at(0.42) }, { lines: [12], at: at(0.68) }]} fontSize={34} width={1640} />
      <Row gap={56}>
        <Pop d={at(0.16)}><Title size={40} color={GREEN}>8　届ける 国（+81）だけ</Title></Pop>
        <Pop d={at(0.44)}><Title size={40} color={GREEN}>10　番号ごとに 3 通</Title></Pop>
        <Pop d={at(0.7)}><Title size={40} color={GREEN}>12　全体で 60 通</Title></Pop>
      </Row>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Pop d={at(0.18)}><Card color={GREEN} style={col(760, 420)}><Title size={90}>😈</Title><Title size={40}>{n(OK.taro['403'])} 回 とも <span style={{ fontFamily: mono }}>403</span>（断る）</Title><Pop d={at(0.42)}><Title size={100} color={GREEN}>{n(OK.taroYen)} 円</Title></Pop></Card></Pop>
        <Pop d={at(0.62)}><Card color={GREEN} style={col(760, 420)}><Title size={90}>👩👨👵</Title><Title size={40}>登録できた お客さん</Title><Title size={100} color={GREEN}>{OK.guests['200']} 人</Title><Title size={34} color={C.dim}>{REC.guests} 人の うち</Title></Card></Pop>
      </Row>
      <Note>同じ 6 時間を、直した コードで 動かした 記録</Note>
    </Center>
  );
};
const Japan = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={50}>国内の 番号を 変えながら 押されたら？</Title>
      <Row gap={50}>
        <Pop d={at(0.18)}><Card color={GREEN} style={col(760, 360)}><Title size={44}>太郎さんの 分</Title><Title size={100} color={GREEN}>{n(JP.taroYen)} 円</Title><Title size={36} color={C.dim}>直す 前は {n(REC.exercise.japan.taroYen)} 円</Title></Card></Pop>
        <Pop d={at(0.62)}><Card color={C.red} style={col(760, 360)}><Title size={44}>送れなかった お客さん</Title><Title size={100} color={C.red}>{JP.guests['503']} 人</Title><Title size={36} color={C.dim}>お店 全体の 上限に 巻き込まれた</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  const w = { ...box(1500), padding: '28px 40px' };
  return (
    <Center gap={32}>
      <Pop d={at(0.17)}><Card color={GREEN} style={w}><Title size={46}>🔔 上限が 近づいたら、担当者に 知らせる</Title></Card></Pop>
      <Pop d={at(0.42)}><Card color={GREEN} style={w}><Title size={46}>✉️ メールに 切り替えて、お客さんを 待たせない</Title></Card></Pop>
      <Pop d={at(0.62)}><Card color={GREEN} style={w}><Title size={46}>🔑 SMS の いらない パスキーも 用意する</Title></Card></Pop>
      <Pop d={at(0.8)}><Title size={36} color={C.dim}>機械で 押すのを 見分ける 仕組み（CAPTCHA）や、SMS の 会社の 側の 上限の 設定も</Title></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><div><Title size={56}>押すたびに お金が かかる ボタンは、</Title><Title size={84} color={C.red}>だれかが 押し続ける</Title></div></Pop>
      <Pop d={at(0.55)}><Title size={56}><span style={{ color: GREEN }}>相手ごと</span>と <span style={{ color: GREEN }}>お店 全体</span>の、両方に 上限</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-799', '回数や 頻度の 制限の 不備'], ['OWASP Top 10:2025 A06', '安全でない 設計'], ['ASVS V2.4.1', '高くつく 機能を、呼びすぎから 守る']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(700, 110), padding: '24px 30px' };
  return (
    <Center gap={34}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>この 決まりだけ。請求は 減る？</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.14) }]} fontSize={34} width={1600} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.76)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　減る</Title></Card></Pop>
        <Pop d={at(0.86)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　減らない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={58} color={C.red}>B　減らない</Title>
      <Row gap={36}>
        <Pop d={at(0.14)}><Card color={C.gold} style={col(720, 300)}><Title size={40} color={C.dim}>使った 番号</Title><Title size={90} color={C.gold}>{n(HALF.numbers)} 個</Title><Title size={36} color={C.dim}>どの 番号も、上限に 届かない</Title></Card></Pop>
        <Go d={at(0.55)} />
        <Pop d={at(0.58)}><Card color={C.red} style={col(720, 300)}><Title size={40} color={C.dim}>太郎さんの 一晩の 請求</Title><Title size={90} color={C.red}>{n(HALF.taroYen)} 円</Title><Title size={36} color={C.dim}>直す 前と 同じ</Title></Card></Pop>
      </Row>
      <Pop d={at(0.84)}><Title size={42}>1 つの 番号だけなら <span style={{ color: GREEN }}>{n(REC.halfway.same.taroYen)} 円</span>まで 減る。だから 両方 付ける</Title></Pop>
      <Note>惜しい 直し方（halfway.py）を 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="無料タクシーのボタン" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab109_sms_bill" />,
  code: Code,
  press: Press,
  night: Night,
  guests: Guests,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  okta: Okta,
  cve: Cve,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st3: St3,
  fix: Fix,
  fixRec: FixRec,
  japan: Japan,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab109_sms_bill" at={useAt()} />,
};
