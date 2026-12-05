import { useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab32.json';

type Admins = Record<string, boolean>;
type Sent = { result: string; error?: string };
type Side = {
  normal: Sent & { theme: string; lang: string };
  before: Admins;
  attack: Sent;
  after: Admins;
  classValue: boolean | string;
  direct: Sent & { after: Admins };
};
const EX = REC.exercise as Side;
const SO = REC.solution as Side;
const json = (o: unknown) => JSON.stringify(o).replace(/":/g, '": ').replace(/,"/g, ', "');
const ATTACK = json(REC.attack);
const NORMAL = json(REC.normal);
const DIRECT = json(REC.direct);
const ICON: Record<string, string> = { alice: '👩', mallory: '🦹', bob: '🧑' };
const NOTE: Record<string, string> = { alice: 'ほかの人', mallory: '送った本人', bob: 'あとから作った人' };

/** 利用者ごとに、管理画面を開けるか（記録） */
const AdminRow: React.FC<{ admins: Admins; at: (x: number) => number; from?: number; width?: number }> = ({ admins, at, from = 0.1, width = 480 }) => (
  <div style={{ display: 'flex', gap: 30 }}>
    {Object.entries(admins).map(([name, ok], i) => (
      <Pop key={name} d={at(from + i * 0.1)}>
        <Card color={ok ? C.red : GREEN} style={{ width, textAlign: 'center', padding: '22px 20px' }}>
          <div style={{ fontSize: 90 }}>{ICON[name] ?? '🧑'}</div>
          <Mono size={40} color={C.gold}>{name}</Mono>
          <div style={{ marginTop: 6 }}><Mono size={26} color={C.dim}>{NOTE[name] ?? ''}</Mono></div>
          <div style={{ marginTop: 12 }}><Title size={42} color={ok ? C.red : GREEN}>{ok ? '管理者 ✓' : '管理者ではない'}</Title></div>
        </Card>
      </Pop>
    ))}
  </div>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={36}>
      <Pop><Label>mallory が 1 回送った</Label></Pop>
      <Pop d={at(0.05)}><Card color={C.red} style={{ padding: '16px 36px' }}><Mono size={44} color={C.gold}>{ATTACK}</Mono></Card></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.45), 14, 14)}px)` }}>
        <AdminRow admins={EX.after} at={at} from={0.25} />
      </div>
      <Pop d={at(0.6)}><Mono size={30} color={C.dim}>can_open_admin() ・ 直す前のプログラム・記録</Mono></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={120}>プロトタイプ汚染</Title>
      <Pop d={at(0.15)}><Title size={52} color={C.dim}>全員が使う「ひな形」を 外から書き換えられる</Title></Pop>
      <Pop d={at(0.5)}><Sticker>CWE-1321</Sticker></Pop>
    </Center>
  );
};

/** 壁に貼ったひな形 */
const Template: React.FC<{ role: string; bad?: boolean; w?: number }> = ({ role, bad, w = 520 }) => (
  <Card color={bad ? C.red : C.gold} style={{ width: w, textAlign: 'center' }}>
    <div style={{ fontSize: 80 }}>📌</div>
    <Title size={42}>壁のひな形</Title>
    <div style={{ marginTop: 14 }}><Mono size={36} color={bad ? C.red : C.gold}>{`権限：${role}`}</Mono></div>
  </Card>
);

const Tmpl1 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 560, textAlign: 'center' }}><div style={{ fontSize: 80 }}>📄</div><Title size={42}>自分の書類</Title><div style={{ marginTop: 14 }}><Mono size={32} color={C.dim}>{'名前：alice\nテーマ：ライト\n権限：（空）'}</Mono></div></Card></Pop>
      <Pop d={at(0.3)}><div style={{ textAlign: 'center' }}><Title size={40} color={C.fire}>空の欄は</Title><Title size={70} color={C.fire}>→</Title><Title size={40} color={C.fire}>ひな形を見る</Title></div></Pop>
      <Pop d={at(0.55)}><Template role="なし" /></Pop>
    </Center>
  );
};

const Tmpl2 = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <Pop><Card style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 80 }}>✉️</div><Title size={40}>届いた紙</Title><div style={{ marginTop: 14 }}><Mono size={30} color={C.gold}>{'設定 → テーマ\n：ダーク'}</Mono></div></Card></Pop>
      <Arrow d={at(0.25)} />
      <Pop d={at(0.3)}><Card style={{ width: 440, textAlign: 'center' }}><div style={{ fontSize: 80 }}>🧑‍💼</div><Title size={40}>事務の人</Title><Mono size={28} color={C.dim}>そのまま書き写す</Mono></Card></Pop>
      <Arrow d={at(0.5)} />
      <Pop d={at(0.55)}><Card color={GREEN} style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 80 }}>📄</div><Title size={40}>その人の書類</Title><div style={{ marginTop: 14 }}><Mono size={30} color={GREEN}>テーマ：ダーク</Mono></div></Card></Pop>
    </Center>
  );
};

const Tmpl3 = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <Pop><Card color={C.red} style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 80 }}>🦹</div><Title size={40}>届いた紙</Title><div style={{ marginTop: 14 }}><Mono size={30} color={C.gold}>{'ひな形 → 権限\n：管理者'}</Mono></div></Card></Pop>
      <Arrow d={at(0.25)} />
      <Pop d={at(0.3)}><Card style={{ width: 440, textAlign: 'center' }}><div style={{ fontSize: 80 }}>🧑‍💼</div><Title size={40}>事務の人</Title><Mono size={28} color={C.dim}>言われたとおりたどる</Mono></Card></Pop>
      <Arrow d={at(0.5)} />
      <Pop d={at(0.55)}><Template role="管理者" bad w={480} /></Pop>
    </Center>
  );
};

const Tmpl4 = () => {
  const at = useAt();
  const people: [string, string][] = [['🦹', '送った本人'], ['👩', 'ほかの人'], ['🧑', '明日入る新人']];
  return (
    <Center gap={30}>
      <Pop><Template role="管理者" bad w={600} /></Pop>
      <div style={{ display: 'flex', gap: 30 }}>
        {people.map(([icon, who], i) => (
          <Pop key={who} d={at(0.2 + i * 0.12)}>
            <Card color={C.red} style={{ width: 420, textAlign: 'center', padding: '16px 20px' }}>
              <div style={{ fontSize: 70 }}>{icon}</div>
              <Title size={36}>{who}</Title>
              <Mono size={28} color={C.red}>権限：（空）→ 管理者</Mono>
            </Card>
          </Pop>
        ))}
      </div>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['📌 壁のひな形', 'プロトタイプ', 'Python では クラス（User）'],
    ['📄 一人ひとりの書類', 'オブジェクト', 'User("alice")'],
    ['🧑‍💼 書き写す事務の人', '深く上書きする関数', 'merge(target, data)'],
  ];
  return (
    <Center gap={24}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at(0.05 + i * 0.25)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 560, padding: '12px 28px' }}><Title size={40}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '8px 28px' }}>
              <Title size={42}>{b}</Title>
              <div style={{ textAlign: 'center' }}><Mono size={30} color={C.gold}>{c}</Mono></div>
            </Card>
          </div>
        </Pop>
      ))}
    </Center>
  );
};

const Js = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop>
        <Card color={C.fire} style={{ width: 1500, textAlign: 'center' }}>
          <Label>JavaScript</Label>
          <Mono size={46} color={C.gold}>{'{"__proto__": {"isAdmin": true}}'}</Mono>
          <div style={{ marginTop: 10 }}><Title size={36} color={C.dim}>→ Object.prototype（全部のオブジェクトのひな形）が汚れる</Title></div>
        </Card>
      </Pop>
      <Pop d={at(0.45)}>
        <Card color={GREEN} style={{ width: 1500, textAlign: 'center' }}>
          <Label>このラボ（Python）</Label>
          <Mono size={46} color={C.gold}>{ATTACK}</Mono>
          <div style={{ marginTop: 10 }}><Title size={36} color={C.dim}>→ User クラス（全員のひな形）が汚れる ・ 同じ仕組み</Title></div>
        </Card>
      </Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [11], at: at(0.12) }, { lines: [21, 23, 25], at: at(0.5) }]} fontSize={30} width={1860} />
    </Center>
  );
};

const Step1 = () => {
  const at = useAt();
  const r = EX.normal;
  return (
    <Center gap={34}>
      <Pop><Label>alice の設定変更（直す前・記録）</Label></Pop>
      <Pop d={at(0.15)}><Card style={{ width: 1100, textAlign: 'center' }}><Mono size={56} color={C.gold}>{NORMAL}</Mono></Card></Pop>
      <Pop d={at(0.4)}><Title size={60} color={GREEN}>{`テーマ：${r.theme} ・ 言語：${r.lang}`}</Title></Pop>
      <Pop d={at(0.55)}><Title size={40} color={C.dim}>{`管理画面：alice ${EX.before.alice ? '✓' : '✗'} ・ mallory ${EX.before.mallory ? '✓' : '✗'}`}</Title></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <Pop><Card color={C.red} style={{ width: 600, textAlign: 'center', padding: '28px 24px' }}><div style={{ fontSize: 100 }}>🦹</div><Title size={42}>mallory が送る</Title><Mono size={26} color={C.gold}>{ATTACK}</Mono></Card></Pop>
      <Arrow d={at(0.3)} />
      <Pop d={at(0.35)}><Card style={{ width: 460, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🧪</div><Title size={42}>手元の関数だけ</Title><Mono size={30} color={C.dim}>merge()</Mono></Card></Pop>
      <Arrow d={at(0.5)} />
      <Pop d={at(0.55)}><Card style={{ width: 460, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🔑</div><Title size={42}>管理画面を</Title><Mono size={30} color={C.dim}>開けるか見る</Mono></Card></Pop>
    </Center>
  );
};

const Step2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Label>{`送った後（直す前・記録） ・ 送信の結果：${EX.attack.result}`}</Label></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.5), 12, 12)}px)` }}>
        <AdminRow admins={EX.after} at={at} from={0.1} />
      </div>
      <Pop d={at(0.6)}><Mono size={36} color={C.red}>{`User.is_admin（クラスの値） → ${String(EX.classValue)}`}</Mono></Pop>
    </Center>
  );
};

const Impact = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Pop><Card color={C.red} style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📨</div><Title size={42}>1 回の送信</Title></Card></Pop>
        <Arrow d={at(0.2)} />
        <Pop d={at(0.25)}><Card color={C.red} style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📌</div><Title size={42}>ひな形が汚れる</Title></Card></Pop>
        <Arrow d={at(0.4)} />
        <Pop d={at(0.45)}><Card color={C.red} style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 100 }}>👥</div><Title size={42}>全員に広がる</Title></Card></Pop>
      </div>
      <Pop d={at(0.65)}><Title size={44} color={C.dim}>権限 ・ 設定の値 ・ 動きをおかしくする ・ 止める</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2019-10744</Mono></Pop>
      <Pop d={at(0.12)}><Title size={120}>lodash</Title></Pop>
      <Pop d={at(0.3)}><Title size={44} color={C.dim}>npm の部品 ・ defaultsDeep（足りない値を深く入れる関数） ・ 2019 年</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 500, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🧵</div><Title size={40}>constructor を</Title><Title size={40}>使った細工</Title></Card></Pop>
      <Arrow d={at(0.2)} />
      <Pop d={at(0.25)}><Card color={C.red} style={{ width: 500, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📌</div><Title size={40} color={C.red}>Object.prototype</Title><Title size={40} color={C.red}>に値を足す・変える</Title></Card></Pop>
      <Arrow d={at(0.5)} />
      <Pop d={at(0.55)}><Card color={GREEN} style={{ width: 500, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🩹</div><Title size={40}>4.17.12 で</Title><Title size={40}>直った</Title></Card></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="9.1" sev="Critical" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', '権限なしで'], ['I:H / A:H', '書き換え・停止']]} />;
};

const Tmpl5 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop>
        <Card color={GREEN} style={{ width: 720, textAlign: 'center' }}>
          <div style={{ fontSize: 90 }}>🧑‍💼</div>
          <Title size={42}>決めた欄だけ書き写す</Title>
          <div style={{ marginTop: 12 }}><Mono size={30} color={GREEN}>{'名前 ・ テーマ ・ 言語'}</Mono></div>
          <div style={{ marginTop: 8 }}><Mono size={30} color={C.red}>{'ひな形 → … は 断る'}</Mono></div>
        </Card>
      </Pop>
      <Pop d={at(0.4)}>
        <Card color={GREEN} style={{ width: 640, textAlign: 'center' }}>
          <div style={{ fontSize: 90 }}>📄</div>
          <Title size={42}>権限は</Title>
          <Title size={42}>自分の書類に最初から</Title>
          <div style={{ marginTop: 12 }}><Mono size={30} color={GREEN}>権限：なし</Mono></div>
        </Card>
      </Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={20}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [17, 18], at: at(0.1) }, { lines: [24, 25], at: at(0.35) }, { lines: [14], at: at(0.65) }]} fontSize={28} width={1860} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Label>直した後（記録）</Label></Pop>
      <Pop d={at(0.08)}>
        <Card color={GREEN} style={{ width: 1560, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 36px' }}>
          <Mono size={36} color={C.gold}>{ATTACK}</Mono>
          <Title size={40} color={GREEN}>{`✗ 断る：${SO.attack.error ?? SO.attack.result}`}</Title>
        </Card>
      </Pop>
      <AdminRow admins={SO.after} at={at} from={0.3} width={440} />
      <Pop d={at(0.65)}><Title size={40} color={C.dim}>{`alice のテーマ変更 → ${SO.normal.theme}（今までどおり）`}</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows = [
    ['__proto__ ・ constructor ・ prototype のキーを断る', ''],
    ['Map や Object.create(null)（ひな形の無いオブジェクト）を使う', ''],
    ['Object.hasOwn() で 自分の値かを確かめる', ''],
    ['lodash などの部品を 新しい版に更新する', ''],
  ];
  return (
    <Center gap={22}>
      <Pop><Label>JavaScript では</Label></Pop>
      {rows.map(([t], i) => (
        <Pop key={t} d={at(0.1 + i * 0.15)}>
          <Card color={C.gold} style={{ width: 1600, textAlign: 'center', padding: '16px 30px' }}><Title size={40}>{t}</Title></Card>
        </Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={50} color={C.red}>届いた名前をそのままたどる上書き → 全員のひな形まで書き換わる</Title></Pop>
      <Pop d={at(0.45)}><Title size={60} color={GREEN}>変えてよい項目を決めて ほかは断る</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-1321', 'プロトタイプの属性を 外から変えられる'],
        ['OWASP', 'Prototype Pollution Prevention Cheat Sheet'],
        ['ASVS V15.3.6', 'JavaScript でプロトタイプ汚染を防ぐ'],
        ['ASVS V15.3.3', '決めた項目だけを受け付ける'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Sticker>QUIZ</Sticker>
      <Pop><Title size={46}>直す前のコードで mallory がこれを送った</Title></Pop>
      <Pop d={at(0.12)}><Card color={C.red} style={{ padding: '14px 36px' }}><Mono size={50} color={C.gold}>{DIRECT}</Mono></Card></Pop>
      <Pop d={at(0.3)}><Title size={60}>alice は管理者になる？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.45)}><Card style={{ width: 600, textAlign: 'center' }}><Label>A</Label><Title size={48}>なる</Title></Card></Pop>
        <Pop d={at(0.5)}><Card style={{ width: 600, textAlign: 'center' }}><Label>B</Label><Title size={48}>ならない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={90} color={GREEN}>B</Title>
      <Pop d={at(0.1)}><Label>直す前の記録（まっさらなプログラムで）</Label></Pop>
      <AdminRow admins={EX.direct.after} at={at} from={0.15} width={520} />
      <Pop d={at(0.5)}><Title size={46} color={C.dim}>自分の書類に書いただけ ・ ひな形を書き換えると全員に広がる</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="書類のひな形で考える" />,
  tmpl1: Tmpl1,
  tmpl2: Tmpl2,
  tmpl3: Tmpl3,
  tmpl4: Tmpl4,
  map: Map,
  js: Js,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab32_prototype_pollution" />,
  code: Code,
  step1: Step1,
  attack: Attack,
  step2: Step2,
  impact: Impact,
  ch3: () => <ChapterCard no="3" title="実際の脆弱性" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  tmpl5: Tmpl5,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab32_prototype_pollution" at={useAt()} />,
};
