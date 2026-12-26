import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab116.json';

const BAD = REC.exercise;
const OK = REC.solution;
const HALF = REC.halfway;
const INK = '#222';
type Item = { title: string; text: string };

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const Stack: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 24 }) => <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;
const Say: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = '#cbd5e1' }) => (
  <div style={{ background: '#fff', border: `6px solid ${color}`, borderRadius: 26, padding: '12px 30px', fontFamily: sans, fontWeight: 900, fontSize: 40, color: INK, whiteSpace: 'nowrap' }}>{children}</div>
);

/** 抜粋の中の「○○さんは△△」に色を付ける */
const Mark: React.FC<{ text: string }> = ({ text }) => {
  const m = text.match(/^(.*?)([^。]+さんは[^。]+?)(へ異動.*)$/);
  return m ? <>…{m[1]}<span style={{ background: '#fecaca', color: '#b91c1c', padding: '0 6px' }}>{m[2]}</span>{m[3]}</> : <>{text}{text.endsWith('。') ? '' : '…'}</>;
};
/** 社内検索の画面。count と items は記録した返事 */
const Search: React.FC<{ word: string; count: number; items: Item[]; d?: number; step?: number; w?: number; size?: number; bad?: boolean }> = ({ word, count, items, d = 0, step = 5, w = 1300, size = 34, bad }) => (
  <div style={{ background: '#fff', borderRadius: 26, width: w, overflow: 'hidden', border: `6px solid ${bad ? '#ef4444' : '#cbd5e1'}`, boxShadow: '0 18px 50px #0009', boxSizing: 'border-box', fontFamily: sans, fontWeight: 900, color: INK }}>
    <div style={{ background: '#e2e8f0', padding: '12px 28px', display: 'flex', alignItems: 'center', gap: 24, fontSize: 30, whiteSpace: 'nowrap' }}>
      🏢 社内検索
      <div style={{ flex: 1, background: '#fff', border: '3px solid #94a3b8', borderRadius: 999, padding: '4px 26px', fontSize: 34 }}>🔍 {word}</div>
      <Pop d={d}><span style={{ fontSize: 34 }}>{count} 件</span></Pop>
    </div>
    <div style={{ padding: '14px 28px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      {items.map((i, k) => (
        <Pop key={i.title} d={d + k * step}><div style={{ fontSize: size, lineHeight: 1.35, whiteSpace: 'nowrap' }}><span style={{ color: '#1d4ed8', fontSize: size * 0.85 }}>{i.title}</span><br /><Mark text={i.text} /></div></Pop>
      ))}
    </div>
  </div>
);
/** 文書を開いて、断られた画面 */
const Denied: React.FC<{ d?: number; w?: number }> = ({ d = 0, w = 760 }) => (
  <div style={{ background: '#fff', borderRadius: 26, width: w, overflow: 'hidden', border: '6px solid #cbd5e1', boxSizing: 'border-box', fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center' }}>
    <div style={{ background: '#e2e8f0', padding: '12px 0', fontSize: 34 }}>📄 {BAD.search.items[1].title}（人事部）</div>
    <div style={{ minHeight: 170, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}><Pop d={d}><div style={{ fontSize: 44, color: '#b91c1c' }}>🔒 {BAD.open.message}</div></Pop></div>
  </div>
);
const Book: React.FC<{ children: React.ReactNode; color: string }> = ({ children, color }) => (
  <div style={{ width: 96, height: 170, background: color, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50, border: '4px solid #0005', boxSizing: 'border-box' }}>{children}</div>
);
const Shelf: React.FC<{ locked?: boolean }> = ({ locked }) => (
  <div style={{ width: 620, borderBottom: '18px solid #92603a', display: 'flex', justifyContent: 'center', gap: 14, position: 'relative' }}>
    {(locked ? ['#7f1d1d', '#991b1b', '#7f1d1d', '#991b1b'] : ['#1d4ed8', '#15803d', '#a16207', '#0e7490']).map((c, k) => <Book key={k} color={c}>{''}</Book>)}
    {locked ? <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 110 }}>🔒</div> : null}
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Search word="異動" count={BAD.search.count} items={BAD.search.items.slice(1, 5)} d={at(0.2)} step={6} bad /></Pop>
      <Pop d={at(0.42)}><Title size={64} color={C.red}>{BAD.readable} 人の 異動先が、全部 出た</Title></Pop>
      <Pop d={at(0.66)}><Title size={44} color={C.gold}>本人にも、まだ 伝えていない</Title></Pop>
      <Note>手元の テスト用アプリの 記録。{BAD.search.count} 件の うち 4 件（会社も 人も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Pop><Stack><Title size={44}>文書を 開く</Title><Denied d={at(0.2)} /></Stack></Pop>
        <Pop d={at(0.56)}><Stack><Title size={44}>検索する</Title><Search word="異動" count={BAD.search.count} items={BAD.search.items.slice(1, 3)} w={860} size={30} d={at(0.6)} bad /></Stack></Pop>
      </Row>
      <Pop d={at(0.8)}><Sticker>CWE-612</Sticker></Pop>
    </Center>
  );
};

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={100}>
        <Pop><Stack><Shelf /><Title size={42}>だれでも 読める棚</Title></Stack></Pop>
        <Pop d={at(0.1)}><Stack><Shelf locked /><Title size={42} color={C.red}>鍵のかかった棚</Title></Stack></Pop>
      </Row>
      <Pop d={at(0.62)}><Row gap={30}><Title size={42}>🙋 借りたいです</Title><Title size={60} color={C.fire}>→</Title><Say color="#ef4444">「お貸しできません」</Say></Row></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={36}>
        <Pop><Card color={C.gold} style={col(560, 260)}><Title size={80}>📚 🔒📕</Title><Title size={38}>全部の 本を 先に 読む</Title></Card></Pop>
        <Go d={at(0.2)} />
        <Pop d={at(0.24)}><Card color={C.gold} style={col(560, 260)}><Title size={80}>🗂️</Title><Title size={38}>探すための メモ</Title></Card></Pop>
      </Row>
      <Pop d={at(0.38)}><Title size={42} color={C.red}>鍵の棚の 本も、メモに 入っている</Title></Pop>
      <Pop d={at(0.52)}><Row gap={30}><Title size={42}>🙋 太郎さん</Title><Say>「花子さんのこと、どこかに 載ってる？」</Say></Row></Pop>
      <Pop d={at(0.8)}><Row gap={30}><Title size={42}>💁 案内係</Title><Say color="#ef4444">「はい、読みますね。花子さんは…」</Say></Row></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={40}><Card style={box(620)}><Title size={46}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(760)}><Title size={46}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={34}>
      {row('案内係の メモ', '検索の 索引', 0)}
      {row('読み上げた 行', '結果に 出る 抜粋', at(0.16))}
      {row('鍵のかかった 棚', '権限が 要る 文書', at(0.3))}
      <Pop d={at(0.66)}><Title size={64} color={C.red}>CWE-612</Title></Pop>
      <Pop d={at(0.7)}><Title size={36} color={C.dim}>機密の 文書が 入った 索引に、見てよい人の 確認が 無い</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.12) }, { lines: [8], at: at(0.42) }, { lines: [7], at: at(0.7) }]} fontSize={34} width={1740} />
      <Pop d={at(0.15)}><Title size={40} color={C.gold}>7　会社の 文書 全部から、探す</Title></Pop>
      <Pop d={at(0.45)}><Title size={40} color={C.gold}>8　題と、前後の 文を 並べる</Title></Pop>
      <Pop d={at(0.74)}><Title size={46} color={C.red}>user（探している人）を、一度も 見ていない</Title></Pop>
    </Center>
  );
};
const Open = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Pop><Card style={col(460, 270)}><Title size={100}>🧑‍💼</Title><Title size={44}>太郎さん（営業部）</Title></Card></Pop>
        <Go d={at(0.24)} />
        <Pop d={at(0.26)}><Denied d={at(0.5)} /></Pop>
      </Row>
      <Pop d={at(0.54)}><Mono size={38} color={C.dim}>GET /doc?id=101　→　{BAD.open.status}</Mono></Pop>
      <Pop d={at(0.72)}><Title size={46} color={GREEN}>✅ ここの 確認は、正しく 動いている</Title></Pop>
    </Center>
  );
};
const Peek = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Search word="異動" count={BAD.search.count} items={BAD.search.items.slice(0, 5)} d={at(0.2)} step={5} size={31} bad /></Pop>
      <Pop d={at(0.62)}><Title size={46} color={C.red}>開けないはずの 文書の 中身が、抜粋に 並んだ</Title></Pop>
      <Note>結果 {BAD.search.count} 件の うち、上の {5} 件（直す前の コードを 動かした 記録）</Note>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Card color={C.red} style={{ ...box(1400), padding: '24px 30px' }}><Title size={42}>抜粋から 読めた 異動先</Title><Title size={110} color={C.red}>{BAD.readable} 人 ／ {REC.people} 人</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.42)}><Card color={C.gold} style={col(680, 200)}><Title size={40} color={C.dim}>使ったもの</Title><Title size={46}>🔍 いつもの 検索の 欄</Title></Card></Pop>
        <Pop d={at(0.7)}><Card color={C.gold} style={col(680, 200)}><Title size={40} color={C.dim}>開いた 文書</Title><Title size={60}>0 件</Title></Card></Pop>
      </Row>
    </Center>
  );
};

const OpenSearch = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50} color={C.gold}>CVE-2022-41918（2022 年 11 月 NVD に 登録）</Title>
      <Pop d={at(0.03)}><Card color={C.fire} style={box(1500)}><Title size={54}>🔎 OpenSearch</Title><div style={{ height: 8 }} /><Title size={36} color={C.dim}>サイトや 社内の 検索に 使う、検索エンジン（1.3.7 と 2.4.0 で 修正）</Title></Card></Pop>
      <Row gap={30}>
        <Pop d={at(0.2)}><Card color={C.gold} style={col(700, 220)}><Title size={42}>文書ごとに、見てよい人を</Title><Title size={42}>決める 機能</Title></Card></Pop>
        <Go d={at(0.5)} />
        <Pop d={at(0.52)}><Card color={C.red} style={col(660, 220)}><Title size={42}>一部の 索引に</Title><Title size={46} color={C.red}>正しく 効いていない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Cvss = () => <CvssCard score="6.3" sev="Medium" at={useAt()} chips={[['AV:N', 'ネット越しに 届く'], ['PR:L', '低い 権限は 必要'], ['C:L', '中身が 一部 読まれる']]} />;
const Elastic = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50} color={C.gold}>CVE-2020-7020（2020 年 10 月 NVD に 登録）</Title>
      <Row gap={36}>
        <Pop d={at(0.05)}><Card color={C.fire} style={col(700, 290)}><Title size={80}>🔎</Title><Title size={48}>Elasticsearch</Title><Title size={34} color={C.dim}>6.8.13 と 7.9.2 で 修正</Title></Card></Pop>
        <Go d={at(0.26)} />
        <Pop d={at(0.44)}><Card color={C.red} style={col(740, 290)}><Title size={42}>見えないはずの 文書が</Title><Title size={52} color={C.red}>「ある」と 分かる おそれ</Title></Card></Pop>
      </Row>
      <Pop d={at(0.72)}><Title size={44}>中身でなくても、弱点に なる　CVSS <span style={{ color: C.gold }}>3.1 Low</span>（NVD CVSS 3.1）</Title></Pop>
      <Note>どちらも、CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Note>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={36}>
        <Pop><Card style={col(480, 300)}><Title size={90}>🗂️</Title><Title size={40}>全部の メモ</Title></Card></Pop>
        <Go d={at(0.16)} />
        <Pop d={at(0.2)}><Card color={GREEN} style={col(560, 300)}><Title size={90}>🙋📗</Title><Title size={40} color={GREEN}>聞いた人が 読める 分だけ</Title></Card></Pop>
        <Go d={at(0.62)} />
        <Pop d={at(0.66)}><Card color={C.gold} style={col(400, 300)}><Title size={90}>🔍</Title><Title size={40}>ここで 探す</Title></Card></Pop>
      </Row>
      <Pop d={at(0.78)}><Title size={50} color={GREEN}>鍵の棚の メモは、手元に 無い</Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.12) }, { lines: [8], at: at(0.72) }]} fontSize={32} width={1740} />
      <Pop d={at(0.16)}><Title size={42} color={GREEN}>7　この人が 見てよい 文書だけに する</Title></Pop>
      <Pop d={at(0.44)}><Title size={38} color={C.dim}>can_read は、文書を 開くときと 同じ 確認</Title></Pop>
      <Pop d={at(0.75)}><Title size={42} color={GREEN}>8　その中だけを、探す</Title></Pop>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Search word="異動" count={OK.search.count} items={OK.search.items} d={at(0.24)} size={40} /></Pop>
      <Row gap={50}>
        <Pop d={at(0.42)}><Card color={GREEN} style={col(720, 210)}><Title size={36} color={C.dim}>太郎さん（営業部）に 見えた 異動先</Title><Title size={64} color={GREEN}>{OK.readable} 人</Title></Card></Pop>
        <Pop d={at(0.7)}><Card color={GREEN} style={col(620, 210)}><Title size={36} color={C.dim}>佐藤さん（人事部）の 検索</Title><Title size={64} color={GREEN}>{OK.hr} 件</Title></Card></Pop>
      </Row>
      <Note>直した コードを 動かした 記録</Note>
    </Center>
  );
};
const Check = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <CodePanel snippet={K.CHECK} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.14) }, { lines: [8], at: at(0.42) }]} fontSize={30} width={1740} />
      <Pop d={at(0.16)}><Title size={38} color={C.gold}>7　見てはいけない 文書を、抜いた 索引</Title></Pop>
      <Pop d={at(0.44)}><Title size={38} color={C.gold}>8　結果が 変わる 言葉を、返す</Title></Pop>
      <Pop d={at(0.66)}><Card color={C.red} style={{ ...box(1600), padding: '18px 30px' }}>
        <Title size={38}>直す前　<span style={{ color: C.red }}>{BAD.leaks.map((w) => `「${w}」`).join('')}で 漏れ</span>　／　直した後　<span style={{ color: GREEN }}>{OK.leaks.length} 件</span></Title>
      </Card></Pop>
      <Note>{REC.words.length} つの 言葉で 点検した 記録（leak_check.py）</Note>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><div><Title size={56}>開けない 文書は</Title><Title size={84} color={C.gold}>検索にも、出さない</Title></div></Pop>
      <Pop d={at(0.5)}><Title size={60}>隠すのは、探した後ではなく <span style={{ color: GREEN }}>探す前</span></Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-612', '索引に、見てよい人の 確認が 無い'], ['OWASP Top 10:2025 A01', 'アクセス制御の 不備の 仲間'], ['ASVS V8.2.2', '見てよい人だけに、データを 渡す']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(620, 88), padding: '12px 30px' };
  return (
    <Center gap={28}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>題と 抜粋だけを、隠した</Title></Row>
      <Pop d={at(0.04)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.1) }, { lines: [9], at: at(0.34) }]} fontSize={30} width={1780} /></Pop>
      <Pop d={at(0.36)}><Title size={38} color={C.gold}>9　件数は、見つけた 全部の 数の まま</Title></Pop>
      <Pop d={at(0.56)}><Title size={46}>花子さんの 異動先は、分かる？</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.68)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　分からない</Title></Card></Pop>
        <Pop d={at(0.78)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　分かる</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const pick = [HALF.guess[3], HALF.guess[4]];
  return (
    <Center gap={36}>
      <Title size={58} color={C.red}>B　分かる</Title>
      {pick.map((g, i) => (
        <Pop key={g.q} d={at(i ? 0.34 : 0.12)}><Row gap={30}><div style={{ width: 760 }}><Say color={g.count ? '#ef4444' : '#cbd5e1'}>🔍 {g.q}</Say></div><Title size={60} color={C.fire}>→</Title><div style={{ width: 240 }}><Title size={64} color={g.count ? C.red : C.dim}>{g.count} 件</Title></div></Row></Pop>
      ))}
      <Pop d={at(0.54)}><Title size={46} color={C.gold}>件数だけで、中身が 分かる</Title></Pop>
      <Pop d={at(0.7)}><Card color={C.red} style={{ ...box(1300), padding: '20px 30px' }}><Title size={46}>{REC.people} 人 × {REC.offices} か所 ＝ {HALF.all.tries} 回の 検索で　<span style={{ color: C.red }}>{HALF.all.right} 人 全員</span></Title></Card></Pop>
      <Note>惜しい 直し方（halfway.py）を 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="図書館の案内係" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab116_open_index" />,
  code: Code,
  open: Open,
  peek: Peek,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  opensearch: OpenSearch,
  cvss: Cvss,
  elastic: Elastic,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st3: St3,
  fix: Fix,
  fixRec: FixRec,
  check: Check,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab116_open_index" at={useAt()} />,
};
