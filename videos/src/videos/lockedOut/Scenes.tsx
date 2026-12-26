import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { useCurrentFrame } from 'remotion';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab107.json';

const EX = REC.exercise;
const HALF = REC.halfway;
const step = (log: typeof EX.auction.log, who: string, what: string) => log.find((l) => l.who === who && l.what === what)!;
const yen = (n: number) => `${n.toLocaleString('en-US')} 円`;
const SO = REC.solution;
const INK = '#222';

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const wide = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;

/** 商品のページ。いちばん高い人の会員名が出ている */
const Item: React.FC<{ price: number; top: string; clock: string; w?: number; end?: boolean; mask?: string }> = ({ price, top, clock, w = 620, end, mask }) => (
  <div style={{ width: w, boxSizing: 'border-box', background: '#fff', borderRadius: 20, padding: '26px 34px', fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 18px 50px #0009' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28, color: '#64748b' }}><span>ゆきオークション</span><span style={{ color: '#dc2626' }}>⏰ {clock}</span></div>
    <div style={{ fontSize: 42, margin: '16px 0' }}>♨️ 温泉の 宿泊券（ペア）</div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}><span style={{ fontSize: 28, color: '#64748b' }}>{end ? '落札' : '今の 値段'}</span><span style={{ fontSize: 58 }}>{yen(price)}</span></div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 8 }}><span style={{ fontSize: 28, color: '#64748b' }}>{end ? '落札した 人' : 'いちばん 高い 人'}</span><span style={{ fontSize: 46, color: '#2563eb', fontFamily: mono }}>{mask ?? top}</span></div>
  </div>
);
/** ログインの画面 */
const Login: React.FC<{ user: string; pw: string; status: number; d: number; w?: number; right?: boolean }> = ({ user, pw, status, d, w = 720, right }) => {
  const field = (name: string, v: string) => <div style={{ marginBottom: 14 }}><div style={{ fontSize: 26, color: '#64748b' }}>{name}</div><div style={{ border: '3px solid #cbd5e1', borderRadius: 10, padding: '8px 18px', fontFamily: mono, fontSize: 38 }}>{v}</div></div>;
  const ok = status === 200;
  return (
    <div style={{ width: w, boxSizing: 'border-box', background: '#fff', borderRadius: 20, padding: '24px 34px', fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 18px 50px #0009' }}>
      {field('会員名', user)}
      {field(right ? 'パスワード（正しい）' : 'パスワード', pw)}
      <div style={{ minHeight: 84 }}><Pop d={d}><div style={{ background: ok ? '#dcfce7' : '#fee2e2', color: ok ? '#166534' : '#b91c1c', borderRadius: 12, padding: '14px 0', textAlign: 'center', fontSize: 36 }}>{ok ? '✅ 200　ログイン できました' : status === 429 ? '🔒 429　回数が 多すぎます' : '❌ 401　違います'}</div></Pop></div>
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  const L = step(EX.auction.log, 'hanako', 'login');
  return (
    <Center gap={34}>
      <Row gap={50}>
        <Pop><Item price={L.price} top={L.top} clock="終了まで 1 分" w={700} /></Pop>
        <Pop d={at(0.1)}><Login user="hanako" pw="●●●●●●●●●●" status={L.status} d={at(0.38)} right w={780} /></Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={58}>太郎さんが、<span style={{ color: C.red }}>わざと {REC.max} 回</span> 間違えた</Title></Pop>
      <Note>手元のテスト用アプリの記録（サイトも 人も 架空）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Item price={30000} top="hanako" clock="20:58" w={760} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
          <Card color={C.line} style={col(700, 180)}><Title size={44}>花子さんの パスワード</Title><Title size={44} color={C.dim}>❓ 知らない</Title></Card>
          <Pop d={at(0.5)}><Card color={C.red} style={col(700, 180)}><Title size={44}>花子さんの 会員名</Title><Title size={44} color={C.red}>👀 ページに 出ている</Title></Card></Pop>
        </div>
      </Row>
      <Pop d={at(0.75)}><Sticker>CWE-645</Sticker></Pop>
    </Center>
  );
};

/** 暗証番号の玄関 */
const Door: React.FC<{ name?: string; shut?: boolean; w?: number; note?: string; card?: boolean }> = ({ name = '🏢 マンションの 玄関', shut, w = 520, note, card }) => (
  <div style={{ width: w, height: 470, boxSizing: 'border-box', background: shut ? '#7f1d1d' : '#334155', border: `8px solid ${shut ? C.red : card ? GREEN : '#94a3b8'}`, borderRadius: '24px 24px 0 0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-evenly' }}>
    <Title size={38}>{name}</Title>
    {card ? <div style={{ fontSize: 130, lineHeight: 1.1 }}>🪪</div> : (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 70px)', gap: 10 }}>{[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <div key={n} style={{ background: '#e2e8f0', color: INK, borderRadius: 10, height: 62, lineHeight: '62px', textAlign: 'center', fontFamily: mono, fontWeight: 800, fontSize: 36 }}>{n}</div>)}</div>
    )}
    <Title size={40} color={shut ? '#fecaca' : C.gold}>{note ?? (shut ? '🔒 30 分 開きません' : '暗証番号を どうぞ')}</Title>
  </div>
);
const Who: React.FC<{ icon: string; children: React.ReactNode }> = ({ icon, children }) => <div style={{ width: 460, textAlign: 'center' }}><div style={{ fontSize: 170, lineHeight: 1.15 }}>{icon}</div><Title size={42}>{children}</Title></div>;
const St1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={36}>
      <Row gap={70}>
        <Pop d={at(0.55)}><Who icon="🦹">0001、0002、<br />0003……</Who></Pop>
        <Door shut={f >= at(0.36)} />
        <Pop d={at(0.76)}><Who icon="🛑"><span style={{ color: GREEN }}>{REC.max} 回で 止まる</span></Who></Pop>
      </Row>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={36}>
      <Row gap={70}>
        <Pop d={at(0.06)}><Who icon="😈">でたらめに {REC.max} 回</Who></Pop>
        <Door shut={f >= at(0.3)} />
        <Pop d={at(0.45)}><Who icon="👩">正しい 番号なのに<br /><span style={{ color: C.red }}>入れない</span></Who></Pop>
      </Row>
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
      {line('🚪 暗証番号の 玄関', 'ログイン', at(0.02))}
      {line('🔒 30 分 開かない', 'アカウントの ロック', at(0.18))}
      {line('😈 いたずらで 5 回', '他人の 名前で 5 回', at(0.38))}
      <Pop d={at(0.66)}><Title size={44} color={C.dim}>かかりすぎる アカウントの ロック　CWE-645</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.26) }, { lines: [9], at: at(0.5) }, { lines: [5], at: at(0.74) }]} fontSize={38} width={1600} />
      <Row gap={70}>
        <Pop d={at(0.28)}><Title size={42} color={C.red}>5　会員名ごとに 数える</Title></Pop>
        <Pop d={at(0.52)}><Title size={42} color={C.gold}>9　5 回で ロック</Title></Pop>
      </Row>
    </Center>
  );
};
const Five = () => {
  const at = useAt();
  const log = EX.auction.log.filter((l) => l.who === 'taro');
  return (
    <Center gap={14}>
      <Title size={44}>😈 太郎さんが 送った もの</Title>
      {log.map((l, i) => {
        const bid = l.what.startsWith('bid');
        return (
          <Pop key={l.at} d={bid ? at(0.76) : at(0.14 + i * 0.07)}>
            <Card color={bid ? C.gold : C.red} style={{ width: 1560, boxSizing: 'border-box', padding: '10px 44px', display: 'flex', alignItems: 'center' }}>
              <div style={{ width: 260, textAlign: 'left' }}><Mono size={36} color={C.dim}>{l.at}</Mono></div>
              <div style={{ flex: 1, textAlign: 'left' }}>{bid ? <Title size={38}><div style={{ textAlign: 'left' }}>自分の 名前で {yen(l.price)}を 入札</div></Title> : <Mono size={36}>{l.what}</Mono>}</div>
              <Mono size={40} color={bid ? C.gold : C.red}>{l.status}</Mono>
            </Card>
          </Pop>
        );
      })}
      <Pop d={at(0.56)}><Title size={44}>5 回目で、<span style={{ color: C.red }}>hanako が {REC.lockMinutes} 分 ロック</span></Title></Pop>
    </Center>
  );
};
const Lock = () => {
  const at = useAt();
  const L = step(EX.auction.log, 'hanako', 'login');
  return (
    <Center gap={44}>
      <Row gap={60}><Who icon="👩">花子さん<br /><Mono size={38} color={C.dim}>{L.at}</Mono></Who><Login user="hanako" pw="hanako0815" status={L.status} d={at(0.62)} right w={860} /></Row>
      <Pop d={at(0.72)}><Title size={54}>合っているのに、<span style={{ color: C.red }}>確かめても もらえない</span></Title></Pop>
    </Center>
  );
};
const Lost = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={60}><Item price={EX.auction.price} top={EX.auction.winner} clock="21:00 終了" w={820} end /><Pop d={at(0.4)}><Who icon="😈">太郎さんが 落札</Who></Pop></Row>
      <Pop d={at(0.6)}><Title size={50}>花子さんは、<span style={{ color: C.red }}>入札 できない まま</span></Title></Pop>
    </Center>
  );
};
const All = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={36}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 380px)', gap: 20 }}>
        {REC.bidders.map((n, i) => {
          const s = EX.everyone.status[n as keyof typeof EX.everyone.status];
          const on = f >= at(0.3 + i * 0.03);
          return <Card key={n} color={on ? C.red : C.line} style={{ padding: '18px 10px', textAlign: 'center' }}><Mono size={40}>{n}</Mono><div style={{ height: 8 }} /><Mono size={36} color={on ? C.red : C.dim}>{on ? `🔒 ${s}` : '……'}</Mono></Card>;
        })}
      </div>
      <Pop d={at(0.7)}><Title size={56}>{EX.everyone.sent} 回の 間違いで、<span style={{ color: C.red }}>{EX.everyone.out} 人 全員</span></Title></Pop>
      <Note>人数と 回数は、この演習で 決めた 値</Note>
    </Center>
  );
};

const Ebay = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={52} color={C.gold}>CWE-645 の 説明に 載っている 例：eBay</Title>
      <Row gap={30}>
        <Pop d={at(0.42)}><Card style={col(470, 270)}><Title size={60}>👀</Title><Title size={38}>いちばん 高い 人の<br />名前を 見る</Title></Card></Pop>
        <Go d={at(0.58)} />
        <Pop d={at(0.62)}><Card color={C.red} style={col(470, 270)}><Title size={60}>❌❌❌</Title><Title size={38}>その 名前で<br />3 回 間違える</Title></Card></Pop>
        <Go d={at(0.76)} />
        <Pop d={at(0.8)}><Card color={C.red} style={col(470, 270)}><Title size={60}>🔒</Title><Title size={38}>締め出して、<br />自分が 入札</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Cve = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={54} color={C.gold}>CVE-2026-105866（2026 年 10 月 NVD に 登録）</Title>
      <Pop d={at(0.2)}><Card color={C.fire} style={wide}><Title size={74}>Payload</Title><div style={{ height: 10 }} /><Title size={38} color={C.dim}>サイトの 記事や 写真を 管理する 部品（CMS）</Title></Card></Pop>
      <Pop d={at(0.55)}><Title size={46}>ログイン なしで、<span style={{ color: C.red }}>ほかの人を ロック</span></Title></Pop>
      <Pop d={at(0.75)}><Title size={40}>直した 版：<span style={{ color: GREEN }}>3.90.0</span></Title></Pop>
      <Note>CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Note>
    </Center>
  );
};
const Cvss = () => <CvssCard score="7.5" sev="High" at={useAt()} chips={[['PR:N', 'ログインは いらない'], ['C:N', '情報は 漏れない'], ['A:H', '止まる 影響が 大きい']]} />;

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={50}>
        <Pop d={at(0.55)}><div style={{ width: 300 }}><div style={{ fontSize: 150, textAlign: 'center' }}>😈</div></div></Pop>
        <Door name="正面の 玄関" shut={useCurrentFrame() >= at(0.62)} w={480} />
        <Pop d={at(0.12)}><Door name="住人用の ドア" card w={480} note="前に 入れた 人" /></Pop>
        <Pop d={at(0.76)}><div style={{ width: 300, textAlign: 'center' }}><div style={{ fontSize: 150 }}>👩</div><Title size={42} color={GREEN}>入れる</Title></div></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.13) }, { lines: [6], at: at(0.52) }]} fontSize={36} width={1720} />
      <Row gap={60}>
        <Pop d={at(0.2)}><Title size={40} color={GREEN}>5　いつもの 端末か 確かめる</Title></Pop>
        <Pop d={at(0.56)}><Title size={40} color={GREEN}>6　2 つに 分けて 数える</Title></Pop>
      </Row>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  const L = step(SO.auction.log, 'hanako', 'login');
  return (
    <Center gap={36}>
      <Row gap={44}>
        <Login user="hanako" pw="hanako0815" status={L.status} d={at(0.32)} right w={760} />
        <Go d={at(0.5)} />
        <Pop d={at(0.56)}><Item price={SO.auction.price} top={SO.auction.winner} clock="21:00 終了" w={720} end /></Pop>
      </Row>
      <Pop d={at(0.78)}><Title size={42}>はじめての 端末からは、{SO.guess.sent} 個 試しても、<span style={{ color: GREEN }}>{SO.guess.checked} 回で 止まる</span></Title></Pop>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.1)}><Card color={GREEN} style={wide}><Title size={46}>📧 メールで 再設定すれば、ロックも 解ける</Title><div style={{ height: 14 }} /><Title size={38} color={C.dim}>Payload も、3.90.0 で この 直し方を 入れた</Title></Card></Pop>
      <Pop d={at(0.74)}><Card color={GREEN} style={wide}><Title size={46}>🙈 会員名は 伏せ字で 出す</Title><div style={{ height: 14 }} /><Mono size={42} color={C.dim}>hanako → h*****</Mono></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.1)}><div><Title size={60}>ロックは、</Title><Title size={84} color={C.red}>他人を 締め出す 道具にも なる</Title></div></Pop>
      <Pop d={at(0.5)}><Title size={56}><span style={{ color: GREEN }}>いつもの 端末</span>と <span style={{ color: GREEN }}>はじめての 端末</span>を、分けて 数える</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-645', 'かかりすぎる アカウントの ロック'], ['OWASP Top 10:2025 A07', '認証の 失敗（近い 分類）'], ['ASVS V6.1.1・V6.3.1', '総当たりと、わざとの ロックを 防ぐ']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(700, 110), padding: '24px 30px' };
  return (
    <Center gap={28}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>IP アドレスごとに 数える。安全？</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.26) }]} fontSize={32} width={1500} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.68)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const G = HALF.guess;
  return (
    <Center gap={36}>
      <Title size={58} color={C.red}>B　まだ 危ない</Title>
      <Row gap={36}>
        <Pop d={at(0.38)}><Card color={C.gold} style={col(620, 290)}><Title size={42} color={C.dim}>使った IP アドレス</Title><Title size={90} color={C.gold}>{G.addrs} 個</Title><Title size={36} color={C.dim}>1 個で 5 回まで</Title></Card></Pop>
        <Go d={at(0.68)} />
        <Pop d={at(0.7)}><Card color={C.red} style={col(620, 290)}><Title size={42} color={C.dim}>{G.checked} 回目で 当たり</Title><Mono size={72} color={C.red}>{G.hit}</Mono><Title size={36} color={C.dim}>名前 ＋ 誕生日（8 月 15 日）</Title></Card></Pop>
      </Row>
      <Pop d={at(0.84)}><Title size={46}>直した コードなら、IP を 変えても <span style={{ color: GREEN }}>{SO.guess.checked} 回まで</span></Title></Pop>
      <Note>惜しい 直し方（halfway.py）を 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="暗証番号の玄関" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab107_locked_out" />,
  code: Code,
  five: Five,
  lock: Lock,
  lost: Lost,
  all: All,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  ebay: Ebay,
  cve: Cve,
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
  outro: () => <OutroCard lab="lab107_locked_out" at={useAt()} />,
};
