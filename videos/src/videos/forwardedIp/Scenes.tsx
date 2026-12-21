import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab57.json';

const EX = REC.exercise;
const SO = REC.solution;
type Case = { peer: string; via: string; sent: string | null; remote_addr: string; xff: string | null; ip: string; status: number; body: string };

/** X-Forwarded-For を、来た人が書いた部分（赤）とプロキシが足した部分（緑）に分けて出す */
const Xff: React.FC<{ c: Case; size?: number }> = ({ c, size = 40 }) => {
  if (!c.xff) return <Mono size={size} color={C.dim}>（なし）</Mono>;
  const parts = c.xff.split(', ');
  const byProxy = c.via === 'forward';
  return (
    <span style={{ fontFamily: mono, fontSize: size, fontWeight: 800 }}>
      {parts.map((p, i) => {
        const last = i === parts.length - 1;
        const color = byProxy && last ? GREEN : C.red;
        return (
          <span key={i}>
            {i > 0 && <span style={{ color: C.dim }}>, </span>}
            <span style={{ color }}>{p}</span>
          </span>
        );
      })}
    </span>
  );
};

const Row: React.FC<{ k: string; children: React.ReactNode; d: number }> = ({ k, children, d }) => (
  <Pop d={d}>
    <div style={{ display: 'flex', gap: 30, alignItems: 'baseline', margin: '6px 0' }}>
      <span style={{ width: 470, flexShrink: 0, fontFamily: sans, fontWeight: 900, fontSize: 36, color: C.dim }}>{k}</span>
      {children}
    </div>
  </Pop>
);

/** 1 回のリクエストの記録 */
const Req: React.FC<{ title: string; c: Case; at: (x: number) => number; from?: number; color?: string; width?: number; okIsGood?: boolean }> = ({ title, c, at, from = 0.1, color = C.line, width = 1700, okIsGood }) => {
  const ok = c.status === 200;
  const replyColor = ok === !!okIsGood ? GREEN : C.red;
  return (
    <Card color={color} style={{ width, padding: '16px 34px' }}>
      <Label color={color === C.line ? C.dim : color}>{title}</Label>
      <Row k="本当の相手" d={at(from)}><Mono size={40}>{`${c.peer}（${c.peer === REC.staff ? '社内' : '社外'}）`}</Mono></Row>
      <Row k="自分で付けたヘッダ" d={at(from + 0.06)}><Mono size={40} color={c.sent ? C.red : C.dim}>{c.sent ? `X-Forwarded-For: ${c.sent}` : '（なし）'}</Mono></Row>
      <Row k="アプリに届いた X-F-F" d={at(from + 0.12)}><Xff c={c} /></Row>
      <Row k="アプリが決めた IP" d={at(from + 0.2)}><Mono size={40} color={c.ip === c.peer ? GREEN : C.red}>{c.ip}</Mono></Row>
      <Row k="返事" d={at(from + 0.28)}><Mono size={38} color={replyColor}>{`${c.status}  ${c.body}`}</Mono></Row>
    </Card>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={56}>社内の回線からだけ開ける 管理画面</Title></Pop>
      <Pop d={at(0.12)}><Req title="社外から ヘッダを 1 行付けて送った（記録）" c={EX.forged} at={at} from={0.15} color={C.red} /></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={84}>名乗った IP を信じる</Title>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop d={at(0.2)}><Card style={{ width: 680, textAlign: 'center' }}><Title size={46}>来た人が 書ける値</Title><Title size={34} color={C.dim}>X-Forwarded-For・X-Real-IP</Title></Card></Pop>
        <Arrow d={at(0.35)} />
        <Pop d={at(0.4)}><Card color={C.red} style={{ width: 720, textAlign: 'center' }}><Title size={46} color={C.red}>それで 相手を決める</Title><Title size={34} color={C.dim}>社内か・何回目か</Title></Card></Pop>
      </div>
      <Pop d={at(0.65)}><Sticker>CWE-348</Sticker></Pop>
    </Center>
  );
};

const slip: React.CSSProperties = { background: '#fffbeb', borderRadius: 10, padding: '22px 36px', boxShadow: '0 24px 60px #0008', fontFamily: sans, color: '#1c1917', fontWeight: 900, fontSize: 42, width: 620, lineHeight: 1.6 };

/** 受付の伝票。forged なら、来た人が上に「社員です」と書いている */
const Slip: React.FC<{ forged?: boolean; d: number; mark?: 'top' | 'bottom' }> = ({ forged, d, mark }) => (
  <Pop d={d}>
    <div style={slip}>
      <div style={{ fontSize: 30, color: '#78716c' }}>入館の伝票</div>
      {forged && (
        <div style={{ color: '#dc2626', outline: mark === 'top' ? '5px solid #dc2626' : undefined, padding: '0 8px', borderRadius: 6 }}>
          社員です<span style={{ fontSize: 28 }}>（本人が書いた）</span>
        </div>
      )}
      <div style={{ color: '#15803d', outline: mark === 'bottom' ? '5px solid #15803d' : undefined, padding: '0 8px', borderRadius: 6 }}>
        {forged ? '社外の人' : '社員の人'}<span style={{ fontSize: 28 }}>（受付が書いた）</span>
      </div>
    </div>
  </Pop>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
        <Actor icon="🧑‍💼" name="受付" />
        <Arrow d={at(0.15)} />
        <Slip d={at(0.2)} />
        <Arrow d={at(0.4)} />
        <Actor icon="🗄️" name="資料室（社員だけ）" d={at(0.45)} />
      </div>
      <Pop d={at(0.65)}><Title size={48}>受付が 伝票の一番下に 名前を書き足す</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
        <Actor icon="🕵️" name="社外の人" />
        <Arrow d={at(0.15)} />
        <Slip forged d={at(0.2)} />
      </div>
      <Pop d={at(0.6)}><Title size={48} color={C.red}>上の行は 本人が自分で書いた</Title></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
        <Slip forged mark="top" d={0} />
        <Arrow d={at(0.2)} />
        <Actor icon="🗄️" name="資料室の係（一番上だけ読む）" d={at(0.25)} />
      </div>
      <Pop d={at(0.55)}><Title size={52} color={C.red}>「社員です」→ 通してしまった</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🧑‍💼 受付', '前段のプロキシ', '右端に 本当の IP を書き足す'],
    ['📝 伝票', 'X-Forwarded-For', `例：${EX.forged.xff}`],
    ['🗄️ 資料室の係', 'アプリ', '先頭（来た人が書ける）を読む'],
  ];
  return (
    <Center gap={28}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.25, 0.5][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 520, padding: '24px 28px' }}><Title size={44}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '12px 28px', textAlign: 'center' }}>
              <Title size={46}>{b}</Title>
              <Title size={32} color={C.gold}>{c}</Title>
            </Card>
          </div>
        </Pop>
      ))}
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.15) }, { lines: [11, 12], at: at(0.35) }, { lines: [19], at: at(0.75) }]} fontSize={30} width={1820} maxLines={15} />
    </Center>
  );
};

const Mini: React.FC<{ title: string; c: Case; d: number }> = ({ title, c, d }) => {
  const ok = c.status === 200;
  return (
    <Pop d={d}>
      <Card color={ok ? GREEN : C.line} style={{ width: 780, padding: '18px 30px' }}>
        <Label>{title}</Label>
        <Mono size={40}>{c.peer}</Mono>
        <div style={{ marginTop: 10 }}><Mono size={52} color={ok ? GREEN : C.red}>{c.status}</Mono></div>
        <Title size={30} color={C.dim}>{c.body}</Title>
      </Card>
    </Pop>
  );
};

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50}>直す前のアプリを ふつうに開いた（記録）</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Mini title="社内の人（プロキシ経由）" c={EX.staff} d={at(0.15)} />
        <Mini title="社外の人（プロキシ経由）" c={EX.outside} d={at(0.35)} />
      </div>
      <Pop d={at(0.65)}><Title size={44} color={GREEN}>ここまでは 正しく動く</Title></Pop>
    </Center>
  );
};

const Forged = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Req title="社外の人が 社内の IP を書いて送った（プロキシ経由・記録）" c={EX.forged} at={at} from={0.05} color={C.red} /></Pop>
      <Pop d={at(0.5)}>
        <div style={{ display: 'flex', gap: 50, fontFamily: sans, fontWeight: 900, fontSize: 38 }}>
          <span style={{ color: C.red }}>■ 来た人が書いた</span>
          <span style={{ color: GREEN }}>■ プロキシが足した</span>
          <span style={{ color: C.gold }}>アプリは 先頭を読む</span>
        </div>
      </Pop>
    </Center>
  );
};

const Direct = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Req title="プロキシを通らずに 直接つないだ（記録）" c={EX.direct} at={at} from={0.05} color={C.red} /></Pop>
      <Pop d={at(0.55)}><Title size={48} color={C.gold}>{`直接の相手は ${EX.direct.remote_addr} なのに、ヘッダだけで決めた`}</Title></Pop>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  const rows: [string, string][] = [
    ['🚪 社内だけの画面', '今回の記録'],
    ['⏱️ 回数の制限', '値を変えれば 毎回はじめての人'],
    ['📜 ログの記録', '別の人の IP が残る'],
    ['🌏 国ごとの出し分け', '国を名乗れる'],
  ];
  return (
    <Center gap={24}>
      <Pop><Title size={56}>IP で守ったつもりの所</Title></Pop>
      {rows.map(([a, b], i) => (
        <Pop key={a} d={at(0.1 + i * 0.15)}>
          <Card color={C.red} style={{ width: 1500, padding: '14px 34px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <Title size={46}>{a}</Title>
            <Title size={36} color={C.dim}>{b}</Title>
          </Card>
        </Pop>
      ))}
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2026-147446</Mono></Pop>
      <Pop d={at(0.12)}><Title size={110}>AFFiNE</Title></Pop>
      <Pop d={at(0.25)}><Title size={50} color={C.fn}>ノートとホワイトボードのアプリ（0.27.4 まで）</Title></Pop>
      <Pop d={at(0.5)}>
        <Card style={{ padding: '16px 34px' }}>
          <Label>/api/auth の回数制限を 数えていた値</Label>
          <Mono size={36} color={C.red}>CF-Connecting-IP ・ X-Forwarded-For ・ X-Real-IP ・ CF-Ray</Mono>
        </Card>
      </Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  const tries = ['203.0.113.1', '203.0.113.2', '203.0.113.3', '203.0.113.4'];
  return (
    <Center gap={30}>
      <Pop><Label>説明のための例（値を変えながら送る）</Label></Pop>
      {tries.map((t, i) => (
        <Pop key={t} d={at(0.08 + i * 0.1)}>
          <div style={{ display: 'flex', gap: 40, alignItems: 'baseline', width: 1500 }}>
            <Mono size={38} color={C.red}>{`X-Forwarded-For: ${t}`}</Mono>
            <Title size={38} color={C.dim}>→ 1 回目（はじめての人）</Title>
          </div>
        </Pop>
      ))}
      <Pop d={at(0.6)}><Title size={52} color={C.red}>制限にかからず パスワードを試し続けられた</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="5.3" sev="Medium" source="NVD に載った CVSS 3.1" at={at} chips={[['AV:N', 'ネットから'], ['PR:N', 'ログイン不要'], ['C:L', '情報に影響']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Slip forged mark="bottom" d={0} />
        <Arrow d={at(0.2)} />
        <Actor icon="🗄️" name="資料室の係（一番下だけ読む）" d={at(0.25)} />
      </div>
      <Pop d={at(0.5)}><Title size={50} color={GREEN}>受付が書いた行だけを 信じる</Title></Pop>
      <Pop d={at(0.7)}><Title size={42} color={C.dim}>受付を通らずに来たら 本人の顔を見る</Title></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [5], at: 0 }, { lines: [10], at: at(0.2) }, { lines: [11], at: at(0.45) }, { lines: [12, 13, 14], at: at(0.7) }]} fontSize={34} width={1820} maxLines={12} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop><Req title="直した後 × 社内の IP を書いて送った（プロキシ経由・記録）" c={SO.forged} at={at} from={0.05} color={GREEN} /></Pop>
      <Pop d={at(0.55)}>
        <Card color={GREEN} style={{ width: 1700, padding: '12px 34px' }}>
          <div style={{ display: 'flex', gap: 30, alignItems: 'baseline' }}>
            <span style={{ width: 470, fontFamily: sans, fontWeight: 900, fontSize: 36, color: C.dim }}>直接つないだとき</span>
            <Mono size={40} color={GREEN}>{`${SO.direct.ip} → ${SO.direct.status}`}</Mono>
          </div>
        </Card>
      </Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🧹 プロキシで 来たヘッダを捨てて 付け直す', 'proxy_set_header X-Forwarded-For $remote_addr;', 0.04],
    ['🔢 信じるプロキシの 段数を設定する', 'Express：trust proxy ／ Flask：ProxyFix(x_for=1)', 0.35],
    ['🔑 管理画面は IP だけに頼らない', 'ログイン・多要素認証でも守る', 0.7],
  ];
  return (
    <Center gap={30}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1700, textAlign: 'center' }}><Title size={48}>{a}</Title><Mono size={32} color={C.dim}>{b}</Mono></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={64} color={C.red}>X-Forwarded-For の先頭は 来た人が書ける</Title></Pop>
      <Pop d={at(0.45)}><Title size={62} color={GREEN}>自分のプロキシが足した分だけを 信じる</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-348', '信頼の低い所から来た値を 使う'],
        ['OWASP A01:2025', 'アクセス制御の不備'],
        ['ASVS V4.1.3', '中間層が付けるヘッダを 利用者が上書きできない'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <div style={{ marginTop: -60 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.1)}><Title size={50}>直した後のアプリに</Title></Pop>
      <Pop d={at(0.2)}><Title size={50}>{`社内の人が X-Forwarded-For: ${SO.junk.sent} を付けて`}</Title></Pop>
      <Pop d={at(0.3)}><Title size={50}>プロキシ経由で開いた。管理画面は？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.55)}><Card style={{ width: 600, height: 150, textAlign: 'center' }}><Label>A</Label><Title size={52}>開く</Title></Card></Pop>
        <Pop d={at(0.67)}><Card style={{ width: 600, height: 150, textAlign: 'center' }}><Label>B</Label><Title size={52}>断られる</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={84} color={GREEN}>A　開く</Title>
      <Pop d={at(0.15)}><Req title="直した後 × 社内の人が 余計なヘッダを付けた（記録）" c={SO.junk} at={at} from={0.2} color={GREEN} okIsGood /></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="受付の伝票" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab57_forwarded_ip" />,
  code: Code,
  normal: Normal,
  forged: Forged,
  direct: Direct,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab57_forwarded_ip" at={useAt()} />,
};
