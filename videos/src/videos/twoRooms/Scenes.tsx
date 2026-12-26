import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { useCurrentFrame } from 'remotion';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab105.json';

const EX = REC.exercise;
const HALF = REC.halfway;
const SO = REC.solution;
const ROOMS = REC.rooms;
const INK = '#222';
const SKY = '#7dd3fc';
const HANAKO = EX.two.opened[0];

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const wide = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;
const Big: React.FC<{ children: React.ReactNode; s?: number }> = ({ children, s = 110 }) => <div style={{ fontSize: s, lineHeight: 1.2 }}>{children}</div>;
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;

/** 送った文字。205 は緑、308 は赤で見せる */
const Body: React.FC<{ text: string; size?: number }> = ({ text, size = 56 }) => (
  <span style={{ fontFamily: mono, fontWeight: 800, fontSize: size, whiteSpace: 'pre', color: C.text }}>
    {text.split(/(205|308)/).map((t, i) => <span key={i} style={{ color: t === '205' ? GREEN : t === '308' ? C.red : undefined }}>{t}</span>)}
  </span>
);

/** 部屋のドア。open で開いて、中の明かりが見える */
const Door: React.FC<{ no: string; open: boolean; h?: number }> = ({ no, open, h = 330 }) => (
  <div style={{ width: h * 0.58, height: h, background: open ? '#fde68a' : '#3b2417', border: `10px solid ${open ? C.red : '#a16207'}`, borderRadius: 12, boxSizing: 'border-box', position: 'relative', boxShadow: open ? `0 0 60px ${C.gold}88` : '0 16px 40px #0008' }}>
    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: open ? '34%' : '100%', background: '#8b5a2b', borderRight: open ? '8px solid #5b3a1a' : 'none', boxSizing: 'border-box' }} />
    {open && <div style={{ position: 'absolute', right: 6, bottom: 10, fontSize: h * 0.24 }}>🧳</div>}
    <div style={{ position: 'absolute', left: '50%', top: 18, transform: 'translateX(-50%)', background: '#fff', borderRadius: 8, padding: '2px 14px', fontFamily: mono, fontWeight: 800, fontSize: h * 0.13, color: INK }}>{no}</div>
  </div>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={34}>
      <Row gap={70}>
        <Pop><Card color={C.gold} style={col(860, 400)}><Title size={38} color={C.dim}>📱 205 号室の 太郎さんが 送った 文字</Title><Body text={EX.two.body} size={60} /><Pop d={at(0.5)}><Title size={44}>部屋番号が <span style={{ color: C.gold }}>2 つ</span></Title></Pop></Card></Pop>
        <Go d={at(0.6)} />
        <Door no={HANAKO} open={f > at(0.74)} h={400} />
      </Row>
      <Pop d={at(0.76)}><Title size={60}>花子さんの 部屋の <span style={{ color: C.red }}>ドアが 開いた</span></Title></Pop>
      <Note>手元のテスト用アプリの記録（ホテルも 人も 架空）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Card color={GREEN} style={col(740, 430)}><Big s={90}>🛎️</Big><Title size={46}>受付は 1 つ目</Title><Mono size={76} color={GREEN}>205</Mono><Title size={40}>「本人の 部屋だ」</Title></Card>
        <Pop d={at(0.5)}><Card color={C.red} style={col(740, 430)}><Big s={90}>🔑</Big><Title size={46}>鍵の 機械は 2 つ目</Title><Mono size={76} color={C.red}>308</Mono><Title size={40}>開ける</Title></Card></Pop>
      </Row>
      <Pop d={at(0.75)}><Row gap={40}><Title size={52}>同じ 文字なのに、見た ところが 違う</Title><Sticker>CWE-235</Sticker></Row></Pop>
    </Center>
  );
};

const Say: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = '#fff' }) => (
  <div style={{ background: color, color: INK, borderRadius: 30, padding: '20px 36px', fontFamily: sans, fontWeight: 900, fontSize: 44, lineHeight: 1.3, textAlign: 'center', whiteSpace: 'nowrap' }}>{children}</div>
);
/** 受付に出す紙。look で見ている段に色が付く */
const Paper: React.FC<{ rows: string[]; look?: number; d?: number[]; color?: string }> = ({ rows, look, d = [], color = GREEN }) => (
  <div style={{ width: 380, background: '#fff', borderRadius: 10, boxShadow: '0 18px 40px #0008', padding: '26px 30px', boxSizing: 'border-box', fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center' }}>
    <div style={{ fontSize: 29, marginBottom: 18, whiteSpace: 'nowrap' }}>部屋を 開けて ください</div>
    {rows.map((r, i) => (
      <Pop key={i} d={d[i] ?? 0}>
        <div style={{ fontFamily: mono, fontSize: 80, lineHeight: 1.25, border: `7px solid ${look === i ? color : '#cbd5e1'}`, borderRadius: 14, marginBottom: 14, opacity: look === undefined || look === i ? 1 : 0.35 }}>{r}</div>
      </Pop>
    ))}
  </div>
);
const Who: React.FC<{ icon: string; name: string }> = ({ icon, name }) => (
  <div style={{ width: 380, textAlign: 'center', whiteSpace: 'nowrap' }}><Big s={190}>{icon}</Big><Title size={44}>{name}</Title></div>
);
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={70}><Who icon="🧔" name="太郎さん（205）" /><Pop d={at(0.2)}><Paper rows={['205', '308']} d={[at(0.6), at(0.78)]} /></Pop><Who icon="💁" name="受付" /></Row>
      <Pop d={at(0.42)}><Title size={50}>部屋番号が、<span style={{ color: C.gold }}>2 つ</span></Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={60}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}><Pop d={at(0.24)}><Say color="#d1fae5">「205、ご本人ですね」</Say></Pop><Who icon="💁" name="受付" /></div>
        <Paper rows={['205', '308']} look={0} />
        <Go d={at(0.6)} />
        <Pop d={at(0.76)}><Who icon="🧑‍🔧" name="奥の 鍵の 係" /></Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={50}>同じ 紙を、<span style={{ color: C.red }}>そのまま 回す</span></Title></Pop>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={40}>
      <Row gap={60}>
        <Paper rows={['205', '308']} look={1} color={C.red} />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}><Pop d={at(0.2)}><Say color="#fee2e2">「308 ですね」</Say></Pop><Who icon="🧑‍🔧" name="鍵の 係" /></div>
        <Go d={at(0.66)} />
        <Door no="308" open={f > at(0.78)} h={400} />
      </Row>
      <Pop d={at(0.42)}><Title size={50}>「<span style={{ color: GREEN }}>確かめ済み</span>の 紙だ」と 思っている</Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const line = (a: string, b: string, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={box(640)}><Title size={46}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={box(860)}><Title size={46}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={30}>
      {line('📄 紙', 'サーバーに 届く 文字', at(0.02))}
      {line('💁 受付', '確かめる コード', at(0.2))}
      {line('🧑‍🔧 鍵の 係', '実際に 動く コード', at(0.36))}
      <Pop d={at(0.58)}><Title size={44} color={C.dim}>HTTP パラメータ汚染　CWE-235</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.26) }, { lines: [9], at: at(0.62) }]} fontSize={38} width={1700} />
      <Row gap={70}>
        <Pop d={at(0.28)}><Title size={44} color={GREEN}>7　1 つ目を 確かめる</Title></Pop>
        <Pop d={at(0.64)}><Title size={44} color={C.red}>9　全部 そのまま 渡す</Title></Pop>
      </Row>
    </Center>
  );
};
type Try = { body: string; status: number; opened: string[] };
const Sent: React.FC<{ r: Try; dStatus: number; dDoor: number; door: string; good: boolean }> = ({ r, dStatus, dDoor, door, good }) => {
  const f = useCurrentFrame();
  const at = useAt();
  const opened = r.opened.includes(door);
  return (
    <>
      <Pop d={at(0.04)}><Card style={{ ...wide, width: 1560 }}><Title size={36} color={C.dim}>太郎さん（205 号室）が 送った 文字</Title><div style={{ height: 10 }} /><Body text={r.body} size={64} /></Card></Pop>
      <Row gap={70}>
        <Pop d={dStatus}><Card color={r.status === 200 ? C.gold : GREEN} style={col(620, 330)}><Title size={40} color={C.dim}>返事</Title><Mono size={110} color={r.status === 200 ? C.gold : GREEN}>{r.status}</Mono><Title size={42}>{r.status === 200 ? '通った' : '禁止'}</Title></Card></Pop>
        <Row gap={36}><Door no={door} open={opened && f > dDoor} h={330} /><Pop d={dDoor}><Title size={50} color={good ? GREEN : C.red}>{opened ? '開いた' : '開かない'}</Title></Pop></Row>
      </Row>
    </>
  );
};
const One = () => { const at = useAt(); return <Center gap={44}><Sent r={EX.other} dStatus={at(0.5)} dDoor={at(0.8)} door="308" good /></Center>; };
const Two = () => {
  const at = useAt();
  return <Center gap={34}><Sent r={EX.two} dStatus={at(0.42)} dDoor={at(0.62)} door={HANAKO} good={false} /><Pop d={at(0.74)}><Title size={48}>308 号室は、<span style={{ color: C.red }}>花子さんの 部屋</span></Title></Pop></Center>;
};

/** 40 室の一覧。open 件目までのドアが開く */
const Floors: React.FC<{ opened: string[]; n: number; h?: number }> = ({ opened, n, h = 84 }) => {
  const set = new Set(opened.slice(0, n));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 146px)', gap: 10 }}>
      {ROOMS.map((r) => {
        const x = set.has(r);
        return <div key={r} style={{ height: h, boxSizing: 'border-box', borderRadius: 10, border: `4px solid ${x ? C.red : '#a16207'}`, background: x ? '#fde68a' : '#3b2417', color: x ? INK : '#d6b48a', fontFamily: mono, fontWeight: 800, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>{r}<span style={{ fontSize: 28 }}>{x ? '開' : '🔒'}</span></div>;
      })}
    </div>
  );
};
const All = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.max(0, Math.min(EX.all.length, Math.floor(((f - at(0.06)) / (at(0.42) - at(0.06))) * EX.all.length)));
  return (
    <Center gap={30}>
      <Floors opened={EX.all} n={n} />
      <Pop d={at(0.34)}><Title size={60}>{ROOMS.length} 室の うち <span style={{ color: C.red }}>{EX.all.length} 室が 開いた</span></Title></Pop>
      <Pop d={at(0.6)}><Card style={{ ...wide, padding: '18px 40px' }}><Title size={32} color={C.dim}>受付の 記録（308 号室が 開いた とき）</Title><div style={{ height: 6 }} /><Mono size={44} color={GREEN}>{EX.two.log}</Mono></Card></Pop>
      <Note>部屋の 数は、この演習で 決めた 数</Note>
    </Center>
  );
};
const Readers = () => {
  const at = useAt();
  const R = REC.readers;
  const row = (tool: string, lang: string, got: string, say: string, d: number) => (
    <Pop d={d}><Card style={{ width: 1640, boxSizing: 'border-box', padding: '12px 40px', display: 'flex', alignItems: 'center' }}>
      <div style={{ width: 760 }}><Mono size={42} color={C.gold}>{tool}</Mono><div style={{ fontFamily: sans, fontWeight: 500, fontSize: 28, color: C.dim }}>{lang}</div></div>
      <div style={{ width: 420, textAlign: 'center' }}><Body text={got} size={48} /></div>
      <div style={{ flex: 1, textAlign: 'right' }}><Title size={44}>{say}</Title></div>
    </Card></Pop>
  );
  return (
    <Center gap={18}>
      <Body text={EX.two.body} size={58} />
      {row('URLSearchParams.get', 'JavaScript（Node.js）', R.get, '1 つ目', at(0.2))}
      {row('dict(parse_qsl(…))', 'Python', R.dict, '2 つ目', at(0.32))}
      {row('querystring.parse', 'JavaScript（Node.js）', R.parse.join(', '), '両方', at(0.44))}
      <Pop d={at(0.74)}><Title size={48}>故障では ない。<span style={{ color: C.gold }}>決まりが そろって いない</span></Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={58} color={C.gold}>CVE-2026-142641（2026 年 12 月 公表）</Title>
      <Pop d={at(0.25)}><Card color={C.fire} style={wide}><Title size={74}>Laravel</Title><div style={{ height: 10 }} /><Title size={38} color={C.dim}>PHP で サイトを 作る ための、人気の 土台</Title></Card></Pop>
      <Pop d={at(0.6)}><Title size={40}>直した 版：<span style={{ color: GREEN }}>13.43.0 ／ 12.73.0</span></Title></Pop>
    </Center>
  );
};
const Cause = () => {
  const at = useAt();
  return (
    <Center gap={38}>
      <Row gap={40}>
        <Pop d={at(0.03)}><Card color={C.gold} style={col(700, 190)}><Mono size={44}>photo ＝ 📎 ファイル</Mono></Card></Pop>
        <Pop d={at(0.14)}><Card color={C.gold} style={col(700, 190)}><Mono size={44}>photo ＝（空の 文字）</Mono></Card></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.34)}><Card color={GREEN} style={col(700, 250)}><Title size={42}>🔍 検査は、空の ほうを 見る</Title><Title size={50} color={GREEN}>「何も ない」と 通す</Title></Card></Pop>
        <Pop d={at(0.62)}><Card color={C.red} style={col(700, 250)}><Title size={42}>💾 保存は、ファイルを 見る</Title><Title size={50} color={C.red}>検査して いない ファイル</Title></Card></Pop>
      </Row>
      <Note>CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Note>
    </Center>
  );
};
const Cvss = () => <CvssCard score="5.3" sev="Medium" source="CVSS 3.1（GitHub）" at={useAt()} chips={[['PR:N', 'ログインは いらない'], ['C:N', '読まれる 影響は なし'], ['I:L', '書き換えの 影響は 低い']]} />;

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={70}>
        <div style={{ position: 'relative' }}><Paper rows={['205', '308']} /><div style={{ position: 'absolute', left: 40, top: 190 }}><Pop d={at(0.2)}><Sticker size={48} color={C.red}>受け取らない</Sticker></Pop></div></div>
        <Who icon="💁" name="受付" />
        <Go d={at(0.5)} />
        <Pop d={at(0.6)}><div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}><Paper rows={['205']} look={0} /><Title size={42} color={GREEN}>受付が 書いた 新しい 紙</Title></div></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.14) }, { lines: [9], at: at(0.6) }]} fontSize={34} width={1780} />
      <Row gap={70}>
        <Pop d={at(0.18)}><Title size={44} color={GREEN}>7　1 つだけで、本人の 部屋</Title></Pop>
        <Pop d={at(0.64)}><Title size={44} color={GREEN}>9　確かめた 値だけ</Title></Pop>
      </Row>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Pop d={at(0.04)}><Row gap={40}><Body text={SO.two.body} size={54} /><Title size={60} color={C.fire}>→</Title><Pop d={at(0.24)}><Mono size={76} color={GREEN}>{SO.two.status}</Mono></Pop></Row></Pop>
      <Pop d={at(0.4)}><Floors opened={SO.all} n={SO.all.length} h={76} /></Pop>
      <Pop d={at(0.52)}><Title size={56}>開いた ドア　{EX.all.length} 室 → <span style={{ color: GREEN }}>{SO.all.length} 室</span></Title></Pop>
      <Pop d={at(0.74)}><Row gap={30}><Body text={SO.own.body} size={44} /><Title size={44}>→ <span style={{ color: GREEN }}>{SO.own.status}</span>　自分の 部屋は {SO.own.opened.length ? '開く' : '開かない'}</Title></Row></Pop>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.12)}><Card color={GREEN} style={wide}><Title size={46}>🔑 鍵の 機械でも、もう一度 確かめる</Title><div style={{ height: 14 }} /><Title size={38} color={C.dim}>「どの 部屋か」だけで なく「だれの 頼みか」も 受け取る</Title></Card></Pop>
      <Pop d={at(0.6)}><Card color={GREEN} style={wide}><Title size={46}>🧪 テストに、同じ 項目を 2 つ 送る 場合を 足す</Title><div style={{ height: 14 }} /><Body text="room=205&room=308" size={44} /></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.1)}><div><Title size={60}>確かめる 人と 動かす 人が、別の 値を 見ると</Title><Title size={84} color={C.red}>守りは 抜ける</Title></div></Pop>
      <Pop d={at(0.64)}><Title size={64}><span style={{ color: GREEN }}>確かめた 値だけを</span>、次に 渡す</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-235', '余分な 項目の 扱いの 不備'], ['OWASP Top 10:2025 A10', '例外的な 状況の 扱いの 不備'], ['ASVS V15.3.7', 'パラメータ汚染への 守りが ある こと']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(700, 110), padding: '24px 30px' };
  return (
    <Center gap={30}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>「room=」が 2 回なら 断る。安全？</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.16) }]} fontSize={34} width={1600} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.62)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.74)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ 開く</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={34}>
      <Title size={58} color={C.red}>B　まだ 開く</Title>
      <Pop d={at(0.1)}><Card style={{ ...wide, width: 1560 }}><Body text={HALF.spell.body} size={62} /><div style={{ height: 10 }} /><Title size={40} color={C.dim}><Mono size={40} color={C.gold}>ro%6Fm</Mono> は、読むと <Mono size={40} color={C.gold}>room</Mono></Title></Card></Pop>
      <Row gap={60}>
        <Pop d={at(0.55)}><Card color={C.gold} style={col(620, 270)}><Title size={38} color={C.dim}>「room=」の 数</Title><Title size={64}>1 回</Title><Title size={38}>返事は {HALF.spell.status}</Title></Card></Pop>
        <Row gap={36}><Door no={HALF.spell.opened[0]} open={f > at(0.82)} h={300} /><Pop d={at(0.82)}><Title size={50} color={C.red}>開いた</Title></Pop></Row>
      </Row>
      <Note>惜しい 直し方（halfway.py）を 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="部屋番号が 2 つある紙" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab105_two_rooms" />,
  code: Code,
  one: One,
  two: Two,
  all: All,
  readers: Readers,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  cve: Cve,
  cause: Cause,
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
  outro: () => <OutroCard lab="lab105_two_rooms" at={useAt()} />,
};
