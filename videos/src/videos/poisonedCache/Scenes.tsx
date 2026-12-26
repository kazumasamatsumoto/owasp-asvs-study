import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { useCurrentFrame } from 'remotion';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab108.json';

const BAD = REC.exercise.forwarded;
const OK = REC.solution.forwarded;
const PORT = REC.halfway.port;
const INK = '#222';
const N = REC.people;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;
const bare = (url: string) => url.replace('https://', '');

/** 福袋のページ。URL の欄と「買う」ボタンの行き先 */
const Page: React.FC<{ url: string; d: number; w?: number; cache?: string }> = ({ url, d, w = 760, cache }) => {
  const ok = url === REC.right;
  return (
    <div style={{ width: w, boxSizing: 'border-box', background: '#fff', borderRadius: 20, overflow: 'hidden', fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 18px 50px #0009' }}>
      <div style={{ background: '#e2e8f0', padding: '16px 24px' }}><div style={{ background: '#fff', borderRadius: 30, padding: '8px 24px', fontFamily: mono, fontSize: 32, color: '#166534' }}>🔒 {REC.host}{REC.path}</div></div>
      <div style={{ padding: '24px 34px 30px', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span style={{ fontSize: 46 }}>🎍 元日の 福袋</span><span style={{ fontSize: 40 }}>10,000 円</span></div>
        <div style={{ margin: '20px auto 16px', width: 380, background: '#dc2626', color: '#fff', borderRadius: 16, padding: '14px 0', fontSize: 46 }}>買う</div>
        <div style={{ minHeight: 78 }}><Pop d={d}><div style={{ background: ok ? '#dcfce7' : '#fee2e2', color: ok ? '#166534' : '#b91c1c', borderRadius: 12, padding: '12px 0' }}><div style={{ fontSize: 24 }}>ボタンの 行き先</div><div style={{ fontFamily: mono, fontSize: 36 }}>{bare(url)}</div></div></Pop></div>
        {cache && <div style={{ marginTop: 12, fontFamily: mono, fontSize: 28, color: '#64748b' }}>X-Cache: {cache}</div>}
      </div>
    </div>
  );
};
/** 300 人を 1 つずつの点で見せる */
const Dots: React.FC<{ from: number; to: number; color: string; size?: number; cols?: number }> = ({ from, to, color, size = 26, cols = 30 }) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.min(N, Math.floor(((f - from) / Math.max(1, to - from)) * N)));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap: 10 }}>
      {Array.from({ length: N }, (_, i) => <div key={i} style={{ width: size, height: size, borderRadius: size, background: i < n ? color : C.line }} />)}
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={60}>
        <Pop><Page url={BAD.first.url} d={at(0.5)} w={820} /></Pop>
        <Pop d={at(0.25)}><div style={{ ...col(700, 380), gap: 24 }}><Title size={130} color={C.red}>{BAD.wrong} 人</Title><Title size={48}>{N} 人が 開いて、<br />{BAD.wrong} 人とも 偽のお店へ</Title></div></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={54}>太郎さんが、<span style={{ color: C.red }}>1 回 開いただけ</span></Title></Pop>
      <Note>手元のテスト用アプリの記録（お店も 人も 架空）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={50}>
        <Card color={GREEN} style={col(740, 300)}><Title size={80}>🏪</Title><Title size={46}>お店の サーバー</Title><Title size={42} color={GREEN}>入られていない</Title></Card>
        <Pop d={at(0.42)}><Card color={C.red} style={col(740, 300)}><Title size={80}>😈</Title><Title size={46}>太郎さん</Title><Title size={42} color={C.red}>1 行 足して、開いただけ</Title></Card></Pop>
      </Row>
      <Pop d={at(0.7)}><Sticker>CWE-349</Sticker></Pop>
    </Center>
  );
};

/** 貼り紙 */
const Poster: React.FC<{ to: string; bad?: boolean; w?: number }> = ({ to, bad, w = 480 }) => (
  <div style={{ width: w, boxSizing: 'border-box', background: '#fef9c3', border: `8px solid ${bad ? C.red : GREEN}`, borderRadius: 12, padding: '34px 20px', textAlign: 'center', fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 18px 40px #0008' }}>
    <div style={{ fontSize: 38 }}>📌 福袋は</div>
    <div style={{ fontSize: 56, margin: '14px 0', color: bad ? '#b91c1c' : '#166534' }}>{to}</div>
    <div style={{ fontSize: 30, color: '#64748b' }}>{REC.minutes} 分間 貼っておく</div>
  </div>
);
const Who: React.FC<{ icon: string; children: React.ReactNode; w?: number }> = ({ icon, children, w = 380 }) => <div style={{ width: w, textAlign: 'center' }}><div style={{ fontSize: 150, lineHeight: 1.15 }}>{icon}</div><Title size={38}>{children}</Title></div>;
const Say: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = '#fff' }) => <div style={{ background: color, color: INK, borderRadius: 30, padding: '18px 34px', fontFamily: sans, fontWeight: 900, fontSize: 40, textAlign: 'center' }}>{children}</div>;
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop d={at(0.04)}><Say>「福袋は どこ？」</Say></Pop>
      <Row gap={30}>
        <Who icon="💁">入口の 案内係</Who>
        <Pop d={at(0.3)}><Row gap={30}><Title size={70} color={C.fire}>⇄</Title><Who icon="🧑‍💼">店員に<br />1 回だけ 聞く</Who></Row></Pop>
        <Go d={at(0.46)} />
        <Pop d={at(0.5)}><Poster to="3 階です" /></Pop>
      </Row>
      <Pop d={at(0.7)}><Title size={46}>次の 人からは、<span style={{ color: C.gold }}>この 紙を 見せる</span></Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop d={at(0.1)}><Say>「福袋は どこ？ <span style={{ color: '#b91c1c' }}>となりの ビルですよね</span>」</Say></Pop>
      <Row gap={30}>
        <Who icon="😈">太郎さん</Who>
        <Go d={at(0.4)} />
        <Pop d={at(0.44)}><Who icon="🧑‍💼">店員は<br />うのみに する</Who></Pop>
        <Go d={at(0.74)} />
        <Pop d={at(0.78)}><Poster to="となりの ビル" bad /></Pop>
      </Row>
      <Pop d={at(0.86)}><Title size={46}>次の 人も、その次の 人も、<span style={{ color: C.red }}>となりの ビルへ</span></Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const line = (a: string, b: string, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={box(740)}><Title size={44}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={box(740)}><Title size={44}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={34}>
      {line('💁 案内係と 貼り紙', '共有キャッシュ', at(0.02))}
      {line('🗣️ 足した ひとこと', '届いた ヘッダ', at(0.2))}
      {line('📌 うその 貼り紙', '全員に 配られる 返事', at(0.32))}
      <Pop d={at(0.42)}><Title size={50} color={C.red}>キャッシュポイズニング<span style={{ color: C.dim, fontSize: 40 }}>（毒を 混ぜる）</span></Title></Pop>
      <Pop d={at(0.72)}><Title size={34} color={C.dim}>CWE-349　信頼できる データに 混ざった、信頼できない データを 受け入れる</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.36) }, { lines: [8], at: at(0.66) }]} fontSize={40} width={1700} />
      <Row gap={70}>
        <Pop d={at(0.38)}><Title size={42} color={C.red}>5　お店の 名前を ヘッダから</Title></Pop>
        <Pop d={at(0.68)}><Title size={42} color={C.gold}>8　そのまま リンクに</Title></Pop>
      </Row>
    </Center>
  );
};
const CacheScene = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.CACHE} steps={[{ lines: [], at: 0 }, { lines: [27], at: at(0.17) }]} fontSize={38} width={1720} />
      <Row gap={50}>
        <Pop d={at(0.4)}><Title size={42} color={GREEN}>見る：お店の 名前と URL</Title></Pop>
        <Pop d={at(0.7)}><Title size={42} color={C.red}>見ない：足された 1 行</Title></Pop>
      </Row>
    </Center>
  );
};
const Req: React.FC<{ who: string; lines: [string, boolean][]; w?: number }> = ({ who, lines, w = 820 }) => (
  <Card style={{ width: w, boxSizing: 'border-box', padding: '26px 36px' }}>
    <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 40, color: C.text, marginBottom: 18 }}>{who}</div>
    {lines.map(([l, hot]) => <div key={l} style={{ background: hot ? '#ff2d5533' : 'transparent', borderRadius: 8, padding: '8px 14px' }}><Mono size={34} color={hot ? C.red : C.dim}>{l}</Mono></div>)}
  </Card>
);
const GET = `GET ${REC.path}`;
const HOST = `Host: ${REC.host}`;
const XFH = `X-Forwarded-Host: ${BAD.sent['X-Forwarded-Host']}`;
const One = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={30}>
        <Req who="😈 太郎さんが 送った もの" lines={[[GET, false], [HOST, false], [XFH, true]]} />
        <Go d={at(0.5)} />
        <Pop d={at(0.54)}><Page url={BAD.taro.url} d={at(0.6)} w={760} cache={`${BAD.taro.cache}（お店に 聞いた）`} /></Pop>
      </Row>
      <Pop d={at(0.84)}><Title size={50}>この 返事が、<span style={{ color: C.red }}>{REC.minutes} 分間 棚に 置かれる</span></Title></Pop>
    </Center>
  );
};
const Hanako = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={30}>
        <Req who="👩 花子さんが 送った もの" lines={[[GET, false], [HOST, false]]} />
        <Go d={at(0.24)} />
        <Pop d={at(0.27)}><Page url={BAD.first.url} d={at(0.72)} w={760} cache={`${BAD.first.cache}（棚から）`} /></Pop>
      </Row>
      <Pop d={at(0.58)}><Title size={50}><span style={{ color: GREEN }}>URL は 本物</span>なのに、<span style={{ color: C.red }}>ボタンは 偽のお店へ</span></Title></Pop>
    </Center>
  );
};
const All = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Dots from={at(0.05)} to={at(0.4)} color={C.red} />
      <Pop d={at(0.38)}><Title size={60}>{N} 人の うち、<span style={{ color: C.red }}>{BAD.wrong} 人が 偽のお店 行き</span></Title></Pop>
      <Pop d={at(0.6)}><Title size={42} color={C.dim}>{REC.minutes} 分後に 開いた 人：<span style={{ fontFamily: mono, color: GREEN }}>{bare(BAD.later.url)}</span>（元に 戻る）</Title></Pop>
      <Note>「{N} 人」「{REC.minutes} 分」は、この演習で 決めた 値</Note>
    </Center>
  );
};

const Kuma = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={52} color={C.gold}>CVE-2026-158808（2026 年 12 月 NVD に 登録）</Title>
      <Pop d={at(0.12)}><Card color={C.fire} style={box(1500)}><Title size={72}>Uptime Kuma</Title><div style={{ height: 10 }} /><Title size={38} color={C.dim}>サイトが 動いているかを 見張る 道具</Title></Card></Pop>
      <Row gap={30}>
        <Pop d={at(0.45)}><Card style={col(700, 170)}><Title size={40}>リンクを <span style={{ color: C.red }}>Host ヘッダ</span>から 作る</Title></Card></Pop>
        <Title size={60} color={C.fire}>＋</Title>
        <Pop d={at(0.68)}><Card style={col(700, 170)}><Title size={40}>返事を <span style={{ color: C.red }}>5 分 キャッシュ</span></Title></Card></Pop>
      </Row>
      <Pop d={at(0.85)}><Title size={40}>直した 版：<span style={{ color: GREEN }}>2.5.9</span></Title></Pop>
    </Center>
  );
};
const Nuxt = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={52} color={C.gold}>CVE-2025-27415（2025 年 3 月 公表）</Title>
      <Pop d={at(0.05)}><Card color={C.fire} style={box(1500)}><Title size={72}>Nuxt</Title><div style={{ height: 10 }} /><Title size={38} color={C.dim}>Vue で サイトを 作る 道具</Title></Card></Pop>
      <Row gap={30}>
        <Pop d={at(0.42)}><Card style={col(700, 170)}><Title size={40}>URL に 少し 足すと、<br />ページの 代わりに データ</Title></Card></Pop>
        <Go d={at(0.62)} />
        <Pop d={at(0.66)}><Card color={C.red} style={col(700, 170)}><Title size={40}>次の 人から、<br /><span style={{ color: C.red }}>ページが 読めない</span></Title></Card></Pop>
      </Row>
      <Pop d={at(0.82)}><Title size={40}>直した 版：<span style={{ color: GREEN }}>3.16.0</span></Title></Pop>
      <Note>どちらも CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Note>
    </Center>
  );
};
const Cvss = () => <CvssCard score="7.5" sev="High" source="CVSS 3.1（GitHub の採点）" at={useAt()} chips={[['PR:N', 'ログインは いらない'], ['C:N', '情報は 漏れない'], ['A:H', '止まる 影響が 大きい']]} />;

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Say>「福袋は どこ？ <span style={{ color: '#94a3b8', textDecoration: 'line-through' }}>となりの ビルですよね</span>」</Say></Pop>
      <Row gap={30}>
        <Who icon="😈">太郎さん</Who>
        <Go />
        <Pop d={at(0.24)}><Who icon="🗺️" w={460}>店員は、<br /><span style={{ color: GREEN }}>自分の お店の 地図</span>を 見る</Who></Pop>
        <Go d={at(0.6)} />
        <Pop d={at(0.64)}><Poster to="3 階です" /></Pop>
      </Row>
      <Pop d={at(0.8)}><Title size={46}>だれが 何を 足しても、<span style={{ color: GREEN }}>貼り紙は 正しい</span></Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [3], at: at(0.14) }, { lines: [7], at: at(0.53) }]} fontSize={40} width={1700} />
      <Row gap={60}>
        <Pop d={at(0.2)}><Title size={42} color={GREEN}>3　自分の お店を 設定に 書く</Title></Pop>
        <Pop d={at(0.56)}><Title size={42} color={GREEN}>7　それだけを 使う</Title></Pop>
      </Row>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={40}>
        <Req who="😈 同じ 1 行を 足して 開く" lines={[[XFH, true]]} w={760} />
        <Go d={at(0.24)} />
        <Pop d={at(0.27)}><Page url={OK.first.url} d={at(0.36)} w={760} /></Pop>
      </Row>
      <Dots from={at(0.3)} to={at(0.58)} color={GREEN} size={14} cols={60} />
      <Pop d={at(0.55)}><Title size={46}>偽のお店 行き <span style={{ color: GREEN }}>{OK.wrong} 人</span>　／　棚からの 返事 <span style={{ color: GREEN }}>{OK.hits} 回</span></Title></Pop>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  const w = { ...box(1500), padding: '34px 40px' };
  return (
    <Center gap={36}>
      <Pop d={at(0.12)}><Card color={GREEN} style={w}><Title size={46}>🚪 外から 届いた X-Forwarded-* は、入口で 消す</Title><div style={{ height: 14 }} /><Title size={36} color={C.dim}>付けてよいのは、自分の プロキシだけ</Title></Card></Pop>
      <Pop d={at(0.56)}><Card color={GREEN} style={w}><Title size={46}>🔑 返事が 変わる 材料は、見分けにも 入れる</Title><div style={{ height: 14 }} /><Title size={36} color={C.dim}>入れられないなら、キャッシュに 置かない</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.1)}><div><Title size={60}>キャッシュは、</Title><Title size={84} color={C.red}>1 人への 返事を 全員に 配る</Title></div></Pop>
      <Pop d={at(0.55)}><Title size={56}><span style={{ color: GREEN }}>届いた ヘッダ</span>で、返事を 作らない</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-349', '混ざった 信頼できない データを 受け入れる'], ['OWASP Top 10:2025 A08', '整合性の 不備（近い 分類）'], ['ASVS V4.1.3', '途中の 機器の ヘッダを 上書きさせない']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(700, 110), padding: '24px 30px' };
  return (
    <Center gap={34}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>Host だけを 使う。安全？</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.26) }]} fontSize={38} width={1600} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.7)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={58} color={C.red}>B　まだ 危ない</Title>
      <Row gap={36}>
        <Pop d={at(0.36)}><Card color={C.gold} style={col(720, 260)}><Title size={38} color={C.dim}>太郎さんが 送った もの</Title><Mono size={42} color={C.gold}>{`Host: ${PORT.sent.Host}`}</Mono><Title size={34} color={C.dim}>名前は 合っているので、断られない</Title></Card></Pop>
        <Go d={at(0.6)} />
        <Pop d={at(0.64)}><Card color={C.red} style={col(720, 260)}><Title size={38} color={C.dim}>{PORT.wrong} 人の ボタンの 行き先</Title><Mono size={46} color={C.red}>{bare(PORT.first.url)}</Mono><Title size={34} color={C.dim}>お店が 開いていない 番号</Title></Card></Pop>
      </Row>
      <Pop d={at(0.84)}><Title size={46}>直した コードなら、番号を 足しても <span style={{ color: GREEN }}>{REC.solution.port.wrong} 人</span></Title></Pop>
      <Note>惜しい 直し方（halfway.py）を 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="入口の案内係" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab108_poisoned_cache" />,
  code: Code,
  cache: CacheScene,
  one: One,
  hanako: Hanako,
  all: All,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  kuma: Kuma,
  nuxt: Nuxt,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st3: St3,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab108_poisoned_cache" at={useAt()} />,
};
