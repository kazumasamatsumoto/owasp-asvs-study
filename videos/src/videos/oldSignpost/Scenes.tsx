import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { useCurrentFrame } from 'remotion';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab102.json';

type Rec = { during: string; left: Record<string, string>; opened: number; reached: number; stolen: number; first: string | null; hanako: { saw: string; sent: Record<string, string> }; typed: string[] };
const EX = REC.exercise as unknown as Rec;
const HALF = REC.halfway as unknown as Rec;
const SO = REC.solution as unknown as Rec;
const INK = '#222';
const SKY = '#7dd3fc';
const HOST = 'fuku.mochi.example';

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const wide = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;

/** ブラウザの窓。URL を大きく出す */
const Win: React.FC<{ url: string; w?: number; h?: number; tone?: string; children: React.ReactNode }> = ({ url, w = 860, h = 400, tone = '#fff', children }) => (
  <div style={{ width: w, height: h, borderRadius: 22, overflow: 'hidden', background: tone, boxShadow: '0 24px 60px #0008', display: 'flex', flexDirection: 'column', fontFamily: sans, fontWeight: 900, color: INK }}>
    <div style={{ background: '#d6dbe3', padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 16 }}>
      <span style={{ fontSize: 30 }}>🔒</span>
      <div style={{ flex: 1, background: '#fff', borderRadius: 30, padding: '8px 26px', fontFamily: mono, fontSize: 36, whiteSpace: 'nowrap' }}>{url}</div>
    </div>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, textAlign: 'center', padding: '10px 24px' }}>{children}</div>
  </div>
);
const T: React.FC<{ s?: number; c?: string; children: React.ReactNode }> = ({ s = 44, c = INK, children }) => <div style={{ fontSize: s, color: c, lineHeight: 1.3 }}>{children}</div>;

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={40}>
        <Win url={HOST} w={820} h={360}><T s={36} c="#666">去年の 福袋の メールから</T><T s={64}>🎍 リンクを 開いただけ</T></Win>
        <Go d={at(0.5)} />
        <Pop d={at(0.55)}><Card color={C.red} style={col(720, 360)}><Title size={42}>知らない人に 開かれた</Title><Title size={44}>マイページ</Title><Title size={130} color={C.red}>{EX.stolen} 人</Title></Card></Pop>
      </Row>
      <Pop d={at(0.3)}><Title size={56}>URL は、<span style={{ color: C.gold }}>本物の お店の もの</span></Title></Pop>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（お店も 人も 架空。通信は していない）</Title>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Card color={GREEN} style={col(740, 330)}><div style={{ fontSize: 100, lineHeight: 1.2 }}>🗑️</div><Title size={48}>福袋の ページ</Title><Title size={64} color={GREEN}>消した</Title></Card>
        <Pop d={at(0.5)}><Card color={C.red} style={col(740, 330)}><div style={{ fontSize: 100, lineHeight: 1.2 }}>🪧</div><Title size={48}>ページへの 案内</Title><Title size={64} color={C.red}>残っている</Title></Card></Pop>
      </Row>
      <Pop d={at(0.75)}><Row gap={40}><Title size={52}>サブドメインの 乗っ取り</Title><Sticker>CWE-672</Sticker></Row></Pop>
    </Center>
  );
};

/** 駅前の案内板 */
const Board: React.FC<{ off?: boolean; w?: number }> = ({ off, w = 560 }) => (
  <div style={{ width: w, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: off ? 0.35 : 1 }}>
    <div style={{ width: w, boxSizing: 'border-box', background: '#14532d', border: '10px solid #d6b370', borderRadius: 14, padding: '24px 20px', textAlign: 'center', fontFamily: sans, fontWeight: 900, color: '#fff' }}>
      <div style={{ fontSize: 34, color: '#fde68a' }}>駅前の 案内板</div>
      <div style={{ fontSize: 50, lineHeight: 1.35, textDecoration: off ? 'line-through' : undefined }}>福袋は、<br />3 番の お店へ →</div>
    </div>
    <div style={{ width: 26, height: 90, background: '#8a6a35' }} />
  </div>
);
/** 貸し店舗 3 軒。3 番だけ中身が変わる */
const Shops: React.FC<{ icon: string; name: string; color: string; note?: string }> = ({ icon, name, color, note }) => (
  <Row gap={18}>
    {[1, 2, 3].map((n) => {
      const me = n === 3;
      return (
        <div key={n} style={{ width: me ? 390 : 170, height: me ? 350 : 250, alignSelf: 'flex-end', boxSizing: 'border-box', background: me ? '#fffbeb' : '#475569', border: `6px solid ${me ? color : '#64748b'}`, borderRadius: 14, overflow: 'hidden', fontFamily: sans, fontWeight: 900, textAlign: 'center' }}>
          <div style={{ background: me ? color : '#64748b', color: '#111', fontSize: 36, padding: '6px 0' }}>{n} 番</div>
          {me && <><div style={{ fontSize: 110, lineHeight: 1.3 }}>{icon}</div><div style={{ fontSize: 42, color: INK }}>{name}</div>{note && <div style={{ fontSize: 28, color: '#666' }}>{note}</div>}</>}
        </div>
      );
    })}
  </Row>
);
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={70}>
        <Pop d={at(0.55)}><Board /></Pop>
        <Pop d={at(0.1)}><Shops icon="🍡" name="おもちの お店" color={GREEN} note="お正月だけ" /></Pop>
      </Row>
      <Pop d={at(0.75)}><Title size={52}>案内板を 見て、<span style={{ color: GREEN }}>3 番に 来てもらう</span></Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const taken = f >= at(0.62);
  return (
    <Center gap={40}>
      <Row gap={70}>
        <Board />
        <Shops icon={taken ? '🎭' : '🚪'} name={taken ? 'そっくりの お店' : '空き'} color={taken ? C.red : '#94a3b8'} note={taken ? '中は 知らない人' : '返した'} />
      </Row>
      <Pop d={at(0.3)}><Title size={52}>案内板は、<span style={{ color: C.red }}>そのまま</span></Title></Pop>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={26}>
        <Card color={GREEN} style={col(470, 350)}><div style={{ fontSize: 110, lineHeight: 1.2 }}>🪧</div><Title size={42}>案内板は 本物</Title></Card>
        <Go d={at(0.35)} />
        <Pop d={at(0.42)}><Card color={C.gold} style={col(470, 350)}><div style={{ fontSize: 110, lineHeight: 1.2 }}>🙋🪪</div><Title size={42}>会員証を 見せる</Title></Card></Pop>
        <Go d={at(0.68)} />
        <Pop d={at(0.72)}><Card color={C.red} style={col(470, 350)}><div style={{ fontSize: 110, lineHeight: 1.2 }}>🎭📸</div><Title size={42} color={C.red}>写しを 取られる</Title></Card></Pop>
      </Row>
      <Pop d={at(0.25)}><Title size={52}>だから、<span style={{ color: C.gold }}>疑わない</span></Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const line = (a: string, b: string, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={box(700)}><Title size={46}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={box(800)}><Title size={46}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={26}>
      {line('🪧 駅前の 案内板', 'DNS（名前の 案内）', at(0.02))}
      {line('🏬 貸し店舗の 3 番', 'クラウドの ページ置き場', at(0.12))}
      {line('🪪 会員証', 'ログインの Cookie', at(0.24))}
      <Pop d={at(0.45)}><Title size={60} color={C.red}>サブドメインの 乗っ取り</Title></Pop>
      <Pop d={at(0.72)}><Title size={44} color={C.dim}>CWE-672　手放した ものを、使い続ける</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={20}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.2) }, { lines: [9], at: at(0.42) }, { lines: [13], at: at(0.64) }]} fontSize={28} width={1780} />
      <Pop d={at(0.7)}><Title size={46}>Cookie は、<span style={{ color: C.red }}>福袋の サイトにも 送られる</span></Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [9, 10], at: at(0.12) }, { lines: [14], at: at(0.52) }]} fontSize={36} width={1600} />
      <Pop d={at(0.6)}><Title size={44}><Mono size={44} color={C.gold}>__Host-</Mono> … <span style={{ color: GREEN }}>ログインした サイトにだけ 送る</span> 印</Title></Pop>
    </Center>
  );
};

const Take = () => {
  const at = useAt();
  const [from, to] = Object.entries(EX.left)[0];
  return (
    <Center gap={40}>
      <Card color={C.gold} style={wide}><Title size={38} color={C.dim}>片付けた 後の 案内（DNS）</Title><div style={{ height: 14 }} /><Mono size={42} color={C.gold}>{`${from} → ${to}`}</Mono></Card>
      <Row gap={36}>
        <Pop d={at(0.3)}><Card style={col(640, 290)}><Title size={40}>クラウドの 名前</Title><Mono size={50} color={SKY}>mochi-fuku</Mono><Title size={44}>空き</Title></Card></Pop>
        <Go d={at(0.65)} />
        <Pop d={at(0.7)}><Card color={C.red} style={col(640, 290)}><Title size={40}>クラウドの 名前</Title><Mono size={50} color={SKY}>mochi-fuku</Mono><Title size={44} color={C.red}>🎭 知らない人の もの</Title></Card></Pop>
      </Row>
      <Title size={28} color={C.dim}>この演習の クラウドの 決まり。持ち主を 確かめる クラウドも ある</Title>
    </Center>
  );
};
const Hanako = () => {
  const at = useAt();
  const [k, v] = Object.entries(EX.hanako.sent)[0];
  const [a, b] = EX.hanako.saw.split('。');
  return (
    <Center gap={36}>
      <Row gap={36}>
        <Pop d={at(0.12)}><Win url={HOST} w={880} h={400} tone="#fff7ed"><T s={44}>{a}</T><T s={36} c="#666">{b}</T><T s={30} c="#c1121f">🎭　出したのは、知らない人</T></Win></Pop>
        <Go d={at(0.6)} />
        <Pop d={at(0.65)}><Card color={C.red} style={col(680, 400)}><Title size={42}>知らない人に 届いた</Title><Mono size={60} color={C.red}>{`${k}=${v}`}</Mono><Title size={38} color={C.dim}>花子さんの ログインの Cookie</Title></Card></Pop>
      </Row>
      <Pop d={at(0.8)}><Title size={54}><span style={{ color: C.gold }}>開いた 時点で</span>、もう 届いている</Title></Pop>
    </Center>
  );
};
const Bar: React.FC<{ n: number; label: string; color: string }> = ({ n, label, color }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 30, width: 1600 }}>
    <div style={{ width: 620, display: 'flex', justifyContent: 'flex-end' }}><Title size={42}>{label}</Title></div>
    <div style={{ width: Math.max(8, (n / EX.opened) * 640), height: 84, background: color, borderRadius: 10 }} />
    <Title size={72} color={color}>{n} 人</Title>
  </div>
);
const Count = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={48}>去年の メールが 届いている 会員　4,200 人</Title>
      <Pop d={at(0.15)}><Bar n={EX.opened} label="リンクを 開いた" color={SKY} /></Pop>
      <Pop d={at(0.45)}><Bar n={EX.stolen} label="マイページを 開かれた" color={C.red} /></Pop>
      <Pop d={at(0.75)}><Title size={52}>届いた Cookie を 付けるだけ。<span style={{ color: C.red }}>パスワードは 要らない</span></Title></Pop>
      <Title size={28} color={C.dim}>会員の 数と、開き直す 割合・ログイン中の 割合は、この演習で 決めた数</Title>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={58} color={C.gold}>CVE-2023-36474（2023 年 6 月 28 日 NVD 掲載）</Title>
      <Pop d={at(0.15)}><Card color={C.fire} style={wide}><Title size={74}>Interactsh</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>セキュリティの 検査に 使う 道具。1.0.0 より 前の サーバー</Title></Card></Pop>
      <Pop d={at(0.6)}><Card color={C.red} style={wide}><Title size={38}>最初から 作られる 案内</Title><div style={{ height: 14 }} /><Mono size={44} color={C.gold}>app.（自分の 名前） → projectdiscovery.github.io</Mono></Card></Pop>
    </Center>
  );
};
const Cause = () => {
  const at = useAt();
  const b = (icon: string, head: string, val: string, color: string) => <Card color={color} style={{ ...col(500, 330), padding: '20px 16px' }}><div style={{ fontSize: 80, lineHeight: 1.2 }}>{icon}</div><Title size={38}>{head}</Title><Title size={50} color={color}>{val}</Title></Card>;
  return (
    <Center gap={40}>
      <Row gap={24}>
        <Pop d={at(0.03)}>{b('🪧', '案内の 先', 'ページ置き場', C.gold)}</Pop>
        <Go d={at(0.24)} />
        <Pop d={at(0.27)}>{b('🚪', '自分の ページ', '用意していない', C.red)}</Pop>
        <Go d={at(0.44)} />
        <Pop d={at(0.48)}>{b('🎭', '別の人が', 'ページを 出せた', C.red)}</Pop>
      </Row>
      <Pop d={at(0.74)}><Title size={52}>1.0.0 から、<span style={{ color: GREEN }}>案内を 作るかどうか 選べる</span></Title></Pop>
      <Title size={28} color={C.dim}>CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Title>
    </Center>
  );
};
const Cvss = () => <CvssCard score="6.1" sev="Medium" source="CVSS 3.1（NVD）" at={useAt()} chips={[['PR:N', 'ログインは 不要'], ['UI:R', 'だれかが 開く 必要'], ['8.2 High', 'GitHub の 採点']]} />;

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={50}>
        <Pop d={at(0.1)}><div style={{ textAlign: 'center' }}><Title size={46} color={GREEN}>① 案内板を 外す</Title><div style={{ height: 20 }} /><Board off w={500} /></div></Pop>
        <Go d={at(0.3)} />
        <Pop d={at(0.34)}><Card style={col(460, 330)}><Title size={46} color={GREEN}>② お店を 返す</Title><div style={{ fontSize: 120, lineHeight: 1.2 }}>🚪</div></Card></Pop>
        <Pop d={at(0.62)}><Card color={GREEN} style={col(460, 330)}><div style={{ fontSize: 110, lineHeight: 1.2 }}>🪪</div><Title size={44}>会員証は<br />本店だけで</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={36}>
        <Pop d={at(0.15)}><Win url={HOST} w={860} h={360}><T s={84}>🍃</T><T s={50}>{SO.hanako.saw}</T></Win></Pop>
        <Pop d={at(0.6)}><Card color={GREEN} style={col(740, 360)}><Title size={42}>知らない人の ページに 着いた</Title><Title size={84}><span style={{ color: C.red }}>{EX.reached} 人</span> → <span style={{ color: GREEN }}>{SO.reached} 人</span></Title></Card></Pop>
      </Row>
      <Pop d={at(0.75)}><Title size={52}>開かれた マイページも、<span style={{ color: GREEN }}>{SO.stolen} 人</span></Title></Pop>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.06)}><Card color={GREEN} style={wide}><Title size={50}>⏳ 案内を 消して、<span style={{ color: GREEN }}>時間を 置いてから</span> ページを 消す</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>DNS の 答えは、決めた 時間（TTL）だけ 覚えられている</Title></Card></Pop>
      <Pop d={at(0.62)}><Card color={GREEN} style={wide}><Title size={50}>📋 案内の 一覧を、<span style={{ color: GREEN }}>定期的に 見直す</span></Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>行き先が もう 無い 案内を 見つけたら、消す</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.1)}><div><Title size={64}>片付けは</Title><Title size={84} color={GREEN}>案内が 先、ページが 後</Title></div></Pop>
      <Pop d={at(0.5)}><Title size={60}>ログインの Cookie は、<span style={{ color: C.gold }}>そのサイトにだけ</span> 送る</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-672', '手放した ものを 使い続ける'], ['OWASP Top 10:2025 A02', 'セキュリティの 設定ミス'], ['ASVS V3.3.3', 'Cookie の 名前に __Host- を 付ける']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(700, 110), padding: '24px 30px' };
  return (
    <Center gap={34}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>Cookie は 直した。案内は 残した。安全？</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [13], at: at(0.14) }, { lines: [9], at: at(0.32) }]} fontSize={34} width={1500} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.66)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <Title size={60} color={GREEN}>B　まだ 危ない</Title>
      <Row gap={30}>
        <Pop d={at(0.15)}><Card color={GREEN} style={col(560, 370)}><Title size={42}>Cookie で 開かれた</Title><Title size={42}>マイページ</Title><Title size={90} color={GREEN}>{HALF.stolen} 人</Title></Card></Pop>
        <Pop d={at(0.4)}><Win url={HOST} w={900} h={370} tone="#fff7ed"><T s={40}>もう一度 ログインしてください</T><div style={{ border: '4px solid #999', borderRadius: 12, padding: '8px 40px', fontSize: 44, background: '#fff' }}>{HALF.typed[0]}　●●●●●●</div><T s={34} c="#c1121f">🎭　知らない人に 届く</T></Win></Pop>
      </Row>
      <Pop d={at(0.75)}><Title size={50}><span style={{ color: C.gold }}>本物の URL</span> だから、信じてしまう</Title></Pop>
      <Title size={28} color={C.dim}>惜しい 直し方（halfway.py）を 動かした 記録</Title>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="駅前に残った案内板" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab102_leftover_signpost" />,
  code: Code,
  take: Take,
  hanako: Hanako,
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
  outro: () => <OutroCard lab="lab102_leftover_signpost" at={useAt()} />,
};
