import { useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab22.json';

type Member = { name: string; email: string; role: string; points: number };
type Res = { ok: boolean; error?: string; member: Member };
type Side = Record<'normal' | 'attack' | 'quiz', Res>;
const EX = REC.exercise as Side;
const SO = REC.solution as Side;
const FORMS = REC.forms as Record<'normal' | 'attack' | 'quiz', Record<string, string | number>>;

/** 保存された会員の情報 */
const MemberCard: React.FC<{ title: string; res: Res; d?: number; bad?: boolean; width?: number }> = ({ title, res, d = 0, bad, width = 1300 }) => {
  const m = res.member;
  const hot = (k: keyof Member) => bad && ((k === 'role' && m.role !== 'member') || (k === 'points' && m.points > 0));
  const color = bad ? C.red : res.ok ? C.line : GREEN;
  return (
    <Pop d={d}>
      <Card color={color} style={{ width }}>
        <Label>{title}</Label>
        {!res.ok && <Title size={36} color={GREEN}>{`断られた：${res.error}`}</Title>}
        {(['name', 'email', 'role', 'points'] as const).map((k) => (
          <div key={k} style={{ display: 'flex', gap: 30, alignItems: 'baseline' }}>
            <div style={{ width: 170 }}><Mono size={36} color={C.dim}>{k}</Mono></div>
            <Mono size={42} color={hot(k) ? C.red : C.text}>{String(m[k])}</Mono>
          </div>
        ))}
      </Card>
    </Pop>
  );
};

/** 送った項目 */
const FormCard: React.FC<{ form: Record<string, string | number>; extra?: string[]; d?: number; width?: number; title?: string }> = ({ form, extra = [], d = 0, width = 1300, title = '送った中身' }) => (
  <Pop d={d}>
    <Card color={extra.length ? C.red : C.line} style={{ width }}>
      <Label>{title}</Label>
      {Object.entries(form).map(([k, v]) => (
        <div key={k} style={{ display: 'flex', gap: 30, alignItems: 'baseline' }}>
          <div style={{ width: 170 }}><Mono size={36} color={extra.includes(k) ? C.red : C.dim}>{k}</Mono></div>
          <Mono size={42} color={extra.includes(k) ? C.red : C.text}>{String(v)}</Mono>
        </div>
      ))}
    </Card>
  </Pop>
);

/** 紙の変更届 */
const Slip: React.FC<{ rows: [string, string][]; margin?: [string, string][]; color?: string; width?: number }> = ({ rows, margin = [], color = C.line, width = 640 }) => (
  <Card color={color} style={{ width, background: '#fdf6e3' }}>
    <div style={{ fontSize: 30, color: '#555', fontWeight: 700, textAlign: 'center' }}>📝 会員情報の変更届</div>
    {rows.map(([k, v]) => (
      <div key={k} style={{ display: 'flex', gap: 20, fontSize: 40, color: '#111', fontWeight: 800, marginTop: 8, borderBottom: '2px solid #ccc' }}>
        <div style={{ width: 140, color: '#666' }}>{k}</div>
        <div>{v}</div>
      </div>
    ))}
    {margin.map(([k, v]) => (
      <div key={k} style={{ display: 'flex', gap: 20, fontSize: 38, color: '#c0262d', fontWeight: 800, marginTop: 8, transform: 'rotate(-2deg)', fontStyle: 'italic' }}>
        <div style={{ width: 250, whiteSpace: 'nowrap' }}>{k}</div>
        <div>{v}</div>
      </div>
    ))}
  </Card>
);

const Ledger: React.FC<{ rows: [string, string][]; color?: string; hot?: string[] }> = ({ rows, color = C.line, hot = [] }) => (
  <Card color={color} style={{ width: 560 }}>
    <div style={{ fontSize: 30, color: C.dim, fontWeight: 700, textAlign: 'center' }}>📒 会員台帳</div>
    {rows.map(([k, v]) => (
      <div key={k} style={{ display: 'flex', gap: 20, fontSize: 38, fontWeight: 800, marginTop: 6, color: hot.includes(k) ? C.red : C.text }}>
        <div style={{ width: 200 }}>{k}</div>
        <div>{v}</div>
      </div>
    ))}
  </Card>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Title size={60}>名前を直しただけで</Title></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.5), 14, 14)}px)` }}>
        <MemberCard title="保存された会員（直す前・記録）" res={EX.attack} bad d={at(0.2)} />
      </div>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={110}>マスアサインメント</Title>
      <Pop d={at(0.2)}><Title size={52} color={C.dim}>送った項目が 確かめられずに そのまま保存される</Title></Pop>
      <Pop d={at(0.5)}><Sticker>CWE-915</Sticker></Pop>
    </Center>
  );
};

const Shop1 = () => (
  <Center>
    <Pop><Slip rows={[['名前', 'たろう'], ['メール', 'taro@example.com']]} width={760} /></Pop>
  </Center>
);

const Shop2 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Slip rows={[['名前', 'たろう'], ['メール', 'taro@example.com']]} width={700} /></Pop>
      <Arrow d={at(0.25)} />
      <Pop d={at(0.3)}><Card style={{ width: 380, textAlign: 'center' }}><div style={{ fontSize: 90 }}>✍️</div><Title size={40}>書いてある行を</Title><Title size={40}>全部 写す</Title></Card></Pop>
    </Center>
  );
};

const Shop3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center row gap={40}>
      <Pop><Slip rows={[['名前', 'たろう'], ['メール', 'taro@example.com']]} margin={[['会員ランク：', '店長'], ['ポイント：', '999999']]} color={C.red} width={760} /></Pop>
      <Arrow d={at(0.4)} />
      <div style={{ transform: `translateX(${shake(f, at(0.7), 12, 12)}px)` }}>
        <Pop d={at(0.45)}><Ledger color={C.red} hot={['ランク', 'ポイント']} rows={[['名前', 'たろう'], ['ランク', '店長'], ['ポイント', '999999']]} /></Pop>
      </div>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['📝 変更届', '送られてくる項目', 'form'],
    ['✏️ 余白の行', '画面に無い項目', 'role・points'],
    ['📒 会員台帳', '保存先のデータ', 'member'],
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
      <Pop><Card style={{ width: 480, textAlign: 'center' }}><Title size={46}>変えてよい項目を</Title></Card></Pop>
      <Arrow d={at(0.2)} />
      <Pop d={at(0.25)}><Card style={{ width: 440, textAlign: 'center' }}><Title size={46}>決めていない</Title></Card></Pop>
      <Arrow d={at(0.45)} />
      <Pop d={at(0.5)}><Card color={C.red} style={{ width: 480, textAlign: 'center' }}><Title size={46} color={C.red}>何でも変えられる</Title></Card></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} highlight={[12, 13]} at={at(0.3)} fontSize={32} width={1820} />
    </Center>
  );
};

const Step1 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <FormCard form={FORMS.normal} title="① ふつうの編集で送った中身" width={760} />
      <Arrow d={at(0.3)} />
      <MemberCard title="保存された会員（直す前・記録）" res={EX.normal} d={at(0.35)} width={760} />
    </Center>
  );
};

const Form = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop>
        <Card style={{ width: 640 }}>
          <Label>画面の欄</Label>
          {['名前', 'メール'].map((t) => (
            <div key={t} style={{ border: `2px solid ${C.line}`, borderRadius: 10, padding: '10px 20px', marginTop: 12 }}><Title size={38}>{t}</Title></div>
          ))}
        </Card>
      </Pop>
      <Arrow d={at(0.3)} />
      <FormCard form={FORMS.attack} extra={['role', 'points']} title="② 攻撃者が送った中身" d={at(0.35)} width={860} />
    </Center>
  );
};

const Step2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Title size={50} color={C.dim}>③ 保存された会員（直す前・記録）</Title></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.45), 12, 12)}px)` }}>
        <MemberCard title="role と points まで 変わった" res={EX.attack} bad d={at(0.2)} />
      </div>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2023-32079</Mono></Pop>
      <Pop d={at(0.12)}><Title size={110}>Netmaker</Title></Pop>
      <Pop d={at(0.3)}><Title size={44} color={C.dim}>WireGuard でネットワークを作るソフト（0.17.1・0.18.6 より前）</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 520, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🧑</div><Title size={44}>管理者でない利用者</Title></Card></Pop>
      <Arrow d={at(0.3)} />
      <Pop d={at(0.35)}><Card color={C.red} style={{ width: 520, textAlign: 'center' }}><div style={{ fontSize: 100 }}>👑</div><Title size={44} color={C.red}>管理者の権限</Title></Card></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="8.8" sev="High" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:L', 'ふつうの利用者で'], ['C/I/A:H', '全部 大きな被害']]} />;
};

const Shop4 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Slip rows={[['名前', 'たろう'], ['メール', 'taro@example.com']]} margin={[['会員ランク：', '店長']]} color={GREEN} width={700} /></Pop>
      <Arrow d={at(0.3)} />
      <Pop d={at(0.35)}><Card color={GREEN} style={{ width: 620, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🙅</div><Title size={42}>写すのは 印刷された欄だけ</Title><Title size={42}>書き足した届は 返す</Title></Card></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.ALLOW} highlight={[4]} at={at(0.2)} fontSize={40} width={1500} />
    </Center>
  );
};

const Fix2 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [14, 15, 16, 17], at: at(0.05) }, { lines: [19, 20], at: at(0.55) }]} fontSize={28} width={1840} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <MemberCard title="直した後：同じ攻撃（記録）" res={SO.attack} width={940} />
      <MemberCard title="直した後：ふつうの編集（記録）" res={SO.normal} d={at(0.5)} width={720} />
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const items = ['受け取る項目を決めた 入力用の型を使う', '入力用と 保存用のデータを分ける', '役割やポイントは 別の画面・別の権限で変える'];
  return (
    <Center gap={22}>
      <Pop><Label>本番では</Label></Pop>
      {items.map((t, i) => (
        <Pop key={t} d={at(0.15 + i * 0.2)}><Card color={C.gold} style={{ width: 1400, textAlign: 'center', padding: '18px 30px' }}><Title size={50}>{t}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={62} color={C.red}>届いた項目を全部保存 → 画面に無い項目まで変えられる</Title></Pop>
      <Pop d={at(0.45)}><Title size={62} color={GREEN}>変えてよい項目を 画面ごとに決める</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-915', '変えてよい属性を制御していない'],
        ['OWASP Top 10:2025 A08', 'Software or Data Integrity Failures'],
        ['ASVS V15.3.3', '操作ごとに 変えてよい項目を決める'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Sticker>QUIZ</Sticker>
      <FormCard form={FORMS.quiz} extra={['role']} title="直した後のプログラムに送った中身" width={1200} />
      <Pop d={at(0.5)}><Title size={70}>名前は変わる？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Title size={80} color={GREEN}>変わらない</Title>
      <Pop d={at(0.15)}>
        <Card style={{ width: 1500 }}>
          <Label>同じ中身を送った記録</Label>
          <Title size={44} color={GREEN}>{`直した後：name は ${SO.quiz.member.name}・role は ${SO.quiz.member.role}`}</Title>
          <Title size={44} color={C.red}>{`直す前：name は ${EX.quiz.member.name}・role は ${EX.quiz.member.role}`}</Title>
        </Card>
      </Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="会員の変更届で考える" />,
  shop1: Shop1,
  shop2: Shop2,
  shop3: Shop3,
  map: Map,
  core: Core,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab22_mass_assignment" />,
  code: Code,
  step1: Step1,
  form: Form,
  step2: Step2,
  ch3: () => <ChapterCard no="3" title="実際に起きた事件" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  shop4: Shop4,
  fix: Fix,
  fix2: Fix2,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab22_mass_assignment" at={useAt()} />,
};
