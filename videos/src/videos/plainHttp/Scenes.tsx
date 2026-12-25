import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab76.json';

type Step = { method: string; url: string; status: number; seen: { readable: boolean; lines?: string[]; bytes?: number; tail?: string } };
const steps = (r: { steps: unknown[] }) => r.steps as Step[];
const HTTP_LOGIN = steps(REC.exercise.login)[1];
const [, HTTPS_LOGIN, HTTP_LINK] = steps(REC.exercise.link);
const FIXED = steps(REC.solution.login);
const QUIZ_LINK = steps(REC.redirect_only)[3];
/** 見えた文字のうち、要求の側（返事の前まで）。空の行は落とす */
const request = (s: Step) => s.seen.lines!.slice(0, s.seen.lines!.findIndex((l) => l.startsWith('HTTP/1.1'))).filter(Boolean);

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;

/** 近くの席の画面（記録）。hot を含む行は、赤い印を付ける */
const Seen: React.FC<{ children: React.ReactNode; color?: string; d?: number; title?: string }> = ({ children, color = C.red, d = 0, title = '👀 近くの席で 見えたもの（記録）' }) => (
  <Pop d={d}>
    <div style={{ width: 1660, background: '#0a0a0e', border: `3px solid ${color}`, borderRadius: 22, overflow: 'hidden', boxShadow: '0 24px 60px #0008' }}>
      <div style={{ padding: '14px 34px', background: C.panel, fontFamily: sans, fontWeight: 900, fontSize: 34, color }}>{title}</div>
      <div style={{ padding: '24px 34px', display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>{children}</div>
    </div>
  </Pop>
);
const Lines: React.FC<{ s: Step; hot?: string; hotAt?: number; size?: number }> = ({ s, hot, hotAt = 0, size = 40 }) => (
  <>
    {request(s).map((l) =>
      hot && l.includes(hot) ? (
        <Pop key={l} d={hotAt}><div style={{ background: '#ff4d5e33', borderRadius: 10, padding: '4px 14px', margin: '0 -14px' }}><Mono size={size} color={C.gold}>{l}</Mono></div></Pop>
      ) : (
        <Mono key={l} size={size} color={C.dim}>{l}</Mono>
      ),
    )}
  </>
);
const Cipher: React.FC<{ s: Step; size?: number; rows?: number }> = ({ s, size = 40, rows = 3 }) => {
  const b = s.seen.tail!.split(' ').slice(-rows * 24);
  return (
    <>
      {Array.from({ length: rows }, (_, i) => <Mono key={i} size={size} color={C.dim}>{b.slice(i * 24, i * 24 + 24).join(' ')}</Mono>)}
    </>
  );
};
const Url: React.FC<{ s: Step }> = ({ s }) => (
  <Title size={42}>
    <span style={{ fontFamily: mono, color: s.url.startsWith('https') ? GREEN : C.red }}>{s.url.split(':')[0]}</span>
    <span style={{ fontFamily: mono }}>{`:${s.url.split(':')[1]}`}</span>
  </Title>
);

const Hook = () => {
  const at = useAt();
  const [k, v] = request(HTTP_LOGIN).at(-1)!.split('&')[1].split('=');
  return (
    <Center gap={34}>
      <Row gap={70}>
        <Actor icon="👩‍💻" name="花子さん" size={110} d={0} />
        <Pop d={at(0.06)}><Title size={84}>☕ 📶</Title></Pop>
        <Actor icon="🕵️" name="近くの席" size={110} d={at(0.38)} />
      </Row>
      <Pop d={at(0.6)}>
        <div style={{ background: '#0a0a0e', border: `4px solid ${C.red}`, borderRadius: 22, padding: '30px 60px' }}>
          <Mono size={62} color={C.dim}>{`${k}=`}</Mono><Mono size={62} color={C.gold}>{v}</Mono>
        </div>
      </Pop>
      <Row gap={50}>
        <Pop d={at(0.76)}><Sticker size={52}>そのまま 読めた</Sticker></Pop>
        <Pop d={at(0.6)}><Title size={32} color={C.dim}>手元のテスト用アプリの記録</Title></Pop>
      </Row>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  const row = (scheme: string, s: string, note: string, color: string, d: number) => (
    <Pop d={d}>
      <Card color={color} style={{ width: 1500, boxSizing: 'border-box', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: mono, fontWeight: 800, fontSize: 56, color: C.text }}>{scheme}<span style={{ color: GREEN }}>{s}</span>://cake.example</span>
        <Title size={46} color={color}>{note}</Title>
      </Card>
    </Pop>
  );
  return (
    <Center gap={40}>
      {row('http', 's', '🔒 暗号になる', GREEN, at(0.1))}
      {row('http', '', '👀 そのまま流れる', C.red, at(0.36))}
      <Pop d={at(0.82)}><Sticker>CWE-319</Sticker></Pop>
    </Center>
  );
};

const Postcard: React.FC<{ d?: number }> = ({ d = 0 }) => (
  <Pop d={d}>
    <div style={{ width: 620, background: '#f6efdf', borderRadius: 12, padding: '34px 44px', transform: 'rotate(-3deg)', boxShadow: '0 24px 60px #0008' }}>
      <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 40, color: '#333', lineHeight: 1.6 }}>ケーキのお店 さま<br />暗証番号は <span style={{ color: '#c81e3a' }}>4 8 2 1</span> です<br /><span style={{ fontSize: 32 }}>花子より</span></div>
    </div>
  </Pop>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={56}>
        <Actor icon="👩" name="花子さん" size={130} />
        <Postcard d={at(0.36)} />
        <Arrow d={at(0.72)} />
        <Actor icon="🍰" name="お店" size={130} d={at(0.74)} />
      </Row>
      <Pop d={at(0.78)}><Title size={50}>📮 ちゃんと届く</Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Row gap={70}>
        <Postcard />
        <Actor icon="👀" name="途中で手に取った人" size={130} d={at(0.12)} />
      </Row>
      <Pop d={at(0.34)}><Title size={54} color={C.red}>だれでも 読める</Title></Pop>
      <Pop d={at(0.54)}><Title size={46} color={C.dim}>跡が残らないので だれも気づかない</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ['📮 はがき', 'http', C.red, 0.02],
    ['✉️ 中の見えない封筒', 'https', GREEN, 0.18],
    ['🤲 途中で手に取れる場所', '☕ カフェの Wi-Fi', C.gold, 0.46],
  ];
  return (
    <Center gap={30}>
      {rows.map(([a, b, c, d]) => (
        <Pop key={a} d={at(d)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1500 }}>
            <Card style={{ width: 720, boxSizing: 'border-box' }}><Title size={46}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={c} style={{ flex: 1 }}><Title size={50} color={c}>{b}</Title></Card>
          </div>
        </Pop>
      ))}
      <Pop d={at(0.74)}><Title size={46}>📶 暗号の無い Wi-Fi なら 近くの席でも読める</Title></Pop>
    </Center>
  );
};

const code = (snippet: typeof K.CODE, fontSize: number, ...marks: [number[], number][]) => () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={snippet} maxLines={13} steps={[{ lines: [], at: 0 }, ...marks.map(([lines, d]) => ({ lines, at: at(d) }))]} fontSize={fontSize} width={1780} />
    </Center>
  );
};
const Code = code(K.CODE, 38, [[9], 0.26]);
const Fix = code(K.FIX, 32, [[8, 9], 0.08], [[11, 12], 0.42], [[13, 14], 0.74]);

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Row><Title size={42} color={C.red}>直す前　</Title><Url s={HTTP_LOGIN} /></Row></Pop>
      <Seen d={at(0.12)}><Lines s={HTTP_LOGIN} hot="password" hotAt={at(0.36)} size={44} /></Seen>
      <Pop d={at(0.7)}><Title size={50}>破っていない。届いた電波を 読んだだけ</Title></Pop>
    </Center>
  );
};

const Https = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Row><Title size={42} color={C.dim}>同じ店　</Title><Url s={HTTPS_LOGIN} /></Row></Pop>
      <Seen d={at(0.2)} color={GREEN}><Cipher s={HTTPS_LOGIN} size={36} rows={4} /></Seen>
      <Pop d={at(0.74)}><Title size={46}>分かるのは サイトの名前くらい</Title></Pop>
      <Pop d={at(0.2)}><Title size={30} color={C.dim}>{`流れた ${HTTPS_LOGIN.seen.bytes} バイトの 最後の部分`}</Title></Pop>
    </Center>
  );
};

const LinkScene = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Row><Title size={42} color={C.red}>そのあと　</Title><Url s={HTTP_LINK} /></Row></Pop>
      <Seen d={at(0.2)}><Lines s={HTTP_LINK} hot="Cookie" hotAt={at(0.44)} size={44} /></Seen>
      <Pop d={at(0.74)}><Title size={50} color={C.red}>🎭 拾った人が 花子さんになれる</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={42}>
      <Pop><Mono size={64} color={C.gold}>CVE-2023-1802</Mono></Pop>
      <Pop d={at(0.04)}><Title size={42} color={C.fn}>2023 年 4 月 公表</Title></Pop>
      <Pop d={at(0.28)}><Card color={C.fire} style={{ width: 1300, boxSizing: 'border-box', textAlign: 'center' }}><Title size={68}>Docker Desktop</Title></Card></Pop>
      <Pop d={at(0.54)}><Title size={46}>📦 パソコンの中で コンテナを動かすソフト</Title></Pop>
    </Center>
  );
};
const Cve2 = () => {
  const at = useAt();
  const card = { width: 1400, boxSizing: 'border-box' as const, textAlign: 'center' as const, padding: '22px 40px' };
  return (
    <Center gap={16}>
      <Pop><Card style={card}><Title size={46}>🏬 外の保管庫と つなぐ機能</Title></Card></Pop>
      <Arrow d={at(0.2)} down />
      <Pop d={at(0.22)}><Card color={C.gold} style={card}><Title size={46} color={C.gold}>https の確認に 失敗</Title></Card></Pop>
      <Arrow d={at(0.5)} down />
      <Pop d={at(0.52)}><Card color={C.red} style={card}><Title size={46} color={C.red}>http で ログイン情報を そのまま送る</Title></Card></Pop>
      <Pop d={at(0.52)}><Title size={30} color={C.dim}>NVD と開発元のリリースノートより</Title></Pop>
    </Center>
  );
};
const Cvss = () => {
  const at = useAt();
  return <CvssCard score="7.5" sev="High" source="CVSS 3.1（NVD の評価）" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログイン 不要'], ['C:H', '漏れる情報 大']]} />;
};

const St4 = () => {
  const at = useAt();
  const say = { width: 1240, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={36}>
      <Row gap={90}>
        <Actor icon="📮" name="はがき" size={120} />
        <Pop d={at(0.1)}><Title size={90}>🙅</Title></Pop>
        <Actor icon="🍰" name="お店" size={120} />
      </Row>
      <Pop d={at(0.32)}><Card color={GREEN} style={say}><Title size={48} color={GREEN}>🍰「封筒で 送ってください」</Title></Card></Pop>
      <Pop d={at(0.62)}><Title size={48}>✉️ 次からは 初めから封筒</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Title size={42} color={GREEN}>直した後（記録）</Title></Pop>
      <Pop d={at(0.06)}>
        <Card color={GREEN} style={{ width: 1660, boxSizing: 'border-box', padding: '18px 34px' }}>
          {FIXED.map((s, i) => (
            <Pop key={i} d={at(0.1 + i * 0.12)}>
              <div style={{ display: 'flex', gap: 34, padding: '6px 0' }}>
                <div style={{ width: 110 }}><Mono size={38} color={C.dim}>{s.method}</Mono></div>
                <div style={{ width: 900 }}><Mono size={38} color={s.url.startsWith('https') ? GREEN : C.red}>{s.url}</Mono></div>
                <Mono size={38}>{s.status}</Mono>
                <Title size={34} color={C.dim}>{s.status === 301 ? 'https に案内' : ''}</Title>
              </div>
            </Pop>
          ))}
        </Card>
      </Pop>
      <Seen d={at(0.46)} color={GREEN} title="👀 ログインを送ったとき 近くの席で 見えたもの"><Cipher s={FIXED[2]} size={36} rows={2} /></Seen>
      <Pop d={at(0.72)}><Title size={44}>{`👩「${REC.solution.login.body}」`}</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const card = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={34}>
      <Pop><Card color={GREEN} style={card}><Label>HSTS</Label><Mono size={44} color={GREEN}>Strict-Transport-Security</Mono></Card></Pop>
      <Pop d={at(0.36)}><Card color={C.red} style={card}><Title size={48} color={C.red}>初めての 1 回は まだ http</Title></Card></Pop>
      <Pop d={at(0.62)}><Card color={GREEN} style={card}><Title size={48} color={GREEN}>📋 プリロード：ブラウザに 先に登録</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={66}>📮 http は はがき</Title></Pop>
      <Pop d={at(0.48)}><Title size={66} color={GREEN}>画面は https でだけ 出す</Title></Pop>
      <Pop d={at(0.76)}><Title size={56} color={GREEN}>Cookie には Secure</Title></Pop>
    </Center>
  );
};
const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-319', '大事な情報を 暗号にせず送る'],
        ['OWASP A04:2025', '暗号の失敗'],
        ['ASVS V12.2.1', 'いつも TLS を使い 平文に戻らない'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.1)}><Card style={{ textAlign: 'center' }}><Label>直す前のコードに 足したもの</Label><Title size={52} color={C.gold}>https への 案内だけ</Title></Card></Pop>
      <Pop d={at(0.44)}><Title size={46}>あとで http のリンクを開くと Cookie は？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.74)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>A</Label><Title size={50}>読まれない</Title></Card></Pop>
        <Pop d={at(0.82)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>B</Label><Title size={50}>読まれる</Title></Card></Pop>
      </div>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={68} color={GREEN}>B　読まれる</Title>
      <Seen d={at(0.14)}><Lines s={QUIZ_LINK} hot="Cookie" hotAt={at(0.44)} size={42} /></Seen>
      <Pop d={at(0.24)}><Title size={42} color={C.dim}>{`↩ 返事は ${QUIZ_LINK.status}（https に案内）。でも もう届いた後`}</Title></Pop>
      <Pop d={at(0.76)}><Title size={50} color={GREEN}>だから Secure も要る</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="はがきに書いた暗証番号" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab76_plain_http" />,
  code: Code,
  attack: Attack,
  https: Https,
  link: LinkScene,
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
  outro: () => <OutroCard lab="lab76_plain_http" at={useAt()} />,
};
