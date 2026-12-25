import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab75.json';

type Reply = { email: string; status: number; text: string };
const EX = REC.exercise.forgot.rows;
const SO = REC.solution.forgot.rows;
const by = (rows: Reply[], name: string) => rows.find((r) => r.email.startsWith(name))!;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;

/** 入れたアドレス 1 つと、返事（記録のステータスと文） */
const Ask: React.FC<{ r: Reply; color: string; d?: number; tight?: boolean; mark?: string }> = ({ r, color, d = 0, tight, mark }) => (
  <Pop d={d}>
    <div style={{ width: 1720, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 30, background: C.panel, border: `3px solid ${color}`, borderRadius: 22, padding: tight ? '13px 36px' : '28px 36px', boxShadow: '0 24px 60px #0008' }}>
      <div style={{ width: 520, flexShrink: 0 }}><Mono size={36} color={C.gold}>{r.email}</Mono></div>
      <div style={{ width: 100, flexShrink: 0 }}><Mono size={38} color={color}>{r.status}</Mono></div>
      <div style={{ flex: 1, fontFamily: sans, fontWeight: 900, fontSize: 36, color, whiteSpace: 'nowrap' }}>{r.text}</div>
      {mark && <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 34, color, whiteSpace: 'nowrap' }}>{mark}</div>}
    </div>
  </Pop>
);

/** 転職サイトの「パスワードを忘れた」の画面 */
const FormWindow: React.FC<{ email: string; emailAt?: number; reply?: string; replyAt?: number; color?: string }> = ({ email, emailAt = 0, reply, replyAt = 0, color = C.red }) => (
  <Pop>
    <div style={{ width: 1300, background: C.panel, border: `3px solid ${C.line}`, borderRadius: 22, overflow: 'hidden', boxShadow: '0 24px 60px #0008' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 34px', borderBottom: `2px solid ${C.line}`, fontFamily: sans, fontWeight: 900, fontSize: 34, color: C.text }}>
        <span>💼 転職サイト</span><span style={{ color: C.fn }}>パスワードを忘れた</span>
      </div>
      <div style={{ padding: '30px 40px', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <div style={{ width: 340, flexShrink: 0, fontFamily: sans, fontWeight: 900, fontSize: 34, color: C.dim }}>メールアドレス</div>
          <div style={{ flex: 1, height: 76, display: 'flex', alignItems: 'center', background: '#0a0a0e', borderRadius: 12, padding: '0 26px' }}>
            <Pop d={emailAt}><Mono size={40} color={C.gold}>{email}</Mono></Pop>
          </div>
        </div>
        {reply && <Pop d={replyAt}><Title size={52} color={color}>{reply}</Title></Pop>}
      </div>
    </div>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  const h = by(EX, 'hanako');
  return (
    <Center gap={38}>
      <Pop><Title size={50}>👔 花子さんの 会社の上司が 入れてみた</Title></Pop>
      <FormWindow email={h.email} emailAt={at(0.12)} reply={`「${h.text}」`} replyAt={at(0.44)} />
      <Pop d={at(0.8)}><Sticker size={56}>会員だと ばれた</Sticker></Pop>
      <Pop d={at(0.44)}><Title size={32} color={C.dim}>手元のテスト用アプリの記録</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Ask r={by(EX, 'hanako')} color={C.red} d={2} mark="会員" />
      <Ask r={by(EX, 'taro')} color={C.dim} d={at(0.34)} mark="会員でない" />
      <Row gap={70}>
        <Pop d={at(0.76)}><Title size={56} color={C.red}>返事の違い ＝ 答え</Title></Pop>
        <Pop d={at(0.84)}><Sticker>CWE-204</Sticker></Pop>
      </Row>
    </Center>
  );
};

const Say: React.FC<{ children: React.ReactNode; color?: string; d?: number }> = ({ children, color = C.line, d = 0 }) => (
  <Pop d={d}><Card color={color} style={{ textAlign: 'center', padding: '22px 44px' }}><Title size={48}>{children}</Title></Card></Pop>
);

const Desk = () => (
  <Row gap={110}>
    <Actor icon="📞" name="電話の相手" size={130} />
    <Actor icon="🛎️" name="フロント" size={130} />
  </Row>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Desk />
      <Say d={at(0.26)}>📞「太郎さんに 伝言を」</Say>
      <Say d={at(0.64)} color={C.gold}>🛎️「その方は お泊まりではありません」</Say>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Desk />
      <Say d={at(0.06)}>📞「花子さんに 伝言を」</Say>
      <Say d={at(0.28)} color={C.red}>🛎️「はい お伝えします」</Say>
      <Pop d={at(0.62)}><Title size={50} color={C.red}>花子さんは 泊まっている</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🛎️ フロント', '🔑「パスワードを忘れた」の画面', 0.02],
    ['💬 伝言', '📧 再設定のメール', 0.32],
  ];
  return (
    <Center gap={36}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1560 }}>
            <Card style={{ width: 480, boxSizing: 'border-box' }}><Title size={50}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1 }}><Title size={50}>{b}</Title></Card>
          </div>
        </Pop>
      ))}
      <Pop d={at(0.78)}><Title size={50} color={C.red}>話していなくても 返事の違いで伝わる</Title></Pop>
    </Center>
  );
};

const code = (snippet: typeof K.CODE, fontSize: number, ...steps: [number[], number][]) => () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={snippet} maxLines={13} steps={[{ lines: [], at: 0 }, ...steps.map(([lines, d]) => ({ lines, at: at(d) }))]} fontSize={fontSize} width={1780} />
    </Center>
  );
};
const Code = code(K.CODE, 36, [[8], 0.18], [[9, 10], 0.4], [[11, 12], 0.56], [[10, 12], 0.72]);
const Fix = code(K.FIX, 36, [[8, 9], 0.14], [[10, 11], 0.48]);

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={42}>
      <Pop><Title size={50} color={C.red}>直す前（記録）　🔑「パスワードを忘れた」に 入れる</Title></Pop>
      <Ask r={by(EX, 'taro')} color={C.dim} d={at(0.04)} mark="会員でない" />
      <Ask r={by(EX, 'hanako')} color={C.red} d={at(0.36)} mark="会員" />
      <Pop d={at(0.74)}><Title size={48}>使ったパスワード：0 個</Title></Pop>
    </Center>
  );
};

const Sieve = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <Pop><Title size={44} color={C.red}>直す前（記録）　一覧を 順に入れる</Title></Pop>
      {EX.map((r, i) => <Ask key={r.email} r={r} tight color={r.status === 200 ? C.red : C.dim} d={at(0.06 + i * 0.06)} mark={r.status === 200 ? '会員' : '会員でない'} />)}
      <Pop d={at(0.7)}><Title size={48} color={C.red}>📋 会員だけの名簿が 外から作れる</Title></Pop>
    </Center>
  );
};

const Worse = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={56}>📋 会員だけの名簿</Title></Pop>
      <Arrow d={at(0.14)} down />
      <Pop d={at(0.34)}><Card color={C.red} style={{ width: 1440, boxSizing: 'border-box', textAlign: 'center' }}><Title size={50}>🎣 サイトのふりをした 偽メール</Title></Card></Pop>
      <Pop d={at(0.66)}><Card color={C.red} style={{ width: 1440, boxSizing: 'border-box', textAlign: 'center' }}><Title size={50}>🔓 ほかで漏れた パスワードで ログイン</Title></Card></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={42}>
      <Pop><Mono size={64} color={C.gold}>CVE-2025-62512</Mono></Pop>
      <Pop d={at(0.04)}><Title size={42} color={C.fn}>2026 年 2 月 公表</Title></Pop>
      <Pop d={at(0.3)}><Card color={C.fire} style={{ width: 1300, boxSizing: 'border-box', textAlign: 'center' }}><Title size={68}>Piwigo</Title></Card></Pop>
      <Pop d={at(0.56)}><Title size={46}>🖼️ 自分のサーバーに置く 写真アルバムのソフト</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  const half = { width: 800, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={34}>
      <Pop><Title size={52}>🔑 パスワードの 再設定の画面</Title></Pop>
      <Row gap={40}>
        <Pop d={at(0.26)}><Card color={C.red} style={half}><Label>登録のある人</Label><Title size={42} color={C.red}>確認のリンクを メールで送りました</Title></Card></Pop>
        <Pop d={at(0.36)}><Card style={half}><Label>登録の無い人</Label><Title size={42} color={C.dim}>名前かアドレスが 正しくありません</Title></Card></Pop>
      </Row>
      <Pop d={at(0.6)}><Card color={C.gold} style={{ width: 1640, boxSizing: 'border-box', textAlign: 'center' }}><Title size={48} color={C.gold}>🌐 ログインしていない人にも 登録があるか 分かった</Title></Card></Pop>
      <Pop d={at(0.6)}><Title size={32} color={C.dim}>NVD と開発元の説明より（画面の文は 英語を訳したもの）</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="5.3" sev="Medium" source="CVSS 3.1（NVD の評価）" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログイン 不要'], ['C:L', '漏れる情報は 一部']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={110}>
        <Actor icon="📞" name="だれのことでも" size={120} />
        <Actor icon="🛎️" name="フロント" size={120} />
      </Row>
      <Say d={at(0.4)} color={GREEN}>🛎️「お泊まりでしたら お伝えします」</Say>
      <Pop d={at(0.74)}><Title size={48} color={GREEN}>💬 伝言は 本人だけに届く</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <Pop><Title size={44} color={GREEN}>直した後（記録）　同じ一覧を 入れる</Title></Pop>
      {SO.map((r, i) => <Ask key={r.email} r={r} tight color={GREEN} d={at(0.08 + i * 0.05)} />)}
      <Pop d={at(0.68)}><div style={{ display: 'flex', alignItems: 'center', gap: 24 }}><Title size={38}>📧 メールが届くのは</Title><Mono size={34} color={C.gold}>{REC.solution.forgot.outbox.map(([to]) => to).join('  ')}</Mono></div></Pop>
    </Center>
  );
};

const SignUp = () => {
  const at = useAt();
  const b = by(REC.exercise.sign_up.rows, 'hanako');
  const a = by(REC.solution.sign_up.rows, 'hanako');
  const mail = REC.solution.sign_up.outbox.find(([to]) => to.startsWith('hanako'))![1];
  return (
    <Center gap={26}>
      <Pop><Title size={46}>📝「新しく登録する」の画面（記録）</Title></Pop>
      <Ask r={b} color={C.red} d={at(0.1)} mark="直す前" />
      <Ask r={a} color={GREEN} d={at(0.36)} mark="直した後" />
      <Pop d={at(0.56)}>
        <Card color={GREEN} style={{ width: 1720, boxSizing: 'border-box', padding: '22px 36px' }}>
          <Label>📧 花子さんにだけ 届くメール</Label>
          <Title size={38} color={GREEN}>{mail}</Title>
        </Card>
      </Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const card = { width: 1560, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={34}>
      <Pop d={at(0.02)}><Card color={GREEN} style={card}><Label>ログインの画面</Label><Title size={50} color={GREEN}>「アドレスか パスワードが違います」</Title></Card></Pop>
      <Pop d={at(0.54)}><Card color={GREEN} style={card}><Title size={50} color={GREEN}>⏱️ 返事の速さも そろえる</Title></Card></Pop>
      <Pop d={at(0.76)}><Card color={GREEN} style={card}><Title size={50} color={GREEN}>🔢 試せる回数を 制限する</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={66}>返事の違いは 答えになる</Title></Pop>
      <Pop d={at(0.34)}><Title size={66} color={GREEN}>登録があっても無くても 同じ返事</Title></Pop>
      <Pop d={at(0.7)}><Title size={48} color={C.dim}>違いは 本人のメールの中だけに</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-204', '返事の違いから 中のことが分かる'],
        ['OWASP A07:2025', '認証の失敗（対策：同じ文を返す）'],
        ['ASVS V6.3.8', '登録のある人を 推測させない'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.08)}><Card style={{ textAlign: 'center' }}><Label>直す前のコードで 変えたもの</Label><Title size={54} color={C.gold}>画面の文だけを 同じにした</Title></Card></Pop>
      <Pop d={at(0.52)}><Title size={54}>これで 防げる？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.7)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>A</Label><Title size={50}>防げる</Title></Card></Pop>
        <Pop d={at(0.82)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>B</Label><Title size={50}>防げない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  const [h, t] = REC.words.rows;
  return (
    <Center gap={34}>
      <Title size={72} color={GREEN}>B　防げない</Title>
      <Ask r={h} color={C.red} d={at(0.14)} mark="会員" />
      <Ask r={t} color={C.dim} d={at(0.26)} mark="会員でない" />
      <Pop d={at(0.36)}><Title size={48} color={C.red}>ステータスが 200 と 404（記録）</Title></Pop>
      <Pop d={at(0.62)}><Title size={42} color={C.dim}>🔍 ブラウザの開発者ツールで 見える</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="正直すぎるフロント" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab75_member_lookup" />,
  code: Code,
  attack: Attack,
  sieve: Sieve,
  worse: Worse,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  signup: SignUp,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab75_member_lookup" at={useAt()} />,
};
