import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab62.json';

const EX = REC.exercise;
const SO = REC.solution;
type Step = { request: string; status: number; body: string; session: { user?: string; waiting?: string } };

const WHAT: Record<string, string> = {
  'POST /login': '🔑 パスワード',
  'POST /code': '📱 6 桁の番号',
  'GET /mypage': '🏠 マイページ',
  'GET /orders': '📦 注文履歴',
};

/** サーバーが覚えている印（session の中身そのまま） */
const Session: React.FC<{ s: Step['session'] }> = ({ s }) => (
  <div style={{ width: 400, flexShrink: 0 }}>
    <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 24, color: C.dim }}>サーバーが覚えた印</div>
    <Mono size={32} color={s.user ? GREEN : C.gold}>{s.user ? `user: ${s.user}` : `waiting: ${s.waiting}`}</Mono>
  </div>
);

/** 1 回の操作の記録：何を送ったか／返事／サーバーが覚えた印。bad は犯人に見えてしまった返事 */
const StepRow: React.FC<{ s: Step; d: number; bad?: boolean; good?: boolean; note?: string }> = ({ s, d, bad, good, note }) => (
  <Pop d={d}>
    <Card color={bad ? C.red : good ? GREEN : C.line} style={{ width: 1740, padding: '16px 32px', display: 'flex', alignItems: 'center', gap: 28 }}>
      <div style={{ width: 400, flexShrink: 0 }}>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 38, color: C.text }}>{WHAT[s.request]}</div>
        <Mono size={26} color={C.dim}>{s.request}</Mono>
        {note && <span style={{ fontFamily: sans, fontWeight: 900, fontSize: 26, color: C.gold }}>　{note}</span>}
      </div>
      <div style={{ width: 110, flexShrink: 0, fontFamily: mono, fontWeight: 800, fontSize: 48, color: bad ? C.red : good ? GREEN : C.text }}>{s.status}</div>
      <div style={{ flex: 1, minWidth: 0, fontFamily: sans, fontWeight: 900, fontSize: 34, color: bad ? C.red : C.text }}>{s.body}</div>
      <Session s={s.session} />
    </Card>
  </Pop>
);

/** 番号の画面を通らなかったことを示す、点線の行 */
const Skipped: React.FC<{ d: number }> = ({ d }) => (
  <Pop d={d}>
    <div style={{ width: 1740, boxSizing: 'border-box', border: `4px dashed ${C.gold}`, borderRadius: 24, padding: '14px 32px', textAlign: 'center' }}>
      <Title size={38} color={C.gold}>📱 6 桁の番号は 入れていない</Title>
    </div>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Title size={54}>花子さんのパスワードを盗んだ犯人（記録）</Title></Pop>
      <StepRow s={EX.skip[0]} d={at(0.06)} />
      <Skipped d={at(0.35)} />
      <StepRow s={EX.skip[1]} d={at(0.55)} bad />
      <Pop d={at(0.75)}><Title size={54} color={C.red}>二段階認証なのに 開いた</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={76}>二段階認証を飛ばす</Title>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Actor icon="🔑" name="パスワード" d={at(0.05)} />
        <Arrow d={at(0.2)} />
        <Actor icon="📱" name="6 桁の番号" d={at(0.1)} />
        <Arrow d={at(0.2)} />
        <Actor icon="🏠" name="マイページ" d={at(0.15)} />
      </div>
      <Pop d={at(0.42)}><Card color={C.red}><Title size={46} color={C.red}>🔑 から 🏠 へ 直接行ける道があった</Title></Card></Pop>
      <Pop d={at(0.7)}><Sticker>CWE-288</Sticker></Pop>
    </Center>
  );
};

/** 腕章（緑）と待ち札（黄） */
const Band: React.FC<{ d: number; wait?: boolean }> = ({ d, wait }) => (
  <Pop d={d}>
    <div style={{ background: wait ? '#facc15' : '#16a34a', color: wait ? '#1c1917' : '#fff', borderRadius: wait ? 10 : 40, border: `6px solid ${wait ? '#a16207' : '#bbf7d0'}`, padding: '18px 36px', fontFamily: sans, fontWeight: 900, fontSize: 44, boxShadow: '0 24px 60px #0008', textAlign: 'center', whiteSpace: 'nowrap' }}>
      {wait ? '待ち札' : '確認済み'}
    </div>
  </Pop>
);

const Counter: React.FC<{ no: number; icon: string; name: string; d: number; dim?: boolean; children?: React.ReactNode }> = ({ no, icon, name, d, dim, children }) => (
  <Pop d={d}>
    <Card color={dim ? C.line : C.fire} style={{ width: 440, height: 370, boxSizing: 'border-box', textAlign: 'center', padding: '20px 24px' }}>
      <Label>{no === 3 ? '奥' : `窓口 ${no}`}</Label>
      <div style={{ fontSize: 90, lineHeight: 1.2 }}>{icon}</div>
      <Title size={40} color={dim ? C.dim : C.text}>{name}</Title>
      <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center' }}>{children}</div>
    </Card>
  </Pop>
);

const Row: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>{children}</div>;

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row>
        <Counter no={1} icon="💳" name="カードを見せる" d={at(0.2)} />
        <Arrow d={at(0.38)} />
        <Counter no={2} icon="🗣️" name="合言葉を言う" d={at(0.42)}><Band d={at(0.75)} /></Counter>
        <Arrow d={at(0.8)} />
        <Counter no={3} icon="🔐" name="貸金庫の部屋" d={at(0.05)} />
      </Row>
      <Pop d={at(0.65)}><Title size={50} color={GREEN}>2 つとも済んだ人が 緑の腕章</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row>
        <Counter no={1} icon="💳" name="カードを見せる" d={0}><Band d={at(0.4)} /></Counter>
        <Arrow d={at(0.7)} />
        <Counter no={2} icon="🗣️" name="合言葉を言う" d={0} />
        <Arrow d={at(0.75)} />
        <Counter no={3} icon="🔐" name="貸金庫の部屋" d={0} />
      </Row>
      <Pop d={at(0.45)}><Title size={50} color={C.red}>1 つ目の窓口で もう渡していた</Title></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row>
        <Actor icon="🕵️" name="犯人" d={at(0.02)} size={120} />
        <Band d={at(0.12)} />
        <Pop d={at(0.25)}><Card style={{ opacity: 0.6, textAlign: 'center', whiteSpace: 'nowrap' }}><div style={{ fontSize: 80 }}>🗣️</div><Title size={36} color={C.dim}>窓口 2 素通り</Title></Card></Pop>
        <Arrow d={at(0.4)} />
        <Actor icon="💂" name="腕章だけ見る" d={at(0.5)} size={120} />
        <Arrow d={at(0.75)} />
        <Actor icon="🔐" name="入れた" d={at(0.8)} size={120} />
      </Row>
      <Pop d={at(0.8)}><Title size={50} color={C.red}>合言葉は 一度も聞かれていない</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['💳 カード', 'パスワード', '1 段階目の確認'],
    ['🗣️ 合言葉', '6 桁の番号', '携帯に届く、2 段階目の確認'],
    ['🟢 緑の腕章', 'ログイン済みの印', 'サーバーがセッションに覚えている'],
  ];
  return (
    <Center gap={28}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.25, 0.48][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 600, padding: '24px 28px' }}><Title size={44}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '12px 28px', textAlign: 'center' }}>
              <Title size={46}>{b}</Title>
              <Title size={32} color={C.gold}>{c}</Title>
            </Card>
          </div>
        </Pop>
      ))}
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.LOGIN} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.32) }, { lines: [10], at: at(0.68) }]} fontSize={40} width={1780} />
    </Center>
  );
};

const Code2 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.MYPAGE} steps={[{ lines: [], at: 0 }, { lines: [23], at: at(0.25) }]} fontSize={40} width={1780} />
    </Center>
  );
};

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Title size={50}>直す前 × 花子さん本人（記録）</Title></Pop>
      {EX.normal.map((s, i) => <StepRow key={s.request} s={s} d={at([0.18, 0.28, 0.4][i])} good={i === 2} />)}
      <Pop d={at(0.65)}><Title size={46} color={C.dim}>画面どおりなら 何もおかしくない</Title></Pop>
    </Center>
  );
};

const Skip = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Title size={50}>直す前 × 犯人（記録）</Title></Pop>
      <StepRow s={EX.skip[0]} d={at(0.12)} />
      <Skipped d={at(0.34)} />
      <StepRow s={EX.skip[1]} d={at(0.55)} bad />
      <Pop d={at(0.82)}><Title size={48} color={C.red}>住所まで見えた</Title></Pop>
    </Center>
  );
};

const Wrong = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Title size={50}>直す前 × でたらめな番号 000000（記録）</Title></Pop>
      {EX.wrong.map((s, i) => <StepRow key={s.request} s={s} d={at([0.04, 0.28, 0.5][i])} bad={i === 2} />)}
      <Pop d={at(0.72)}><Title size={48} color={C.red}>断っても 印は付いたまま</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Mono size={64} color={C.gold}>CVE-2024-10924</Mono></Pop>
      <Pop d={at(0.55)}><Title size={84}>Really Simple Security</Title></Pop>
      <Pop d={at(0.3)}><Title size={44} color={C.fn}>WordPress のプラグイン　9.0.0 〜 9.1.1.1</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
        <Actor icon="🕵️" name="ログインしていない" d={at(0.02)} size={120} />
        <Arrow d={at(0.1)} />
        <Pop d={at(0.08)}><Card color={C.fire} style={{ width: 620, textAlign: 'center' }}><Title size={42}>二段階認証のための API</Title><Title size={34} color={C.red}>失敗したときの扱いが 間違い</Title></Card></Pop>
        <Arrow d={at(0.75)} />
        <Actor icon="👑" name="管理者としても入れた" d={at(0.8)} size={120} />
      </div>
      <Pop d={at(0.52)}><Title size={46}>二段階認証の設定を 有効にしたサイトが対象</Title></Pop>
      <Pop d={at(0.6)}><Title size={36} color={C.dim}>設定の既定は 無効（NVD の説明より）</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="9.8" sev="Critical" at={at} chips={[['AV:N', 'ネットから'], ['PR:N', 'ログイン不要'], ['C:H/I:H/A:H', '見る・変える・止める']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row>
        <Counter no={1} icon="💳" name="カードを見せる" d={0}><Band wait d={at(0.12)} /></Counter>
        <Arrow d={at(0.3)} />
        <Counter no={2} icon="🗣️" name="合言葉を言う" d={0}><Band d={at(0.45)} /></Counter>
        <Arrow d={at(0.65)} />
        <Counter no={3} icon="🔐" name="貸金庫の部屋" d={0} />
      </Row>
      <Pop d={at(0.75)}><Title size={50} color={GREEN}>待ち札では 金庫に入れない</Title></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.14) }, { lines: [19, 20], at: at(0.58) }]} fontSize={32} width={1780} maxLines={12} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={20}>
      <Pop><Title size={46} color={GREEN}>直した後 × 犯人（記録）</Title></Pop>
      <StepRow s={SO.skip[0]} d={at(0.03)} />
      <StepRow s={SO.skip[1]} d={at(0.2)} good note="番号なし" />
      <StepRow s={SO.wrong[1]} d={at(0.4)} />
      <StepRow s={SO.wrong[2]} d={at(0.55)} good note="間違えた後" />
      <Pop d={at(0.82)}><Title size={42} color={GREEN}>どちらも 住所は出ない</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🔢 番号は 回数を制限して 使い捨て', '6 桁は、何度でも試せると当てられる', 0.02],
    ['🚪 ほかの入口も 同じ段階を通す', 'アプリ用の API・パスワードの再設定・古いログイン画面', 0.36],
    ['🧪 番号の前に ページを直接開くテスト', 'ログインが要るページ全部で', 0.68],
  ];
  return (
    <Center gap={30}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1700, textAlign: 'center' }}><Title size={48}>{a}</Title><Title size={34} color={C.dim}>{b}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={62} color={C.red}>画面の順番は 守られるとは限らない</Title></Pop>
      <Pop d={at(0.45)}><Title size={62} color={GREEN}>ログイン済みの印は 全部の確認の後に付ける</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-288', '別の道を通ると 認証を飛ばせる'],
        ['OWASP A07:2025', '認証の失敗'],
        ['ASVS V2.3.1', '決めた順番どおりに 段階を飛ばさせない'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <div style={{ marginTop: -60 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.08)}><Title size={46}>印の付け方は 直していない</Title></Pop>
      <Pop d={at(0.22)}><Title size={46}>🏠 マイページにだけ「番号を入れたか」の確認を足した</Title></Pop>
      <Pop d={at(0.5)}><Title size={50} color={C.gold}>番号を入れない犯人に 📦 注文履歴は？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.78)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>A</Label><Title size={50}>見える</Title></Card></Pop>
        <Pop d={at(0.88)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>B</Label><Title size={50}>見えない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Title size={72} color={GREEN}>A　見える</Title>
      <Pop d={at(0.06)}><Title size={36} color={C.dim}>マイページにだけ確認を足した記録</Title></Pop>
      <StepRow s={REC.partial[1]} d={at(0.12)} good />
      <StepRow s={REC.partial[2]} d={at(0.3)} bad />
      <Pop d={at(0.65)}><Title size={46}>印を付ける 1 か所で直せば 全部のページが閉じる</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="貸金庫の 緑の腕章" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab62_skip_second_step" />,
  code: Code,
  code2: Code2,
  normal: Normal,
  skip: Skip,
  wrong: Wrong,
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
  outro: () => <OutroCard lab="lab62_skip_second_step" at={useAt()} />,
};
