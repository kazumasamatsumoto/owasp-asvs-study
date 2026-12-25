import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab91.json';

type Got = { sender: string; message: { type: string; address: string }; opened: string; after: string; slip: { paid_by: string; yen: number; item: string; to: string } };
const EX: Record<string, Got> = REC.exercise;
const HALF: Record<string, Got> = REC.halfway;
const SO: Record<string, Got> = REC.solution;
const INK = '#222';
const BAD = '#c1121f';
const OK = '#1f7a4d';

const Row: React.FC<{ children: React.ReactNode; gap?: number; align?: string }> = ({ children, gap = 36, align = 'center' }) => <div style={{ display: 'flex', alignItems: align, justifyContent: 'center', gap }}>{children}</div>;
const Col: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 28 }) => <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap }}>{children}</div>;
const paper = { background: '#fff', borderRadius: 22, overflow: 'hidden', fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 24px 60px #0008', boxSizing: 'border-box' as const };

/** 荷物の送り状（記録の slip） */
const Slip: React.FC<{ v: Got; bad?: boolean; width?: number; d?: number }> = ({ v, bad, width = 760, d = 0 }) => (
  <div style={{ ...paper, width, background: '#fffbea' }}>
    <div style={{ background: '#8a5a2b', color: '#fff', fontSize: 32, padding: '12px 28px' }}>📦 荷物の 送り状（記録）</div>
    <div style={{ padding: '22px 32px 28px', fontSize: 38, lineHeight: 1.6 }}>
      <div><span style={{ color: '#777' }}>品物　　</span>{v.slip.item}</div>
      <div><span style={{ color: '#777' }}>支払い　</span>{v.slip.paid_by}さん {v.slip.yen.toLocaleString('en-US')} 円</div>
      <div style={{ marginTop: 14, paddingTop: 14, borderTop: '3px solid #d8c9a0' }}>
        <div style={{ fontSize: 30, color: '#777' }}>送り先</div>
        <Pop d={d} style={{ transformOrigin: 'left' }}><div style={{ fontSize: 58, color: bad ? BAD : OK, whiteSpace: 'nowrap' }}>{bad ? '❗' : '🏠'} {v.slip.to}</div></Pop>
      </div>
    </div>
  </div>
);

/** ブラウザの窓 */
const Win: React.FC<{ url: string; color?: string; width?: number; children: React.ReactNode }> = ({ url, color = '#1f5a8a', width = 760, children }) => (
  <div style={{ ...paper, width }}>
    <div style={{ background: color, padding: '12px 20px' }}><div style={{ background: '#fff', borderRadius: 30, padding: '6px 24px', fontSize: 30, whiteSpace: 'nowrap' }}>{url}</div></div>
    <div style={{ padding: '24px 32px 30px', fontSize: 38, lineHeight: 1.55 }}>{children}</div>
  </div>
);
const Shop: React.FC<{ v: Got; bad?: boolean; d?: number; width?: number }> = ({ v, bad, d, width }) => (
  <Win url="https://shop.example" width={width}>
    <div>🦀 {v.slip.item}</div>
    <div style={{ fontSize: 30, color: '#777', marginTop: 10 }}>届け先</div>
    <div style={{ border: '3px solid #bbb', borderRadius: 10, padding: '6px 18px', whiteSpace: 'nowrap' }}>
      {d === undefined ? v.opened : <><span style={{ color: '#aaa', textDecoration: 'line-through', fontSize: 30 }}>{v.opened}</span><Pop d={d} style={{ transformOrigin: 'left' }}><div style={{ color: bad ? BAD : OK }}>{v.after}</div></Pop></>}
    </div>
  </Win>
);
/** 知らせ（記録の sender と message） */
const Msg: React.FC<{ v: Got; bad?: boolean; origin?: number; size?: number; width?: number }> = ({ v, bad, origin, size = 34, width = 1500 }) => (
  <Card color={bad ? C.red : GREEN} style={{ width, boxSizing: 'border-box', padding: '20px 32px' }}>
    <div><Mono size={size} color={C.dim}>data　 </Mono><Mono size={size}>{`{ type: "${v.message.type}", address: "${v.message.address}" }`}</Mono></div>
    {origin === undefined ? null : <Pop d={origin} style={{ transformOrigin: 'left' }}><div style={{ marginTop: 12 }}><Mono size={size} color={C.dim}>origin </Mono><Mono size={size} color={bad ? C.red : GREEN}>{v.sender}</Mono></div></Pop>}
  </Card>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={70}>
        <Win url="https://shop.example" width={760}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 150, lineHeight: 1.2 }}>🦀</div>
            <div style={{ fontSize: 44 }}>本物の かにの お店</div>
            <div style={{ fontSize: 44, color: OK }}>✅ ご注文 ありがとうございます</div>
          </div>
        </Win>
        <Slip v={EX.attack} bad width={820} d={at(0.62)} />
      </Row>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（お店も 人も 住所も 架空。通信は していない）</Title>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={40}>
        <Win url={EX.attack.sender} color="#8a1c2b" width={700}>
          <div style={{ textAlign: 'center' }}><div style={{ fontSize: 60 }}>⛩️ 大吉</div><div style={{ color: '#1a5fb4', textDecoration: 'underline' }}>かにの お店は こちら</div></div>
        </Win>
        <Pop d={at(0.55)}><Title size={44} color={C.red}>こっそり<br />→</Title></Pop>
        <Shop v={EX.attack} bad d={at(0.72)} width={700} />
      </Row>
      <Pop d={at(0.8)}><Row gap={40}><Title size={52}>送り主を <span style={{ color: C.red }}>確かめていない</span></Title><Sticker>CWE-346</Sticker></Row></Pop>
    </Center>
  );
};

/** 受け口に入れるメモ */
const Memo: React.FC<{ to: string; bad?: boolean; stamp?: string; d?: number }> = ({ to, bad, stamp, d = 0 }) => (
  <div style={{ ...paper, borderRadius: 8, background: '#fff8dc', width: 520, padding: '26px 34px', fontSize: 42, lineHeight: 1.5 }}>
    <div style={{ fontSize: 30, color: '#777' }}>📝 メモ</div>
    <div>届け先は</div>
    <div style={{ color: bad ? BAD : INK }}>{to}</div>
    {stamp ? <Pop d={d}><div style={{ display: 'inline-block', marginTop: 14, border: `5px solid ${bad ? BAD : OK}`, color: bad ? BAD : OK, borderRadius: 12, padding: '2px 20px', fontSize: 38, rotate: '-4deg' }}>{stamp}</div></Pop> : null}
  </div>
);
const Room: React.FC<{ to?: string; bad?: boolean; d?: number }> = ({ to, bad, d }) => (
  <Card color={C.gold} style={{ width: 560, boxSizing: 'border-box', textAlign: 'center' }}>
    <Title size={110}>🧑‍💼</Title>
    <Title size={44} color={C.gold}>注文係の 部屋</Title>
    <div style={{ ...paper, borderRadius: 8, marginTop: 20, padding: '14px 20px', fontSize: 36, textAlign: 'left' }}>
      <div style={{ fontSize: 28, color: '#777' }}>伝票の 届け先</div>
      {to ? <Pop d={d} style={{ transformOrigin: 'left' }}><div style={{ color: bad ? BAD : OK }}>{to}</div></Pop> : <div>花子さんの 家</div>}
    </div>
  </Card>
);
const St1 = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60}>
        <Actor icon="🗺️" name="地図の係" />
        <Pop d={at(0.36)}><Memo to="うみ町" /></Pop>
        <Title size={80} color={C.fire}>→</Title>
        <Room to="うみ町" d={at(0.76)} />
      </Row>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={48}>🚪 受け口は <span style={{ color: C.gold }}>だれでも 通る 廊下</span> に 向いている</Title>
      <Row gap={60}>
        <Actor icon="🦹" name="通りがかりの人" d={at(0.3)} />
        <Pop d={at(0.48)}><Memo to="やま町" bad /></Pop>
        <Title size={80} color={C.fire}>→</Title>
        <Room to="やま町" bad d={at(0.78)} />
      </Row>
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
      {line('🧑‍💼 注文係', '🦀 お店のページ', at(0.02))}
      {line('📥 メモの 受け口', <Mono size={50} color={C.gold}>postMessage</Mono>, at(0.28))}
      <Pop d={at(0.6)}><Title size={50}>別の窓から 知らせを 受け取る、ブラウザの 機能</Title></Pop>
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
const Code = code(K.CODE, 42, [[8], 0.36], [[9], 0.64]);
const Fix = code(K.FIX, 32, [[9, 10], 0.14], [[13], 0.66]);

const Send: React.FC<{ v: Got; bad?: boolean; title: string }> = ({ v, bad, title }) => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={46} color={bad ? C.red : GREEN}>{title}</Title>
      <Pop d={at(0.22)}><Msg v={v} bad={bad} width={1300} /></Pop>
      <Row gap={50}>
        <Shop v={v} bad={bad} d={at(0.55)} width={760} />
        <Pop d={at(0.72)}><Slip v={v} bad={bad} width={760} /></Pop>
      </Row>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={44} color={GREEN}>🗺️ お店の 地図の窓から（記録）</Title>
      <Msg v={EX.normal} origin={at(0.36)} />
      <Title size={44} color={C.red}>⛩️ おみくじの ページから（記録）</Title>
      <Msg v={EX.attack} bad origin={at(0.36)} />
      <Pop d={at(0.6)}><Title size={50}><Mono size={50} color={C.gold}>origin</Mono> ＝ ブラウザが 書く、送り主の 名前</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={60} color={C.gold}>CVE-2024-10858（2024 年 12 月 公表）</Title>
      <Pop d={at(0.24)}><Card color={C.fire} style={{ width: 1300, boxSizing: 'border-box', textAlign: 'center' }}><Label>WordPress の プラグイン</Label><Title size={80}>🧩 Jetpack</Title><div style={{ height: 10 }} /><Title size={40} color={C.dim}>13.x 〜 14.0　直ったのは 14.1</Title></Card></Pop>
      <Pop d={at(0.64)}><Title size={52}>知らせの 送り主の <span style={{ color: C.red }}>確かめ方が 甘かった</span></Title></Pop>
    </Center>
  );
};
const Cvss = () => <CvssCard score="6.1" sev="Medium" source="CVSS 3.1（NVD に掲載）" at={useAt()} chips={[['PR:N', 'ログイン なしで'], ['UI:R', '罠のページを 開かせる'], ['条件つき', 'WordPress.com だけ']]} />;
const Patch = () => {
  const at = useAt();
  const box = (v: string, src: string, note: string, bad: boolean) => (
    <Card color={bad ? C.red : GREEN} style={{ width: 1640, boxSizing: 'border-box' }}>
      <Row gap={30}><Title size={54} color={bad ? C.red : GREEN}>{v}</Title><Title size={44}>{note}</Title></Row>
      <div style={{ height: 18 }} />
      <div style={{ textAlign: 'center' }}><Mono size={40}>{src}</Mono></div>
    </Card>
  );
  return (
    <Center gap={34}>
      <Title size={36} color={C.dim}>Jetpack の subscription-modal.js（この 行に 当てはまれば 捨てる）</Title>
      <Pop d={at(0.22)}>{box('14.0', 'if ( ! event.origin.includes( window.location.host ) ) {', '名前が「含まれるか」', true)}</Pop>
      <Pop d={at(0.56)}>{box('14.1', 'if ( subscriptionData.homeUrl !== event.origin ) {', '「ぴったり同じか」', false)}</Pop>
    </Center>
  );
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={120} align="flex-start">
        <Col gap={24}><Memo to="うみ町" stamp="地図の部屋" d={at(0.36)} /><Pop d={at(0.7)}><Title size={50} color={GREEN}>⭕ 伝票を 直す</Title></Pop></Col>
        <Col gap={24}><Memo to="やま町" bad stamp="廊下" d={at(0.42)} /><Pop d={at(0.84)}><Title size={50} color={C.red}>🗑️ 捨てる</Title></Pop></Col>
      </Row>
      <Pop d={at(0.5)}><Title size={48}>はんこは <span style={{ color: C.gold }}>建物（ブラウザ）が 押す</span>。入れた人は 変えられない</Title></Pop>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={60} align="flex-start">
        <Pop d={at(0.1)}><Col gap={26}><Title size={44} color={C.red}>⛩️ おみくじの ページから</Title><Slip v={SO.attack} width={780} d={at(0.3)} /><Title size={42} color={GREEN}>知らせは 捨てた</Title></Col></Pop>
        <Pop d={at(0.55)}><Col gap={26}><Title size={44} color={GREEN}>🗺️ お店の 地図の窓から</Title><Slip v={SO.normal} width={780} /><Title size={42} color={GREEN}>選んだ 実家が 入る</Title></Col></Pop>
      </Row>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  const w = { width: 1560, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={40}>
      <Pop d={at(0.1)}>
        <Card color={GREEN} style={w}>
          <Mono size={40} color={C.gold}>Cross-Origin-Opener-Policy: same-origin-allow-popups</Mono>
          <div style={{ height: 18 }} />
          <Title size={46}>✂️ 開いた側（おみくじの ページ）との つながりを 切る</Title>
          <div style={{ height: 8 }} />
          <Title size={34} color={C.dim}>お店が 自分で開く 地図の窓とは、つながったまま</Title>
        </Card>
      </Pop>
      <Pop d={at(0.7)}><Card color={GREEN} style={w}><Title size={46}>🏠 買う前に、届け先を もう一度 見せる</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={54}>
      <Pop d={at(0.06)}><Title size={62}>別の窓からの 知らせは <span style={{ color: C.red }}>だれでも 送れる</span></Title></Pop>
      <Pop d={at(0.42)}><Title size={66} color={GREEN}>送り主が ぴったり同じか 確かめる</Title></Pop>
      <Pop d={at(0.76)}><Title size={66} color={GREEN}>それから 中身を 使う</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-346', '送り主の サイトを 確かめていない'], ['OWASP Top 10:2025 A07', '認証の失敗'], ['ASVS V3.5.5', '信頼できない 送り主の 知らせは 捨てる']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { width: 700, height: 150, boxSizing: 'border-box' as const, textAlign: 'center' as const, padding: '18px 30px' };
  return (
    <Center gap={36}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>この 直し方で 防げる？</Title></Row>
      <Pop d={at(0.1)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.2) }]} fontSize={34} width={1500} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.72)}><Card style={w}><Label>A</Label><Title size={44}>防げる</Title></Card></Pop>
        <Pop d={at(0.82)}><Card style={w}><Label>B</Label><Title size={44}>防げない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const [, tail] = HALF.lookalike.sender.split('map.example');
  return (
    <Center gap={36}>
      <Title size={64} color={GREEN}>B　防げない</Title>
      <Pop d={at(0.16)}><Card color={C.red} style={{ width: 1500, boxSizing: 'border-box', textAlign: 'center' }}><Label>攻撃者が 用意した 名前（記録）</Label><Mono size={52}>https://<span style={{ color: C.gold }}>map.example</span><span style={{ color: C.red }}>{tail}</span></Mono></Card></Pop>
      <Pop d={at(0.6)}><Slip v={HALF.lookalike} bad width={860} /></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="注文係の、メモの受け口" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab91_window_message" />,
  code: Code,
  normal: () => <Send v={EX.normal} title="🗺️ 花子さんが お店の 地図の窓で 実家を 選んだ（記録）" />,
  attack: () => <Send v={EX.attack} bad title="⛩️ おみくじの ページが 知らせを 送った（記録）" />,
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
  outro: () => <OutroCard lab="lab91_window_message" at={useAt()} />,
};
