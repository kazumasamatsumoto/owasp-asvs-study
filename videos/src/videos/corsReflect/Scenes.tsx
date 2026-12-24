import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab63.json';

const EX = REC.exercise;
const SO = REC.solution;
type Rec = { request: { Origin: string; Cookie: string }; status: number; headers: Record<string, string>; body: string; page_got: string | null };
const ACAO = 'Access-Control-Allow-Origin';

/** 左寄せの値 */
const Val: React.FC<{ size: number; color?: string; children: React.ReactNode }> = ({ size, color = C.text, children }) => (
  <div style={{ fontFamily: sans, fontWeight: 900, fontSize: size, lineHeight: 1.2, color }}>{children}</div>
);

/** 記録の 1 行：左に何か、右にその中身 */
const Line1: React.FC<{ icon: string; what: string; d: number; color?: string; children: React.ReactNode }> = ({ icon, what, d, color = C.line, children }) => (
  <Pop d={d}>
    <Card color={color} style={{ width: 1740, boxSizing: 'border-box', padding: '16px 32px', display: 'flex', alignItems: 'center', gap: 28 }}>
      <div style={{ width: 440, flexShrink: 0, fontFamily: sans, fontWeight: 900, fontSize: 36, color: C.text }}>{icon} {what}</div>
      <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
    </Card>
  </Pop>
);

/** 返事に付いた許可のヘッダ（記録そのまま） */
const Allow: React.FC<{ r: Rec; color: string; size?: number }> = ({ r, color, size = 34 }) =>
  r.headers[ACAO] ? (
    <div>
      <div style={{ fontFamily: mono, fontWeight: 800, fontSize: size * 0.76, color: C.dim }}>{ACAO}:</div>
      <Mono size={size} color={color}>{r.headers[ACAO]}</Mono>
    </div>
  ) : (
    <Val size={size}>許可のヘッダ なし</Val>
  );

/** ページのプログラムが API を 1 回呼んだ記録。bad は、渡ってはいけない相手に渡った */
const FetchRec: React.FC<{ r: Rec; d: number[]; bad?: boolean }> = ({ r, d, bad }) => {
  const color = bad ? C.red : GREEN;
  return (
    <>
      <Line1 icon="📤" what="ブラウザが送った" d={d[0]}>
        <Mono size={34}>Origin: {r.request.Origin}</Mono>
        <br />
        <Mono size={30} color={C.gold}>Cookie: {r.request.Cookie}</Mono>
      </Line1>
      <Line1 icon="📥" what="お店の API の返事" d={d[1]} color={color}><Allow r={r} color={color} /></Line1>
      <Line1 icon="📄" what="ページに渡った" d={d[2]} color={color}>
        <Val size={42} color={color}>{r.page_got ?? 'なし'}</Val>
      </Line1>
    </>
  );
};

/** 見比べ用の 1 行：どのページ／許可のヘッダ／ページに渡ったもの */
const Compact: React.FC<{ icon: string; name: string; r: Rec; d: number; tone: 'good' | 'bad' | 'blocked' }> = ({ icon, name, r, d, tone }) => {
  const color = tone === 'bad' ? C.red : tone === 'good' ? GREEN : C.gold;
  return (
    <Pop d={d}>
      <Card color={color} style={{ width: 1760, boxSizing: 'border-box', padding: '20px 32px', display: 'flex', alignItems: 'center', gap: 28 }}>
        <div style={{ width: 640, flexShrink: 0 }}>
          <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 38, color: C.text }}>{icon} {name}</div>
          <Mono size={26} color={C.dim}>{r.request.Origin}</Mono>
        </div>
        <div style={{ width: 600, flexShrink: 0 }}><Allow r={r} color={color} size={27} /></div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 24, color: C.dim }}>ページに渡った</div>
          <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 30, lineHeight: 1.25, color }}>{r.page_got ?? 'なし'}</div>
        </div>
      </Card>
    </Pop>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={54}>花子さんが 懸賞のページを開いた（記録）</Title></Pop>
      <Pop d={at(0.04)}><Mono size={44} color={C.gold}>🎁 {EX.kensho.request.Origin}</Mono></Pop>
      <Line1 icon="📤" what="裏で呼ばれた先" d={at(0.3)}><Mono size={36}>https://api.shop.example/me</Mono></Line1>
      <Line1 icon="📄" what="懸賞に渡った" d={at(0.55)} color={C.red}><Val size={48} color={C.red}>{EX.kensho.page_got}</Val></Line1>
      <Pop d={at(0.75)}><Title size={54} color={C.red}>別のお店の 会員情報</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={76}>CORS の許可のしすぎ</Title>
      <Pop d={at(0.12)}>
        <Card color={C.red} style={{ textAlign: 'center' }}>
          <Label>お店の返事に付いた 1 行</Label>
          <Mono size={42} color={C.red}>{`${ACAO}: ${EX.kensho.headers[ACAO]}`}</Mono>
        </Card>
      </Pop>
      <Pop d={at(0.35)}><Title size={46}>「このサイトのページに 読ませてよい」</Title></Pop>
      <Pop d={at(0.75)}><Sticker>CWE-942</Sticker></Pop>
    </Center>
  );
};

/** 封筒。to は「渡してよい相手」の欄 */
const Envelope: React.FC<{ d: number; to?: string; toAt?: number; color?: string }> = ({ d, to, toAt = 0, color = C.gold }) => (
  <Pop d={d}>
    <div style={{ width: 460, height: 250, boxSizing: 'border-box', background: '#f5e6c8', borderRadius: 14, border: `8px solid ${color}`, padding: '26px 24px', textAlign: 'center', boxShadow: '0 24px 60px #0008' }}>
      <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 30, color: '#57534e' }}>渡してよい相手</div>
      <div style={{ height: 80, marginTop: 16, borderBottom: '4px solid #a8a29e' }}>
        {to && <Pop d={toAt}><div style={{ fontFamily: sans, fontWeight: 900, fontSize: 52, color: '#1c1917', whiteSpace: 'nowrap' }}>{to}</div></Pop>}
      </div>
    </div>
  </Pop>
);

const Say: React.FC<{ d: number; children: React.ReactNode }> = ({ d, children }) => (
  <Pop d={d}><div style={{ background: C.text, color: '#111', borderRadius: 28, padding: '18px 34px', fontFamily: sans, fontWeight: 900, fontSize: 42, whiteSpace: 'nowrap' }}>{children}</div></Pop>
);

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', gap }}>{children}</div>;

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row>
        <Actor icon="🏃" name="お使い係" d={at(0.02)} />
        <Pop d={at(0.2)}><Card color={C.gold} style={{ textAlign: 'center' }}><div style={{ fontSize: 70 }}>🪪</div><Title size={36} color={C.gold}>花子さんの会員証</Title></Card></Pop>
        <Arrow d={at(0.35)} />
        <Actor icon="🏪" name="お店" d={at(0.4)} />
      </Row>
      <Say d={at(0.68)}>「○○さんに頼まれました」</Say>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row>
        <Actor icon="🏪" name="お店" d={0} />
        <Arrow d={at(0.12)} />
        <Envelope d={at(0.1)} to="お店の画面係" toAt={at(0.22)} color={GREEN} />
        <Arrow d={at(0.5)} />
        <Actor icon="🏃" name="お使い係" d={at(0.45)} />
      </Row>
      <Pop d={at(0.6)}><Title size={50} color={GREEN}>頼んだ人 ＝ 封筒の名前 のときだけ渡す</Title></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Row>
        <Say d={at(0.15)}>「懸賞の店に頼まれました」</Say>
        <Arrow d={at(0.3)} />
        <Envelope d={at(0.05)} to="懸賞の店" toAt={at(0.38)} color={C.red} />
        <Arrow d={at(0.75)} />
        <Actor icon="🎁" name="懸賞の店" d={at(0.6)} size={120} />
      </Row>
      <Pop d={at(0.42)}><Title size={50} color={C.red}>言われた名前を そのまま書いている</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🏃 お使い係', 'ブラウザ', '花子さんの代わりに、取りに行く'],
    ['🪪 会員証', 'Cookie', 'ログイン中の印'],
    ['🗣️ 頼んだ人の名前', 'Origin', 'どのサイトのページから呼ばれたか'],
    ['✉️ 封筒の宛名', ACAO, 'どのサイトに読ませてよいか'],
  ];
  return (
    <Center gap={20}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.2, 0.38, 0.62][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1700 }}>
            <Card style={{ width: 560, padding: '22px 28px' }}><Title size={42}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '10px 28px', textAlign: 'center' }}>
              <Title size={42}>{b}</Title>
              <Title size={30} color={C.gold}>{c}</Title>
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
      <CodePanel snippet={K.CORS} steps={[{ lines: [], at: 0 }, { lines: [10], at: at(0.32) }, { lines: [11], at: at(0.66) }]} fontSize={33} width={1780} />
    </Center>
  );
};

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop><Title size={50}>直す前 × 🏪 お店の画面を開いた（記録）</Title></Pop>
      <FetchRec r={EX.shop} d={[at(0.1), at(0.3), at(0.5)]} />
      <Pop d={at(0.78)}><Title size={46} color={GREEN}>お店の画面なので 渡ってよい</Title></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop><Title size={50}>直す前 × 🎁 懸賞のページを開いた（記録）</Title></Pop>
      <FetchRec r={EX.kensho} d={[at(0.25), at(0.62), at(0.84)]} bad />
      <Pop d={at(0.1)}><Title size={34} color={C.dim}>Cookie は、別のサイトからでも付く設定（SameSite=None）</Title></Pop>
    </Center>
  );
};

const Star = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Pop d={at(0.1)}><Title size={46}>「どこでもよい（*）」と答えると（記録）</Title></Pop>
      <Compact icon="🏪" name="お店の画面でも" r={REC.star.shop} d={at(0.2)} tone="blocked" />
      <Pop d={at(0.45)}><Title size={42} color={C.gold}>Cookie 付きの * は ブラウザが断る</Title></Pop>
      <Pop d={at(0.62)}><div style={{ fontSize: 56, color: C.fire, fontWeight: 900 }}>↓</div></Pop>
      <Pop d={at(0.66)}><Card color={C.red} style={{ textAlign: 'center' }}><Title size={46} color={C.red}>エラーを消そうと 名乗った名前を返す</Title><Title size={36}>画面は動く。でも、どこにでも読ませてしまう</Title></Card></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Mono size={64} color={C.gold}>CVE-2025-34291</Mono></Pop>
      <Pop d={at(0.4)}><Title size={96}>Langflow</Title></Pop>
      <Pop d={at(0.2)}><Title size={44} color={C.fn}>AI のアプリを組み立てる道具　1.6.9 まで</Title></Pop>
      <Pop d={at(0.65)}><Card color={C.red}><Title size={46} color={C.red}>すべてのサイトを Cookie 付きで許可</Title></Card></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={26}>
        <Actor icon="👩‍💻" name="利用者" d={at(0.02)} size={120} />
        <Arrow d={at(0.1)} />
        <Actor icon="🕸️" name="悪意のあるページ" d={at(0.12)} size={120} />
        <Arrow d={at(0.35)} />
        <Actor icon="🎫" name="トークンを取られる" d={at(0.4)} size={120} />
        <Arrow d={at(0.65)} />
        <Actor icon="💻" name="コードが動く" d={at(0.72)} size={120} />
      </Row>
      <Pop d={at(0.5)}><Title size={40} color={C.dim}>Cookie が SameSite=None だったことも重なった（NVD の説明より）</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="8.8" sev="High" at={at} chips={[['AV:N', 'ネットから'], ['C:H/I:H/A:H', '見る・変える・止める'], ['CISA KEV', '悪用を確認']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Row>
        <Pop d={at(0.05)}><Card color={GREEN} style={{ width: 420, textAlign: 'center' }}><Label>📋 お店の名簿</Label><Title size={46} color={GREEN}>お店の画面係</Title></Card></Pop>
        <Arrow d={at(0.3)} />
        <Envelope d={at(0.3)} color={C.gold} />
        <Pop d={at(0.75)}><div style={{ fontSize: 80 }}>✋</div></Pop>
        <Actor icon="🎁" name="懸賞の店" d={at(0.2)} size={120} />
      </Row>
      <Pop d={at(0.62)}><Title size={50} color={GREEN}>名簿に無い → 宛名は書かない → 渡さない</Title></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [4], at: at(0.14) }, { lines: [10, 11], at: at(0.4) }]} fontSize={32} width={1780} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={50} color={GREEN}>直した後（記録）</Title></Pop>
      <Compact icon="🏪" name="お店の画面" r={SO.shop} d={at(0.15)} tone="good" />
      <Compact icon="🎁" name="懸賞のページ" r={SO.kensho} d={at(0.45)} tone="blocked" />
      <Pop d={at(0.72)}><Title size={46} color={GREEN}>許可が無いので ブラウザが渡さない</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🍪 Cookie は SameSite=Lax', '別のサイトのページからは 付かない', 0.02],
    ['👀 CORS が止めるのは 読むことだけ', 'リクエストそのものは お店に届く', 0.42],
    ['✍️ 変更・送金には CSRF の対策', '合言葉のトークンなどで、自分の画面からかを確かめる', 0.66],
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
      <Pop d={at(0.08)}><Title size={64} color={C.red}>名乗った名前を そのまま許可しない</Title></Pop>
      <Pop d={at(0.45)}><Title size={64} color={GREEN}>読ませてよいサイトは 名簿と完全一致</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-942', '信頼できないサイトまで 許可している'],
        ['OWASP A02:2025', '設定の不備'],
        ['ASVS V3.4.2', '許可は 固定値か 許可リストで'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.08)}><Card color={C.fire} style={{ textAlign: 'center' }}><Mono size={46} color={C.gold}>https://shop.example</Mono><Title size={42}>で始まる名前なら 許可</Title></Card></Pop>
      <Pop d={at(0.42)}><Title size={50}>🎁 懸賞の側は 住所を読める？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.72)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>A</Label><Title size={50}>読める</Title></Card></Pop>
        <Pop d={at(0.82)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>B</Label><Title size={50}>読めない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={72} color={GREEN}>A　読める</Title>
      <Pop d={at(0.06)}><Title size={36} color={C.dim}>「始まりが同じ」で比べた記録</Title></Pop>
      <Compact icon="🎁" name="懸賞の側が用意したサイト" r={REC.prefix.mimic} d={at(0.15)} tone="bad" />
      <Pop d={at(0.35)}><div style={{ whiteSpace: 'nowrap' }}><Mono size={46} color={GREEN}>https://shop.example</Mono><Mono size={46} color={C.red}>.kensho.example</Mono></div></Pop>
      <Pop d={at(0.7)}><Title size={46}>全体が 一字一句同じかを見る</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="正直なお使い係" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab63_cors_reflect" />,
  code: Code,
  normal: Normal,
  attack: Attack,
  star: Star,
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
  outro: () => <OutroCard lab="lab63_cors_reflect" at={useAt()} />,
};
