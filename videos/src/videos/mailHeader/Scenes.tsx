import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab90.json';

type Mail = { from: string; subject: string; reply_to: string; body: string };
type Got = { screen: string; head: string[]; shop: boolean; others: number; first: string[]; mail: Mail | null };
const EX: Record<string, Got> = REC.exercise;
const SO: Record<string, Got> = REC.solution;
const SPAM: Mail = REC.exercise.attack.mail_other;
const INK = '#222';

const Row: React.FC<{ children: React.ReactNode; gap?: number; align?: string }> = ({ children, gap = 36, align = 'center' }) => <div style={{ display: 'flex', alignItems: align, justifyContent: 'center', gap }}>{children}</div>;
const Col: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 28 }) => <div style={{ display: 'flex', flexDirection: 'column', gap }}>{children}</div>;
const paper = { background: '#fff', borderRadius: 22, overflow: 'hidden', fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 24px 60px #0008', boxSizing: 'border-box' as const };

/** 届いたメール（記録の mail をそのまま出す） */
const Inbox: React.FC<{ who: string; m: Mail; bad?: boolean; width?: number }> = ({ who, m, bad, width = 860 }) => (
  <div style={{ ...paper, width }}>
    <div style={{ background: bad ? '#8a1c2b' : '#1f5a8a', color: '#fff', fontSize: 32, padding: '12px 28px' }}>✉️ {who}</div>
    <div style={{ padding: '22px 30px 28px', fontSize: 34, lineHeight: 1.5 }}>
      <div><span style={{ color: '#777' }}>差出人　</span>{m.from}</div>
      <div><span style={{ color: '#777' }}>件名　　</span>{m.subject}</div>
      <div style={{ marginTop: 14, paddingTop: 16, borderTop: '3px solid #ddd', fontSize: 40, wordBreak: 'break-word' }}>{m.body}</div>
    </div>
  </div>
);

/** 届いた人の数（記録の shop・others） */
const Count: React.FC<{ v: Got; width?: number }> = ({ v, width = 620 }) => {
  const color = v.others ? C.red : GREEN;
  return (
    <Card color={color} style={{ width, boxSizing: 'border-box', textAlign: 'center' }}>
      <Label>届いた 知らない人（記録）</Label>
      <Title size={110} color={color}>{v.others} 人</Title>
      <div style={{ height: 12 }} />
      <Title size={38} color={C.dim}>お店には {v.shop ? '1 通' : '0 通'}</Title>
    </Card>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={50}>
        <Inbox who={EX.attack.first[0]} m={SPAM} bad width={960} />
        <Pop d={at(0.3)}><Count v={EX.attack} /></Pop>
      </Row>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（お店も 人も 架空。外へは 送っていない）</Title>
    </Center>
  );
};

/** お問い合わせフォーム */
const Form: React.FC<{ lines: string[]; msg: string; bad?: boolean; width?: number; d?: number }> = ({ lines, msg, bad, width = 900, d = 0 }) => {
  const box = { border: '3px solid #bbb', borderRadius: 10, padding: '10px 18px', fontSize: 34, marginBottom: 16, background: '#fafafa', whiteSpace: 'nowrap' as const, overflow: 'hidden' };
  return (
    <div style={{ ...paper, width }}>
      <div style={{ background: '#2f6b4f', color: '#fff', fontSize: 34, padding: '12px 28px' }}>🎍 お問い合わせフォームから 福田屋に 届いた 中身（記録）</div>
      <div style={{ padding: '20px 30px 14px' }}>
        <div style={{ fontSize: 28, color: '#666' }}>メールアドレス</div>
        <div style={{ ...box, borderColor: bad ? '#c1121f' : '#bbb' }}>
          <div>{lines[0]}</div>
          {lines.slice(1).map((l) => <Pop key={l} d={d}><div style={{ color: '#c1121f' }}>{l.slice(0, 38)}…</div></Pop>)}
        </div>
        <div style={{ fontSize: 28, color: '#666' }}>お問い合わせの内容</div>
        <div style={{ ...box, whiteSpace: 'normal' }}>{msg}</div>
      </div>
    </div>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Form lines={REC.sent.attack.email_lines} msg={REC.sent.attack.message} bad width={1100} d={at(0.45)} />
      <Pop d={at(0.66)}><Row gap={40}><Title size={54}>メールヘッダ <span style={{ color: C.red }}>インジェクション</span></Title><Sticker>CWE-93</Sticker></Row></Pop>
    </Center>
  );
};

/** ご意見カード */
const Opinion: React.FC<{ two?: number; from?: string }> = ({ two, from = '太郎' }) => (
  <div style={{ ...paper, background: '#fff8dc', width: 760, padding: '30px 40px', fontSize: 40, lineHeight: 1.5 }}>
    <div style={{ textAlign: 'center', fontSize: 44, color: '#2f6b4f' }}>📝 ご意見カード</div>
    <div style={{ fontSize: 30, color: '#777', marginTop: 10 }}>返事の あて先</div>
    <div style={{ borderBottom: '3px solid #c9b98a' }}>{from}</div>
    <div style={{ borderBottom: '3px solid #c9b98a', height: 62, color: '#c1121f', whiteSpace: 'nowrap' }}>{two === undefined ? null : <Pop d={two}>写しを 町の 120 軒にも 届ける</Pop>}</div>
    <div style={{ fontSize: 30, color: '#777', marginTop: 14 }}>中身</div>
    <div>{two === undefined ? 'のし餅は いつ 買えますか？' : '「お年玉 1 万円 プレゼント」'}</div>
  </div>
);
/** 封筒の表 */
const Envelope: React.FC<{ bad?: number; from?: string }> = ({ bad, from = '太郎' }) => (
  <div style={{ ...paper, borderRadius: 10, background: '#f3e3c3', width: 760, height: 400, padding: '34px 44px', fontSize: 42, lineHeight: 1.6 }}>
    <div style={{ fontSize: 30, color: '#8a5a2b' }}>✉️ 封筒の 表</div>
    <div>差出人：福田屋</div>
    <div>あて先：店長</div>
    <div>返事は：{from}</div>
    {bad === undefined ? null : <Pop d={bad}><div style={{ color: '#c1121f', whiteSpace: 'nowrap' }}>写しを 町の 120 軒にも 届ける</div></Pop>}
  </div>
);
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={70}>
        <Opinion from="花子" />
        <Pop d={at(0.6)}><Envelope from="花子" /></Pop>
      </Row>
      <Pop d={at(0.3)}><Title size={52}>🧑‍🍳 アルバイトの 人が <span style={{ color: C.gold }}>書き写す</span></Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={110}>
        <Actor icon="🦹" name="ある人" />
        <Opinion two={at(0.55)} />
      </Row>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const w = { width: 760, boxSizing: 'border-box' as const, textAlign: 'center' as const, padding: '20px 30px' };
  return (
    <Center gap={40}>
      <Row gap={70}>
        <Envelope bad={at(0.06)} />
        <Pop d={at(0.38)}><Col gap={10}><Title size={150}>🏘️🏘️🏘️</Title><Title size={56} color={C.red}>📮 120 軒に 配る</Title></Col></Pop>
      </Row>
      <Row gap={50}>
        <Pop d={at(0.64)}><Card color={C.gold} style={w}><Title size={46}>封筒の 表 ＝ メールの <span style={{ color: C.gold }}>ヘッダ</span></Title></Card></Pop>
        <Pop d={at(0.84)}><Card style={w}><Title size={46}>便せん ＝ 本文</Title></Card></Pop>
      </Row>
    </Center>
  );
};

const code = (snippet: typeof K.CODE, fontSize: number, ...steps: [number[], number][]) => () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={snippet} maxLines={11} steps={[{ lines: [], at: 0 }, ...steps.map(([lines, d]) => ({ lines, at: at(d) }))]} fontSize={fontSize} width={1720} />
    </Center>
  );
};
const Code = code(K.CODE, 42, [[8], 0.3], [[9], 0.62]);
const Fix = code(K.FIX, 36, [[13, 14], 0.16], [[18], 0.52]);

/** 作られたメールのヘッダ（記録の head）。1 行ずつ番号をつける */
const Head: React.FC<{ v: Got; bad?: number }> = ({ v, bad }) => (
  <Card style={{ width: 1100, boxSizing: 'border-box', padding: '22px 30px' }}>
    <Label>できた メールの ヘッダ（記録）</Label>
    {v.head.map((l, i) => {
      const hot = bad !== undefined && i === 4;
      const line = <div style={{ display: 'flex', gap: 24, padding: '9px 14px', borderRadius: 10, background: hot ? `${C.red}33` : 'transparent' }}><Mono size={34} color={C.dim}>{String(i + 1)}</Mono><Mono size={34} color={hot ? C.red : C.text}>{hot ? `${l.slice(0, 41)}…` : l}</Mono></div>;
      return hot ? <Pop key={l} d={bad}>{line}</Pop> : <div key={l}>{line}</div>;
    })}
  </Card>
);
const Normal = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={48} color={GREEN}>👩 花子さん：「{EX.normal.mail?.body}」</Title>
      <Row gap={44}>
        <Pop d={at(0.4)}><Head v={EX.normal} /></Pop>
        <Pop d={at(0.68)}><Count v={EX.normal} width={560} /></Pop>
      </Row>
    </Center>
  );
};
const Attack = () => {
  const at = useAt();
  const [before, after] = REC.sent.attack.raw.split('%0D%0A');
  return (
    <Center gap={44}>
      <Title size={48} color={C.red}>🦹 攻撃者が 送った文字（記録）</Title>
      <Card color={C.red} style={{ width: 1640, boxSizing: 'border-box', padding: '34px 44px', lineHeight: 1.8 }}>
        <Mono size={46}>{before}</Mono>
        <Pop d={at(0.24)} style={{ display: 'inline-block' }}><div style={{ background: C.gold, borderRadius: 8, padding: '0 10px', marginLeft: 8, lineHeight: 1.4 }}><Mono size={46} color="#111">%0D%0A</Mono></div></Pop>
        <Pop d={at(0.44)}><Mono size={46} color={C.red}>{after.slice(0, 52)}…</Mono></Pop>
      </Card>
      <Row gap={50}>
        <Pop d={at(0.3)}><Card color={C.gold} style={{ width: 760, boxSizing: 'border-box', textAlign: 'center' }}><Title size={44}><span style={{ color: C.gold }}>%0D%0A</span> ＝ 改行</Title></Card></Pop>
        <Pop d={at(0.66)}><Card color={C.red} style={{ width: 760, boxSizing: 'border-box', textAlign: 'center' }}><Title size={44}><span style={{ color: C.red }}>Bcc</span> ＝ こっそり 写しを 送る</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Raw = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={48} color={C.red}>ヘッダが 4 行 → {EX.attack.head.length} 行に</Title>
      <Row gap={44}>
        <Head v={EX.attack} bad={at(0.2)} />
        <Pop d={at(0.64)}><Count v={EX.attack} width={560} /></Pop>
      </Row>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  const w = { width: 720, boxSizing: 'border-box' as const, padding: '22px 30px' };
  return (
    <Center>
      <Row gap={60}>
        <Inbox who="知らない人に 届いた 1 通（記録）" m={SPAM} bad width={900} />
        <Col gap={30}>
          <Card color={C.red} style={w}><Title size={44}>本文 → 攻撃者が 書いた</Title></Card>
          <Pop d={at(0.24)}><Card color={C.red} style={w}><Title size={44}>差出人 → <span style={{ color: C.red }}>本物の お店</span></Title></Card></Pop>
          <Pop d={at(0.52)}><Card color={C.gold} style={w}><Title size={44}>Bcc の 行 → 消えて 見えない</Title></Card></Pop>
        </Col>
      </Row>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={60} color={C.gold}>CVE-2026-2442（2026 年 3 月 公表）</Title>
      <Pop d={at(0.24)}><Card color={C.fire} style={{ width: 1300, boxSizing: 'border-box', textAlign: 'center' }}><Label>WordPress の プラグイン</Label><Title size={72}>🧩 Pagelayer</Title><div style={{ height: 10 }} /><Title size={40} color={C.dim}>2.0.7 まで</Title></Card></Pop>
      <Pop d={at(0.64)}><Title size={52}>お問い合わせフォームの 入力から <span style={{ color: C.red }}>改行を 取り除いていない</span></Title></Pop>
    </Center>
  );
};
const Cvss = () => <CvssCard score="5.3" sev="Medium" source="CVSS 3.1（NVD に掲載）" at={useAt()} chips={[['PR:N', 'ログイン なしで'], ['I:L', '宛先を 足せる'], ['条件つき', '差し込む 設定だけ']]} />;
const Patch = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}><Title size={72} color={C.dim}>2.0.7</Title><Title size={72} color={C.fire}>→</Title><Title size={96} color={GREEN}>2.0.8</Title></Row>
      <Pop d={at(0.26)}>
        <Card color={GREEN} style={{ width: 1500, boxSizing: 'border-box', textAlign: 'center' }}>
          <Label>変更の 記録（2026 年 2 月 16 日の 版）</Label>
          <Mono size={42}>{'Sanitized the contact form "Reply-To" header\nto prevent CRLF injection.'}</Mono>
        </Card>
      </Pop>
      <Pop d={at(0.76)}><Title size={50}>さっきの コードと 同じ <span style={{ color: C.gold }}>Reply-To</span> の 行</Title></Pop>
    </Center>
  );
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={80}>
        <Actor icon="🧑‍🍳" name="アルバイトの 人" />
        <Opinion two={0} />
        <Pop d={at(0.76)}><Title size={64} color={C.red}>🙅<br />写さずに<br />返す</Title></Pop>
      </Row>
      <Pop d={at(0.34)}><Title size={54} color={GREEN}>決まり：あて先は 1 人分だけ</Title></Pop>
    </Center>
  );
};
const Screen: React.FC<{ who: string; v: Got }> = ({ who, v }) => {
  const color = v.shop ? '#1f7a4d' : '#c1121f';
  return (
    <Col gap={26}>
      <Title size={46} color={v.shop ? GREEN : C.red}>{who}</Title>
      <div style={{ ...paper, width: 780 }}>
        <div style={{ background: '#2f6b4f', color: '#fff', fontSize: 32, padding: '12px 28px' }}>🎍 おもちの 福田屋　お問い合わせ</div>
        <div style={{ padding: '34px 20px', fontSize: 38, textAlign: 'center', color, whiteSpace: 'nowrap' }}>{v.shop ? '✅' : '⛔'} {v.screen}</div>
      </div>
      <Row><Count v={v} width={780} /></Row>
    </Col>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={70} align="flex-start">
        <Pop d={at(0.12)}><Screen who="🦹 同じ 攻撃" v={SO.attack} /></Pop>
        <Pop d={at(0.66)}><Screen who="👩 花子さんの 質問" v={SO.normal} /></Pop>
      </Row>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  const w = { width: 1560, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={36}>
      <Pop d={at(0.12)}>
        <Card color={GREEN} style={w}>
          <Title size={46}>🐍 メールの 部品（EmailMessage）に 改行を 入れると（記録）</Title>
          <div style={{ height: 18 }} />
          <Mono size={36} color={C.red}>{REC.part.replace('contain ', 'contain\n')}</Mono>
        </Card>
      </Pop>
      <Pop d={at(0.64)}><Card color={GREEN} style={w}><Title size={46}>⏱️ 同じ人が 送れる 回数を 決める</Title></Card></Pop>
      <Pop d={at(0.82)}><Card color={GREEN} style={w}><Title size={46}>📈 送った メールの 数を 見張る</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={54}>
      <Pop d={at(0.06)}><Title size={60}>ヘッダは 1 行に 1 つ　改行で <span style={{ color: C.red }}>宛先を 足される</span></Title></Pop>
      <Pop d={at(0.54)}><Title size={68} color={GREEN}>入力は 形を 確かめる</Title></Pop>
      <Pop d={at(0.74)}><Title size={68} color={GREEN}>ヘッダは 部品に 作らせる</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-93', '改行を 無害に していない'], ['OWASP Top 10:2025 A05', 'インジェクション'], ['ASVS V1.3.11', 'メールに 渡す前に 無害にする']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { width: 700, height: 150, boxSizing: 'border-box' as const, textAlign: 'center' as const, padding: '18px 30px' };
  return (
    <Center gap={40}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>これだけで 防げる？</Title></Row>
      <Pop d={at(0.14)}><Card color={C.fire} style={{ width: 1440, boxSizing: 'border-box', textAlign: 'center' }}><Title size={48}>メールアドレスの 欄は 1 行だけ（改行は 打てない）</Title><div style={{ height: 14 }} /><Mono size={42} color={C.gold}>{'<input type="email">'}</Mono></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.66)}><Card style={w}><Label>A</Label><Title size={44}>防げる</Title></Card></Pop>
        <Pop d={at(0.76)}><Card style={w}><Label>B</Label><Title size={44}>防げない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={64} color={GREEN}>B　防げない</Title>
      <Pop d={at(0.18)}><Card color={C.red} style={{ width: 1500, boxSizing: 'border-box', textAlign: 'center' }}><Label>画面を 通さずに 送った文字（記録）</Label><Mono size={42}>email=taro%40example.com<span style={{ color: C.gold }}>%0D%0A</span><span style={{ color: C.red }}>Bcc%3A%20…</span></Mono></Card></Pop>
      <Pop d={at(0.66)}><Title size={56}>確かめるのは <span style={{ color: GREEN }}>🖥️ サーバーの 側</span></Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ご意見カードと、封筒の表" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab90_mail_header" />,
  code: Code,
  normal: Normal,
  attack: Attack,
  raw: Raw,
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
  outro: () => <OutroCard lab="lab90_mail_header" at={useAt()} />,
};
