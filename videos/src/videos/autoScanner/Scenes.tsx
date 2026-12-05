import { useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab31.json';

type Alert = [string, string, string, string, string];
type Reply = [number, Record<string, string>, string];
type Run = { urls: string[]; alerts: Alert[]; requests: number; log: Record<string, number>; replies: Record<string, Reply> };
const EX = REC.exercise as unknown as Run;
const SO = REC.solution as unknown as Run;
const LK = REC.linked as unknown as Run;

const sevColor = (s: string) => (s === '高' ? C.red : s === '中' ? C.fire : C.gold);
const PAGE: Record<string, string> = { '/': 'トップ', '/search': '検索', '/post': '記事', '/admin': '管理画面' };

/** 警告の一覧（記録） */
const Alerts: React.FC<{ run: Run; d?: number; step?: number; title?: string; size?: number; width?: number }> = ({ run, d = 0, step = 0.15, title = '警告の一覧（記録）', size = 36, width = 1720 }) => (
  <Card style={{ width }}>
    <Label>{title}</Label>
    {run.alerts.length === 0 && <Title size={52} color={GREEN}>警告 0 件</Title>}
    {run.alerts.map(([sev, cwe, what, where, input], i) => (
      <Pop key={cwe} d={d + i * step}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, margin: '9px 0' }}>
          <div style={{ width: 70, textAlign: 'center', background: sevColor(sev), borderRadius: 10 }}><Title size={size} color="#111">{sev}</Title></div>
          <div style={{ width: 200 }}><Mono size={size * 0.85} color={C.gold}>{cwe}</Mono></div>
          <div style={{ flex: 1, fontFamily: sans, fontWeight: 900, fontSize: size, color: C.text }}>{what}</div>
          <div style={{ width: 250 }}><Mono size={size * 0.8} color={C.fn}>{where}</Mono></div>
          <div style={{ width: 200, textAlign: 'right' }}><Mono size={size * 0.8} color={C.fire}>{input}</Mono></div>
        </div>
      </Pop>
    ))}
  </Card>
);

/** 画面ごとに届いた回数（記録） */
const Log: React.FC<{ run: Run; d?: number; width?: number; title?: string }> = ({ run, d = 0, width = 1400, title = '画面ごとに届いた回数（記録）' }) => (
  <Card color={C.line} style={{ width }}>
    <Label>{title}</Label>
    {Object.entries(run.log).map(([p, n], i) => (
      <Pop key={p} d={d + i * 0.12}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 30, margin: '6px 0' }}>
          <div style={{ width: 200 }}><Mono size={38} color={C.fn}>{p}</Mono></div>
          <div style={{ width: 200, fontFamily: sans, fontWeight: 900, fontSize: 36, color: C.dim }}>{PAGE[p]}</div>
          <div style={{ display: 'flex', gap: 10, flex: 1 }}>
            {Array.from({ length: n }).map((_, k) => <div key={k} style={{ width: 50, height: 34, background: C.fire, borderRadius: 8 }} />)}
          </div>
          <Title size={40} color={p === '/admin' ? C.red : C.text}>{`${n} 回`}</Title>
        </div>
      </Pop>
    ))}
  </Card>
);

/** 送ったものと、返事（記録） */
const Exchange: React.FC<{ label: string; send: string; reply: Reply; d: number; bad?: boolean; width?: number; size?: number }> = ({ label, send, reply, d, bad = true, width = 1720, size = 32 }) => (
  <Pop d={d}>
    <Card color={bad ? C.red : GREEN} style={{ width, padding: '16px 30px' }}>
      <Label>{label}</Label>
      <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
        <Mono size={size} color={C.fire}>{send}</Mono>
        <Title size={36} color={C.fire}>→</Title>
        <Mono size={size * 0.95} color={C.dim}>{`${reply[0]}`}</Mono>
        <div style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}><Mono size={size} color={bad ? C.red : GREEN}>{reply[2]}</Mono></div>
      </div>
    </Card>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={24}>
      <Pop><Alerts run={EX} d={at(0.08)} step={0.08} title={`警告：${EX.alerts.length} 件 ／ 送ったリクエスト：${EX.requests} 回（記録）`} size={32} /></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.65), 10, 10)}px)` }}>
        <Pop d={at(0.6)}><Card color={C.red} style={{ width: 1720, display: 'flex', alignItems: 'center', gap: 30, padding: '16px 34px' }}><Label>誰でも開ける管理画面へ</Label><Mono size={44} color={C.fn}>/admin</Mono><Title size={52} color={C.red}>{`${EX.log['/admin']} 回`}</Title></Card></Pop>
      </div>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Sticker>診断編</Sticker></Pop>
      <Pop d={at(0.05)}><Title size={110}>自動スキャナは 何を見逃す？</Title></Pop>
      <Pop d={at(0.4)}><Title size={56} color={C.gold}>ZAP と同じ流れの 小さなスキャナで</Title></Pop>
    </Center>
  );
};

const Room: React.FC<{ icon: string; name: string; color?: string; dashed?: boolean }> = ({ icon, name, color = C.line, dashed }) => (
  <div style={{ margin: '0 auto', width: 300, height: 220, border: `4px ${dashed ? 'dashed' : 'solid'} ${color}`, borderRadius: 20, background: C.panel, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ fontSize: 80 }}>{icon}</div>
    <Title size={36}>{name}</Title>
  </div>
);

const Robot1 = () => {
  const at = useAt();
  const rooms: [string, string][] = [['🚪', '玄関'], ['🛋️', '居間'], ['📚', '書斎']];
  return (
    <Center gap={40}>
      <Pop><div style={{ fontSize: 130 }}>🤖</div></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        {rooms.map(([icon, name], i) => (
          <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            {i > 0 && <Arrow d={at(0.15 + i * 0.18)} />}
            <Pop d={at(0.1 + i * 0.18)}><Room icon={icon} name={name} color={C.gold} /></Pop>
          </div>
        ))}
      </div>
      <Pop d={at(0.7)}><Title size={50} color={C.gold}>廊下をたどって 行ける部屋を全部回る</Title></Pop>
    </Center>
  );
};

const Robot2 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><Card color={C.fn} style={{ width: 720, textAlign: 'center' }}><div style={{ fontSize: 110 }}>🪟🔒</div><Title size={50}>窓の鍵を 見るだけ</Title><Title size={36} color={C.dim}>さわらない</Title></Card></Pop>
      <Title size={70} color={C.fire}>＋</Title>
      <Pop d={at(0.4)}><Card color={C.red} style={{ width: 720, textAlign: 'center' }}><div style={{ fontSize: 110 }}>🚪👊</div><Title size={50}>ドアを 押してみる</Title><Title size={36} color={C.dim}>決まった強さで 1 つずつ</Title></Card></Pop>
    </Center>
  );
};

const Robot3 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><Card style={{ width: 760, textAlign: 'center' }}><Room icon="❓" name="隠し部屋" color={C.dim} dashed /><div style={{ marginTop: 20 }}><Title size={44} color={C.red}>地図に無いと 行けない</Title></div></Card></Pop>
      <Pop d={at(0.45)}><Card style={{ width: 760, textAlign: 'center' }}><div style={{ fontSize: 120 }}>🗄️🧑</div><Title size={44} color={C.red}>開けた人が 持ち主か</Title><Title size={44} color={C.red}>分からない</Title></Card></Pop>
    </Center>
  );
};

const Zap = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card color={C.gold} style={{ width: 600, textAlign: 'center' }}><div style={{ fontSize: 110 }}>⚡</div><Title size={64}>ZAP</Title><Title size={34} color={C.dim}>無料・オープンソースの</Title><Title size={34} color={C.dim}>Web スキャナ</Title></Card></Pop>
      <Arrow d={at(0.3)} />
      <Pop d={at(0.35)}><Card style={{ width: 380, textAlign: 'center' }}><div style={{ fontSize: 90 }}>📨</div><Title size={40}>リクエスト</Title><Title size={30} color={C.dim}>ブラウザの代わり</Title></Card></Pop>
      <Arrow d={at(0.5)} />
      <Pop d={at(0.55)}><Card color={C.fn} style={{ width: 380, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🌐</div><Title size={40}>サイト</Title><Title size={30} color={C.dim}>許可された所だけ</Title></Card></Pop>
    </Center>
  );
};

const STEPS: [string, string, string][] = [['🕸️', '巡回', 'リンクをたどる'], ['👀', '受け身の検査', '応答を見る'], ['💥', '攻撃の検査', '入力を送る'], ['📋', '警告の一覧', '危険度の順']];

const Steps = () => {
  const at = useAt();
  return (
    <Center row gap={16}>
      {STEPS.map(([icon, t, s], i) => (
        <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {i > 0 && <Arrow d={at(0.1 + i * 0.18)} />}
          <Pop d={at(0.08 + i * 0.18)}><Card color={i === 2 ? C.red : C.gold} style={{ width: 360, textAlign: 'center', padding: '24px 10px' }}><div style={{ fontSize: 80 }}>{icon}</div><Title size={42}>{t}</Title><Title size={30} color={C.dim}>{s}</Title></Card></Pop>
        </div>
      ))}
    </Center>
  );
};

const Care = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><Card color={C.fn} style={{ width: 760, textAlign: 'center' }}><div style={{ fontSize: 100 }}>👀</div><Title size={50}>受け身の検査</Title><Title size={38} color={C.dim}>ふつうに開くだけ</Title><Title size={46} color={C.fn}>軽い</Title></Card></Pop>
      <Pop d={at(0.35)}><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><div style={{ fontSize: 100 }}>💥</div><Title size={50}>攻撃の検査</Title><Title size={38} color={C.dim}>たくさん送る・データも壊しうる</Title><Title size={46} color={C.red}>許可された 検証用の環境で</Title></Card></Pop>
    </Center>
  );
};

const Lab = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 640, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📝</div><Title size={44}>小さなブログ</Title><Mono size={28} color={C.dim}>exercise.py</Mono></Card></Pop>
      <Arrow d={at(0.25)} />
      <Pop d={at(0.3)}><Card color={C.gold} style={{ width: 640, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🤖</div><Title size={44}>小さなスキャナ</Title><Mono size={28} color={C.dim}>scanner.py</Mono></Card></Pop>
    </Center>
  );
};

const Site = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.SITE} steps={[{ lines: [19], at: at(0.15) }, { lines: [21], at: at(0.3) }, { lines: [24], at: at(0.45) }, { lines: [30, 31], at: at(0.62) }]} fontSize={21} width={1860} />
    </Center>
  );
};

const Spider = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.SPIDER} steps={[{ lines: [24], at: at(0.15) }, { lines: [31], at: at(0.4) }, { lines: [27, 28], at: at(0.65) }]} fontSize={32} width={1500} />
    </Center>
  );
};

const SpiderRec = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Card style={{ width: 900 }}>
        <Label>巡回で見つかった URL（記録）</Label>
        {EX.urls.map((u, i) => (
          <Pop key={u} d={at(0.08 + i * 0.12)}><div style={{ display: 'flex', alignItems: 'center', gap: 24, margin: '10px 0' }}><Title size={44} color={GREEN}>✓</Title><Mono size={42} color={C.fn}>{u}</Mono></div></Pop>
        ))}
      </Card>
      <Pop d={at(0.55)}><Card color={C.red} style={{ width: 640, textAlign: 'center' }}><Room icon="🔐" name="管理画面" color={C.dim} dashed /><div style={{ marginTop: 12 }}><Mono size={40} color={C.fn}>/admin</Mono></div><Title size={40} color={C.red}>リンクが無い → 見つからない</Title></Card></Pop>
    </Center>
  );
};

const Passive = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.PASSIVE} steps={[{ lines: [37], at: at(0.25) }, { lines: [38], at: at(0.6) }]} fontSize={25} width={1860} />
    </Center>
  );
};

const Payloads = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.PAYLOADS} steps={[{ lines: [11], at: at(0.25) }, { lines: [12], at: at(0.55) }]} fontSize={25} width={1860} />
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.3)}><Card color={C.red} style={{ width: 600, textAlign: 'center' }}><Mono size={56} color={C.fire}>{'<i>zap</i>'}</Mono><Title size={32} color={C.dim}>そのまま返るか</Title></Card></Pop>
        <Pop d={at(0.6)}><Card color={C.red} style={{ width: 600, textAlign: 'center' }}><Mono size={56} color={C.fire}>{"'"}</Mono><Title size={32} color={C.dim}>SQL のエラーが返るか</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Active = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.ACTIVE} steps={[{ lines: [46], at: at(0.2) }, { lines: [48], at: at(0.45) }, { lines: [49, 50], at: at(0.7) }]} fontSize={28} width={1700} />
    </Center>
  );
};

const ActiveRec = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Title size={52}>直す前のブログの返事（記録）</Title></Pop>
      <Exchange label="検索に タグを送る" send="/search?q=<i>zap</i>" reply={EX.replies.search} d={at(0.1)} />
      <div style={{ transform: `translateX(${shake(f, at(0.55), 10, 10)}px)` }}>
        <Exchange label="記事の番号に クォートを送る" send="/post?id='" reply={EX.replies.sql} d={at(0.45)} size={30} />
      </div>
    </Center>
  );
};

const AlertsScene = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Alerts run={EX} d={at(0.08)} step={0.12} title="警告の一覧・直す前（記録）：危険度の高い順" />
      <Pop d={at(0.45)}><Log run={EX} d={at(0.5)} width={1720} title={`送ったリクエスト：全部で ${EX.requests} 回（記録）`} /></Pop>
    </Center>
  );
};

const Manual = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card color={C.gold} style={{ width: 500, textAlign: 'center' }}><div style={{ fontSize: 110 }}>🔍</div><Title size={50}>手作業</Title><Mono size={34} color={C.dim}>{`user = ${REC.user}`}</Mono></Card></Pop>
      <Arrow d={at(0.25)} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <Pop d={at(0.3)}><Card style={{ width: 800 }}><Mono size={44} color={C.fn}>/post?id=2</Mono><Title size={34} color={C.dim}>bob の記事</Title></Card></Pop>
        <Pop d={at(0.5)}><Card style={{ width: 800 }}><Mono size={44} color={C.fn}>/admin</Mono><Title size={34} color={C.dim}>リンクの無い 管理画面</Title></Card></Pop>
      </div>
    </Center>
  );
};

const ManualRec = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={52}>{`${REC.user} が開いた返事（記録）`}</Title></Pop>
      <Exchange label="bob の下書き" send="/post?id=2" reply={EX.replies.draft} d={at(0.1)} size={40} />
      <Exchange label="管理画面" send="/admin" reply={EX.replies.admin} d={at(0.35)} size={40} />
      <Pop d={at(0.6)}><Title size={50} color={C.gold}>どちらも 警告の一覧には無い</Title></Pop>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop><Card style={{ width: 760, textAlign: 'center' }}><Label>自分の記事</Label><Mono size={40} color={C.fn}>/post?id=1</Mono><Title size={60} color={GREEN}>200</Title></Card></Pop>
        <Pop d={at(0.15)}><Card style={{ width: 760, textAlign: 'center' }}><Label>bob の下書き</Label><Mono size={40} color={C.fn}>/post?id=2</Mono><Title size={60} color={GREEN}>{`${EX.replies.draft[0]}`}</Title></Card></Pop>
      </div>
      <Pop d={at(0.4)}><Title size={56}>返事の形は 同じ</Title></Pop>
      <Pop d={at(0.6)}><Title size={50} color={C.red}>誰が見てよいかは スキャナには分からない</Title></Pop>
    </Center>
  );
};

const Read = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Card color={C.red} style={{ width: 1500, textAlign: 'center' }}><Title size={54}>「高」から直す</Title></Card></Pop>
      <Pop d={at(0.25)}><Card color={C.gold} style={{ width: 1500, textAlign: 'center' }}><Title size={48}>誤検知もある → 記録を人が確かめる</Title></Card></Pop>
      <Pop d={at(0.6)}><Card color={C.fn} style={{ width: 1500, textAlign: 'center' }}><Title size={48}>警告 0 件 ≠ 安全</Title></Card></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [19], at: at(0.1) }, { lines: [23], at: at(0.22) }, { lines: [25], at: at(0.35) }, { lines: [26, 27], at: at(0.55) }, { lines: [30, 31], at: at(0.75) }]} fontSize={20} width={1860} />
    </Center>
  );
};

const Retest = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <Pop><Card color={GREEN} style={{ width: 1720, display: 'flex', alignItems: 'center', gap: 30, padding: '14px 34px' }}><Label>再スキャン・直した後（記録）</Label><Title size={52} color={GREEN}>{`警告 ${SO.alerts.length} 件`}</Title></Card></Pop>
      <Exchange label="検索に タグ" send="/search?q=<i>zap</i>" reply={SO.replies.search} d={at(0.2)} bad={false} size={28} />
      <Exchange label="記事の番号に クォート" send="/post?id='" reply={SO.replies.sql} d={at(0.32)} bad={false} size={28} />
      <Exchange label="手作業：bob の下書き" send="/post?id=2" reply={SO.replies.draft} d={at(0.5)} bad={false} size={28} />
      <Exchange label="手作業：管理画面" send="/admin" reply={SO.replies.admin} d={at(0.62)} bad={false} size={28} />
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const items: [string, string][] = [['📐', '許可された範囲にだけ 向ける'], ['🧑‍💻', '警告は 人が確かめる'], ['🔍', 'スキャナが見ない所は 手作業で']];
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
  return (
    <Center row gap={50}>
      <Pop><Card color={C.fn} style={{ width: 780, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🤖</div><Title size={50}>スキャナ</Title><Title size={38} color={C.dim}>リンクをたどれる所を</Title><Title size={38} color={C.dim}>決まった入力で</Title><Title size={46} color={C.fn}>広く・速く</Title></Card></Pop>
      <Title size={70} color={C.fire}>＋</Title>
      <Pop d={at(0.45)}><Card color={C.gold} style={{ width: 780, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🔍</div><Title size={50}>人</Title><Title size={38} color={C.dim}>誰が使ってよいか</Title><Title size={38} color={C.dim}>隠れた画面</Title><Title size={46} color={C.gold}>意味を見る</Title></Card></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-79 ・ CWE-89', 'XSS ・ SQL インジェクション'],
        ['CWE-693', 'CSP がない（守りの仕組みの不足）'],
        ['CWE-639 ・ CWE-862', '他人の下書き ・ 管理画面の認可がない'],
        ['OWASP Top 10:2025', 'A05 Injection ・ A02 ・ A01'],
        ['ASVS', 'V1.2.1 ・ V1.2.4 ・ V3.4.3 ・ V8.2.1 ・ V8.2.2'],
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
          <Label>直す前のブログの トップに 1 本足す</Label>
          <Mono size={44} color={C.fn}>{'<a href="/admin">管理</a>'}</Mono>
          <Title size={40} color={C.dim}>（管理画面は 誰でも開けるまま）</Title>
        </Card>
      </Pop>
      <Pop d={at(0.5)}><Title size={66}>{`警告は ${EX.alerts.length} 件から 増える？`}</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={22}>
      <Title size={76} color={C.red}>増えない</Title>
      <Pop d={at(0.1)}><Log run={LK} width={1500} title={`リンクを足して スキャン（記録）：/admin に ${LK.log['/admin']} 回`} /></Pop>
      <Pop d={at(0.45)}><Card color={C.gold} style={{ width: 1500, display: 'flex', alignItems: 'center', gap: 30, padding: '14px 34px' }}><Label>警告</Label><Title size={52}>{`${LK.alerts.length} 件のまま`}</Title><Mono size={34} color={C.dim}>{`（CSP：${LK.alerts[2][3]}）`}</Mono></Card></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="見回りロボットで考える" />,
  robot1: Robot1,
  robot2: Robot2,
  robot3: Robot3,
  ch2: () => <ChapterCard no="2" title="スキャナは何をするか" />,
  zap: Zap,
  steps: Steps,
  care: Care,
  ch3: () => <ChapterCard no="3" title="手元でやってみる" sub="labs/lab31_auto_scanner" />,
  lab: Lab,
  site: Site,
  spider: Spider,
  spiderRec: SpiderRec,
  passive: Passive,
  payloads: Payloads,
  active: Active,
  activeRec: ActiveRec,
  alerts: AlertsScene,
  manual: Manual,
  manualRec: ManualRec,
  why: Why,
  ch4: () => <ChapterCard no="4" title="結果の読み方・直し方" />,
  read: Read,
  fix: Fix,
  retest: Retest,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab31_auto_scanner" at={useAt()} />,
};
