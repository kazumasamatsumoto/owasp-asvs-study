import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab92.json';

type Got = { before?: string; page: string; ip: string; request: { from: string; host: string; path: string }; status: number; sent: number; readable: boolean; got: string[]; count: number };
const EX: Record<string, Got> = REC.exercise;
const HALF: Record<string, Got> = REC.halfway;
const SO: Record<string, Got> = REC.solution;
const INK = '#222';
const BAD = '#c1121f';
const OK = '#1f7a4d';

const Row: React.FC<{ children: React.ReactNode; gap?: number; align?: string }> = ({ children, gap = 36, align = 'center' }) => <div style={{ display: 'flex', alignItems: align, justifyContent: 'center', gap }}>{children}</div>;

const paper = { background: '#fff', borderRadius: 22, overflow: 'hidden', fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 24px 60px #0008', boxSizing: 'border-box' as const };
const Arr: React.FC<{ children?: React.ReactNode; color?: string }> = ({ children = '→', color = C.fire }) => <Title size={80} color={color}>{children}</Title>;

/** 占いのページ（攻撃者のサイト） */
const Fortune: React.FC<{ width?: number }> = ({ width = 640 }) => (
  <div style={{ ...paper, width }}>
    <div style={{ background: '#5b2a86', padding: '12px 20px' }}><div style={{ background: '#fff', borderRadius: 30, padding: '6px 24px', fontSize: 30, whiteSpace: 'nowrap' }}>http://{EX.rebinding.page}</div></div>
    <div style={{ padding: '26px 32px 32px', textAlign: 'center', fontSize: 44, lineHeight: 1.5 }}>
      <div style={{ fontSize: 110, lineHeight: 1.2 }}>🔮</div>
      <div>2027 年の 運勢</div>
      <div style={{ color: '#5b2a86', fontSize: 60 }}>大吉</div>
    </div>
  </div>
);
const ICON: Record<string, string> = { 'おばあちゃんの家': '👵', 運動会: '🏃', 初もうで: '⛩️', 海: '🏖️', たんじょうび: '🎂', 玄関の前: '🏠' };
/** ページに渡った写真（記録の got と count） */
const Photos: React.FC<{ v: Got; bad?: boolean; title: string; width?: number; d?: number }> = ({ v, bad, title, width = 860, d = 0 }) => (
  <div style={{ ...paper, width, background: '#fffbea' }}>
    <div style={{ background: bad ? BAD : OK, color: '#fff', fontSize: 32, padding: '12px 28px' }}>{title}</div>
    <div style={{ padding: '20px 28px 24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
        {v.got.map((n) => (
          <div key={n} style={{ background: '#e9f1f7', borderRadius: 12, textAlign: 'center', padding: '8px 4px 10px' }}>
            <div style={{ fontSize: 60, lineHeight: 1.25 }}>{ICON[n.replace(/^\d+_|\.jpg$/g, '')]}</div>
            <div style={{ fontSize: 22, whiteSpace: 'nowrap' }}>{n.replace(/^\d+_|\.jpg$/g, '')}</div>
          </div>
        ))}
      </div>
      <Pop d={d}><div style={{ fontSize: 58, textAlign: 'center', marginTop: 14, color: bad ? BAD : OK }}>全部で {v.count} 枚</div></Pop>
    </div>
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Row gap={50}>
        <Fortune />
        <Pop d={at(0.42)}><Arr /></Pop>
        <Pop d={at(0.48)}><Photos v={EX.rebinding} bad title="🦹 知らない人に 渡った 写真（記録）" d={at(0.6)} /></Pop>
      </Row>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（家も 人も サイトも 架空。通信は していない）</Title>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={50}>
        <Actor icon="🦹" name="外の 人" />
        <Pop d={at(0.42)}><Title size={100}>🚫</Title></Pop>
        <Card color={C.gold} style={{ width: 980, boxSizing: 'border-box' }}>
          <Title size={44} color={C.gold}>🏠 花子さんの 家の Wi-Fi の 中</Title>
          <div style={{ height: 24 }} />
          <Row gap={60}>
            <Actor icon="🖼️" name="写真置き場" size={130} />
            <Pop d={at(0.68)}><Arr /></Pop>
            <Actor icon="📱" name="花子さんの スマホ" size={130} />
          </Row>
        </Card>
      </Row>
      <Pop d={at(0.8)}><Row gap={40}><Title size={50}>スマホが <span style={{ color: C.red }}>運び出した</span></Title><Sticker>CWE-350</Sticker></Row></Pop>
    </Center>
  );
};

/** 電話帳の 1 行 */
const Book: React.FC<{ to: string; next?: string; d?: number }> = ({ to, next, d = 0 }) => (
  <div style={{ ...paper, borderRadius: 10, background: '#fff8dc', width: 560, padding: '24px 34px', fontSize: 40, lineHeight: 1.5 }}>
    <div style={{ fontSize: 30, color: '#777' }}>📒 電話帳</div>
    <div>🔮 占いの館</div>
    <div style={next ? { color: '#aaa', textDecoration: 'line-through' } : undefined}>→ {to}</div>
    {next ? <Pop d={d} style={{ transformOrigin: 'left' }}><div style={{ color: BAD }}>→ {next}</div></Pop> : null}
  </div>
);
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={70}>
        <Actor icon="🚶" name="お使いの人" />
        <Pop d={at(0.72)}><Book to="占い通り 7 番" /></Pop>
        <Pop d={at(0.3)}><Actor icon="🔮" name="占いの館" /></Pop>
      </Row>
      <Pop d={at(0.24)}><Card color={C.gold}><Title size={48}>決まり：もらった物は <span style={{ color: C.gold }}>同じ名前の 所にだけ</span> 渡す</Title></Card></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={50}>
        <Actor icon="🔮" name="占いの館" />
        <Pop d={at(0.08)}><Title size={44} color={C.red}>書き換え<br />→</Title></Pop>
        <Book to="占い通り 7 番" next="花子さんの 家" d={at(0.36)} />
      </Row>
      <Pop d={at(0.56)}>
        <Row gap={36}>
          <Title size={50}>🏠 花子さんの 家</Title><Arr /><Title size={50}>🚶 📔 アルバム</Title><Arr color={C.red} /><Title size={50} color={C.red}>🔮 占いの館</Title>
        </Row>
      </Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const w = { width: 620, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  const line = (a: string, b: React.ReactNode, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={w}><Title size={50}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={{ ...w, width: 860 }}><Title size={50}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={36}>
      {line('🚶 お使いの人', '📱 ブラウザ', at(0.02))}
      {line('📒 電話帳', <><Mono size={50} color={C.gold}>DNS</Mono>（名前 → 住所）</>, at(0.2))}
      <Pop d={at(0.42)}><Title size={50}>名前と 住所を 途中で 結び直す</Title></Pop>
      <Pop d={at(0.7)}><Title size={66} color={C.red}>DNS リバインディング</Title></Pop>
    </Center>
  );
};

const code = (snippet: typeof K.CODE, fontSize: number, ...steps: [number[], number][]) => () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={snippet} maxLines={12} steps={[{ lines: [], at: 0 }, ...steps.map(([lines, d]) => ({ lines, at: at(d) }))]} fontSize={fontSize} width={1720} />
    </Center>
  );
};
const Code = code(K.CODE, 42, [[7], 0.44]);
const Fix = code(K.FIX, 34, [[3], 0.14], [[9, 10], 0.56]);

/** 1 回の頼みごと（記録）：DNS・Host・返事・ページに渡った枚数 */
const Ask: React.FC<{ v: Got; bad?: boolean; title: string; times: [number, number, number] }> = ({ v, bad, title, times }) => {
  const at = useAt();
  const w = { width: 1560, boxSizing: 'border-box' as const, padding: '18px 34px' };
  const size = 40;
  return (
    <Center gap={26}>
      <Title size={46} color={bad ? C.red : C.text}>{title}</Title>
      <Pop d={at(times[0])}>
        <Card color={bad ? C.red : C.line} style={w}>
          <Label>📒 DNS（名前 → 住所）</Label>
          {v.before ? <div><Mono size={size} color={C.dim}>{v.request.host} → <span style={{ textDecoration: 'line-through' }}>{v.before}</span></Mono></div> : null}
          <div><Mono size={size}>{v.request.host} → </Mono><Mono size={size} color={v.before ? C.red : C.text}>{v.ip}</Mono><span style={{ fontFamily: sans, fontWeight: 900, fontSize: 34, color: C.gold }}>　🖼️ 家の 写真置き場</span></div>
        </Card>
      </Pop>
      <Pop d={at(times[1])}>
        <Card style={w}>
          <Label>📱 ブラウザが 比べる 名前</Label>
          <Mono size={size}>ページ {v.page}　頼んだ先 {v.request.host}</Mono>
          <span style={{ fontFamily: sans, fontWeight: 900, fontSize: 42, color: v.readable ? C.red : GREEN }}>{v.readable ? '　同じ' : '　違う'}</span>
        </Card>
      </Pop>
      <Pop d={at(times[2])}>
        <Card color={bad ? C.red : GREEN} style={{ ...w, textAlign: 'center' }}>
          <Title size={62} color={bad ? C.red : GREEN}>ページに 渡った 写真：{v.count} 枚</Title>
        </Card>
      </Pop>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  const v = EX.rebinding.request;
  return (
    <Center gap={36}>
      <Pop><Title size={50}>📱 ブラウザが 比べるのは <span style={{ color: C.gold }}>名前だけ</span>（住所の 変化は 見ない）</Title></Pop>
      <Pop d={at(0.26)}>
        <Card color={C.fire} style={{ width: 1300, boxSizing: 'border-box' }}>
          <Label>🖼️ 写真置き場に 届いた 頼みごと（記録）</Label>
          <div><Mono size={48}>GET {v.path}</Mono></div>
          <div style={{ marginTop: 10 }}><Mono size={48}>Host: </Mono><Mono size={48} color={C.red}>{v.host}</Mono></div>
        </Card>
      </Pop>
      <Pop d={at(0.62)}><Title size={50}>自分の 名前は <Mono size={48} color={GREEN}>{EX.family.request.host}</Mono>。<span style={{ color: C.red }}>違う！</span></Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={60} color={C.gold}>CVE-2025-66416（2025 年 12 月 公表）</Title>
      <Pop d={at(0.24)}><Card color={C.fire} style={{ width: 1300, boxSizing: 'border-box', textAlign: 'center' }}><Label>AI に 道具を つなぐ 仕組み</Label><Title size={80}>🔌 MCP Python SDK</Title><div style={{ height: 10 }} /><Title size={40} color={C.dim}>1.23.0 で 直った</Title></Card></Pop>
      <Pop d={at(0.6)}><Row gap={36}><Title size={52}>🤖 AI</Title><Arr>⇄</Arr><Title size={52} color={C.gold}>MCP</Title><Arr>⇄</Arr><Title size={52}>🧰 ファイル・予定表 などの 道具</Title></Row></Pop>
    </Center>
  );
};
const Cvss = () => <CvssCard score="8.1" sev="High" at={useAt()} chips={[['PR:N', 'ログイン なしで'], ['UI:R', '罠のページを 開かせる'], ['条件つき', '認証なしの HTTP']]} />;
const PATCH = `if transport_security is None and host in ("127.0.0.1", "localhost", "::1"):
    transport_security = TransportSecuritySettings(
        enable_dns_rebinding_protection=True,
        allowed_hosts=["127.0.0.1:*", "localhost:*", "[::1]:*"],`;
const Patch = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={36} color={C.dim}>MCP Python SDK 1.23.0 の server.py（178〜181 行。1.22.0 には 無い）</Title>
      <Pop d={at(0.12)}>
        <Card color={GREEN} style={{ width: 1720, boxSizing: 'border-box' }}>
          {PATCH.split('\n').map((l, i) => <div key={l} style={{ lineHeight: 1.7 }}><Mono size={33} color={i >= 2 ? C.gold : C.text}>{l}</Mono></div>)}
        </Card>
      </Pop>
      <Pop d={at(0.62)}><Title size={52} color={GREEN}>宛先の 名前（Host）の 確認が 初めから 有効に</Title></Pop>
    </Center>
  );
};

const St4 = () => {
  const at = useAt();
  const say = (who: string, text: string, color: string, d: number, right?: boolean) => (
    <Pop d={d} style={{ alignSelf: right ? 'flex-end' : 'flex-start' }}>
      <Row gap={30}>{right ? null : <Title size={90}>{who}</Title>}<Card color={color}><Title size={50} color={color}>{text}</Title></Card>{right ? <Title size={90}>{who}</Title> : null}</Row>
    </Pop>
  );
  return (
    <Center>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 36, width: 1400 }}>
        {say('🏠', 'どちらあて ですか？', C.gold, at(0.08))}
        {say('🚶', '占いの館 あてです', C.red, at(0.38), true)}
        {say('🏠', 'うちは 違います 🙅', GREEN, at(0.66))}
      </div>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={70} align="center">
        <Pop d={at(0.06)}>
          <Card color={GREEN} style={{ width: 760, boxSizing: 'border-box', textAlign: 'center' }}>
            <Label>🔮 占いの ページから（記録）</Label>
            <Mono size={40}>Host: <span style={{ color: C.red }}>{SO.rebinding.request.host}</span></Mono>
            <Pop d={at(0.22)}><Title size={130} color={GREEN}>{SO.rebinding.status}</Title></Pop>
            <Pop d={at(0.38)}><Title size={56}>渡った 写真 {SO.rebinding.count} 枚</Title></Pop>
          </Card>
        </Pop>
        <Pop d={at(0.58)}><Photos v={SO.family} title="👩 家族が 開く（記録）" width={800} d={at(0.72)} /></Pop>
      </Row>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  const w = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={40}>
      <Pop d={at(0.12)}><Card color={GREEN} style={w}><Title size={50}>🔑 家の 中だけの 物にも、ログインを 付ける</Title></Card></Pop>
      <Pop d={at(0.42)}>
        <Card color={GREEN} style={w}>
          <Title size={50}>🌐 新しい Chrome（142 から）は 許可を 聞く</Title>
          <div style={{ ...paper, margin: '24px auto 0', width: 1080, padding: '22px 34px', fontSize: 38 }}>
            <div>このサイトが、家の中の 機器に つなごうとしています</div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 24, marginTop: 16, fontSize: 34 }}><span style={{ color: '#888' }}>許可する</span><span style={{ background: OK, color: '#fff', borderRadius: 30, padding: '4px 30px' }}>断る</span></div>
          </div>
          <div style={{ marginTop: 12 }}><Title size={28} color={C.dim}>※ 画面は イメージ</Title></div>
        </Card>
      </Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={54}>
      <Pop d={at(0.06)}><Title size={62}>「家の 中だけだから 安全」<span style={{ color: C.red }}>ではない</span></Title></Pop>
      <Pop d={at(0.32)}><Title size={56}>ブラウザが 外の 頼みを 中まで 運ぶ</Title></Pop>
      <Pop d={at(0.66)}><Title size={66} color={GREEN}>宛先の 名前を 確かめる ＋ ログイン</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-350', '名前と 住所の 結びつきを 信じる'], ['OWASP Top 10:2025 A07', '認証の失敗'], ['ASVS V8.2.1', '使えるのは 許可した 相手だけ']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { width: 700, height: 150, boxSizing: 'border-box' as const, textAlign: 'center' as const, padding: '18px 30px' };
  return (
    <Center gap={36}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>この 直し方で 防げる？</Title></Row>
      <Pop d={at(0.1)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.2) }]} fontSize={34} width={1500} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.72)}><Card style={w}><Label>A</Label><Title size={44}>防げる</Title></Card></Pop>
        <Pop d={at(0.82)}><Card style={w}><Label>B</Label><Title size={44}>防げない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const v = HALF.rebinding;
  return (
    <Center gap={40}>
      <Title size={64} color={GREEN}>B　防げない</Title>
      <Pop d={at(0.18)}>
        <Card color={C.red} style={{ width: 1400, boxSizing: 'border-box' }}>
          <Label>写真置き場に 届いた 頼みごと（記録）</Label>
          <div><Mono size={46}>from  {v.request.from}</Mono><span style={{ fontFamily: sans, fontWeight: 900, fontSize: 38, color: C.gold }}>　📱 花子さんの スマホ</span></div>
          <div style={{ marginTop: 10 }}><Mono size={46}>host  <span style={{ color: C.red }}>{v.request.host}</span></Mono></div>
        </Card>
      </Pop>
      <Pop d={at(0.62)}><Title size={66} color={C.red}>ページに 渡った 写真：{v.count} 枚</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="お使いの人と、電話帳" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab92_dns_rebinding" />,
  code: Code,
  direct: () => <Ask v={EX.direct} title="🔮 占いの ページが、写真置き場の 名前で 頼む（記録）" times={[0.16, 0.4, 0.72]} />,
  attack: () => <Ask v={EX.rebinding} bad title="🔮 DNS を 書き換えてから、もう一度 頼む（記録）" times={[0.12, 0.58, 0.78]} />,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  cve: Cve,
  cvss: Cvss,
  patch: Patch,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab92_dns_rebinding" at={useAt()} />,
};
