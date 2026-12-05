import { useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab28.json';

type Row = [string, string, string, string, string, string];
type Run = { report: Row[]; log: Record<string, number> };
type Reply = [number, Record<string, string>, string];
const EX = REC.exercise as unknown as Run;
const SO = REC.solution as unknown as Run;
const SX = REC.samples.exercise as unknown as Record<string, Reply>;
const SS = REC.samples.solution as unknown as Record<string, Reply>;
const OUT = REC.inventory['対象外'] as unknown as [string, string][];

const sevColor = (s: string) => (s === '高' ? C.red : s === '中' ? C.fire : C.gold);
const PAGE: Record<string, string> = { '/search': '検索', '/order': '注文の確認', '/checkout': '決済' };

/** 報告書（記録） */
const Report: React.FC<{ run: Run; d?: number; step?: number; title?: string; size?: number }> = ({ run, d = 0, step = 0.15, title = '報告書（記録）', size = 34 }) => (
  <Card style={{ width: 1720 }}>
    <Label>{title}</Label>
    {run.report.length === 0 && <Title size={52} color={GREEN}>指摘 0 件</Title>}
    {run.report.map(([no, sev, cwe, page, what, input], i) => (
      <Pop key={no} d={d + i * step}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, margin: '9px 0' }}>
          <div style={{ width: 90 }}><Mono size={size * 0.85} color={C.dim}>{no}</Mono></div>
          <div style={{ width: 70, textAlign: 'center', background: sevColor(sev), borderRadius: 10 }}><Title size={size} color="#111">{sev}</Title></div>
          <div style={{ width: 190 }}><Mono size={size * 0.85} color={C.gold}>{cwe}</Mono></div>
          <div style={{ width: 150 }}><Mono size={size * 0.85} color={C.fn}>{page}</Mono></div>
          <div style={{ flex: 1, fontFamily: sans, fontWeight: 900, fontSize: size, color: C.text }}>{what}</div>
          <div style={{ width: 300, textAlign: 'right' }}><Mono size={size * 0.8} color={C.fire}>{input}</Mono></div>
        </div>
      </Pop>
    ))}
  </Card>
);

/** アクセスログ（記録） */
const Log: React.FC<{ run: Run; d?: number; width?: number }> = ({ run, d = 0, width = 1400 }) => (
  <Card color={C.line} style={{ width }}>
    <Label>依頼主のアクセスログ（記録）</Label>
    {Object.entries(run.log).map(([p, n], i) => (
      <Pop key={p} d={d + i * 0.15}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 30, margin: '8px 0' }}>
          <div style={{ width: 260 }}><Mono size={40} color={C.fn}>{p}</Mono></div>
          <div style={{ width: 260, fontFamily: sans, fontWeight: 900, fontSize: 40, color: C.dim }}>{PAGE[p]}</div>
          <div style={{ display: 'flex', gap: 10, flex: 1 }}>
            {Array.from({ length: n }).map((_, k) => <div key={k} style={{ width: 60, height: 40, background: C.fire, borderRadius: 8 }} />)}
          </div>
          <Title size={44} color={n === 0 ? GREEN : C.text}>{`${n} 回`}</Title>
        </div>
      </Pop>
    ))}
  </Card>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={26}>
      <div style={{ transform: `translateX(${shake(f, at(0.3), 10, 10)}px)` }}>
        <Pop><Report run={EX} d={at(0.08)} step={0.08} title="報告書：4 件（記録）" size={32} /></Pop>
      </div>
      <Pop d={at(0.6)}><Card color={GREEN} style={{ width: 1720, display: 'flex', alignItems: 'center', gap: 30, padding: '16px 34px' }}><Label>決済の画面へのアクセス</Label><Mono size={44} color={C.fn}>/checkout</Mono><Title size={52} color={GREEN}>{`${EX.log['/checkout']} 回`}</Title></Card></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Sticker>診断編</Sticker></Pop>
      <Pop d={at(0.05)}><Title size={120}>Web アプリ診断の 1 日</Title></Pop>
      <Pop d={at(0.35)}><Title size={60} color={C.gold}>ヒアリングから 報告まで</Title></Pop>
    </Center>
  );
};

const Health1 = () => {
  const at = useAt();
  const rows: [string, string, string][] = [['✅', '調べる', '血液・視力・聴力'], ['⛔', '調べない', 'レントゲン（今年は受けない）'], ['⚠️', '気をつけること', '持病・飲んでいる薬']];
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 420, textAlign: 'center' }}><div style={{ fontSize: 120 }}>📝</div><Title size={50}>問診票</Title></Card></Pop>
      <Arrow d={at(0.15)} />
      <Card color={C.gold} style={{ width: 1000 }}>
        <Label>先に決める</Label>
        {rows.map(([icon, k, v], i) => (
          <Pop key={k} d={at(0.2 + i * 0.15)}><div style={{ display: 'flex', alignItems: 'center', gap: 20, margin: '10px 0' }}><div style={{ fontSize: 50 }}>{icon}</div><div style={{ width: 300 }}><Title size={42}>{k}</Title></div><Title size={36} color={C.dim}>{v}</Title></div></Pop>
        ))}
      </Card>
    </Center>
  );
};

const Health2 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><Card color={C.fn} style={{ width: 700, textAlign: 'center' }}><div style={{ fontSize: 110 }}>🩸📏</div><Title size={50}>機械で測る</Title><Title size={36} color={C.dim}>身長・体重・血液</Title></Card></Pop>
      <Title size={70} color={C.fire}>＋</Title>
      <Pop d={at(0.4)}><Card color={C.gold} style={{ width: 700, textAlign: 'center' }}><div style={{ fontSize: 110 }}>🩺</div><Title size={50}>医師が診る</Title><Title size={36} color={C.dim}>機械では分からないところ</Title></Card></Pop>
    </Center>
  );
};

const Health3 = () => {
  const at = useAt();
  const rows: [string, string, string][] = [['血圧', 'A', GREEN], ['血液', 'B', C.gold], ['胃', '要精密検査', C.red]];
  return (
    <Center row gap={40}>
      <Card style={{ width: 760 }}>
        <Label>結果票</Label>
        {rows.map(([k, v, c], i) => (
          <Pop key={k} d={at(0.08 + i * 0.12)}><div style={{ display: 'flex', justifyContent: 'space-between', margin: '8px 0' }}><Title size={46}>{k}</Title><Title size={46} color={c}>{v}</Title></div></Pop>
        ))}
      </Card>
      <Arrow d={at(0.5)} />
      <Pop d={at(0.55)}><Card color={GREEN} style={{ width: 600, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🔁</div><Title size={44}>治してから</Title><Title size={44}>もう一度調べる</Title></Card></Pop>
    </Center>
  );
};

const Hearing = () => {
  const at = useAt();
  const rows: [string, string, string][] = [['🎯', '対象の画面', '検索・注文の確認'], ['⛔', '対象外の画面', '本物のお金が動く 決済'], ['📅', '日時', '何日の 何時から何時まで'], ['🔑', 'テスト用アカウント', '依頼主から受け取る']];
  return (
    <Center gap={18}>
      <Pop><Title size={60} color={C.gold}>ヒアリングで決めること</Title></Pop>
      {rows.map(([icon, k, v], i) => (
        <Pop key={k} d={at(0.08 + i * 0.13)}>
          <Card color={i === 1 ? C.red : C.gold} style={{ width: 1500, display: 'flex', gap: 30, alignItems: 'center', padding: '14px 34px' }}>
            <div style={{ fontSize: 54 }}>{icon}</div>
            <div style={{ width: 480 }}><Title size={44}>{k}</Title></div>
            <Title size={38} color={C.dim}>{v}</Title>
          </Card>
        </Pop>
      ))}
    </Center>
  );
};

const Flow = () => {
  const at = useAt();
  const day: [string, string][] = [['📞', '開始の連絡'], ['🗺️', '画面の洗い出し'], ['🤖', 'ツールの検査'], ['🔍', '手作業の検査'], ['📞', '終了の連絡']];
  const after: [string, string][] = [['📄', '報告書'], ['🛠️', '直す'], ['🔁', '再診断']];
  return (
    <Center gap={30}>
      <Pop><Label>当日</Label></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        {day.map(([icon, t], i) => (
          <Pop key={t} d={at(0.04 + i * 0.09)}><Card color={C.gold} style={{ width: 320, textAlign: 'center', padding: '18px 10px' }}><div style={{ fontSize: 64 }}>{icon}</div><Title size={36}>{t}</Title></Card></Pop>
        ))}
      </div>
      <Pop d={at(0.5)}><Label>そのあと</Label></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        {after.map(([icon, t], i) => (
          <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            {i > 0 && <Arrow d={at(0.55 + i * 0.12)} />}
            <Pop d={at(0.55 + i * 0.12)}><Card color={GREEN} style={{ width: 360, textAlign: 'center', padding: '18px 10px' }}><div style={{ fontSize: 64 }}>{icon}</div><Title size={40}>{t}</Title></Card></Pop>
          </div>
        ))}
      </div>
    </Center>
  );
};

const Tools = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><Card color={C.fn} style={{ width: 780, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🤖</div><Title size={52}>ツール</Title><Title size={38} color={C.dim}>決まった入力を たくさん送る</Title><Title size={46} color={C.fn}>広く・速く</Title></Card></Pop>
      <Pop d={at(0.35)}><Card color={C.gold} style={{ width: 780, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🔍</div><Title size={52}>手作業</Title><Title size={38} color={C.dim}>他人のデータが見えるか など</Title><Title size={46} color={C.gold}>画面の意味が分かる人だけ</Title></Card></Pop>
    </Center>
  );
};

const Lab = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 640, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🛒</div><Title size={44}>小さな通販サイト</Title><Mono size={28} color={C.dim}>exercise.py</Mono></Card></Pop>
      <Arrow d={at(0.25)} />
      <Pop d={at(0.3)}><Card color={C.gold} style={{ width: 640, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📋</div><Title size={44}>診断スクリプト</Title><Mono size={28} color={C.dim}>checks.py</Mono></Card></Pop>
    </Center>
  );
};

const Site = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.SITE} steps={[{ lines: [18], at: at(0.25) }, { lines: [24], at: at(0.5) }, { lines: [23], at: at(0.7) }]} fontSize={27} width={1860} />
    </Center>
  );
};

const Scope = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.SCOPE} steps={[{ lines: [6, 7], at: at(0.3) }, { lines: [8], at: at(0.55) }]} fontSize={32} width={1800} />
    </Center>
  );
};

const Inventory = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop>
        <Card style={{ width: 1600 }}>
          <Label>洗い出し（記録）</Label>
          {REC.inventory['対象'].map((p, i) => (
            <Pop key={p} d={at(0.05 + i * 0.1)}><div style={{ display: 'flex', alignItems: 'center', gap: 30, margin: '6px 0' }}><Title size={40} color={GREEN}>対象</Title><div style={{ width: 240 }}><Mono size={40} color={C.fn}>{p}</Mono></div><Title size={40}>{PAGE[p]}</Title></div></Pop>
          ))}
          {OUT.map(([p, why]) => (
            <Pop key={p} d={at(0.3)}><div style={{ display: 'flex', alignItems: 'center', gap: 30, margin: '6px 0' }}><Title size={40} color={C.red}>対象外</Title><div style={{ width: 240 }}><Mono size={40} color={C.fn}>{p}</Mono></div><Title size={32} color={C.dim}>{why}</Title></div></Pop>
          ))}
        </Card>
      </Pop>
      <Pop d={at(0.5)}><div style={{ transform: 'scale(0.9)' }}><CodePanel snippet={K.SEND} steps={[{ lines: [23, 24], at: at(0.6) }]} fontSize={28} width={1600} /></div></Pop>
      <Pop d={at(0.8)}><Card color={GREEN} style={{ padding: '12px 30px' }}><Mono size={34} color={GREEN}>{`PermissionError: ${REC.refused}`}</Mono></Card></Pop>
    </Center>
  );
};

const Assess = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.ASSESS} steps={[{ lines: [31], at: at(0.22) }, { lines: [34], at: at(0.42) }, { lines: [36], at: at(0.6) }, { lines: [39], at: at(0.8) }]} fontSize={25} width={1860} />
    </Center>
  );
};

const Exchange: React.FC<{ label: string; send: string; reply: Reply; d: number; bad?: boolean; width?: number }> = ({ label, send, reply, d, bad = true, width = 1720 }) => (
  <Pop d={d}>
    <Card color={bad ? C.red : GREEN} style={{ width, padding: '16px 30px' }}>
      <Label>{label}</Label>
      <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
        <Mono size={32} color={C.fire}>{send}</Mono>
        <Title size={36} color={C.fire}>→</Title>
        <Mono size={30} color={C.dim}>{`${reply[0]}`}</Mono>
        <div style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}><Mono size={32} color={bad ? C.red : GREEN}>{reply[2]}</Mono></div>
      </div>
    </Card>
  </Pop>
);

const AssessRec = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={52}>直す前のサイトの返事（記録）</Title></Pop>
      <Exchange label="観点 1：検索に タグを送る" send="/search?q=<i>x</i>" reply={SX.search} d={at(0.1)} />
      <Exchange label="観点 3：alice が 注文 102 を見る" send="/order?id=102" reply={SX.order} d={at(0.5)} />
      <Pop d={at(0.75)}><Title size={46} color={C.red}>bob の注文が見えた</Title></Pop>
    </Center>
  );
};

const ErrorRec = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const body = SX.error[2];
  const i = body.indexOf('接続先');
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 1500 }}><Label>観点 4：番号に 文字を送る</Label><Mono size={44} color={C.fire}>/order?id=abc</Mono></Card></Pop>
      <Arrow d={at(0.2)} down />
      <div style={{ transform: `translateX(${shake(f, at(0.4), 12, 12)}px)` }}>
        <Pop d={at(0.25)}>
          <Card color={C.red} style={{ width: 1760 }}>
            <Label>{`返事（記録）：${SX.error[0]}`}</Label>
            <div><Mono size={28} color={C.dim}>{body.slice(0, i)}</Mono></div>
            <div style={{ marginTop: 10 }}><Mono size={36} color={C.red}>{body.slice(i)}</Mono></div>
          </Card>
        </Pop>
      </div>
      <Pop d={at(0.6)}><Title size={44} color={C.dim}>接続先もパスワードも 作り物</Title></Pop>
    </Center>
  );
};

const ReportScene = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Report run={EX} d={at(0.1)} step={0.15} title="報告書・直す前（記録）：危険度の高い順" />
      <Pop d={at(0.75)}><Title size={40} color={C.dim}>番号 ・ 危険度 ・ CWE ・ 画面 ・ 再現の入力</Title></Pop>
    </Center>
  );
};

const LogScene = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Log run={EX} d={at(0.1)} />
      <Pop d={at(0.6)}><Title size={56} color={GREEN}>対象外の決済には 届いていない</Title></Pop>
    </Center>
  );
};

const Read = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card color={C.red} style={{ width: 1500, textAlign: 'center' }}><Title size={56}>「高」から直す</Title></Card></Pop>
      <Pop d={at(0.35)}><Card color={C.gold} style={{ width: 1500, textAlign: 'center' }}><Title size={48}>再現の入力で 直ったかを確かめる</Title><div style={{ marginTop: 12 }}><Mono size={40} color={C.fire}>{EX.report.map((r) => r[5]).slice(0, 3).join('   ')}</Mono></div></Card></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [18], at: at(0.12) }, { lines: [20], at: at(0.3) }, { lines: [23, 24], at: at(0.55) }]} fontSize={26} width={1860} />
    </Center>
  );
};

const Retest = () => {
  const at = useAt();
  return (
    <Center gap={20}>
      <Pop><Card color={GREEN} style={{ width: 1720, display: 'flex', alignItems: 'center', gap: 30, padding: '14px 34px' }}><Label>再診断・直した後（記録）</Label><Title size={52} color={GREEN}>{`指摘 ${SO.report.length} 件`}</Title></Card></Pop>
      <Exchange label="観点 1：検索に タグを送る" send="/search?q=<i>x</i>" reply={SS.search} d={at(0.3)} bad={false} />
      <Exchange label="観点 3：注文 102" send="/order?id=102" reply={SS.order} d={at(0.45)} bad={false} />
      <Exchange label="観点 4：番号に 文字" send="/order?id=abc" reply={SS.error} d={at(0.6)} bad={false} />
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const items: [string, string][] = [['📐', '決めた範囲を 守る'], ['📄', '再現できる形で 書く'], ['🔁', '直したら もう一度確かめる']];
  return (
    <Center gap={22}>
      {items.map(([icon, t], i) => (
        <Pop key={t} d={at(0.1 + i * 0.25)}><Card color={C.gold} style={{ width: 1300, display: 'flex', gap: 30, alignItems: 'center', padding: '18px 34px' }}><div style={{ fontSize: 64 }}>{icon}</div><Title size={52}>{t}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  const steps = ['範囲を決める', '洗い出す', '調べる', '報告する', 'もう一度調べる'];
  return (
    <Center gap={30}>
      <Pop><Title size={60} color={C.gold}>診断の 1 日</Title></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {steps.map((t, i) => (
          <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {i > 0 && <Title size={44} color={C.fire}>→</Title>}
            <Pop d={at(0.08 + i * 0.12)}><Card color={i === 4 ? GREEN : C.gold} style={{ padding: '20px 22px' }}><Title size={40}>{t}</Title></Card></Pop>
          </div>
        ))}
      </div>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-79', '入力がそのまま HTML に出る（XSS）'],
        ['CWE-639', '他人のデータが見える（IDOR）'],
        ['CWE-209 ・ CWE-693', 'エラーで情報が漏れる ・ CSP がない'],
        ['OWASP Top 10:2025', 'A05 Injection ・ A01 ・ A02'],
        ['ASVS', 'V1.2.1 ・ V8.2.2 ・ V16.5.1 ・ V3.4.3'],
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
        <Card style={{ width: 1500 }}>
          <Label>もし 対象外の画面に 弱点があったら</Label>
          <Mono size={50} color={C.fn}>/checkout</Mono>
          <Title size={44} color={C.dim}>（ヒアリングで 対象外にした決済）</Title>
        </Card>
      </Pop>
      <Pop d={at(0.5)}><Title size={66}>この日の報告書に 載る？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Title size={80} color={C.red}>載らない</Title>
      <Pop d={at(0.1)}><Log run={EX} width={1400} /></Pop>
      <Pop d={at(0.5)}><Title size={46} color={C.gold}>報告書には「対象外：/checkout」と書いておく</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="健康診断で考える" />,
  health1: Health1,
  health2: Health2,
  health3: Health3,
  ch2: () => <ChapterCard no="2" title="診断の 1 日の流れ" />,
  hearing: Hearing,
  flow: Flow,
  tools: Tools,
  ch3: () => <ChapterCard no="3" title="手元でやってみる" sub="labs/lab28_web_assessment_day" />,
  lab: Lab,
  site: Site,
  scope: Scope,
  inventory: Inventory,
  assess: Assess,
  assessRec: AssessRec,
  errorRec: ErrorRec,
  report: ReportScene,
  log: LogScene,
  ch4: () => <ChapterCard no="4" title="結果の読み方・直し方" />,
  read: Read,
  fix: Fix,
  retest: Retest,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab28_web_assessment_day" at={useAt()} />,
};
