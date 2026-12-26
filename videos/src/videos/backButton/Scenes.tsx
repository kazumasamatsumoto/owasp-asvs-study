import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { useCurrentFrame } from 'remotion';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab103.json';

type Model = { guests: number; after: string; sessions: number; first: string; first_asked: number; reload: string; presses: number; seen: string[] };
type Real = { version: string; first: string; seen: string[] };
type Rec = { model: Model; chrome: Real };
const EX = REC.exercise as Rec;
const HALF = REC.halfway as Rec;
const SO = REC.solution as Rec;
const INK = '#222';
const SKY = '#7dd3fc';
/** 記録した HTML から、見出しと段落の文字を取り出す */
const texts = (html: string) => [...html.matchAll(/<(?:h1|p)>(.*?)<\/(?:h1|p)>/g)].map((m) => m[1]);
const [NAME, HOME, AWAY] = texts(EX.model.first);
const LOGIN = texts(EX.model.reload)[0];

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const wide = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;
const Big: React.FC<{ children: React.ReactNode; s?: number }> = ({ children, s = 110 }) => <div style={{ fontSize: s, lineHeight: 1.2 }}>{children}</div>;
const T: React.FC<{ s?: number; c?: string; children: React.ReactNode }> = ({ s = 44, c = INK, children }) => <div style={{ fontSize: s, color: c, lineHeight: 1.35 }}>{children}</div>;

/** ブラウザの窓。「戻る」のボタンを大きく出す。hot で光る */
const Win: React.FC<{ url?: string; w?: number; h?: number; hot?: boolean; tone?: string; children: React.ReactNode }> = ({ url = 'tabi.example', w = 860, h = 400, hot, tone = '#fff', children }) => (
  <div style={{ width: w, height: h, borderRadius: 22, overflow: 'hidden', background: tone, boxShadow: '0 24px 60px #0008', display: 'flex', flexDirection: 'column', fontFamily: sans, fontWeight: 900, color: INK }}>
    <div style={{ background: '#d6dbe3', padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 18 }}>
      <div style={{ width: 66, height: 66, borderRadius: 33, background: hot ? C.red : '#fff', color: hot ? '#fff' : '#666', fontSize: 44, lineHeight: '62px', textAlign: 'center', boxShadow: hot ? `0 0 0 8px ${C.gold}` : 'none' }}>←</div>
      <div style={{ flex: 1, background: '#fff', borderRadius: 30, padding: '8px 26px', fontFamily: mono, fontSize: 34, whiteSpace: 'nowrap' }}>{url}</div>
    </div>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, textAlign: 'center', padding: '10px 24px' }}>{children}</div>
  </div>
);
const Trip: React.FC = () => <><T s={52}>{NAME}</T><T s={42} c="#c1121f">{HOME}</T><T s={42} c="#c1121f">{AWAY}</T></>;

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={36}>
        <Win w={660} h={400}><T s={38} c="#666">ログアウトした 後の 画面</T><T s={48}>{LOGIN}</T></Win>
        <Pop d={at(0.42)}><div style={{ textAlign: 'center', whiteSpace: 'nowrap' }}><Title size={64} color={C.red}>← 戻る</Title><Title size={44}>1 回 押す</Title></div></Pop>
        <Pop d={at(0.55)}><Win url="tabi.example/trip/1018" w={780} h={400} hot tone="#fff7ed"><Trip /></Win></Pop>
      </Row>
      <Pop d={at(0.7)}><Title size={56}>家の 住所と、<span style={{ color: C.red }}>留守の 日</span>が 見える</Title></Pop>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（サイトも 人も 住所も 架空）</Title>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Card color={GREEN} style={col(740, 330)}><Big s={100}>🚪</Big><Title size={48}>ログアウト</Title><Title size={64} color={GREEN}>できている</Title></Card>
        <Pop d={at(0.4)}><Card color={C.red} style={col(740, 330)}><Big s={100}>📄</Big><Title size={48}>ブラウザの 控え</Title><Title size={64} color={C.red}>残っている</Title></Card></Pop>
      </Row>
      <Pop d={at(0.7)}><Row gap={40}><Title size={52}>ログアウトの 後の「戻る」</Title><Sticker>CWE-525</Sticker></Row></Pop>
    </Center>
  );
};

/** 窓口と、机。引き出しに写しが入る */
const Counter: React.FC<{ papers: boolean }> = ({ papers }) => (
  <div style={{ width: 560, height: 420, borderRadius: 20, background: '#1e3a5f', border: `6px solid ${SKY}`, boxSizing: 'border-box', textAlign: 'center', paddingTop: 20, fontFamily: sans, fontWeight: 900, color: '#fff' }}>
    <div style={{ fontSize: 44 }}>窓口</div>
    <div style={{ fontSize: 130, lineHeight: 1.3 }}>🧑‍💼</div>
    <div style={{ fontSize: 40, color: papers ? '#fff' : '#94a3b8' }}>{papers ? '📁 書類は 返って きた' : '書類を 見せる'}</div>
  </div>
);
const Desk: React.FC<{ who: string; label: string; copy: boolean; stamp?: boolean }> = ({ who, label, copy, stamp }) => (
  <div style={{ width: 760, height: 420, position: 'relative', fontFamily: sans, fontWeight: 900, textAlign: 'center' }}>
    <div style={{ fontSize: 120, lineHeight: 1.2 }}>{who}</div>
    <div style={{ fontSize: 38, color: C.text, height: 56 }}>{label}</div>
    <div style={{ background: '#a16207', height: 26, borderRadius: 8 }} />
    <div style={{ background: '#78350f', margin: '0 40px', height: 170, borderRadius: '0 0 12px 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 560, height: 120, background: '#451a03', border: '4px solid #d6b370', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, color: '#fff', fontSize: 40 }}>
        {copy ? <><span style={{ background: '#fff', color: C.red, padding: '6px 24px', borderRadius: 6 }}>📄 写し</span>引き出し</> : <span style={{ color: '#d6b370' }}>{stamp ? '引き出しは 空っぽ' : '引き出し'}</span>}
      </div>
    </div>
  </div>
);
const St1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={40}>
      <Row gap={70}><Counter papers={false} /><Desk who="👩" label="花子さんが、書類を 読む" copy={f >= at(0.72)} /></Row>
      <Pop d={at(0.45)}><Title size={52}>机の 係が、<span style={{ color: C.gold }}>気を きかせて 写しを 取る</span></Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={70}><Counter papers /><Desk who="🪑" label="花子さんは 帰った" copy /></Row>
      <Pop d={at(0.6)}><Title size={52}>引き出しの 写しは、<span style={{ color: C.red }}>そのまま</span></Title></Pop>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={26}>
        <Card color={C.gold} style={col(480, 350)}><Big>🕵️🪑</Big><Title size={40}>「さっきの 書類を」</Title></Card>
        <Go d={at(0.4)} />
        <Pop d={at(0.46)}><Card style={col(480, 350)}><Big>🧑‍💼💤</Big><Title size={40}>窓口には 聞かない</Title></Card></Pop>
        <Go d={at(0.66)} />
        <Pop d={at(0.7)}><Card color={C.red} style={col(480, 350)}><Big>📄👀</Big><Title size={40} color={C.red}>写しが 出てくる</Title></Card></Pop>
      </Row>
      <Pop d={at(0.8)}><Title size={52}>窓口は、<span style={{ color: C.red }}>見られた ことを 知らない</span></Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const line = (a: string, b: string, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={box(700)}><Title size={46}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={box(800)}><Title size={46}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={30}>
      {line('🧑‍💼 窓口', 'サーバー', at(0.02))}
      {line('🪑 机の 係', 'ブラウザ', at(0.18))}
      {line('📄 引き出しの 写し', 'キャッシュ（控え）', at(0.36))}
      <Pop d={at(0.68)}><Title size={44} color={C.dim}>CWE-525　大事な 情報が 入った、ブラウザの キャッシュ</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.35) }, { lines: [8], at: at(0.65) }]} fontSize={38} width={1640} />
      <Pop d={at(0.7)}><Title size={50}>書いて いないと、<span style={{ color: C.red }}>ブラウザが 控えを 残せる</span></Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.12) }]} fontSize={38} width={1640} />
      <Pop d={at(0.45)}><Title size={50}><Mono size={50} color={C.gold}>no-store</Mono> … <span style={{ color: GREEN }}>控えを、どこにも 残さないで</span></Title></Pop>
    </Center>
  );
};

const Server = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={40}>
        <Pop d={at(0.08)}><Card color={GREEN} style={col(760, 380)}><Title size={42}>使って、ログアウトした 人</Title><Title size={80}>{EX.model.guests} 人</Title><Title size={42}>サーバーに 残った ログインの 印</Title><Title size={80} color={GREEN}>{EX.model.sessions}</Title></Card></Pop>
        <Pop d={at(0.65)}><Win url="🔄 読み込み直す" w={800} h={380}><T s={54}>{LOGIN}</T></Win></Pop>
      </Row>
      <Pop d={at(0.75)}><Title size={52}>サーバーの 仕事は、<span style={{ color: GREEN }}>正しい</span></Title></Pop>
      <Title size={28} color={C.dim}>18 人は、この演習で 決めた 数。ロビーの パソコンで、同じ 窓を 順番に 使う</Title>
    </Center>
  );
};
const Back = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={40}>
        <Pop d={at(0.1)}><Win url="tabi.example/trip/1018" w={900} h={420} hot tone="#fff7ed"><Trip /></Win></Pop>
        <Pop d={at(0.42)}><Card color={C.red} style={col(680, 420)}><Title size={42}>この時、サーバーへの</Title><Title size={42}>問い合わせ</Title><Title size={130} color={C.red}>{EX.model.first_asked} 回</Title></Card></Pop>
      </Row>
      <Pop d={at(0.72)}><Title size={52}>サーバーの 記録にも、<span style={{ color: C.red }}>何も 残らない</span></Title></Pop>
    </Center>
  );
};
const Count = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = EX.model.seen.length;
  const open = Math.floor(((f - at(0.05)) / (at(0.5) - at(0.05))) * n);
  return (
    <Center gap={36}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 250px)', gap: 18 }}>
        {EX.model.seen.map((name, i) => (
          <div key={name} style={{ height: 116, borderRadius: 14, boxSizing: 'border-box', border: `4px solid ${i <= open ? C.red : C.line}`, background: i <= open ? '#fff7ed' : C.panel, color: i <= open ? INK : C.dim, fontFamily: sans, fontWeight: 900, textAlign: 'center', paddingTop: 10 }}>
            <div style={{ fontSize: 38 }}>{i <= open ? name : '？'}</div>
            <div style={{ fontSize: 26, color: '#c1121f' }}>{i <= open ? '住所・留守の日' : ''}</div>
          </div>
        ))}
      </div>
      <Pop d={at(0.35)}><Title size={60}>「戻る」を 押し続けると、<span style={{ color: C.red }}>{n} 人 全員</span></Title></Pop>
      <Pop d={at(0.7)}><Title size={42} color={SKY}>本物の Chrome 158 でも {EX.chrome.seen.length} 人（手元の 中だけで 確認）</Title></Pop>
      <Title size={28} color={C.dim}>予約ごとに URL が 違うので、控えも 1 人 1 枚ずつ 残る</Title>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={58} color={C.gold}>CVE-2020-15218（2021 年 1 月 13 日 NVD 掲載）</Title>
      <Pop d={at(0.1)}><Card color={C.fire} style={wide}><Title size={74}>iTop</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>会社の 機器や 問い合わせを 管理する ソフト（Combodo）</Title></Card></Pop>
      <Pop d={at(0.55)}><Card color={C.red} style={wide}><Title size={48}>ログアウト　→　<span style={{ color: C.red }}>← 戻る</span>　→　管理の 画面が 見えた</Title></Card></Pop>
    </Center>
  );
};
const Cause = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={40}>
        <Pop d={at(0.05)}><Card color={C.red} style={col(720, 330)}><Big s={90}>📄</Big><Title size={42}>管理の 画面が</Title><Title size={52} color={C.red}>控えられて いた</Title></Card></Pop>
        <Go d={at(0.5)} />
        <Pop d={at(0.55)}><Card color={GREEN} style={col(720, 330)}><Big s={90}>🔧</Big><Title size={42}>直した 版</Title><Title size={52} color={GREEN}>2.7.2 ／ 3.0.0</Title></Card></Pop>
      </Row>
      <Title size={28} color={C.dim}>CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Title>
    </Center>
  );
};
const Cvss = () => <CvssCard score="6.8" sev="Medium" source="CVSS 3.1（NVD）" at={useAt()} chips={[['UI:R', 'だれかの 操作が 必要'], ['I:N', '書き換えは できない'], ['C:H', '中身を 見られる 影響は 高い']]} />;

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={70}>
        <Pop d={at(0.08)}>
          <div style={{ width: 460, height: 420, background: '#fff', borderRadius: 12, position: 'relative', fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center', paddingTop: 34, boxSizing: 'border-box' }}>
            <div style={{ fontSize: 48 }}>花子さんの 書類</div>
            {[0, 1, 2].map((i) => <div key={i} style={{ height: 14, background: '#cbd5e1', margin: '26px 50px 0' }} />)}
            <div style={{ position: 'absolute', left: 60, bottom: 40, width: 340, boxSizing: 'border-box', border: `10px solid ${C.red}`, color: C.red, fontSize: 60, borderRadius: 14, transform: 'rotate(-8deg)', background: '#fffd' }}>写し禁止</div>
          </div>
        </Pop>
        <Pop d={at(0.5)}><Desk who="🕵️" label="次の人には、何も 出てこない" copy={false} stamp /></Pop>
      </Row>
      <Pop d={at(0.7)}><Title size={52}>判を 押すのは、<span style={{ color: GREEN }}>窓口（サーバー）の 仕事</span></Title></Pop>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={36}>
        <Pop d={at(0.08)}><Win w={860} h={380} hot><T s={38} c="#666">「戻る」を 押した 後</T><T s={54}>{texts(SO.model.first)[0]}</T></Win></Pop>
        <Pop d={at(0.65)}><Card color={GREEN} style={col(740, 380)}><Title size={42}>予約を 見られた 人</Title><Title size={84}><span style={{ color: C.red }}>{EX.model.seen.length} 人</span> → <span style={{ color: GREEN }}>{SO.model.seen.length} 人</span></Title></Card></Pop>
      </Row>
      <Pop d={at(0.78)}><Title size={46} color={SKY}>本物の Chrome 158 でも、{SO.chrome.seen.length} 人</Title></Pop>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.08)}><Card color={GREEN} style={wide}><Title size={46}>🧹 作る側：ログアウトの 返事に 付ける</Title><div style={{ height: 14 }} /><Mono size={46} color={C.gold}>Clear-Site-Data: "cache"</Mono><div style={{ height: 10 }} /><Title size={34} color={C.dim}>その サイトの 控えを 消すように、ブラウザに 頼む（https のとき）</Title></Card></Pop>
      <Pop d={at(0.6)}><Card color={GREEN} style={wide}><Title size={46}>🪟 使う側：共用の パソコンでは</Title><div style={{ height: 14 }} /><Title size={50} color={GREEN}>ログアウト → 窓を 全部 閉じる</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.1)}><div><Title size={64}>ログアウトで 消えるのは</Title><Title size={84} color={C.gold}>サーバーの 印だけ</Title></div></Pop>
      <Pop d={at(0.5)}><Title size={60}>本人だけの ページには、<Mono size={64} color={GREEN}>no-store</Mono></Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-525', '大事な 情報が 入った、ブラウザの キャッシュ'], ['OWASP Top 10:2025 A06', '安全でない 設計'], ['ASVS V14.3.2', 'no-store で ブラウザに 控えさせない']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(700, 110), padding: '24px 30px' };
  return (
    <Center gap={34}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>no-cache と 書いた。安全？</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.2) }]} fontSize={34} width={1500} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.62)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.76)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ 見える</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const line = (k: string, v: string, color: string, d: number) => <Pop d={d}><Card color={color} style={{ ...wide, display: 'flex', alignItems: 'center', padding: '18px 40px' }}><div style={{ width: 380, textAlign: 'left' }}><Mono size={56} color={color}>{k}</Mono></div><Title size={46}>{v}</Title></Card></Pop>;
  return (
    <Center gap={20}>
      <Title size={54} color={C.red}>B　まだ 見える</Title>
      {line('no-cache', '控えてよいが、使う 前に 聞いて', C.red, at(0.1))}
      {line('no-store', '控えを、残さないで', GREEN, at(0.3))}
      <Pop d={at(0.45)}><Title size={46}>「戻る」では、<span style={{ color: C.gold }}>聞かずに 出る ことが ある</span></Title></Pop>
      <Pop d={at(0.75)}><Title size={56}>no-cache の 記録：<span style={{ color: C.red }}>{HALF.model.seen.length} 人 全員が 見えた</span></Title></Pop>
      <Title size={28} color={C.dim}>惜しい 直し方（halfway.py）を 動かした 記録。Chrome 158 でも {HALF.chrome.seen.length} 人</Title>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="机に残った写し" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab103_back_button" />,
  code: Code,
  server: Server,
  back: Back,
  count: Count,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  cve: Cve,
  cause: Cause,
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
  outro: () => <OutroCard lab="lab103_back_button" at={useAt()} />,
};
