import { useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab29.json';

type T = { len: number; ok: boolean; ms: number };
type E = T & { n: number };
const EX = REC.exercise as { normal: T; evil: E[]; quizA: T };
const SO = REC.solution as { normal: T; evil: E[]; huge: T; fixed30: T };
const LAST = EX.evil[EX.evil.length - 1];
const FIRST = EX.evil[0];
const SO_LAST = SO.evil[SO.evil.length - 1];

/** 時間をわかりやすく（1 秒以上は秒、0.01 ミリ秒未満は「0.01 ミリ秒未満」） */
const fmt = (ms: number) => (ms >= 1000 ? `${(ms / 1000).toFixed(1)} 秒` : ms < 0.01 ? '0.01 ミリ秒未満' : `${ms >= 100 ? ms.toFixed(0) : ms.toFixed(1)} ミリ秒`);
const evilText = (n: number) => `${'a'.repeat(n)}!`;

/** 文字数ごとの時間（記録）。棒の長さは時間に比例 */
const Bars: React.FC<{ rows: E[]; at: (x: number) => number; color?: string; from?: number }> = ({ rows, at, color = C.red, from = 0.1 }) => {
  const max = Math.max(...rows.map((r) => r.ms), 1);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {rows.map((r, i) => (
        <Pop key={r.n} d={at(from + i * 0.06)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <div style={{ width: 200, textAlign: 'right' }}><Mono size={34} color={C.dim}>{`${r.len} 文字`}</Mono></div>
            <div style={{ width: 1100, height: 54, display: 'flex', alignItems: 'center' }}>
              <div style={{ width: Math.max(6, (r.ms / max) * 1100), height: 54, background: color, borderRadius: 8 }} />
            </div>
            <div style={{ width: 330 }}><Title size={40} color={r.ms >= 1000 ? color : C.text}>{fmt(r.ms)}</Title></div>
          </div>
        </Pop>
      ))}
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Title size={64}>{`${LAST.len} 文字の名前で ${fmt(LAST.ms)} 止まった`}</Title></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.5), 14, 14)}px)` }}>
        <Bars rows={EX.evil} at={at} from={0.12} />
      </div>
      <Pop d={at(0.6)}><Mono size={30} color={C.dim}>is_valid_name("aaa…a!") ・ 直す前のプログラム・記録</Mono></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={130}>ReDoS</Title>
      <Pop d={at(0.15)}><Title size={52} color={C.dim}>正規表現の照合に時間がかかりすぎて 止まる</Title></Pop>
      <Pop d={at(0.5)}><Sticker>CWE-1333</Sticker></Pop>
    </Center>
  );
};

/** 迷路の分かれ道の木（深さ d）。葉の数は 2 の d 乗 */
const Tree: React.FC<{ depth: number; at: (x: number) => number; dead?: boolean; line?: boolean; W?: number }> = ({ depth, dead, line, W = 1500 }) => {
  const H = 440;
  const lines: React.ReactNode[] = [];
  const dots: React.ReactNode[] = [];
  const walk = (x: number, y: number, d: number, span: number, key: string) => {
    dots.push(<circle key={`c${key}`} cx={x} cy={y} r={10} fill={C.gold} />);
    if (d === depth) {
      if (dead) dots.push(<text key={`t${key}`} x={x} y={y + 46} fill={C.red} fontSize={34} textAnchor="middle" fontWeight={900}>✗</text>);
      return;
    }
    const ny = y + H / depth;
    const kids = line ? [x] : [x - span / 2, x + span / 2];
    kids.forEach((nx, i) => {
      lines.push(<line key={`l${key}${i}`} x1={x} y1={y} x2={nx} y2={ny} stroke={C.line} strokeWidth={5} />);
      walk(nx, ny, d + 1, span / 2, key + i);
    });
  };
  walk(W / 2, 20, 0, W / 2, 'r');
  return (
    <svg width={W} height={H + 70}>
      {lines}
      {dots}
    </svg>
  );
};

const Maze1 = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <Pop><Card style={{ width: 440, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🚶</div><Title size={42}>歩く人</Title><Mono size={28} color={C.dim}>1 文字 ＝ 1 歩</Mono></Card></Pop>
      <Arrow d={at(0.25)} />
      <Pop d={at(0.3)}><Card style={{ width: 520, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🌀</div><Title size={42}>迷路</Title><Mono size={28} color={C.dim}>名前のルール</Mono></Card></Pop>
      <Arrow d={at(0.5)} />
      <Pop d={at(0.55)}><Card color={GREEN} style={{ width: 440, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🚪</div><Title size={42} color={GREEN}>出口に着いた</Title><Mono size={28} color={C.dim}>正しい名前</Mono></Card></Pop>
    </Center>
  );
};

const Maze2 = () => {
  const at = useAt();
  return (
    <Center gap={20}>
      <Pop><Mono size={60} color={C.gold}>a a a a …</Mono></Pop>
      <Tree depth={3} at={at} />
      <Pop d={at(0.55)}><Title size={44} color={C.dim}>a を読むたびに「ここで区切る？ まだ続ける？」</Title></Pop>
    </Center>
  );
};

const Maze3 = () => {
  const at = useAt();
  return (
    <Center gap={20}>
      <Pop><Mono size={60} color={C.gold}>a a a a !</Mono></Pop>
      <Tree depth={3} at={at} dead />
      <Pop d={at(0.5)}><Title size={48} color={C.red}>出口は無い → でも 全部の道を歩く</Title></Pop>
    </Center>
  );
};

const Maze4 = () => {
  const at = useAt();
  const n = LAST.n;
  const ways = 2 ** (n - 1);
  return (
    <Center gap={36}>
      <Pop><Label>{`a が ${n} 個 → 分かれ道 ${n - 1} か所`}</Label></Pop>
      <Pop d={at(0.15)}><Title size={110}>{`2 の ${n - 1} 乗`}</Title></Pop>
      <Pop d={at(0.4)}><Title size={90} color={C.red}>{`＝ ${ways.toLocaleString('ja-JP')} 通り`}</Title></Pop>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🌀 迷路', '正規表現', String.raw`^([a-zA-Z0-9]+ ?)*$`],
    ['🚶 歩く人', '照合するエンジン', 'Python の re'],
    ['🔀 分かれ道', 'くり返しの中のくり返し', '( … + … )*'],
  ];
  return (
    <Center gap={24}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at(0.05 + i * 0.25)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1600 }}>
            <Card style={{ width: 460, padding: '12px 28px' }}><Title size={42}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '8px 28px' }}>
              <Title size={42}>{b}</Title>
              <div style={{ textAlign: 'center' }}><Mono size={30} color={C.gold}>{c}</Mono></div>
            </Card>
          </div>
        </Pop>
      ))}
    </Center>
  );
};

const Core = () => {
  const at = useAt();
  const splits = ['aaaa', 'aaa|a', 'aa|aa', 'a|aaa', 'aa|a|a', 'a|a|a|a'];
  return (
    <Center gap={34}>
      <Pop><Label>同じ「aaaa」の 区切り方</Label></Pop>
      <div style={{ display: 'flex', gap: 18 }}>
        {splits.map((s, i) => (
          <Pop key={s} d={at(0.1 + i * 0.05)}><Card style={{ padding: '12px 22px' }}><Mono size={40} color={C.gold}>{s}</Mono></Card></Pop>
        ))}
        <Pop d={at(0.4)}><Title size={44} color={C.dim}>…</Title></Pop>
      </div>
      <Pop d={at(0.5)}><Title size={50}>合わない → 戻って 別の区切り方で やり直す</Title></Pop>
      <Pop d={at(0.7)}><Sticker>バックトラック</Sticker></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} highlight={[6]} at={at(0.3)} fontSize={30} width={1860} />
    </Center>
  );
};

const Step1 = () => {
  const at = useAt();
  const r = EX.normal;
  return (
    <Center gap={34}>
      <Pop><Label>ふつうの名前（直す前・記録）</Label></Pop>
      <Pop d={at(0.15)}><Card style={{ width: 1100, textAlign: 'center' }}><Mono size={70} color={C.gold}>{REC.normal}</Mono></Card></Pop>
      <Pop d={at(0.4)}><Title size={64} color={GREEN}>{`${r.ok ? '✓ 正しい' : '✗ だめ'} ・ ${fmt(r.ms)}`}</Title></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <Pop><Card color={C.red} style={{ width: 560, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🦹</div><Title size={42}>a を並べて 最後に !</Title><Mono size={34} color={C.gold}>{evilText(8)}</Mono></Card></Pop>
      <Arrow d={at(0.3)} />
      <Pop d={at(0.35)}><Card style={{ width: 520, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🧪</div><Title size={42}>手元の関数だけ</Title><Mono size={30} color={C.dim}>is_valid_name()</Mono></Card></Pop>
      <Arrow d={at(0.5)} />
      <Pop d={at(0.55)}><Card style={{ width: 460, textAlign: 'center' }}><div style={{ fontSize: 100 }}>⏱️</div><Title size={42}>時間を測る</Title><Mono size={30} color={C.dim}>{`${FIRST.len}〜${LAST.len} 文字`}</Mono></Card></Pop>
    </Center>
  );
};

const Step2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={26}>
      <Pop><Label>a を n 個 ＋ !（直す前・記録）</Label></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.55), 12, 12)}px)` }}>
        <Bars rows={EX.evil} at={at} from={0.08} />
      </div>
      <Pop d={at(0.6)}><Title size={52} color={C.red}>2 文字ふえるごとに およそ 4 倍</Title></Pop>
    </Center>
  );
};

const Impact = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Pop><Card color={C.red} style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📨</div><Title size={42}>細工した名前を</Title><Title size={42}>何回か送る</Title></Card></Pop>
        <Arrow d={at(0.25)} />
        <Pop d={at(0.3)}><Card color={C.red} style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🔥</div><Title size={42}>CPU が</Title><Title size={42}>ふさがる</Title></Card></Pop>
        <Arrow d={at(0.5)} />
        <Pop d={at(0.55)}><Card style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 100 }}>⏳</div><Title size={42}>ほかの人が</Title><Title size={42}>待たされる</Title></Card></Pop>
      </div>
      <Pop d={at(0.75)}><Sticker>DoS（サービス妨害）</Sticker></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2021-3807</Mono></Pop>
      <Pop d={at(0.12)}><Title size={120}>ansi-regex</Title></Pop>
      <Pop d={at(0.3)}><Title size={44} color={C.dim}>npm の部品 ・ 文字の色などを変える記号を探す正規表現 ・ 2021 年</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 500, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🧵</div><Title size={40}>細工した</Title><Title size={40}>文字列</Title></Card></Pop>
      <Arrow d={at(0.2)} />
      <Pop d={at(0.25)}><Card color={C.red} style={{ width: 500, textAlign: 'center' }}><div style={{ fontSize: 100 }}>⏳</div><Title size={40} color={C.red}>照合に</Title><Title size={40} color={C.red}>長い時間</Title></Card></Pop>
      <Arrow d={at(0.5)} />
      <Pop d={at(0.55)}><Card style={{ width: 500, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📦</div><Title size={40}>多くのソフトが</Title><Title size={40}>部品の部品に</Title></Card></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="7.5" sev="High" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', '権限なしで'], ['A:H', 'サービスが止まる']]} />;
};

const Maze5 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop>
        <Card color={GREEN} style={{ width: 760, textAlign: 'center' }}>
          <Label>1 本道の迷路</Label>
          <Tree depth={4} at={at} line W={640} />
        </Card>
      </Pop>
      <Pop d={at(0.4)}>
        <Card color={GREEN} style={{ width: 640, textAlign: 'center' }}>
          <div style={{ fontSize: 110 }}>🙅</div>
          <Title size={44}>入口で</Title>
          <Title size={44}>長すぎる人は断る</Title>
        </Card>
      </Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <CodePanel snippet={K.FIX} highlight={[8, 13, 14]} at={at(0.15)} fontSize={28} width={1860} />
      <Pop d={at(0.6)}><Title size={44} color={C.dim}>区切り方は 1 通り ＋ 長さを先に見る</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const rows: [string, T, string][] = [
    [`a × ${SO_LAST.n} ＋ !`, SO_LAST, `直す前は ${fmt(LAST.ms)}`],
    ['a × 29 ＋ !（30 文字）', SO.fixed30, '正規表現で判定'],
    ['a × 10000 ＋ !', SO.huge, '長さで断る'],
  ];
  return (
    <Center gap={26}>
      <Pop><Label>直した後（記録）</Label></Pop>
      {rows.map(([k, r, note], i) => (
        <Pop key={k} d={at(0.12 + i * 0.18)}>
          <Card color={GREEN} style={{ width: 1600, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 36px' }}>
            <div style={{ width: 560 }}><Mono size={40} color={C.gold}>{k}</Mono></div>
            <div style={{ width: 620, textAlign: 'center' }}><Title size={42} color={GREEN}>{`${r.ok ? '✓' : '✗ 断る'} ・ ${fmt(r.ms)}`}</Title></div>
            <div style={{ width: 340, textAlign: 'right' }}><Mono size={30} color={C.dim}>{note}</Mono></div>
          </Card>
        </Pop>
      ))}
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop>
        <Card color={C.gold} style={{ width: 1600, padding: '18px 30px' }}>
          <Title size={44}>くり返しの中に くり返しを入れない</Title>
          <div style={{ textAlign: 'center', marginTop: 10 }}><Mono size={34} color={C.red}>{'(a+)+    (a|a)*    ([a-z]+ ?)*'}</Mono></div>
        </Card>
      </Pop>
      <Pop d={at(0.35)}><Card color={C.gold} style={{ width: 1600, textAlign: 'center', padding: '18px 30px' }}><Title size={44}>戻ってやり直さないエンジン（RE2 など）</Title></Card></Pop>
      <Pop d={at(0.55)}><Card color={C.gold} style={{ width: 1600, textAlign: 'center', padding: '18px 30px' }}><Title size={44}>入力の長さの上限 ・ 処理時間の上限</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={58} color={C.red}>区切り方が何通りもある正規表現 → 合わない文字列で止まる</Title></Pop>
      <Pop d={at(0.45)}><Title size={60} color={GREEN}>区切り方は 1 通りに ・ 長さは先に絞る</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-1333', '効率の悪い正規表現（ReDoS）'],
        ['OWASP', 'Regular expression Denial of Service - ReDoS'],
        ['ASVS V1.3.12', '指数的なバックトラックを起こさない'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Sticker>QUIZ</Sticker>
      <Pop><Title size={48}>{`直す前の正規表現 ・ ${REC.normal} は一瞬`}</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.25)}><Card style={{ width: 760, textAlign: 'center' }}><Label>A</Label><Mono size={40} color={C.gold}>{`a × ${EX.quizA.len}`}</Mono></Card></Pop>
        <Pop d={at(0.35)}><Card style={{ width: 760, textAlign: 'center' }}><Label>B</Label><Mono size={40} color={C.gold}>{`a × ${LAST.n} ＋ !`}</Mono></Card></Pop>
      </div>
      <Pop d={at(0.55)}><Title size={66}>時間がかかるのは どっち？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={90} color={GREEN}>B</Title>
      <Pop d={at(0.15)}>
        <Card style={{ width: 1500 }}>
          <Label>直す前の記録</Label>
          <Title size={42}>{`A：a × ${EX.quizA.len} → ${fmt(EX.quizA.ms)} ／ B：a × ${LAST.n} ＋ ! → ${fmt(LAST.ms)}`}</Title>
        </Card>
      </Pop>
      <Pop d={at(0.45)}><Title size={50} color={C.red}>最後が合わないと 全部の区切り方を試す</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="分かれ道だらけの迷路で考える" />,
  maze1: Maze1,
  maze2: Maze2,
  maze3: Maze3,
  maze4: Maze4,
  map: Map,
  core: Core,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab29_redos" />,
  code: Code,
  step1: Step1,
  attack: Attack,
  step2: Step2,
  impact: Impact,
  ch3: () => <ChapterCard no="3" title="実際の脆弱性" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  maze5: Maze5,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab29_redos" at={useAt()} />,
};
