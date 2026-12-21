import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab56.json';

const EX = REC.exercise;
const SO = REC.solution;

/** ページを開いた結果（動いた・止めた・送られた） */
const Outcome: React.FC<{ r: { ran: unknown[]; blocked: unknown[]; sent: { to: string; card: string }[] }; at: (x: number) => number; from?: number }> = ({ r, at, from = 0.3 }) => {
  const items: [string, string, string][] = [
    ['動いたスクリプト', `${r.ran.length} 本`, r.ran.length ? C.text : C.dim],
    ['止めたスクリプト', `${r.blocked.length} 本`, r.blocked.length ? GREEN : C.dim],
    ['外へ送られた番号', r.sent.length ? `${r.sent[0].card} → ${r.sent[0].to}` : 'なし', r.sent.length ? C.red : GREEN],
  ];
  return (
    <Card style={{ width: 1600, padding: '18px 36px' }}>
      <Label>ページを開いた結果（記録）</Label>
      {items.map(([k, v, color], i) => (
        <Pop key={k} d={at(from + i * 0.12)}>
          <div style={{ display: 'flex', gap: 30, alignItems: 'baseline', fontFamily: sans, fontWeight: 900, fontSize: 42, margin: '6px 0' }}>
            <span style={{ width: 420, color: C.dim }}>{k}</span>
            <span style={{ color, fontFamily: mono, fontSize: 40 }}>{v}</span>
          </div>
        </Pop>
      ))}
    </Card>
  );
};

/** 長いコードを折り返して出す */
const Wrap: React.FC<{ children: string; size?: number; color?: string }> = ({ children, size = 30, color = C.text }) => (
  <div style={{ fontFamily: mono, fontSize: size, color, wordBreak: 'break-all', whiteSpace: 'pre-wrap', lineHeight: 1.4 }}>{children}</div>
);

const TagCard: React.FC<{ tag: string; color?: string; label: string; size?: number }> = ({ tag, color = C.line, label, size = 30 }) => (
  <Card color={color} style={{ width: 1700, padding: '14px 30px' }}>
    <Label color={color === C.line ? C.dim : color}>{label}</Label>
    <div style={{ wordBreak: 'break-all' }}><Mono size={size}>{tag}</Mono></div>
  </Card>
);

const Hook = () => {
  const at = useAt();
  const s = EX.tampered.sent[0];
  return (
    <Center gap={30}>
      <Pop><TagCard label="支払いのページ（1 行も変えていない）" tag={EX.tag} /></Pop>
      <Pop d={at(0.25)}>
        <Card color={C.red} style={{ width: 1700, padding: '14px 30px' }}>
          <Label color={C.red}>CDN の中身に 足された 1 行（記録）</Label>
          <Wrap size={28} color={C.red}>{REC.added.trim()}</Wrap>
        </Card>
      </Pop>
      <Pop d={at(0.55)}><Title size={62} color={C.red}>{`💳 ${s.card} → ${s.to}`}</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={84}>外から読み込むスクリプト</Title>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop d={at(0.2)}><Card style={{ width: 640, textAlign: 'center' }}><Title size={46}>よそが配る 中身</Title><Title size={34} color={C.dim}>CDN・広告・解析タグ</Title></Card></Pop>
        <Arrow d={at(0.35)} />
        <Pop d={at(0.4)}><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><Title size={46} color={C.red}>自分のページとして 動く</Title><Title size={34} color={C.dim}>入力も Cookie も 見える</Title></Card></Pop>
      </div>
      <Pop d={at(0.65)}><Sticker>CWE-829</Sticker></Pop>
    </Center>
  );
};

const poster: React.CSSProperties = { background: '#fffbeb', borderRadius: 10, padding: '26px 40px', boxShadow: '0 24px 60px #0008', fontFamily: sans, color: '#1c1917', fontWeight: 900, fontSize: 46, width: 620, textAlign: 'center', lineHeight: 1.5 };

const Poster: React.FC<{ bad?: boolean; d: number }> = ({ bad, d }) => (
  <Pop d={d}>
    <div style={poster}>
      <div>年末セール</div>
      <div style={{ fontSize: 36, color: '#57534e' }}>全品 1 割引き</div>
      {bad && <div style={{ fontSize: 36, color: '#dc2626', marginTop: 10 }}>お支払いは こちらの口座へ<br />XX 銀行 1234567</div>}
    </div>
  </Pop>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Actor icon="🖨️" name="印刷屋" />
        <Arrow d={at(0.1)} />
        <Poster d={at(0.15)} />
        <Arrow d={at(0.35)} />
        <Actor icon="🏪" name="お店の壁（見ずに貼る）" d={at(0.4)} />
      </div>
      <Pop d={at(0.65)}><Title size={50}>🙂 お客さん「お店のお知らせだ」</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Actor icon="🖨️" name="印刷屋（持ち主が 変わった）" />
        <Arrow d={at(0.15)} />
        <Poster bad d={at(0.3)} />
      </div>
      <Pop d={at(0.6)}><Title size={50} color={C.red}>1 行 足されていた</Title></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Actor icon="🏪" name="お店（見ずに貼る）" />
        <Poster bad d={at(0.1)} />
        <Actor icon="🙂" name="お客さん" d={at(0.4)} />
      </div>
      <Pop d={at(0.55)}><Title size={50} color={C.red}>お店の言葉として 信じてしまう</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🏪 お店の壁', '支払いのページ', 'カード番号の欄がある'],
    ['🖨️ 印刷屋', 'CDN', 'cdn.example.net'],
    ['📜 ポスター', '読み込むスクリプト', 'ページの中で お店と同じ力で動く'],
  ];
  return (
    <Center gap={28}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.2, 0.4][i])}>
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
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.25) }, { lines: [10, 11], at: at(0.5) }]} fontSize={34} width={1820} maxLines={10} />
    </Center>
  );
};

const JsCard: React.FC<{ label: string; body: string; added?: string; color?: string }> = ({ label, body, added, color = C.line }) => (
  <Card color={color} style={{ width: 1700, padding: '14px 30px' }}>
    <Label color={color === C.line ? C.dim : color}>{label}</Label>
    <Wrap>{body.trim()}</Wrap>
    {added && <div style={{ marginTop: 10 }}><Wrap color={C.red}>{added.trim()}</Wrap></div>}
  </Card>
);

const Orig = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><JsCard label={`CDN の中身（いつもの） ${REC.url}`} body={REC.original} /></Pop>
      <Pop d={at(0.2)}><Outcome r={EX.original} at={at} /></Pop>
    </Center>
  );
};

const Tamper = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={36} color={C.dim}>{`同じ URL：${REC.url}`}</Mono></Pop>
      <Pop d={at(0.1)}><JsCard label="CDN の中身（差し替わった後）" body={REC.original} added={REC.added} color={C.red} /></Pop>
      <Pop d={at(0.5)}><Title size={50} color={C.red}>送信のとき カード番号を evil.example へ</Title></Pop>
    </Center>
  );
};

const Sent = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><TagCard label="直す前のページ（同じ script の行）" tag={EX.tag} /></Pop>
      <Pop d={at(0.15)}><Outcome r={EX.tampered} at={at} /></Pop>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop><Card style={{ textAlign: 'center', width: 620 }}><Title size={46}>お店のコード</Title><Title size={36} color={GREEN}>変わっていない</Title></Card></Pop>
        <Pop d={at(0.25)}><Card color={C.red} style={{ textAlign: 'center', width: 620 }}><Title size={46}>CDN の中身</Title><Title size={36} color={C.red}>変わった</Title></Card></Pop>
      </div>
      <Pop d={at(0.55)}><Title size={50} color={C.gold}>コードを見直しても 見つからない</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2024-38526</Mono></Pop>
      <Pop d={at(0.12)}><Title size={110}>pdoc</Title></Pop>
      <Pop d={at(0.25)}><Title size={50} color={C.fn}>Python の API ドキュメント生成ツール（14.5.1 より前）</Title></Pop>
      <Pop d={at(0.5)}><Mono size={36} color={C.dim}>{'<script src="https://polyfill.io/v3/polyfill.min.js?features=es6"></script>'}</Mono></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
        <Pop><Card style={{ textAlign: 'center', width: 560 }}><Title size={44}>polyfill.io の CDN</Title><Title size={32} color={C.dim}>売られた</Title></Card></Pop>
        <Arrow d={at(0.15)} />
        <Pop d={at(0.2)}><Card color={C.red} style={{ textAlign: 'center', width: 640 }}><Title size={44} color={C.red}>悪意のあるコードを</Title><Title size={44} color={C.red}>配るように</Title></Card></Pop>
      </div>
      <Pop d={at(0.55)}>
        <Card color={GREEN} style={{ padding: '18px 34px' }}>
          <Label color={GREEN}>直した版（PR #703）：読み込みを 消した</Label>
          <Mono size={30} color={C.red}>{'- <script src="https://polyfill.io/v3/polyfill.min.js?features=es6"></script>'}</Mono>
        </Card>
      </Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="7.2" sev="High" source="NVD に載った CVSS 3.1" at={at} chips={[['PR:N', 'ログイン不要'], ['S:C', 'ページを見る人に 及ぶ'], ['C:L / A:L', '情報・動き に影響']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <div style={{ textAlign: 'center' }}><Label>控えた見本</Label><Poster d={0} /></div>
        <Pop d={at(0.2)}><Title size={80} color={C.red}>≠</Title></Pop>
        <div style={{ textAlign: 'center' }}><Label color={C.red}>届いたもの</Label><Poster bad d={at(0.15)} /></div>
      </div>
      <Pop d={at(0.5)}><Title size={54} color={GREEN}>🏪 1 文字でも違えば 貼らない</Title></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [4, 5], at: 0 }, { lines: [12, 13], at: at(0.45) }, { lines: [14], at: at(0.75) }]} fontSize={28} width={1840} maxLines={13} />
    </Center>
  );
};

const Print: React.FC<{ label: string; v: string; color: string }> = ({ label, v, color }) => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'baseline' }}>
    <span style={{ width: 300, fontFamily: sans, fontWeight: 900, fontSize: 34, color: C.dim }}>{label}</span>
    <Mono size={28} color={color}>{v}</Mono>
  </div>
);

const FixRec = () => {
  const at = useAt();
  const b = SO.tampered.blocked[0];
  return (
    <Center gap={26}>
      <Pop>
        <Card color={GREEN} style={{ width: 1700, padding: '14px 30px' }}>
          <Label color={GREEN}>直した後のページ × 差し替わった中身（記録）</Label>
          <Print label="ページの指紋" v={b.want} color={GREEN} />
          <Print label="届いた中身の指紋" v={b.got} color={C.red} />
        </Card>
      </Pop>
      <Pop d={at(0.25)}><Outcome r={SO.tampered} at={at} from={0.3} /></Pop>
      <Pop d={at(0.7)}><Title size={40} color={C.dim}>{`いつもの中身なら：動いた ${SO.original.ran.length} 本・止めた ${SO.original.blocked.length} 本`}</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🏠 部品は 自分のサーバーから配る', 'Angular：npm で入れて ビルドに含める', 0.04],
    ['🧾 CSP で 読み込める先を絞る', "script-src 'self'", 0.45],
    ['🧹 要らない読み込みは 消す', 'pdoc の直し方と同じ', 0.7],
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
      <Pop d={at(0.08)}><Title size={66} color={C.red}>よそが配るスクリプトも 自分のページとして動く</Title></Pop>
      <Pop d={at(0.45)}><Title size={62} color={GREEN}>外から読み込むなら 指紋で中身を確かめる</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-829', '信頼できない所の 機能を取り込む'],
        ['OWASP A08:2025', 'ソフトウェアとデータの 完全性の失敗'],
        ['ASVS V3.6.1', '外に置いた資産は SRI で 中身を確かめる'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <div style={{ marginTop: -60 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.1)}><Title size={50}>直した後のページのまま</Title></Pop>
      <Pop d={at(0.2)}><Title size={50}>部品の作者が 正しい直しで 中身を 1 文字だけ変えた</Title></Pop>
      <Pop d={at(0.35)}><Title size={56}>ページの部品は？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.55)}><Card style={{ width: 600, height: 150, textAlign: 'center' }}><Label>A</Label><Title size={52}>動く</Title></Card></Pop>
        <Pop d={at(0.67)}><Card style={{ width: 600, height: 150, textAlign: 'center' }}><Label>B</Label><Title size={52}>動かない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={84} color={GREEN}>B　動かない</Title>
      <Pop d={at(0.15)}>
        <Card style={{ width: 1700, padding: '18px 34px' }}>
          <Label>1 行足しただけで 指紋は全部変わった（記録）</Label>
          <Print label="いつもの中身" v={REC.prints.original} color={C.text} />
          <Print label="1 行足した中身" v={REC.prints.tampered} color={C.red} />
        </Card>
      </Pop>
      <Pop d={at(0.6)}><Title size={46} color={C.gold}>版を上げるときは 指紋も取り直す</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="印刷屋のポスター" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab56_script_integrity" />,
  code: Code,
  orig: Orig,
  tamper: Tamper,
  sent: Sent,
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
  outro: () => <OutroCard lab="lab56_script_integrity" at={useAt()} />,
};
