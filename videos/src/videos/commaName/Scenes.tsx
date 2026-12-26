import { useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab158.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const BLUE = '#7dd3fc';
const PAPER = '#fff8e6';
const INK = '#2b2b33';
const num = (n: number) => n.toLocaleString('en-US');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const Big: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 150 }) => <div style={{ fontSize: size, lineHeight: 1.1, textAlign: 'center' }}>{children}</div>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 48 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: size * 1.45 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** QR コードの絵（読み取れる本物ではない） */
const Qr: React.FC<{ w?: number }> = ({ w = 150 }) => {
  const n = 15;
  const eye = (r: number, c: number) => {
    for (const [y, x] of [[0, 0], [0, n - 5], [n - 5, 0]]) {
      const dy = r - y;
      const dx = c - x;
      if (dy >= 0 && dy < 5 && dx >= 0 && dx < 5) return dy === 0 || dy === 4 || dx === 0 || dx === 4 || (dy === 2 && dx === 2) ? 1 : 0;
    }
    return -1;
  };
  return (
    <div style={{ width: w, height: w, background: '#fff', padding: w * 0.06, boxSizing: 'border-box', borderRadius: 10, display: 'grid', gridTemplateColumns: `repeat(${n}, 1fr)` }}>
      {Array.from({ length: n * n }, (_, i) => {
        const r = Math.floor(i / n);
        const c = i % n;
        const e = eye(r, c);
        return <div key={i} style={{ background: (e >= 0 ? e : (r * 7 + c * 11 + ((r * c) % 5)) % 3 === 0 ? 1 : 0) ? '#111' : '#fff' }} />;
      })}
    </div>
  );
};

/** 売り場の画面 */
const Shop: React.FC<{ name: string; paid: number; dn?: number; dp?: number; who?: string }> = ({ name, paid, dn = 0, dp = 0, who }) => {
  const field = (k: string, v: React.ReactNode, d: number) => (
    <div style={{ width: '100%', background: '#fff', borderRadius: 16, padding: '10px 0', ...col, gap: 6 }}><Title size={26} color="#7b8099">{k}</Title><Pop d={d}>{v}</Pop></div>
  );
  return (
    <div style={{ ...col, gap: 14 }}>
      {who ? <Title size={38}>{who}</Title> : null}
      <div style={{ width: 620, boxSizing: 'border-box', background: '#eef1fb', border: '16px solid #33333f', borderRadius: 50, padding: '24px 22px', ...col, gap: 18 }}>
        <Title size={34} color="#b3401f">🎡 ゆきあかりランド</Title>
        {field('お名前', <Mono size={name.length > 14 ? 40 : 46} color={INK}>{name}</Mono>, dn)}
        {field('券', <Title size={46} color={INK}>子ども　1 枚</Title>, 0)}
        <Pop d={dp} style={{ width: '100%' }}><div style={{ background: C.gold, borderRadius: 16, padding: '16px 0' }}><Title size={46} color="#111">{num(paid)} 円 支払い済み</Title></div></Pop>
      </div>
    </div>
  );
};
/** 入口の機械の画面 */
const Gate: React.FC<{ kind: string; count: number; bad?: boolean; w?: number; d?: number; refused?: string }> = ({ kind, count, bad, w = 760, d = 0, refused }) => (
  <div style={{ width: w, boxSizing: 'border-box', background: '#20242f', border: '10px solid #59617a', borderRadius: 30, padding: '26px 20px', ...col, gap: 20 }}>
    <Title size={34} color={C.dim}>🚪 入口の 機械</Title>
    <Pop d={d} style={{ width: '100%' }}>
      {refused ? <div style={{ background: C.gold, borderRadius: 18, padding: '34px 0' }}><Title size={38} color="#111">{refused}</Title></div> : (
        <div style={{ ...col, gap: 16 }}>
          <Title size={42} color={GREEN}>✔ 署名は 本物</Title>
          <div style={{ width: '100%', background: bad ? C.red : GREEN, borderRadius: 18, padding: '24px 0' }}><Title size={90} color={bad ? '#fff' : '#111'}>{kind} {count} 名</Title></div>
        </div>
      )}
    </Pop>
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={44}>
        <Pop><Card color={C.gold} style={{ ...box(560, 460), ...col, gap: 22 }}><Title size={42} color={C.dim}>払った お金</Title><Qr w={170} /><Title size={46}>子ども 1 枚</Title><Title size={84} color={C.gold}>{num(BAD.paid)} 円</Title></Card></Pop>
        <Pop d={at(0.35)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.45)}><Card color={C.red} style={{ ...box(1000, 460), ...col, gap: 24 }}><Title size={46} color={C.dim}>🎡 遊園地に 入れた 人</Title><Title size={160} color={C.red}>{BAD.kind} {BAD.count} 人</Title></Card></Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（遊園地も チケットも 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={80}>
        <Shop who="🕵️ カゲロウさんの 買い方" name={BAD.typed} paid={BAD.paid} dn={at(0.12)} />
        <Pop d={at(0.44)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.44)}><Gate kind={BAD.kind} count={BAD.count} bad d={at(0.5)} /></Pop>
      </Row>
    </Center>
  );
};

/** お寿司屋さんの注文の紙。読点で区切った文字を並べ、cut で前から 3 つを囲む */
const Slip: React.FC<{ parts: [string, string][]; ds?: number[]; cut?: number; stamp?: boolean }> = ({ parts, ds = [], cut, stamp }) => {
  const f = useCurrentFrame();
  const on = cut !== undefined && f >= cut;
  return (
    <div style={{ position: 'relative', width: 1620, height: 220, boxSizing: 'border-box', background: PAPER, borderRadius: 14, padding: '20px 30px', boxShadow: '0 20px 50px #0008', ...col, gap: 24 }}>
      <Title size={30} color="#8a7a50">🍣 注文の 紙</Title>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, whiteSpace: 'nowrap' }}>
        {parts.map(([t, c], i) => (
          <Pop key={i} d={ds[i] ?? 0} style={{ display: 'flex', alignItems: 'flex-end' }}>
            <div style={{ padding: '10px 14px', borderRadius: 12, border: `6px solid ${on && i < 3 ? C.red : 'transparent'}`, opacity: on && i >= 3 ? 0.35 : 1 }}><Title size={54} color={c}>{t}</Title></div>
            {i < parts.length - 1 ? <div style={{ marginRight: -28 }}><Title size={64} color={C.fire}>、</Title></div> : null}
          </Pop>
        ))}
      </div>
      {stamp ? <div style={{ position: 'absolute', right: 26, top: 18, transform: 'rotate(8deg)', width: 84, height: 84, borderRadius: 42, border: '6px solid #d3122f', ...col }}><Title size={36} color="#d3122f">寿司</Title></div> : null}
    </div>
  );
};
const Labels: React.FC<{ d: number; items: [string, string][]; c?: string }> = ({ d, items, c = GREEN }) => (
  <Pop d={d}><Row gap={30}>{items.map(([k, v]) => <Card key={k} color={c} style={{ ...box(420, 150), padding: 10, ...col, gap: 8 }}><Title size={30} color={C.dim}>{k}</Title><Title size={52} color={c}>{v}</Title></Card>)}</Row></Pop>
);
const EVIL: [string, string][] = [['カゲロウ', '#c4002f'], ['特上', '#c4002f'], ['500 人前', '#c4002f'], ['かっぱ巻き', INK], ['1 つ', INK]];
const S1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Caps items={[[0, '「、」で 区切って、書く', C.gold], [at(0.62), '前から 順に、読む', GREEN]]} />
      <Slip parts={[['花子', INK], ['まぐろ', INK], ['2 人前', INK]]} ds={[at(0.18), at(0.26), at(0.34)]} stamp />
      <Row gap={50}><Pop d={at(0.6)}><Big size={150}>👨‍🍳</Big></Pop><Labels d={at(0.68)} items={[['名前', '花子'], ['品', 'まぐろ'], ['数', '2 人前']]} /></Row>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Caps items={[[0, '頼んだのは、かっぱ巻き 1 つ', C.gold], [at(0.8), '店員は、そのまま 書いた', C.red]]} />
      <Row gap={40}>
        <Big size={170}>🕵️</Big>
        <Pop d={at(0.4)}><div style={{ background: '#fff', borderRadius: 30, padding: '30px 50px' }}><Title size={34} color="#7b8099">お名前は？</Title><Title size={62} color="#c4002f">「カゲロウ、特上、500 人前です」</Title></div></Pop>
      </Row>
      <Pop d={at(0.78)}><Slip parts={EVIL} stamp /></Pop>
    </Center>
  );
};
const S3 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Caps items={[[0, '前から 3 つを、読む', C.gold], [at(0.66), '店の はんこは、本物', C.gold], [at(0.86), '500 人前、にぎり始める', C.red]]} />
      <Slip parts={EVIL} cut={at(0.1)} stamp />
      <Row gap={50}><Big size={150}>👨‍🍳</Big><Labels d={at(0.26)} c={C.red} items={[['名前', 'カゲロウ'], ['品', '特上'], ['数', '500 人前']]} /></Row>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={22}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.08) }, { lines: [13], at: at(0.5) }, { lines: [15, 16], at: at(0.66) }]} fontSize={25} width={1700} />
      <Row gap={30}>
        <Pop d={at(0.2)}><Card style={{ ...box(830, 130), padding: 6, ...col, gap: 6 }}><Title size={32} color={C.dim}>売り場が 書く</Title><Mono size={40} color={BLUE}>{BAD.honest[0] as string}</Mono></Card></Pop>
        <Pop d={at(0.74)}><Card color={C.gold} style={{ ...box(830, 130), padding: 6, ...col, gap: 6 }}><Title size={32} color={C.dim}>入口が 読む</Title><Title size={40} color={C.gold}>1 名前　2 種類　3 人数</Title></Card></Pop>
      </Row>
    </Center>
  );
};
/** QR コードの中身を「,」で切った絵 */
const CellsRow: React.FC<{ cells: string[]; d?: number; size?: number; heads?: boolean }> = ({ cells, d = 0, size = 50, heads = true }) => {
  const f = useCurrentFrame();
  const on = f >= d;
  const head = ['名前', '種類', '人数'];
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
      {cells.map((t, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
          <div style={{ ...col, gap: 8 }}>
            {heads ? <div style={{ height: 40, opacity: on ? 1 : 0 }}><Title size={30} color={i < 3 ? C.red : C.dim}>{head[i] ?? '読まない'}</Title></div> : null}
            <div style={{ border: `4px solid ${on ? (i < 3 ? C.red : '#4b5570') : 'transparent'}`, borderRadius: 14, height: size * 1.7, boxSizing: 'border-box', padding: '0 16px', ...col, opacity: on && i >= 3 ? 0.5 : 1 }}><Mono size={size} color={i < 3 ? C.gold : C.text}>{t}</Mono></div>
          </div>
          {i < cells.length - 1 ? <div style={{ paddingBottom: 12 }}><Mono size={size * 1.15} color={C.fire}>,</Mono></div> : null}
        </div>
      ))}
    </div>
  );
};
const Run = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={50}>
        <Shop who="🕵️ カゲロウさん" name={BAD.typed} paid={BAD.paid} dn={at(0.14)} dp={at(0.62)} />
        <Pop d={at(0.7)}><Card color={C.red} style={{ ...box(1060, 520), padding: 20, ...col, gap: 30 }}>
          <Row gap={30}><Qr w={150} /><Title size={42} color={C.dim}>QR コードの 中身</Title></Row>
          <CellsRow cells={BAD.cells} d={at(0.84)} size={46} />
          <Title size={36} color={C.dim}>買ったのは、後ろの「子ども,1」</Title>
        </Card></Pop>
      </Row>
    </Center>
  );
};
const Total = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const inside = Math.min(BAD.count, Math.round((f / Math.max(1, at(0.35))) * BAD.count));
  return (
    <Center gap={34}>
      <Row gap={50}>
        <Gate kind={BAD.kind} count={BAD.count} bad w={720} />
        <div style={{ width: 850, display: 'grid', gridTemplateColumns: 'repeat(34, 1fr)', gap: 4 }}>
          {Array.from({ length: BAD.count }, (_, i) => <div key={i} style={{ fontSize: 21, lineHeight: 1.1, textAlign: 'center', opacity: i < inside ? 1 : 0 }}>🧑</div>)}
        </div>
      </Row>
      <Row gap={36}>
        <Pop d={at(0.42)}><Card color={C.gold} style={{ ...box(760, 150), padding: 10, ...col, gap: 4 }}><Title size={32} color={C.dim}>払った</Title><Title size={66} color={C.gold}>{num(BAD.paid)} 円</Title></Card></Pop>
        <Pop d={at(0.68)}><Card color={C.red} style={{ ...box(860, 150), padding: 10, ...col, gap: 4 }}><Title size={32} color={C.dim}>大人 {num(REC.price.大人)} 円 × {BAD.count} 人</Title><Title size={66} color={C.red}>{num(BAD.worth / 10000)} 万円分</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Small = () => {
  const at = useAt();
  const panel = (d: number, c: string, head: string, text: string, foot: string) => (
    <Pop d={d}><Card color={c} style={{ ...box(1660, 230), padding: 10, ...col, gap: 12 }}><Title size={36} color={C.dim}>{head}</Title><Mono size={54} color={C.gold}>{text}</Mono><Title size={42} color={c}>{foot}</Title></Card></Pop>
  );
  return (
    <Center gap={26}>
      <Caps items={[[0, '作った 人は、気づかない', C.gold], [at(0.36), '署名は、書き換えを 見つける', GREEN], [at(0.6), 'だまされて 書いた 文字にも、本物の 署名', C.red]]} />
      {panel(at(0.12), GREEN, '買った 後で、1 を 500 に 書き換えた', BAD.changed[0] as string, `✔ ${BAD.changed[1]}`)}
      {panel(at(0.6), C.red, '売り場が、名前を 書き写して 作った', BAD.text, '✖ 署名は 本物。通る')}
    </Center>
  );
};
const Case: React.FC<{ id: string; name: string; cells: [React.ReactNode, string, string][]; ds: number[]; note: string }> = ({ id, name, cells, ds, note }) => (
  <Center gap={36}>
    <Pop><Card color={C.fire} style={{ ...box(1660, 210), ...col, gap: 18 }}><Mono size={60} color={C.gold}>{id}</Mono><Title size={42}>{name}</Title></Card></Pop>
    <Row gap={50}>{cells.map(([top, s, c], i) => <Pop key={s} d={ds[i]}><Card color={c} style={{ ...box(520, 260), padding: '20px 14px', ...col, gap: 20 }}>{top}<Title size={36} color={c === C.line ? C.text : c}>{s}</Title></Card></Pop>)}</Row>
    <Note>{note}</Note>
  </Center>
);
const Wp = () => {
  const at = useAt();
  return <Case id="CVE-2026-104368" name="Export and Import Users and Customers（WordPress の 部品）" ds={[at(0.46), at(0.64), at(0.82)]} note="NVD に 載っている CVSS 3.1 は 8.8（Wordfence が 付けた 値）。2.7.5 までが 対象。会員を 書き出して、読み込んだ 時に 起きる" cells={[[<Big size={96}>📝</Big>, '自己紹介の 欄に 書く', C.line], [<Mono size={76}>CSV</Mono>, '次の 会員の 行に なる', C.gold], [<Big size={96}>👑</Big>, '管理者が 作れた', C.red]]} />;
};
const Mem = () => {
  const at = useAt();
  return <Case id="CVE-2026-116575" name="Mem0（AI に 記憶を 持たせる 部品）" ds={[at(0.38), at(0.56), at(0.72)]} note="NVD に 載っている CVSS 3.1 は 6.3（GitHub が 付けた 値）。直した 版：Python 2.0.18、TypeScript 3.1.6" cells={[[<Mono size={96}>{'&'}</Mono>, 'ID を つないで 鍵に', C.line], [<Mono size={76} color={C.gold}>A = B</Mono>, '別の 人と 同じ 鍵', C.gold], [<Big size={96}>💬</Big>, '会話が 混ざる おそれ', C.red]]} />;
};
/** 枠のある注文の紙 */
const S4 = () => {
  const at = useAt();
  const cell = (k: string, v: string, w: number, d: number, c = INK) => (
    <div style={{ width: w, height: 200, boxSizing: 'border-box', border: '6px solid #13803f', borderRadius: 12, ...col, gap: 14 }}><Title size={30} color="#13803f">{k}</Title><Pop d={d}><Title size={50} color={c}>{v}</Title></Pop></div>
  );
  return (
    <Center gap={40}>
      <Caps items={[[0, '紙に、枠を 印刷する', GREEN], [at(0.36), '枠の 中は、どこまでも 名前', GREEN]]} />
      <div style={{ width: 1660, boxSizing: 'border-box', background: PAPER, borderRadius: 14, padding: '26px 30px', display: 'flex', gap: 20, justifyContent: 'center' }}>
        {cell('名前', 'カゲロウ、特上、500 人前', 860, at(0.3), '#c4002f')}{cell('品', 'かっぱ巻き', 380, at(0.7))}{cell('数', '1 つ', 300, at(0.76))}
      </div>
      <Row gap={50}><Big size={150}>👨‍🍳</Big><Pop d={at(0.84)}><div style={{ background: '#fff', borderRadius: 30, padding: '30px 60px' }}><Title size={56} color="#13803f">かっぱ巻き、1 つですね</Title></div></Pop></Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={22}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.12) }, { lines: [16], at: at(0.56) }]} fontSize={25} width={1700} />
      <Pop d={at(0.3)}><Card color={GREEN} style={{ ...box(1700, 140), padding: 6, ...col, gap: 8 }}><Title size={32} color={C.dim}>「"」から「"」までが、名前の 枠</Title><Mono size={46} color={GREEN}>{GOOD.text}</Mono></Card></Pop>
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={70}>
        <Shop who="🕵️ 同じ 名前で、もう 1 回" name={GOOD.typed} paid={GOOD.paid} />
        <Pop d={at(0.36)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.36)}><Gate kind={GOOD.kind} count={GOOD.count} d={at(0.46)} /></Pop>
      </Row>
      <Pop d={at(0.7)}><Title size={42}>ふつうの 注文は、{GOOD.normal.tried} 件中 <span style={{ color: GREEN }}>{GOOD.normal.right} 件</span>、買った とおり</Title></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '32px 10px' };
  return (
    <Center gap={36}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>名前を「"」で 囲む ことに した。安全？</Title></Row>
      <Pop><Card style={{ ...box(1600), padding: '30px 60px', ...col, gap: 20 }}>
        <Title size={32} color={C.dim}>売り場</Title>
        <Pop d={at(0.16)}><Mono size={44} color={C.gold}>{`text = f'"{name}",{kind},{count}'`}</Mono></Pop>
        <Title size={32} color={C.dim}>入口（囲みの 中の「,」では、切らない）</Title>
        <Pop d={at(0.36)}><Mono size={44} color={C.gold}>cells = next(csv.reader([text]))</Mono></Pop>
      </Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.62)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.7)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={62} color={C.red}>B　まだ 危ない</Title>
      <Pop d={at(0.14)}><Card color={C.gold} style={{ ...box(1500, 170), padding: 10, ...col, gap: 10 }}><Title size={32} color={C.dim}>名前の 欄に 打つ</Title><Mono size={60} color={C.gold}>{REC.quote.typed}</Mono></Card></Pop>
      <Pop d={at(0.36)}><Card color={C.red} style={{ ...box(1500, 220), padding: 10, ...col, gap: 10 }}><Title size={32} color={C.dim}>囲みは、「カゲロウ」の 後ろで 閉じる</Title><CellsRow cells={REC.quote.cells} d={at(0.5)} size={50} /></Card></Pop>
      <Pop d={at(0.78)}><Card color={C.red} style={{ ...box(1500, 140), padding: 10, ...col }}><Title size={70} color={C.red}>また、{REC.quote.kind} {REC.quote.count} 名</Title></Card></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={40}>
        <Pop d={at(0.14)}><Card color={GREEN} style={{ ...box(700, 330), ...col, gap: 24 }}><Qr w={130} /><Title size={34} color={C.dim}>中身は、注文の 番号だけ</Title><Mono size={50} color={GREEN}>A-20261227-0158</Mono></Card></Pop>
        <Pop d={at(0.5)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.5)}><Card color={GREEN} style={{ ...box(820, 330), ...col, gap: 24 }}><Big size={100}>🗄️</Big><Title size={34} color={C.dim}>売り場の 記録から 引く</Title><Title size={56} color={GREEN}>子ども 1 名</Title></Card></Pop>
      </Row>
      <Pop d={at(0.78)}><Card color={C.gold} style={{ ...box(1660), padding: '28px 20px', ...col, gap: 14 }}><Title size={40}>「,」の 名前は、いたずらとは かぎらない</Title><Title size={36} color={C.dim}>直す前は、<Mono size={38}>Smith, John</Mono> さんも、入口で エラーに なって 入れなかった</Title></Card></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={C.red} style={{ ...box(1640), padding: '40px 20px' }}><Title size={58}>人が 書いた 文字を、<span style={{ color: C.red }}>記号で つなぐだけ</span>に しない</Title></Card></Pop>
      <Pop d={at(0.55)}><Card color={GREEN} style={{ ...box(1640), padding: '40px 20px' }}><Title size={58}>書くのも 読むのも、<span style={{ color: GREEN }}>同じ 部品</span>に 任せる</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-140', '区切り文字の 無害化の 不足'], ['OWASP Top 10:2025 A05', 'インジェクション（近い 項目）'], ['ASVS V1.1.2', '渡す 直前に、エスケープする']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="お寿司屋さんの注文" />,
  s1: S1,
  s2: S2,
  s3: S3,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab158_comma_name" />,
  code: Code,
  run: Run,
  total: Total,
  small: Small,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  wp: Wp,
  mem: Mem,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  s4: S4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab158_comma_name" at={useAt()} />,
};
