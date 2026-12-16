import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab47.json';

const EX = REC.exercise;
const SO = REC.solution;
/** 記録のバイト数を、1 KB = 1,000 バイトで読みやすくする */
const size = (n: number) => (n >= 1e6 ? `${Math.round(n / 1e6)} MB` : `${Math.round(n / 1e3)} KB`);
const times = (a: number, b: number) => Math.round(a / b);

/** メモリの使用量のゲージ。to（MB）まで from〜end フレームで伸びる。line は上限の線 */
const Gauge: React.FC<{ bytes: number; from: number; end: number; color: string; width?: number; label?: string }> = ({ bytes, from, end, color, width = 1400, label = '使ったメモリ（最大）' }) => {
  const f = useCurrentFrame();
  const max = 230e6;
  const p = interpolate(f, [from, end], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ width }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
        <Title size={40} color={C.dim}>{label}</Title>
        <Title size={84} color={color}>{size(bytes * p)}</Title>
      </div>
      <div style={{ height: 70, background: C.panel, border: `3px solid ${C.line}`, borderRadius: 18, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${(bytes / max) * 100 * p}%`, background: color }} />
      </div>
    </div>
  );
};

const Packet: React.FC<{ icon?: string; title: string; sub: string; color?: string; width?: number }> = ({ icon = '📦', title, sub, color = C.line, width = 460 }) => (
  <Card color={color} style={{ width, textAlign: 'center', padding: '22px 28px' }}>
    <div style={{ fontSize: 100, lineHeight: 1.2 }}>{icon}</div>
    <Title size={66} color={color === C.line ? C.text : color}>{title}</Title>
    <Title size={36} color={C.dim}>{sub}</Title>
  </Card>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={44}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 50 }}>
        <Pop><Packet title={size(EX.bomb.sent)} sub="受け取ったデータ 1 つ" color={C.gold} /></Pop>
        <Arrow d={at(0.1)} />
        <div style={{ transform: `translateX(${shake(f, at(0.5), 16, 16)}px)` }}><Pop d={at(0.06)}><Packet icon="🖥️" title="サーバー" sub={`上限 ${size(REC.max_body)} を付けてある`} color={C.red} width={620} /></Pop></div>
      </div>
      <Gauge bytes={EX.bomb.peak} from={at(0.2)} end={at(0.5)} color={C.red} />
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={150}>圧縮爆弾</Title>
      <Pop d={at(0.22)}><Title size={52} color={C.dim}>使う量に 上限がない弱点の 1 つ</Title></Pop>
      <Pop d={at(0.6)}><Sticker>CWE-770</Sticker></Pop>
    </Center>
  );
};

/** 部屋。fill（0〜1）までふとんが積み上がる。line があれば上限の線を引く */
const Room: React.FC<{ rows: number; from?: number; step?: number; line?: number; lineAt?: number; color?: string; children?: React.ReactNode }> = ({ rows, from = 0, step = 4, line, lineAt = 0, color = C.line, children }) => {
  const H = 560;
  const rowH = H / 6;
  return (
    <div style={{ position: 'relative', width: 800, height: H, background: C.panel, border: `6px solid ${color}`, borderRadius: 24, overflow: 'hidden' }}>
      {rows < 5 && <div style={{ position: 'absolute', left: 24, top: 16, fontFamily: sans, fontWeight: 900, fontSize: 34, color: C.dim }}>荷物の部屋</div>}
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} style={{ position: 'absolute', bottom: i * rowH, left: 0, right: 0, height: rowH, display: 'flex', justifyContent: 'center', gap: 12 }}>
          {Array.from({ length: 7 }).map((__, j) => (
            <Pop key={j} d={from + i * step + (j % 3)}><div style={{ width: 98, height: rowH - 10, borderRadius: 26, background: (i + j) % 2 ? '#93c5fd' : '#fda4af', border: '4px solid #ffffff99' }} /></Pop>
          ))}
        </div>
      ))}
      {line !== undefined && (
        <div style={{ position: 'absolute', bottom: line * rowH, left: 0, right: 0 }}>
          <Pop d={lineAt}><div style={{ borderBottom: `8px dashed ${C.gold}`, textAlign: 'right', paddingRight: 24, fontFamily: sans, fontWeight: 900, fontSize: 40, color: C.gold }}><span style={{ background: C.panel, borderRadius: 10, padding: '2px 14px' }}>ここまで</span></div></Pop>
        </div>
      )}
      {children}
    </div>
  );
};

/** 空気を抜いた、ぺたんこの圧縮袋。open で口が開く */
const FlatBag: React.FC<{ open?: boolean }> = ({ open }) => (
  <div style={{ height: 162, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ position: 'relative', width: 340, height: 66, borderRadius: 16, border: '5px solid #bae6fd', background: 'repeating-linear-gradient(100deg, #93c5fd 0 34px, #fda4af 34px 68px)', boxShadow: '0 12px 24px #0008' }}>
      <div style={{ position: 'absolute', right: -14, top: open ? -34 : -8, width: 22, height: open ? 124 : 72, borderRadius: 8, background: '#38bdf8' }} />
    </div>
  </div>
);

const Side: React.FC<{ icon: React.ReactNode; title: string; children?: React.ReactNode; color?: string }> = ({ icon, title, children, color = C.line }) => (
  <Card color={color} style={{ width: 640, textAlign: 'center' }}>
    <div style={{ fontSize: 130, lineHeight: 1.25 }}>{icon}</div>
    <Title size={48}>{title}</Title>
    {children}
  </Card>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop d={at(0.2)}><Side icon="🧑‍💼📏" title="入口で 大きさを測る"><Pop d={at(0.65)}><Title size={42} color={C.gold}>小さい荷物だけ 受け取る</Title></Pop></Side></Pop>
      <Arrow d={at(0.4)} />
      <Pop><Room rows={0} /></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop d={at(0.08)}><Side icon={<FlatBag />} title="ぺたんこの袋"><Pop d={at(0.35)}><Title size={46} color={GREEN}>📏 小さい → 合格</Title></Pop></Side></Pop>
      <Pop d={at(0.6)}><Title size={60} color={C.fire}>中身は</Title></Pop>
      <Pop d={at(0.68)}><Side icon="🛏️🛏️🛏️" title="大量のふとん" color={C.red}><Title size={42} color={C.dim}>空気を抜いて 縮めてある</Title></Side></Pop>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center row gap={50}>
      <Pop><Side icon={<FlatBag open />} title="袋を開けた" color={C.red}><Pop d={at(0.68)}><Title size={42} color={C.red}>ほかの荷物が 入らない</Title></Pop></Side></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.45), 14, 14)}px)` }}><Room rows={6} from={at(0.12)} step={9} color={C.red} /></div>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🚪 荷物の部屋', 'サーバーのメモリ', '広げたデータを置く所'],
    ['🗜️ ぺたんこの袋', '圧縮したデータ', 'gzip や zip'],
    ['📏 入口の測定', '受け取る大きさの上限', 'len(body) > MAX_BODY'],
  ];
  return (
    <Center gap={24}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.26, 0.5][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 560, padding: '20px 28px' }}><Title size={44}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '8px 28px', textAlign: 'center' }}>
              <Title size={44}>{b}</Title>
              <Mono size={32} color={C.gold}>{c}</Mono>
            </Card>
          </div>
        </Pop>
      ))}
      <Pop d={at(0.66)}><Title size={48} color={C.red}>測ったのは 開ける前の大きさ</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [], at: 0 }, { lines: [10, 11], at: at(0.32) }, { lines: [14], at: at(0.66) }]} fontSize={31} width={1700} maxLines={13} />
    </Center>
  );
};

/** 縮んだ大きさ → 広げた大きさ */
const Expand: React.FC<{ sent: number; out: number; color: string; d: [number, number, number]; ratio: string }> = ({ sent, out, color, d, ratio }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
    <Pop d={d[0]}><Packet title={size(sent)} sub="届いた大きさ" /></Pop>
    <div style={{ textAlign: 'center' }}><Pop d={d[2]}><Title size={56} color={color}>{ratio}</Title></Pop><Arrow d={d[1]} /></div>
    <Pop d={d[1]}><Packet icon="📄" title={size(out)} sub="広げた大きさ" color={color} width={560} /></Pop>
  </div>
);

const Normal = () => {
  const at = useAt();
  const r = EX.normal;
  return (
    <Center gap={36}>
      <Pop><Label>ふつうのログ {r.reply.lines?.toLocaleString('en-US')} 行（記録）</Label></Pop>
      <Expand sent={r.sent} out={r.reply.bytes!} color={GREEN} d={[at(0.05), at(0.38), at(0.64)]} ratio={`約 ${times(r.reply.bytes!, r.sent)} 倍`} />
      <Pop d={at(0.8)}><Title size={52} color={GREEN}>{`status ${r.reply.status} ・ 問題ない`}</Title></Pop>
    </Center>
  );
};

const Make = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Card style={{ width: 1500, textAlign: 'center' }}><Mono size={50} color={C.gold}>{'a'.repeat(38) + '…'}</Mono><Title size={42} color={C.dim}>「a」が 1 億個 ＝ {size(REC.original.bomb)}</Title></Card></Pop>
      <Pop d={at(0.36)}><Title size={46}>同じ繰り返しは よく縮む</Title></Pop>
      <Arrow d={at(0.6)} down />
      <Pop d={at(0.72)}><Card color={C.gold} style={{ width: 900, textAlign: 'center' }}><Title size={80} color={C.gold}>{size(EX.bomb.sent)}</Title><Label>gzip で縮めた大きさ（記録）</Label></Card></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  const r = EX.bomb;
  return (
    <Center gap={30}>
      <Pop><Label>直す前（記録）</Label></Pop>
      <Pop d={at(0.12)}><Title size={46} color={C.dim}>{`上限 ${size(REC.max_body)} ＞ 届いた ${size(r.sent)} → `}<span style={{ color: C.gold }}>素通り</span></Title></Pop>
      <Expand sent={r.sent} out={r.reply.bytes!} color={C.red} d={[at(0.04), at(0.55), at(0.48)]} ratio={`約 ${(Math.round(r.reply.bytes! / r.sent / 100) * 100).toLocaleString('en-US')} 倍`} />
      <Pop d={at(0.8)}><Title size={52} color={C.red}>{`status ${r.reply.status} ・ 成功`}</Title></Pop>
    </Center>
  );
};

const Mem = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop><Label>直す前（記録）：{size(EX.bomb.sent)} を 1 回渡した間</Label></Pop>
      <Gauge bytes={EX.bomb.peak} from={at(0.12)} end={at(0.42)} color={C.red} width={1500} />
      <Pop d={at(0.55)}><Title size={64}>📦 📦 📦 📦 📦 📦</Title></Pop>
      <Pop d={at(0.75)}><Title size={52} color={C.red}>同時に届けば メモリ不足で止まりかねない</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2025-69223</Mono></Pop>
      <Pop d={at(0.2)}><Title size={130}>AIOHTTP</Title></Pop>
      <Pop d={at(0.58)}><Title size={44} color={C.dim}>Python で Web サーバーを作る部品 ・ 2026 年 1 月公表</Title></Pop>
    </Center>
  );
};
const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
        <Pop><Packet title="小さい" sub="圧縮したリクエスト" /></Pop>
        <Arrow d={at(0.2)} />
        <Pop d={at(0.25)}><Packet icon="🖥️" title="広げる" sub="AIOHTTP 3.13.2 以前" /></Pop>
        <Arrow d={at(0.4)} />
        <Pop d={at(0.45)}><Packet icon="💥" title="メモリ切れ" sub="使い切るおそれ" color={C.red} /></Pop>
      </div>
      <Pop d={at(0.72)}><Card color={GREEN} style={{ width: 1000, textAlign: 'center' }}><Title size={50} color={GREEN}>3.13.3 で直った → 更新する</Title></Card></Pop>
    </Center>
  );
};
const Cvss = () => {
  const at = useAt();
  return <CvssCard score="7.5" sev="High" at={at} source="CVSS 3.1（NVD 掲載）" chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログイン不要'], ['A:H', 'サービスが止まる']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop d={at(0.25)}><Side icon={<FlatBag open />} title="少しずつ開ける" color={GREEN}><Pop d={at(0.72)}><Title size={46} color={GREEN}>✋ 線を超えたら 断る</Title></Pop></Side></Pop>
      <Room rows={3} from={at(0.35)} step={Math.round(at(0.12))} line={2.7} lineAt={at(0.06)} color={GREEN} />
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [15], at: at(0.12) }, { lines: [18, 19], at: at(0.64) }]} fontSize={31} width={1760} maxLines={13} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const r = SO.bomb;
  return (
    <Center gap={34}>
      <Pop><Label color={GREEN}>同じ {size(r.sent)} を渡した（記録）</Label></Pop>
      <Pop d={at(0.18)}><Card color={GREEN} style={{ width: 1500, textAlign: 'center', padding: '16px 30px' }}><Title size={54} color={GREEN}>{`status ${r.reply.status} ・ ${r.reply.error}`}</Title></Card></Pop>
      <Gauge bytes={EX.bomb.peak} from={0} end={1} color={C.red} width={1500} label="直す前のメモリ" />
      <Gauge bytes={r.peak} from={at(0.42)} end={at(0.52)} color={GREEN} width={1500} label="直した後のメモリ" />
      <Pop d={at(0.76)}><Title size={44}>{`ふつうのログ → status ${SO.normal.reply.status}`}</Title></Pop>
    </Center>
  );
};

const Late = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop d={at(0.08)}><Card color={C.red} style={{ width: 1560, textAlign: 'center' }}><Title size={50} color={C.red}>❌ 全部広げる → 測る</Title><Title size={40} color={C.dim}>測ったときには もうメモリを使っている</Title></Card></Pop>
      <Pop d={at(0.3)}><Card color={GREEN} style={{ width: 1560, textAlign: 'center' }}><Title size={50} color={GREEN}>✅ 少し広げる → 数える → 続ける か 止める</Title></Card></Pop>
      <Pop d={at(0.68)}><Card color={C.gold} style={{ width: 1560, textAlign: 'center' }}><Title size={46} color={C.gold}>zip は 合計の大きさ ＋ ファイルの数 に上限</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={72} color={C.gold}>測るのは 広げた後の大きさ</Title></Pop>
      <Pop d={at(0.5)}><Title size={72} color={GREEN}>広げながら数えて 上限で止める</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-770・CWE-409', '制限のない割り当て・圧縮データ'],
        ['OWASP API4:2023', '制限のないリソース消費'],
        ['ASVS V5.2.1', '処理できる大きさだけを受け取る'],
        ['ASVS V5.2.3', '広げた後の大きさに 上限を付ける'],
      ]}
    />
  );
};

/** gzip の並び。末尾に元の大きさ */
const Tail: React.FC<{ value: string; color: string }> = ({ value, color }) => (
  <div style={{ display: 'flex', alignItems: 'stretch', width: 1400 }}>
    <div style={{ flex: 1, background: C.panel, border: `4px solid ${C.line}`, borderRadius: '20px 0 0 20px', padding: 22 }}><Title size={42} color={C.dim}>📦 圧縮したデータ</Title></div>
    <div style={{ width: 620, background: C.panel, border: `4px solid ${color}`, borderRadius: '0 20px 20px 0', padding: 22 }}><Title size={42} color={color}>{`元の大きさ：${value}`}</Title></div>
  </div>
);
const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Sticker>QUIZ</Sticker>
      <Pop d={at(0.1)}><Tail value="100,000,000" color={C.gold} /></Pop>
      <Pop d={at(0.36)}><Title size={50}>末尾の数を先に読み 5 MB を超えたら断る</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.66)}><Card style={{ width: 560, textAlign: 'center', padding: '10px 20px' }}><Label>A</Label><Title size={48}>防げる</Title></Card></Pop>
        <Pop d={at(0.74)}><Card style={{ width: 560, textAlign: 'center', padding: '10px 20px' }}><Label>B</Label><Title size={48}>防げない</Title></Card></Pop>
      </div>
    </Center>
  );
};
const Answer = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={100} color={C.red}>B</Title>
      <Pop d={at(0.2)}><Tail value="500" color={C.red} /></Pop>
      <Pop d={at(0.35)}><Title size={46} color={C.gold}>末尾の数は 送る側が書き換えられる</Title></Pop>
      <Gauge bytes={REC.quiz.liar.peak} from={at(0.62)} end={at(0.82)} color={C.red} width={1400} label="使ったメモリ（記録）" />
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ふとんの圧縮袋で考える" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: Map,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab47_compression_bomb" />,
  code: Code,
  normal: Normal,
  make: Make,
  attack: Attack,
  mem: Mem,
  ch3: () => <ChapterCard no="3" title="実際の脆弱性" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  late: Late,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab47_compression_bomb" at={useAt()} />,
};
