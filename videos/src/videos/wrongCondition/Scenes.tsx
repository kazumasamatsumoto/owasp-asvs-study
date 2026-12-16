import { useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab46.json';

type Row = { login: string; role: string; owner: string; yen: number; reply: { ok: boolean; reason?: string }; approved_by: string | null };
const EX = REC.exercise as Row[];
const SO = REC.solution as Row[];
const ROLE: Record<string, string> = { staff: '一般', manager: '部長', accounting: '経理' };
const ICON: Record<string, string> = { staff: '🧑', manager: '👔', accounting: '🧮' };
const yen = (n: number) => `${n.toLocaleString('en-US')} 円`;
const find = (rows: Row[], login: string, owner: string) => rows.find((r) => r.login === login && r.owner === owner)!;
const MALLORY = find(EX, 'mallory', 'bob');
const CAROL = find(EX, 'carol', 'carol');

/** 経費の申請書。承認者の欄に、記録の approved_by を出す */
const Form: React.FC<{ r: Row; stampAt: number; width?: number }> = ({ r, stampAt, width = 820 }) => (
  <div style={{ width, background: '#fff7e0', borderRadius: 20, padding: '30px 46px', boxShadow: '0 24px 60px #0008', fontFamily: sans, fontWeight: 900, color: '#1f2937' }}>
    <div style={{ fontSize: 46, color: '#78350f', textAlign: 'center', marginBottom: 12 }}>🧾 経費の申請</div>
    {[['申請した人', r.owner], ['金額', yen(r.yen)]].map(([k, v]) => (
      <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 48, borderBottom: '3px dashed #d6b98a', padding: '12px 4px' }}>
        <span style={{ color: '#a16207' }}>{k}</span><span>{v}</span>
      </div>
    ))}
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 48, padding: '16px 4px 0', height: 96 }}>
      <span style={{ color: '#a16207' }}>承認者</span>
      <Pop d={stampAt}><span style={{ display: 'inline-block', border: '7px solid #dc2626', color: '#dc2626', borderRadius: 14, padding: '2px 24px', transform: 'rotate(-5deg)' }}>{r.approved_by}</span></Pop>
    </div>
  </div>
);

const Person: React.FC<{ r: Row; color?: string; sub?: string }> = ({ r, color = C.line, sub }) => (
  <Card color={color} style={{ width: 460, textAlign: 'center' }}>
    <div style={{ fontSize: 120 }}>{ICON[r.role]}</div>
    <Title size={52}>{r.login}</Title>
    <Title size={42} color={color === C.line ? C.dim : color}>{sub ?? `役職：${ROLE[r.role]}`}</Title>
  </Card>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop><Person r={MALLORY} color={C.red} sub="一般の社員" /></Pop>
        <Arrow d={at(0.12)} />
        <div style={{ transform: `translateX(${shake(f, at(0.32), 14, 14)}px)` }}><Pop d={at(0.08)}><Form r={MALLORY} stampAt={at(0.3)} /></Pop></div>
      </div>
      <Pop d={at(0.62)}><Title size={48} color={C.gold}>原因は 1 行の条件の書き間違い</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={140}>誤った認可</Title>
      <Pop d={at(0.25)}><Title size={52} color={C.dim}>確認はある。でも 中身が間違っている</Title></Pop>
      <Pop d={at(0.6)}><Sticker>CWE-863</Sticker></Pop>
    </Center>
  );
};

type MemoLine = { t: string; a?: string; color?: string; at?: number };
/** 係のメモ。各行の右に、ロボットの答えを出す */
const Memo: React.FC<{ rows: MemoLine[]; title?: string; d?: (i: number) => number; width?: number }> = ({ rows, title = '📋 係のメモ', d = () => 0, width = 1000 }) => (
  <div style={{ width, background: '#fff7e0', borderRadius: 20, padding: '34px 46px', boxShadow: '0 24px 60px #0008', fontFamily: sans, fontWeight: 900 }}>
    <div style={{ fontSize: 46, color: '#78350f', textAlign: 'center', marginBottom: 14 }}>{title}</div>
    {rows.map((r, i) => (
      <Pop key={r.t} d={d(i)}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 100, fontSize: 48, color: '#1f2937', borderBottom: '3px dashed #d6b98a' }}>
          <span>{r.t}</span>
          {r.a && <Pop d={r.at}><span style={{ color: '#fff', background: r.color, borderRadius: 12, padding: '4px 22px', fontSize: 42 }}>{r.a}</span></Pop>}
        </div>
      </Pop>
    ))}
  </div>
);
const Robot: React.FC<{ d?: number; children?: React.ReactNode; color?: string }> = ({ d = 0, children, color = C.line }) => (
  <Pop d={d}>
    <Card color={color} style={{ width: 540, textAlign: 'center' }}>
      <div style={{ fontSize: 130 }}>🤖</div>
      <Title size={44}>楽屋口の係</Title>
      {children}
    </Card>
  </Pop>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Robot />
      <Arrow d={at(0.3)} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 34 }}>
        <Pop d={at(0.35)}><Card style={{ width: 800, textAlign: 'center' }}><Title size={48}>📋 メモを 上から読む</Title></Card></Pop>
        <Pop d={at(0.6)}><Card color={C.gold} style={{ width: 800, textAlign: 'center' }}><Title size={48} color={C.gold}>「はい」が 1 つでもあれば 通す</Title></Card></Pop>
      </div>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Memo width={1200} rows={[{ t: '1. スタッフの人ですか？' }, { t: '　 または' }, { t: '2. 出演者' }]} d={(i) => at([0.15, 0.36, 0.44][i])} />
      <Pop d={at(0.62)}><Title size={44} color={C.dim}>人間：「スタッフか、出演者だけだな」</Title></Pop>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Memo rows={[{ t: '1. スタッフの人ですか？', a: 'いいえ', color: '#6b7280', at: at(0.05) }, { t: '2. 出演者', a: 'はい ？', color: '#dc2626', at: at(0.4) }]} />
      <Robot color={C.red}>
        <Pop d={at(0.3)}><Title size={36} color={C.gold}>白紙ではない＝「はい」</Title></Pop>
        <Pop d={at(0.75)}><Title size={40} color={C.red}>お客さんも 通した</Title></Pop>
      </Robot>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🤖 楽屋口の係', 'プログラム', 'can_approve(user, req)'],
    ['📋 メモ', '条件式', '… or "manager" and …'],
    ['🙋 ただのお客さん', '権限の無い人', 'role: "staff"'],
  ];
  return (
    <Center gap={24}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at(0.03 + i * 0.17)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 520, padding: '20px 28px' }}><Title size={44}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '8px 28px' }}>
              <Title size={44}>{b}</Title>
              <div style={{ textAlign: 'center' }}><Mono size={34} color={C.gold}>{c}</Mono></div>
            </Card>
          </div>
        </Pop>
      ))}
      <Pop d={at(0.6)}><Title size={46} color={C.red}>係もメモもある。書き方が 間違っている</Title></Pop>
    </Center>
  );
};

const Rule = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={60}>経費の承認のルール</Title></Pop>
      <Pop d={at(0.35)}><Card color={C.gold} style={{ width: 1400, textAlign: 'center' }}><Title size={54}>① 承認できるのは <span style={{ color: C.gold }}>経理か部長</span> だけ</Title></Card></Pop>
      <Pop d={at(0.68)}><Card color={C.gold} style={{ width: 1400, textAlign: 'center' }}><Title size={54}>② <span style={{ color: C.gold }}>本人の申請</span> は 承認できない</Title></Card></Pop>
    </Center>
  );
};

/** 条件の部品を色分けして並べる */
const Part: React.FC<{ code: string; ja: string; color?: string; d?: number }> = ({ code, ja, color = C.line, d = 0 }) => (
  <Pop d={d}>
    <Card color={color} style={{ padding: '14px 20px', textAlign: 'center' }}>
      <Mono size={26} color={color === C.line ? C.text : color}>{code}</Mono>
      <Title size={36}>{ja}</Title>
    </Card>
  </Pop>
);
const Op: React.FC<{ t: string; d?: number }> = ({ t, d = 0 }) => <Pop d={d}><Mono size={44} color={C.fire}>{t}</Mono></Pop>;

const Code = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [6], at: at(0.08) }]} fontSize={34} width={1800} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <Part code={'role == "accounting"'} ja="経理である" d={at(0.28)} />
        <Op t="or" d={at(0.38)} />
        <Part code={'"manager"'} ja="部長" d={at(0.46)} />
        <Op t="and" d={at(0.52)} />
        <Part code="owner != name" ja="本人ではない" d={at(0.58)} />
      </div>
    </Center>
  );
};

const Try: React.FC<{ r: Row; d: number; good: boolean }> = ({ r, d, good }) => (
  <Pop d={d}>
    <Card color={good ? GREEN : C.red} style={{ width: 1640, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 40px' }}>
      <div style={{ width: 560 }}><Title size={42}>{`${ICON[r.role]} ${r.login}（${ROLE[r.role]}）`}</Title></div>
      <div style={{ width: 520 }}><Title size={40} color={C.dim}>{r.login === r.owner ? '→ 自分の申請' : `→ ${r.owner} の申請`}</Title></div>
      <div style={{ width: 420, textAlign: 'right' }}><Title size={42} color={good ? GREEN : C.red}>{r.reply.ok ? '承認できた' : '断られた'}</Title></div>
    </Card>
  </Pop>
);

const Easy = () => {
  const at = useAt();
  const ok = REC.tests.filter((t) => t.ok).length;
  return (
    <Center gap={24}>
      <Pop><Label>直す前のコードで 3 つ試す（記録）</Label></Pop>
      <Try r={find(EX, 'alice', 'bob')} d={at(0.1)} good />
      <Try r={find(EX, 'carol', 'bob')} d={at(0.3)} good />
      <Try r={find(EX, 'mallory', 'mallory')} d={at(0.55)} good />
      <Pop d={at(0.84)}><Title size={60} color={GREEN}>{`✅ ${ok} / ${REC.tests.length} 合格`}</Title></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Label>直す前（記録）</Label></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop d={at(0.08)}><Person r={MALLORY} color={C.red} /></Pop>
        <Arrow d={at(0.3)} />
        <div style={{ transform: `translateX(${shake(f, at(0.62), 14, 14)}px)` }}><Pop d={at(0.25)}><Form r={MALLORY} stampAt={at(0.6)} /></Pop></div>
      </div>
      <Pop d={at(0.62)}><Title size={50} color={C.red}>通ってはいけない承認が 通った</Title></Pop>
    </Center>
  );
};

const Why1 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
        <Pop><Card style={{ width: 640, textAlign: 'center' }}><Mono size={40}>{'role == "accounting"'}</Mono><Title size={42} color={C.dim}>経理と比べている</Title></Card></Pop>
        <Op t="or" />
        <Pop d={at(0.05)}><Card color={C.red} style={{ width: 640, textAlign: 'center' }}><Mono size={40} color={C.red}>{'"manager"'}</Mono><Title size={42} color={C.red}>何とも比べていない</Title></Card></Pop>
      </div>
      <Pop d={at(0.42)}><Card color={C.gold} style={{ width: 1360, textAlign: 'center' }}><Label>Python の決まり</Label><Title size={50} color={C.gold}>空でない文字は「はい」と数える</Title></Card></Pop>
      <Pop d={at(0.8)}><Title size={56} color={C.red}>誰が来ても「はい」</Title></Pop>
    </Center>
  );
};

const Why2 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <Part code={'role == "accounting"'} ja="経理である" color={C.red} />
        <Op t="or" />
        <div style={{ border: `5px dashed ${C.gold}`, borderRadius: 30, padding: 22, display: 'flex', alignItems: 'center', gap: 18 }}>
          <Part code={'"manager"'} ja="部長" />
          <Op t="and" />
          <Part code="owner != name" ja="本人ではない" color={C.gold} />
        </div>
      </div>
      <Pop d={at(0.15)}><Title size={44} color={C.gold}>and が先に結び付く。「本人ではない」は右側だけ</Title></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop d={at(0.6)}><Card color={C.red} style={{ width: 560, textAlign: 'center' }}><Title size={50}>🧮 carol</Title><Title size={40} color={C.dim}>役職：経理</Title></Card></Pop>
        <Arrow d={at(0.65)} />
        <Pop d={at(0.72)}><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><Title size={46}>{`自分の ${yen(CAROL.yen)}`}</Title><Title size={44} color={C.red}>{`承認者：${CAROL.approved_by}`}</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2026-22042</Mono></Pop>
      <Pop d={at(0.2)}><Title size={130}>RustFS</Title></Pop>
      <Pop d={at(0.36)}><Title size={44} color={C.dim}>ファイルを保管するサーバーのソフト ・ 2026 年 1 月公表</Title></Pop>
      <Pop d={at(0.7)}><Card color={C.red} style={{ padding: '14px 36px' }}><Title size={46}>確かめる権限を 取り違えていた</Title></Card></Pop>
    </Center>
  );
};
const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Pop><Card style={{ width: 720, textAlign: 'center' }}><Label>📥 する操作</Label><Title size={46}>利用者や権限の 読み込み</Title><Mono size={38} color={C.gold}>ImportIam</Mono></Card></Pop>
        <Pop d={at(0.25)}><Title size={80} color={C.red}>≠</Title></Pop>
        <Pop d={at(0.25)}><Card color={C.red} style={{ width: 720, textAlign: 'center' }}><Label>🔍 確かめた許可</Label><Title size={46} color={C.red}>書き出し</Title><Mono size={38} color={C.red}>ExportIAMAction</Mono></Card></Pop>
      </div>
      <Pop d={at(0.6)}><Card color={C.red} style={{ width: 1500, textAlign: 'center' }}><Title size={48}>書き出しだけの人が <span style={{ color: C.red }}>権限を書き換えられた</span></Title></Card></Pop>
    </Center>
  );
};
const Cvss = () => {
  const at = useAt();
  return <CvssCard score="8.8" sev="High" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:L', '一般の権限でできる'], ['UI:N', '誰の操作も要らない']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Memo title="📋 新しいメモ" rows={[{ t: '1. だめな人なら 断る' }, { t: '2. 名札が この表にある？' }]} d={(i) => at([0.72, 0.15][i])} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
        <Pop d={at(0.25)}><Card color={GREEN} style={{ width: 600, textAlign: 'center' }}><Label>通してよい名札の表</Label><Title size={46} color={GREEN}>スタッフ ・ 出演者</Title></Card></Pop>
        <Pop d={at(0.48)}><Card color={C.gold} style={{ width: 600, textAlign: 'center' }}><Title size={42} color={C.gold}>質問は 1 行に 1 つ</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [9, 10], at: at(0.12) }, { lines: [12, 4], at: at(0.42) }]} fontSize={40} width={1700} />
    </Center>
  );
};

/** 役職 × 他人か本人か。記録の 6 マス。ルールと違うマスを赤くする */
const Table: React.FC<{ rows: Row[]; d: (i: number) => number; bad?: number }> = ({ rows, d, bad = 0 }) => {
  const cell = { width: 520, height: 130, display: 'flex', alignItems: 'center', justifyContent: 'center' } as const;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', gap: 14 }}>
        <div style={{ width: 340 }} />
        {['他人の申請', '本人の申請'].map((t) => <div key={t} style={{ width: 520 }}><Title size={40} color={C.dim}>{t}</Title></div>)}
      </div>
      {['staff', 'manager', 'accounting'].map((role, i) => (
        <div key={role} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{ width: 340 }}><Title size={46}>{`${ICON[role]} ${ROLE[role]}`}</Title></div>
          {rows.filter((r) => r.role === role).sort((a) => (a.login === a.owner ? 1 : -1)).map((r, j) => {
            const want = find(SO, r.login, r.owner).reply.ok;
            const wrong = r.reply.ok !== want;
            const color = wrong ? C.red : r.reply.ok ? GREEN : C.line;
            return (
              <Pop key={r.owner} d={wrong ? bad : d(i * 2 + j)}>
                <div style={{ ...cell, background: wrong ? '#ff2d5533' : C.panel, border: `4px solid ${color}`, borderRadius: 20 }}>
                  <Title size={44} color={wrong ? C.red : r.reply.ok ? GREEN : C.dim}>{r.reply.ok ? (wrong ? '❌ 通った' : '✅ 通る') : '🚫 断る'}</Title>
                </div>
              </Pop>
            );
          })}
        </div>
      ))}
    </div>
  );
};
const TableScene = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop><Label>直す前（記録）</Label></Pop>
      <Table rows={EX} d={(i) => at(0.1 + i * 0.07)} bad={at(0.72)} />
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop><Label color={GREEN}>直した後（記録）</Label></Pop>
      <Table rows={SO} d={(i) => at(0.04 + i * 0.05)} />
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={58} color={C.red}>確認が「ある」だけでは 足りない</Title></Pop>
      <Pop d={at(0.38)}><Title size={64} color={GREEN}>条件は 1 行に 1 つ</Title></Pop>
      <Pop d={at(0.62)}><Title size={64} color={GREEN}>通らないはずの人も 表で全部試す</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-863', '誤った認可'],
        ['OWASP A01:2025', 'アクセス制御の不備'],
        ['ASVS V8.1.1', 'だれが何をしてよいかを文書にする'],
        ['ASVS V8.2.1・V8.2.2', '機能とデータを 許された人だけに'],
      ]}
    />
  );
};

const QuizCode: React.FC = () => (
  <Card color={C.gold} style={{ padding: '22px 34px' }}>
    <Mono size={34}><span style={{ color: C.fire }}>(</span>{'user["role"] == "accounting" or "manager"'}<span style={{ color: C.fire }}>)</span>{' and req["owner"] != user["name"]'}</Mono>
  </Card>
);
const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Sticker>QUIZ</Sticker>
      <Pop><Title size={50}>or の前後を 括弧で囲んだ</Title></Pop>
      <Pop d={at(0.15)}><QuizCode /></Pop>
      <Pop d={at(0.42)}><Title size={50}>🧑 mallory（一般）は bob の 30 万円を…</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.68)}><Card style={{ width: 560, textAlign: 'center', padding: '10px 20px' }}><Label>A</Label><Title size={48}>承認できる</Title></Card></Pop>
        <Pop d={at(0.78)}><Card style={{ width: 560, textAlign: 'center', padding: '10px 20px' }}><Label>B</Label><Title size={48}>承認できない</Title></Card></Pop>
      </div>
    </Center>
  );
};
const Answer = () => {
  const at = useAt();
  const [m, c] = REC.quiz.rows;
  const row = (t: string, pass: boolean, d: number) => (
    <Pop d={d}>
      <Card color={pass ? C.red : GREEN} style={{ width: 1400, display: 'flex', justifyContent: 'space-between', padding: '18px 40px' }}>
        <Title size={44}>{t}</Title><Title size={44} color={pass ? C.red : GREEN}>{pass ? '❌ 承認できた' : '🚫 断られた'}</Title>
      </Card>
    </Pop>
  );
  return (
    <Center gap={26}>
      <Title size={100} color={C.red}>A</Title>
      <Pop><QuizCode /></Pop>
      {row('🧑 mallory → bob の申請', m.result, at(0.12))}
      {row('🧮 carol → 自分の申請', c.result, at(0.38))}
      <Pop d={at(0.62)}><Title size={46} color={C.gold}>"manager" は まだ誰とも比べていない</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="楽屋口の係で考える" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: Map,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab46_wrong_condition" />,
  rule: Rule,
  code: Code,
  easy: Easy,
  attack: Attack,
  why1: Why1,
  why2: Why2,
  ch3: () => <ChapterCard no="3" title="実際の脆弱性" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  table: TableScene,
  fixRec: FixRec,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab46_wrong_condition" at={useAt()} />,
};
