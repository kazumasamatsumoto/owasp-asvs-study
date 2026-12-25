import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab74.json';

const EX = REC.exercise;
const SO = REC.solution;
const CO = REC.confirm;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;

/** ログインを試した 1 行：だれが・どのパスワードで → 返ってきた文字（記録） */
const Login: React.FC<{ who: string; pw: string; result: string; color: string; d?: number }> = ({ who, pw, result, color, d = 0 }) => (
  <Pop d={d}>
    <div style={{ width: 1680, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 36, background: C.panel, border: `3px solid ${color}`, borderRadius: 22, padding: '24px 40px', boxShadow: '0 24px 60px #0008' }}>
      <div style={{ width: 400, flexShrink: 0, fontFamily: sans, fontWeight: 900, fontSize: 38, color: C.text, whiteSpace: 'nowrap' }}>{who}</div>
      <div style={{ flex: 1 }}><Mono size={36} color={C.gold}>{pw}</Mono></div>
      <Title size={42} color={color}>{result}</Title>
    </div>
  </Pop>
);

/** パスワードを変える画面。欄（名前と、記録の form の値）と、押した後の返事 */
const FormWindow: React.FC<{ fields: [string, string, number][]; reply?: string; replyAt?: number; color?: string; width?: number }> = ({ fields, reply, replyAt = 0, color = C.red, width = 1240 }) => (
  <Pop>
    <div style={{ width, background: C.panel, border: `3px solid ${C.line}`, borderRadius: 22, overflow: 'hidden', boxShadow: '0 24px 60px #0008' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 34px', borderBottom: `2px solid ${C.line}`, fontFamily: sans, fontWeight: 900, fontSize: 34, color: C.text }}>
        <span>🔑 パスワードを変える</span><span style={{ color: C.fn }}>花子さんでログイン中</span>
      </div>
      <div style={{ padding: '26px 40px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        {fields.map(([label, value, d]) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            <div style={{ width: 460, flexShrink: 0, fontFamily: sans, fontWeight: 900, fontSize: 34, color: C.dim }}>{label}</div>
            <div style={{ flex: 1, height: 70, display: 'flex', alignItems: 'center', background: '#0a0a0e', borderRadius: 12, padding: '0 26px' }}>
              <Pop d={d}><Mono size={38} color={C.gold}>{value}</Mono></Pop>
            </div>
          </div>
        ))}
        {reply && <Pop d={replyAt}><div style={{ marginTop: 8 }}><Title size={48} color={color}>{reply}</Title></div></Pop>}
      </div>
    </div>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={60}>
        <Pop><Title size={56}>💻 ログインしたまま 席を離れて</Title></Pop>
        <Pop d={at(0.18)}><Sticker size={60}>1 分</Sticker></Pop>
      </Row>
      <Login who="👩 花子さん" pw="自分のパスワード" result={EX.hanako} color={C.red} d={at(0.3)} />
      <Login who="🚶 通りかかった人" pw="自分で決めたパスワード" result={EX.passer} color={C.red} d={at(0.66)} />
      <Pop d={at(0.3)}><Title size={34} color={C.dim}>手元のテスト用アプリの記録</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={38}>
      <FormWindow fields={[['新しいパスワード', '••••••••••••', at(0.6)]]} />
      <Pop d={at(0.38)}><Title size={54} color={C.red}>「今のパスワード」の欄が 無い</Title></Pop>
      <Pop d={at(0.76)}><Sticker>CWE-620</Sticker></Pop>
    </Center>
  );
};

const Say: React.FC<{ children: React.ReactNode; color?: string; d?: number }> = ({ children, color = C.line, d = 0 }) => (
  <Pop d={d}><Card color={color} style={{ textAlign: 'center', padding: '22px 44px' }}><Title size={48}>{children}</Title></Card></Pop>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={70}>
        <Actor icon="🏠" name="開いた玄関" />
        <Actor icon="🚶" name="通りかかった人" d={at(0.3)} />
        <Arrow d={at(0.55)} />
        <Actor icon="👷" name="鍵屋さん" d={at(0.55)} />
      </Row>
      <Say d={at(0.72)} color={C.red}>🚶「この家の鍵を 替えてください」</Say>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Say d={at(0.04)} color={C.gold}>👷「家の中にいるから 家の人ですね」</Say>
      <Row gap={80}>
        <Actor icon="🔒" name="新しい鍵" d={at(0.4)} />
        <Arrow d={at(0.56)} />
        <Actor icon="👩" name="花子さん" d={at(0.56)} />
        <Pop d={at(0.76)}><Card color={C.red}><Title size={56} color={C.red}>もう 開かない</Title></Card></Pop>
      </Row>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🏠 開いた玄関', '💻 ログイン中の画面', 0.02],
    ['👷 鍵屋さん', '🔑 パスワードを変える画面', 0.32],
  ];
  return (
    <Center gap={36}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1560 }}>
            <Card style={{ width: 540, boxSizing: 'border-box' }}><Title size={50}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1 }}><Title size={50}>{b}</Title></Card>
          </div>
        </Pop>
      ))}
      <Pop d={at(0.64)}><Title size={50} color={C.red}>「中にいる」は 本人の証拠にならない</Title></Pop>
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
const Code = code(K.CODE, 38, [[7], 0.18], [[10, 11], 0.46]);
const Fix = code(K.FIX, 30, [[11, 12], 0.16], [[15], 0.44], [[16], 0.72]);

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={50} color={C.red}>直す前（記録）　🚶 花子さんの席で</Title></Pop>
      <FormWindow fields={[['新しいパスワード', EX.form.new, at(0.36)]]} reply={`「${EX.reply}」`} replyAt={at(0.74)} />
    </Center>
  );
};

const After = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50}>その後の ログイン（記録）</Title></Pop>
      <Login who="👩 花子さん" pw="自分のパスワード" result={EX.hanako} color={C.red} d={at(0.16)} />
      <Login who="🚶 通りかかった人" pw={EX.form.new} result={EX.passer} color={C.red} d={at(0.46)} />
      <Pop d={at(0.8)}><Title size={48} color={C.red}>🏠 自分の家からでも 入れる</Title></Pop>
    </Center>
  );
};

const Worse = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Row gap={40}>
        <Pop><Card style={{ width: 660, boxSizing: 'border-box', textAlign: 'center' }}><Label>席に戻れば 終わる</Label><Title size={64}>⏱️ 1 分</Title></Card></Pop>
        <Arrow d={at(0.28)} />
        <Pop d={at(0.32)}><Card color={C.red} style={{ width: 660, boxSizing: 'border-box', textAlign: 'center' }}><Label>戻っても 終わらない</Label><Title size={64} color={C.red}>🔓 乗っ取り</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Card color={C.fire} style={{ width: 1440, boxSizing: 'border-box' }}><Title size={46}>🍪 ログインの印を 盗まれたときも 同じ</Title></Card></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={42}>
      <Pop><Mono size={64} color={C.gold}>CVE-2024-20419</Mono></Pop>
      <Pop d={at(0.04)}><Title size={42} color={C.fn}>2024 年 7 月 公表</Title></Pop>
      <Pop d={at(0.24)}><Card color={C.fire} style={{ width: 1400, boxSizing: 'border-box', textAlign: 'center' }}><Title size={64}>Cisco SSM On-Prem</Title><Mono size={34} color={C.dim}>Smart Software Manager On-Prem</Mono></Card></Pop>
      <Pop d={at(0.6)}><Title size={46}>📋 会社の中で ライセンスを管理するソフト</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop d={at(0.22)}><Card color={C.gold} style={{ width: 1500, boxSizing: 'border-box', textAlign: 'center' }}><Label>だれが</Label><Title size={52} color={C.gold}>🌐 ログインもしていない人が</Title></Card></Pop>
      <Arrow d={at(0.5)} down />
      <Pop d={at(0.5)}><Card color={C.red} style={{ width: 1500, boxSizing: 'border-box', textAlign: 'center' }}><Label>何を</Label><Title size={52} color={C.red}>🔑 管理者を含む だれのパスワードでも 変えられた</Title></Card></Pop>
      <Pop d={at(0.6)}><Title size={32} color={C.dim}>NVD と Cisco の説明より</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="10.0" sev="Critical" source="CVSS 3.1（Cisco の評価）" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログイン 不要'], ['対策', '8-202212 以降へ']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Say d={at(0.2)} color={GREEN}>👷「今の鍵を 見せてください」</Say>
      <Row gap={130}>
        <Actor icon="👩" name="花子さん　🗝️ ある" d={at(0.5)} />
        <Actor icon="🚶" name="通りかかった人　❌ 無い" d={at(0.68)} />
      </Row>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Title size={44} color={GREEN}>直した後（記録）　🚶 花子さんの席で</Title></Pop>
      <FormWindow fields={[['今のパスワード', `${SO.form.current}（当てずっぽう）`, 4], ['新しいパスワード', SO.form.new, 8]]} reply={`「${SO.reply}」`} replyAt={at(0.18)} color={GREEN} width={1400} />
      <Login who="👩 花子さん" pw="自分のパスワード" result={SO.hanako} color={GREEN} d={at(0.44)} />
      <Login who="🚶 通りかかった人" pw={SO.form.new} result={SO.passer} color={C.dim} d={at(0.74)} />
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.02)}><Card color={GREEN} style={{ width: 1560, boxSizing: 'border-box', textAlign: 'center' }}><Title size={52} color={GREEN}>📧 メールアドレスの変更でも 確かめる</Title></Card></Pop>
      <Pop d={at(0.36)}><Title size={42} color={C.dim}>再設定のメールが 他人に届いてしまうから</Title></Pop>
      <Pop d={at(0.7)}><Card color={GREEN} style={{ width: 1560, boxSizing: 'border-box', textAlign: 'center' }}><Title size={52} color={GREEN}>🔒 席を離れるときは 画面をロック</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.1)}><Title size={66}>ログイン中でも 本人とは限らない</Title></Pop>
      <Pop d={at(0.48)}><Title size={66} color={GREEN}>大事な変更の前に 今のパスワードを聞く</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-620', '確かめないままの パスワード変更'],
        ['OWASP A07:2025', '認証の失敗'],
        ['ASVS V6.2.3', '今のパスワードと 新しいパスワードを求める'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.08)}><Card style={{ textAlign: 'center' }}><Label>直す前のコードに 足したもの</Label><Title size={54} color={C.gold}>新しいパスワードを 2 回入れて 同じか見る</Title></Card></Pop>
      <Pop d={at(0.6)}><Title size={54}>これで 防げる？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.74)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>A</Label><Title size={50}>防げる</Title></Card></Pop>
        <Pop d={at(0.83)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>B</Label><Title size={50}>防げない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={72} color={GREEN}>B　防げない</Title>
      <FormWindow fields={[['新しいパスワード', CO.form.new, at(0.12)], ['もう一度', CO.form.again, at(0.24)]]} reply={`「${CO.reply}」（記録）`} replyAt={at(0.34)} />
      <Pop d={at(0.46)}><Title size={46} color={C.dim}>確認の欄 ＝ 打ち間違いを防ぐ</Title></Pop>
      <Pop d={at(0.76)}><Title size={50} color={C.red}>本人かどうかは 分からない</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="確かめない鍵屋さん" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab74_password_change" />,
  code: Code,
  attack: Attack,
  after: After,
  worse: Worse,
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
  outro: () => <OutroCard lab="lab74_password_change" at={useAt()} />,
};
