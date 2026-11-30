import { useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab19.json';

type Case = { next: string; location: string; dest: string; host: string };
type Side = Record<'normal' | 'absolute' | 'scheme_relative' | 'backslash', Case>;
const EX = REC.exercise as Side;
const SO = REC.solution as Side;
const SHOP = 'shop.example';

/** 1 件の記録：next → Location → 行き着いた先 */
const Flow: React.FC<{ c: Case; d?: number; label?: string }> = ({ c, d = 0, label }) => {
  const away = c.host !== SHOP;
  const color = away ? C.red : GREEN;
  return (
    <Pop d={d}>
      <Card color={color} style={{ width: 1720, display: 'flex', alignItems: 'center', gap: 24, padding: '16px 28px' }}>
        {label && <div style={{ width: 170, flexShrink: 0 }}><Title size={30} color={C.dim}>{label}</Title></div>}
        <div style={{ width: 560, flexShrink: 0 }}>
          <div style={{ fontSize: 24, color: C.dim }}>next</div>
          <Mono size={30}>{c.next}</Mono>
        </div>
        <div style={{ fontSize: 44, color: C.fire }}>→</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 24, color: C.dim }}>行き着いた先</div>
          <Mono size={30} color={color}>{c.dest}</Mono>
        </div>
        <div style={{ width: 200, flexShrink: 0, textAlign: 'right' }}><Title size={36} color={color}>{away ? 'よそ' : 'お店'}</Title></div>
      </Card>
    </Pop>
  );
};

const Memo: React.FC<{ text: string; color?: string }> = ({ text, color = C.line }) => (
  <Card color={color} style={{ width: 520, textAlign: 'center', background: '#fdf6e3', padding: '22px 30px' }}>
    <div style={{ fontSize: 26, color: '#555', fontWeight: 700 }}>行き先メモ</div>
    <div style={{ fontSize: 44, color: '#111', fontWeight: 900 }}>{text}</div>
  </Card>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Title size={60}>本物のお店で ログインしただけ</Title></Pop>
      <Pop d={at(0.25)} style={{ transform: `translateX(${shake(f, at(0.5), 14, 14)}px)` }}>
        <Card color={C.red} style={{ width: 1400, textAlign: 'center' }}>
          <Label>記録：ログインのあと 行き着いた先</Label>
          <Mono size={60} color={C.red}>{EX.absolute.dest}</Mono>
        </Card>
      </Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={110}>オープンリダイレクト</Title>
      <Pop d={at(0.2)}><Title size={52} color={C.dim}>戻り先を確かめずに よそへ送る</Title></Pop>
      <Pop d={at(0.5)}><Sticker>CWE-601</Sticker></Pop>
    </Center>
  );
};

const Shop1 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Actor icon="🧑" name="お客さん" />
      <Pop d={at(0.15)}><Memo text="駅まで" /></Pop>
      <Arrow d={at(0.35)} />
      <Actor icon="🤵" name="ドアマン" d={at(0.4)} />
      <Arrow d={at(0.55)} />
      <Actor icon="🚗" name="送ってくれる" d={at(0.6)} />
    </Center>
  );
};

const Shop2 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Actor icon="🦹" name="詐欺師" />
      <Arrow d={at(0.2)} />
      <Pop d={at(0.25)}><Memo text="偽のホテル" color={C.red} /></Pop>
      <Arrow d={at(0.45)} />
      <Actor icon="🧑" name="お客さん" d={at(0.5)} />
    </Center>
  );
};

const Shop3 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Memo text="偽のホテル" color={C.red} /></Pop>
      <Arrow />
      <Actor icon="🤵" name="確かめない" d={at(0.15)} />
      <Arrow d={at(0.35)} />
      <Actor icon="🏚️" name="偽のホテル" d={at(0.4)} />
    </Center>
  );
};

const Shop4 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Title size={56}>本物のホテルの人が 案内したから…</Title></Pop>
      <Pop d={at(0.3)} style={{ transform: `translateX(${shake(f, at(0.5), 12, 12)}px)` }}>
        <Sticker color={C.red}>疑わずに 入ってしまう</Sticker>
      </Pop>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🚪 ドアマン', 'ログインの処理', 'after_login()'],
    ['📝 行き先メモ', 'URL の next', '/login?next=…'],
    ['🏚️ 偽のホテル', '攻撃者のサイト', 'evil.example'],
  ];
  return (
    <Center gap={22}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at(0.05 + i * 0.25)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1600 }}>
            <Card style={{ width: 500, padding: '16px 28px' }}><Title size={42}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '12px 28px' }}>
              <Title size={42}>{b}</Title>
              <div style={{ textAlign: 'center' }}><Mono size={28} color={C.dim}>{c}</Mono></div>
            </Card>
          </div>
        </Pop>
      ))}
    </Center>
  );
};

const Core = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 440, textAlign: 'center' }}><Title size={46}>next を受け取る</Title></Card></Pop>
      <Arrow d={at(0.2)} />
      <Pop d={at(0.25)}><Card style={{ width: 440, textAlign: 'center' }}><Title size={46}>確かめない</Title></Card></Pop>
      <Arrow d={at(0.45)} />
      <Pop d={at(0.5)}><Card color={C.red} style={{ width: 440, textAlign: 'center' }}><Title size={46} color={C.red}>よそへ送る</Title></Card></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} highlight={[6, 7]} at={at(0.3)} fontSize={36} width={1700} />
    </Center>
  );
};

const Step1 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={50} color={C.dim}>① ふつうの戻り先（直す前・記録）</Title></Pop>
      <Flow c={EX.normal} d={at(0.2)} />
    </Center>
  );
};

const Step2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={50} color={C.dim}>② next に よそのサイト（直す前・記録）</Title></Pop>
      <Pop d={at(0.1)}><Card style={{ width: 1720 }}><Label>攻撃者が送るリンク</Label><Mono size={34}>{`${REC.site}?next=${EX.absolute.next}`}</Mono></Card></Pop>
      <Flow c={EX.absolute} d={at(0.4)} />
    </Center>
  );
};

const Step3 = () => {
  const at = useAt();
  return (
    <Center gap={22}>
      <Pop><Title size={50} color={C.dim}>③ 書き方を変えても（直す前・記録）</Title></Pop>
      <Flow c={EX.scheme_relative} d={at(0.15)} label="// で始まる" />
      <Flow c={EX.backslash} d={at(0.45)} label="\ が混ざる" />
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop>
        <Card color={GREEN} style={{ width: 640 }}>
          <Label>リンクの始まり</Label>
          <Mono size={36} color={GREEN}>https://shop.example/…</Mono>
          <Title size={34} color={C.dim}>本物のお店</Title>
        </Card>
      </Pop>
      <Arrow d={at(0.3)} />
      <Pop d={at(0.35)}>
        <Card color={C.red} style={{ width: 640 }}>
          <Label>evil.example</Label>
          <Title size={40}>パスワードが違います</Title>
          <Title size={40}>もう一度 入力してください</Title>
        </Card>
      </Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2012-0518</Mono></Pop>
      <Pop d={at(0.12)}><Title size={96}>Oracle のシングルサインオン</Title></Pop>
      <Pop d={at(0.3)}><Title size={40} color={C.dim}>Oracle Application Server Single Sign-On（Fusion Middleware 10.1.4.3.0）</Title></Pop>
      <Pop d={at(0.5)} style={{ marginTop: 16 }}><Sticker color={C.red}>リダイレクトに関する弱点</Sticker></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop>
        <Card style={{ width: 1400, textAlign: 'center' }}>
          <Label>細かい手口</Label>
          <Title size={56} color={C.dim}>公表されていない</Title>
        </Card>
      </Pop>
      <Pop d={at(0.4)}>
        <Card color={C.red} style={{ width: 1400, textAlign: 'center' }}>
          <Label>CISA の 悪用が確認された脆弱性の一覧</Label>
          <Title size={56} color={C.red}>2022-03-28 に追加</Title>
        </Card>
      </Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="4.7" sev="Medium" at={at} chips={[['AV:N', 'ネットワーク越し'], ['UI:R', '人がリンクを開く'], ['S:C', '影響がよそに及ぶ']]} />;
};

const Shop5 = () => {
  const at = useAt();
  return (
    <Center row gap={36}>
      <Pop><Memo text="偽のホテル" color={C.red} /></Pop>
      <Arrow d={at(0.15)} />
      <Actor icon="🤵" name="外の住所は断る" d={at(0.2)} />
      <Arrow d={at(0.4)} />
      <Actor icon="🛋️" name="ロビーへ" d={at(0.45)} />
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} highlight={[7, 8, 9]} at={at(0.2)} fontSize={30} width={1800} />
    </Center>
  );
};

const Fix2 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [10, 11, 12], at: at(0.05) }, { lines: [13, 14, 15], at: at(0.5) }]} fontSize={30} width={1800} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={16}>
      <Pop><Title size={44} color={C.dim}>直した後：同じ 4 つ（記録）</Title></Pop>
      <Flow c={SO.normal} d={at(0.08)} label="ふつう" />
      <Flow c={SO.absolute} d={at(0.25)} label="よそ" />
      <Flow c={SO.scheme_relative} d={at(0.4)} label="// で始まる" />
      <Flow c={SO.backslash} d={at(0.55)} label="\ が混ざる" />
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Label>本番では こんな方法も</Label></Pop>
      <Pop d={at(0.15)}><Card style={{ width: 1300 }}><Mono size={44}>/login?next=mypage</Mono></Card></Pop>
      <Arrow d={at(0.35)} down />
      <Pop d={at(0.4)}><Card color={GREEN} style={{ width: 1300 }}><Label>サーバーの一覧</Label><Mono size={40} color={GREEN}>{'mypage → /mypage   orders → /orders'}</Mono></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={64} color={C.red}>戻り先をそのまま使う → 偽物への入口</Title></Pop>
      <Pop d={at(0.45)}><Title size={64} color={GREEN}>自分のサイトの中だけを許す</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-601', 'URL のリダイレクトで信頼できないサイトへ送る'],
        ['OWASP Top 10:2025 A01', 'Broken Access Control'],
        ['ASVS V3.7.2', '許可した行き先だけに自動で移動させる'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Sticker>QUIZ</Sticker>
      <Card style={{ width: 1400 }}>
        <Label>next に入っているのは</Label>
        <Mono size={58}>{EX.scheme_relative.next}</Mono>
      </Card>
      <Pop d={at(0.5)}><Title size={64}>/ で始まるから お店の中に戻る？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Title size={70} color={GREEN}>戻らない</Title>
      <Flow c={EX.scheme_relative} d={at(0.15)} label="直す前" />
      <Flow c={SO.scheme_relative} d={at(0.5)} label="直した後" />
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ホテルのドアマンで考える" />,
  shop1: Shop1,
  shop2: Shop2,
  shop3: Shop3,
  shop4: Shop4,
  map: Map,
  core: Core,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab19_open_redirect" />,
  code: Code,
  step1: Step1,
  step2: Step2,
  step3: Step3,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際に起きた事件" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  shop5: Shop5,
  fix: Fix,
  fix2: Fix2,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab19_open_redirect" at={useAt()} />,
};
