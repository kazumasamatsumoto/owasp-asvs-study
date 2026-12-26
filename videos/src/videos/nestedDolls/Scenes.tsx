import { interpolate, useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab134.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const INK = '#222';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const num = (n: number) => n.toLocaleString('en-US');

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

/** 連絡板のページ。broken なら 500。flat なら右へのずれは 10 段まで */
const Page: React.FC<{ broken?: boolean; from?: number; rows?: number; w?: number; h?: number; notice?: boolean; step?: number }> = ({ broken, from = 1, rows = 6, w = 900, h = 560, notice = true, step = 34 }) => {
  const line = (icon: string, text: React.ReactNode, pad = 0, bg = '#f1f5f9', size = 32) => <div style={{ marginLeft: pad, background: bg, borderRadius: 12, padding: '7px 18px', fontSize: size, whiteSpace: 'nowrap' }}>{icon} {text}</div>;
  return (
    <div style={{ width: w, height: h, boxSizing: 'border-box', background: '#fff', borderRadius: 22, border: `6px solid ${broken ? C.red : '#64748b'}`, overflow: 'hidden', fontFamily: sans, fontWeight: 900, color: INK, display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: '#e2e8f0', padding: '12px 22px', fontSize: 32 }}>🏫 学校の 連絡板</div>
      {broken ? (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
          <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 130, lineHeight: 1, color: '#d9103a' }}>500</div>
          <div style={{ fontSize: 42 }}>エラーが 起きました</div>
          <div style={{ fontSize: 30, color: '#64748b' }}>ページを 表示できません</div>
        </div>
      ) : (
        <div style={{ flex: 1, padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 8, overflow: 'hidden' }}>
          {notice ? line('📢', REC.notice, 0, '#fef3c7', 36) : null}
          {line('👦', 'しりとりしよう。しりとり')}
          {Array.from({ length: rows }, (_, i) => from + i).map((n, i) => <div key={i}>{line(n % 2 ? '👧' : '👦', <>{REC.words[(n - 1) % REC.words.length]}<span style={{ fontSize: 24, color: '#64748b' }}>　返信 {num(n)}</span></>, (i + 1) * step)}</div>)}
        </div>
      )}
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const kids = f >= at(0.66);
  return (
    <Center gap={26}>
      <Caps size={52} items={[[0, '雨の 朝。運動会は、あるの？', C.text], [at(0.42), '学校の 連絡板が 開かない', C.red], [at(0.68), '止めたのは、子ども 2 人の しりとり', C.gold]]} />
      <Row gap={60}>
        <Pop><div style={{ textAlign: 'center', width: 460 }}><div style={{ fontSize: 150, lineHeight: 1.2 }}>{kids ? '👦👧' : '☔'}</div><div style={{ fontSize: 110, lineHeight: 1.2 }}>{kids ? '💬' : '👩👨👵'}</div><Title size={38}>{kids ? '太郎さんと 花子さん' : `保護者 ${REC.families} 人`}</Title></div></Pop>
        <Pop d={3}><Page broken w={960} h={540} /></Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録（学校も 書き込みも 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const broken = f >= at(0.44);
  const n = Math.floor(interpolate(f, [at(0.2), at(0.42)], [1, BAD.longest_ok - 3], clamp));
  return (
    <Center gap={16}>
      <Row gap={50}>
        <Pop><Page broken={broken} from={n} rows={4} w={1000} h={515} /></Pop>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <Pop d={at(0.03)}><Card color={C.gold} style={{ ...box(600), padding: '22px 10px' }}><Title size={36} color={C.dim}>つながった 返信</Title><Title size={84} color={C.gold}>{num(broken ? BAD.longest_ok + 1 : n + 3)} 回</Title></Card></Pop>
          <Pop d={at(0.56)}><Card color={C.red} style={{ ...box(600), padding: '22px 10px' }}><Title size={36} color={C.dim}>お知らせが 見えた 保護者</Title><Title size={84} color={C.red}>{BAD.families_ok} / {REC.families} 人</Title></Card></Pop>
        </div>
      </Row>
      <Pop d={at(0.8)}><Sticker>なぜ、しりとりで 止まる？</Sticker></Pop>
    </Center>
  );
};

/** 入れ子の人形。x は中心、y は足もと、s は大きさ（1 で高さ 300）。open で上半分が開く */
const COLORS = ['#e11d48', '#f59e0b', '#10b981', '#3b82f6', '#a855f7', '#ec4899'];
const Doll: React.FC<{ x: number; y: number; s: number; i?: number; open?: number; rot?: number }> = ({ x, y, s, i = 0, open = 0, rot = 0 }) => {
  const col = COLORS[i % COLORS.length];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-80,-120 L80,-120 C90,-60 80,-10 60,0 L-60,0 C-80,-10 -90,-60 -80,-120 Z" fill={col} />
      <circle cx={0} cy={-62} r={26} fill="#fff" opacity={0.9} /><circle cx={0} cy={-62} r={11} fill={C.gold} />
      {open > 0 ? <ellipse cx={0} cy={-120} rx={80} ry={14} fill="#1a1a1a" /> : null}
      <g transform={`translate(${open * 96} ${-open * 60}) rotate(${open * 38} 0 -120)`}>
        <path d="M-80,-120 C-86,-165 -70,-180 -66,-215 C-66,-275 -36,-300 0,-300 C36,-300 66,-275 66,-215 C70,-180 86,-165 80,-120 Z" fill={col} />
        <circle cx={0} cy={-222} r={45} fill="#ffe4c7" />
        <path d="M-45,-226 C-40,-262 40,-262 45,-226 C20,-246 -20,-246 -45,-226 Z" fill="#5b3a12" />
        <circle cx={-16} cy={-220} r={5} fill={INK} /><circle cx={16} cy={-220} r={5} fill={INK} />
        <path d="M-10,-201 Q0,-192 10,-201" stroke="#d9103a" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};
const T: React.FC<{ x: number; y: number; size: number; fill?: string; children: React.ReactNode }> = ({ x, y, size, fill = C.text, children }) => <text x={x} y={y} textAnchor="middle" fontSize={size} fill={fill} fontFamily={sans} fontWeight={900}>{children}</text>;
const Desk: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1700} height={620} viewBox="0 0 1700 620">
    <rect x={180} y={520} width={34} height={100} fill="#7c4a1a" /><rect x={1486} y={520} width={34} height={100} fill="#7c4a1a" />
    <rect x={100} y={490} width={1500} height={36} rx={8} fill="#a8692c" />
    {children}
  </svg>
);
/** 机に並ぶ、だんだん小さくなる人形の場所 */
const LINE = [[260, 1.15], [540, 0.95], [780, 0.78], [985, 0.63], [1155, 0.5], [1295, 0.39]] as const;
const J1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const starts = [0, at(0.12), at(0.34), at(0.5), at(0.6), at(0.7)];
  return (
    <Center gap={10}>
      <Caps items={[[0, '開けると、中に 小さい 人形', C.text], [at(0.34), 'それも 開けると、また 人形', C.text], [at(0.62), '開けた 人形は、あとで 閉じるので 机に 並べる', C.gold]]} />
      <Desk>
        {LINE.map(([x, s], i) => {
          const p = i ? ramp(f, starts[i], 16) : 1;
          const from = i ? LINE[i - 1][0] : x;
          const next = starts[i + 1];
          return p > 0 ? <Doll key={i} i={i} x={from + (x - from) * p} y={490 - Math.sin(p * Math.PI) * 170} s={s} open={next === undefined ? 0 : ramp(f, next - 14, 14) * 0.55} /> : null;
        })}
      </Desk>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const shown = Math.floor(interpolate(f, [at(0.06), at(0.2), at(0.6)], [1, 6, 66], clamp));
  const fall = interpolate(f, [at(0.76), at(0.92)], [0, 1], clamp);
  const full = f >= at(0.56);
  return (
    <Center gap={10}>
      <Caps items={[[0, '数個なら、机に 並ぶ', GREEN], [at(0.24), '1,000 個も 入っていたら？', C.gold], [at(0.52), '机が いっぱい。もう 置けない', C.red], [at(0.78), '全部 落として、そこで 終わり', C.red]]} />
      <Desk>
        {Array.from({ length: shown }, (_, i) => {
          const layer = Math.floor(i / 22);
          const x = 150 + (i % 22) * 67;
          const y = 490 - layer * 118;
          const dir = i % 2 ? 1 : -1;
          return <Doll key={i} i={i} s={0.38} x={x + dir * fall * (30 + (i % 5) * 14)} y={y + fall * fall * (500 + (i % 7) * 40)} rot={fall * dir * (60 + (i % 6) * 22)} />;
        })}
        {full && fall === 0 ? <><T x={850} y={104} size={72}>🖐️　🪆　💦</T></> : null}
      </Desk>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={36}><Card style={box(640)}><Title size={42}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(880)}><Title size={42}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={26}>
      {row('中の 人形', '返信の、そのまた 返信', 2)}
      {row('中を 開ける', '自分を もう 1 回 呼ぶ（再帰）', at(0.16))}
      {row('並べておく 机', '途中の 呼び出しを 覚えておく 場所', at(0.36))}
      <Pop d={at(0.72)}><Title size={60} color={C.red}>底なしの 再帰　CWE-674</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.12) }, { lines: [7], at: at(0.32) }, { lines: [8], at: at(0.44) }]} fontSize={38} width={1700} />
      <Caps items={[[at(0.13), '6　自分の 分を 用意する', C.gold], [at(0.33), '7　返信を 探す', C.gold], [at(0.45), '8　返信の ために、同じ draw を また 呼ぶ', C.red], [at(0.74), '「何段まで」が、どこにも ない', C.red]]} />
    </Center>
  );
};
const Grow = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const keys = ['10', '100', '900', '1000'] as const;
  const ds = [at(0.14), at(0.25), at(0.34), at(0.52)];
  const k = ds.filter((d) => f >= d).length;
  const depth = k ? Number(keys[k - 1]) : 0;
  const boom = k === 4;
  return (
    <Center gap={30}>
      <Row gap={60}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {keys.map((n, i) => {
            const t = BAD.tries[n];
            const color = t.status === 200 ? GREEN : C.red;
            return <Pop key={n} d={ds[i]}><Card color={color} style={{ width: 900, boxSizing: 'border-box', padding: '18px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><Title size={42}>しりとり {num(Number(n))} 回</Title>{t.status === 200 ? <Title size={40} color={color}>{t.status}　開いた</Title> : <Mono size={36} color={color}>{`${t.status} ${t.error}`}</Mono>}</Card></Pop>;
          })}
        </div>
        <svg width={560} height={560} viewBox="0 0 560 560">
          <T x={280} y={40} size={34} fill={C.dim}>呼び出しの 深さ</T>
          {Array.from({ length: 25 }, (_, i) => {
            const on = depth >= (i + 1) * 40 || (i === 0 && depth > 0);
            return <rect key={i} x={130} y={70 + i * 17} width={300} height={13} rx={3} fill={on ? (boom ? C.red : C.fire) : C.line} />;
          })}
          <line x1={90} x2={470} y1={499} y2={499} stroke={C.gold} strokeWidth={6} />
          <T x={280} y={542} size={34} fill={C.gold}>上限 {num(BAD.limit)} 段</T>
        </svg>
      </Row>
      <Note>Python {REC.python} の 記録。draw の 前にも 何段か 使うので、しりとりは {BAD.longest_ok} 回までが 限界だった</Note>
    </Center>
  );
};
/** 320 人の点 */
const Dots: React.FC<{ k: number; color: string }> = ({ k, color }) => (
  <svg width={720} height={370} viewBox="0 0 720 370">
    {Array.from({ length: REC.families }, (_, i) => <circle key={i} cx={18 + (i % 20) * 36} cy={14 + Math.floor(i / 20) * 22.5} r={8.5} fill={i < k ? color : C.line} />)}
  </svg>
);
const All = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const part = (icon: string, t: string, color: string, d: number) => <Pop d={d}><Card color={color} style={{ ...box(720), padding: '18px 14px' }}><Title size={38}>{icon} {t}</Title></Card></Pop>;
  return (
    <Center gap={26}>
      <Row gap={70}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center' }}>
          <Title size={36} color={C.dim}>同じ 1 ページの 中</Title>
          {part('📢', '運動会の お知らせ', C.gold, 2)}
          {part('💬', '長い しりとり', C.red, at(0.08))}
          <Pop d={at(0.24)}><Title size={60} color={C.fire}>↓</Title></Pop>
          <Pop d={at(0.26)}><Card color={C.red} style={{ ...box(720), padding: '18px 14px' }}><Title size={42} color={C.red}>ページごと 500</Title></Card></Pop>
        </div>
        <Pop d={at(0.42)}><div style={{ textAlign: 'center' }}>
          <Dots k={Math.floor(interpolate(f, [at(0.44), at(0.64)], [0, BAD.families_ng], clamp))} color={C.red} />
          <Title size={50}>{REC.families} 人が 開いて、見えた 人 <span style={{ color: C.red, fontSize: 84 }}>{BAD.families_ok} 人</span></Title>
        </div></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={46} color={C.gold}>わざとなら、プログラムで すぐに 送れる</Title></Pop>
    </Center>
  );
};

const Ldap = () => (
  <>
    <div style={{ position: 'absolute', top: 80, left: 0, right: 0 }}><Title size={46} color={C.gold}>CVE-2020-12243　OpenLDAP（slapd）</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>条件の 中の 条件の 中の… と、何重にも 入れて 送ると 落ちる</Title></div>
    <CvssCard score="7.5" sev="High" at={useAt()} chips={[['AV:N', 'ネットの 向こうから'], ['PR:N', 'ログインは 要らない'], ['A:H', 'サーバーが 落ちる']]} />
    <div style={{ position: 'absolute', bottom: 300, left: 0, right: 0 }}><Note>2.4.50 より 前の 版。NVD の 分類も CWE-674</Note></div>
  </>
);
const Proto = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={48} color={C.gold}>CVE-2025-4565　Protobuf（Python だけで 書かれた 版）</Title></Pop>
      <Pop d={at(0.3)}>
        <Row gap={30}>
          <Card style={box(620)}><Title size={34} color={C.dim}>届いた データ</Title><div style={{ height: 12 }} /><Mono size={48}>{'{ { { { { { …'}</Mono></Card>
          <Title size={70} color={C.fire}>→</Title>
          <Card color={C.red} style={box(760)}><Title size={34} color={C.dim}>さっきの 連絡板と 同じ</Title><div style={{ height: 12 }} /><Mono size={52} color={C.red}>RecursionError</Mono></Card>
        </Row>
      </Pop>
      <Pop d={at(0.76)}><Title size={44}>NVD CVSS 3.1　<span style={{ color: C.fire, fontSize: 90 }}>5.3</span></Title></Pop>
      <Note>Google が 付けた CVSS 4.0 は 8.2。6.31.1 以降で 直っている</Note>
    </Center>
  );
};

const J3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.max(0, Math.floor(interpolate(f, [at(0.44), at(0.94)], [0, 9], clamp)));
  const s = 1.2 * Math.pow(0.88, n);
  const names = n + 2;
  return (
    <Center gap={10}>
      <Caps items={[[0, '開けた 人形は、机に 並べない', C.text], [at(0.3), '次に 開ける 人形だけを、メモに 書く', C.gold], [at(0.5), '1 つずつ 片付ける', C.gold], [at(0.68), '何個 入っていても、机は いっぱいに ならない', GREEN]]} />
      <Desk>
        <Doll x={560} y={490} s={s} i={n} open={0.5} />
        <T x={560} y={566} size={34} fill={C.dim}>机の 上は、いつも 1 つ</T>
        <g opacity={ramp(f, at(0.28))}>
          <rect x={960} y={150} width={420} height={330} rx={10} fill="#fef3c7" transform="rotate(2 1170 315)" />
          <T x={1170} y={215} size={38} fill="#92400e">📝 次に 開ける</T>
          <T x={1170} y={340} size={60} fill={INK}>{names} 番目の</T>
          <T x={1170} y={415} size={60} fill={INK}>人形</T>
        </g>
      </Desk>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.1) }, { lines: [8], at: at(0.34) }, { lines: [10], at: at(0.46) }, { lines: [9], at: at(0.8) }]} fontSize={36} width={1700} />
      <Caps items={[[at(0.11), '7　メモが 空に なるまで くり返す', C.gold], [at(0.35), '8　メモから 1 つ 取り出す', C.gold], [at(0.47), '10　その 返信を、メモに 足す', C.gold], [at(0.64), '自分を 呼ばないので、深く ならない', GREEN], [at(0.81), '9　右に ずらすのは 10 段まで', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={22}>
      <Row gap={50}>
        <Pop><Page from={1} rows={4} w={880} h={522} /></Pop>
        <Pop d={at(0.4)}><div style={{ textAlign: 'center' }}>
          <Dots k={Math.floor(interpolate(f, [at(0.42), at(0.64)], [0, OK.families_ok], clamp))} color={GREEN} />
          <Title size={50}>お知らせが 見えた 人 <span style={{ color: GREEN, fontSize: 84 }}>{OK.families_ok} 人</span></Title>
        </div></Pop>
      </Row>
      <Pop d={at(0.72)}><Title size={46} color={GREEN}>しりとり {num(100000)} 回でも、{OK.tries['100000'].status}　開いた</Title></Pop>
    </Center>
  );
};

const Quiz = () => {
  const at = useAt();
  const w = { ...box(760), padding: '30px 20px' };
  return (
    <Center gap={40}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>これでも 直る？</Title></Row>
      <Pop d={at(0.08)}><Card color={C.gold} style={box(1560)}><Title size={42} color={C.dim}>Python の 上限を {num(BAD.limit)} 段 → {num(HALF.limit)} 段に 上げる</Title><div style={{ height: 14 }} /><Mono size={50} color={C.gold}>sys.setrecursionlimit(5000)</Mono></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.52)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　これで 直る</Title></Card></Pop>
        <Pop d={at(0.66)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　5,000 回で また 止まる</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const row = (n: '1000' | '5000', d: number) => {
    const t = HALF.tries[n];
    const color = t.status === 200 ? GREEN : C.red;
    return <Pop d={d}><Card color={color} style={{ width: 1300, boxSizing: 'border-box', padding: '26px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><Title size={48}>しりとり {num(Number(n))} 回</Title>{t.status === 200 ? <Title size={46} color={color}>{t.status}　開いた</Title> : <Mono size={42} color={color}>{`${t.status} ${t.error}`}</Mono>}</Card></Pop>;
  };
  return (
    <Center gap={34}>
      <Title size={60} color={C.red}>B　5,000 回で また 止まる</Title>
      {row('1000', at(0.12))}
      {row('5000', at(0.32))}
      <Pop d={at(0.6)}><Title size={48} color={C.gold}>大きい 机に 替えても、<br />いっぱいに なる 時が 遅くなる だけ</Title></Pop>
      <Note>{num(HALF.limit)} 段に 上げた 記録。{num(HALF.longest_ok)} 回までが 限界だった</Note>
    </Center>
  );
};
const Limit = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50}>外から 届く データを 読むなら</Title></Pop>
      <Row gap={30}>
        <Pop d={at(0.06)}><Card style={box(500, 260)}><div style={{ fontSize: 90, lineHeight: 1.2 }}>📦</div><Title size={36}>検索の 条件・JSON など</Title></Card></Pop>
        <Pop d={at(0.2)}><Title size={70} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.22)}><Card color={C.gold} style={box(500, 260)}><div style={{ fontSize: 90, lineHeight: 1.2 }}>📏</div><Title size={36} color={C.gold}>深さを 数える</Title></Card></Pop>
        <Pop d={at(0.34)}><Title size={70} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.36)}><Card color={GREEN} style={box(500, 260)}><div style={{ fontSize: 90, lineHeight: 1.2 }}>✋</div><Title size={36} color={GREEN}>深すぎたら 断る</Title></Card></Pop>
      </Row>
      <Pop d={at(0.54)}><Card color={C.fire} style={box(1560)}><Title size={34} color={C.dim}>OpenLDAP の 直し方（ITS#9202）</Title><div style={{ height: 12 }} /><Mono size={44} color={C.gold}>#define SLAPD_MAX_FILTER_DEPTH 5000</Mono></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Title size={62}>入れ子の 深さは、<span style={{ color: C.red }}>相手が 決められる</span></Title></Pop>
      <Row gap={40}>
        <Pop d={at(0.46)}><Card color={GREEN} style={box(780)}><Title size={46} color={GREEN}>自分を 呼ばずに 回す</Title></Card></Pop>
        <Pop d={at(0.68)}><Card color={GREEN} style={box(780)}><Title size={46} color={GREEN}>深さの 上限で 断る</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-674', '底なしの 再帰'], ['CWE-834', '多すぎる 繰り返し（親）'], ['ASVS V15.2.2', '重い 処理で 使えなく ならない 守り']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="入れ子の人形" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab134_nested_dolls" />,
  code: Code,
  grow: Grow,
  all: All,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  ldap: Ldap,
  proto: Proto,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  limit: Limit,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab134_nested_dolls" at={useAt()} />,
};
