import { useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab39.json';

type Run = { bytes: number; wanted: number; text: string };
type Key = 'normal' | 'leak' | 'quiz';
type Side = Record<Key, Run> & { stolen: string | null; whoami: string | null; beforeKill: string | null; afterKill: string | null };
const EX = REC.exercise as Side;
const SO = REC.solution as Side;
const CASES = REC.cases as Record<Key, { host: string; hostLen: number }>;
const BUF = REC.buf;
const OTHERS_TO = BUF + REC.others.length;
const TOKEN = REC.others.match(/token=([0-9a-f]+)/)![1];
const hostShort = (k: Key) => (CASES[k].hostLen > 20 ? `A × ${CASES[k].hostLen}` : CASES[k].host);

/** バイト列を、組み立てた返事（金）・ほかの人のセッション（赤）・空き（灰）で色分けして出す */
const Bytes: React.FC<{ text: string; size?: number; per?: number }> = ({ text, size = 40, per }) => {
  const cell = (ch: string, i: number) => (
    <span key={i} style={{ color: i < BUF && ch !== '.' ? C.gold : i >= BUF && i < OTHERS_TO ? C.red : C.dim, borderLeft: i === BUF ? `4px solid ${C.fire}` : 'none' }}>{ch}</span>
  );
  const chars = [...text];
  const rows = per ? Array.from({ length: Math.ceil(chars.length / per) }, (_, r) => chars.slice(r * per, (r + 1) * per).map((ch, j) => cell(ch, r * per + j))) : [chars.map(cell)];
  return (
    <div style={{ fontFamily: mono, fontWeight: 800, fontSize: size, wordBreak: 'break-all', lineHeight: 1.35, fontVariantLigatures: 'none' }}>
      {rows.map((r, i) => <div key={i}>{r}</div>)}
    </div>
  );
};

/** 送ったもの（記録） */
const SendCard: React.FC<{ k: Key; d?: number; color?: string; width?: number; title?: string }> = ({ k, d = 0, color = C.line, width = 1600, title = '送った Host ヘッダ' }) => (
  <Pop d={d}>
    <Card color={color} style={{ width, display: 'flex', alignItems: 'center', gap: 40, padding: '16px 36px' }}>
      <Label>{title}</Label>
      <Mono size={46} color={C.gold}>{hostShort(k)}</Mono>
      <div style={{ flex: 1 }} />
      <Label>書けたはずの長さ</Label>
      <Mono size={46} color={EX[k].wanted > BUF ? C.red : C.text}>{`${EX[k].wanted} バイト`}</Mono>
    </Card>
  </Pop>
);

/** 返ってきたもの（記録） */
const Reply: React.FC<{ run: Run; d?: number; color?: string; width?: number; size?: number }> = ({ run, d = 0, color = C.line, width = 1600, size = 40 }) => (
  <Pop d={d}>
    <Card color={color} style={{ width }}>
      <Label>{`返ってきたもの（${run.bytes} バイト）`}</Label>
      {run.bytes === 0 ? <Mono size={size} color={GREEN}>なし（送らなかった）</Mono> : <Bytes text={run.text} size={size} />}
    </Card>
  </Pop>
);

/** トークンだけで「誰？」と聞いた記録 */
const WhoCard: React.FC<{ who: string | null; d?: number; title: string; width?: number }> = ({ who, d = 0, title, width = 1500 }) => (
  <Pop d={d}>
    <Card color={who ? C.red : GREEN} style={{ width, display: 'flex', alignItems: 'center', gap: 36, padding: '18px 36px' }}>
      <div style={{ flex: 1 }}><Title size={40}>{title}</Title></div>
      <Mono size={52} color={who ? C.red : GREEN}>{who ? `→ ${who}` : '→ None（誰でもない）'}</Mono>
    </Card>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <SendCard k="leak" color={C.red} />
      <Arrow d={at(0.2)} down />
      <div style={{ transform: `translateX(${shake(f, at(0.45), 14, 14)}px)` }}>
        <Reply run={EX.leak} d={at(0.3)} color={C.red} size={42} />
      </div>
      <Pop d={at(0.6)}><Mono size={30} color={C.dim}>手元の Lab39・直す前の道・作り物のトークン</Mono></Pop>
    </Center>
  );
};

const Hook2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 1500, display: 'flex', alignItems: 'center', gap: 36, padding: '18px 36px' }}><Label>漏れたトークンだけを送る</Label><Mono size={52} color={C.gold}>{`token=${EX.stolen}`}</Mono></Card></Pop>
      <Arrow d={at(0.2)} down />
      <WhoCard who={EX.whoami} d={at(0.25)} title="誰としてログイン中？（記録）" />
      <Pop d={at(0.55)}><Title size={50} color={C.red}>🔑 パスワード ✕ ・ 📱 二段階認証 ✕</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Sticker>事件編</Sticker></Pop>
      <Title size={130}>Citrix Bleed</Title>
      <Pop d={at(0.2)}><Title size={52} color={C.dim}>VPN の入口の機器から セッションが漏れる</Title></Pop>
      <Pop d={at(0.45)}><Mono size={56} color={C.gold}>CVE-2023-4966</Mono></Pop>
    </Center>
  );
};

const Soft = () => {
  const at = useAt();
  return (
    <Center row gap={36}>
      <Pop><Card style={{ width: 380, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🏠</div><Title size={44}>社外の PC</Title></Card></Pop>
      <Arrow d={at(0.2)} />
      <Pop d={at(0.25)}><Card color={C.fire} style={{ width: 640, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🚪</div><Title size={48}>NetScaler</Title><Title size={40}>ADC ・ Gateway</Title><Title size={32} color={C.dim}>VPN・ログインの入口</Title></Card></Pop>
      <Arrow d={at(0.45)} />
      <Pop d={at(0.5)}><Card style={{ width: 380, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🏢</div><Title size={44}>社内の仕組み</Title></Card></Pop>
    </Center>
  );
};

const DateScene = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 1300, display: 'flex', gap: 50, alignItems: 'center', padding: '18px 40px' }}><Mono size={64} color={C.gold}>2023-10-10</Mono><Title size={56}>Citrix が公表</Title></Card></Pop>
      <Pop d={at(0.25)}><Mono size={40} color={C.dim}>告知 CTX579459 ・ 同じ日に NVD で公開</Mono></Pop>
      <Pop d={at(0.55)}><Mono size={70} color={C.gold}>CVE-2023-4966</Mono></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <CvssCard score="7.5" sev="High" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログインなしで'], ['C:H', '機密情報が漏れる']]} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 280, display: 'flex', justifyContent: 'center' }}>
        <Pop d={at(0.25)}><Title size={48} color={C.red}>Citrix 自身の評価（CVSS 3.1）は 9.4 Critical</Title></Pop>
      </div>
    </div>
  );
};

const Kev = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card color={C.red} style={{ width: 1500, textAlign: 'center' }}><Label>CISA（アメリカの政府機関）</Label><Title size={52}>悪用が確認された脆弱性のリスト</Title><Title size={52} color={C.red}>2023-10-18 に追加</Title></Card></Pop>
      <Pop d={at(0.4)}><Title size={46} color={C.dim}>公表から 8 日後</Title></Pop>
    </Center>
  );
};

/** 受付の伝票（欄は 10 マス、その後ろに前の客の入館カード番号） */
const Slip: React.FC<{ name: string; cut: number; d?: number; hot?: boolean }> = ({ name, cut, d = 0, hot }) => {
  const FIELD = 10;
  const cells = [...name.slice(0, FIELD).padEnd(FIELD, '　')];
  const rest = [...'入館カード：8231・・・・'];
  const all = [...cells, ...rest];
  return (
    <Pop d={d}>
      <Card color={hot ? C.red : C.line} style={{ width: 1600 }}>
        <Label>🧾 受付の伝票（名前の欄は 10 マス）</Label>
        <div style={{ display: 'flex', fontFamily: sans, fontSize: 52, fontWeight: 900 }}>
          {all.map((ch, i) => (
            <span key={i} style={{ width: 66, textAlign: 'center', borderBottom: `6px solid ${i < cut ? (i < FIELD ? C.gold : C.red) : 'transparent'}`, borderRight: i === FIELD - 1 ? `4px solid ${C.fire}` : 'none', color: i < FIELD ? C.gold : i < cut ? C.red : C.dim }}>{ch}</span>
          ))}
        </div>
        <div style={{ marginTop: 10 }}><Mono size={30} color={C.dim}>下線のところまで切って渡す</Mono></div>
      </Card>
    </Pop>
  );
};

const Slip1 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 1100, textAlign: 'center' }}><div style={{ fontSize: 80 }}>🙋</div><Title size={52}>「佐藤 花子です」</Title></Card></Pop>
      <Arrow d={at(0.3)} down />
      <Slip name="佐藤花子" cut={4} d={at(0.35)} />
      <Pop d={at(0.6)}><Title size={44} color={C.dim}>🧑‍💼 名前の文字数（4）だけ切って渡す</Title></Pop>
    </Center>
  );
};

const Slip2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card color={C.red} style={{ width: 1500, textAlign: 'center' }}><div style={{ fontSize: 80 }}>🦹</div><Title size={48}>「あああああああああああああ……（30 文字）」</Title></Card></Pop>
      <Arrow d={at(0.3)} down />
      <Slip name="ああああああああああああああああ" cut={20} d={at(0.35)} hot />
      <Pop d={at(0.6)}><Title size={44} color={C.red}>欄は 10 マス。でも「30 文字だった」と その分切る</Title></Pop>
    </Center>
  );
};

const Slip3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center row gap={40}>
      <div style={{ transform: `translateX(${shake(f, at(0.2), 12, 12)}px)` }}>
        <Pop><Card color={C.red} style={{ width: 700, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🎫</div><Title size={46} color={C.red}>前の客の</Title><Title size={46} color={C.red}>入館カードの番号</Title></Card></Pop>
      </div>
      <Arrow d={at(0.45)} />
      <Pop d={at(0.5)}><Card color={C.red} style={{ width: 700, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🚶</div><Title size={46}>受付を通らずに</Title><Title size={46}>その客として入館</Title></Card></Pop>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🧾 伝票の欄', '返事を組み立てるメモリ', 'Lab39 では 48 バイト'],
    ['🙋 名前', 'Host ヘッダ', '送る側が好きな長さにできる'],
    ['🔢 何文字だったか', 'snprintf が返す数', '書けたはずの長さ'],
    ['🎫 入館カード', 'セッションのトークン', 'ログイン中の印'],
  ];
  return (
    <Center gap={18}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at(0.03 + i * 0.2)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1600 }}>
            <Card style={{ width: 520, padding: '14px 28px' }}><Title size={40}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '10px 28px' }}>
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
    <Center row gap={40}>
      <Pop><Card style={{ width: 560, textAlign: 'center' }}><Title size={44}>実際に書けた長さ</Title><Mono size={60} color={C.gold}>{BUF}</Mono></Card></Pop>
      <Pop d={at(0.25)}><Title size={60} color={C.red}>≠</Title></Pop>
      <Pop d={at(0.3)}><Card style={{ width: 560, textAlign: 'center' }}><Title size={44}>書けたはずの長さ</Title><Mono size={60} color={C.red}>{EX.leak.wanted}</Mono></Card></Pop>
      <Pop d={at(0.55)}><Card color={C.red} style={{ width: 400, textAlign: 'center' }}><Title size={44} color={C.red}>こちらで</Title><Title size={44} color={C.red}>送る量を決めた</Title></Card></Pop>
    </Center>
  );
};

const Memory = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 1700 }}>
        <Label>{`Lab39 のメモリ（${REC.memory.length} バイト・記録）`}</Label>
        <Bytes text={REC.memory} size={42} per={48} />
      </Card></Pop>
      <div style={{ display: 'flex', gap: 30 }}>
        <Pop d={at(0.3)}><Card style={{ width: 660, textAlign: 'center' }}><Title size={40}>{`先頭 ${BUF} バイト`}</Title><Title size={34} color={C.dim}>返事を組み立てる場所</Title></Card></Pop>
        <Pop d={at(0.55)}><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><Title size={40} color={C.red}>その後ろ</Title><Title size={34} color={C.dim}>ほかの人のトークン（作り物）</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Format = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FORMAT} steps={[{ lines: [15, 16], at: at(0.05) }, { lines: [17], at: at(0.5) }]} fontSize={32} width={1840} />
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [22], at: at(0.05) }, { lines: [23, 24, 25], at: at(0.45) }]} fontSize={32} width={1840} />
    </Center>
  );
};

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <SendCard k="normal" title="ふつうの Host" />
      <Arrow d={at(0.2)} down />
      <Reply run={EX.normal} d={at(0.3)} size={50} />
    </Center>
  );
};

const Leak = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <SendCard k="leak" title="長い Host" color={C.red} />
      <Arrow d={at(0.2)} down />
      <div style={{ transform: `translateX(${shake(f, at(0.45), 12, 12)}px)` }}>
        <Reply run={EX.leak} d={at(0.3)} color={C.red} size={42} />
      </div>
    </Center>
  );
};

const Whoami = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.WHOAMI} highlight={[30]} at={at(0.05)} fontSize={30} width={1840} />
      <WhoCard who={EX.whoami} d={at(0.35)} title={`漏れた ${TOKEN} だけを送る（記録）`} width={1700} />
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.FIX} highlight={[24, 25, 26]} at={at(0.2)} fontSize={32} width={1840} />
      <Pop d={at(0.55)}><Title size={46} color={C.dim}>{`書けたはずの長さ ＞ ${BUF} バイト なら 送らない`}</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const rows: [string, Key][] = [
    ['ふつう', 'normal'],
    ['攻撃', 'leak'],
  ];
  return (
    <Center gap={24}>
      <Pop><Label>直した後（記録）</Label></Pop>
      {rows.map(([t, k], i) => (
        <Pop key={t} d={at(0.05 + i * 0.3)}>
          <Card color={i === 0 ? C.line : GREEN} style={{ width: 1700, display: 'flex', alignItems: 'center', gap: 30, padding: '16px 30px' }}>
            <div style={{ width: 180 }}><Title size={40}>{t}</Title></div>
            <div style={{ width: 360 }}><Mono size={36} color={C.gold}>{hostShort(k)}</Mono></div>
            <div style={{ flex: 1, textAlign: 'right' }}>
              <Mono size={30} color={i === 0 ? C.text : GREEN}>{SO[k].bytes ? `${SO[k].text}（${SO[k].bytes} バイト）` : '0 バイト（送らなかった）'}</Mono>
            </div>
          </Card>
        </Pop>
      ))}
    </Center>
  );
};

const Stolen = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={56}>直す前に盗まれていた トークン</Title></Pop>
      <Pop d={at(0.15)}><Mono size={52} color={C.gold}>{`token=${TOKEN}`}</Mono></Pop>
      <WhoCard who={SO.beforeKill} d={at(0.35)} title="直した版で、更新しただけ（記録）" />
      <Pop d={at(0.6)}><Title size={46} color={C.red}>更新では 漏れたトークンは消えない</Title></Pop>
    </Center>
  );
};

const Kill = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <CodePanel snippet={K.KILL} highlight={[37, 38]} at={at(0.05)} fontSize={32} width={1840} />
      <WhoCard who={SO.afterKill} d={at(0.45)} title="全部切った後に 同じトークンで（記録）" width={1700} />
      <Pop d={at(0.65)}><Mono size={30} color={C.dim}>本物：修正版に更新 → 残っているセッションをすべて切る（Citrix の案内）</Mono></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={58} color={C.red}>書けたはずの長さで 送る量を決めない</Title></Pop>
      <Pop d={at(0.3)}><Title size={58} color={GREEN}>実際に書けた長さだけ送る</Title></Pop>
      <Pop d={at(0.6)}><Title size={58} color={GREEN}>更新の後に セッションを全部切る</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CVE-2023-4966', 'Citrix Bleed（NetScaler ADC・Gateway）'],
        ['CWE-119', 'メモリの範囲外の操作（Citrix の分類）'],
        ['OWASP Top 10:2025', 'A03 Software Supply Chain Failures'],
        ['ASVS V1.4.1・V7.4.1・V15.2.1', 'メモリの範囲 ・ セッションを切る ・ 更新'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Sticker>QUIZ</Sticker>
      <Pop><Card style={{ width: 1400, display: 'flex', alignItems: 'center', gap: 40, padding: '18px 36px' }}><Label>直す前の道に送る Host</Label><Mono size={52} color={C.gold}>{hostShort('quiz')}</Mono></Card></Pop>
      <Pop d={at(0.25)}><Mono size={36} color={C.dim}>{`返事を組み立てる場所は ${BUF} バイト`}</Mono></Pop>
      <Pop d={at(0.5)}><Title size={70}>何バイト返ってくる？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Title size={62} color={C.red}>{`${EX.quiz.bytes} バイト。トークンの頭 ${EX.quiz.bytes - BUF} バイトが漏れる`}</Title>
      <Reply run={EX.quiz} d={at(0.15)} color={C.red} size={46} width={1500} />
      <Pop d={at(0.45)}><Card color={GREEN} style={{ width: 1500 }}><Label>直した後（記録）</Label><Mono size={44} color={GREEN}>{`${SO.quiz.bytes} バイト`}</Mono></Card></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  hook2: Hook2,
  what: What,
  ch1: () => <ChapterCard no="1" title="どんなソフトで 何が起きたか" />,
  soft: Soft,
  date: DateScene,
  cvss: Cvss,
  kev: Kev,
  ch2: () => <ChapterCard no="2" title="受付の伝票で考える" />,
  slip1: Slip1,
  slip2: Slip2,
  slip3: Slip3,
  map: Map,
  core: Core,
  ch3: () => <ChapterCard no="3" title="手元で再現する" sub="labs/lab39_session_token_leak" />,
  memory: Memory,
  format: Format,
  code: Code,
  normal: Normal,
  leak: Leak,
  whoami: Whoami,
  ch4: () => <ChapterCard no="4" title="どう直すか" />,
  fix: Fix,
  fixRec: FixRec,
  stolen: Stolen,
  kill: Kill,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab39_session_token_leak" at={useAt()} />,
};
