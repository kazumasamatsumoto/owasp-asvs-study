import { useCurrentFrame } from 'remotion';
import { C, mono } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab27.json';

type Run = { rows: string[][]; sql: string[] };
type Side = Record<'normal' | 'all' | 'union' | 'quiz', Run>;
const EX = REC.exercise as Side;
const SO = REC.solution as Side;
const CASES = REC.cases;

/** 番号の欄に入れた文字（記録） */
const InputCard: React.FC<{ title: string; code: string; d?: number; color?: string; width?: number }> = ({ title, code, d = 0, color = C.line, width = 1600 }) => (
  <Pop d={d}>
    <Card color={color} style={{ width }}>
      <Label>{title}</Label>
      <div style={{ wordBreak: 'break-all' }}><Mono size={44} color={C.gold}>{code}</Mono></div>
    </Card>
  </Pop>
);

/** DB に届いた SQL の文（記録） */
const SqlCard: React.FC<{ sql: string; d?: number; color?: string; width?: number }> = ({ sql, d = 0, color = C.line, width = 1600 }) => (
  <Pop d={d}>
    <Card color={color} style={{ width }}>
      <Label>DB に届いた SQL の文</Label>
      <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 34, color: C.text, whiteSpace: 'pre-wrap', wordBreak: 'break-all', fontVariantLigatures: 'none' }}>{sql}</div>
    </Card>
  </Pop>
);

/** 一覧に出た行（記録） */
const Rows: React.FC<{ run: Run; d?: number; color?: string; width?: number; size?: number; hot?: boolean }> = ({ run, d = 0, color = C.line, width = 1600, size = 38, hot }) => (
  <Pop d={d}>
    <Card color={color} style={{ width }}>
      <Label>{`一覧に出たもの（${run.rows.length} 件）`}</Label>
      {run.rows.length === 0 && <Mono size={size} color={GREEN}>なし</Mono>}
      {run.rows.map((r, i) => (
        <div key={i} style={{ display: 'flex', gap: 40 }}>
          <Mono size={size} color={C.dim}>{r[0]}</Mono>
          <Mono size={size} color={hot ? C.red : C.text}>{r[1]}</Mono>
        </div>
      ))}
    </Card>
  </Pop>
);

/** 預かり所の伝票 */
const Slip: React.FC<{ value: string; color?: string; valueColor?: string; width?: number }> = ({ value, color = C.line, valueColor = C.gold, width = 1500 }) => (
  <Card color={color} style={{ width, textAlign: 'center' }}>
    <Label>係の伝票</Label>
    <Title size={52}>
      番号が <span style={{ color: valueColor, borderBottom: `4px solid ${valueColor}`, padding: '0 12px' }}>{value}</span> の荷物を出す
    </Title>
  </Card>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={26}>
      <InputCard title="ログインなし・受け取り番号の欄に 1 行（記録）" code={CASES.all} />
      <Arrow d={at(0.25)} down />
      <div style={{ transform: `translateX(${shake(f, at(0.45), 14, 14)}px)` }}>
        <Rows run={EX.all} d={at(0.35)} color={C.red} hot size={36} />
      </div>
      <Pop d={at(0.6)}><Mono size={30} color={C.dim}>手元の Lab27・直す前のページ・作り物のデータ</Mono></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Sticker>事件編</Sticker></Pop>
      <Title size={120}>MOVEit Transfer</Title>
      <Pop d={at(0.2)}><Title size={52} color={C.dim}>ファイル転送の製品の SQL インジェクション</Title></Pop>
      <Pop d={at(0.45)}><Mono size={56} color={C.gold}>CVE-2023-34362</Mono></Pop>
    </Center>
  );
};

const Soft = () => {
  const at = useAt();
  return (
    <Center row gap={36}>
      <Pop><Card style={{ width: 400, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🏢</div><Title size={44}>会社 A</Title></Card></Pop>
      <Arrow d={at(0.2)} />
      <Pop d={at(0.25)}><Card color={C.fire} style={{ width: 620, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📦</div><Title size={50}>MOVEit Transfer</Title><Title size={34} color={C.dim}>大事なファイルを Web でやり取り</Title><Mono size={28} color={C.dim}>Progress 社の製品</Mono></Card></Pop>
      <Arrow d={at(0.45)} />
      <Pop d={at(0.5)}><Card style={{ width: 400, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🏢</div><Title size={44}>会社 B</Title></Card></Pop>
    </Center>
  );
};

const DateScene = () => {
  const at = useAt();
  const rows: [string, string][] = [
    ['2023-05-31', '開発元が公表'],
    ['2023-06-02', 'NVD で公開'],
  ];
  return (
    <Center gap={30}>
      {rows.map(([d, t], i) => (
        <Pop key={d} d={at(0.05 + i * 0.3)}>
          <Card style={{ width: 1300, display: 'flex', gap: 50, alignItems: 'center', padding: '18px 40px' }}>
            <Mono size={64} color={C.gold}>{d}</Mono>
            <Title size={56}>{t}</Title>
          </Card>
        </Pop>
      ))}
      <Pop d={at(0.6)}><Mono size={70} color={C.gold}>CVE-2023-34362</Mono></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="9.8" sev="Critical" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログインなしで'], ['C/I/A:H', 'すべて重大']]} />;
};

const Kev = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 1500, textAlign: 'center' }}><Label>NVD の説明</Label><Title size={56}>2023 年 5 月と 6 月に</Title><Title size={56} color={C.red}>実際に悪用された</Title></Card></Pop>
      <Pop d={at(0.45)}><Card color={C.red} style={{ width: 1500, textAlign: 'center' }}><Label>CISA（アメリカの政府機関）</Label><Title size={48}>悪用が確認された脆弱性のリスト</Title><Title size={48} color={C.red}>2023-06-02 に追加</Title></Card></Pop>
    </Center>
  );
};

const Claim1 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 640, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🏷️</div><Label>客が書いた番号</Label><Title size={60} color={C.gold}>K7Q2</Title></Card></Pop>
      <Arrow d={at(0.3)} down />
      <Pop d={at(0.35)}><Slip value="K7Q2" /></Pop>
      <Pop d={at(0.6)}><Title size={44} color={C.dim}>🧑‍💼 係は 伝票のとおりに荷物を出す</Title></Pop>
    </Center>
  );
};

const Claim2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card color={C.red} style={{ width: 900, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🏷️</div><Label>悪い客が書いた番号</Label><Title size={60} color={C.red}>なし。または、全部</Title></Card></Pop>
      <Arrow d={at(0.35)} down />
      <Pop d={at(0.4)}><Slip value="なし、または全部" color={C.red} valueColor={C.red} /></Pop>
    </Center>
  );
};

const Claim3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 560, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🧑‍💼</div><Title size={42}>係が伝票を読む</Title></Card></Pop>
      <Arrow d={at(0.3)} />
      <div style={{ transform: `translateX(${shake(f, at(0.45), 12, 12)}px)` }}>
        <Pop d={at(0.35)}><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📦📦📦📦</div><Title size={46} color={C.red}>ほかの客の荷物まで 全部</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['📝 係の伝票', 'SQL の文', "SELECT … WHERE code = '…'"],
    ['🏷️ 番号の欄', '利用者が送る受け取り番号', 'code'],
    ['🧑‍💼 係', 'データベース', 'SQLite / SQL Server …'],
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
      <Pop><Card style={{ width: 480, textAlign: 'center' }}><Title size={46}>値のはずの</Title><Title size={46}>文字</Title></Card></Pop>
      <Arrow d={at(0.25)} />
      <Pop d={at(0.3)}><Card color={C.red} style={{ width: 640, textAlign: 'center' }}><Title size={46} color={C.red}>文そのものを</Title><Title size={46} color={C.red}>書き換える</Title></Card></Pop>
    </Center>
  );
};

const Lab = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 640, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🐍</div><Title size={44}>小さな受け取りページ</Title><Mono size={28} color={C.dim}>labs/lab27_file_transfer_sqli</Mono></Card></Pop>
      <Pop d={at(0.35)}><Card color={GREEN} style={{ width: 640, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🧪</div><Title size={44}>DB はメモリ上</Title><Title size={36} color={C.dim}>会社もファイルも作り物</Title></Card></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [16], at: at(0.05) }, { lines: [17, 18], at: at(0.4) }]} fontSize={32} width={1820} />
    </Center>
  );
};

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <InputCard title="ふつうの番号" code={CASES.normal} />
      <SqlCard sql={EX.normal.sql[0]} d={at(0.2)} />
      <Rows run={EX.normal} d={at(0.4)} />
    </Center>
  );
};

const All = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={22}>
      <InputCard title="番号の欄を この 1 行に" code={CASES.all} color={C.red} />
      <SqlCard sql={EX.all.sql[0]} d={at(0.15)} color={C.red} />
      <div style={{ transform: `translateX(${shake(f, at(0.5), 12, 12)}px)` }}>
        <Rows run={EX.all} d={at(0.45)} color={C.red} hot size={34} />
      </div>
    </Center>
  );
};

const Union = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={22}>
      <InputCard title="UNION で別の表をつなぐ" code={CASES.union} color={C.red} />
      <SqlCard sql={EX.union.sql[0]} d={at(0.15)} color={C.red} />
      <div style={{ transform: `translateX(${shake(f, at(0.5), 12, 12)}px)` }}>
        <Rows run={EX.union} d={at(0.45)} color={C.red} hot size={44} />
      </div>
      <Pop d={at(0.6)}><Mono size={28} color={C.dim}>API キーは作り物</Mono></Pop>
    </Center>
  );
};

const Claim4 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card color={GREEN} style={{ width: 1500, textAlign: 'center' }}><Label>係の伝票（直した後）</Label><Title size={52}>番号が <span style={{ color: GREEN }}>［ 番号の欄 ］</span> の荷物を出す</Title><Title size={36} color={C.dim}>欄の文字は 番号としてだけ照らし合わせる</Title></Card></Pop>
      <Arrow d={at(0.35)} down />
      <Pop d={at(0.4)}><Card style={{ width: 1500, textAlign: 'center' }}><Title size={50}>「なし、または全部」という番号の荷物は <span style={{ color: GREEN }}>無い</span></Title></Card></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.FIX} highlight={[18, 19]} at={at(0.2)} fontSize={32} width={1820} />
      <Pop d={at(0.55)}><Title size={46} color={C.dim}>文の中は ? ・ 番号は値として別に渡す</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const rows: [string, string, Run][] = [
    ['ふつうの番号', CASES.normal, SO.normal],
    ['攻撃 1', CASES.all, SO.all],
    ['攻撃 2', CASES.union, SO.union],
  ];
  return (
    <Center gap={22}>
      <Pop><Label>直した後（記録）</Label></Pop>
      {rows.map(([t, code, run], i) => (
        <Pop key={t} d={at(0.05 + i * 0.22)}>
          <Card color={i === 0 ? C.line : GREEN} style={{ width: 1700, display: 'flex', alignItems: 'center', gap: 30, padding: '16px 30px' }}>
            <div style={{ width: 240 }}><Title size={38}>{t}</Title></div>
            <div style={{ flex: 1, wordBreak: 'break-all' }}><Mono size={32} color={C.gold}>{code}</Mono></div>
            <div style={{ width: 380, textAlign: 'right' }}>
              <Mono size={34} color={i === 0 ? C.text : GREEN}>{run.rows.length ? run.rows.map((r) => r[1]).join(' ') : '0 件'}</Mono>
            </div>
          </Card>
        </Pop>
      ))}
    </Center>
  );
};

const Real = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Label>本物の MOVEit Transfer（NVD の説明より）</Label></Pop>
      <Pop d={at(0.1)}><Card style={{ width: 1500, textAlign: 'center' }}><Title size={42}>直った版</Title><Mono size={34} color={C.gold}>2021.0.6 ・ 2021.1.4 ・ 2022.0.4 ・ 2022.1.5 ・ 2023.0.1</Mono><div><Title size={34} color={C.dim}>これより前の版はすべて対象（古いサポート切れの版も）</Title></div></Card></Pop>
      <Pop d={at(0.55)}><Title size={60} color={GREEN}>使う側は すぐに修正版に更新する</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const items = ['インターネットからの入口は 必要なものだけ', 'ログを見て 入られた跡がないか確かめる'];
  return (
    <Center gap={26}>
      <Pop><Label>加えて</Label></Pop>
      {items.map((t, i) => (
        <Pop key={t} d={at(0.1 + i * 0.3)}><Card color={C.gold} style={{ width: 1400, textAlign: 'center', padding: '18px 30px' }}><Title size={50}>{t}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={60} color={C.red}>SQL の文を 利用者の値で組み立てない</Title></Pop>
      <Pop d={at(0.3)}><Title size={60} color={GREEN}>値は ? で渡す</Title></Pop>
      <Pop d={at(0.6)}><Title size={60} color={GREEN}>製品の弱点は 更新で直す</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CVE-2023-34362', 'MOVEit Transfer の SQL インジェクション'],
        ['CWE-89', 'SQL インジェクション（NVD の分類）'],
        ['OWASP Top 10:2025', 'A05 Injection'],
        ['ASVS V1.2.4・V15.2.1', 'パラメータ化クエリ ・ 部品を期限内に更新'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Sticker>QUIZ</Sticker>
      <Pop>
        <Card style={{ width: 1400 }}>
          <Label>直す前のページ・番号の欄に入れる</Label>
          <Mono size={56} color={C.gold}>{CASES.quiz}</Mono>
        </Card>
      </Pop>
      <Pop d={at(0.5)}><Title size={70}>一覧には何が出る？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Title size={68} color={C.red}>B 社のファイルだけが 全部出る</Title>
      <Pop d={at(0.1)}><SqlCard sql={EX.quiz.sql[0]} width={1500} /></Pop>
      <div style={{ display: 'flex', gap: 30 }}>
        <Rows run={EX.quiz} d={at(0.25)} color={C.red} hot width={800} size={36} />
        <Pop d={at(0.45)}><Card color={GREEN} style={{ width: 660 }}><Label>直した後（記録）</Label><Mono size={40} color={GREEN}>{`${SO.quiz.rows.length} 件`}</Mono></Card></Pop>
      </div>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="どんなソフトで 何が起きたか" />,
  soft: Soft,
  date: DateScene,
  cvss: Cvss,
  kev: Kev,
  ch2: () => <ChapterCard no="2" title="荷物預かり所の引換券で考える" />,
  claim1: Claim1,
  claim2: Claim2,
  claim3: Claim3,
  map: Map,
  core: Core,
  ch3: () => <ChapterCard no="3" title="手元で再現する" sub="labs/lab27_file_transfer_sqli" />,
  lab: Lab,
  code: Code,
  normal: Normal,
  all: All,
  union: Union,
  ch4: () => <ChapterCard no="4" title="どう直すか" />,
  claim4: Claim4,
  fix: Fix,
  fixRec: FixRec,
  real: Real,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab27_file_transfer_sqli" at={useAt()} />,
};
