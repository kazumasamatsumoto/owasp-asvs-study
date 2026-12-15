import { useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab45.json';

const PLAIN = REC.plain.cells;
const FORGED = REC.forge.cells ?? [];
/** 例えの絵：記録の元の絵の白と黒を、青と赤に塗り替えたもの */
const PAINTED = PLAIN.map((c) => (c === '#000000' ? '#ef4444' : '#3b82f6'));
const hex = (s: string) => `${s.slice(0, 8)}…`;

/** 方眼紙の絵。from から to フレームにかけて、左上から順に塗る（before の色から塗り替える） */
const Grid: React.FC<{ cells: string[]; size?: number; before?: string[]; from?: number; to?: number }> = ({ cells, size = 40, before, from = 0, to = 0 }) => {
  const f = useCurrentFrame();
  const done = to > from ? Math.floor(((f - from) / (to - from)) * cells.length) : cells.length;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${REC.width}, ${size}px)`, gap: 2, background: '#3f3f52', padding: 4, borderRadius: 8, boxShadow: '0 24px 60px #0008' }}>
      {cells.map((c, i) => (
        <div key={i} style={{ width: size, height: size, background: i < done ? c : before ? before[i] : '#1c1c28' }} />
      ))}
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={26}>
      <Pop><Title size={46} color={C.dim}>🔒 AES で暗号化したデータ（記録） ・ 鍵は持っていない</Title></Pop>
      <Grid cells={REC.ecb.cells} size={54} from={0} to={at(0.35)} />
      <div style={{ transform: `translateX(${shake(f, at(0.65), 14, 14)}px)` }}>
        <Pop d={at(0.62)}><Sticker>7294 が読める</Sticker></Pop>
      </div>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={120}>弱い暗号の使用</Title>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.25)}><Card style={{ width: 700, textAlign: 'center' }}><Title size={46}>古い暗号を使う</Title></Card></Pop>
        <Pop d={at(0.5)}><Card color={C.red} style={{ width: 700, textAlign: 'center' }}><Title size={46} color={C.red}>強い暗号の 危ない使い方</Title></Card></Pop>
      </div>
      <Pop d={at(0.7)}><Sticker>CWE-327</Sticker></Pop>
    </Center>
  );
};

/** 秘密の対応表 */
const Table: React.FC<{ d?: (i: number) => number }> = ({ d = () => 0 }) => (
  <Card color={C.gold} style={{ width: 480 }}>
    <div style={{ textAlign: 'center' }}><Label color={C.gold}>🤫 2 人だけの対応表</Label></div>
    {[['白', '#ffffff', '青', '#3b82f6'], ['黒', '#000000', '赤', '#ef4444']].map(([a, ac, b, bc], i) => (
      <Pop key={a} d={d(i)}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, padding: '12px 0', fontFamily: sans, fontWeight: 900, fontSize: 48, color: C.text }}>
          <span>{a}</span><div style={{ width: 70, height: 70, background: ac, border: '3px solid #8b8ba0' }} />
          <span style={{ color: C.fire }}>→</span>
          <div style={{ width: 70, height: 70, background: bc, border: '3px solid #8b8ba0' }} /><span>{b}</span>
        </div>
      </Pop>
    ))}
  </Card>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={48}>🔢 金庫の番号を 描いた絵</Title></Pop>
      <Pop d={at(0.05)}><Grid cells={PLAIN} size={44} /></Pop>
      <Pop d={at(0.5)}><Title size={48} color={C.gold}>🎨 途中で見られてもいいように 色を塗り替える</Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop><Table d={(i) => at([0.3, 0.45][i])} /></Pop>
      <Grid cells={PAINTED} before={PLAIN} size={42} from={at(0.6)} to={at(0.85)} />
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Grid cells={PAINTED} size={50} /></Pop>
      <Pop d={at(0.35)}><Title size={60} color={C.red}>番号は そのまま読める</Title></Pop>
      <Pop d={at(0.6)}><Title size={46} color={C.dim}>白はいつも青 ・ 黒はいつも赤</Title></Pop>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['⬜ 1 マス', 'AES の 1 ブロック', '16 バイト'],
    ['🤫 対応表', '鍵', 'key'],
    ['🎨 毎回 同じ表で塗る', 'ECB モード', 'ecb_encrypt(key, picture)'],
  ];
  return (
    <Center gap={24}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.03, 0.4, 0.55][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 620, padding: '22px 28px' }}><Title size={44}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '8px 28px' }}>
              <Title size={44}>{b}</Title>
              <div style={{ textAlign: 'center' }}><Mono size={34} color={C.gold}>{c}</Mono></div>
            </Card>
          </div>
        </Pop>
      ))}
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.3) }]} fontSize={34} width={1800} />
      <Pop d={at(0.65)}><Title size={46} color={C.red}>16 バイトずつ ・ 同じ鍵で ・ 別々に</Title></Pop>
    </Center>
  );
};

const Read = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Grid cells={REC.ecb.cells} size={42} from={at(0.1)} to={at(0.5)} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <Pop><Label>直す前の暗号文（記録）</Label><Label>色 ＝ 先頭の 3 バイト</Label></Pop>
        {[REC.ecb.first, REC.ecb.ink].map((h, i) => (
          <Pop key={h} d={at(0.62 + i * 0.06)}>
            <Card style={{ width: 540, display: 'flex', alignItems: 'center', gap: 24, padding: '16px 26px' }}>
              <div style={{ width: 64, height: 64, background: `#${h.slice(0, 6)}`, border: '3px solid #8b8ba0' }} />
              <Mono size={42}>{hex(h)}</Mono>
            </Card>
          </Pop>
        ))}
        <Pop d={at(0.7)}><Title size={54} color={C.red}>{`${REC.total} マスで ${REC.ecb.kinds} 種類`}</Title></Pop>
      </div>
    </Center>
  );
};

const Forge = () => {
  const at = useAt();
  // 並べ替えた暗号文の色：記録の「元に戻した絵」の黒いマスに、黒の暗号文を置いたもの（並べ替えの入力と同じ並び）
  const ink = `#${REC.ecb.ink.slice(0, 6)}`;
  const paper = `#${REC.ecb.first.slice(0, 6)}`;
  return (
    <Center gap={36}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <div style={{ textAlign: 'center' }}>
          <Label>並べ替えた暗号文</Label>
          <Grid cells={FORGED.map((c) => (c === '#000000' ? ink : paper))} before={REC.ecb.cells} size={30} from={at(0.15)} to={at(0.4)} />
        </div>
        <Arrow d={at(0.45)} />
        <Pop d={at(0.5)}>
          <div style={{ textAlign: 'center' }}>
            <Label>受け取った側で 元に戻した絵（記録）</Label>
            <Grid cells={FORGED} size={30} />
          </div>
        </Pop>
      </div>
      <Pop d={at(0.65)}><Title size={64} color={C.red}>7294 → 1111</Title></Pop>
      <Pop d={at(0.82)}><Title size={46} color={C.dim}>鍵は使っていない ・ エラーも出ない</Title></Pop>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Card color={GREEN} style={{ width: 1500, textAlign: 'center' }}><Title size={50} color={GREEN}>AES そのものは 破られていない</Title></Card></Pop>
      <Pop d={at(0.28)}><Card color={C.red} style={{ width: 1500, textAlign: 'center' }}><Title size={50}>同じ中身 → いつも同じ暗号文</Title></Card></Pop>
      <Pop d={at(0.52)}><Card color={C.red} style={{ width: 1500, textAlign: 'center' }}><Title size={50}>書き換えられても 気づかない</Title></Card></Pop>
      <Pop d={at(0.76)}><Title size={56} color={C.gold}>使い方（モード）の問題</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2020-11500</Mono></Pop>
      <Pop d={at(0.12)}><Title size={120}>Zoom</Title></Pop>
      <Pop d={at(0.28)}><Title size={44} color={C.dim}>会議のアプリ ・ 4.6.9 まで ・ 2020 年 4 月公表</Title></Pop>
      <Pop d={at(0.55)}><Card color={C.red} style={{ padding: '14px 36px' }}><Title size={46}>🎥 映像と 🎤 音声を AES の ECB モードで暗号化</Title></Card></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="7.5" sev="High" at={at} chips={[['AV:N', 'ネットワーク越し'], ['C:H', '秘密が読まれる影響 高'], ['CWE-327', '弱い暗号の使用']]} />;
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center row gap={24}>
      <Pop><Card color={C.red} style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🎥</div><Title size={40}>4.6.9 まで</Title><Title size={42} color={C.red}>AES-ECB</Title></Card></Pop>
      <Arrow d={at(0.08)} />
      <Pop d={at(0.12)}><Card color={GREEN} style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🩹</div><Title size={40}>5.0</Title><Title size={42} color={GREEN}>AES-GCM に対応</Title></Card></Pop>
      <Arrow d={at(0.42)} />
      <Pop d={at(0.47)}><Card color={GREEN} style={{ width: 480, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🚪</div><Title size={40}>2020 年 5 月 30 日〜</Title><Title size={42} color={GREEN}>5.0 以降だけ</Title></Card></Pop>
    </Center>
  );
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Grid cells={REC.gcm.cells} before={PLAIN} size={38} from={at(0.05)} to={at(0.35)} />
      <div style={{ display: 'flex', gap: 28 }}>
        {[['🎨', '1 マスごとに 違う表', 0.12], ['🔁', '送るたびに 全部変える', 0.42], ['✉️', '開けたら分かる封', 0.7]].map(([i, t, d]) => (
          <Pop key={t} d={at(d as number)}><Card color={GREEN} style={{ width: 530, textAlign: 'center', padding: '18px 20px' }}><div style={{ fontSize: 70 }}>{i}</div><Title size={40}>{t}</Title></Card></Pop>
        ))}
      </div>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [9, 10], at: at(0.22) }, { lines: [15], at: at(0.58) }]} fontSize={36} width={1800} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <div style={{ display: 'flex', gap: 60 }}>
        <Pop><div style={{ textAlign: 'center' }}><Label>直す前・ECB（記録）</Label><Grid cells={REC.ecb.cells} size={31} /><div style={{ height: 18 }} /><Title size={50} color={C.red}>{`${REC.ecb.kinds} 種類`}</Title></div></Pop>
        <Pop d={at(0.15)}><div style={{ textAlign: 'center' }}><Label>直した後・GCM（記録）</Label><Grid cells={REC.gcm.cells} size={31} from={at(0.18)} to={at(0.5)} /><div style={{ height: 18 }} /><Pop d={at(0.5)}><Title size={50} color={GREEN}>{`${REC.gcm.kinds} 種類`}</Title></Pop></div></Pop>
      </div>
      <Pop d={at(0.75)}><Title size={56} color={GREEN}>番号は もう見えない</Title></Pop>
    </Center>
  );
};

const FixForge = () => {
  const at = useAt();
  const rows: [string, { ok: boolean; error?: string }, number][] = [
    ['🔀 並べ替えた暗号文', REC.gcmForge, 0.05],
    ['✏️ 1 ビットだけ書き換え', REC.gcmFlip, 0.22],
    ['📨 正しい暗号文', REC.gcmNormal, 0.65],
  ];
  return (
    <Center gap={26}>
      <Pop><Label>直した後・unseal の返事（記録）</Label></Pop>
      {rows.map(([n, r, d]) => (
        <Pop key={n} d={at(d)}>
          <Card color={r.ok ? GREEN : C.gold} style={{ width: 1600, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '22px 40px', height: 130 }}>
            <Title size={46}>{n}</Title>
            {r.ok ? <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}><Title size={44} color={GREEN}>✅</Title><Grid cells={REC.gcmNormal.cells ?? []} size={8} /></div> : <Title size={44} color={C.gold}>{`🚫 ${r.error}`}</Title>}
          </Card>
        </Pop>
      ))}
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Label>あわせて</Label></Pop>
      <Pop d={at(0.05)}><Card color={C.gold} style={{ width: 1500, textAlign: 'center' }}><Title size={46}>暗号は 実績のあるライブラリで</Title><Mono size={38} color={C.gold}>cryptography の AESGCM など</Mono></Card></Pop>
      <Pop d={at(0.6)}><Card color={C.gold} style={{ width: 1500, textAlign: 'center' }}><Title size={46}>nonce は 同じ鍵で 2 回使わない</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={64} color={C.red}>「AES だから安全」とは限らない</Title></Pop>
      <Pop d={at(0.35)}><Title size={60} color={GREEN}>モードまで確かめて AES-GCM を選ぶ</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-327', '弱い暗号の使用'],
        ['ASVS V11.3.1', 'ECB などの安全でないモードを使わない'],
        ['ASVS V11.3.2', 'AES-GCM など 承認された暗号を使う'],
        ['ASVS V11.3.3', '暗号文の書き換えを見つける'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Sticker>QUIZ</Sticker>
      <Pop><Title size={52}>ECB のまま 鍵だけ長くした</Title></Pop>
      <Pop d={at(0.15)}><Card color={C.gold} style={{ padding: '14px 40px' }}><Title size={50} color={C.gold}>🔑 128 ビット → 256 ビット</Title></Card></Pop>
      <Pop d={at(0.42)}><Title size={54}>番号は 見えなくなる？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.56)}><Card style={{ width: 560, textAlign: 'center', padding: '10px 20px' }}><Label>A</Label><Title size={48}>見えなくなる</Title></Card></Pop>
        <Pop d={at(0.66)}><Card style={{ width: 560, textAlign: 'center', padding: '10px 20px' }}><Label>B</Label><Title size={48}>まだ見える</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Title size={90} color={GREEN}>B</Title>
      <Pop d={at(0.08)}><div style={{ textAlign: 'center' }}><Label>{`256 ビットの鍵で ECB（記録）・ ${REC.ecb256.kinds} 種類`}</Label><Grid cells={REC.ecb256.cells} size={40} /></div></Pop>
      <Pop d={at(0.6)}><Title size={54} color={GREEN}>鍵の長さではなく モードを変える</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="方眼紙の絵で考える" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: Map,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab45_weak_crypto" />,
  code: Code,
  read: Read,
  forge: Forge,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の脆弱性" />,
  cve: Cve,
  cvss: Cvss,
  cve2: Cve2,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  fixForge: FixForge,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab45_weak_crypto" at={useAt()} />,
};
