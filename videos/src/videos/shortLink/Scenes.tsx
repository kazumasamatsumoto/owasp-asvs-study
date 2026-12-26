import { interpolate, useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab118.json';

const BAD = REC.exercise;
const OK = REC.solution;
const HALF = REC.halfway;
const INK = '#222';
const SEC = Math.round(BAD.seconds);
const num = (n: number) => n.toLocaleString('en-US');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const Stack: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 24 }) => <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][] }> = ({ items }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 60, marginBottom: 24 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={44} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};
/** from から to までのフレームで 0 → 1 に進む */
const useGo = (from: number, to: number) => interpolate(useCurrentFrame(), [from, Math.max(from + 1, to)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
/** 記録の途中経過（2,000 回ごと）から、その時点で見つかった冊数を出す */
const foundAt = (p: number) => BAD.curve[Math.round(p * (BAD.curve.length - 1))];
/** 3,000 冊のアルバム（1 つの絵が 20 冊）。見つかった分だけ赤くなる */
const Shelf: React.FC<{ found: number; cell?: number; cols?: number }> = ({ found, cell = 50, cols = 15 }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${cell}px)`, gap: 8 }}>
    {Array.from({ length: REC.families / 20 }, (_, k) => {
      const on = k < Math.floor(found / 20);
      return <div key={k} style={{ height: cell * 0.72, borderRadius: 7, background: on ? '#ef4444' : '#334155', borderLeft: `7px solid ${on ? '#991b1b' : '#1e293b'}`, boxSizing: 'border-box' }} />;
    })}
  </div>
);
/** ブラウザの窓。上に URL、下にアルバム */
const Browser: React.FC<{ link: string; title?: string; photos?: number; w?: number; bad?: boolean; size?: number }> = ({ link, title, photos, w = 760, bad, size = 34 }) => (
  <div style={{ background: '#fff', borderRadius: 24, width: w, overflow: 'hidden', border: `6px solid ${bad ? '#ef4444' : '#cbd5e1'}`, boxShadow: '0 18px 50px #0009', boxSizing: 'border-box', fontFamily: sans, fontWeight: 900, color: INK }}>
    <div style={{ background: '#e2e8f0', padding: '12px 24px' }}>
      <div style={{ background: '#fff', borderRadius: 999, padding: '6px 26px', fontFamily: mono, fontSize: size, whiteSpace: 'nowrap' }}>album.example/a/<span style={{ color: '#dc2626' }}>{link}</span></div>
    </div>
    {title ? (
      <div style={{ padding: '22px 28px', textAlign: 'center' }}>
        <div style={{ fontSize: 38 }}>{title}</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, margin: '16px 0' }}>{['🎂', '👶', '🏠', '👵'].map((e) => <div key={e} style={{ width: 118, height: 100, background: '#fde7b8', borderRadius: 12, fontSize: 62, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{e}</div>)}</div>
        <div style={{ fontSize: 32, color: '#64748b' }}>写真 {photos} 枚</div>
      </div>
    ) : null}
  </div>
);
const HANAKO = { title: '花子さんの家族：はじめての誕生日', photos: 12 };

const Hook = () => {
  const at = useAt();
  const p = useGo(at(0.05), at(0.5));
  return (
    <Center gap={30}>
      <Row gap={70}>
        <Pop><Stack gap={20}>
          <Title size={40} color={C.dim}>🤖 順に 開いている 番号</Title>
          <Card color={C.red} style={col(620, 170)}><Mono size={84} color={C.red}>{String(Math.min(99999, Math.round(p * 99999))).padStart(5, '0')}</Mono></Card>
          <Title size={40} color={C.dim}>見つかった アルバム</Title>
          <Title size={110} color={C.gold}>{num(foundAt(p))} 冊</Title>
        </Stack></Pop>
        <Stack gap={18}>
          <Title size={36} color={C.dim}>{num(REC.families)} 家族の アルバム（<span style={{ color: C.red }}>■</span> 1 つで 20 冊）</Title>
          <Shelf found={foundAt(p)} />
        </Stack>
      </Row>
      <Pop d={at(0.36)}><Title size={68} color={C.red}>{SEC} 秒で、写真 {num(BAD.photos)} 枚が 丸見え</Title></Pop>
      <Note>手元の テスト用アプリの 記録（家族も 写真も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={44} color={C.dim}>家族アルバムの 共有リンク</Title>
      <Pop><Card style={{ padding: '34px 60px' }}><Mono size={76}>album.example/a/</Mono><Mono size={76} color={C.red}>{BAD.hanako}</Mono></Card></Pop>
      <Pop d={at(0.2)}><Title size={64} color={C.gold}>最後は、5 桁の 数字</Title></Pop>
      <Pop d={at(0.5)}><Row gap={24}><Mono size={60} color={C.dim}>00000</Mono><Mono size={60} color={C.dim}>00001</Mono><Mono size={60} color={C.dim}>00002</Mono><Title size={60} color={C.fire}>…→</Title><Mono size={60} color={C.red}>99999</Mono></Row></Pop>
      <Pop d={at(0.8)}><Sticker>CWE-334</Sticker></Pop>
    </Center>
  );
};

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={60}>
        <Pop><Title size={150}>🧑‍🔧</Title><Title size={42}>鍵屋さん</Title></Pop>
        <Pop d={at(0.08)}><Card color={C.gold} style={col(560, 250)}><Title size={80}>🎲 → 🔑</Title><Title size={42}>くじ引きで 形を 決める</Title></Card></Pop>
        <Go d={at(0.3)} />
        <Pop d={at(0.34)}><Card style={col(560, 250)}><Title size={80}>🏠 🏡 🏠</Title><Title size={42}>となりの 鍵の 形は？</Title></Card></Pop>
      </Row>
      <Pop d={at(0.56)}><Title size={60} color={GREEN}>だれにも 言い当てられない</Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const open = Math.floor(interpolate(f, [at(0.62), at(0.88)], [0, 10], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  return (
    <Center gap={36}>
      <Row gap={60}>
        <Pop><Card color={C.red} style={col(680, 210)}><Title size={42} color={C.dim}>鍵の 形</Title><Title size={76} color={C.red}>100 種類だけ</Title></Card></Pop>
        <Pop d={at(0.3)}><Row gap={24}><Title size={130}>🥷</Title><Stack gap={10}><Title size={60}>🔑🔑🔑🔑🔑</Title><Title size={42}>100 本の 鍵束</Title></Stack></Row></Pop>
      </Row>
      <Row gap={18}>
        {Array.from({ length: 10 }, (_, k) => <div key={k} style={{ ...col(136, 170), gap: 4, background: k < open ? '#7f1d1d' : C.panel, border: `4px solid ${k < open ? '#ef4444' : C.line}`, borderRadius: 18 }}><Title size={70}>🏠</Title><Title size={32} color={k < open ? '#fff' : C.dim}>{k < open ? '開いた' : '🔒'}</Title></div>)}
      </Row>
      <Pop d={at(0.74)}><Title size={56} color={C.red}>どの家も、束の どれかで 開く</Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={40}><Card style={box(620)}><Title size={46}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(760)}><Title size={46}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={34}>
      {row('鍵の 形', 'リンクの 最後の 文字', 0)}
      {row('100 種類だけ', '10 万通りだけ', at(0.24))}
      {row('100 本の 鍵束', '全部 試す プログラム', at(0.42))}
      <Pop d={at(0.64)}><Title size={64} color={C.red}>CWE-334</Title></Pop>
      <Pop d={at(0.68)}><Title size={36} color={C.dim}>くじ引きの 値の 種類が、少なすぎる</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.16) }]} fontSize={31} width={1740} />
      <Caps items={[[at(0.18), '8　secrets：次の 番号は、だれにも 読めない', GREEN], [at(0.58), '8　でも、くじは 10 万通りしか 無い', C.red]]} />
    </Center>
  );
};
const Friend = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={50}>
        <Pop><Title size={150}>👩</Title><Title size={44}>花子さん</Title></Pop>
        <Pop d={at(0.04)}><Browser link={BAD.hanako} {...HANAKO} w={800} /></Pop>
        <Go d={at(0.3)} />
        <Pop d={at(0.32)}><Title size={150}>🧑</Title><Title size={44}>友だち</Title></Pop>
      </Row>
      <Pop d={at(0.5)}><Title size={48} color={C.dim}>ログインは 要らない</Title></Pop>
      <Pop d={at(0.66)}><Title size={56} color={C.gold}>「リンクを 知る人だけが 見られる」はず</Title></Pop>
    </Center>
  );
};
const Scan = () => {
  const at = useAt();
  const p = useGo(at(0.35), at(0.86));
  // 左に出した行の分は、数えに入れる（番号が進み始める前に「0 冊」と出さない）
  const f = useCurrentFrame();
  const n = Math.max(foundAt(p), BAD.first.slice(0, 5).filter((_, i) => f >= at(0.14 + i * 0.07)).length);
  return (
    <Center gap={26}>
      <Row gap={50}>
        <Stack gap={12}>
          <Title size={42}>🤖 太郎さんの プログラム</Title>
          {BAD.first.slice(0, 5).map((r, i) => (
            <Pop key={r.link} d={at(0.14 + i * 0.07)}><Card color={C.red} style={{ width: 940, boxSizing: 'border-box', padding: '10px 26px', display: 'flex', gap: 24, alignItems: 'center' }}><div style={{ width: 170 }}><Title size={32} color={C.dim}>{r.try} 回目</Title></div><Mono size={36} color={C.red}>{r.link}</Mono><div style={{ flex: 1, textAlign: 'right' }}><Title size={32}>{r.title}</Title></div></Card></Pop>
          ))}
          <Title size={36} color={C.dim}>…（99999 まで {num(BAD.tries)} 回）</Title>
        </Stack>
        <Stack gap={16}><Title size={36} color={C.dim}>{num(REC.families)} 冊（<span style={{ color: C.red }}>■</span> 1 つで 20 冊）</Title><Shelf found={foundAt(p)} cols={15} cell={40} /></Stack>
      </Row>
      <Title size={64} color={C.red}>{num(n)} 冊　見つかった</Title>
      <Note>手元の パソコンでの 記録：{BAD.seconds} 秒（1 秒に およそ {num(BAD.perSecond)} 回）</Note>
    </Center>
  );
};
const Hanako = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={60}>
        <Pop><Title size={150}>🧔</Title><Title size={46}>太郎さん</Title></Pop>
        <Pop d={at(0.06)}><Browser link={BAD.hanako} {...HANAKO} w={840} bad /></Pop>
        <Pop d={at(0.12)}><Card color={C.red} style={col(420, 240)}><Title size={60} color={C.red}>{num(BAD.hanakoTry)}</Title><Title size={44}>回目に 開いた</Title></Card></Pop>
      </Row>
      <Pop d={at(0.45)}><Title size={48} color={C.dim}>花子さんのことは 知らない。ねらってもいない</Title></Pop>
      <Pop d={at(0.76)}><Title size={64} color={C.gold}>だれのでも、よかった</Title></Pop>
    </Center>
  );
};

const Maps = () => {
  const at = useAt();
  return (
    <Center gap={38}>
      <Title size={48} color={C.gold}>🗺️ Google マップの 短い 共有 URL（2015 年 9 月 より前）</Title>
      <Pop d={at(0.1)}><Card style={{ padding: '24px 50px' }}><Mono size={62}>goo.gl/maps/</Mono><Mono size={62} color={C.red}>□□□□□</Mono><span style={{ marginLeft: 30, fontFamily: sans, fontWeight: 900, fontSize: 42, color: C.dim }}>5 文字＝約 9.2 億通り</span></Card></Pop>
      <Row gap={30}>
        <Pop d={at(0.38)}><Card color={C.gold} style={col(660, 230)}><Title size={42} color={C.dim}>研究者が 試した</Title><Title size={72} color={C.gold}>約 6,400 万個</Title></Card></Pop>
        <Go d={at(0.64)} />
        <Pop d={at(0.66)}><Card color={C.red} style={col(700, 230)}><Title size={42} color={C.dim}>だれかの 地図に 当たった</Title><Title size={72} color={C.red}>約 2,400 万個</Title></Card></Pop>
      </Row>
      <Note>論文「Gone in Six Characters」（Georgiev・Shmatikov、2016 年、arXiv:1604.02734）</Note>
    </Center>
  );
};
const Route = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop><Card color={C.red} style={{ ...box(1300), padding: '30px 40px' }}><Title size={90}>🏠 → → → 🏥</Title><div style={{ height: 14 }} /><Title size={46}>家から 病院までの 道順も、見つかった</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.34)}><Card style={col(640, 230)}><Title size={40} color={C.dim}>2015 年 9 月 15 日</Title><Title size={52}>Google に 連絡</Title></Card></Pop>
        <Go d={at(0.5)} />
        <Pop d={at(0.54)}><Card color={GREEN} style={col(760, 230)}><Title size={40} color={C.dim}>9 月 21 日 までに</Title><Title size={52} color={GREEN}>新しい URL は 11〜12 文字</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Webex = () => {
  const at = useAt();
  return (
    <>
      <div style={{ position: 'absolute', top: 88, left: 0, right: 0 }}><Title size={48} color={C.gold}>CVE-2014-0691　Cisco WebEx Meetings Server（1.1 より前）</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>会議の 番号の 種類が 足りない（NVD の 分類は 仲間の CWE-331）</Title></div>
      <CvssCard score="7.3" sev="High" source="NVD CVSS 3.0" at={at} chips={[['AV:N', 'ネット越しに 届く'], ['PR:N', 'ログインは 要らない'], ['AC:L', '難しい 条件が 無い']]} />
      <div style={{ position: 'absolute', bottom: 268, left: 0, right: 0 }}><Note>CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Note></div>
    </>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Pop><Card color={C.red} style={col(560, 240)}><Title size={42} color={C.dim}>前</Title><Title size={64} color={C.red}>🔑 100 種類</Title></Card></Pop>
        <Go d={at(0.1)} />
        <Pop d={at(0.12)}><Card color={GREEN} style={col(820, 240)}><Title size={42} color={C.dim}>これから</Title><Title size={64} color={GREEN}>🔑 数えきれない ほど</Title></Card></Pop>
      </Row>
      <Pop d={at(0.5)}><Row gap={36}><Title size={120}>🥷💦</Title><Title size={56} color={C.gold}>束にして 持ち歩けない ＝ 全部は 試せない</Title></Row></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.1) }]} fontSize={34} width={1740} />
      <Caps items={[[at(0.14), '7　16 バイト ＝ 128 ビットの くじ引き', GREEN]]} />
      <Pop d={at(0.64)}><Card color={GREEN} style={{ padding: '20px 40px' }}><Mono size={42} color={C.dim}>album.example/a/</Mono><Mono size={42} color={GREEN}>{OK.hanako}</Mono></Card></Pop>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={44}>🤖 同じ プログラムを、もう一度（{num(OK.tries)} 回）</Title>
      <Row gap={50}>
        <Pop><Card color={C.red} style={col(600, 230)}><Title size={40} color={C.dim}>前：5 桁の 数字</Title><Title size={90} color={C.red}>{num(BAD.found)} 冊</Title></Card></Pop>
        <Go d={at(0.24)} />
        <Pop d={at(0.28)}><Card color={GREEN} style={col(600, 230)}><Title size={40} color={C.dim}>直した後：22 文字</Title><Title size={90} color={GREEN}>{OK.found} 冊</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Card color={GREEN} style={{ ...box(1250), padding: '22px 36px' }}><Title size={46}>🧑 リンクを もらった 友だち　<span style={{ color: GREEN }}>{OK.friend}　開けた</span></Title></Card></Pop>
      <Note>どちらも 手元で 動かした 記録</Note>
    </Center>
  );
};
const Limit = () => {
  const at = useAt();
  const card = (icon: string, text: string, d: number) => <Pop d={d}><Card color={GREEN} style={col(500, 230)}><Title size={76}>{icon}</Title><Title size={40}>{text}</Title></Card></Pop>;
  return (
    <Center gap={50}>
      <Pop><Row gap={40}><Title size={90}>🔗 📤 👥</Title><Title size={52} color={C.red}>長い リンクも、転送されれば 開かれる</Title></Row></Pop>
      <Row gap={36}>
        {card('⏳', 'リンクの 期限', at(0.34))}
        {card('🛑', '共有を 止める ボタン', at(0.44))}
        {card('🔐', 'ログイン＋見てよい人', at(0.72))}
      </Row>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><div><Title size={56}>くじ引きの 質だけでなく</Title><Title size={84} color={C.gold}>くじの 数も 確かめる</Title></div></Pop>
      <Pop d={at(0.6)}><Title size={60}>秘密の リンクは <span style={{ color: GREEN }}>128 ビット以上</span></Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-334', '乱数の 種類が 少なすぎる'], ['OWASP Top 10:2025 A04', '暗号の 失敗'], ['ASVS V11.5.1', '秘密の 値は 128 ビット以上']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(620, 88), padding: '12px 30px' };
  return (
    <Center gap={28}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={46}>数字を 8 桁、1 億通りに 増やした</Title></Row>
      <Pop d={at(0.04)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.12) }]} fontSize={34} width={1500} /></Pop>
      <Pop d={at(0.34)}><Title size={44} color={C.gold}>アルバムは {num(REC.families)} 冊</Title></Pop>
      <Pop d={at(0.46)}><Title size={46}>10 万回 試すと、だれかの アルバムは 開く？</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.7)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　開かない</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　開く</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Title size={58} color={C.red}>B　開く（{num(HALF.tries)} 回で {HALF.found} 冊）</Title>
      {HALF.first.map((r, i) => (
        <Pop key={r.link} d={at(0.1 + i * 0.05)}><Card color={C.red} style={{ width: 1300, boxSizing: 'border-box', padding: '10px 32px', display: 'flex', gap: 30, alignItems: 'center' }}><div style={{ width: 260 }}><Title size={36} color={C.dim}>{num(r.try)} 回目</Title></div><Mono size={40} color={C.red}>{r.link}</Mono><div style={{ flex: 1, textAlign: 'right' }}><Title size={36}>{r.title}</Title></div></Card></Pop>
      ))}
      <Pop d={at(0.4)}><Title size={46} color={C.gold}>1 億 ÷ {num(REC.families)} 冊 ＝ 約 3 万回に 1 回 当たる</Title></Pop>
      <Pop d={at(0.7)}><Title size={46}>1 億 ÷ 1 秒 {num(HALF.perSecond)} 回 ＝ <span style={{ color: C.red }}>約 24 時間で 全部</span></Title></Pop>
      <Note>halfway.py を 手元で 動かした 記録（24 時間は 計算）</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="100 種類しかない鍵" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab118_short_link" />,
  code: Code,
  friend: Friend,
  scan: Scan,
  hanako: Hanako,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  maps: Maps,
  route: Route,
  webex: Webex,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st3: St3,
  fix: Fix,
  fixRec: FixRec,
  limit: Limit,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab118_short_link" at={useAt()} />,
};
