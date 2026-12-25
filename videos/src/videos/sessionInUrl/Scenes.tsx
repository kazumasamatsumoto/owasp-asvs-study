import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab73.json';

const EX = REC.exercise;
const SO = REC.solution;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;

/** URL やログの 1 行。sid の値だけ色を変える（max を渡すと、長い印の後ろを省く） */
const Url: React.FC<{ url: string; size?: number; max?: number }> = ({ url, size = 40, max = 99 }) => {
  const m = url.match(/^(.*sid=)([\w-]+)(.*)$/);
  if (!m) return <Mono size={size} color={C.gold}>{url}</Mono>;
  return <><Mono size={size} color={C.gold}>{m[1]}</Mono><Mono size={size} color={C.red}>{m[2].length > max ? m[2].slice(0, max) + '…' : m[2]}</Mono><Mono size={size} color={C.gold}>{m[3]}</Mono></>;
};

/** ブラウザの窓：アドレス欄の URL と、返ってきたページ（記録の文字） */
const Browser: React.FC<{ who: string; url: string; page: string; color: string; d?: number; max?: number; width?: number }> = ({ who, url, page, color, d = 0, max, width = 1640 }) => {
  const [cake, state, addr] = page.split('　');
  return (
    <Pop d={d}>
      <div style={{ width, background: C.panel, border: `3px solid ${color}`, borderRadius: 22, overflow: 'hidden', boxShadow: '0 24px 60px #0008' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28, padding: '14px 28px', borderBottom: `2px solid ${C.line}` }}>
          <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 34, color: C.text, flexShrink: 0 }}>{who}</div>
          <div style={{ flex: 1, background: '#0a0a0e', borderRadius: 30, padding: '8px 28px' }}><Url url={url} size={34} max={max} /></div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 30, padding: '22px 40px' }}>
          <Title size={42}>🎂 {cake}</Title>
          <div>
            <Title size={44} color={color}>{state}</Title>
            {addr && <Title size={36} color={color}>{addr}</Title>}
          </div>
        </div>
      </div>
    </Pop>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50}>💬 「このケーキ、おいしそう」（記録）</Title></Pop>
      <Pop><div style={{ background: '#0a0a0e', border: `3px solid ${C.line}`, borderRadius: 16, padding: '20px 44px' }}><Url url={EX.url} size={54} /></div></Pop>
      <Arrow d={at(0.3)} down />
      <Browser who="🧑 友だち" url={EX.url} page={EX.friend} color={C.red} d={at(0.36)} />
    </Center>
  );
};

const What = () => {
  const at = useAt();
  const [place, sid] = EX.url.split('&');
  return (
    <Center gap={44}>
      <Row gap={30}>
        <Pop d={at(0.02)}><Card color={C.gold} style={{ width: 560, boxSizing: 'border-box', textAlign: 'center' }}><Label>🎂 ケーキの場所</Label><Mono size={48} color={C.gold}>{place}</Mono></Card></Pop>
        <Title size={70} color={C.dim}>＋</Title>
        <Pop d={at(0.14)}><Card color={C.red} style={{ width: 960, boxSizing: 'border-box', textAlign: 'center' }}><Label>🔑 花子さんの ログインの印</Label><Mono size={48} color={C.red}>{sid}</Mono></Card></Pop>
      </Row>
      <Pop d={at(0.58)}><Title size={52} color={C.red}>リンクを送ると 印も一緒に渡る</Title></Pop>
      <Pop d={at(0.76)}><Sticker>CWE-598</Sticker></Pop>
    </Center>
  );
};

/** ケーキの場所を書いたメモ。card があれば、会員証が貼ってある */
const Memo: React.FC<{ card?: boolean; cardAt?: number }> = ({ card, cardAt = 0 }) => (
  <div style={{ position: 'relative', width: 520, height: card ? 460 : 260, background: '#fff7e0', borderRadius: 12, boxShadow: '0 18px 40px #0009', padding: '34px 40px', boxSizing: 'border-box', fontFamily: sans, fontWeight: 900, color: '#44403c' }}>
    <div style={{ fontSize: 40 }}>📍 おいしいケーキ</div>
    <div style={{ fontSize: 46, marginTop: 14 }}>7 番の棚 🎂</div>
    {card && <div style={{ position: 'absolute', left: 50, bottom: 40 }}><Pop d={cardAt}><MemberCard /></Pop></div>}
  </div>
);
const MemberCard = () => (
  <div style={{ width: 420, height: 170, boxSizing: 'border-box', background: '#dc2626', borderRadius: 16, padding: '22px 30px', fontFamily: sans, fontWeight: 900, color: '#fff', transform: 'rotate(-3deg)', boxShadow: '0 8px 20px #0006' }}>
    <div style={{ fontSize: 30 }}>🪪 会員証</div>
    <div style={{ fontSize: 54 }}>花子</div>
  </div>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={90}>
        <Actor icon="👩" name="花子さん" />
        <Pop d={at(0.1)}><Memo card cardAt={at(0.58)} /></Pop>
      </Row>
      <Pop d={at(0.72)}><Title size={50} color={C.red}>場所のメモに 会員証が貼ってある</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={46}>
        <Memo card />
        <Arrow d={at(0.06)} />
        <Actor icon="🧑" name="友だち" d={at(0.06)} />
        <Arrow d={at(0.3)} />
        <Actor icon="🧑‍🍳" name="お店の人" d={at(0.3)} />
        <Pop d={at(0.72)}><Card color={C.red} style={{ textAlign: 'center' }}><Title size={52} color={C.red}>花子さん<br />ですね</Title></Card></Pop>
      </Row>
      <Pop d={at(0.52)}><Title size={50}>お店の人は 会員証を見ている</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ['📝 メモ', 'URL', '場所を 教えるためのもの', 0.02],
    ['🪪 会員証', 'ログインの印（sid）', 'だれなのかを 示すもの', 0.24],
  ];
  return (
    <Center gap={32}>
      {rows.map(([a, b, c, d]) => (
        <Pop key={a} d={at(d)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1500 }}>
            <Card style={{ width: 420, padding: '28px' }}><Title size={50}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '16px 28px', textAlign: 'center' }}>
              <Title size={50}>{b}</Title>
              <Title size={34} color={C.gold}>{c}</Title>
            </Card>
          </div>
        </Pop>
      ))}
      <Pop d={at(0.52)}><Title size={48} color={C.red}>場所を教えたいだけなのに 会員証まで渡している</Title></Pop>
    </Center>
  );
};

const code = (snippet: typeof K.CODE, fontSize: number, ...steps: [number[], number][]) => () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={snippet} steps={[{ lines: [], at: 0 }, ...steps.map(([lines, d]) => ({ lines, at: at(d) }))]} fontSize={fontSize} width={1780} />
    </Center>
  );
};
const Code = code(K.CODE, 34, [[9, 10], 0.16], [[15, 16], 0.56], [[17], 0.8]);
const Fix = code(K.FIX, 34, [[10], 0.2], [[11], 0.48], [[16, 17], 0.76]);

const UrlScene = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop><Title size={50}>花子さんが ログインした後の URL（記録）</Title></Pop>
      <Pop d={at(0.04)}><div style={{ background: '#0a0a0e', border: `3px solid ${C.line}`, borderRadius: 16, padding: '28px 50px' }}><Url url={EX.url} size={60} /></div></Pop>
      <Row gap={40}>
        <Pop d={at(0.3)}><Card color={C.gold} style={{ width: 700, boxSizing: 'border-box', textAlign: 'center' }}><Mono size={44} color={C.gold}>id</Mono><Title size={44}>🎂 ケーキの番号</Title></Card></Pop>
        <Pop d={at(0.48)}><Card color={C.red} style={{ width: 700, boxSizing: 'border-box', textAlign: 'center' }}><Mono size={44} color={C.red}>sid</Mono><Title size={44}>🔑 花子さんの印</Title></Card></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={44} color={C.dim}>長くて 当てることはできない</Title></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={50} color={C.red}>直す前（記録）</Title></Pop>
      <Browser who="👩 花子さん" url={EX.url} page={EX.own} color={C.dim} />
      <Browser who="🧑 友だち" url={EX.url} page={EX.friend} color={C.red} d={at(0.2)} />
      <Pop d={at(0.72)}><Title size={48} color={C.red}>当てていない。リンクを 開いただけ</Title></Pop>
    </Center>
  );
};

const Trace = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50}>URL が 残るところ</Title></Pop>
      <Pop d={at(0.24)}><Card color={C.fire} style={{ width: 1640, boxSizing: 'border-box' }}><Label>🗒️ サーバーのアクセスログ（記録）</Label><Url url={EX.log} size={42} /></Card></Pop>
      <Pop d={at(0.46)}><Card color={C.fire} style={{ width: 1640, boxSizing: 'border-box' }}><Label>🕘 ブラウザの履歴</Label><Title size={42}>同じパソコンを使う人にも 見える</Title></Card></Pop>
      <Pop d={at(0.7)}><Title size={50} color={C.red}>見た人も 花子さんになれる</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={38}>
      <Pop><Mono size={64} color={C.gold}>CVE-2025-52901</Mono></Pop>
      <Pop d={at(0.2)}><Card color={C.fire} style={{ width: 1100, textAlign: 'center' }}><Title size={70}>File Browser</Title><Title size={38} color={C.dim}>ブラウザで サーバーのファイルを扱うソフト</Title></Card></Pop>
      <Row gap={60}>
        <Actor icon="📂" name="見る" d={at(0.68)} size={110} />
        <Actor icon="📤" name="送る" d={at(0.78)} size={110} />
      </Row>
      <Pop d={at(0.04)}><Title size={42} color={C.fn}>2025 年 6 月 公表</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop d={at(0.02)}><Card color={C.gold} style={{ width: 1640, boxSizing: 'border-box', textAlign: 'center' }}><Label>2.33.9 より前の版</Label><Title size={50} color={C.gold}>🔑 ログインの印を URL に入れて送る</Title></Card></Pop>
      <Arrow d={at(0.46)} down />
      <Pop d={at(0.48)}><Card color={C.red} style={{ width: 1640, boxSizing: 'border-box', textAlign: 'center' }}><Label>URL を見た人が できること</Label><Title size={50} color={C.red}>📂 本人が読めるファイルを 全部読める</Title></Card></Pop>
      <Pop d={at(0.6)}><Title size={32} color={C.dim}>NVD の説明より</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="6.5" sev="Medium" at={at} chips={[['AV:N', 'ネットワーク越し'], ['C:H', '情報の漏れが 大きい'], ['対策', '2.33.9 以降へ 更新']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Row gap={70}>
        <Pop d={at(0.02)}><Card color={GREEN} style={{ width: 640, height: 400, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}><Title size={46} color={GREEN}>👛 花子さんの財布</Title><MemberCard /></Card></Pop>
        <Pop d={at(0.54)}><Memo /></Pop>
        <Arrow d={at(0.6)} />
        <Actor icon="🧑" name="友だち" d={at(0.6)} />
      </Row>
      <Pop d={at(0.7)}><Title size={52} color={GREEN}>渡すのは 場所だけを書いたメモ</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50} color={GREEN}>直した後（記録）</Title></Pop>
      <Browser who="👩 花子さん" url={SO.url} page={SO.own} color={GREEN} d={at(0.14)} />
      <Browser who="🧑 友だち" url={SO.url} page={SO.friend} color={C.fn} d={at(0.38)} />
      <Pop d={at(0.72)}><Title size={48} color={GREEN}>ケーキのページは 友だちにも見える</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop d={at(0.02)}><Card style={{ width: 1640, boxSizing: 'border-box', textAlign: 'center' }}><Label>URL に 印を入れるしかないとき</Label><Title size={54}>📧 パスワード再設定のメール など</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.64)}><Card color={GREEN} style={{ width: 800, boxSizing: 'border-box', textAlign: 'center' }}><Title size={54} color={GREEN}>1️⃣ 1 回だけ使える</Title></Card></Pop>
        <Pop d={at(0.78)}><Card color={GREEN} style={{ width: 800, boxSizing: 'border-box', textAlign: 'center' }}><Title size={54} color={GREEN}>⏳ すぐ切れる</Title></Card></Pop>
      </Row>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.1)}><Title size={66}>URL は 人に見せるもの</Title></Pop>
      <Pop d={at(0.5)}><Title size={66} color={GREEN}>ログインの印は Cookie に入れる</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-598', 'URL の ? の後ろに 秘密を入れる'],
        ['OWASP A06:2025', '安全でない設計'],
        ['ASVS V14.2.1', '秘密は URL でなく ボディかヘッダで送る'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.08)}><Card style={{ textAlign: 'center' }}><Label>直す前のコードで 変えたところ</Label><Title size={54} color={C.gold}>ログインの印を 22 文字 → 86 文字</Title></Card></Pop>
      <Pop d={at(0.54)}><Title size={54}>これで 防げる？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.7)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>A</Label><Title size={50}>防げる</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>B</Label><Title size={50}>防げない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={72} color={GREEN}>B　防げない</Title>
      <Browser who="🧑 友だち" url={REC.long.url} page={REC.long.friend} color={C.red} d={at(0.1)} max={38} />
      <Pop d={at(0.44)}><Title size={46} color={C.dim}>長い印 ＝ 当てにくい</Title></Pop>
      <Pop d={at(0.68)}><Title size={50} color={C.red}>リンクは 印を丸ごと運ぶ</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="会員証を貼ったメモ" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab73_session_in_url" />,
  code: Code,
  url: UrlScene,
  attack: Attack,
  trace: Trace,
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
  outro: () => <OutroCard lab="lab73_session_in_url" at={useAt()} />,
};
