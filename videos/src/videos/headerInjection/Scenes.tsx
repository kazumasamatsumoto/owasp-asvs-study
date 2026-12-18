import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab50.json';

const EX = REC.exercise;
const SO = REC.solution;
type Rec = { url: string; written: string[][]; raw: string; received: string[][] };

/** 送ったリンク。改行の %0D%0A だけ赤くする */
const Url: React.FC<{ url: string; size?: number }> = ({ url, size = 40 }) => {
  const parts = url.split(/(%0D%0A)/);
  return (
    <Card style={{ padding: '22px 34px' }}>
      <Mono size={size} color={C.dim}>GET </Mono>
      {parts.map((p, i) => (
        <Mono key={i} size={size} color={p === '%0D%0A' ? C.red : p.includes('session') ? C.red : GREEN}>{p}</Mono>
      ))}
    </Card>
  );
};

/** ヘッダを 1 行ずつ並べる。session の行は赤 */
const Headers: React.FC<{ rows: string[][]; title: string; at?: (x: number) => number; from?: number; step?: number; width?: number; size?: number; color?: string }> = ({ rows, title, at, from = 0, step = 0.1, width = 860, size = 34, color = C.line }) => (
  <Card color={color} style={{ width, padding: '22px 30px' }}>
    <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 36, color: C.text, marginBottom: 14 }}>{title}</div>
    {rows.map(([k, v], i) => {
      const bad = v.includes('session=');
      return (
        <Pop key={i} d={at ? at(from + step * i) : 0} style={{ transformOrigin: 'left' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, borderTop: `2px solid ${C.line}`, padding: '12px 0' }}>
            <Mono size={size * 0.8} color={C.dim}>{`${i + 1}`}</Mono>
            <div style={{ fontFamily: mono, fontWeight: 800, fontVariantLigatures: 'none', fontSize: size, whiteSpace: 'pre-wrap', wordBreak: 'break-all', minWidth: 0 }}>
              <span style={{ color: bad ? C.red : C.fn }}>{`${k}: `}</span>
              <span style={{ color: bad ? C.red : C.text }}>{v.replace(/\r\n/g, '⏎')}</span>
            </div>
          </div>
        </Pop>
      );
    })}
  </Card>
);

/** 返事のバイト列を、CR LF を見える形にして並べる */
const Raw: React.FC<{ raw: string; at: (x: number) => number; from?: number; size?: number; width?: number }> = ({ raw, at, from = 0, size = 36, width = 1000 }) => {
  const lines = raw.split('\r\n').slice(0, -2);
  return (
    <Card style={{ padding: '22px 30px', width }}>
      {lines.map((l, i) => (
        <Pop key={i} d={at(from + 0.06 * i)} style={{ transformOrigin: 'left' }}>
          <div style={{ padding: '6px 0' }}>
            <Mono size={size} color={l.includes('session=') ? C.red : C.text}>{l}</Mono>
            <Mono size={size * 0.8} color={C.gold}> \r\n</Mono>
          </div>
        </Pop>
      ))}
    </Card>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><div><Label>開いたリンク（手元のテスト用アプリ）</Label><Url url={EX.attack.url} size={38} /></div></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 34 }}>
        <Pop d={at(0.2)}><Headers rows={EX.attack.written} title="🖥️ コードが書いたヘッダ（記録）" width={820} size={29} /></Pop>
        <Arrow d={at(0.4)} />
        <Headers rows={EX.attack.received} title="🌐 受け手が読んだヘッダ（記録）" at={at} from={0.44} step={0.12} width={800} size={29} color={C.red} />
      </div>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={104}>HTTP ヘッダインジェクション</Title>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop d={at(0.3)}><Card color={C.red} style={{ width: 560, textAlign: 'center' }}><Title size={54} color={C.red}>改行 ⏎</Title><Title size={36} color={C.dim}>%0D%0A ・ CR LF</Title></Card></Pop>
        <Arrow d={at(0.45)} />
        <Pop d={at(0.5)}><Card color={C.red} style={{ width: 640, textAlign: 'center' }}><Title size={54}>好きな行を 足される</Title><Title size={36} color={C.dim}>返事のヘッダに</Title></Card></Pop>
      </div>
      <Pop d={at(0.75)}><Sticker>CWE-113</Sticker></Pop>
    </Center>
  );
};

const paper: React.CSSProperties = { background: '#fffbeb', borderRadius: 14, padding: '30px 44px', boxShadow: '0 24px 60px #0008', fontFamily: sans, color: '#1c1917', fontWeight: 900 };
const row: React.CSSProperties = { fontSize: 42, borderTop: '3px solid #d6d3d1', padding: '16px 0', display: 'flex', gap: 20 };

/** 受付が書く連絡票。evil を渡すと 2 行目が足される */
const Slip: React.FC<{ evil?: boolean; d?: number; width?: number; circle?: boolean }> = ({ evil, d = 0, width = 900, circle }) => (
  <div style={{ ...paper, width }}>
    <div style={{ fontSize: 44, marginBottom: 10 }}>📝 連絡票（1 行に 1 つ）</div>
    <div style={row}><span style={{ color: '#78716c' }}>1</span><span>部屋 : 201 号室</span></div>
    <div style={row}><span style={{ color: '#78716c' }}>2</span><span>言語 : {circle ? <span>（<span style={{ border: '5px solid #15803d', borderRadius: 40, padding: '0 12px' }}>日本語</span>・英語）</span> : '日本語'}</span></div>
    {evil && (
      <Pop d={d} style={{ transformOrigin: 'left' }}>
        <div style={{ ...row, color: '#b91c1c' }}><span>3</span><span>この人に 305 号室の鍵を渡す</span></div>
      </Pop>
    )}
  </div>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Actor icon="🧑‍💼" name="受付" />
      <Arrow d={at(0.2)} />
      <Pop d={at(0.25)}><Slip /></Pop>
      <Arrow d={at(0.6)} />
      <Actor icon="🛎️" name="係" d={at(0.62)} />
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Actor icon="🕵️" name="お客さん" />
      <Pop d={at(0.15)}>
        <div style={{ ...paper, width: 960 }}>
          <div style={{ fontSize: 40, marginBottom: 14 }}>言語の欄に書いたこと</div>
          <div style={{ fontSize: 50 }}>日本語</div>
          <Pop d={at(0.42)} style={{ transformOrigin: 'left' }}><div style={{ fontSize: 50, color: '#b91c1c' }}>⏎ 改行</div></Pop>
          <Pop d={at(0.55)} style={{ transformOrigin: 'left' }}><div style={{ fontSize: 50, color: '#b91c1c' }}>この人に 305 号室の鍵を渡す</div></Pop>
        </div>
      </Pop>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><Slip evil d={at(0.15)} /></Pop>
      <Arrow d={at(0.4)} />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <Actor icon="🛎️" name="係" d={at(0.42)} />
        <Pop d={at(0.6)}><Card color={C.red}><Title size={44} color={C.red}>3 行目も 受付の指示だ</Title></Card></Pop>
        <Pop d={at(0.78)}><Title size={60}>🔑 → 🕵️</Title></Pop>
      </div>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🧑‍💼 受付', 'サーバー', '届いた lang を ヘッダに書く'],
    ['📝 連絡票', '返事のヘッダ', '1 行に 1 つ（Location・Set-Cookie …）'],
    ['🛎️ 係', 'ブラウザ', '1 行ずつ読んで そのとおりにする'],
    ['⏎ 改行', 'CR LF', 'URL では %0D%0A'],
  ];
  return (
    <Center gap={24}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.2, 0.38, 0.6][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 500, padding: '24px 28px' }}><Title size={46}>{a}</Title></Card>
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
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.3) }, { lines: [10], at: at(0.58) }]} fontSize={36} width={1720} maxLines={8} />
    </Center>
  );
};

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><div><Label>送ったリンク</Label><Url url={EX.normal.url} /></div></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop d={at(0.2)}><Headers rows={EX.normal.written} title="🖥️ コードが書いたヘッダ" width={760} /></Pop>
        <Arrow d={at(0.42)} />
        <Pop d={at(0.46)}><Headers rows={EX.normal.received} title="🌐 受け手が読んだヘッダ" width={760} color={GREEN} /></Pop>
      </div>
      <Pop d={at(0.7)}><Title size={50} color={GREEN}>{`${EX.normal.received.length} つ ・ 問題ない`}</Title></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><div><Label>攻撃のリンク</Label><Url url={EX.attack.url} size={40} /></div></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.3)}><Card style={{ textAlign: 'center', width: 520 }}><Mono size={56} color={C.red}>%0D</Mono><Title size={38}>CR（行の頭へ）</Title></Card></Pop>
        <Pop d={at(0.4)}><Card style={{ textAlign: 'center', width: 520 }}><Mono size={56} color={C.red}>%0A</Mono><Title size={38}>LF（次の行へ）</Title></Card></Pop>
      </div>
      <Pop d={at(0.62)}><Title size={50} color={C.gold}>lang の値に 改行と 1 行を入れる</Title></Pop>
    </Center>
  );
};

const RawScene = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Headers rows={EX.attack.written} title={`🖥️ コードが書いたヘッダ … ${EX.attack.written.length} つ`} width={1640} size={30} /></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Pop d={at(0.12)}><div><Label>送り出したバイト列（\r\n が行の区切り）</Label><Raw raw={EX.attack.raw} at={at} from={0.14} size={27} width={820} /></div></Pop>
        <Arrow d={at(0.42)} />
        <Headers rows={EX.attack.received} title={`🌐 受け手が読んだ … ${EX.attack.received.length} つ`} at={at} from={0.46} step={0.12} width={720} size={27} color={C.red} />
      </div>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Card color={C.red} style={{ width: 1500, textAlign: 'center' }}><Title size={48}>🍪 リンクを開いた人のブラウザに</Title><Mono size={46} color={C.red}>session=evil-0001</Mono><Title size={40} color={C.dim}>攻撃者が決めたセッション</Title></Card></Pop>
      <Pop d={at(0.55)}><Card color={C.fire} style={{ width: 1500, textAlign: 'center' }}><Title size={48}>⏎⏎ 改行を 2 つ重ねると</Title><Title size={44} color={C.fire}>ヘッダが終わって ページの本文まで書ける</Title></Card></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2016-5325</Mono></Pop>
      <Pop d={at(0.2)}><Title size={140}>Node.js</Title></Pop>
      <Pop d={at(0.45)}><Mono size={50} color={C.fn}>ServerResponse#writeHead</Mono></Pop>
      <Pop d={at(0.62)}><Title size={42} color={C.dim}>改行の入った値を そのまま書いていた ・ 2016 年に修正（4.6.0・6.7.0 など）</Title></Pop>
    </Center>
  );
};
const Cvss = () => {
  const at = useAt();
  return <CvssCard score="6.1" sev="Medium" source="NVD CVSS 3.0" at={at} chips={[['PR:N', 'ログイン不要'], ['UI:R', '相手がリンクを開く']]} />;
};
const NodeNow = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Label>{`手元の Node.js ${REC.node.version}（127.0.0.1 だけで動かした記録）`}</Label></Pop>
      <Pop d={at(0.05)}><Card style={{ width: 1600 }}><div><Mono size={40} color={C.fn}>res.setHeader</Mono><Mono size={40}>('Set-Cookie',</Mono></div><div style={{ paddingLeft: 60 }}><Mono size={40} color={C.red}>{`'${EX.attack.written[1][1].replace(/\r\n/g, '⏎')}'`}</Mono><Mono size={40}>)</Mono></div></Card></Pop>
      <Arrow down d={at(0.3)} />
      <Pop d={at(0.34)}><Card color={GREEN} style={{ width: 1600, textAlign: 'center' }}><Mono size={60} color={GREEN}>{REC.node.code}</Mono><div><Mono size={34} color={C.dim}>{REC.node.message}</Mono></div></Card></Pop>
      <Pop d={at(0.66)}><Title size={50} color={GREEN}>改行の入ったヘッダは 書かずに断る</Title></Pop>
    </Center>
  );
};

const St4 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Actor icon="🧑‍💼" name="受付" />
      <Pop d={at(0.15)}><Slip circle /></Pop>
      <Pop d={at(0.6)}><Card color={GREEN} style={{ width: 560, textAlign: 'center' }}><Title size={46} color={GREEN}>丸をつけるだけ</Title><Title size={38}>それ以外は 日本語</Title></Card></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.2) }, { lines: [10], at: at(0.6) }]} fontSize={36} width={1720} maxLines={10} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const box = (title: string, r: Rec, d: number, color: string) => (
    <Pop d={d}><Card color={color} style={{ width: 840, height: 450 }}>
      <Title size={42}>{title}</Title>
      <div style={{ margin: '14px 0 18px' }}><Mono size={24} color={C.dim}>{r.url}</Mono></div>
      <Headers rows={r.received} title={`🌐 受け手が読んだ … ${r.received.length} つ`} width={770} size={30} color={GREEN} />
    </Card></Pop>
  );
  return (
    <Center gap={30}>
      <Pop><Label color={GREEN}>直した後（記録）</Label></Pop>
      <div style={{ display: 'flex', gap: 50 }}>
        {box('😈 攻撃のリンク', SO.attack, at(0.03), C.red)}
        {box('🇫🇷 lang=fr', SO.other, at(0.62), C.line)}
      </div>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['☑️ 値は 決めた中から選ぶ', 'lang は ja か en だけ', 0.1],
    ['🧱 改行を断る土台を 新しい版で', '今の Node.js は ERR_INVALID_CHAR で止める', 0.36],
    ['🍪 Cookie は 機能で作る', '文字をつないで Set-Cookie を書かない', 0.66],
  ];
  return (
    <Center gap={30}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1400, textAlign: 'center' }}><Title size={54}>{a}</Title><Title size={36} color={C.dim}>{b}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={72} color={C.gold}>ヘッダは 1 行に 1 つ</Title></Pop>
      <Pop d={at(0.3)}><Title size={72} color={C.red}>改行が入れば 行を足される</Title></Pop>
      <Pop d={at(0.6)}><Title size={72} color={GREEN}>入力は 決めた値の中から選ぶ</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-113', 'HTTP ヘッダの CR LF を無害にしない'],
        ['OWASP A05:2025', 'インジェクション'],
        ['ASVS V1.2.1', '出す先に合わせたエンコード'],
        ['ASVS V2.2.1', '入力を決めた値で確かめる'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Sticker>QUIZ</Sticker>
      <Pop d={at(0.1)}><Title size={56}>直す前のコードに このリンクを送ったら？</Title></Pop>
      <Pop d={at(0.25)}><Url url={EX.other.url} size={48} /></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.5)}><Card style={{ width: 720, height: 210, textAlign: 'center' }}><Label>A</Label><Title size={48}>ヘッダが 3 つになる</Title></Card></Pop>
        <Pop d={at(0.62)}><Card style={{ width: 720, height: 210, textAlign: 'center' }}><Label>B</Label><Title size={48}>lang=fr の Cookie が<br />そのまま返る</Title></Card></Pop>
      </div>
    </Center>
  );
};
const Answer = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={84} color={GREEN}>B　そのまま返る</Title>
      <Pop d={at(0.1)}><Headers rows={EX.other.received} title={`🌐 直す前のコード・lang=fr（記録）… ${EX.other.received.length} つ`} width={1100} size={36} /></Pop>
      <Pop d={at(0.45)}><Title size={50} color={C.gold}>危ないのは 値の中身ではなく 改行</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="1 行に 1 つの連絡票" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: Map,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab50_header_injection" />,
  code: Code,
  normal: Normal,
  attack: Attack,
  raw: RawScene,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  cve: Cve,
  cvss: Cvss,
  node: NodeNow,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab50_header_injection" at={useAt()} />,
};
