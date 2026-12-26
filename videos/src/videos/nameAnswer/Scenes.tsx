import { interpolate, useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab117.json';

const BAD = REC.exercise;
const OK = REC.solution;
const HALF = REC.halfway;
const INK = '#222';
const SEC = BAD.copy.seconds;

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
/** 絵の文字。記録した PNG をそのまま見せる */
const Pic: React.FC<{ src?: string; w?: number }> = ({ src = BAD.copy.image, w = 480 }) => <img src={src} style={{ width: w, height: w / 3, imageRendering: 'pixelated', borderRadius: 12, border: '4px solid #94a3b8', boxSizing: 'border-box' }} />;
/** チケット売り場の画面 */
const Shop: React.FC<{ children?: React.ReactNode; w?: number; typed?: string; pic?: string; bad?: boolean; picW?: number }> = ({ children, w = 760, typed, pic, bad, picW = 480 }) => (
  <div style={{ background: '#fff', borderRadius: 26, width: w, overflow: 'hidden', border: `6px solid ${bad ? '#ef4444' : '#cbd5e1'}`, boxShadow: '0 18px 50px #0009', boxSizing: 'border-box', fontFamily: sans, fontWeight: 900, color: INK }}>
    <div style={{ background: '#e2e8f0', padding: '12px 28px', fontSize: 34, whiteSpace: 'nowrap', textAlign: 'center' }}>🎫　初夢ライブ（{REC.perOrder} 枚まで）</div>
    <div style={{ padding: '20px 28px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <div style={{ fontSize: 32 }}>絵の文字を 入れてください</div>
      <Pic src={pic} w={picW} />
      <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
        <div style={{ width: 280, height: 66, boxSizing: 'border-box', border: '4px solid #94a3b8', borderRadius: 12, fontFamily: mono, fontSize: 42, textAlign: 'center' }}>{typed}</div>
        <div style={{ background: '#1d4ed8', color: '#fff', borderRadius: 12, padding: '6px 34px', fontSize: 38 }}>買う</div>
      </div>
      {children}
    </div>
  </div>
);
/** 300 席の座席表（1 つの点が 2 席）。from から to までのフレームで埋まっていく */
const Seats: React.FC<{ from?: number; to?: number; taken?: number; cell?: number; cols?: number }> = ({ from = 0, to = 1, taken = REC.seats, cell = 34, cols = 25 }) => {
  const f = useCurrentFrame();
  const n = REC.seats / REC.perOrder;
  const on = Math.round(interpolate(f, [from, Math.max(from + 1, to)], [0, taken / REC.perOrder], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${cell}px)`, gap: 8 }}>
      {Array.from({ length: n }, (_, k) => <div key={k} style={{ width: cell, height: cell, borderRadius: 7, background: k < on ? '#ef4444' : '#334155' }} />)}
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={60}>
        <Pop><Shop typed={BAD.copy.word} w={640} picW={450} bad /></Pop>
        <Stack gap={20}>
          <Title size={40} color={C.dim}>会場の {REC.seats} 席（<span style={{ color: C.red }}>■</span> 1 つで 2 席）</Title>
          <Seats from={at(0.12)} to={at(0.42)} />
          <Pop d={at(0.42)}><Title size={46} color={C.red}>全部、太郎さん 1 人</Title></Pop>
        </Stack>
      </Row>
      <Pop d={at(0.24)}><Title size={72} color={C.red}>{REC.seats} 席を、{SEC} 秒で 買い占め</Title></Pop>
      <Note>手元の テスト用アプリの 記録（お店も 人も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Pop><Stack><Title size={44}>絵の 文字</Title><Pic w={660} /></Stack></Pop>
        <Pop d={at(0.38)}><Title size={100} color={C.fire}>＝</Title></Pop>
        <Pop d={at(0.4)}><Stack><Title size={44}>絵の ファイル名</Title><Card color={C.red} style={col(660, 220)}><span><Mono size={84} color={C.red}>{BAD.copy.word}</Mono><Mono size={84} color={C.dim}>.png</Mono></span></Card></Stack></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={60} color={C.gold}>答えが、名前に 書いてあった</Title></Pop>
      <Pop d={at(0.84)}><Sticker>CWE-804</Sticker></Pop>
    </Center>
  );
};

const Riddle: React.FC = () => <div style={{ ...col(600, 270), background: '#fff7e0', border: '8px solid #d97706', borderRadius: 24, fontFamily: sans, fontWeight: 900, color: INK }}><div style={{ fontSize: 32, color: '#92400e' }}>おもて：なぞなぞ</div><div style={{ fontSize: 42, lineHeight: 1.35 }}>パンはパンでも<br />食べられないパンは？</div></div>;
const Back: React.FC<{ children: React.ReactNode; bad?: boolean }> = ({ children, bad }) => <div style={{ ...col(600, 270), background: '#fde7b8', border: `8px solid ${bad ? '#ef4444' : '#16a34a'}`, borderRadius: 24, fontFamily: sans, fontWeight: 900, color: INK }}><div style={{ fontSize: 32, color: '#92400e' }}>うら</div><div style={{ fontSize: 60, color: bad ? '#b91c1c' : '#15803d' }}>{children}</div></div>;
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={60}><Pop><Title size={130}>🎡💁</Title><Title size={42}>入口の 係</Title></Pop><Pop d={at(0.08)}><Riddle /></Pop></Row>
      <Row gap={50}>
        <Pop d={at(0.34)}><Card color={GREEN} style={{ ...box(680), padding: '24px 30px' }}><Title size={50}>🧒 解けた → <span style={{ color: GREEN }}>人</span></Title></Card></Pop>
        <Pop d={at(0.48)}><Card color={C.red} style={{ ...box(780), padding: '24px 30px' }}><Title size={50}>🤖 解けない → <span style={{ color: C.red }}>ロボット</span></Title></Card></Pop>
      </Row>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={60}>
        <Pop><Riddle /></Pop>
        <Pop d={at(0.1)}><Back bad>答え：フライパン</Back></Pop>
      </Row>
      <Row gap={60}>
        <Pop d={at(0.36)}><Card style={col(640, 170)}><Title size={42}>🧒 おもてを 読んで、考える</Title></Card></Pop>
        <Pop d={at(0.55)}><Card color={C.red} style={col(640, 170)}><Title size={46}>🤖 うらを <span style={{ color: C.red }}>写すだけ</span></Title></Card></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={54} color={C.red}>ロボットのほうが、速く 通れる</Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={40}><Card style={box(620)}><Title size={46}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(760)}><Title size={46}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={34}>
      {row('なぞなぞの 札', 'CAPTCHA（キャプチャ）', 0)}
      {row('おもての なぞなぞ', '読みにくい 文字の 絵', at(0.2))}
      {row('うらの 答え', '絵の ファイル名', at(0.34))}
      <Pop d={at(0.66)}><Title size={64} color={C.red}>CWE-804</Title></Pop>
      <Pop d={at(0.7)}><Title size={36} color={C.dim}>推測できる CAPTCHA：答えが、機械にも 分かってしまう</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={16}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.1) }, { lines: [9], at: at(0.32) }, { lines: [14], at: at(0.62) }]} fontSize={31} width={1740} />
      <Caps items={[[at(0.12), '7　絵の 文字（答え）を 決める', C.gold], [at(0.34), '9　答えを、そのまま 絵の 名前に する', C.red], [at(0.64), '14　名前と 同じ 文字なら、必ず 通る', C.red]]} />
    </Center>
  );
};
const Page = () => {
  const at = useAt();
  const lines = BAD.copy.html.split('\n');
  const f = useCurrentFrame();
  const hot = f >= at(0.3);
  return (
    <Center gap={40}>
      <Title size={42} color={C.dim}>ブラウザに 届いた ページ（記録）</Title>
      <Pop><Card style={{ width: 1500, boxSizing: 'border-box', padding: '26px 40px' }}>
        {lines.map((l) => (
          <div key={l} style={{ lineHeight: 1.5 }}>
            {l.split(BAD.copy.word).map((part, k) => <span key={k}>{k ? <span style={{ background: hot ? C.red : 'transparent', borderRadius: 8, display: 'inline-block', lineHeight: 1.15 }}><Mono size={38} color={hot ? '#fff' : C.text}>{BAD.copy.word}</Mono></span> : null}<Mono size={38} color={l.includes('<img') || !hot ? C.text : C.dim}>{part}</Mono></span>)}
          </div>
        ))}
      </Card></Pop>
      <Row gap={50}><Pop d={at(0.34)}><Pic w={360} /></Pop><Pop d={at(0.66)}><Title size={56} color={C.red}>絵を 見なくても、答えが 分かる</Title></Pop></Row>
    </Center>
  );
};
const Robot = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Row gap={50}>
        <Stack gap={12}>
          <Title size={42}>🤖 太郎さんの プログラム</Title>
          {BAD.copy.first.map((r, i) => (
            <Pop key={r.src} d={at(0.08 + i * 0.09)}><Card color={C.red} style={{ width: 900, boxSizing: 'border-box', padding: '10px 26px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><Mono size={32} color={C.dim}>{r.src}</Mono><Title size={34} color={C.fire}>→ <Mono size={34}>{r.answer}</Mono></Title><Title size={32} color={C.red}>{r.message}</Title></Card></Pop>
          ))}
          <Title size={36} color={C.dim}>…（全部で {BAD.copy.tries} 回）</Title>
        </Stack>
        <Stack gap={16}><Title size={36} color={C.dim}>会場の {REC.seats} 席</Title><Seats from={at(0.1)} to={at(0.72)} cols={15} cell={36} /></Stack>
      </Row>
      <Pop d={at(0.52)}><Title size={50} color={C.gold}>{BAD.copy.tries} 回 × {REC.perOrder} 枚 ＝ {BAD.copy.taro} 枚</Title></Pop>
      <Pop d={at(0.78)}><Title size={68} color={C.red}>{SEC} 秒</Title></Pop>
      <Note>手元の パソコンでの 記録</Note>
    </Center>
  );
};
const Hanako = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop><Title size={150}>👩</Title><Title size={46}>花子さん</Title></Pop>
      <Pop d={at(0.1)}><Shop typed={BAD.copy.word} w={820} picW={560}><Pop d={at(0.68)}><div style={{ fontSize: 56, color: '#b91c1c' }}>{BAD.copy.hanako.message}</div></Pop></Shop></Pop>
      <Pop d={at(0.76)}><Card color={C.red} style={col(380, 260)}><Title size={40} color={C.dim}>買えた 枚数</Title><Title size={100} color={C.red}>{BAD.copy.hanako.seats} 枚</Title></Card></Pop>
    </Center>
  );
};

const Router = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50} color={C.gold}>CVE-2019-19825（2020 年 1 月 NVD に 登録）</Title>
      <Pop d={at(0.03)}><Card color={C.fire} style={box(1500)}><Title size={54}>📶 TOTOLINK の 一部の ルーター</Title><div style={{ height: 8 }} /><Title size={36} color={C.dim}>Realtek の SDK を 使った 製品（A3002RU・N300RT など 8 機種）</Title></Card></Pop>
      <Row gap={30}>
        <Pop d={at(0.34)}><Card color={C.gold} style={col(700, 220)}><Title size={42}>「CAPTCHA の 答えは？」と</Title><Title size={42}>ルーターに 問い合わせる</Title></Card></Pop>
        <Go d={at(0.56)} />
        <Pop d={at(0.58)}><Card color={C.red} style={col(660, 220)}><Title size={46} color={C.red}>答えの 文字が 返る</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Cvss = () => <CvssCard score="9.8" sev="Critical" at={useAt()} chips={[['AV:N', 'ネット越しに 届く'], ['PR:N', 'ログインは 要らない'], ['AC:L', '難しい 条件が 無い']]} />;
const Joomla = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50} color={C.gold}>CVE-2026-154643（2026 年 12 月 NVD に 登録）</Title>
      <Row gap={36}>
        <Pop d={at(0.05)}><Card color={C.fire} style={col(760, 290)}><Title size={44}>🧩 Joomla の 拡張機能</Title><Title size={40}>Astroid Template Framework</Title><Title size={34} color={C.dim}>3.1.9〜3.6.3（4.0.0 で 修正）</Title></Card></Pop>
        <Go d={at(0.4)} />
        <Pop d={at(0.44)}><Card color={C.red} style={col(700, 290)}><Title size={42}>使った 計算問題が 残る</Title><Title size={48} color={C.red}>解かなくても、通れた</Title></Card></Pop>
      </Row>
      <Pop d={at(0.72)}><Title size={42}>分類は CWE-804　CVSS 4.0 <span style={{ color: C.gold }}>6.9 Medium</span>（登録元の 採点）</Title></Pop>
      <Note>どちらも、CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Note>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={50}>
        <Pop><Back>番号 58</Back></Pop>
        <Pop d={at(0.34)}><Card color={GREEN} style={col(620, 270)}><Title size={44}>📒 係の 手帳</Title><Title size={44} color={GREEN}>58 番：フライパン</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Row gap={36}><Title size={100}>✂️</Title><Title size={56} color={C.gold}>使った 札は、その場で 破る</Title></Row></Pop>
      <Pop d={at(0.8)}><Title size={44} color={GREEN}>うらを 写しても、同じ札を また 出しても、通れない</Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={16}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.12) }, { lines: [16], at: at(0.5) }]} fontSize={28} width={1760} />
      <Caps items={[[at(0.15), '9　名前は、答えと 関係の無い くじ引きの 文字', GREEN], [at(0.53), '16　答えを 取り出して、捨てる（1 回きり）', GREEN]]} />
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Title size={42}>🤖 同じ プログラムを、もう一度</Title>
      {OK.copy.first.slice(0, 3).map((r, i) => (
        <Pop key={r.src} d={at(0.12 + i * 0.07)}><Card color={GREEN} style={{ width: 1560, boxSizing: 'border-box', padding: '14px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><Mono size={36} color={C.dim}>{r.src}</Mono><Title size={38} color={GREEN}>{r.message}</Title></Card></Pop>
      ))}
      <Title size={34} color={C.dim}>…（{OK.copy.tries} 回とも 同じ）</Title>
      <Row gap={50}>
        <Pop d={at(0.58)}><Card color={GREEN} style={col(560, 210)}><Title size={40} color={C.dim}>🤖 太郎さん</Title><Title size={80} color={GREEN}>{OK.copy.taro} 枚</Title></Card></Pop>
        <Pop d={at(0.78)}><Card color={GREEN} style={col(560, 210)}><Title size={40} color={C.dim}>👩 花子さん</Title><Title size={80} color={GREEN}>{OK.copy.hanako.seats} 枚</Title></Card></Pop>
      </Row>
      <Note>直した コードを 動かした 記録</Note>
    </Center>
  );
};
const Limit = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Row gap={40}><Pic w={420} /><Title size={60} color={C.fire}>→</Title><Title size={48} color={C.red}>🤖 今の AI なら、読めることが 多い</Title></Row></Pop>
      <Row gap={36}>
        <Pop d={at(0.36)}><Card color={GREEN} style={col(560, 230)}><Title size={70}>🎫</Title><Title size={42}>1 人の 枚数に 上限</Title></Card></Pop>
        <Pop d={at(0.54)}><Card color={GREEN} style={col(560, 230)}><Title size={70}>🎲</Title><Title size={42}>抽選で 売る</Title></Card></Pop>
      </Row>
      <Pop d={at(0.74)}><Title size={52} color={C.gold}>CAPTCHA は、時間を かせぐ 道具</Title></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><div><Title size={56}>答えは、ブラウザに</Title><Title size={84} color={C.gold}>1 文字も 渡さない</Title></div></Pop>
      <Pop d={at(0.55)}><Title size={60}>1 つの 問題で 通れるのは <span style={{ color: GREEN }}>1 回だけ</span></Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-804', '推測できる CAPTCHA'], ['OWASP Top 10:2025 A06', '安全でない 設計の 仲間'], ['ASVS V2.4.1', '自動化への 対策を 置く']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(620, 88), padding: '12px 30px' };
  return (
    <Center gap={24}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={46}>名前だけを、くじ引きに 変えた</Title></Row>
      <Pop d={at(0.04)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [16], at: at(0.26) }]} fontSize={34} width={1500} /></Pop>
      <Pop d={at(0.3)}><Title size={42} color={C.gold}>16　確かめるだけで、捨てていない</Title></Pop>
      <Pop d={at(0.45)}><Title size={46}>太郎さんが 絵を 1 枚だけ 読むと、何枚 買える？</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.72)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　2 枚</Title></Card></Pop>
        <Pop d={at(0.82)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　300 枚</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const side = (r: typeof HALF.reuse, name: string, color: string, d: number) => (
    <Pop d={d}><Card color={color} style={{ width: 800, boxSizing: 'border-box', padding: '20px 30px' }}>
      <Stack gap={12}>
        <Title size={38} color={C.dim}>{name}</Title>
        {r.first.map((x, i) => <Title key={i} size={38} color={x.status === 200 ? C.text : C.dim}>{i + 1} 回目：{x.message}</Title>)}
        <Title size={80} color={color}>{r.taro} 枚</Title>
      </Stack>
    </Card></Pop>
  );
  return (
    <Center gap={34}>
      <Title size={58} color={C.red}>B　300 枚</Title>
      <Row gap={24}><Pic src={HALF.reuse.image} w={330} /><Title size={42}>読んだのは この 1 枚だけ。同じ 名前と 答えを {HALF.reuse.tries} 回 送る</Title></Row>
      <Row gap={50}>{side(HALF.reuse, '捨てない（halfway.py）', C.red, at(0.2))}{side(OK.reuse, '捨てる（solution.py）', GREEN, at(0.56))}</Row>
      <Note>どちらも 手元で 動かした 記録（絵と 文字は、毎回 違う）</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="なぞなぞの札" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab117_answer_in_name" />,
  code: Code,
  page: Page,
  robot: Robot,
  hanako: Hanako,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  router: Router,
  cvss: Cvss,
  joomla: Joomla,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st3: St3,
  fix: Fix,
  fixRec: FixRec,
  limit: Limit,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab117_answer_in_name" at={useAt()} />,
};
