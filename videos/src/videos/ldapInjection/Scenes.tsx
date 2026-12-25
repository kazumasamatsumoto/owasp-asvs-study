import { useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab80.json';

type Ask = { input: string; condition: string; answer: string };
const EX = REC.exercise;
const SO = REC.solution;
const PIN = EX.attack.found;
const COUNT = EX.attack.count;
/** 直す前の記録のうち、7 を聞いた回 */
const SEVEN = EX.attack.rows.find((r) => r.answer === 'います') as Ask;
/** 記録の入力から、聞いた桁（7・72 など）だけを取り出す */
const digitsOf = (r: Ask) => r.input.replace(/^.*doorPin=/, '').replace('*', '');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const answerColor = (a: string) => (a === 'います' ? C.red : C.dim);

/** 暗証番号の 4 つの箱。shown 桁まで見える */
const Pin: React.FC<{ shown: number; size?: number }> = ({ shown, size = 120 }) => (
  <div style={{ display: 'flex', gap: 18 }}>
    {[...PIN].map((c, i) => (
      <div key={i} style={{ width: size, height: size * 1.2, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050507', border: `5px solid ${i < shown ? C.red : C.dim}`, borderRadius: 18, fontFamily: mono, fontWeight: 800, fontSize: size * 0.75, color: i < shown ? C.red : C.dim }}>
        {i < shown ? c : '?'}
      </div>
    ))}
  </div>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const shown = [0.5, 0.55, 0.6, 0.65].filter((d) => f >= at(d)).length;
  return (
    <Center gap={34}>
      <Row gap={40}>
        <Title size={48} color={C.dim}>返事は</Title>
        <Pop d={at(0.06)}><Card><Title size={56}>「います」</Title></Card></Pop>
        <Pop d={at(0.14)}><Card><Title size={56}>「いません」</Title></Card></Pop>
        <Title size={48} color={C.dim}>だけ</Title>
      </Row>
      <Arrow d={at(0.3)} down />
      <Pop d={at(0.34)}><Title size={50} color={C.gold}>🚪 社長の 扉の暗証番号</Title></Pop>
      <Pin shown={shown} />
      <Pop d={at(0.74)}><Sticker size={54}>{COUNT} 回で 全部読まれた</Sticker></Pop>
      <Title size={30} color={C.dim}>手元のテスト用アプリの記録（会社も社員も架空）</Title>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  const card = { width: 1300, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={38}>
      <Pop d={at(0.03)}><Card style={card}><Title size={50} color={C.dim}>4 桁の番号は 0000 〜 9999 の 10,000 通り</Title></Card></Pop>
      <Pop d={at(0.28)}><Card color={C.gold} style={card}><Title size={54} color={C.gold}>頭から 1 桁ずつ 聞けた → {COUNT} 回</Title></Card></Pop>
      <Row gap={70}>
        <Pop d={at(0.66)}><Title size={50}>🔍 使ったのは 社員を探す 入力欄だけ</Title></Pop>
        <Pop d={at(0.8)}><Sticker>CWE-90</Sticker></Pop>
      </Row>
    </Center>
  );
};

/** 受付に出す紙 */
const Paper: React.FC<{ children: React.ReactNode; add?: React.ReactNode }> = ({ children, add }) => (
  <div style={{ width: 760, boxSizing: 'border-box', background: '#f6f1e3', borderRadius: 12, padding: '34px 44px', boxShadow: '0 24px 60px #0008', fontFamily: sans, fontWeight: 900, fontSize: 46, lineHeight: 1.5, color: '#222' }}>
    {children}
    {add}
  </div>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={70}>
        <Pop d={at(0.12)}><Paper>ID が「社長」の人は<br />いますか？</Paper></Pop>
        <Arrow d={at(0.5)} />
        <Actor icon="🧑‍💼" name="受付の係" size={150} />
        <Pop d={at(0.56)}><Actor icon="📒" name="名簿" size={130} /></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={72} color={GREEN}>「います」</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={70}>
        <Paper add={<Pop d={at(0.42)}><div style={{ color: '#d3123c' }}>しかも 暗証番号が<br />7 で始まる人は</div></Pop>}>
          ID が「社長」で
        </Paper>
        <Actor icon="🕵️" name="ある人" size={150} />
      </Row>
      <Pop d={at(0.84)}><Title size={60} color={C.red}>いますか？</Title></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={60}>
        <Actor icon="🧑‍💼" name="受付の係" size={140} />
        <Pop d={at(0.1)}><Card><Label>📒 名簿の 社長の行</Label><Title size={50}>暗証番号 7 ＊ ＊ ＊</Title></Card></Pop>
        <Pop d={at(0.42)}><Title size={72} color={C.red}>「います」</Title></Pop>
      </Row>
      <Pop d={at(0.58)}><Title size={46} color={C.dim}>番号は ひとことも 言っていない</Title></Pop>
      <Pop d={at(0.76)}><Row gap={40}><Pin shown={1} size={100} /><Title size={52} color={C.red}>1 桁目が ばれた</Title></Row></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['📒 名簿', 'LDAP の ディレクトリ', 0.04],
    ['📝 紙に書いた 質問', '検索の 条件', 0.72],
    ['🧑‍💼 正直な 係の人', 'サーバー', 0.84],
  ];
  return (
    <Center gap={30}>
      {rows.map(([a, b, d], i) => (
        <Pop key={a} d={at(d)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1560 }}>
            <Card style={{ width: 640, boxSizing: 'border-box' }}><Title size={48}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1 }}>
              <Title size={48}>{b}</Title>
              {i === 0 ? <Title size={32} color={C.dim}>社員や ID を まとめて置く しくみ</Title> : null}
            </Card>
          </div>
        </Pop>
      ))}
    </Center>
  );
};

const code = (snippet: typeof K.CODE, fontSize: number, ...steps: [number[], number][]) => () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={snippet} maxLines={19} steps={[{ lines: [], at: 0 }, ...steps.map(([lines, d]) => ({ lines, at: at(d) }))]} fontSize={fontSize} width={1700} />
    </Center>
  );
};
const Code = code(K.CODE, 40, [[8], 0.2], [[9, 10, 11], 0.68]);
const Fix = code(K.FIX, 26, [[4], 0.14], [[15], 0.5]);

/** 条件の文。input の部分だけ色を変える */
const Condition: React.FC<{ r: Ask; input: string; color: string; size?: number }> = ({ r, input, color, size = 50 }) => {
  const [a, b] = r.condition.split(input);
  return (
    <span>
      <Mono size={size} color={C.dim}>{a}</Mono>
      <Mono size={size} color={color}>{input}</Mono>
      <Mono size={size} color={C.dim}>{b}</Mono>
    </span>
  );
};

const Inject = () => {
  const at = useAt();
  const box = { width: 1640, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={26}>
      <Pop d={at(0.03)}><Card color={C.gold} style={box}><Label>ID の欄に 入れる 文字</Label><Mono size={56} color={C.gold}>{SEVEN.input}</Mono></Card></Pop>
      <Arrow d={at(0.4)} down />
      <Pop d={at(0.42)}><Card color={C.red} style={box}><Label>名簿に届いた 条件（記録）</Label><Condition r={SEVEN} input={SEVEN.input} color={C.gold} /></Card></Pop>
      <Pop d={at(0.74)}><Title size={46} color={C.red}>ID が shacho で、しかも 番号が 7 で始まる人</Title></Pop>
      <Pop d={at(0.44)}><Title size={34} color={C.dim}>&amp; … 全部に合う　　* … 何でもよい</Title></Pop>
    </Center>
  );
};

/** 記録の 26 回を、桁ごとに 1 列で並べる */
const Attack = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const rows = EX.attack.rows as Ask[];
  // 読み上げに合わせて、桁ごとに順に出す（1 桁目・2 桁目・残り）
  const span: [number, number][] = [[0.1, 0.34], [0.42, 0.58], [0.66, 0.78], [0.78, 0.86]];
  return (
    <Center gap={26}>
      <Pop><Title size={44} color={C.red}>直す前（記録）　聞いた番号 と 返事</Title></Pop>
      {[1, 2, 3, 4].map((len) => {
        const group = rows.filter((r) => digitsOf(r).length === len);
        const [from, to] = span[len - 1];
        return (
          <div key={len} style={{ display: 'flex', alignItems: 'center', gap: 12, width: 1740 }}>
            <div style={{ width: 150, flexShrink: 0, fontFamily: sans, fontWeight: 900, fontSize: 34, color: C.dim }}>{len} 桁目</div>
            {group.map((r, i) => {
              const hit = r.answer === 'います';
              const d = at(from + ((to - from) * i) / Math.max(1, group.length - 1));
              return (
                <div key={r.input} style={{ width: 146, boxSizing: 'border-box', textAlign: 'center', padding: '12px 0', borderRadius: 14, background: hit ? `${C.red}33` : C.panel, border: `3px solid ${hit ? C.red : C.line}`, opacity: f >= d ? 1 : 0 }}>
                  <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 40, lineHeight: 1.2, color: hit ? C.gold : C.dim }}>{digitsOf(r)}</div>
                  <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 25, color: answerColor(r.answer) }}>{r.answer}</div>
                </div>
              );
            })}
          </div>
        );
      })}
      <Pop d={at(0.88)}><Title size={50} color={C.red}>{COUNT} 回目で {PIN} が そろった</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Mono size={64} color={C.gold}>CVE-2021-29156</Mono></Pop>
      <Pop d={at(0.18)}><Title size={60}>ForgeRock OpenAM</Title></Pop>
      <Pop d={at(0.56)}><Card color={C.fire}><Title size={48}>🔑 会社のログインを 1 か所に まとめる 製品</Title></Card></Pop>
      <Pop d={at(0.6)}><Title size={36} color={C.dim}>13.5.1 より 前の版</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  const w = { width: 560, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={40}>
      <Pop d={at(0.03)}><Title size={50} color={C.fn}>🔓 ログインの いらない 窓口</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.24)}><Card color={C.red} style={w}><Label>当たり</Label><Mono size={90} color={C.red}>200</Mono></Card></Pop>
        <Pop d={at(0.38)}><Card style={w}><Label>外れ</Label><Mono size={90} color={C.dim}>404</Mono></Card></Pop>
      </Row>
      <Pop d={at(0.64)}><Title size={54} color={C.red}>パスワードのハッシュを 1 文字ずつ</Title></Pop>
      <Pop d={at(0.72)}><Title size={34} color={C.dim}>ハッシュ … パスワードを 元に戻しにくい形に 変えたもの</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="7.5" sev="High" source="CVSS 3.1（NVD の評価）" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', '事前の権限 不要'], ['C:H', '情報漏えいの影響 大']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={60}>
        <div style={{ border: `6px dashed ${GREEN}`, borderRadius: 26, padding: 22 }}>
          <Paper>社長で しかも<br />暗証番号が 7 で始まる人</Paper>
        </div>
        <Pop d={at(0.32)}><Title size={56} color={GREEN}>丸ごと<br />1 つの「名前」</Title></Pop>
      </Row>
      <Pop d={at(0.78)}><Title size={60} color={GREEN}>そんな名前の人は「いません」</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const r = SO.attack.rows.find((x) => x.input === SEVEN.input) as Ask;
  const escaped = r.condition.slice('(&(uid='.length, -')(cn=*))'.length);
  return (
    <Center gap={34}>
      <Pop><Card color={GREEN} style={{ width: 1700, boxSizing: 'border-box', textAlign: 'center' }}><Label>直した後に 名簿に届いた 条件（記録）</Label><Condition r={r} input={escaped} color={GREEN} size={46} /></Card></Pop>
      <Pop d={at(0.2)}><Title size={38} color={C.dim}>かっこ ) ( → \29 \28　　星印 * → \2a</Title></Pop>
      <div style={{ display: 'flex', gap: 14 }}>
        {(SO.attack.rows as Ask[]).map((x, i) => (
          <Pop key={x.input} d={at(0.52 + i * 0.02)}>
            <div style={{ width: 150, boxSizing: 'border-box', textAlign: 'center', padding: '14px 0', borderRadius: 14, background: C.panel, border: `3px solid ${GREEN}` }}>
              <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 44, color: C.text }}>{digitsOf(x)}</div>
              <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 27, color: GREEN }}>{x.answer}</div>
            </div>
          </Pop>
        ))}
      </div>
      <Pop d={at(0.84)}><Title size={52} color={GREEN}>1 桁目も 分からない</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const card = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={44}>
      <Pop d={at(0.03)}>
        <Card color={GREEN} style={card}>
          <Label>🧰 ライブラリに 用意された 関数</Label>
          <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10 }}>
            <Mono size={44} color={GREEN}>Python  ldap3 の escape_filter_chars</Mono>
            <Mono size={44} color={GREEN}>PHP     ldap_escape</Mono>
          </div>
        </Card>
      </Pop>
      <Pop d={at(0.52)}><Card color={GREEN} style={card}><Label>📒 検索に使う アカウント</Label><Title size={52} color={GREEN}>暗証番号の 項目は 読めなくする</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.08)}><Title size={64} color={GREEN}>届いた文字を 条件に そのまま つながない</Title></Pop>
      <Pop d={at(0.46)}><Title size={60}>「います」「いません」も くり返せば 秘密を話す</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-90', 'LDAP インジェクション'],
        ['OWASP Top 10:2025 A05', 'インジェクション'],
        ['ASVS V1.2.6', 'LDAP インジェクションを 防ぐ'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  const w = { width: 600, height: 170, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={36}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.14)}><Card color={C.gold} style={{ width: 1100, boxSizing: 'border-box', textAlign: 'center' }}><Label>直す前のコードの ID の欄に</Label><Mono size={110} color={C.gold}>*</Mono></Card></Pop>
      <Pop d={at(0.54)}><Title size={50}>返事は？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.74)}><Card style={w}><Label>A</Label><Title size={50}>いません</Title></Card></Pop>
        <Pop d={at(0.87)}><Card style={w}><Label>B</Label><Title size={50}>います</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  const row = (label: string, r: Ask, color: string) => (
    <Card color={color} style={{ width: 1560, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 40 }}>
      <div style={{ width: 230, flexShrink: 0 }}><Title size={42}>{label}</Title></div>
      <div style={{ flex: 1 }}><Mono size={50} color={C.gold}>{r.condition}</Mono></div>
      <Title size={50} color={color}>{r.answer}</Title>
    </Card>
  );
  return (
    <Center gap={40}>
      <Title size={64} color={C.red}>B　います</Title>
      <Pop d={at(0.16)}>{row('直す前', EX.star, C.red)}</Pop>
      <Pop d={at(0.28)}><Title size={44} color={C.dim}>* は「何でもよい」→ 1 人でも いれば「います」</Title></Pop>
      <Pop d={at(0.6)}>{row('直した後', SO.star, GREEN)}</Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="正直すぎる受付の人" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab80_ldap_injection" />,
  code: Code,
  inject: Inject,
  attack: Attack,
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
  outro: () => <OutroCard lab="lab80_ldap_injection" at={useAt()} />,
};
