import { interpolate, useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab133.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const INK = '#222';
const BLUE = '#3b82f6';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;
const ramp = (f: number, a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], clamp);

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 46 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 60 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** まんがアプリの画面。URL の最後の数字を入れると、記録の結果が出る */
const Reader: React.FC<{ no: string; opened: number | null; text: string; w?: number; h?: number; hot?: boolean }> = ({ no, opened, text, w = 760, h = 560, hot }) => {
  const last = opened === REC.total;
  return (
    <div style={{ width: w, height: h, boxSizing: 'border-box', background: '#fff', borderRadius: 22, border: `6px solid ${hot ? C.red : '#64748b'}`, overflow: 'hidden', fontFamily: sans, fontWeight: 900, color: INK, display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: '#e2e8f0', padding: '14px 22px', fontFamily: mono, fontWeight: 800, fontSize: 32, fontVariantLigatures: 'none' }}>
        manga.example/comic/7/<span style={{ background: C.gold, padding: '2px 12px', borderRadius: 8, fontSize: 44 }}>{no}</span>
      </div>
      {opened === null ? (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, fontSize: 40, color: '#555' }}><div style={{ fontSize: 110 }}>🚫</div>{text}</div>
      ) : (
        <div style={{ flex: 1, padding: '16px 24px 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 34 }}><span>{REC.title}</span><span style={{ color: last ? '#d9103a' : INK }}>第 {opened} 話{last ? '（最終回）' : ''}</span></div>
          <div style={{ flex: 1, display: 'flex', gap: 14 }}>
            <div style={{ width: '34%', border: `5px solid ${INK}`, background: '#dbeafe', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', fontSize: 130, lineHeight: 1.1 }}>🕵️</div>
            <div style={{ flex: 1, border: `5px solid ${INK}`, background: last ? '#fee2e2' : '#f1f5f9', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <div style={{ background: '#fff', border: `4px solid ${INK}`, borderRadius: 40, padding: '14px 22px', fontSize: last ? 36 : 34, textAlign: 'center', lineHeight: 1.3 }}>{last ? <>犯人は、<br />時計屋の おじいさん</> : '犯人は、いったい だれだ…'}</div>
              <div style={{ fontSize: 120, lineHeight: 1.15 }}>{last ? '👴' : '🕰️'}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const zero = f >= at(0.36);
  const t = BAD.tries[zero ? '0' : '48'];
  return (
    <Center gap={24}>
      <Caps size={52} items={[[0, 'まんがアプリの URL を、1 か所 変える', C.text], [at(0.36), '48 → 0', C.gold], [at(0.56), `12 週間 先の 最終回が 開いた`, C.red]]} />
      <Row gap={50}>
        <Pop><div style={{ textAlign: 'center' }}><div style={{ fontSize: 190, lineHeight: 1.15 }}>👦</div><Title size={40}>太郎さん</Title></div></Pop>
        <Pop d={3}><Reader no={zero ? '0' : '48'} opened={t.no} text={t.text} w={960} h={590} hot={zero} /></Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録（作品も アプリも 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop>
        <Row gap={18}>
          <Card color={BLUE} style={{ ...box(560), padding: '20px 10px' }}><Title size={36} color={C.dim}>今週 出た 話</Title><Title size={60}>第 {REC.published} 話</Title></Card>
          <Title size={42} color={C.fire}>12 週間<br />→</Title>
          <Card color={C.red} style={{ ...box(560), padding: '20px 10px' }}><Title size={36} color={C.dim}>最終回</Title><Title size={60} color={C.red}>第 {REC.total} 話</Title></Card>
        </Row>
      </Pop>
      <Row gap={50}>
        <Pop d={at(0.26)}><div style={{ textAlign: 'center' }}><div style={{ fontSize: 180, lineHeight: 1.15 }}>{'👧'}</div><Title size={38}>花子さん（毎週 読んできた）</Title></div></Pop>
        <Pop d={at(0.44)}>
          <div style={{ width: 900, background: '#fff', borderRadius: 22, padding: '22px 30px', boxSizing: 'border-box', fontFamily: sans, fontWeight: 900, color: INK }}>
            <div style={{ fontSize: 32, color: '#64748b' }}>💬 感想の 欄</div>
            <div style={{ fontSize: 34, padding: '12px 0', borderBottom: '3px solid #e2e8f0' }}>🧑 来週が 楽しみ！</div>
            <div style={{ fontSize: 40, padding: '16px 0 4px', color: '#d9103a' }}>👦 {REC.culprit}だよ</div>
          </div>
        </Pop>
      </Row>
      <Pop d={at(0.76)}><Sticker>なぜ、0 で 最終回？</Sticker></Pop>
    </Center>
  );
};

const T: React.FC<{ x: number; y: number; size: number; fill?: string; o?: number; children: React.ReactNode }> = ({ x, y, size, fill = C.text, o = 1, children }) => <text x={x} y={y} textAnchor="middle" fontSize={size} fill={fill} opacity={o} fontFamily={sans} fontWeight={900}>{children}</text>;
/** 上から見た丸い本棚。1 話は、てっぺんのすぐ右。時計回りに 60 話まで並ぶ */
const CX = 850, CY = 362;
const spot = (no: number, r: number) => {
  const a = (((no - 1) * 6 + 3) * Math.PI) / 180;
  return [CX + Math.sin(a) * r, CY - Math.cos(a) * r] as const;
};
const Shelf: React.FC<{ show?: number; reader?: number; guard?: number; guard2?: number; open?: number[]; openColor?: string; center?: [string, string]; hit?: number }> = ({ show = 60, reader, guard = 0, guard2 = 0, open = [], openColor = C.red, center, hit }) => {
  const [gx, gy] = spot(48.5, 385);
  const r = reader === undefined ? null : spot(reader, 134);
  const lab = (no: number, t: string, rr = 326, color: string = C.text) => { const [x, y] = spot(no, rr); return <T x={x} y={y + 11} size={34} fill={color}>{t}</T>; };
  return (
    <svg width={1700} height={650} viewBox="0 0 1700 650" style={{ transform: center ? 'none' : 'translateY(-32px)' }}>
      <circle cx={CX} cy={CY} r={272} fill="#5b3a12" />
      <circle cx={CX} cy={CY} r={182} fill={C.bg} />
      {Array.from({ length: 60 }, (_, i) => i + 1).map((no) => {
        const [x, y] = spot(no, 227);
        const isOpen = open.includes(no);
        return no <= show ? <rect key={no} x={-9} y={-38} width={18} height={76} rx={4} fill={isOpen ? openColor : no <= REC.published ? BLUE : '#64748b'} stroke={hit === no ? C.gold : '#0008'} strokeWidth={hit === no ? 6 : 1.5} transform={`translate(${x} ${y}) rotate(${(no - 1) * 6 + 3})`} /> : null;
      })}
      {lab(3, '1 話', 306)}
      {show >= 60 ? lab(58, '60 話', 308, C.red) : null}
      {show >= 48 ? lab(46, '48 話', 326) : null}
      {center ? <><T x={CX} y={CY + 6 + 40} size={40}>{center[0]}</T><T x={CX} y={CY + 94} size={36} fill={C.gold}>{center[1]}</T></> : null}
      {r ? <T x={r[0]} y={r[1] + 32} size={88}>👦</T> : null}
      <g opacity={guard}>
        <T x={gx - 20} y={gy + 40} size={120}>👮</T>
        <rect x={gx - 400} y={gy - 50} width={290} height={84} rx={42} fill="#fff" />
        <T x={gx - 255} y={gy + 7} size={34} fill={INK}>この先は まだ</T>
      </g>
      <g opacity={guard2}>
        <line x1={CX} y1={CY - 292} x2={CX} y2={CY - 172} stroke={GREEN} strokeWidth={12} strokeLinecap="round" />
        <T x={CX + 330} y={146} size={110}>👮‍♀️</T>
        <rect x={CX + 400} y={72} width={330} height={84} rx={42} fill="#fff" />
        <T x={CX + 565} y={129} size={34} fill={INK}>1 話より 前も だめ</T>
      </g>
    </svg>
  );
};

const J1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={10}>
      <Caps items={[[0, '1 話から 60 話まで、ぐるりと 並ぶ', C.text], [at(0.44), '読んで いいのは 48 話まで（青い 本）', '#7dd3fc'], [at(0.66), '49 話の 前で 止める', C.gold]]} />
      <Shelf show={Math.floor(interpolate(f, [at(0.06), at(0.34)], [4, 60], clamp))} guard={ramp(f, at(0.62))} />
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const back = f >= at(0.44);
  return (
    <Center gap={10}>
      <Caps items={[[0, '1 話の 前に 立つ', C.text], [at(0.22), '反対に 1 つ 戻る', C.gold], [at(0.46), 'そこは 60 話、最終回', C.red], [at(0.72), '係の 人は、こちら側を 見ていない', C.red]]} />
      <Shelf guard={1} reader={interpolate(f, [at(0.24), at(0.46)], [2, -1.2], clamp)} open={back ? [60] : []} hit={back ? 60 : undefined} />
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={36}><Card style={box(640)}><Title size={42}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(880)}><Title size={42}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={34}>
      {row('📚 本棚', '配列（番号で 中身を 取り出す 入れ物）', 2)}
      {row('👮 係の 人', '番号が 範囲に あるかの 確かめ', at(0.4))}
      <Pop d={at(0.72)}><Title size={60} color={C.red}>配列の 番号の 確かめ不足　CWE-129</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7, 8], at: at(0.14) }, { lines: [9], at: at(0.5) }]} fontSize={38} width={1700} />
      <Caps items={[[at(0.15), `7　${REC.published} より 大きい 番号は 断る`, C.gold], [at(0.51), '9　1 を 引いて 取り出す', C.gold], [at(0.74), '1 話は 0 番、2 話は 1 番、… 60 話は 59 番', '#7dd3fc']]} />
    </Center>
  );
};
/** 配列の箱。上は前からの番号、下は後ろからの番号 */
const Boxes: React.FC<{ on: number }> = ({ on }) => {
  const cells: [string, string, string][] = [['0', '1 話', '−60'], ['1', '2 話', '−59'], ['', '…', ''], ['47', '48 話', '−13'], ['48', '49 話', '−12'], ['', '…', ''], ['58', '59 話', '−2'], ['59', '60 話', '−1']];
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      <div style={{ width: 210, textAlign: 'right', fontFamily: sans, fontWeight: 900, fontSize: 28, color: C.dim, marginRight: 14 }}><div style={{ height: 50 }}>前から</div><div style={{ height: 110 }} /><div style={{ height: 50, paddingTop: 10, color: C.gold }}>後ろから</div></div>
      {cells.map(([a, t, b], i) => {
        const last = i === cells.length - 1;
        const future = i >= 4 && t !== '…';
        return (
          <div key={i} style={{ width: t === '…' ? 80 : 160, textAlign: 'center' }}>
            <div style={{ height: 50 }}><Mono size={34} color={C.dim}>{a}</Mono></div>
            <div style={{ height: 110, boxSizing: 'border-box', borderRadius: 14, background: t === '…' ? 'transparent' : last && on > 0.5 ? C.red : future ? '#475569' : BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center', outline: last && on > 0.5 ? `6px solid ${C.gold}` : 'none' }}><Title size={40}>{t}</Title></div>
            <div style={{ height: 50, paddingTop: 10 }}><Mono size={last && on > 0.5 ? 46 : 34} color={C.gold}>{b}</Mono></div>
          </div>
        );
      })}
    </div>
  );
};
const Zero = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const step = (a: string, b: string, color: string, d: number) => <Pop d={d}><Card color={color} style={{ ...box(500), padding: '20px 10px' }}><Mono size={50}>{a}</Mono><div style={{ height: 8 }} /><Title size={36} color={color}>{b}</Title></Card></Pop>;
  return (
    <Center gap={28}>
      <Pop><Title size={48}>「0 話を ください」</Title></Pop>
      <Row gap={30}>
        {step(`0 > ${REC.published} ?`, 'いいえ。だから 通る', C.fire, at(0.16))}
        {step('0 - 1', `＝ −1`, C.gold, at(0.4))}
        {step('episodes[-1]', '後ろから 1 番目', C.red, at(0.58))}
      </Row>
      <Pop d={at(0.5)}><Boxes on={ramp(f, at(0.66))} /></Pop>
      <Pop d={at(0.82)}><Title size={54} color={C.red}>−1 番 ＝ 第 {BAD.tries['0'].no} 話（最終回）</Title></Pop>
    </Center>
  );
};
/** 番号を入れて、何が開いたかの記録 */
const Tries: React.FC<{ rec: { tries: Record<'49' | '0' | '-1' | '-2' | '-11', { no: number | null }> }; keys: ('49' | '0' | '-1' | '-2' | '-11')[]; ds: number[]}> = ({ rec, keys, ds }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
    {keys.map((k, i) => {
      const t = rec.tries[k];
      const color = t.no ? C.red : GREEN;
      return <Pop key={k} d={ds[i]}><Card color={color} style={{ width: 700, boxSizing: 'border-box', padding: '16px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><Mono size={40}>/7/{k}</Mono><Title size={38} color={color}>{t.no ? `第 ${t.no} 話が 開いた` : '断った'}</Title></Card></Pop>;
    })}
  </div>
);
/** 本棚だけを切り出して、横に並べる */
const SmallShelf: React.FC<React.ComponentProps<typeof Shelf>> = (p) => <div style={{ width: 760, height: 650, overflow: 'hidden', position: 'relative' }}><div style={{ position: 'absolute', left: -470 }}><Shelf {...p} /></div></div>;
const All = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const k = Math.floor(interpolate(f, [at(0.06), at(0.62)], [1, BAD.early.length], clamp));
  const open = [...BAD.early].reverse().slice(0, k);
  return (
    <Center gap={14}>
      <Row gap={40}>
        <SmallShelf open={open} center={['先に 読めた 話', `${open.length} 話`]} />
        <Tries rec={BAD} keys={['0', '-1', '-2', '-11', '49']} ds={[2, at(0.06), at(0.26), at(0.5), at(0.78)]} />
      </Row>
      <Note>−70 から 70 まで 試した 記録。−60 より 小さい 番号の {BAD.errors} 個は、エラーで 止まった</Note>
    </Center>
  );
};

const Vold = () => (
  <>
    <div style={{ position: 'absolute', top: 80, left: 0, right: 0 }}><Title size={46} color={C.gold}>CVE-2011-1823　Android（vold）</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>番号が 大きすぎないか だけを 確かめて、マイナスを 通していた</Title></div>
    <CvssCard score="7.8" sev="High" at={useAt()} chips={[['AV:L', 'スマホの 中から 使う'], ['PR:L', 'ふつうの 権限で できる'], ['I:H', '中身を 書き換えられる']]} />
    <div style={{ position: 'absolute', bottom: 300, left: 0, right: 0 }}><Note>3.0 と、2.3.4 より 前の 2.x。CISA の 悪用確認リストに 載っている（2022-09-08 に 追加）</Note></div>
  </>
);
const PyJson = () => {
  const at = useAt();
  const col = (name: string, code: string, sub: string, color: string, d: number) => <Pop d={d}><Card color={color} style={box(760)}><Title size={38} color={C.dim}>{name}</Title><div style={{ height: 18 }} /><Mono size={46} color={color}>{code}</Mono><div style={{ height: 12 }} /><Title size={34}>{sub}</Title></Card></Pop>;
  return (
    <Center gap={38}>
      <Pop><Title size={48} color={C.gold}>CVE-2014-4616　Python の JSON を 読む 部品</Title></Pop>
      <Pop d={at(0.26)}><Title size={44} color={C.red}>位置に マイナスを 渡すと、データの 外の メモリが 読める</Title></Pop>
      <Pop d={at(0.54)}><Title size={44}>NVD CVSS 3.1　<span style={{ color: C.fire, fontSize: 76 }}>5.9</span></Title></Pop>
      <Row gap={40}>
        {col('直す 前（3.4.0）', 'idx >= length', '長さより 先か、だけ', C.red, at(0.4))}
        {col('直した 後（3.4.1）', 'idx < 0', 'の 確かめを 足した', GREEN, at(0.7))}
      </Row>
      <Note>CPython の Modules/_json.c。2.7 から 3.5 と、simplejson 2.6.1 より 前の 版</Note>
    </Center>
  );
};

const J3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={10}>
      <Caps items={[[0, '丸い 本棚に 戻ろう', C.text], [at(0.2), '1 話の 手前にも、もう 1 人', GREEN], [at(0.56), '両側で 止めれば、最終回には 届かない', GREEN]]} />
      <Shelf guard={1} guard2={ramp(f, at(0.24))} reader={interpolate(f, [at(0.5), at(0.62), at(0.7)], [3.5, 1.6, 3], clamp)} />
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.12) }]} fontSize={38} width={1700} />
      <Row gap={40}>
        <Pop d={at(0.58)}><Card style={box(760)}><Title size={34} color={C.dim}>直す 前</Title><Title size={42} color={C.red}>だめな 番号を 断る</Title></Card></Pop>
        <Pop d={at(0.78)}><Card color={GREEN} style={box(760)}><Title size={34} color={C.dim}>直した 後</Title><Title size={42} color={GREEN}>いい 番号だけを 通す</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const k = Math.floor(interpolate(f, [at(0.4), at(0.8)], [0, OK.opened.length], clamp));
  const t = OK.tries['0'];
  return (
    <Center gap={14}>
      <Row gap={40}>
        <Pop><Reader no="0" opened={t.no} text={t.text} w={780} h={440} /></Pop>
        <Pop d={at(0.32)}><SmallShelf open={OK.opened.slice(0, k)} openColor="#22a35a" center={['開いた 話', `${k} 話`]} /></Pop>
      </Row>
      <Note>−70 から 70 まで、{OK.swept} 個を 試した 記録。まだ 出ていない 話は {OK.early.length} 話、エラーも {OK.errors} 個</Note>
    </Center>
  );
};

const Quiz = () => {
  const at = useAt();
  const w = { ...box(760), padding: '30px 20px' };
  return (
    <Center gap={40}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>これでも 直る？</Title></Row>
      <Pop d={at(0.08)}><Card color={C.gold} style={box(1560)}><Title size={42} color={C.dim}>{REC.published} より 大きければ 断る ＋</Title><div style={{ height: 10 }} /><Title size={54} color={C.gold}>0 だったら 断る</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.44)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　これで 直る</Title></Card></Pop>
        <Pop d={at(0.56)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　最終回の 1 つ前が 開く</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={60} color={C.red}>B　最終回の 1 つ前が 開く</Title>
      <Row gap={50}>
        <Tries rec={HALF} keys={['0', '-1', '-2', '-11']} ds={[at(0.08), at(0.14), at(0.38), at(0.46)]} />
        <Pop d={at(0.4)}><Card color={C.red} style={{ ...box(620), padding: '40px 14px' }}><Title size={38} color={C.dim}>まだ 先に 読めた 話</Title><Title size={130} color={C.red}>{HALF.early.length} 話</Title></Card></Pop>
      </Row>
      <Pop d={at(0.68)}><Title size={46} color={C.gold}>見つけた 番号だけを ふさいでも、となりが 残る</Title></Pop>
    </Center>
  );
};
const Langs = () => {
  const at = useAt();
  const col = (name: string, icon: string, what: React.ReactNode, color: string, d: number) => <Pop d={d}><Card color={color} style={{ ...box(530, 400), display: 'flex', flexDirection: 'column', justifyContent: 'center' }}><Mono size={46}>{name}</Mono><div style={{ fontSize: 100, lineHeight: 1.3 }}>{icon}</div><Title size={40} color={color}>{what}</Title></Card></Pop>;
  return (
    <Center gap={40}>
      <Pop><Title size={50}>マイナスの 番号を 渡すと？</Title></Pop>
      <Row gap={36}>
        {col('Python / Ruby', '🔄', <>後ろから<br />数える</>, C.fire, at(0.26))}
        {col('Java', '🛑', <>エラーで<br />止まる</>, C.gold, at(0.56))}
        {col('C', '💥', <>外の メモリに<br />触る ことが ある</>, C.red, at(0.72))}
      </Row>
      <Note>どの 言葉でも、取り出す 前に 範囲を 確かめる</Note>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><Title size={64}>番号は、<span style={{ color: GREEN }}>上と 下の 両方の 端</span>を<br />確かめる</Title></Pop>
      <Pop d={at(0.5)}><Title size={54} color={C.gold}>まだ 出さない ものは、同じ 棚に 置かない</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-129', '配列の 番号の 確かめ不足'], ['CWE-1285', '番号・位置・ずれの 確かめ不足（親）'], ['ASVS V2.2.1', '入力が 決めた 範囲に あるかを 確かめる']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="丸い本棚" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab133_round_bookshelf" />,
  code: Code,
  zero: Zero,
  all: All,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  vold: Vold,
  pyjson: PyJson,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  langs: Langs,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab133_round_bookshelf" at={useAt()} />,
};
