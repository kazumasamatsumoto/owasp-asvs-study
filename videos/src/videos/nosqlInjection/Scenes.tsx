import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab51.json';

const EX = REC.exercise;
const SO = REC.solution;
type Rec = { sent: string; query: string | null; response: { status: number; order?: Record<string, string> } };

/** 送った JSON。演算子（{"$...": ...}）のところだけ赤くする */
const Json: React.FC<{ text: string; size?: number; width?: number }> = ({ text, size = 40, width }) => {
  const parts = text.split(/(\{"\$[a-z]+": "[^"]*"\})/);
  return (
    <Card style={{ padding: '20px 32px', width }}>
      {parts.map((p, i) => (
        <Mono key={i} size={size} color={p.startsWith('{"$') ? C.red : GREEN}>{p}</Mono>
      ))}
    </Card>
  );
};

/** 返事。注文が返れば中身を並べる */
const Resp: React.FC<{ r: Rec['response']; width?: number; size?: number; bad?: boolean; title?: string }> = ({ r, width = 820, size = 34, bad, title = '🖥️ 返事（記録）' }) => {
  const ok = r.status === 200;
  const color = ok ? (bad ? C.red : GREEN) : GREEN;
  return (
    <Card color={color} style={{ width, padding: '22px 30px' }}>
      <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 34, color: C.text, marginBottom: 10 }}>
        {title} <span style={{ fontFamily: mono, color: ok ? (bad ? C.red : GREEN) : C.gold }}>{r.status}</span>
      </div>
      {ok && r.order
        ? (['order_no', 'name', 'address', 'phone'] as const).map((k) => (
            <div key={k} style={{ display: 'flex', gap: 18, borderTop: `2px solid ${C.line}`, padding: '8px 0' }}>
              <Mono size={size * 0.8} color={C.fn}>{k}</Mono>
              <Mono size={size} color={bad && (k === 'address' || k === 'phone' || k === 'name') ? C.red : C.text}>{r.order![k]}</Mono>
            </div>
          ))
        : <Title size={size + 6} color={C.dim}>{r.status === 400 ? '断った（検索しない）' : '見つからない'}</Title>}
    </Card>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><div><Label>送った JSON（手元のテスト用アプリ）</Label><Json text={EX.ne.sent} size={44} /></div></Pop>
      <Arrow down d={at(0.3)} />
      <Pop d={at(0.35)}><Resp r={EX.ne.response} bad width={1100} size={38} title="🖥️ 電話番号を知らない注文が返った（記録）" /></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={104}>NoSQL インジェクション</Title>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop d={at(0.3)}><Card color={C.red} style={{ width: 600, textAlign: 'center' }}><Mono size={52} color={C.red}>{'{"$ne": ""}'}</Mono><Title size={36} color={C.dim}>届いた値</Title></Card></Pop>
        <Arrow d={at(0.45)} />
        <Pop d={at(0.5)}><Card color={C.red} style={{ width: 640, textAlign: 'center' }}><Title size={54}>検索の条件 として読む</Title><Title size={36} color={C.dim}>「空でなければ いい」</Title></Card></Pop>
      </div>
      <Pop d={at(0.75)}><Sticker>CWE-943</Sticker></Pop>
    </Center>
  );
};

const paper: React.CSSProperties = { background: '#fffbeb', borderRadius: 14, padding: '30px 44px', boxShadow: '0 24px 60px #0008', fontFamily: sans, color: '#1c1917', fontWeight: 900 };
const row: React.CSSProperties = { fontSize: 44, borderTop: '3px solid #d6d3d1', padding: '16px 0', display: 'flex', gap: 20 };

/** 受け取りの紙 */
const Slip: React.FC<{ evil?: boolean; d?: number; width?: number }> = ({ evil, d = 0, width = 900 }) => (
  <div style={{ ...paper, width }}>
    <div style={{ fontSize: 44, marginBottom: 10 }}>📝 受け取りの紙</div>
    <div style={row}><span style={{ color: '#78716c', width: 220 }}>注文番号</span><span>A-1001</span></div>
    <div style={row}>
      <span style={{ color: '#78716c', width: 220 }}>電話番号</span>
      {evil ? <Pop d={d} style={{ transformOrigin: 'left' }}><span style={{ color: '#b91c1c' }}>空でなければ なんでもいい</span></Pop> : <span>090-0000-1111</span>}
    </div>
  </div>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Actor icon="🙋" name="お客さん" />
      <Pop d={at(0.15)}><Slip /></Pop>
      <Arrow d={at(0.4)} />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <Actor icon="🧑‍💼" name="係" d={at(0.42)} />
        <Pop d={at(0.6)}><Title size={50}>📒 台帳と照らす</Title></Pop>
        <Pop d={at(0.75)}><Title size={50} color={GREEN}>合えば 📦</Title></Pop>
      </div>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Actor icon="🕵️" name="ある人" />
      <Pop d={at(0.12)}><Slip evil d={at(0.5)} width={1000} /></Pop>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><div style={{ ...paper, width: 820 }}>
        <div style={{ fontSize: 44, marginBottom: 10 }}>📒 台帳</div>
        <div style={row}><span>A-1001</span><span style={{ color: '#78716c' }}>090-0000-1111</span></div>
        <Pop d={at(0.3)}><div style={{ ...row, color: '#15803d' }}>→ 電話番号は 空ではない ✔</div></Pop>
      </div></Pop>
      <Arrow d={at(0.5)} />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <Actor icon="🧑‍💼" name="係" d={at(0.52)} />
        <Pop d={at(0.62)}><Card color={C.red}><Title size={44} color={C.red}>条件に 合っている</Title></Card></Pop>
        <Pop d={at(0.78)}><Title size={60}>📦 → 🕵️</Title></Pop>
      </div>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🧑‍💼 係', 'サーバー', '届いた値で 検索する'],
    ['📒 台帳', 'データベース', 'MongoDB など（NoSQL）'],
    ['「空でなければ」', '{"$ne": ""}', '$ne = 等しくない'],
    ['📝 紙の欄', 'JSON の値', '文字のかわりに 条件を書ける'],
  ];
  return (
    <Center gap={24}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.15, 0.32, 0.6][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 500, padding: '24px 28px' }}><Title size={46}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '12px 28px', textAlign: 'center' }}>
              {b.startsWith('{') ? <Mono size={46} color={C.red}>{b}</Mono> : <Title size={46}>{b}</Title>}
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
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.3) }]} fontSize={36} width={1760} maxLines={7} />
    </Center>
  );
};

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><div><Label>送った JSON（自分の注文）</Label><Json text={EX.normal.sent} /></div></Pop>
      <Arrow down d={at(0.3)} />
      <Pop d={at(0.35)}><Resp r={EX.normal.response} width={1000} /></Pop>
    </Center>
  );
};

const Ne = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Pop><div><Label>送った JSON</Label><Json text={EX.ne.sent} size={40} /></div></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Pop d={at(0.25)}><Card color={C.gold} style={{ width: 860 }}>
          <Title size={34}>🔎 検索に届いた条件（記録）</Title>
          <div style={{ marginTop: 12 }}><Mono size={24} color={C.gold}>{EX.ne.query}</Mono></div>
          <div style={{ marginTop: 14 }}><Title size={38} color={C.red}>＝ 電話番号が 空でない</Title></div>
        </Card></Pop>
        <Arrow d={at(0.5)} />
        <Pop d={at(0.55)}><Resp r={EX.ne.response} bad width={780} size={32} /></Pop>
      </div>
    </Center>
  );
};

const Regex = () => {
  const at = useAt();
  const g = EX.guess;
  const steps = g.steps;
  return (
    <Center gap={20}>
      <Pop><Label>{`A-1002 の電話番号を、{"$regex": "^…"} で先頭から当てる（記録）`}</Label></Pop>
      <Card style={{ width: 1500, padding: '18px 34px' }}>
        {steps.map((s, i) => (
          <Pop key={s.pattern} d={at(0.06 + 0.045 * i)} style={{ transformOrigin: 'left' }}>
            <div style={{ display: 'flex', gap: 30, padding: '1px 0', alignItems: 'baseline' }}>
              <Mono size={28} color={C.dim}>{`${String(s.tries).padStart(2, ' ')} 回目`}</Mono>
              <Mono size={30} color={C.red}>{`{"$regex": "${s.pattern}"}`}</Mono>
              <Mono size={30} color={GREEN}>→ 200 見えた</Mono>
            </div>
          </Pop>
        ))}
      </Card>
      <Pop d={at(0.65)}><Title size={52} color={C.red}>{`${g.tries} 回で ${g.phone.length} 桁が分かった：${g.phone}`}</Title></Pop>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop><Card style={{ width: 760, textAlign: 'center' }}><Title size={44}>SQL インジェクション</Title><Mono size={44} color={C.red}>' OR '1'='1</Mono><Title size={34} color={C.dim}>記号で 条件を足す</Title></Card></Pop>
        <Pop d={at(0.25)}><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><Title size={44}>NoSQL インジェクション</Title><Mono size={44} color={C.red}>{'{"$ne": ""}'}</Mono><Title size={34} color={C.dim}>JSON の形で 条件を入れる</Title></Card></Pop>
      </div>
      <Pop d={at(0.6)}><Title size={52} color={C.gold}>記号の置き換えだけでは 防げない</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2021-22911</Mono></Pop>
      <Pop d={at(0.15)}><Title size={140}>Rocket.Chat</Title></Pop>
      <Pop d={at(0.35)}><Title size={50} color={C.fn}>server 3.11 ・ 3.12 ・ 3.13</Title></Pop>
      <Pop d={at(0.55)}><Title size={42} color={C.dim}>ログインなしの NoSQL インジェクション → コード実行につながりうる（NVD）</Title></Pop>
    </Center>
  );
};
const Cvss = () => {
  const at = useAt();
  return <CvssCard score="9.8" sev="Critical" source="NVD CVSS 3.1" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログイン不要'], ['UI:N', '相手の操作不要']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Actor icon="🧑‍💼" name="係" />
      <Pop d={at(0.12)}><div style={{ ...paper, width: 900 }}>
        <div style={{ fontSize: 44, marginBottom: 10 }}>📝 電話番号の欄</div>
        <div style={{ ...row, color: '#15803d' }}>090-0000-1111 … 番号の形 ✔ 照らす</div>
        <Pop d={at(0.45)}><div style={{ ...row, color: '#b91c1c' }}>空でなければ … ✘ 照らす前に断る</div></Pop>
      </div></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.2) }, { lines: [10], at: at(0.55) }]} fontSize={30} width={1760} maxLines={10} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const box = (title: string, r: Rec, d: number) => (
    <Pop d={d}><Card color={GREEN} style={{ width: 830, height: 330 }}>
      <Title size={38}>{title}</Title>
      <div style={{ margin: '10px 0 14px' }}><Mono size={24} color={C.dim}>{r.sent}</Mono></div>
      <Resp r={r.response} width={760} size={32} title={`検索に届いた条件: ${r.query ?? 'なし'} ・ 返事`} />
    </Card></Pop>
  );
  return (
    <Center gap={30}>
      <Pop><Label color={GREEN}>直した後（記録）</Label></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        {box('😈 $ne', SO.ne, at(0.03))}
        {box('😈 $regex', SO.regex1, at(0.25))}
      </div>
      <Pop d={at(0.6)}><Title size={48} color={GREEN}>{`1 文字ずつ当てる手：${SO.guess.tries} 回試して ${SO.guess.phone.length} 桁（1 桁目から進まない）`}</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['📐 入力の形を スキーマで決める', '注文番号も電話番号も 文字列だけ', 0.08],
    ['🧹 $ で始まるキーを 取り除く', '演算子を 検索に入れさせない', 0.32],
    ['🔒 返す項目を絞る ・ 回数を制限する', '1 文字ずつ当てる手を 遅らせる', 0.58],
  ];
  return (
    <Center gap={30}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1400, textAlign: 'center' }}><Title size={54}>{a}</Title><Title size={36} color={C.dim}>{b}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={72} color={C.red}>JSON は 値の欄に 条件を書ける</Title></Pop>
      <Pop d={at(0.4)}><Title size={72} color={GREEN}>文字列か 確かめてから 検索に使う</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-943', 'データの検索の命令を 無害にしない'],
        ['OWASP A05:2025', 'インジェクション'],
        ['ASVS V1.2.4', 'データベースの検索を インジェクションから守る'],
        ['ASVS V2.2.1', '入力を 決めた形で確かめる'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Sticker>QUIZ</Sticker>
      <Pop d={at(0.1)}><Title size={56}>直した後のコードに これを送ったら？</Title></Pop>
      <Pop d={at(0.25)}><Json text={SO.literal.sent} size={48} /></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.5)}><Card style={{ width: 720, height: 200, textAlign: 'center' }}><Label>A</Label><Title size={48}>鈴木さんの注文が見える</Title></Card></Pop>
        <Pop d={at(0.62)}><Card style={{ width: 720, height: 200, textAlign: 'center' }}><Label>B</Label><Title size={48}>見つからない（404）</Title></Card></Pop>
      </div>
    </Center>
  );
};
const Answer = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={84} color={GREEN}>B　見つからない</Title>
      <Pop d={at(0.1)}><Card color={C.gold} style={{ width: 1300 }}><Title size={36}>🔎 検索に届いた条件（直した後・記録）</Title><div style={{ marginTop: 10 }}><Mono size={40} color={C.gold}>{SO.literal.query}</Mono></div><div style={{ marginTop: 10 }}><Mono size={40}>{`→ ${SO.literal.response.status}`}</Mono></div></Card></Pop>
      <Pop d={at(0.45)}><Title size={50} color={C.gold}>文字列は 条件ではなく ただの文字</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="荷物の受け取り窓口" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab51_nosql_injection" />,
  code: Code,
  normal: Normal,
  ne: Ne,
  regex: Regex,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  cve: Cve,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab51_nosql_injection" at={useAt()} />,
};
