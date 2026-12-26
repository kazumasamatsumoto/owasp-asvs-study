import { interpolate, useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { Terminal } from '../../parts/Terminal';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab126.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const LONG = REC.names.long;
const SHORT = REC.names.short;
const INK = '#222';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 14 });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][] }> = ({ items }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 60 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={46} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** 宅配ボックスの扉 1 枚。openAt で開いて、中の荷物が見える */
const Door: React.FC<{ room: string; openAt: number }> = ({ room, openAt }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [openAt, openAt + 12], [0, 1], clamp);
  return (
    <div style={{ width: 420, height: 460, position: 'relative', background: '#1e293b', border: '10px solid #94a3b8', borderRadius: 18, boxSizing: 'border-box', perspective: 1200 }}>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 210 }}>📦</div>
      <div style={{ position: 'absolute', inset: 0, background: '#cbd5e1', transformOrigin: 'left', transform: `rotateY(${-105 * o}deg)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, fontFamily: sans, fontWeight: 900, color: INK, fontSize: 62, backfaceVisibility: 'hidden' }}>
        {room}
        <span style={{ fontSize: 80 }}>🔒</span>
      </div>
    </div>
  );
};
const Keypad: React.FC<{ digits: string; d: number; per?: number }> = ({ digits, d, per = 8 }) => {
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [d, d + digits.length * per], [0, digits.length], clamp));
  return (
    <Row gap={18}>
      {[...digits].map((c, i) => <div key={i} style={{ width: 110, height: 140, boxSizing: 'border-box', border: `5px solid ${C.gold}`, borderRadius: 16, background: '#0a0a0e', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontWeight: 800, fontSize: 90, color: C.gold }}>{i < n ? c : ''}</div>)}
    </Row>
  );
};
/** 全部の部屋の扉。from〜to の間に、開いた数だけ左上から赤くなる */
const Grid: React.FC<{ r: typeof BAD.long; from: number; to: number; cols: number; w: number; h: number; parcels?: boolean }> = ({ r, from, to, cols, w, h, parcels }) => {
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [from, to], [0, r.opened], clamp));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${w}px)`, gap: 5 }}>
      {Array.from({ length: r.rooms }, (_, i) => <div key={i} style={{ width: w, height: h, borderRadius: 5, background: i < n ? C.red : '#475569', fontSize: h * 0.72, lineHeight: `${h}px`, textAlign: 'center' }}>{parcels && r.parcelAt.includes(i) && i < n ? '📦' : ''}</div>)}
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center row gap={90}>
      <Pop><Door room={LONG.room} openAt={at(0.4)} /></Pop>
      <div style={{ width: 1080, display: 'flex', flexDirection: 'column', gap: 34, alignItems: 'center' }}>
        <Pop><Title size={46} color={C.dim}>暗証番号（正しいのは {BAD.long.pin}）</Title></Pop>
        <Keypad digits={BAD.long.tried} d={at(0.08)} />
        <Pop d={at(0.42)}><Title size={66} color={C.red}>花子さんの ボックスが 開いた</Title></Pop>
        <Pop d={at(0.62)}><Grid r={BAD.long} from={at(0.64)} to={at(0.84)} cols={40} w={20} h={20} /></Pop>
        <Pop d={at(0.82)}><Title size={60} color={C.red}>{BAD.long.opened} 部屋、全部</Title></Pop>
        <Note>手元の テスト用アプリの 記録（マンションも 荷物も 架空のもの）</Note>
      </div>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const b = (icon: string, name: string, r: typeof BAD.long, color: string, d: number, size: number) => (
    <Pop d={d}><Card color={color} style={{ ...col(800, 440) }}><Title size={110}>{icon}</Title><div style={{ height: 100, display: 'flex', alignItems: 'center' }}><Title size={size}>{name}</Title></div><Title size={40} color={C.dim}>{r.tried} で 開いた 部屋</Title><Title size={84} color={color}>{r.opened} <span style={{ fontSize: 46 }}>／ {r.rooms} 部屋</span></Title></Card></Pop>
  );
  return (
    <Center gap={40}>
      <Row gap={50}>
        {b('🏢', LONG.name, BAD.long, C.red, 0, 27)}
        {b('🏠', SHORT.name, BAD.short, GREEN, at(0.08), 60)}
      </Row>
      <Pop d={at(0.52)}><Row><Title size={58} color={C.gold}>違いは、名前の 長さだけ</Title><Sticker>CWE-187</Sticker></Row></Pop>
    </Center>
  );
};

/** 10 マスの用紙。名前と合言葉を続けて書く。はみ出した分は、紙の外に薄く出る */
const Slip: React.FC<{ name: string; word: string; s?: number; n?: number; wordAt?: number; outAt?: number }> = ({ name, word, s = 1, n = 10, wordAt = 0, outAt = 0 }) => {
  const f = useCurrentFrame();
  const cells = [...name].map((c) => ({ c, w: false })).concat([...word].map((c) => ({ c, w: true })));
  const w = 104 * s;
  return (
    <div style={{ display: 'flex', background: 'transparent' }}>
      {Array.from({ length: Math.max(n, cells.length) }, (_, i) => {
        const cell = cells[i];
        const out = i >= n;
        const show = cell && (!cell.w || f >= wordAt) && (!out || f >= outAt);
        return <div key={i} style={{ width: w, height: w * 1.15, boxSizing: 'border-box', marginLeft: i === n ? 26 * s : 0, border: out ? `${4 * s}px dashed ${show ? (cell.w ? C.red : C.dim) : 'transparent'}` : `${4 * s}px solid #64748b`, background: out ? 'transparent' : '#fef9e7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 900, fontSize: 66 * s, color: out ? (cell?.w ? C.red : C.dim) : cell?.w ? '#b45309' : INK }}>{show ? cell.c : ''}</div>;
      })}
    </div>
  );
};
const Verdict: React.FC<{ ok: boolean; good?: boolean; children: React.ReactNode }> = ({ ok, good = true, children }) => <Title size={48} color={good ? GREEN : C.red}>{ok ? '⭕' : '❌'} {children}</Title>;

const J1 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={46} color={C.gold}>📝 受付の 用紙（10 マス）　名前 ＋ 合言葉</Title>
      <Pop><Slip name="さくら" word="うみ" wordAt={at(0.3)} s={1.1} /></Pop>
      <Pop d={at(0.5)}><Title size={40} color={C.dim}>↑ 覚えておいた 紙と、マスごとに 比べる ↓</Title></Pop>
      <Pop d={at(0.68)}><Slip name="さくら" word="やま" s={1.1} /></Pop>
      <Pop d={at(0.84)}><Verdict ok={false}>「やま」は 違う、と 分かる</Verdict></Pop>
    </Center>
  );
};
const LONGNAME = 'じゅげむじゅげむごこう';
const J2 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Slip name={LONGNAME} word="うみ" wordAt={at(0.36)} outAt={at(0.2)} s={0.98} /></Pop>
      <Pop d={at(0.42)}><Row gap={60}><Title size={42} color={C.gold}>受付が 見るのは、10 マスの 中だけ</Title><Title size={42} color={C.red}>合言葉は、紙の 外</Title></Row></Pop>
      <Pop d={at(0.7)}><Slip name={LONGNAME} word="やま" s={0.98} /></Pop>
      <Pop d={at(0.84)}><Verdict ok good={false}>何と 書いても「合っています」</Verdict></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={40}><Card style={box(640)}><Title size={46}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(820)}><Title size={46}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={28}>
      {row('📝 用紙', 'bcrypt（ビークリプト）', 0)}
      {row('10 マス', `${REC.limit} バイト`, at(0.24))}
      {row('かな・漢字 1 文字', '3 バイト → 24 文字まで', at(0.42))}
      <Pop d={at(0.68)}><Title size={72} color={C.red}>CWE-187</Title></Pop>
      <Pop d={at(0.71)}><Title size={36} color={C.dim}>文字列の 一部だけの 比較</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={16}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.2) }, { lines: [14], at: at(0.78) }]} fontSize={28} width={1720} />
      <Caps items={[[at(0.21), '9　名前 ＋ 部屋 ＋ 暗証番号 を つないで、bcrypt へ', C.gold], [at(0.78), '14　確かめる ときも、同じ つなぎ方', C.gold]]} />
    </Center>
  );
};
/** バイトの長さを幅にした帯。72 バイトのところに線を引く */
const Bytes: React.FC<{ n: typeof LONG; pin: string; cutAt: number; unit?: number }> = ({ n, pin, cutAt, unit = 18.6 }) => {
  const f = useCurrentFrame();
  const bytes = (c: string) => (c.charCodeAt(0) < 128 ? 1 : 3);
  let used = 0;
  const cells = ([[n.name, '#e2e8f0'], [n.room, C.gold], [pin, C.red]] as const).flatMap(([t, color]) => [...t].map((c) => { used += bytes(c); return { c, color, w: bytes(c) * unit, end: used }; }));
  const cut = f >= cutAt;
  return (
    <div style={{ position: 'relative', width: 90 * unit, height: 150 }}>
      <div style={{ display: 'flex', position: 'absolute', top: 40 }}>
        {cells.map((x, i) => <div key={i} style={{ width: x.w, height: 84, boxSizing: 'border-box', border: '1.5px solid #475569', background: C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 900, fontSize: x.w > 30 ? 42 : 27, color: x.color, opacity: cut && x.end > REC.limit ? 0.32 : 1 }}>{x.c}</div>)}
      </div>
      {cut ? <div style={{ position: 'absolute', left: REC.limit * unit - 4, top: 14, width: 8, height: 134, background: C.red }} /> : null}
    </div>
  );
};
const BytesScene = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Title size={48}>🏢 名前だけで {LONG.chars} 文字 ＝ <span style={{ color: C.red }}>{LONG.nameBytes} バイト</span></Title></Pop>
      <Pop><Bytes n={LONG} pin={BAD.long.tried} cutAt={at(0.38)} /></Pop>
      <Pop d={at(0.38)}><Title size={42} color={C.red}>bcrypt が 読むのは、赤い 線（{REC.limit} バイト）まで</Title></Pop>
      <Pop d={at(0.62)}><Title size={48} color={C.gold}>{LONG.room}も、{BAD.long.tried} も、読まれていない</Title></Pop>
      <Pop d={at(0.82)}><Row gap={36}><Title size={36} color={C.dim}>🏠 短い 名前なら</Title><div style={{ width: 550 }}><Bytes n={SHORT} pin={BAD.short.tried} cutAt={99999} /></div><Title size={36} color={GREEN}>全部 読まれる</Title></Row></Pop>
    </Center>
  );
};
const All = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const p = interpolate(f, [at(0.12), at(0.42)], [0, 1], clamp);
  return (
    <Center gap={30}>
      <Row gap={40}>
        <Card style={col(500, 170)}><Title size={36} color={C.dim}>入れた 番号</Title><Mono size={64} color={C.gold}>{BAD.long.tried}</Mono></Card>
        <Card color={C.red} style={col(560, 170)}><Title size={36} color={C.dim}>開いた 部屋</Title><Title size={70} color={C.red}>{Math.floor(p * BAD.long.opened)} <span style={{ fontSize: 40 }}>／ {BAD.long.rooms}</span></Title></Card>
        <Pop d={at(0.44)}><Card color={C.red} style={col(500, 170)}><Title size={36} color={C.dim}>中の 荷物</Title><Title size={70} color={C.red}>📦 {BAD.long.taken} 個</Title></Card></Pop>
      </Row>
      <Grid r={BAD.long} from={at(0.12)} to={at(0.42)} cols={40} w={36} h={44} parcels />
      <Pop d={at(0.64)}><Title size={46} color={C.gold}>正しい 番号でも {BAD.long.right} 部屋 全部 開く → 気づかない</Title></Pop>
    </Center>
  );
};
const Real = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={46}>Mac に 付いている <span style={{ color: C.gold }}>htpasswd</span>（本物の bcrypt）で 確かめる</Title></Pop>
      <Pop d={at(0.18)}><Title size={42} color={C.dim}>登録した 番号　<Mono size={48} color={GREEN}>{BAD.long.pin}</Mono></Title></Pop>
      <Pop d={at(0.3)}><Terminal title={`🏢 長い 名前（正しいのは ${BAD.long.pin}）`} lines={[REC.real.long.cmd, REC.real.long.out]} at={at(0.42)} perLine={at(0.13)} fontSize={29} width={1760} /></Pop>
      <Pop d={at(0.66)}><Title size={56} color={C.red}>correct ＝ 合っています</Title></Pop>
      <Pop d={at(0.86)}><Terminal title={`🏠 短い 名前（正しいのは ${BAD.short.pin}）`} lines={[REC.real.short.cmd, REC.real.short.out]} at={at(0.86)} perLine={5} fontSize={29} width={1760} /></Pop>
    </Center>
  );
};

const Okta = () => {
  const at = useAt();
  const cell = (t: string, color: string) => <div style={{ border: `4px solid ${color}`, borderRadius: 14, padding: '14px 40px', fontFamily: sans, fontWeight: 900, fontSize: 44, color }}>{t}</div>;
  return (
    <Center gap={24}>
      <Title size={50} color={C.gold}>🔑 Okta（2024 年 7 月 23 日 〜 10 月 30 日）</Title>
      <Pop d={at(0.24)}><Row gap={18}>{cell('利用者の ID', C.text)}<Title size={54}>＋</Title>{cell('ユーザー名', C.text)}<Title size={54}>＋</Title>{cell('パスワード', C.red)}<Title size={54} color={C.fire}>→ bcrypt</Title></Row></Pop>
      <Pop d={at(0.48)}><Card color={C.red} style={{ ...box(1500), padding: '22px 40px' }}><Title size={50} color={C.red}>ユーザー名が 52 文字 以上</Title><div style={{ height: 12 }} /><Title size={34} color={C.dim}>ほかの 条件：多要素認証なし・前に 入ったことが ある・<br />控え（キャッシュ）で 確かめた とき など</Title></Card></Pop>
      <Pop d={at(0.76)}><Title size={46}>パスワードが 違っても、入れる おそれ</Title></Pop>
      <Pop d={at(0.86)}><Title size={42} color={GREEN}>社内で 見つけて、その日に 直した（bcrypt → PBKDF2）</Title></Pop>
      <Note>Okta の お知らせから。悪用されたとは 書かれていない</Note>
    </Center>
  );
};
const Spring = () => {
  const at = useAt();
  return (
    <>
      <div style={{ position: 'absolute', top: 80, left: 0, right: 0 }}><Title size={48} color={C.gold}>CVE-2025-22228　Spring Security（BCryptPasswordEncoder）</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>72 文字を 超える パスワードは、先頭の 72 文字が 同じなら「合っています」</Title></div>
      <CvssCard score="7.4" sev="High" source="CVSS 3.1（開発元）" at={at} chips={[['AV:N', 'ネットワークから'], ['AC:H', '条件は きびしい'], ['C:H / I:H', '読まれる・変えられる']]} />
      <div style={{ position: 'absolute', bottom: 295, left: 0, right: 0 }}><Note>採点は 開発元（NVD の 採点は 無し）。6.4.4・6.3.8 などで 修正済み。2026 年 12 月 26 日 時点</Note></div>
    </>
  );
};

const J3 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.4)}><Row gap={40}><Title size={42} color={C.dim}>名前の 紙</Title><Card style={{ padding: '18px 40px' }}><Title size={48}>{LONGNAME}</Title></Card></Row></Pop>
      <Pop><Title size={46} color={GREEN}>合言葉の 用紙には、合言葉だけ</Title></Pop>
      <Pop d={at(0.14)}><Slip name="" word="うみ" s={1.1} wordAt={at(0.2)} /></Pop>
      <Pop d={at(0.62)}><Slip name="" word="やま" s={1.1} /></Pop>
      <Pop d={at(0.76)}><Verdict ok={false}>名前が 長くても、「やま」は 違うと 分かる</Verdict></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [11], at: at(0.12) }, { lines: [9, 10], at: at(0.5) }]} fontSize={34} width={1720} />
      <Caps items={[[at(0.13), '11　bcrypt に 入れるのは、暗証番号だけ', GREEN], [at(0.5), '9・10　72 バイトより 長ければ、断る', GREEN]]} />
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={50}>
        <Pop d={at(0.08)}><Card color={GREEN} style={col(800, 200)}><Title size={38} color={C.dim}>{OK.long.tried} で 開いた 部屋</Title><Title size={90} color={GREEN}>{OK.long.opened} <span style={{ fontSize: 46 }}>／ {OK.long.rooms}</span></Title></Card></Pop>
        <Pop d={at(0.6)}><Card color={GREEN} style={col(800, 200)}><Title size={38} color={C.dim}>正しい 番号で 開いた 部屋</Title><Title size={90} color={GREEN}>{OK.long.right} <span style={{ fontSize: 46 }}>／ {OK.long.rooms}</span></Title></Card></Pop>
      </Row>
      <Pop><Grid r={OK.long} from={0} to={1} cols={40} w={36} h={44} /></Pop>
      <Pop d={at(0.42)}><Title size={46} color={GREEN}>📦 {OK.long.parcels} 個の 荷物は、1 つも 取られない</Title></Pop>
    </Center>
  );
};
const Check = () => {
  const at = useAt();
  const line = (icon: string, a: string, b: string, d: number) => <Pop d={d}><Card color={GREEN} style={{ ...box(1560), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36, padding: '24px 40px' }}><Title size={64}>{icon}</Title><Title size={42} color={C.dim}>{a}</Title><Title size={56} color={C.fire}>→</Title><Title size={44} color={GREEN}>{b}</Title></Card></Pop>;
  return (
    <Center gap={34}>
      {line('📏', '短い 名前だけで 試す', 'いちばん 長い 名前でも 試す', at(0.02))}
      {line('🔤', '英字だけで 試す', 'かな・漢字（3 バイト）でも 試す', at(0.28))}
      {line('🔐', '長い パスワードも 受け付ける', '上限の ない Argon2id や scrypt', at(0.5))}
      <Note>もう 1 つ、違う パスワードで「入れないこと」を 試すのも、忘れずに</Note>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><Title size={66}>bcrypt は、<span style={{ color: C.red }}>72 バイトから 先を 読まない</span></Title></Pop>
      <Pop d={at(0.5)}><Title size={62} color={C.gold}>パスワードだけを 入れて、<br />長すぎたら 断る</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-187', '文字列の 一部だけの 比較'], ['OWASP A07:2025', '認証の 失敗（近い 分類）'], ['ASVS V6.2.8', 'パスワードを 切り詰めずに、そのまま 確かめる'], ['ASVS V11.4.2', 'パスワードは、わざと 遅い 計算で 保存する']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(620, 88), padding: '12px 30px' };
  return (
    <Center gap={28}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={46}>暗証番号を、4 桁から <span style={{ color: C.gold }}>12 桁</span>に 増やした</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.14) }, { lines: [4], at: at(0.28) }]} fontSize={32} width={1500} /></Pop>
      <Pop d={at(0.52)}><Title size={46}>これで 安心？</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.66)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　安心</Title></Card></Pop>
        <Pop d={at(0.76)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ 開く</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const r = (name: string, x: typeof BAD.long, d: number) => <Pop d={d}><Card color={C.red} style={{ ...box(1500), display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '22px 44px' }}><Title size={46} color={C.gold}>{name}</Title><Mono size={46}>{x.tried}</Mono><Title size={50} color={C.red}>{x.opened} ／ {x.rooms} 部屋 開いた</Title></Card></Pop>;
  return (
    <Center gap={34}>
      <Title size={68} color={C.red}>B　まだ 開く</Title>
      <Pop d={at(0.2)}><Bytes n={LONG} pin="" cutAt={0} /></Pop>
      <Pop d={at(0.24)}><Title size={46}>何桁に しても、書く 場所は 赤い 線の 外</Title></Pop>
      {r('4 桁', BAD.long, at(0.5))}
      {r('12 桁', HALF.long, at(0.6))}
      <Note>halfway.py を 手元で 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="じゅげむと、10 マスの用紙" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab126_long_name" />,
  code: Code,
  bytes: BytesScene,
  all: All,
  real: Real,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  okta: Okta,
  spring: Spring,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  fixRec: FixRec,
  check: Check,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab126_long_name" at={useAt()} />,
};
