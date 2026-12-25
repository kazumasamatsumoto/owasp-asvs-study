import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab78.json';

type Step = { what: string; name: string; status: number; text: string };
const EX = REC.exercise.attack;
const SO = REC.solution.attack;
const WIDE = EX[1].name;
const HALF = EX[0].name;
/** 記録の文「hanako さんのページ　お届け先 …」を、題と中身に分ける */
const [PAGE, ADDRESS] = EX[2].text.split('　');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;

/** 1 回の操作と、返事（記録のステータスと文） */
const StepRow: React.FC<{ s: Step; color: string; tag: string; d?: number }> = ({ s, color, tag, d = 0 }) => (
  <Pop d={d}>
    <div style={{ width: 1760, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 26, background: C.panel, border: `3px solid ${color}`, borderRadius: 22, padding: '22px 34px', boxShadow: '0 24px 60px #0008', whiteSpace: 'nowrap', fontFamily: sans, fontWeight: 900 }}>
      <div style={{ width: 230, flexShrink: 0, fontSize: 36, color: C.text }}>{s.what === '登録' ? '📝 登録' : '🔑 ログイン'}</div>
      <div style={{ width: 300, flexShrink: 0 }}><Mono size={44} color={C.gold}>{s.name}</Mono></div>
      <div style={{ width: 216, flexShrink: 0, fontSize: 26, color: C.dim }}>{tag}</div>
      <div style={{ width: 90, flexShrink: 0 }}><Mono size={40} color={color}>{s.status}</Mono></div>
      <div style={{ flex: 1, fontSize: 32, color }}>{s.text}</div>
    </div>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop>
        <Card style={{ width: 1300, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40 }}>
          <Title size={42} color={C.dim}>📝 会員登録の 名前</Title>
          <Mono size={76} color={C.gold}>{WIDE}</Mono>
        </Card>
      </Pop>
      <Arrow d={at(0.12)} down />
      <Pop d={at(0.16)}>
        <Card color={C.red} style={{ width: 1300, boxSizing: 'border-box', textAlign: 'center' }}>
          <Title size={60} color={C.red}>🍰 {PAGE}</Title>
          <div style={{ marginTop: 18 }}><Title size={48}>{ADDRESS}</Title></div>
        </Card>
      </Pop>
      <Pop d={at(0.5)}><Sticker size={54}>全角で 登録しただけ</Sticker></Pop>
      <Pop d={at(0.16)}><Title size={32} color={C.dim}>手元のテスト用アプリの記録（住所は架空）</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  const card = { width: 1360, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={36}>
      <Pop d={at(0.03)}><Card style={card}><Title size={50} color={C.dim}>花子さんの パスワード　→　使っていない</Title></Card></Pop>
      <Pop d={at(0.38)}><Card color={C.gold} style={card}><Title size={50} color={C.gold}>入れたのは 自分で決めた パスワード</Title></Card></Pop>
      <Row gap={70}>
        <Pop d={at(0.68)}><Title size={54} color={C.red}>それでも 住所が見えた</Title></Pop>
        <Pop d={at(0.76)}><Sticker>CWE-289</Sticker></Pop>
      </Row>
    </Center>
  );
};

/** 名前を書いた札 */
const Tag: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = C.gold }) => (
  <div style={{ background: '#0a0a0e', border: `4px solid ${color}`, borderRadius: 16, padding: '14px 40px', fontFamily: sans, fontWeight: 900, fontSize: 64, color, whiteSpace: 'nowrap' }}>{children}</div>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={90}>
        <Actor icon="🧑‍💼" name="受付の係" size={150} />
        <Pop d={at(0.3)}><div style={{ textAlign: 'center' }}><Label>📒 名簿</Label><Tag color={C.fn}>はなこ</Tag></div></Pop>
        <Pop d={at(0.3)}><Title size={70} color={C.dim}>≠</Title></Pop>
        <Pop d={at(0.56)}><div style={{ textAlign: 'center' }}><Label>✍️ 書いた名前</Label><Tag>ハナコ</Tag></div></Pop>
      </Row>
      <Pop d={at(0.76)}><Card color={C.red} style={{ textAlign: 'center' }}><Title size={50}>「別の人ですね」 🏷️ 札を 渡す</Title></Card></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={56}>
        <Actor icon="👷" name="奥の係" size={150} />
        <Pop d={at(0.16)}><Tag>ハナコ</Tag></Pop>
        <Arrow d={at(0.3)} />
        <Pop d={at(0.34)}><div style={{ textAlign: 'center' }}><Label>ひらがなに 直す</Label><Tag color={C.fn}>はなこ</Tag></div></Pop>
      </Row>
      <Pop d={at(0.68)}><Card color={C.red} style={{ textAlign: 'center' }}><Title size={52} color={C.red}>🧳 はなこさんの 荷物が 出てくる</Title></Card></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🧑‍💼 受付の係', '📝 登録・パスワードの確認', 0.02],
    ['👷 奥の係', '🍰 会員ページを 開く', 0.32],
  ];
  return (
    <Center gap={36}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1560 }}>
            <Card style={{ width: 560, boxSizing: 'border-box' }}><Title size={50}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1 }}><Title size={50}>{b}</Title></Card>
          </div>
        </Pop>
      ))}
      <Pop d={at(0.62)}><Title size={54} color={C.red}>確かめた名前 ≠ 使った名前</Title></Pop>
    </Center>
  );
};

const code = (snippet: typeof K.CODE, fontSize: number, ...steps: [number[], number][]) => () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={snippet} maxLines={17} steps={[{ lines: [], at: 0 }, ...steps.map(([lines, d]) => ({ lines, at: at(d) }))]} fontSize={fontSize} width={1700} />
    </Center>
  );
};
const Code = code(K.CODE, 28, [[13, 14], 0.16], [[24, 25], 0.5]);
const Fix = code(K.FIX, 25, [[14], 0.14], [[15], 0.42], [[25], 0.66]);

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Pop><Title size={46} color={C.red}>直す前（記録）　知らない人が 試したこと</Title></Pop>
      <StepRow s={EX[0]} tag="半角" color={C.dim} d={at(0.02)} />
      <StepRow s={EX[1]} tag="全角" color={C.gold} d={at(0.36)} />
      <StepRow s={EX[2]} tag="自分のパスワード" color={C.red} d={at(0.58)} />
      <Pop d={at(0.76)}><Title size={50} color={C.red}>花子さんの ページが 開いた</Title></Pop>
    </Center>
  );
};

const Worse = () => {
  const at = useAt();
  const card = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={44}>
      <Pop d={at(0.03)}><Card color={C.red} style={card}><Label>🔒 花子さんの パスワード</Label><Title size={50}>どんなに 長くても 関係ない</Title></Card></Pop>
      <Pop d={at(0.52)}><Card color={C.red} style={card}><Label>📋 ログインの 記録</Label><Title size={50}>失敗は 0 回（正しく 入れているので）</Title></Card></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  const big = (from: string, name: string, color: string) => (
    <Card color={color} style={{ width: 640, boxSizing: 'border-box', textAlign: 'center' }}>
      <Label>{name}</Label>
      <Row gap={34}><Mono size={92} color={color}>{from}</Mono><Title size={56} color={C.fire}>→</Title><Mono size={92}>{from.toUpperCase()}</Mono></Row>
    </Card>
  );
  return (
    <Center gap={36}>
      <Pop><Mono size={60} color={C.gold}>CVE-2019-19844</Mono></Pop>
      <Pop d={at(0.04)}><Title size={44} color={C.fn}>2019 年 12 月　Django の パスワード再設定</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.48)}>{big('ı', '点の無い字', C.gold)}</Pop>
        <Pop d={at(0.76)}>{big('i', '普通の i', C.fn)}</Pop>
      </Row>
      <Pop d={at(0.86)}><Title size={46} color={C.red}>大文字にすると 同じになる</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  const box = { width: 1620, boxSizing: 'border-box' as const, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 30 };
  return (
    <Center gap={32}>
      <Pop d={at(0.02)}><Card color={C.gold} style={box}><Title size={42}>🕵️ 申し込んだ アドレス</Title><Mono size={50} color={C.gold}>mıke@example.org</Mono></Card></Pop>
      <Pop d={at(0.32)}><Card color={C.fn} style={box}><Title size={42}>🔍 見つかった 会員</Title><Mono size={50} color={C.fn}>mike@example.org</Mono></Card></Pop>
      <Pop d={at(0.56)}><Card color={C.red} style={box}><Title size={42} color={C.red}>✉️ 再設定の メールの宛先</Title><Mono size={50} color={C.red}>mıke@example.org</Mono></Card></Pop>
      <Pop d={at(0.8)}><Title size={50} color={C.red}>mike さんの 再設定が 別の人に届く</Title></Pop>
      <Pop d={at(0.02)}><Title size={30} color={C.dim}>Django の発表（2019-12-18）をもとにした例</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="9.8" sev="Critical" source="CVSS 3.1（NVD の評価）" at={at} chips={[['AV:N', 'ネットワーク越し'], ['AC:L', '難しい条件 なし'], ['PR:N', '事前の権限 不要']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={56}>
        <Actor icon="🧑‍💼" name="受付の係" size={150} />
        <Pop d={at(0.04)}><Tag>ハナコ</Tag></Pop>
        <Arrow d={at(0.1)} />
        <Pop d={at(0.14)}><div style={{ textAlign: 'center' }}><Label>最初に 直す</Label><Tag color={GREEN}>はなこ</Tag></div></Pop>
      </Row>
      <Pop d={at(0.36)}><Title size={48} color={GREEN}>受付も 奥の係も 直した名前だけを 使う</Title></Pop>
      <Pop d={at(0.7)}><Card color={GREEN} style={{ textAlign: 'center' }}><Title size={50} color={GREEN}>「その名前は もう登録があります」</Title></Card></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Pop><Title size={46} color={GREEN}>直した後（記録）　同じことを する</Title></Pop>
      <StepRow s={SO[0]} tag="半角" color={GREEN} d={at(0.06)} />
      <StepRow s={SO[1]} tag="全角" color={GREEN} d={at(0.24)} />
      <StepRow s={SO[2]} tag="自分のパスワード" color={GREEN} d={at(0.6)} />
      <Pop d={at(0.72)}><Title size={50} color={GREEN}>花子さんの ページは 開かない</Title></Pop>
    </Center>
  );
};

const Owner = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <Pop><Title size={46} color={GREEN}>直した後（記録）　👩 花子さん 本人</Title></Pop>
      <StepRow s={REC.solution.owner[0]} tag="半角" color={GREEN} d={at(0.14)} />
      <StepRow s={REC.solution.owner[1]} tag="全角" color={GREEN} d={at(0.32)} />
      <Pop d={at(0.62)}><Title size={50} color={GREEN}>どちらでも 自分のページ</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const card = { width: 1560, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={44}>
      <Pop d={at(0.03)}><Card color={GREEN} style={card}><Label>🔢 ログインのあと</Label><Title size={50} color={GREEN}>名前ではなく 会員番号で 探す</Title></Card></Pop>
      <Pop d={at(0.48)}><Card color={GREEN} style={card}><Label>🗄️ データベース</Label><Title size={50} color={GREEN}>重複の禁止は そろえた名前に 付ける</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.1)}><Title size={68} color={GREEN}>名前は 最初に 1 回 そろえる</Title></Pop>
      <Pop d={at(0.46)}><Title size={68}>確かめる名前 ＝ 使う名前</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-289', '別の名前で 認証を通り抜ける'],
        ['OWASP A07:2025', '認証の失敗'],
        ['ASVS V1.1.1', '確かめる前に 1 回だけ そろえる'],
      ]}
    />
  );
};

/** 2 文字目（そっくりな字）だけ色を変えて見せる */
const Look: React.FC<{ size: number }> = ({ size }) => (
  <span><Mono size={size}>{REC.look[0].name[0]}</Mono><Mono size={size} color={C.red}>{REC.look[0].name[1]}</Mono><Mono size={size}>{REC.look[0].name.slice(2)}</Mono></span>
);

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.08)}><Title size={44}>名前は そろえる ／ 使える字は 決めていない</Title></Pop>
      <Pop d={at(0.34)}>
        <Card style={{ textAlign: 'center' }}>
          <Label>赤い字は ロシア語などの а（キリル文字）</Label>
          <Look size={84} />
        </Card>
      </Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.72)}><Card style={{ width: 600, height: 170, boxSizing: 'border-box', textAlign: 'center' }}><Label>A</Label><Title size={50}>断られる</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={{ width: 600, height: 170, boxSizing: 'border-box', textAlign: 'center' }}><Label>B</Label><Title size={50}>登録できる</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Title size={60} color={C.red}>B　登録できる</Title>
      <Pop d={at(0.12)}><Row gap={50}><Mono size={64} color={C.fn}>{HALF}</Mono><Title size={56} color={C.dim}>≠</Title><Look size={64} /></Row></Pop>
      {REC.look.map((s, i) => <StepRow key={i} s={s} tag="а が別の字" color={C.gold} d={at(0.2 + i * 0.18)} />)}
      <Pop d={at(0.76)}><div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}><Label color={GREEN}>使える字も 決めると（記録）</Label><StepRow s={REC.strict[0]} tag="а が別の字" color={GREEN} /></div></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="荷物預かり所の 2 人の係" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab78_alternate_name" />,
  code: Code,
  attack: Attack,
  worse: Worse,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  owner: Owner,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab78_alternate_name" at={useAt()} />,
};
