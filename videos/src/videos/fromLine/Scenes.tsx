import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab113.json';

const BAD = REC.exercise;
const OK = REC.solution;
const HALF = REC.halfway;
const INK = '#222';

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;
const Who: React.FC<{ icon: string; children: React.ReactNode; w?: number }> = ({ icon, children, w = 330 }) => <div style={{ width: w, textAlign: 'center' }}><div style={{ fontSize: 150, lineHeight: 1.15 }}>{icon}</div><Title size={38}>{children}</Title></div>;
const paper = { background: '#fff', borderRadius: 24, fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 18px 50px #0009', boxSizing: 'border-box' as const };

/** 保護者のスマホに出たお知らせ */
const Phone: React.FC = () => (
  <div style={{ ...paper, width: 760, padding: '30px 44px', border: '10px solid #1f2937', borderRadius: 44 }}>
    <div style={{ fontSize: 34, color: '#64748b' }}>🔔 みなと小学校 お知らせ</div>
    <div style={{ fontSize: 40, marginTop: 14 }}>👩‍🏫 校長先生</div>
    <div style={{ fontSize: 52, marginTop: 14, lineHeight: 1.35 }}>あしたの始業式は、<br />お休みです。</div>
  </div>
);
/** 送ったメール（記録した中身のうち、差出人と本文） */
const MailCard: React.FC<{ from: string; body: string; bad?: boolean; w?: number }> = ({ from, body, bad, w = 860 }) => (
  <div style={{ ...paper, width: w, padding: '26px 36px' }}>
    <div style={{ fontSize: 30, color: '#64748b' }}>✉️ 送ったメール</div>
    <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 32, marginTop: 14, padding: '10px 14px', borderRadius: 10, background: bad ? '#fee2e2' : '#f1f5f9', color: bad ? '#b91c1c' : INK, whiteSpace: 'pre' }}>From: {from}</div>
    <div style={{ fontSize: 36, marginTop: 20, padding: '0 14px' }}>{body}</div>
  </div>
);
const Count: React.FC<{ n: number; bad?: boolean; w?: number }> = ({ n, bad, w = 480 }) => (
  <Card color={bad ? C.red : GREEN} style={col(w, 270)}><Title size={36} color={C.dim}>配られた 人数</Title><Title size={100} color={bad ? C.red : GREEN}>{n} 人</Title></Card>
);
/** 手紙：封筒と便せん */
const Letter: React.FC<{ envelope?: string; stamp?: string; paperName: string; hot?: boolean }> = ({ envelope, stamp, paperName, hot }) => (
  <div style={{ ...paper, width: 600, padding: '24px 34px', background: '#fffdf5', border: '4px solid #d6c9a8' }}>
    {envelope && <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 36, borderBottom: '3px dashed #d6c9a8', paddingBottom: 16, marginBottom: 16 }}><span>封筒：{envelope}</span><span style={{ border: '4px solid #64748b', color: '#475569', borderRadius: 999, padding: '6px 18px', fontSize: 28 }}>消印 {stamp}</span></div>}
    <div style={{ fontSize: 34, color: '#64748b' }}>📝 便せん</div>
    <div style={{ fontSize: 40, marginTop: 8 }}>あしたは お休みです。</div>
    <div style={{ fontSize: 48, textAlign: 'right', marginTop: 8, color: hot ? '#b91c1c' : INK }}>{paperName}</div>
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={60}>
        <Pop><Phone /></Pop>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 34 }}>
          <Pop d={at(0.35)}><Card color={C.red} style={col(660, 200)}><Title size={40}>届いた 保護者</Title><Title size={90} color={C.red}>{BAD.forged} 人</Title></Card></Pop>
          <Pop d={at(0.7)}><Card color={C.gold} style={col(660, 170)}><Title size={50}>送ったのは <span style={{ color: C.gold }}>👨 太郎さん</span></Title></Card></Pop>
        </div>
      </Row>
      <Note>手元の テスト用アプリの 記録（学校も 人も 架空のもの。スマホの 画面は 絵）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Title size={50}>🔑 パスワードは <span style={{ color: GREEN }}>盗んでいない</span></Title></Pop>
      <Pop d={at(0.24)}><MailCard from={REC.kocho} body={REC.fake} bad w={1100} /></Pop>
      <Pop d={at(0.3)}><Title size={46}>↑ 差出人の 欄に、<span style={{ color: C.red }}>校長先生の アドレスを 書いただけ</span></Title></Pop>
      <Pop d={at(0.8)}><Sticker>CWE-290</Sticker></Pop>
    </Center>
  );
};

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={40}>
        <Pop><Letter paperName="校長より" hot /></Pop>
        <Go d={at(0.3)} />
        <Pop d={at(0.32)}><Who icon="🧑‍💼">係の 人</Who></Pop>
        <Go d={at(0.44)} />
        <Pop d={at(0.46)}><Who icon="👨‍👩‍👧">保護者 全員</Who></Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={50}>便せんの 名前は、<span style={{ color: C.red }}>書く人が 自由に 決められる</span></Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={50}>
        <Letter envelope="校長" stamp="となり町" paperName="校長より" />
        <Go d={at(0.1)} />
        <Pop d={at(0.12)}><Card color={C.gold} style={col(640, 300)}><Title size={80}>📮 消印</Title><Title size={42}>どこの 郵便局から 出したか</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={50}>書く人には、<span style={{ color: GREEN }}>決められない</span></Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const line = (a: string, b: string, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={box(640)}><Title size={44}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={box(840)}><Title size={44}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={34}>
      {line('📝 便せんの 名前', 'メールの 差出人の 欄（From）', at(0.02))}
      {line('📮 消印', '送ってきた サーバーの IP アドレス', at(0.36))}
      <Pop d={at(0.68)}><Title size={64} color={C.red}>CWE-290</Title></Pop>
      <Pop d={at(0.72)}><Title size={36} color={C.dim}>なりすましで、本人かどうかの 確認を すり抜けられる</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [11], at: at(0.12) }, { lines: [13], at: at(0.74) }]} fontSize={36} width={1700} />
      <Pop d={at(0.16)}><Title size={42} color={C.red}>11　差出人の 欄が、校長先生の アドレスか（見るのは これだけ）</Title></Pop>
      <Pop d={at(0.76)}><Title size={42} color={C.gold}>13　合っていれば、保護者 {REC.parents} 人に 配る</Title></Pop>
    </Center>
  );
};
const Self = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={48}>👨 太郎さんの 名前で 送る</Title>
      <Row gap={40}><MailCard from={REC.taro} body={REC.fake} /><Go d={at(0.4)} /><Pop d={at(0.44)}><Count n={BAD.self} /></Pop></Row>
      <Note>受付の コードに、手元で 作った メールを 渡した 記録（メールは 外へ 出していない）</Note>
    </Center>
  );
};
const Forged = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={48}>👨 差出人の <span style={{ color: C.red }}>1 行だけ</span> 書き換える</Title>
      <Row gap={40}><MailCard from={REC.kocho} body={REC.fake} bad /><Go d={at(0.68)} /><Pop d={at(0.72)}><Count n={BAD.forged} bad /></Pop></Row>
      <Note>送った サーバーは、太郎さんの ものの まま</Note>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={36}>
        <Card color={C.red} style={col(720, 330)}><Title size={40} color={C.dim}>送る人が 書く</Title><Title size={52}>From（差出人の 欄）</Title><Title size={52}>題名・本文</Title></Card>
        <Pop d={at(0.42)}><Card color={GREEN} style={col(720, 330)}><Title size={40} color={C.dim}>受け取る側が 見る</Title><Title size={52} color={GREEN}>送ってきた サーバー</Title><Mono size={38} color={C.dim}>{REC.ip.taro}</Mono></Card></Pop>
      </Row>
      <Pop d={at(0.6)}><Title size={50}>書かれた 名前が 本当かは、<span style={{ color: C.red }}>別に 確かめる</span></Title></Pop>
    </Center>
  );
};

const Postie = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50} color={C.gold}>CVE-2019-20203（2020 年 1 月 NVD に 登録）</Title>
      <Pop d={at(0.04)}><Card color={C.fire} style={box(1500)}><Title size={54}>📝 Postie 1.9.40</Title><div style={{ height: 8 }} /><Title size={36} color={C.dim}>メールを 送ると、WordPress の 記事に なる 追加機能</Title></Card></Pop>
      <Row gap={30}>
        <Pop d={at(0.42)}><Card color={C.gold} style={col(700, 220)}><Title size={40}>送ってよい 人を</Title><Title size={42} color={C.gold}>アドレスで 決めておく</Title></Card></Pop>
        <Go d={at(0.6)} />
        <Pop d={at(0.62)}><Card color={C.red} style={col(660, 220)}><Title size={42} color={C.red}>差出人を 偽ると 公開できた</Title><Mono size={40} color={C.dim}>CWE-290</Mono></Card></Pop>
      </Row>
    </Center>
  );
};
const Cvss = () => <CvssCard score="5.3" sev="Medium" at={useAt()} chips={[['PR:N', 'ログインは いらない'], ['UI:N', '人が 押すのを 待たない'], ['I:L', '一部を 書き換えられる']]} />;
const Dmarc = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50} color={C.gold}>CVE-2019-16378（2019 年 9 月 NVD に 登録）</Title>
      <Row gap={36}>
        <Pop d={at(0.16)}><Card color={C.fire} style={col(700, 320)}><Title size={90}>🛡️</Title><Title size={48}>OpenDMARC</Title><Title size={36} color={C.dim}>差出人の なりすましを 見つける 道具</Title></Card></Pop>
        <Go d={at(0.36)} />
        <Pop d={at(0.38)}><Card color={C.red} style={col(740, 320)}><Mono size={40}>From: A さん</Mono><Mono size={40} color={C.red}>From: B さん</Mono><Title size={36}>2 つ以上 あると、だまされる ことも</Title></Card></Pop>
      </Row>
      <Pop d={at(0.74)}><Title size={46}>CVSS <span style={{ color: C.red }}>9.8 Critical</span>（NVD CVSS 3.1）</Title></Pop>
      <Note>どちらも、CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Note>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  const c = (t: string, v: string, d: number) => <Pop d={d}><Card color={GREEN} style={col(460, 240)}><Title size={44}>{t}</Title><Title size={42} color={GREEN}>✅ {v}</Title></Card></Pop>;
  return (
    <Center gap={50}>
      <Pop><Card color={C.gold} style={box(1100)}><Title size={46}>🏫 学校が 使う 郵便局は、<span style={{ color: C.gold }}>ここだけです</span>（公開）</Title></Card></Pop>
      <Row gap={36}>{c('📝 便せんの 名前', '校長', at(0.32))}{c('✉️ 封筒の 名前', '学校', at(0.46))}{c('📮 消印', '学校の 郵便局', at(0.58))}</Row>
      <Pop d={at(0.72)}><Title size={48}>3 つ そろった 手紙だけを、配る</Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={16}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [12], at: at(0.12) }, { lines: [14], at: at(0.42) }, { lines: [16], at: at(0.66) }]} fontSize={26} width={1640} />
      <Pop d={at(0.16)}><Title size={34} color={GREEN}>12　差出人は、校長先生 1 人だけ</Title></Pop>
      <Pop d={at(0.45)}><Title size={34} color={GREEN}>14　封筒の 差出人（MAIL FROM）も、同じ 学校</Title></Pop>
      <Pop d={at(0.69)}><Title size={34} color={GREEN}>16　公開している 一覧（SPF）の サーバーから 届いた</Title></Pop>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  const c = (icon: string, t: string, n: number, sub: string, color: string, d: number) => <Pop d={d}><Card color={color} style={col(700, 420)}><Title size={90}>{icon}</Title><Title size={40}>{t}</Title><Title size={96} color={color}>{n} 人</Title><Title size={32} color={C.dim}>{sub}</Title></Card></Pop>;
  return (
    <Center gap={40}>
      <Row gap={50}>
        {c('👨', '校長を 名乗る 太郎さん', OK.forged, `直す 前は ${BAD.forged} 人`, GREEN, at(0.2))}
        {c('👩‍🏫', '本物の 校長先生', OK.kocho, 'これまでどおり 届いた', GREEN, at(0.5))}
      </Row>
      <Note>同じ メールを、直した コードに 渡した 記録</Note>
    </Center>
  );
};
const Check = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <CodePanel snippet={K.CHECK} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.18) }, { lines: [10], at: at(0.42) }]} fontSize={22} width={1500} />
      <Row gap={30}>
        <Pop d={at(0.2)}><Card color={GREEN} style={{ ...box(735), padding: '12px 20px' }}><Title size={34}>SPF　使う サーバーの 一覧</Title><Mono size={28} color={GREEN}>{REC.dns.spf}</Mono></Card></Pop>
        <Pop d={at(0.44)}><Card color={C.gold} style={{ ...box(735), padding: '12px 20px' }}><Title size={34}>DMARC　合わなければ 断って</Title><Mono size={28} color={C.gold}>{REC.dns.dmarc}</Mono></Card></Pop>
      </Row>
      <Pop d={at(0.78)}><Title size={42}>点検の 結果　足りない もの：<span style={{ color: C.red }}>{REC.dns.before.join('・')}</span>　→　足した 後：<span style={{ color: GREEN }}>{REC.dns.after.length ? REC.dns.after.join('・') : 'なし'}</span></Title></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><div><Title size={56}>差出人の 名前は、</Title><Title size={84} color={C.red}>だれでも 書ける</Title></div></Pop>
      <Pop d={at(0.48)}><Title size={60}>名前ではなく、<span style={{ color: GREEN }}>どこから 届いたかを 確かめる</span></Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-290', 'なりすましで 認証を すり抜ける'], ['OWASP Top 10:2025 A07', '認証の 失敗'], ['ASVS V8.3.1', '書き換えられる もので、許可を 決めない']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(620, 90), padding: '14px 30px' };
  return (
    <Center gap={18}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={46}>封筒の 名前と 消印が 合うか「だけ」を 確かめた</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [13], at: at(0.12) }]} fontSize={24} width={1600} /></Pop>
      <Row gap={30}>
        <Pop d={at(0.42)}><Card style={{ ...box(500), padding: '16px 20px' }}><Title size={40}>✉️ 封筒：太郎</Title></Card></Pop>
        <Pop d={at(0.42)}><Card style={{ ...box(500), padding: '16px 20px' }}><Title size={40}>📮 消印：太郎の 町</Title></Card></Pop>
        <Pop d={at(0.56)}><Card color={C.red} style={{ ...box(540), padding: '16px 20px' }}><Title size={40}>📝 便せん：<span style={{ color: C.red }}>校長より</span></Title></Card></Pop>
      </Row>
      <Row gap={50}>
        <Pop d={at(0.78)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　届かない</Title></Card></Pop>
        <Pop d={at(0.88)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　届く</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={58} color={C.red}>B　届く</Title>
      <Row gap={36}>
        <Pop d={at(0.14)}><Card color={C.gold} style={col(760, 300)}><Title size={44}>封筒 太郎 ＝ 消印 太郎の 町</Title><Title size={40} color={C.dim}>合っている。でも…</Title><Title size={44} color={C.red}>便せんは「校長より」</Title></Card></Pop>
        <Go d={at(0.46)} />
        <Pop d={at(0.5)}><Card color={C.red} style={col(600, 300)}><Title size={40} color={C.dim}>配られた 人数</Title><Title size={100} color={C.red}>{HALF.forged} 人</Title></Card></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={50}><span style={{ color: GREEN }}>便せんの 名前とも、比べる</span></Title></Pop>
      <Note>惜しい 直し方（halfway.py）を 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="便せんの名前" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab113_from_line" />,
  code: Code,
  self: Self,
  forged: Forged,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  postie: Postie,
  cvss: Cvss,
  dmarc: Dmarc,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st3: St3,
  fix: Fix,
  fixRec: FixRec,
  check: Check,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab113_from_line" at={useAt()} />,
};
