import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab61.json';

const EX = REC.exercise;
const SO = REC.solution;
type Key = 'real' | 'self' | 'other';
type Pay = { ok: boolean; message: string; received: string[]; wire_bytes: number; wire_has_card: boolean };

const WHO: Record<Key, string> = { real: '🏦 正しい決済会社', self: '🕵️ 手作りの証明書', other: '🎭 別の会社の証明書' };

/** 1 つの相手に支払いをつないだ記録：相手の証明書と、相手が読めた文 */
const PayRow: React.FC<{ k: Key; r: Pay; d: number }> = ({ k, r, d }) => {
  const c = REC.certs[k];
  const fake = k !== 'real';
  const bad = fake && r.received.length > 0;
  const color = bad ? C.red : GREEN;
  const certLine = (label: string, value: string, wrong: boolean) => (
    <div style={{ display: 'flex', gap: 14, alignItems: 'baseline' }}>
      <span style={{ fontFamily: sans, fontWeight: 500, fontSize: 26, color: C.dim, width: 84 }}>{label}</span>
      <Mono size={30} color={wrong ? C.gold : C.text}>{value}</Mono>
    </div>
  );
  return (
    <Pop d={d}>
      <Card color={bad ? C.red : C.line} style={{ width: 1740, padding: '18px 32px', display: 'flex', alignItems: 'center', gap: 28 }}>
        <div style={{ width: 430, flexShrink: 0, fontFamily: sans, fontWeight: 900, fontSize: 38, color: C.text }}>{WHO[k]}</div>
        <div style={{ width: 360, flexShrink: 0 }}>
          {certLine('名前', c.name, k === 'other')}
          {certLine('発行元', c.issuer, k === 'self')}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 26, color: C.dim }}>{r.ok ? '相手が読めた文' : 'つなぐ前に止めた'}</div>
          <div style={{ fontFamily: mono, fontWeight: 800, fontSize: r.ok ? 34 : 28, lineHeight: 1.35, color }}>{r.ok ? r.received[0] : r.message}</div>
        </div>
      </Card>
    </Pop>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={54}>お店が 偽物の決済会社につないだ（記録）</Title></Pop>
      <PayRow k="self" r={EX.self} d={at(0.06)} />
      <Pop d={at(0.35)}><Title size={44} color={C.dim}>通信は 暗号化されていた</Title></Pop>
      <Pop d={at(0.6)}><Title size={58} color={C.red}>それでも カード番号が読まれた</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={76}>証明書を確かめない</Title>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop d={at(0.35)}><Card color={GREEN} style={{ width: 680, textAlign: 'center' }}><Title size={46} color={GREEN}>暗号は 破られていない</Title><Title size={34} color={C.dim}>途中では 読めない</Title></Card></Pop>
        <Pop d={at(0.6)}><Card color={C.red} style={{ width: 680, textAlign: 'center' }}><Title size={46} color={C.red}>相手が 違っていた</Title><Title size={34} color={C.dim}>着いた先で 読める</Title></Card></Pop>
      </div>
      <Pop d={at(0.2)}><Sticker>CWE-295</Sticker></Pop>
    </Center>
  );
};

/** 社員証。handmade は手作り */
const Badge: React.FC<{ d: number; issuer: string; name: string; handmade?: boolean; marks?: [number, number] }> = ({ d, issuer, name, handmade, marks }) => {
  const row = (label: string, value: string, m?: number) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
      <div>
        <div style={{ fontSize: 26, color: '#78716c' }}>{label}</div>
        <div style={{ fontSize: 38 }}>{value}</div>
      </div>
      {m !== undefined && <Pop d={m}><div style={{ fontSize: 46 }}>✅</div></Pop>}
    </div>
  );
  return (
    <Pop d={d}>
      <div style={{ background: '#fffbeb', borderRadius: 16, border: handmade ? '6px dashed #dc2626' : '6px solid #1d4ed8', padding: '20px 32px', width: 440, boxShadow: '0 24px 60px #0008', fontFamily: sans, fontWeight: 900, color: '#1c1917', lineHeight: 1.4 }}>
        <div style={{ fontSize: 30, color: handmade ? '#dc2626' : '#1d4ed8' }}>{handmade ? '社員証（手作り）' : '社員証'}</div>
        {row('会社の名前', name, marks?.[1])}
        {row('出したところ', issuer, marks?.[0])}
      </div>
    </Pop>
  );
};

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
        <Actor icon="🏪" name="お店" />
        <Arrow d={at(0.4)} />
        <Actor icon="💼" name="鍵のかかるカバン" d={at(0.35)} />
        <Arrow d={at(0.5)} />
        <Actor icon="🧑‍💼" name="銀行の集金係" d={at(0.08)} />
      </div>
      <Pop d={at(0.65)}><Title size={50} color={GREEN}>道の途中で 中は見られない</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 50 }}>
        <Actor icon="🏪" name="お店" />
        <Actor icon="💼" name="カバンだけ見た" d={at(0.6)} />
        <Arrow d={at(0.8)} />
        <Actor icon="🕵️" name="偽物の集金係" d={at(0.08)} />
        <Badge name="銀行" issuer="自分" handmade d={at(0.28)} />
      </div>
      <Pop d={at(0.5)}><Title size={50} color={C.red}>社員証は 見なかった</Title></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 50 }}>
        <Actor icon="🏪" name="お店" />
        <Arrow d={at(0.05)} />
        <Actor icon="💼" name="途中では開かない" d={at(0.1)} />
        <Arrow d={at(0.4)} />
        <Actor icon="🏚️" name="偽物の家で開いた" d={at(0.45)} />
      </div>
      <Pop d={at(0.7)}><Title size={54} color={C.red}>🔑 鍵を持っているのは 偽物</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['💼 鍵のかかるカバン', 'TLS の暗号化', '途中の人からは 中が見えない'],
    ['🪪 社員証', 'サーバーの証明書', '相手が だれなのかを示す'],
    ['🏢 社員証を出した会社', '認証局', '確かめてから 証明書を出す'],
  ];
  return (
    <Center gap={28}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.36, 0.62][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 600, padding: '24px 28px' }}><Title size={44}>{a}</Title></Card>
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
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [], at: 0 }, { lines: [10], at: at(0.2) }, { lines: [11], at: at(0.38) }, { lines: [12], at: at(0.56) }]} fontSize={30} width={1780} maxLines={11} />
    </Center>
  );
};

/** 通信路の側から見た記録 */
const Wire: React.FC<{ r: Pay; d: number; label: string }> = ({ r, d, label }) => (
  <Pop d={d}>
    <Card style={{ width: 1740, padding: '18px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Title size={36}>{label}</Title>
      <Mono size={34} color={C.dim}>{`${r.wire_bytes} バイト`}</Mono>
      <Title size={36} color={r.wire_has_card ? C.red : GREEN}>{r.wire_has_card ? 'カード番号が そのまま流れた' : 'カード番号は そのまま流れていない'}</Title>
    </Card>
  </Pop>
);

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <Pop><Title size={50}>直す前 × 正しい決済会社（記録）</Title></Pop>
      <PayRow k="real" r={EX.real} d={at(0.06)} />
      <Wire r={EX.real} d={at(0.4)} label="🌐 通信路" />
      <Pop d={at(0.75)}><Title size={46} color={C.dim}>何も おかしく見えない</Title></Pop>
    </Center>
  );
};

const Fake = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50}>直す前 × 横取りした偽物（記録）</Title></Pop>
      <PayRow k="self" r={EX.self} d={at(0.1)} />
      <Pop d={at(0.42)}>
        <Card style={{ textAlign: 'center' }}><Label>お店に返ってきた文</Label><Title size={42}>{EX.self.message}</Title></Card>
      </Pop>
      <Pop d={at(0.65)}><Title size={52} color={C.red}>カード番号は 偽物の手元で読めている</Title></Pop>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Title size={54}>なぜ 気づきにくいのか（記録）</Title></Pop>
      <Wire r={EX.real} d={at(0.04)} label="🏦 正しい相手" />
      <Wire r={EX.self} d={at(0.12)} label="🕵️ 偽物の相手" />
      <Pop d={at(0.42)}>
        <Card style={{ width: 1740, padding: '18px 32px', display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
          <Title size={36}>{`🏦「${EX.real.message}」`}</Title>
          <Title size={36}>{`🕵️「${EX.self.message}」`}</Title>
        </Card>
      </Pop>
      <Pop d={at(0.62)}><Title size={50} color={C.red}>画面も ログも 同じに見える</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Mono size={64} color={C.gold}>CVE-2014-1266</Mono></Pop>
      <Pop d={at(0.2)}><Title size={96}>iOS ／ OS X</Title></Pop>
      <Pop d={at(0.32)}><Title size={44} color={C.fn}>iOS 7.0.6 より前・OS X 10.9.2 より前 など</Title></Pop>
      <Pop d={at(0.55)}><Card color={C.red}><Title size={46} color={C.red}>サーバーが本物かの確認が 途中で飛ばされた</Title></Card></Pop>
    </Center>
  );
};

// Apple が公開しているソースの引用（Security-55471 libsecurity_ssl/lib/sslKeyExchange.c 629〜633 行）
const GOTO: [number, string][] = [
  [629, '    if ((err = SSLHashSHA1.update(&hashCtx, &signedParams)) != 0)'],
  [630, '        goto fail;'],
  [631, '        goto fail;'],
  [632, '    if ((err = SSLHashSHA1.final(&hashCtx, &hashOut)) != 0)'],
  [633, '        goto fail;'],
];

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop>
        <Card style={{ width: 1720, padding: '24px 20px' }}>
          <Label>Apple が公開しているソース：sslKeyExchange.c（引用）</Label>
          {GOTO.map(([no, line]) => (
            <div key={no} style={{ position: 'relative', lineHeight: 1.6 }}>
              {no === 631 && <Pop d={at(0.3)} style={{ position: 'absolute', inset: 0 }}><div style={{ height: '100%', background: '#ff2d5540', borderLeft: `6px solid ${C.red}` }} /></Pop>}
              <span style={{ position: 'relative' }}><Mono size={36} color={C.dim}>{`${no} `}</Mono><Mono size={36} color={no === 631 ? C.red : C.text}>{line}</Mono></span>
            </div>
          ))}
        </Card>
      </Pop>
      <Pop d={at(0.42)}><Title size={46} color={C.red}>2 つ目は if に入っていないので いつも動く</Title></Pop>
      <Pop d={at(0.65)}><Title size={46}>残りの確認を飛ばして 成功として終わる</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="7.4" sev="High" at={at} chips={[['AV:N', 'ネットから'], ['AC:H', '通信の途中に入る必要'], ['C:H / I:H', '読める・書き換わる']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 60 }}>
        <Actor icon="🏪" name="お店" />
        <Actor icon="🔍" name="渡す前に見る" d={at(0.08)} />
        <Badge name="呼んだ銀行" issuer="信じている会社" d={at(0.15)} marks={[at(0.55), at(0.82)]} />
      </div>
      <Pop d={at(0.3)}><Title size={52} color={GREEN}>出したところ と 名前。2 か所とも見る</Title></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [9, 10], at: at(0.45) }]} fontSize={34} width={1780} maxLines={9} />
      <Pop d={at(0.15)}>
        <div style={{ display: 'flex', gap: 60, textDecoration: 'line-through', textDecorationColor: C.red }}>
          <Mono size={34} color={C.dim}>ctx.check_hostname = False</Mono>
          <Mono size={34} color={C.dim}>ctx.verify_mode = ssl.CERT_NONE</Mono>
        </div>
      </Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop><Title size={50} color={GREEN}>直した後 × 同じようにつないだ（記録）</Title></Pop>
      {(['real', 'self', 'other'] as const).map((k, i) => <PayRow key={k} k={k} r={SO[k]} d={at([0.05, 0.18, 0.45][i])} />)}
      <Pop d={at(0.72)}><Title size={42} color={GREEN}>{`偽物に渡ったカード番号：${SO.self.received.length + SO.other.received.length} 件`}</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🏢 テスト環境では 自前の認証局を足す', 'create_default_context(cafile="自前の認証局")', 0.03],
    ['🔎 確認を切る書き方を 検索する', 'CERT_NONE ／ verify=False ／ rejectUnauthorized: false', 0.38],
    ['🧪 偽物の証明書を断るテストを書く', '手作り と 別の会社 の 2 種類で', 0.7],
  ];
  return (
    <Center gap={30}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1700, textAlign: 'center' }}><Title size={48}>{a}</Title><Title size={34} color={C.dim}>{b}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={62} color={C.red}>暗号化は 相手が本物だとは教えてくれない</Title></Pop>
      <Pop d={at(0.55)}><Title size={62} color={GREEN}>証明書のエラーは 切らずに直す</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-295', '証明書の検証が 正しくない'],
        ['OWASP A07:2025', '認証の失敗'],
        ['ASVS V12.3.2', '通信の前に サーバーの証明書を確かめる'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <div style={{ marginTop: -60 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.1)}><Mono size={44} color={C.gold}>ctx.check_hostname = False</Mono></Pop>
      <Pop d={at(0.15)}><Title size={50}>名前の確認だけを 切ったお店</Title></Pop>
      <Pop d={at(0.35)}><Title size={50}>カード番号が 届いてしまうのは？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.52)}><Card style={{ width: 700, height: 176, textAlign: 'center' }}><Label>A</Label><Title size={46}>手作りの証明書</Title></Card></Pop>
        <Pop d={at(0.65)}><Card style={{ width: 700, height: 176, textAlign: 'center' }}><Label>B</Label><Title size={46}>別の会社の 本物の証明書</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Title size={72} color={GREEN}>B　別の会社の 本物の証明書</Title>
      <Pop d={at(0.08)}><Title size={38} color={C.dim}>名前の確認だけを切った記録</Title></Pop>
      <PayRow k="self" r={REC.name_only.self} d={at(0.12)} />
      <PayRow k="other" r={REC.name_only.other} d={at(0.24)} />
      <Pop d={at(0.55)}><Title size={46}>発行元 と 名前 の両方で 相手が分かる</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="売上を取りに来る集金係" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab61_certificate_check" />,
  code: Code,
  normal: Normal,
  fake: Fake,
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
  outro: () => <OutroCard lab="lab61_certificate_check" at={useAt()} />,
};
