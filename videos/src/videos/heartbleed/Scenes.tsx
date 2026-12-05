import { useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab30.json';

type Run = { bytes: number; text: string };
type Key = 'normal' | 'leak' | 'max' | 'quiz';
type Side = Record<Key, Run>;
const EX = REC.exercise as Side;
const SO = REC.solution as Side;
const CASES = REC.cases as Record<Key, { payload: string; length: number }>;
const SECRET_FROM = 16;
const SECRET_TO = SECRET_FROM + REC.secrets.length;

/** バイト列を、自分の文字（金）・ほかの人のデータ（赤）・空き（灰）で色分けして出す */
const Bytes: React.FC<{ text: string; own: number; size?: number; secretColor?: string }> = ({ text, own, size = 40, secretColor = C.red }) => (
  <div style={{ fontFamily: mono, fontWeight: 800, fontSize: size, wordBreak: 'break-all', lineHeight: 1.35, fontVariantLigatures: 'none' }}>
    {[...text].map((ch, i) => (
      <span key={i} style={{ color: i < own ? C.gold : i >= SECRET_FROM && i < SECRET_TO ? secretColor : C.dim }}>{ch}</span>
    ))}
  </div>
);

/** 送ったもの（記録） */
const SendCard: React.FC<{ k: Key; d?: number; color?: string; width?: number; title?: string }> = ({ k, d = 0, color = C.line, width = 1500, title = '送ったもの' }) => (
  <Pop d={d}>
    <Card color={color} style={{ width, display: 'flex', alignItems: 'center', gap: 50, padding: '16px 36px' }}>
      <Label>{title}</Label>
      <Mono size={48} color={C.gold}>{CASES[k].payload}</Mono>
      <Mono size={40} color={C.dim}>{`（${CASES[k].payload.length} 文字）`}</Mono>
      <div style={{ flex: 1 }} />
      <Label>書いた長さ</Label>
      <Mono size={48} color={CASES[k].length > CASES[k].payload.length ? C.red : C.text}>{CASES[k].length}</Mono>
    </Card>
  </Pop>
);

/** 返ってきたもの（記録） */
const Reply: React.FC<{ run: Run; own: number; d?: number; color?: string; width?: number; size?: number }> = ({ run, own, d = 0, color = C.line, width = 1500, size = 40 }) => (
  <Pop d={d}>
    <Card color={color} style={{ width }}>
      <Label>{`返ってきたもの（${run.bytes} バイト）`}</Label>
      {run.bytes === 0 ? <Mono size={size} color={GREEN}>なし（捨てた）</Mono> : <Bytes text={run.text} own={own} size={size} />}
    </Card>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <SendCard k="leak" color={C.red} />
      <Arrow d={at(0.25)} down />
      <div style={{ transform: `translateX(${shake(f, at(0.45), 14, 14)}px)` }}>
        <Reply run={EX.leak} own={4} d={at(0.35)} color={C.red} size={44} />
      </div>
      <Pop d={at(0.6)}><Mono size={30} color={C.dim}>手元の Lab30・直す前のハートビート・作り物のデータ</Mono></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Sticker>事件編</Sticker></Pop>
      <Title size={130}>Heartbleed</Title>
      <Pop d={at(0.2)}><Title size={52} color={C.dim}>OpenSSL の メモリの読みすぎ</Title></Pop>
      <Pop d={at(0.45)}><Mono size={56} color={C.gold}>CVE-2014-0160</Mono></Pop>
    </Center>
  );
};

const Soft = () => {
  const at = useAt();
  return (
    <Center row gap={36}>
      <Pop><Card style={{ width: 360, textAlign: 'center' }}><div style={{ fontSize: 100 }}>💻</div><Title size={44}>ブラウザ</Title></Card></Pop>
      <Arrow d={at(0.2)} />
      <Pop d={at(0.25)}><Card color={C.fire} style={{ width: 600, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🔒</div><Title size={52}>OpenSSL</Title><Title size={34} color={C.dim}>https の暗号通信を作る部品</Title></Card></Pop>
      <Arrow d={at(0.45)} />
      <Pop d={at(0.5)}><Card style={{ width: 420, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🖥️</div><Title size={40}>Web サーバー</Title><Title size={40}>メールサーバー</Title></Card></Pop>
    </Center>
  );
};

const Heart = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Label>ハートビート（生存確認）</Label></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop d={at(0.1)}><Card style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 90 }}>💻</div><Title size={44}>「生きてる？」</Title><Mono size={44} color={C.gold}>BIRD</Mono></Card></Pop>
        <Arrow d={at(0.3)} />
        <Pop d={at(0.35)}><Card color={C.fire} style={{ width: 340, textAlign: 'center' }}><div style={{ fontSize: 90 }}>💓</div><Title size={44}>サーバー</Title></Card></Pop>
        <Arrow d={at(0.55)} />
        <Pop d={at(0.6)}><Card color={GREEN} style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 90 }}>💻</div><Title size={44}>同じ文字が返る</Title><Mono size={44} color={C.gold}>BIRD</Mono></Card></Pop>
      </div>
    </Center>
  );
};

const DateScene = () => {
  const at = useAt();
  const rows: [string, string][] = [
    ['2014-04-07', 'OpenSSL が公表'],
    ['2014-04-07', 'NVD で公開'],
  ];
  return (
    <Center gap={30}>
      {rows.map(([d, t], i) => (
        <Pop key={t} d={at(0.05 + i * 0.3)}>
          <Card style={{ width: 1300, display: 'flex', gap: 50, alignItems: 'center', padding: '18px 40px' }}>
            <Mono size={64} color={C.gold}>{d}</Mono>
            <Title size={56}>{t}</Title>
          </Card>
        </Pop>
      ))}
      <Pop d={at(0.6)}><Mono size={70} color={C.gold}>CVE-2014-0160</Mono></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <CvssCard score="7.5" sev="High" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログインなしで'], ['C:H', 'メモリの中身が漏れる']]} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 300, display: 'flex', justifyContent: 'center' }}>
        <Pop d={at(0.7)}><Title size={44} color={C.red}>NVD の説明：秘密鍵まで読めた</Title></Pop>
      </div>
    </div>
  );
};

const Kev = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card color={C.red} style={{ width: 1500, textAlign: 'center' }}><Label>CISA（アメリカの政府機関）</Label><Title size={52}>悪用が確認された脆弱性のリスト</Title><Title size={52} color={C.red}>2022-05-04 に追加</Title></Card></Pop>
    </Center>
  );
};

/** 復唱係のメモ帳 */
const Notepad: React.FC<{ word: string; read: number; d?: number; hot?: boolean }> = ({ word, read, d = 0, hot }) => {
  const rest = '・・・・・・090-XXXX-1234 合言葉：うみ・・・';
  const all = word + rest;
  return (
    <Pop d={d}>
      <Card color={hot ? C.red : C.line} style={{ width: 1500 }}>
        <Label>📒 係のメモ帳</Label>
        <div style={{ fontFamily: sans, fontSize: 50, fontWeight: 900, letterSpacing: 2 }}>
          {[...all].map((ch, i) => (
            <span key={i} style={{ color: i < word.length ? C.gold : i < read ? C.red : C.dim, borderBottom: i < read ? `4px solid ${i < word.length ? C.gold : C.red}` : 'none' }}>{ch}</span>
          ))}
        </div>
      </Card>
    </Pop>
  );
};

const Echo1 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 1100, textAlign: 'center' }}><div style={{ fontSize: 80 }}>📞</div><Title size={52}>「鳥。<span style={{ color: C.gold }}>1 文字</span>で返して」</Title></Card></Pop>
      <Arrow d={at(0.3)} down />
      <Notepad word="鳥" read={1} d={at(0.35)} />
      <Pop d={at(0.6)}><Title size={44} color={C.dim}>🧑‍💼 係は 言われた文字数だけ読み上げる → 「鳥」</Title></Pop>
    </Center>
  );
};

const Echo2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card color={C.red} style={{ width: 1100, textAlign: 'center' }}><div style={{ fontSize: 80 }}>📞</div><Title size={52}>「鳥。<span style={{ color: C.red }}>60 文字</span>で返して」</Title></Card></Pop>
      <Arrow d={at(0.3)} down />
      <Notepad word="鳥" read={40} d={at(0.35)} hot />
      <Pop d={at(0.6)}><Title size={44} color={C.red}>言葉は 1 文字なのに 60 文字読み上げる</Title></Pop>
    </Center>
  );
};

const Echo3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 560, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🧑‍💼</div><Title size={42}>メモ帳の続きを</Title><Title size={42}>そのまま読む</Title></Card></Pop>
      <Arrow d={at(0.3)} />
      <div style={{ transform: `translateX(${shake(f, at(0.45), 12, 12)}px)` }}>
        <Pop d={at(0.35)}><Card color={C.red} style={{ width: 800, textAlign: 'center' }}><div style={{ fontSize: 90 }}>📢</div><Title size={46} color={C.red}>前の客の電話番号</Title><Title size={46} color={C.red}>合言葉まで</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['📒 メモ帳', 'サーバーのメモリ', 'ほかの人のデータも並んでいる'],
    ['🗣️ 言葉', 'ハートビートで送る文字', 'payload'],
    ['🔢 何文字で', '相手が書いてくる長さ', 'length（最大 65535）'],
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
      <Pop><Card style={{ width: 560, textAlign: 'center' }}><Title size={46}>相手が書いた長さ</Title><Mono size={60} color={C.red}>60</Mono></Card></Pop>
      <Pop d={at(0.25)}><Title size={60} color={C.red}>≠</Title></Pop>
      <Pop d={at(0.3)}><Card style={{ width: 560, textAlign: 'center' }}><Title size={46}>実際に届いた長さ</Title><Mono size={60} color={C.gold}>4</Mono></Card></Pop>
      <Pop d={at(0.55)}><Card color={C.red} style={{ width: 380, textAlign: 'center' }}><Title size={46} color={C.red}>比べずに</Title><Title size={46} color={C.red}>信じた</Title></Card></Pop>
    </Center>
  );
};

const Lab = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 660, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🐍</div><Title size={44}>小さなハートビート</Title><Mono size={28} color={C.dim}>labs/lab30_heartbeat_overread</Mono></Card></Pop>
      <Pop d={at(0.35)}><Card color={GREEN} style={{ width: 660, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🧪</div><Title size={44}>メモリは 96 バイト</Title><Title size={36} color={C.dim}>中のパスワードは作り物</Title></Card></Pop>
    </Center>
  );
};

const Memory = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 1700 }}>
        <Label>Lab30 のメモリ（96 バイト・記録）</Label>
        <Bytes text={REC.memory} own={0} size={44} />
      </Card></Pop>
      <div style={{ display: 'flex', gap: 30 }}>
        <Pop d={at(0.3)}><Card style={{ width: 640, textAlign: 'center' }}><Title size={40}>先頭 16 バイト</Title><Title size={34} color={C.dim}>届いた文字を置く場所</Title></Card></Pop>
        <Pop d={at(0.55)}><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><Title size={40} color={C.red}>その後ろ</Title><Title size={34} color={C.dim}>ほかの人のセッション・パスワード</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [13], at: at(0.05) }, { lines: [14, 15], at: at(0.4) }]} fontSize={30} width={1840} />
    </Center>
  );
};

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <SendCard k="normal" title="ふつうに送る" />
      <Arrow d={at(0.2)} down />
      <Reply run={EX.normal} own={4} d={at(0.3)} size={56} />
    </Center>
  );
};

const Leak = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <SendCard k="leak" title="長さを 60 に" color={C.red} />
      <Arrow d={at(0.2)} down />
      <div style={{ transform: `translateX(${shake(f, at(0.45), 12, 12)}px)` }}>
        <Reply run={EX.leak} own={4} d={at(0.35)} color={C.red} size={44} />
      </div>
    </Center>
  );
};

const Max = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <SendCard k="max" title="長さの欄の最大" color={C.red} width={1700} />
      <Reply run={EX.max} own={1} d={at(0.25)} color={C.red} size={40} width={1700} />
      <Pop d={at(0.6)}><Title size={44} color={C.dim}>Lab のメモリは端まで全部 ・ 本物は 1 回に約 64 KB</Title></Pop>
    </Center>
  );
};

const Echo4 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 1100, textAlign: 'center' }}><div style={{ fontSize: 80 }}>📞</div><Title size={52}>「鳥。60 文字で返して」</Title></Card></Pop>
      <Arrow d={at(0.25)} down />
      <Pop d={at(0.3)}><Card color={GREEN} style={{ width: 1400, textAlign: 'center' }}><div style={{ fontSize: 80 }}>🧑‍💼</div><Title size={48}>言葉は 1 文字。60 のほうが長い</Title><Title size={52} color={GREEN}>→ 何も読み上げない</Title></Card></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.FIX} highlight={[13, 14, 15]} at={at(0.2)} fontSize={30} width={1840} />
      <Pop d={at(0.55)}><Title size={46} color={C.dim}>書いた長さ ＞ 届いた長さ なら 返さずに捨てる</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const rows: [string, Key][] = [
    ['ふつう', 'normal'],
    ['攻撃 1', 'leak'],
    ['攻撃 2', 'max'],
  ];
  return (
    <Center gap={22}>
      <Pop><Label>直した後（記録）</Label></Pop>
      {rows.map(([t, k], i) => (
        <Pop key={t} d={at(0.05 + i * 0.22)}>
          <Card color={i === 0 ? C.line : GREEN} style={{ width: 1600, display: 'flex', alignItems: 'center', gap: 30, padding: '16px 30px' }}>
            <div style={{ width: 200 }}><Title size={38}>{t}</Title></div>
            <div style={{ flex: 1 }}><Mono size={36} color={C.gold}>{`${CASES[k].payload} ・ 長さ ${CASES[k].length}`}</Mono></div>
            <div style={{ width: 520, textAlign: 'right' }}>
              <Mono size={36} color={i === 0 ? C.text : GREEN}>{SO[k].bytes ? `${SO[k].text}（${SO[k].bytes} バイト）` : '0 バイト'}</Mono>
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
      <Pop><Label>本物の OpenSSL（NVD と OpenSSL の告知より）</Label></Pop>
      <Pop d={at(0.1)}><Card style={{ width: 1400, textAlign: 'center' }}><Title size={42}>弱点があった版</Title><Mono size={44} color={C.red}>1.0.1 〜 1.0.1f</Mono><div style={{ height: 16 }} /><Title size={42}>直った版</Title><Mono size={44} color={GREEN}>1.0.1g</Mono></Card></Pop>
      <Pop d={at(0.55)}><Title size={60} color={GREEN}>使う側は すぐに修正版に更新する</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const items = ['秘密鍵が読まれたかもしれない → 証明書を作り直す', 'パスワード・セッションも変えてもらう'];
  return (
    <Center gap={26}>
      <Pop><Label>更新の後に</Label></Pop>
      {items.map((t, i) => (
        <Pop key={t} d={at(0.1 + i * 0.35)}><Card color={C.gold} style={{ width: 1500, textAlign: 'center', padding: '18px 30px' }}><Title size={50}>{t}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={60} color={C.red}>相手が書いてきた長さを 信じない</Title></Pop>
      <Pop d={at(0.3)}><Title size={60} color={GREEN}>届いた長さと比べてから使う</Title></Pop>
      <Pop d={at(0.6)}><Title size={60} color={GREEN}>部品の弱点は 更新で直す</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CVE-2014-0160', 'Heartbleed（OpenSSL のハートビート）'],
        ['CWE-125', '範囲外の読み取り（NVD の分類）'],
        ['OWASP Top 10:2025', 'A03 Software Supply Chain Failures'],
        ['ASVS V1.4.1・V15.2.1', 'メモリの範囲を確かめる ・ 部品を期限内に更新'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Sticker>QUIZ</Sticker>
      <SendCard k="quiz" title="直す前のハートビートに" width={1400} />
      <Pop d={at(0.5)}><Title size={70}>何が返ってくる？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Title size={64} color={C.red}>30 バイト。ほかの人のセッションが途中まで</Title>
      <Reply run={EX.quiz} own={2} d={at(0.15)} color={C.red} size={52} width={1400} />
      <Pop d={at(0.45)}><Card color={GREEN} style={{ width: 1400 }}><Label>直した後（記録）</Label><Mono size={44} color={GREEN}>{`${SO.quiz.bytes} バイト`}</Mono></Card></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="どんなソフトで 何が起きたか" />,
  soft: Soft,
  heart: Heart,
  date: DateScene,
  cvss: Cvss,
  kev: Kev,
  ch2: () => <ChapterCard no="2" title="電話の復唱係で考える" />,
  echo1: Echo1,
  echo2: Echo2,
  echo3: Echo3,
  map: Map,
  core: Core,
  ch3: () => <ChapterCard no="3" title="手元で再現する" sub="labs/lab30_heartbeat_overread" />,
  lab: Lab,
  memory: Memory,
  code: Code,
  normal: Normal,
  leak: Leak,
  max: Max,
  ch4: () => <ChapterCard no="4" title="どう直すか" />,
  echo4: Echo4,
  fix: Fix,
  fixRec: FixRec,
  real: Real,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab30_heartbeat_overread" at={useAt()} />,
};
