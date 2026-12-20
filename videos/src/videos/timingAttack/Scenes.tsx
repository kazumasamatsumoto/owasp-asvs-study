import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab55.json';

const EX = REC.exercise;
const SO = REC.solution;
const REAL = REC.real;

type Try = { ch: string; ticks: number };

/** 16 通り送った記録。比べた文字の数を棒で見せる */
const TryTable: React.FC<{ row: Try[]; prefix: string; good?: boolean; at: (x: number) => number; from?: number }> = ({ row, prefix, good, at, from = 0.1 }) => {
  const max = Math.max(...row.map((r) => r.ticks));
  const min = Math.min(...row.map((r) => r.ticks));
  const scale = 300 / Math.max(max, 4);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, height: 420 }}>
      {row.map((r, i) => {
        const hit = !good && r.ticks > min;
        const color = good ? GREEN : hit ? C.red : C.fn;
        return (
          <Pop key={r.ch} d={at(from + i * 0.02)}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 92 }}>
              <span style={{ fontFamily: mono, fontSize: 34, fontWeight: 800, color: hit ? C.red : C.text }}>{r.ticks}</span>
              <div style={{ width: 64, height: r.ticks * scale, background: color, borderRadius: 8, boxShadow: hit ? `0 0 30px ${C.red}` : 'none' }} />
              <span style={{ fontFamily: mono, fontSize: 30, color: C.dim }}>{prefix}</span>
              <span style={{ fontFamily: mono, fontSize: 46, fontWeight: 900, color: hit ? C.gold : C.text }}>{r.ch}</span>
            </div>
          </Pop>
        );
      })}
    </div>
  );
};

/** 64 文字の署名。前から n 文字を強調 */
const Mac: React.FC<{ mac: string; size?: number; color?: string; hi?: number; hiColor?: string }> = ({ mac, size = 40, color = C.text, hi = 0, hiColor = C.gold }) => (
  <Mono size={size} color={color}><span style={{ color: hiColor, fontWeight: 800 }}>{mac.slice(0, hi)}</span>{mac.slice(hi)}</Mono>
);

const MsgCard: React.FC = () => (
  <Card style={{ width: 1700, padding: '16px 30px' }}>
    <Label>📨 お店に送った知らせ（記録）</Label>
    <Mono size={46} color={C.gold}>{REC.message}</Mono>
  </Card>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><MsgCard /></Pop>
      <Pop d={at(0.3)}>
        <Card color={C.red} style={{ width: 1700, padding: '16px 30px' }}>
          <Label color={C.red}>🔑 返事の遅さだけで当てた署名（{EX.guess.tries} 回目）</Label>
          <Mac mac={EX.guess.mac} size={38} hi={64} hiColor={C.red} />
        </Card>
      </Pop>
      <Pop d={at(0.55)}>
        <Card style={{ width: 1700, padding: '16px 30px' }}>
          <Label color={C.dim}>お店が計算した 正しい署名</Label>
          <Mac mac={REAL} size={38} color={C.dim} />
        </Card>
      </Pop>
      <Pop d={at(0.75)}><Title size={64} color={C.red}>✅ 受け付けた → 注文 1042 は「支払い済み」</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={84}>比べる時間の差</Title>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop d={at(0.25)}><Card style={{ width: 640, textAlign: 'center' }}><Title size={46}>違ったら すぐ返す</Title><Title size={34} color={C.dim}>合っているほど 遅い</Title></Card></Pop>
        <Arrow d={at(0.4)} />
        <Pop d={at(0.45)}><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><Title size={46} color={C.red}>返事の速さで 秘密がもれる</Title><Title size={34} color={C.dim}>署名・トークン・パスワード</Title></Card></Pop>
      </div>
      <Pop d={at(0.7)}><Sticker>CWE-208</Sticker></Pop>
    </Center>
  );
};

const paper: React.CSSProperties = { background: '#fffbeb', borderRadius: 14, padding: '22px 34px', boxShadow: '0 24px 60px #0008', fontFamily: sans, color: '#1c1917', fontWeight: 900, fontSize: 44 };

/** 合言葉を 1 文字ずつ照らし合わせる絵 */
const Word: React.FC<{ said: string; right: string; upto: number; d: number }> = ({ said, right, upto, d }) => (
  <Pop d={d}>
    <div style={{ display: 'flex', gap: 10 }}>
      {said.split('').map((c, i) => {
        const checked = i < upto;
        const ok = checked && c === right[i];
        const bg = !checked ? '#e7e5e4' : ok ? '#bbf7d0' : '#fecaca';
        return <div key={i} style={{ ...paper, padding: '14px 22px', fontSize: 56, background: bg, opacity: checked ? 1 : 0.55 }}>{c}</div>;
      })}
    </div>
  </Pop>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Actor icon="🙋" name="来た人" />
        <Pop d={at(0.08)}><div style={paper}>「ことり」</div></Pop>
        <Arrow d={at(0.2)} />
        <Actor icon="💂" name="門番（正解は さくら）" d={at(0.25)} />
      </div>
      <Word said="ことり" right="さくら" upto={1} d={at(0.45)} />
      <Pop d={at(0.65)}><Title size={50} color={C.red}>1 文字目で違う →「違う」とすぐ言う</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  const rows: [string, number, string, number][] = [
    ['ことり', 1, '⏱ すぐ返事', 0.05],
    ['さかな', 2, '⏱⏱ 少し遅い', 0.45],
  ];
  return (
    <Center gap={40}>
      {rows.map(([w, n, t, d]) => (
        <div key={w} style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
          <Word said={w} right="さくら" upto={n} d={at(d)} />
          <Pop d={at(d + 0.15)}><Title size={56} color={n > 1 ? C.gold : C.dim}>{t}</Title></Pop>
        </div>
      ))}
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
        <Actor icon="🕵️" name="聞き分ける人" />
        <Pop d={at(0.08)}><div style={paper}>さ？？ → さく？ → さくら</div></Pop>
      </div>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.45)}><Card style={{ width: 820, textAlign: 'center' }}><Title size={42} color={C.dim}>全部を一度に当てる</Title><Title size={56}>50 × 50 × 50 通り</Title></Card></Pop>
        <Pop d={at(0.6)}><Card color={C.red} style={{ width: 820, textAlign: 'center' }}><Title size={42} color={C.red}>1 文字ずつ当てる</Title><Title size={56}>50 ＋ 50 ＋ 50 通り</Title></Card></Pop>
      </div>
      <Pop d={at(0.7)}><Title size={36} color={C.dim}>（1 文字は ひらがな 約 50 通りとして）</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['💂 門番', 'お店のサーバー', '決済の知らせを 受け取る'],
    ['🗝️ 合言葉', '知らせの署名（MAC）', '16 進数 64 文字'],
    ['⏱ 返事の遅さ', '比べた文字の数', '手元では 時間の代わりに 数える'],
  ];
  return (
    <Center gap={28}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.25, 0.55][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 520, padding: '24px 28px' }}><Title size={44}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '12px 28px', textAlign: 'center' }}>
              <Title size={46}>{b}</Title>
              <Title size={32} color={C.gold}>{c}</Title>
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
    <Center>
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [], at: 0 }, { lines: [18], at: at(0.12) }, { lines: [20, 21], at: at(0.55) }]} fontSize={30} width={1820} maxLines={15} />
    </Center>
  );
};

const Msg = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><MsgCard /></Pop>
      <Pop d={at(0.25)}>
        <Card style={{ width: 1700, padding: '16px 30px' }}>
          <Label color={C.dim}>署名（鍵を知らないので 分からない）</Label>
          <Mono size={38} color={C.dim}>{'?'.repeat(64)}</Mono>
        </Card>
      </Pop>
      <Pop d={at(0.6)}><Title size={60} color={C.gold}>全部の組み合わせ ＝ 16 の 64 乗 通り</Title></Pop>
    </Center>
  );
};

const Row0 = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop><Label>1 文字目を 16 通り送った記録（棒 ＝ 比べた文字の数）</Label></Pop>
      <TryTable row={EX.guess.rows[0]} prefix="" at={at} />
      <Pop d={at(0.6)}><Title size={52} color={C.red}>e のときだけ 2 文字 → 1 文字目は e</Title></Pop>
    </Center>
  );
};

const Row1 = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop><Label>2 文字目を 16 通り（1 文字目は e に決めた）</Label></Pop>
      <TryTable row={EX.guess.rows[1]} prefix="e" at={at} />
      <Pop d={at(0.6)}><Title size={52} color={C.red}>2 のときだけ 多い → 「e2」</Title></Pop>
    </Center>
  );
};

const Result = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={60}>{`64 文字ぶん 繰り返す → ${EX.guess.tries} 回目`}</Title></Pop>
      <Pop d={at(0.15)}>
        <Card color={C.red} style={{ width: 1700, padding: '16px 30px' }}>
          <Label color={C.red}>当てた署名（記録）</Label>
          <Mac mac={EX.guess.mac} size={38} hi={64} hiColor={C.red} />
        </Card>
      </Pop>
      <Pop d={at(0.35)}>
        <Card style={{ width: 1700, padding: '16px 30px' }}>
          <Label color={C.dim}>お店が計算した 正しい署名</Label>
          <Mac mac={REAL} size={38} color={C.dim} />
        </Card>
      </Pop>
      <div style={{ display: 'flex', gap: 30 }}>
        <Pop d={at(0.55)}><Card color={C.red} style={{ width: 700, textAlign: 'center' }}><Title size={46} color={C.red}>✅ 受け付けた</Title></Card></Pop>
        <Pop d={at(0.65)}><Card color={C.red} style={{ width: 700, textAlign: 'center' }}><Title size={46} color={C.red}>{EX.guess.matchesReal ? '1 文字も 違わない' : ''}</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Actor icon="🕵️" name="鍵を知らない人" />
        <Arrow d={at(0.15)} />
        <Pop d={at(0.2)}><Card style={{ textAlign: 'center' }}><Title size={48}>⏱ 返事の遅さ だけ</Title></Card></Pop>
        <Arrow d={at(0.35)} />
        <Pop d={at(0.4)}><Card color={C.red} style={{ textAlign: 'center' }}><Title size={48} color={C.red}>🔑 本物の署名</Title></Card></Pop>
      </div>
      <Pop d={at(0.6)}><Title size={44} color={C.gold}>本当の攻撃：ごく小さな時間の差を 何度もはかって 平均する</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2026-150004</Mono></Pop>
      <Pop d={at(0.12)}><Title size={110}>Mews/pos</Title></Pop>
      <Pop d={at(0.3)}><Title size={50} color={C.fn}>PHP の決済ライブラリ（2.0.0 まで）</Title></Pop>
      <Pop d={at(0.5)}><Title size={42} color={C.dim}>3D セキュアの戻りの知らせの MAC を 途中で止まる比べ方（!==）で確かめていた</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
        <Pop><Card style={{ textAlign: 'center', width: 560 }}><Title size={44}>⏱ 返事の速さ</Title><Title size={32} color={C.dim}>1 バイトずつ当てる</Title></Card></Pop>
        <Arrow d={at(0.2)} />
        <Pop d={at(0.25)}><Card color={C.red} style={{ textAlign: 'center', width: 640 }}><Title size={44} color={C.red}>書き換えた知らせが</Title><Title size={44} color={C.red}>確認を通る</Title></Card></Pop>
      </div>
      <Pop d={at(0.55)}>
        <Card color={GREEN} style={{ padding: '18px 34px' }}>
          <Label color={GREEN}>直した版（修正のコミット）</Label>
          <div><Mono size={40} color={C.dim}>{'$actualHash !== $data[\'Mac\']'}</Mono></div>
          <div><Mono size={40} color={GREEN}>{'!hash_equals($actualHash, (string) $data[\'Mac\'])'}</Mono></div>
        </Card>
      </Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="3.7" sev="Low" source="NVD に載った CVSS 3.1" at={at} chips={[['AC:H', 'はかるのが 難しい'], ['PR:N', 'ログイン不要'], ['I:L', '知らせを 偽れる']]} />;
};

const St4 = () => {
  const at = useAt();
  const rows: [string, string][] = [['ことり', '⏱⏱⏱'], ['さかな', '⏱⏱⏱']];
  return (
    <Center gap={36}>
      <Pop><Title size={50} color={GREEN}>💂 黙って 最後まで照らし合わせてから 返事</Title></Pop>
      {rows.map(([w, t], i) => (
        <div key={w} style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
          <Word said={w} right="さくら" upto={3} d={at(0.2 + i * 0.25)} />
          <Pop d={at(0.3 + i * 0.25)}><Title size={56} color={GREEN}>{t} いつも同じ</Title></Pop>
        </div>
      ))}
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [15], at: 0 }, { lines: [19, 20], at: at(0.3) }, { lines: [21], at: at(0.7) }]} fontSize={32} width={1820} maxLines={9} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop><Label color={GREEN}>直した後：1 文字目を 16 通り（記録）</Label></Pop>
      <TryTable row={SO.guess.rows[0]} prefix="" good at={at} />
      <Pop d={at(0.6)}>
        <Card color={GREEN} style={{ padding: '12px 30px' }}>
          <Label color={GREEN}>{`${SO.guess.tries} 回送って 当てた署名 → ${SO.guess.accepted ? '受け付けた' : '受け付けない'}`}</Label>
          <Mac mac={SO.guess.mac} size={34} color={C.dim} />
        </Card>
      </Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🧰 自分で書かず 用意された関数を使う', 'Python：hmac.compare_digest　PHP：hash_equals', 0.04],
    ['🚦 同じ注文への 知らせの回数を絞る', '何百回も 送らせない', 0.4],
    ['📞 決済の会社に 支払いを問い合わせる', '知らせの署名だけを 信じない', 0.65],
  ];
  return (
    <Center gap={30}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1650, textAlign: 'center' }}><Title size={50}>{a}</Title><Title size={36} color={C.dim}>{b}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={68} color={C.red}>返事の速さも 情報になる</Title></Pop>
      <Pop d={at(0.4)}><Title size={60} color={GREEN}>署名やトークンは 途中で返さずに 比べる</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-208', '観測できる 時間の差'],
        ['OWASP A04:2025', '暗号の失敗'],
        ['ASVS V11.2.4', '暗号の処理は 定数時間で 途中で打ち切らない'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={22}>
      <div style={{ marginTop: -60 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.1)}><Title size={50}>直した後のコードに 2 つの署名を送った</Title></Pop>
      <Pop d={at(0.2)}>
        <Card style={{ padding: '12px 30px' }}>
          <div><Mono size={34} color={C.dim}>最後だけ違う　</Mono><Mac mac={SO.quiz.lastWrong.mac} size={30} /></div>
          <div><Mono size={34} color={C.dim}>最初から違う　</Mono><Mac mac={SO.quiz.firstWrong.mac} size={30} /></div>
        </Card>
      </Pop>
      <Pop d={at(0.35)}><Title size={56}>比べた文字の数は？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.55)}><Card style={{ width: 700, height: 150, textAlign: 'center' }}><Label>A</Label><Title size={52}>同じ</Title></Card></Pop>
        <Pop d={at(0.67)}><Card style={{ width: 700, height: 150, textAlign: 'center' }}><Label>B</Label><Title size={46}>最後だけ違う方が多い</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  const rows: [string, number, number][] = [
    ['最後だけ違う', EX.quiz.lastWrong.ticks, SO.quiz.lastWrong.ticks],
    ['最初から違う', EX.quiz.firstWrong.ticks, SO.quiz.firstWrong.ticks],
  ];
  return (
    <Center gap={36}>
      <Title size={84} color={GREEN}>A　同じ</Title>
      <Pop d={at(0.15)}>
        <Card style={{ padding: '18px 40px' }}>
          <Label>比べた文字の数（記録）</Label>
          <div style={{ display: 'grid', gridTemplateColumns: '360px 300px 300px', rowGap: 10, fontFamily: sans, fontWeight: 900, fontSize: 44 }}>
            <span />
            <span style={{ color: C.red }}>直す前</span>
            <span style={{ color: GREEN }}>直した後</span>
            {rows.flatMap(([k, a, b]) => [
              <span key={k} style={{ color: C.text }}>{k}</span>,
              <span key={k + 'a'} style={{ color: C.red, fontFamily: mono }}>{a}</span>,
              <span key={k + 'b'} style={{ color: GREEN, fontFamily: mono }}>{b}</span>,
            ])}
          </div>
        </Card>
      </Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="合言葉の門番" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab55_timing_compare" />,
  code: Code,
  msg: Msg,
  row0: Row0,
  row1: Row1,
  result: Result,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  cve: Cve,
  cve2: Cve2,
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
  outro: () => <OutroCard lab="lab55_timing_compare" at={useAt()} />,
};
