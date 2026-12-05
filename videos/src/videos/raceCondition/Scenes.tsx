import { useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab26.json';

type Row = { order: string; ok: boolean };
type Side = { sequential: boolean[]; atOnce: Row[]; ok: number; discountYen: number; ms: number };
const EX = REC.exercise as Side;
const SO = REC.solution as Side;
const yen = (n: number) => `${n.toLocaleString('ja-JP')} 円`;

/** 同時の 10 件の結果（記録） */
const Grid: React.FC<{ rows: Row[]; at: (x: number) => number; from?: number }> = ({ rows, at, from = 0.1 }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 320px)', gap: 18 }}>
    {rows.map((r, i) => (
      <Pop key={r.order} d={at(from + i * 0.03)}>
        <Card color={r.ok ? C.red : C.line} style={{ padding: '12px 18px', textAlign: 'center' }}>
          <Mono size={30} color={C.dim}>{r.order}</Mono>
          <div><Title size={40} color={r.ok ? C.red : C.dim}>{r.ok ? '✓ 値引き' : '✗ 断る'}</Title></div>
        </Card>
      </Pop>
    ))}
  </div>
);

/** レジ */
const Register: React.FC<{ n: number; ok?: boolean; d?: number }> = ({ n, ok, d = 0 }) => (
  <Pop d={d}>
    <Card color={ok ? C.red : C.line} style={{ width: 150, padding: '10px 6px', textAlign: 'center' }}>
      <div style={{ fontSize: 54 }}>🛒</div>
      <Mono size={24} color={C.dim}>{`レジ ${n}`}</Mono>
      {ok !== undefined && <div><Title size={30} color={ok ? C.red : C.dim}>{ok ? '値引き' : '—'}</Title></div>}
    </Card>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Title size={64}>{`1 回だけのクーポンが ${EX.ok} 回 使えた`}</Title></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.5), 14, 14)}px)` }}>
        <Grid rows={EX.atOnce} at={at} from={0.15} />
      </div>
      <Pop d={at(0.55)}><Mono size={30} color={C.dim}>{`${REC.code} を同時に ${REC.n} 件 ・ 直す前のプログラム・記録`}</Mono></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={120}>競合状態</Title>
      <Pop d={at(0.2)}><Title size={52} color={C.dim}>確かめてから使うまでの すき間を突かれる</Title></Pop>
      <Pop d={at(0.5)}><Sticker>CWE-367</Sticker></Pop>
    </Center>
  );
};

const Ticket1 = () => {
  const at = useAt();
  const steps: [string, string][] = [['📒', '名簿を見る'], ['💴', '値引き'], ['✍️', '名簿に書く']];
  return (
    <Center gap={40}>
      <Pop><Card color={C.gold} style={{ width: 760, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🎟️</div><Title size={46}>割引券（1 回だけ）</Title></Card></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        {steps.map(([icon, t], i) => (
          <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
            {i > 0 && <Arrow d={at(0.25 + i * 0.15)} />}
            <Pop d={at(0.2 + i * 0.15)}><Card style={{ width: 360, textAlign: 'center' }}><div style={{ fontSize: 80 }}>{icon}</div><Title size={42}>{t}</Title></Card></Pop>
          </div>
        ))}
      </div>
    </Center>
  );
};

const Ticket2 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><Card color={GREEN} style={{ width: 600, textAlign: 'center' }}><Label>1 人目</Label><div style={{ fontSize: 90 }}>🙂</div><Title size={44}>名簿に無い → 値引き</Title></Card></Pop>
      <Arrow d={at(0.3)} />
      <Pop d={at(0.35)}><Card style={{ width: 600, textAlign: 'center' }}><Label>2 人目</Label><div style={{ fontSize: 90 }}>🙅</div><Title size={44}>名簿に有る → 断る</Title></Card></Pop>
    </Center>
  );
};

const Ticket3 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={52}>同じ券のコピーを持った 10 人が 同時に</Title></Pop>
      <div style={{ display: 'flex', gap: 16 }}>
        {Array.from({ length: 10 }, (_, i) => <Register key={i} n={i + 1} d={at(0.15 + i * 0.02)} />)}
      </div>
      <Pop d={at(0.55)}><Card style={{ width: 1100, textAlign: 'center' }}><Title size={46}>📒 どのレジが見た名簿も → まだ空っぽ</Title></Card></Pop>
    </Center>
  );
};

const Ticket3b = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={34}>
      <div style={{ display: 'flex', gap: 16, transform: `translateX(${shake(f, at(0.2), 12, 12)}px)` }}>
        {Array.from({ length: 10 }, (_, i) => <Register key={i} n={i + 1} ok />)}
      </div>
      <Pop d={at(0.45)}><Title size={56} color={C.red}>10 回とも値引き → 名簿に書いたのは そのあと</Title></Pop>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🎟️ 割引券', 'クーポン', REC.code],
    ['📒 名簿を見る', '確かめる処理', 'if code not in shop.unused'],
    ['✍️ 名簿に書く', '使った印', 'shop.unused.discard(code)'],
    ['🛒 10 のレジ', '同時に届く注文', `${REC.n} 件を同時に`],
  ];
  return (
    <Center gap={18}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at(0.05 + i * 0.2)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1600 }}>
            <Card style={{ width: 500, padding: '12px 28px' }}><Title size={40}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '8px 28px' }}>
              <Title size={40}>{b}</Title>
              <div style={{ textAlign: 'center' }}><Mono size={26} color={C.dim}>{c}</Mono></div>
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
    <Center gap={40}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Pop><Card style={{ width: 420, textAlign: 'center' }}><Title size={46}>確かめる</Title><Mono size={28} color={C.dim}>time of check</Mono></Card></Pop>
        <Pop d={at(0.2)}><Card color={C.red} style={{ width: 520, textAlign: 'center', borderStyle: 'dashed' }}><Title size={46} color={C.red}>すき間</Title><Mono size={28} color={C.dim}>ここに割り込まれる</Mono></Card></Pop>
        <Pop d={at(0.35)}><Card style={{ width: 420, textAlign: 'center' }}><Title size={46}>印をつける</Title><Mono size={28} color={C.dim}>time of use</Mono></Card></Pop>
      </div>
      <Pop d={at(0.6)}><Sticker>TOCTOU</Sticker></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} highlight={[18, 20, 22]} at={at(0.3)} fontSize={28} width={1860} />
    </Center>
  );
};

const Step1 = () => {
  const at = useAt();
  const [a, b] = EX.sequential;
  return (
    <Center gap={30}>
      <Pop><Label>{`1 回ずつ順番に ${REC.code} を使う（直す前・記録）`}</Label></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.15)}><Card color={a ? GREEN : C.line} style={{ width: 640, textAlign: 'center' }}><Label>1 回目</Label><Title size={56} color={a ? GREEN : C.dim}>{a ? '✓ 使えた' : '✗ 断られた'}</Title></Card></Pop>
        <Pop d={at(0.35)}><Card color={b ? C.red : GREEN} style={{ width: 640, textAlign: 'center' }}><Label>2 回目</Label><Title size={56} color={b ? C.red : GREEN}>{b ? '✓ 使えた' : '✗ 断られた'}</Title></Card></Pop>
      </div>
      <Pop d={at(0.6)}><Title size={50} color={C.dim}>ここまでは正しい</Title></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <Pop><Card color={C.red} style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🦹</div><Title size={42}>同じクーポンで</Title><Title size={42}>{`${REC.n} 件の注文`}</Title><Mono size={34} color={C.gold}>{REC.code}</Mono></Card></Pop>
      <Arrow d={at(0.3)} />
      <Pop d={at(0.35)}><Card style={{ width: 440, textAlign: 'center' }}><div style={{ fontSize: 100 }}>⏱️</div><Title size={42}>同時に送る</Title><Mono size={30} color={C.dim}>threading.Barrier</Mono></Card></Pop>
      <Arrow d={at(0.5)} />
      <Pop d={at(0.55)}><Card style={{ width: 440, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🏪</div><Title size={42}>手元の店だけ</Title><Mono size={30} color={C.dim}>メモリ上の Shop</Mono></Card></Pop>
    </Center>
  );
};

const Step2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Label>{`${REC.n} 件を同時に（直す前・記録）`}</Label></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.45), 12, 12)}px)` }}>
        <Grid rows={EX.atOnce} at={at} />
      </div>
      <Pop d={at(0.5)}><Title size={60} color={C.red}>{`成功 ${EX.ok} 回 ・ 値引き ${yen(EX.discountYen)}`}</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2016-5195</Mono></Pop>
      <Pop d={at(0.12)}><Title size={120}>Dirty COW</Title></Pop>
      <Pop d={at(0.3)}><Title size={44} color={C.dim}>Linux カーネル（4.8.3 より前）・2016 年</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 500, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🔁</div><Title size={40}>2 つの処理を</Title><Title size={40}>同時に何度も</Title></Card></Pop>
      <Arrow d={at(0.2)} />
      <Pop d={at(0.25)}><Card style={{ width: 500, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📄</div><Title size={40}>読むだけの場所に</Title><Title size={40}>書き込めた</Title></Card></Pop>
      <Arrow d={at(0.55)} />
      <Pop d={at(0.6)}><Card color={C.red} style={{ width: 500, textAlign: 'center' }}><div style={{ fontSize: 100 }}>👑</div><Title size={40} color={C.red}>ふつうの利用者が</Title><Title size={40} color={C.red}>管理者の力を得た</Title></Card></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return (
    <>
      <CvssCard score="7.0" sev="High" at={at} chips={[['AV:L', '手元の利用者から'], ['AC:H', 'タイミング次第'], ['C/I/A:H', '全部やられる']]} />
      <div style={{ position: 'absolute', top: 770, left: 0, right: 0, textAlign: 'center' }}>
        <Pop d={at(0.7)}><Title size={40} color={C.red}>CISA の「悪用を確認した脆弱性」の一覧に掲載</Title></Pop>
      </div>
    </>
  );
};

const Ticket4 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 440, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🎟️</div><Title size={42}>券を受け取る</Title></Card></Pop>
      <Arrow d={at(0.2)} />
      <Pop d={at(0.25)}><Card color={GREEN} style={{ width: 560, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🔖</div><Title size={42}>その場でハンコ</Title><Mono size={28} color={C.dim}>ハンコの台は 1 つだけ</Mono></Card></Pop>
      <Arrow d={at(0.5)} />
      <Pop d={at(0.55)}><Card style={{ width: 460, textAlign: 'center' }}><div style={{ fontSize: 100 }}>💴</div><Title size={42}>押せた人だけ</Title><Title size={42}>値引き</Title></Card></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <CodePanel snippet={K.FIX} highlight={[18, 21]} at={at(0.15)} fontSize={27} width={1860} />
      <Pop d={at(0.6)}><Title size={44} color={C.dim}>確かめる ＋ 印をつける ＝ 鍵の中で 1 つ</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Label>{`直した後：同じ ${REC.n} 件を同時に（記録）`}</Label></Pop>
      <Grid rows={SO.atOnce} at={at} />
      <Pop d={at(0.5)}><Title size={60} color={GREEN}>{`成功 ${SO.ok} 回 ・ 値引き ${yen(SO.discountYen)}`}</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Label>本番では（サーバーが何台もある）</Label></Pop>
      <Pop d={at(0.15)}>
        <Card color={C.gold} style={{ width: 1600, padding: '18px 30px' }}>
          <Title size={44}>条件付きの更新（更新できた件数を見る）</Title>
          <div style={{ textAlign: 'center', marginTop: 10 }}><Mono size={30} color={C.gold}>UPDATE coupons SET used_by = ? WHERE code = ? AND used_by IS NULL</Mono></div>
        </Card>
      </Pop>
      <Pop d={at(0.45)}><Card color={C.gold} style={{ width: 1600, textAlign: 'center', padding: '18px 30px' }}><Title size={44}>一意制約（1 枚に 1 件しか書けない）</Title></Card></Pop>
      <Pop d={at(0.6)}><Card color={C.gold} style={{ width: 1600, textAlign: 'center', padding: '18px 30px' }}><Title size={44}>同時に送るテストを用意する</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={60} color={C.red}>確かめてから使うまでの すき間 → 同時に突かれる</Title></Pop>
      <Pop d={at(0.45)}><Title size={60} color={GREEN}>確かめる と 印をつける は 1 つの操作に</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-367', '確かめた時と使う時のずれ（TOCTOU）'],
        ['OWASP Top 10:2025 A06', 'Insecure Design'],
        ['ASVS V2.3.4', '数に限りがあるものを 二重に使わせない'],
        ['ASVS V15.4.2', '確かめると操作を 不可分にする'],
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
          <Title size={46}>{`${REC.code} を 1 回ずつ順番に 2 回使うテスト`}</Title>
        </Card>
      </Pop>
      <Pop d={at(0.5)}><Title size={70}>2 回目は どうなる？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={80} color={GREEN}>{EX.sequential[1] ? '使えてしまう' : 'ちゃんと断られる'}</Title>
      <Pop d={at(0.15)}>
        <Card style={{ width: 1500 }}>
          <Label>直す前の記録</Label>
          <Title size={42}>{`順番に 2 回 → ${EX.sequential.map((x) => (x ? '✓' : '✗')).join(' ')} ／ 同時に ${REC.n} 件 → 成功 ${EX.ok} 回`}</Title>
        </Card>
      </Pop>
      <Pop d={at(0.45)}><Title size={50} color={C.red}>順番に試すテストでは 見つからない</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="1 枚の割引券と 10 のレジで考える" />,
  ticket1: Ticket1,
  ticket2: Ticket2,
  ticket3: Ticket3,
  ticket3b: Ticket3b,
  map: Map,
  core: Core,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab26_race_condition" />,
  code: Code,
  step1: Step1,
  attack: Attack,
  step2: Step2,
  ch3: () => <ChapterCard no="3" title="実際に起きた事件" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  ticket4: Ticket4,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab26_race_condition" at={useAt()} />,
};
