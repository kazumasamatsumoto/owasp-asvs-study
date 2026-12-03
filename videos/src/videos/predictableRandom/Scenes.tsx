import { useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab23.json';

type Try = { n: number; seed: string; token: string; result: string | null };
type Side = { mail: string; tries: number; first: Try[]; hit: Try | null; owner: string | null; quiz: { hanako: string; jiro: string; same: boolean } };
const EX = REC.exercise as Side;
const SO = REC.solution as Side;

/** メールで届いたトークン */
const MailCard: React.FC<{ title: string; token: string; d?: number; color?: string; width?: number; size?: number }> = ({ title, token, d = 0, color = C.line, width = 1500, size = 52 }) => (
  <Pop d={d}>
    <Card color={color} style={{ width }}>
      <Label>{title}</Label>
      <div style={{ wordBreak: 'break-all' }}><Mono size={size} color={C.gold}>{token}</Mono></div>
    </Card>
  </Pop>
);

/** 試しの一覧（記録） */
const TryRow: React.FC<{ t: Try; d?: number; hot?: boolean }> = ({ t, d = 0, hot }) => (
  <Pop d={d}>
    <div style={{ display: 'flex', gap: 34, alignItems: 'baseline', width: 1500, padding: '6px 24px', borderRadius: 12, background: hot ? '#3b0d12' : 'transparent' }}>
      <div style={{ width: 120 }}><Mono size={34} color={C.dim}>{`${t.n} 回目`}</Mono></div>
      <div style={{ width: 230 }}><Mono size={38} color={hot ? C.red : C.text}>{t.seed}</Mono></div>
      <div style={{ width: 520 }}><Mono size={38} color={hot ? C.red : C.gold}>{t.token}</Mono></div>
      <Mono size={34} color={t.result ? C.red : C.dim}>{t.result ? `当たり → ${t.result}` : '外れ'}</Mono>
    </div>
  </Pop>
);

/** ロッカー */
const Locker: React.FC<{ code: string; open?: boolean; color?: string; label?: string; width?: number }> = ({ code, open, color = C.line, label = '暗証番号', width = 440 }) => (
  <Card color={color} style={{ width, textAlign: 'center' }}>
    <div style={{ fontSize: 110 }}>{open ? '🔓' : '🔐'}</div>
    <Label>{label}</Label>
    <Mono size={code.length > 8 ? 40 : 72} color={C.gold}>{code}</Mono>
  </Card>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Title size={60}>{`${EX.hit!.n} 回の試しで 他人のトークンが当たった`}</Title></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.5), 14, 14)}px)` }}>
        <TryRow t={EX.hit!} hot d={at(0.2)} />
      </div>
      <Pop d={at(0.35)}><Mono size={30} color={C.dim}>直す前のプログラム・記録</Mono></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={110}>予測できる乱数</Title>
      <Pop d={at(0.2)}><Title size={52} color={C.dim}>秘密のはずの値が 作り方から当てられる</Title></Pop>
      <Pop d={at(0.5)}><Sticker>CWE-330</Sticker></Pop>
    </Center>
  );
};

const Locker1 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 440, textAlign: 'center' }}><div style={{ fontSize: 110 }}>🧳</div><Title size={42}>荷物を入れた時刻</Title><Mono size={64} color={C.gold}>10:00</Mono></Card></Pop>
      <Arrow d={at(0.3)} />
      <Pop d={at(0.35)}><Locker code="1000" label="そのまま暗証番号に" width={520} /></Pop>
    </Center>
  );
};

const Locker2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Locker code="1000" width={600} /></Pop>
      <Pop d={at(0.45)}><Title size={50} color={C.dim}>機械が自動で決める → 楽に見える</Title></Pop>
    </Center>
  );
};

const Locker3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const codes = ['0958', '0959', '1000'];
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 380, textAlign: 'center' }}><div style={{ fontSize: 110 }}>👀</div><Title size={40}>時計は</Title><Title size={40}>10 時ちょうど前後</Title></Card></Pop>
      <Arrow d={at(0.2)} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {codes.map((c, i) => (
          <Pop key={c} d={at(0.3 + i * 0.12)}>
            <Card color={i === 2 ? C.red : C.line} style={{ width: 420, padding: '10px 26px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Mono size={56} color={C.gold}>{c}</Mono>
              <Title size={40} color={i === 2 ? C.red : C.dim}>{i === 2 ? '🔓 開いた' : '✗'}</Title>
            </Card>
          </Pop>
        ))}
      </div>
      <div style={{ transform: `translateX(${shake(f, at(0.72), 12, 12)}px)` }}>
        <Pop d={at(0.7)}><Locker code="1000" open color={C.red} /></Pop>
      </div>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🔐 暗証番号', 'リセット用のトークン', 'token'],
    ['🕙 入れた時刻', '乱数の種', 'random.Random(now)'],
    ['🔢 前後を押す', '種をまねた試し', '前後 30 秒'],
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
      <Pop><Card style={{ width: 480, textAlign: 'center' }}><Title size={46}>当てられる材料</Title><Mono size={30} color={C.dim}>時刻・連番</Mono></Card></Pop>
      <Arrow d={at(0.2)} />
      <Pop d={at(0.25)}><Card style={{ width: 440, textAlign: 'center' }}><Title size={46}>から 秘密を作る</Title></Card></Pop>
      <Arrow d={at(0.45)} />
      <Pop d={at(0.5)}><Card color={C.red} style={{ width: 480, textAlign: 'center' }}><Title size={46} color={C.red}>まねれば当たる</Title></Card></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} highlight={[10, 11]} at={at(0.3)} fontSize={26} width={1860} />
    </Center>
  );
};

const Step1 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Card style={{ width: 1500 }}><Label>リセットを受け付けた（記録）</Label><Title size={46}>{`hanako@example.com ・ ${REC.requestedAt}`}</Title></Card></Pop>
      <Arrow d={at(0.3)} down />
      <MailCard title="✉️ メールで届いたトークン（直す前）" token={EX.mail} d={at(0.35)} size={64} />
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card color={C.red} style={{ width: 640, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🦹</div><Title size={40}>攻撃者が 自分で押した</Title><Mono size={34} color={C.dim}>パスワードを忘れた：hanako</Mono></Card></Pop>
      <Arrow d={at(0.4)} />
      <Pop d={at(0.45)}><Card style={{ width: 560, textAlign: 'center' }}><div style={{ fontSize: 100 }}>⌚</div><Label>手元の時計</Label><Mono size={72} color={C.gold}>{REC.attackerClock}</Mono></Card></Pop>
    </Center>
  );
};

const Attack2 = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <Pop><Label>{`種を ${REC.attackerClock} の前後 ${REC.window} 秒にして 同じ作り方で試す（記録）`}</Label></Pop>
      <div style={{ display: 'flex', gap: 34, width: 1500, padding: '0 24px' }}>
        <div style={{ width: 120 }} />
        <div style={{ width: 230 }}><Mono size={28} color={C.dim}>種（時刻）</Mono></div>
        <div style={{ width: 520 }}><Mono size={28} color={C.dim}>作ったトークン</Mono></div>
        <Mono size={28} color={C.dim}>結果</Mono>
      </div>
      {EX.first.map((t, i) => <TryRow key={t.n} t={t} d={at(0.1 + i * 0.12)} />)}
      <Pop d={at(0.55)}><Title size={44} color={C.dim}>⋮</Title></Pop>
    </Center>
  );
};

const Step2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <div style={{ transform: `translateX(${shake(f, at(0.3), 12, 12)}px)` }}>
        <TryRow t={EX.hit!} hot />
      </div>
      <MailCard title="✉️ hanako さんに届いたトークン" token={EX.mail} d={at(0.45)} color={C.red} width={1500} />
      <Pop d={at(0.6)}><Title size={54} color={C.red}>まったく同じ → パスワードを変えられる</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2021-21352</Mono></Pop>
      <Pop d={at(0.12)}><Title size={110}>Anuko Time Tracker</Title></Pop>
      <Pop d={at(0.3)}><Title size={44} color={C.dim}>作業時間を記録する Web アプリ（1.19.24.5415 より前）</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🕙</div><Title size={42}>サーバーの時刻</Title></Card></Pop>
      <Arrow d={at(0.15)} />
      <Pop d={at(0.2)}><Card style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🔑</div><Title size={42}>リセット用トークン</Title></Card></Pop>
      <Arrow d={at(0.5)} />
      <Pop d={at(0.55)}><Card color={C.red} style={{ width: 520, textAlign: 'center' }}><div style={{ fontSize: 100 }}>👑</div><Title size={42} color={C.red}>管理者のパスワードも</Title><Title size={42} color={C.red}>変えられた</Title></Card></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="9.1" sev="Critical" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログインなしで'], ['C/I:H', '読める・変えられる']]} />;
};

const Locker4 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 460, textAlign: 'center' }}><div style={{ fontSize: 110 }}>🎲</div><Title size={40}>誰にも分からない</Title><Title size={40}>長い番号</Title></Card></Pop>
      <Arrow d={at(0.3)} />
      <Pop d={at(0.35)}><Locker code="7Kq2-x9Lm-Z4pw-R8vd" color={GREEN} width={760} /></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.FIX} highlight={[10]} at={at(0.15)} fontSize={26} width={1860} />
      <Pop d={at(0.6)}><Title size={46} color={C.dim}>random は 試験やゲーム用。秘密には secrets</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop>
        <Card color={GREEN} style={{ width: 1500, textAlign: 'center' }}>
          <Label>直した後：同じ試し（記録）</Label>
          <Title size={52} color={GREEN}>{`${SO.tries} 回 すべて外れ`}</Title>
        </Card>
      </Pop>
      <MailCard title="✉️ hanako さんに届いたトークン（直した後）" token={SO.mail} d={at(0.35)} color={GREEN} size={44} />
      <Pop d={at(0.55)}><Title size={46} color={GREEN}>{`本人が使うと → ${SO.owner} のリセットができた`}</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const items = ['トークンは ハッシュにして保存', '期限を短く・1 回だけ使える', '試せる回数を絞る'];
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
      <Pop><Title size={62} color={C.red}>時刻から作った秘密 → まねれば当たる</Title></Pop>
      <Pop d={at(0.45)}><Title size={62} color={GREEN}>推測されてはならない値は secrets で作る</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-330', '十分にランダムでない値を使う'],
        ['OWASP Top 10:2025 A04', 'Cryptographic Failures'],
        ['ASVS V11.5.1', '推測されてはならない値は CSPRNG で 128 ビット以上'],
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
          <Label>直す前のプログラム</Label>
          <Title size={46}>{`hanako さんと jiro さんが 同じ ${REC.requestedAt} にリセットを頼んだ`}</Title>
        </Card>
      </Pop>
      <Pop d={at(0.5)}><Title size={70}>2 人のトークンは？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Title size={80} color={C.red}>まったく同じ</Title>
      <Pop d={at(0.15)}>
        <Card style={{ width: 1600 }}>
          <Label>同じ秒に頼んだ記録</Label>
          <Title size={40} color={C.red}>{`直す前：hanako ${EX.quiz.hanako} ／ jiro ${EX.quiz.jiro}`}</Title>
          <div style={{ marginTop: 14 }}><Label>直した後</Label></div>
          <div><Mono size={30} color={GREEN}>{`hanako ${SO.quiz.hanako}`}</Mono></div>
          <div><Mono size={30} color={GREEN}>{`jiro   ${SO.quiz.jiro}`}</Mono></div>
        </Card>
      </Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="コインロッカーの暗証番号で考える" />,
  locker1: Locker1,
  locker2: Locker2,
  locker3: Locker3,
  map: Map,
  core: Core,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab23_predictable_random" />,
  code: Code,
  step1: Step1,
  attack: Attack,
  attack2: Attack2,
  step2: Step2,
  ch3: () => <ChapterCard no="3" title="実際に起きた事件" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  locker4: Locker4,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab23_predictable_random" at={useAt()} />,
};

