import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab59.json';

const EX = REC.exercise;
const SO = REC.solution;
type Conn = { headers: { Origin: string; Cookie?: string }; status: number; error: string | null; got: string[]; history: string[] };

/** チャットにつないだ 1 回の記録（送ったヘッダと、返事の番号） */
const ConnRow: React.FC<{ who: string; v: Conn; d: number; bad?: boolean; fake?: boolean }> = ({ who, v, d, bad, fake }) => {
  const color = bad ? C.red : v.status === 101 ? GREEN : C.gold;
  return (
    <Pop d={d}>
      <Card color={bad ? C.red : C.line} style={{ width: 1720, padding: '18px 32px', display: 'flex', alignItems: 'center', gap: 28 }}>
        <div style={{ width: 500, flexShrink: 0, fontFamily: sans, fontWeight: 900, fontSize: 38, color: C.text }}>{who}</div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <Mono size={32} color={bad || fake ? C.red : C.fn}>{`Origin: ${v.headers.Origin}`}</Mono>
          <Mono size={32} color={v.headers.Cookie ? C.gold : C.dim}>{v.headers.Cookie ? `Cookie: ${v.headers.Cookie}` : 'Cookie: （なし）'}</Mono>
        </div>
        <div style={{ width: 460, flexShrink: 0, textAlign: 'center' }}>
          <Mono size={48} color={color}>{String(v.status)}</Mono>
          <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 29, color }}>{v.status === 101 ? 'つながった' : v.error}</div>
        </div>
      </Card>
    </Pop>
  );
};

/** 会話の 1 行。hot は攻撃者が送った行 */
const Bubble: React.FC<{ line: string; d: number; hot?: boolean; size?: number }> = ({ line, d, hot, size = 40 }) => {
  const i = line.indexOf('：');
  const shop = line.startsWith('お店');
  return (
    <Pop d={d} style={{ alignSelf: shop ? 'flex-end' : 'flex-start' }}>
      <div style={{ background: hot ? C.red : shop ? '#1f3a4a' : '#2f2f42', borderRadius: 26, padding: '16px 32px', fontFamily: sans, color: C.text }}>
        <div style={{ fontWeight: 500, fontSize: 26, opacity: 0.85 }}>{line.slice(0, i)}</div>
        <div style={{ fontWeight: 900, fontSize: size }}>{line.slice(i + 1)}</div>
      </div>
    </Pop>
  );
};
const Talk: React.FC<{ title: string; color?: string; children: React.ReactNode }> = ({ title, color = C.line, children }) => (
  <Card color={color} style={{ width: 1360, display: 'flex', flexDirection: 'column', gap: 18, padding: '22px 36px' }}>
    <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 34, color: color === C.line ? C.dim : color }}>{title}</div>
    {children}
  </Card>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Pop><Title size={56}>🔮 占いのページを 開いただけ（記録）</Title></Pop>
      <Talk title="占いのページに届いたもの" color={C.red}>
        <Bubble line={EX.evil.got[0]} d={at(0.25)} />
        <Bubble line={EX.evil.got[1]} d={at(0.4)} />
      </Talk>
      <Pop d={at(0.65)}><Title size={54} color={C.red}>別のお店での 花子さんの会話と住所</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={76}>WebSocket を どこからでもつなげる</Title>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop d={at(0.1)}><Card style={{ width: 700, textAlign: 'center' }}><Title size={46}>つなぎっぱなしの通信</Title><Title size={34} color={C.dim}>チャット・通知・共同編集</Title></Card></Pop>
        <Arrow d={at(0.35)} />
        <Pop d={at(0.4)}><Card color={C.red} style={{ width: 700, textAlign: 'center' }}><Title size={46} color={C.red}>どのサイトから？</Title><Title size={34} color={C.dim}>サーバーが 見ていない</Title></Card></Pop>
      </div>
      <Pop d={at(0.7)}><Sticker>CWE-1385</Sticker></Pop>
    </Center>
  );
};

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
        <Actor icon="👩" name="花子さん" />
        <Actor icon="📱" name="花子さんの電話機" d={at(0.1)} />
        <Arrow d={at(0.2)} />
        <Actor icon="🏪" name="お店" d={at(0.25)} />
      </div>
      <Pop d={at(0.35)}><Card style={{ textAlign: 'center' }}><Label>お店に出る 番号</Label><Title size={46} color={C.gold}>花子さんの番号</Title></Card></Pop>
      <Pop d={at(0.65)}><Title size={48} color={GREEN}>「花子さんですね。ご注文は…」</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={46} color={C.dim}>占いの部屋</Title></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
        <Actor icon="🔮" name="占い師" d={at(0.3)} />
        <Arrow d={at(0.4)} />
        <Actor icon="📱" name="花子さんの電話機" />
        <Arrow d={at(0.55)} />
        <Actor icon="🏪" name="お店" d={at(0.6)} />
      </div>
      <Pop d={at(0.75)}><Title size={50} color={C.red}>押したのは占い師 番号は花子さん</Title></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 60 }}>
        <Actor icon="🏪" name="お店" />
        <Pop d={at(0.05)}><Card style={{ width: 760, textAlign: 'center' }}><Title size={44}>「花子さん、あしたの午前に</Title><Title size={44}>お届けします」</Title></Card></Pop>
        <Actor icon="🔮" name="占い師" d={at(0.3)} />
      </div>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.42)}><Card color={C.red} style={{ width: 640, textAlign: 'center' }}><Title size={46} color={C.red}>👂 全部 聞ける</Title></Card></Pop>
        <Pop d={at(0.65)}><Card color={C.red} style={{ width: 640, textAlign: 'center' }}><Title size={46} color={C.red}>🗣️ 頼みごとも できる</Title></Card></Pop>
      </div>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['📱 電話機', 'ブラウザ', 'つなぐときに Cookie を付ける'],
    ['🔢 番号', 'Cookie', '花子さんのもの。本物'],
    ['🔮 占いの部屋', '別のサイト', 'ページのプログラムが つなぐ'],
  ];
  return (
    <Center gap={28}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.18, 0.32][i])}>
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
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.28) }, { lines: [12], at: at(0.55) }, { lines: [11, 12], at: at(0.72) }]} fontSize={34} width={1820} maxLines={8} />
    </Center>
  );
};

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <Pop><Title size={50}>直す前 × お店の画面から（記録）</Title></Pop>
      <ConnRow who="👩 花子さん" v={EX.shop} d={at(0.15)} />
      <ConnRow who="🧍 ログインしていない人" v={EX.guest} d={at(0.55)} />
      <Pop d={at(0.8)}><Title size={46} color={GREEN}>ログインの確認は 正しく動いている</Title></Pop>
    </Center>
  );
};

const Evil = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <Pop><Title size={48}>直す前 × 占いのページから（記録）</Title><Title size={28} color={C.dim}>お店の Cookie は、別サイトからでも付く設定（SameSite=None）</Title></Pop>
      <ConnRow who="🔮 占いのページ" v={EX.evil} d={at(0.15)} bad />
      <Talk title="占いのページに届いたもの" color={C.red}>
        {EX.evil.got.map((l, i) => <Bubble key={l} line={l} d={at(0.68 + i * 0.1)} size={36} />)}
      </Talk>
    </Center>
  );
};

const Say = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Title size={48}>お店に残った会話（記録）</Title></Pop>
      <Talk title="花子さんのチャット">
        {EX.evil.history.map((l, i) => <Bubble key={l} line={l} d={at([0.03, 0.08, 0.35][i])} hot={i === 2} size={38} />)}
      </Talk>
      <Pop d={at(0.6)}><Title size={46} color={C.red}>送ったのは 占いのページ</Title></Pop>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  const rows: [string, string, string, string][] = [
    ['ふつうの通信', 'fetch など', 'ブラウザが 読ませない（許可が無い限り）', GREEN],
    ['WebSocket', 'つなぎっぱなし', '止めが無い。届いた文字は 全部読める', C.red],
  ];
  return (
    <Center gap={32}>
      <Pop><Title size={54}>別のサイトから 返事を読めるか</Title></Pop>
      {rows.map(([a, s, b, color], i) => (
        <Pop key={a} d={at([0.05, 0.45][i])}>
          <Card color={color} style={{ width: 1680, padding: '26px 40px', display: 'flex', alignItems: 'center' }}>
            <div style={{ width: 500 }}>
              <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 48, color: C.text }}>{a}</div>
              <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 30, color: C.dim }}>{s}</div>
            </div>
            <div style={{ flex: 1, fontFamily: sans, fontWeight: 900, fontSize: 42, color }}>{b}</div>
          </Card>
        </Pop>
      ))}
      <Pop d={at(0.76)}><Title size={50} color={C.gold}>断るのは サーバーの仕事</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2025-24964</Mono></Pop>
      <Pop d={at(0.15)}><Title size={110}>Vitest</Title></Pop>
      <Pop d={at(0.25)}><Title size={48} color={C.fn}>JavaScript のテストの道具</Title></Pop>
      <Pop d={at(0.6)}>
        <Card style={{ padding: '16px 34px', textAlign: 'center' }}>
          <Label>画面つき（Vitest UI）で動かすと 手元の PC に立つ</Label>
          <Title size={46} color={C.red}>WebSocket のサーバー</Title>
        </Card>
      </Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Actor icon="🕸️" name="悪意のあるサイト" d={at(0.2)} />
        <Arrow d={at(0.35)} />
        <Actor icon="🧑‍💻" name="開発者のブラウザ" />
        <Arrow d={at(0.42)} />
        <Actor icon="🧪" name="手元の Vitest" />
      </div>
      <Pop d={at(0.5)}><Title size={50} color={C.red}>テストのファイルを書き換え → 動かす</Title></Pop>
      <Pop d={at(0.72)}><Card style={{ textAlign: 'center' }}><Title size={38}>開発者の PC で 好きなプログラムが動くおそれ</Title></Card></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="8.8" sev="High" at={at} chips={[['AV:N', 'ネットから'], ['PR:N', 'ログイン不要'], ['UI:R', '相手がページを開く']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
        <Actor icon="📱" name="花子さんの電話機" />
        <Arrow d={at(0.1)} />
        <Pop d={at(0.12)}>
          <Card color={C.fire} style={{ width: 660 }}>
            <Label>電話機が 自動で伝えること</Label>
            <Title size={40}>番号：花子さん</Title>
            <Title size={40} color={C.red}>部屋：占いの部屋</Title>
          </Card>
        </Pop>
        <Arrow d={at(0.65)} />
        <Actor icon="🏪" name="お店" d={at(0.65)} />
      </div>
      <Pop d={at(0.42)}><Title size={44} color={C.dim}>占い師には 変えられない</Title></Pop>
      <Pop d={at(0.75)}><Title size={50} color={GREEN}>「その部屋からは お受けできません」</Title></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [4], at: at(0.14) }, { lines: [10], at: at(0.42) }, { lines: [10, 11], at: at(0.68) }]} fontSize={31} width={1820} maxLines={12} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <Pop><Title size={50} color={GREEN}>直した後 × 同じようにつないだ（記録）</Title></Pop>
      <ConnRow who="🔮 占いのページ" v={SO.evil} d={at(0.12)} />
      <Pop d={at(0.38)}><Title size={42} color={C.gold}>{`占いのページに届いた会話：${SO.evil.got.length} 行`}</Title></Pop>
      <ConnRow who="👩 お店の画面" v={SO.shop} d={at(0.6)} />
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🍪 Cookie を 別サイトから付けない', 'SameSite=Lax か Strict（使えるとき）', 0.04],
    ['🔑 つないだ最初に 合言葉を確かめる', 'お店の画面だけが持つ、使い捨てのトークン', 0.4],
    ['💻 手元の開発用サーバーも 同じように守る', 'localhost にも、別のサイトのページからつながる', 0.7],
  ];
  return (
    <Center gap={30}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1700, textAlign: 'center' }}><Title size={48}>{a}</Title><Title size={34} color={C.dim}>{b}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={62} color={C.red}>WebSocket は 別のサイトからもつながる</Title></Pop>
      <Pop d={at(0.48)}><Title size={62} color={GREEN}>つなぐ前に Origin を一覧と比べる</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-1385', 'WebSocket で Origin を確かめない'],
        ['ASVS V4.4.2', 'つなぐときに Origin を一覧と照らし合わせる'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <div style={{ marginTop: -60 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.1)}><Title size={50}>直した後のお店に 攻撃者が自分の道具でつないだ</Title></Pop>
      <Pop d={at(0.28)}><Mono size={44} color={C.red}>{`Origin: ${SO.tool.headers.Origin}（偽り）`}</Mono></Pop>
      <Pop d={at(0.48)}><Title size={50}>花子さんの会話は 読める？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.62)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>A</Label><Title size={52}>読める</Title></Card></Pop>
        <Pop d={at(0.7)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>B</Label><Title size={52}>読めない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={80} color={GREEN}>B　読めない</Title>
      <ConnRow who="🛠️ 攻撃者の道具" v={SO.tool} d={at(0.12)} fake />
      <Pop d={at(0.4)}><Title size={46} color={C.gold}>花子さんの Cookie は 花子さんのブラウザの中</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="花子さんの電話機" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab59_websocket_origin" />,
  code: Code,
  normal: Normal,
  evil: Evil,
  say: Say,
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
  outro: () => <OutroCard lab="lab59_websocket_origin" at={useAt()} />,
};
