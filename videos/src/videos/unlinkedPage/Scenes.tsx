import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab81.json';

type Visit = { now: string; path: string; status: number; body: string };
const EX = REC.exercise;
const SO = REC.solution;
/** 記録の本文を、全角の空白で区切った 1 行ずつ */
const linesOf = (v: Visit) => v.body.split('　');
const SECRET = linesOf(EX.y2027).at(-1) as string;
const dateOf = (v: Visit) => {
  const [, m, d, h, min] = v.now.match(/-(\d+)-(\d+) 0?(\d+):(\d+)/) as RegExpMatchArray;
  return `${Number(m)} 月 ${Number(d)} 日 ${h}:${min}`;
};

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;

/** URL。最後の数字だけ色を変える */
const Url: React.FC<{ path: string; color: string; size?: number }> = ({ path, color, size = 50 }) => (
  <span><Mono size={size} color={C.dim}>{path.slice(0, -4)}</Mono><Mono size={size} color={color}>{path.slice(-4)}</Mono></span>
);

/** ブラウザの窓。上に URL、下に記録の本文 */
const Browser: React.FC<{ v: Visit; color: string; width?: number; size?: number; bodyAt?: number }> = ({ v, color, width = 1100, size = 46, bodyAt = 0 }) => (
  <div style={{ width, boxSizing: 'border-box', background: C.panel, border: `4px solid ${color}`, borderRadius: 24, overflow: 'hidden', boxShadow: '0 24px 60px #0008' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 24, padding: '18px 30px', background: '#050507' }}>
      <div style={{ flex: 1 }}><Url path={v.path} color={C.gold} size={size} /></div>
      <Pop d={bodyAt}><Mono size={size} color={color}>{v.status}</Mono></Pop>
    </div>
    <Pop d={bodyAt} style={{ padding: '26px 36px' }}>
      {linesOf(v).map((l) => (
        <div key={l} style={{ fontFamily: sans, fontWeight: 900, fontSize: size, lineHeight: 1.45, color: l === SECRET ? C.gold : C.text }}>{l}</div>
      ))}
    </Pop>
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={14}>
      <Row gap={40}>
        <Title size={46} color={C.dim}>元日に公開する 福袋のページ</Title>
        <Pop d={at(0.42)}><Sticker size={48}>4 日前に 見られた</Sticker></Pop>
      </Row>
      <Title size={30} color={C.dim}>手元のテスト用アプリの記録（{dateOf(EX.y2027)}。お店も福袋も架空）</Title>
      <Browser v={EX.y2027} color={C.red} size={37} bodyAt={at(0.12)} />
      <Pop d={at(0.6)}>
        <Row><Title size={50}>変えたのは URL の</Title><Mono size={60} color={C.dim}>2026</Mono><Mono size={56} color={C.fire}>→</Mono><Mono size={60} color={C.gold}>2027</Mono></Row>
      </Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  const card = { width: 1300, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={40}>
      <Pop d={at(0.03)}><Card style={card}><Title size={54}>🔗 リンクは どこにも 出していない</Title></Card></Pop>
      <Pop d={at(0.4)}><Card color={C.red} style={card}><Title size={54} color={C.red}>📄 でも ページは もう サーバーにある</Title></Card></Pop>
      <Row gap={70}>
        <Pop d={at(0.72)}><Title size={54}>だれが来ても 開く</Title></Pop>
        <Pop d={at(0.82)}><Sticker>CWE-425</Sticker></Pop>
      </Row>
    </Center>
  );
};

/** 案内板 */
const Board = () => (
  <div style={{ width: 620, boxSizing: 'border-box', background: '#f6f1e3', borderRadius: 12, padding: '30px 44px', fontFamily: sans, fontWeight: 900, fontSize: 44, lineHeight: 1.6, color: '#222' }}>
    <div style={{ fontSize: 34, color: '#777' }}>7 階 案内板</div>
    2025 号室　おもちゃ<br />2026 号室　去年の福袋
  </div>
);
/** 部屋の扉 */
const Door: React.FC<{ no: string; color?: string; icon?: string; note?: string }> = ({ no, color = C.dim, icon = '🚪', note }) => (
  <div style={{ width: 330, height: 440, boxSizing: 'border-box', border: `6px solid ${color}`, borderRadius: '24px 24px 0 0', background: C.panel, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
    <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 76, color }}>{no}</div>
    <div style={{ fontSize: 110, lineHeight: 1.2 }}>{icon}</div>
    {note ? <Title size={36} color={color}>{note}</Title> : null}
  </div>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={90}>
        <Pop d={at(0.66)}><Board /></Pop>
        <Pop d={at(0.12)}><Door no="2027" color={C.gold} icon="🛍️" note="福袋の部屋" /></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={52}>準備は すんでいる。案内板には <span style={{ color: C.gold }}>まだ のせていない</span></Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={70}>
        <Pop d={at(0.03)}><Door no="2026" note="去年の福袋" /></Pop>
        <Pop d={at(0.62)}><Door no="2027" color={C.gold} note="？" /></Pop>
        <Actor icon="🕵️" name="覚えていた人" d={at(0.36)} />
      </Row>
      <Pop d={at(0.62)}><Title size={56} color={C.gold}>となりは 2027 のはず</Title></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={70}>
        <Door no="2027" color={C.red} icon="🛍️" note="開いた" />
        <Title size={56} color={C.red}>🔓 鍵が かかっていない</Title>
      </Row>
      <Pop d={at(0.4)}>
        <Row gap={40}><Card><Title size={50}>案内板に のせない</Title></Card><Title size={90} color={C.red}>≠</Title><Card color={GREEN}><Title size={50} color={GREEN}>鍵を かける</Title></Card></Row>
      </Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🪧 案内板', 'トップページの リンク', 0.03],
    ['🔢 部屋の番号', 'URL', 0.36],
    ['🔑 扉の鍵', 'サーバーでの 確認', 0.66],
  ];
  return (
    <Center gap={30}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1500 }}>
            <Card style={{ width: 600, boxSizing: 'border-box' }}><Title size={50}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1 }}><Title size={50}>{b}</Title></Card>
          </div>
        </Pop>
      ))}
    </Center>
  );
};

const code = (snippet: typeof K.CODE, fontSize: number, ...steps: [number[], number][]) => () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={snippet} maxLines={19} steps={[{ lines: [], at: 0 }, ...steps.map(([lines, d]) => ({ lines, at: at(d) }))]} fontSize={fontSize} width={1720} />
    </Center>
  );
};
const Code = code(K.CODE, 32, [[7], 0.18], [[14], 0.52]);
const Fix = code(K.FIX, 42, [[14], 0.18], [[15], 0.64]);

const Links = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={44} color={C.dim}>🗓️ {dateOf(EX.y2026)}　直す前（記録）</Title>
      <Pop d={at(0.2)}><Card style={{ width: 1100, boxSizing: 'border-box' }}><Label>トップページに出た リンク（{EX.links.length} 件）</Label>{EX.links.map((l) => <Url key={l} path={l} color={C.fn} size={54} />)}</Card></Pop>
      <Arrow d={at(0.54)} down />
      <Pop d={at(0.56)}><Browser v={EX.y2026} color={C.dim} /></Pop>
      <Pop d={at(0.78)}><Title size={46} color={GREEN}>ここまでは ねらいどおり</Title></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={44} color={C.dim}>🗓️ {dateOf(EX.y2027)}　直す前（記録）</Title>
      <Browser v={EX.y2027} color={C.red} width={1240} size={54} bodyAt={at(0.36)} />
      <Pop d={at(0.76)}><Title size={56} color={C.red}>公開は 元日なのに 全部 出てきた</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Mono size={64} color={C.gold}>CVE-2024-0204</Mono></Pop>
      <Pop d={at(0.18)}><Title size={60}>Fortra GoAnywhere MFT</Title></Pop>
      <Pop d={at(0.6)}><Card color={C.fire}><Title size={48}>📁 会社どうしで ファイルを受け渡す 製品</Title></Card></Pop>
      <Pop d={at(0.64)}><Title size={36} color={C.dim}>7.4.1 より 前の版</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  const w = { width: 760, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={44}>
      <Row gap={40}>
        <Actor icon="🕵️" name="権限のない人" size={120} />
        <Arrow d={at(0.16)} />
        <Pop d={at(0.18)}><Card><Title size={46}>管理用の 窓口</Title></Card></Pop>
        <Arrow d={at(0.34)} />
        <Pop d={at(0.36)}><Card color={C.red}><Title size={46} color={C.red}>👑 新しい 管理者</Title></Card></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.62)}><Card color={GREEN} style={w}><Label>開発元の対処 1</Label><Title size={46} color={GREEN}>7.4.1 以上に 更新</Title></Card></Pop>
        <Pop d={at(0.76)}><Card color={GREEN} style={w}><Label>開発元の対処 2　このファイルを消して 再起動</Label><Mono size={40} color={GREEN}>InitialAccountSetup.xhtml</Mono></Card></Pop>
      </Row>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="9.8" sev="Critical" source="CVSS 3.1（NVD の評価）" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', '事前の権限 不要'], ['CWE-425', 'URL の 直接の呼び出し']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={90}>
        <Pop d={at(0.1)}><Door no="2027" color={GREEN} icon="🔒" note="今日は 開かない" /></Pop>
        <Pop d={at(0.38)}><Row gap={40}><Title size={48} color={C.dim}>元日 0:00</Title><Arrow /></Row></Pop>
        <Pop d={at(0.42)}><Door no="2027" color={C.gold} icon="🛍️" note="開く" /></Pop>
      </Row>
      <Pop d={at(0.7)}><Title size={56} color={GREEN}>番号を 当てられても 入れない</Title></Pop>
    </Center>
  );
};

/** 記録 1 行：日時・URL・返事 */
const Rec: React.FC<{ v: Visit; color: string; d?: number }> = ({ v, color, d = 0 }) => (
  <Pop d={d}>
    <Card color={color} style={{ width: 1720, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 30, padding: '24px 36px' }}>
      <div style={{ width: 370, flexShrink: 0 }}><Title size={36} color={C.dim}>{dateOf(v)}</Title></div>
      <div style={{ flex: 1 }}><Mono size={42} color={C.gold}>{v.path}</Mono></div>
      <Mono size={50} color={color}>{v.status}</Mono>
      <div style={{ width: 420, flexShrink: 0 }}><Title size={38} color={color}>{linesOf(v)[0]}</Title></div>
    </Card>
  </Pop>
);

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={44} color={GREEN}>直した後（記録）</Title>
      <Rec v={SO.y2027} color={GREEN} d={at(0.16)} />
      <Rec v={SO.y2028} color={C.dim} d={at(0.34)} />
      <Pop d={at(0.48)}><Title size={42} color={C.dim}>同じ返事なので、ページが あることも 分からない</Title></Pop>
      <Rec v={SO.newYear} color={C.gold} d={at(0.68)} />
      <Pop d={at(0.86)}><Title size={46} color={C.gold}>元日の 0 時に ひとりでに 開く</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const card = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={44}>
      <Pop d={at(0.03)}><Card color={GREEN} style={card}><Label>👀 社内で 先に見る ページ</Label><Title size={54} color={GREEN}>ログイン ＋ 権限の確認</Title></Card></Pop>
      <Pop d={at(0.42)}><Card color={C.red} style={card}><Label>❌ robots.txt に書いて 隠す</Label><Mono size={48} color={C.red}>Disallow: /fukubukuro/2027</Mono></Card></Pop>
      <Pop d={at(0.76)}><Title size={50} color={C.red}>だれでも読める → 場所を 教えてしまう</Title></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.08)}><Title size={64} color={C.gold}>リンクを 出さないことは 鍵に ならない</Title></Pop>
      <Pop d={at(0.46)}><Title size={60} color={GREEN}>ページを開くたびに サーバーで 確かめる</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-425', 'URL の 直接の呼び出し'],
        ['OWASP Top 10:2025 A01', 'アクセス制御の 不備'],
        ['ASVS V8.2.1', '機能への アクセスを 許可した人だけに'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  const w = { width: 600, height: 170, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={36}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.12)}><Card color={C.gold} style={{ width: 1300, boxSizing: 'border-box', textAlign: 'center' }}><Label>直した後のコードで、元日より前に 写真の URL だけを開く</Label><Mono size={60} color={C.gold}>{SO.photo.path}</Mono></Card></Pop>
      <Pop d={at(0.56)}><Title size={50}>どうなる？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.78)}><Card style={w}><Label>A</Label><Title size={50}>見える</Title></Card></Pop>
        <Pop d={at(0.88)}><Card style={w}><Label>B</Label><Title size={50}>見えない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  const row = (label: string, v: Visit, color: string) => (
    <Card color={color} style={{ width: 1640, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 36 }}>
      <div style={{ width: 220, flexShrink: 0 }}><Title size={42}>{label}</Title></div>
      <div style={{ flex: 1 }}><Mono size={42} color={C.gold}>{v.path}</Mono></div>
      <Mono size={50} color={color}>{v.status}</Mono>
    </Card>
  );
  return (
    <Center gap={40}>
      <Title size={64} color={GREEN}>B　見えない</Title>
      <Pop d={at(0.14)}>{row('直した後', SO.photo, GREEN)}</Pop>
      <Pop d={at(0.3)}><Title size={44} color={C.dim}>写真も 同じ open_page を通る</Title></Pop>
      <Pop d={at(0.54)}>{row('直す前', EX.photo, C.red)}</Pop>
      <Pop d={at(0.7)}><Title size={46} color={C.red}>写真を 止め忘れると、写真から 中身がばれる</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="案内板にのせていない部屋" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab81_unlinked_page" />,
  code: Code,
  links: Links,
  attack: Attack,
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
  outro: () => <OutroCard lab="lab81_unlinked_page" at={useAt()} />,
};
