import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab162.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const PAPER = '#fff8e6';
const INK = '#2b2b33';
const num = (n: number) => n.toLocaleString('en-US');
const man = `${Math.floor(BAD.yen / 10000)} 万 ${(BAD.yen % 10000) / 1000} 千円`;
const plain = (s: string | null) => String(s).replace('ValueError: ', '');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const Big: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 150 }) => <div style={{ fontSize: size, lineHeight: 1.1, textAlign: 'center', whiteSpace: 'nowrap' }}>{children}</div>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 48 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: size * 1.45 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};
/** steps のうち、いま出ている値 */
const useStep = <T,>(steps: [number, T][]): T => {
  const f = useCurrentFrame();
  return ([...steps].reverse().find(([d]) => f >= d) ?? steps[0])[1];
};
/** from から to のフレームで a → b に増える数 */
const useCount = (from: number, to: number, a: number, b: number) => Math.round(interpolate(useCurrentFrame(), [from, to], [a, b], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

/** 部屋（ロッカー）のマス目。full 個までふさがっている */
const Grid: React.FC<{ total: number; full: number; cols: number; s: number; full1?: string; empty?: string }> = ({ total, full, cols, s, full1 = C.fire, empty = '#1c2436' }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${s}px)`, gap: s * 0.16 }}>
    {Array.from({ length: total }, (_, i) => <div key={i} style={{ width: s, height: s, borderRadius: s * 0.18, background: i < full ? full1 : empty, border: `2px solid ${i < full ? '#0000' : C.line}`, boxSizing: 'border-box' }} />)}
  </div>
);
/** 番台の、空きの札 */
const Board: React.FC<{ n: number; w?: number; hot?: boolean }> = ({ n, w = 340, hot }) => (
  <div style={{ width: w, boxSizing: 'border-box', background: PAPER, border: `12px solid ${hot ? C.red : '#8a5a2b'}`, borderRadius: 18, padding: '14px 10px 20px', boxShadow: '0 16px 40px #0008' }}>
    <Title size={w * 0.12} color="#6b6250">空きロッカー</Title>
    <Title size={w * 0.42} color={hot ? '#c4002f' : INK}>{n}</Title>
  </div>
);
const Say: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 44 }) => <div style={{ background: '#fff', borderRadius: 40, padding: '14px 36px', boxShadow: '0 10px 30px #0007' }}><Title size={size} color={INK}>{children}</Title></div>;

const Hook = () => {
  const at = useAt();
  const press = useCount(at(0.2), at(0.45), 0, REC.presses);
  const lost = useCount(at(0.6), at(0.8), 0, BAD.without);
  return (
    <Center gap={36}>
      <Row gap={70}>
        <Card color={C.gold} style={{ ...box(780, 520), ...col, gap: 34 }}>
          <Title size={40} color={C.dim}>🕵️ カゲロウさんの 予約（1 部屋）</Title>
          <div style={{ background: C.red, borderRadius: 24, padding: '22px 70px', boxShadow: '0 14px 34px #0008', transform: `scale(${press > 0 && press < REC.presses && press % 4 < 2 ? 0.94 : 1})` }}><Title size={72} color="#fff">キャンセル</Title></div>
          <Title size={110} color={C.gold}>{press} 回</Title>
        </Card>
        <Card color={C.red} style={{ ...box(800, 520), ...col, gap: 26 }}>
          <Title size={44} color={C.dim}>🎆 満室だった 花火の 夜</Title>
          <Title size={180} color={C.red}>{lost} 組</Title>
          <Title size={60}>泊まる 部屋が 無い</Title>
        </Card>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（旅館も 人も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={70}>
        <div style={{ ...col, gap: 16 }}><Big size={210}>👩🧳</Big><Title size={44}>花子さん</Title></div>
        <div style={{ ...col, gap: 30 }}>
          <Pop d={at(0.25)}><Card color={GREEN} style={{ ...box(860, 170), ...col }}><Title size={58} color={GREEN}>✔ 予約が 完了しました</Title></Card></Pop>
          <Pop d={at(0.45)}><Card color={C.gold} style={{ ...box(860, 170), ...col }}><Title size={58} color={C.gold}>{num(REC.price)} 円　支払いずみ</Title></Card></Pop>
        </div>
      </Row>
      <Pop d={at(0.72)}><Card color={C.red} style={{ ...box(1500, 200), ...col }}><Title size={76} color={C.red}>🏨 「お部屋が、ありません」</Title></Card></Pop>
    </Center>
  );
};
const S1 = () => {
  const at = useAt();
  const n = useStep<number>([[0, 0], [at(0.88), 1]]);
  return (
    <Center gap={50}>
      <Caps items={[[0, '♨️ 銭湯の 番台', C.gold], [at(0.42), '声だけを 聞いて、数える', C.gold]]} />
      <Row gap={90}>
        <div style={{ ...col, gap: 20 }}><Pop d={at(0.42)}><Say>「返します」</Say></Pop><Big size={180}>👩</Big><Title size={38} color={C.dim}>帰る お客さん</Title></div>
        <div style={{ ...col, gap: 20 }}><Big size={230}>👴📖</Big><Title size={38} color={C.dim}>下を 向いた 番台さん</Title></div>
        <Board n={n} w={400} />
      </Row>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const t = [at(0.38), at(0.49), at(0.6)];
  const said = t.filter((d) => f >= d).length;
  const grow = useCount(at(0.7), at(0.98), 0, 12);
  const hop = f >= t[0] ? Math.abs(Math.sin(f * 0.35)) * -24 : 0;
  return (
    <Center gap={40}>
      <Row gap={70}>
        <div style={{ ...col, gap: 14 }}><Big size={190}>🕵️</Big><Title size={38} color={C.dim}>カゲロウさん</Title></div>
        <div style={{ ...col, gap: 14, width: 520 }}>
          <div style={{ height: 300, ...col, justifyContent: 'flex-end', gap: 14, marginBottom: 30 }}>{t.map((d) => f >= d ? <Pop key={d} d={d}><Say>「返します」</Say></Pop> : null)}</div>
          <div style={{ transform: `translateY(${hop}px)` }}><Big size={230}>🦜</Big></div>
        </div>
        <Big size={190}>👴📖</Big>
        <Board n={said + grow} w={380} hot={said > 1} />
      </Row>
      <Pop d={at(0.72)}><Title size={52} color={C.red}>ロッカーは、1 つも 空いていない</Title></Pop>
    </Center>
  );
};
const S3 = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Row gap={80}>
        <div style={{ background: PAPER, border: '14px solid #8a5a2b', borderRadius: 18, padding: '30px 60px', boxShadow: '0 20px 50px #000a' }}><Title size={84} color={INK}>♨️ 空き、あります</Title></div>
        <Pop d={at(0.35)}><Card color={C.red} style={{ padding: '26px 34px', ...col, gap: 18 }}><Grid total={32} full={32} cols={8} s={74} /><Title size={38} color={C.red}>全部 ふさがっている</Title></Card></Pop>
      </Row>
      <Pop d={at(0.66)}><Row gap={40}><Big size={190}>🧑👕💦</Big><Title size={56}>「服を 入れる 所が、無い…」</Title></Row></Pop>
    </Center>
  );
};
const Code = () => {
  const at = useAt();
  const card = (d: number, c: string, top: string, s: string, sc: string) => <Pop d={d}><Card color={c} style={{ ...box(560, 150), padding: 10, ...col, gap: 12 }}><Title size={30} color={C.dim}>{top}</Title><Title size={42} color={sc}>{s}</Title></Card></Pop>;
  return (
    <Center gap={28}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [16], at: at(0.12) }, { lines: [18], at: at(0.38) }, { lines: [19], at: at(0.55) }]} fontSize={32} width={1500} />
      <Row gap={30}>
        {card(at(0.14), GREEN, '16 行目', '✔ 本人の 予約か', GREEN)}
        {card(at(0.56), C.gold, '19 行目', '空き ＋1', C.gold)}
        {card(at(0.78), C.red, 'どこにも 無い 確かめ', 'もう 取り消した 予約か', C.red)}
      </Row>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const many = useCount(at(0.74), at(0.85), 2, REC.presses);
  const presses = f >= at(0.74) ? many : f >= at(0.63) ? 2 : f >= at(0.4) ? 1 : 0;
  const free = presses === 0 ? BAD.full.free : BAD.frees[presses - 1];
  return (
    <Center gap={36}>
      <Caps items={[[0, `🎆 花火の 夜：${REC.rooms} 部屋が 満室`, C.gold], [at(0.25), '自分の 1 部屋を、取り消す', C.gold], [at(0.53), '同じ 番号で、もう一度', C.red], [at(0.74), '何度でも、通ってしまう', C.red]]} />
      <Row gap={70}>
        <Card style={{ padding: '30px 34px', ...col, gap: 18 }}><Grid total={REC.rooms} full={presses === 0 ? REC.rooms : REC.rooms - 1} cols={15} s={45} /><Title size={36} color={C.dim}>本当に 空いた 部屋：<span style={{ color: presses ? GREEN : C.dim }}>{presses === 0 ? 0 : 1}</span></Title></Card>
        <div style={{ ...col, gap: 30 }}>
          <Card color={C.gold} style={{ ...box(560, 200), ...col, gap: 12 }}><Title size={36} color={C.dim}>「キャンセル」</Title><Title size={84} color={C.gold}>{presses} 回</Title></Card>
          <Card color={presses > 1 ? C.red : C.line} style={{ ...box(560, 280), ...col, gap: 12 }}><Title size={36} color={C.dim}>アプリの 空き</Title><Title size={150} color={presses > 1 ? C.red : C.text}>{free}</Title></Card>
        </div>
      </Row>
    </Center>
  );
};
const Total = () => {
  const at = useAt();
  const got = useCount(at(0.05), at(0.25), 0, BAD.newBookings);
  const cell = (d: number, top: string, s: string, c: string) => <Pop d={d}><Card color={c} style={{ ...box(540, 250), ...col, gap: 16 }}><Title size={38} color={C.dim}>{top}</Title><Title size={96} color={c === C.line ? C.text : c}>{s}</Title></Card></Pop>;
  return (
    <Center gap={44}>
      <Row gap={40}>
        {cell(0, '待っていた人の 予約', `${got} 組`, GREEN)}
        {cell(at(0.38), '予約', `${BAD.bookings} 組`, C.gold)}
        {cell(at(0.5), '部屋', `${REC.rooms}`, C.line)}
      </Row>
      <Pop d={at(0.62)}><Card color={C.red} style={{ ...box(1700, 300), ...col, gap: 22 }}>
        <Title size={44} color={C.dim}>部屋が どこにも 無い</Title>
        <Row gap={80}><Title size={120} color={C.red}>{BAD.without} 組</Title><Pop d={at(0.72)}><Title size={92} color={C.gold}>{man}分</Title></Pop></Row>
      </Card></Pop>
    </Center>
  );
};
const Small = () => {
  const at = useAt();
  const S = REC.small;
  const cell = (d: number, top: string, s: string, sub: string) => <Pop d={d}><Card color={GREEN} style={{ ...box(550, 330), padding: 14, ...col, gap: 22 }}><Title size={36} color={C.dim}>{top}</Title><Title size={50} color={GREEN}>{s}</Title><Title size={30} color={C.dim}>{sub}</Title></Card></Pop>;
  return (
    <Center gap={56}>
      <Title size={56} color={C.gold}>作った 人は、気づかない</Title>
      <Row gap={36}>
        {cell(at(0.2), 'ふつうの 1 年分', `✔ ${S.right} 日 ぴったり`, `予約 ${num(S.booked)} 件、取り消し ${num(S.cancelled)} 件`)}
        {cell(at(0.52), '他人の 予約の 取り消し', '✔ 断る', `「${plain(S.stranger)}」`)}
        {cell(at(0.72), `${REC.presses} 回 押したとき`, `エラー ${BAD.refused} 件`, '記録を 見ても、分からない')}
      </Row>
    </Center>
  );
};
const Case: React.FC<{ id: string; name: string; cells: [string, string, string][]; ds: number[]; note: string }> = ({ id, name, cells, ds, note }) => (
  <Center gap={36}>
    <Pop><Card color={C.fire} style={{ ...box(1660, 210), ...col, gap: 18 }}><Mono size={60} color={C.gold}>{id}</Mono><Title size={42}>{name}</Title></Card></Pop>
    <Row gap={50}>{cells.map(([top, s, c], i) => <Pop key={s} d={ds[i]}><Card color={c} style={{ ...box(520, 260), padding: '20px 14px', ...col, gap: 20 }}><Big size={96}>{top}</Big><Title size={36} color={c === C.line ? C.text : c}>{s}</Title></Card></Pop>)}</Row>
    <Note>{note}</Note>
  </Center>
);
const Ike = () => {
  const at = useAt();
  return <Case id="CVE-2026-33824" name="Windows の IKE 拡張（暗号の 通信を 準備する 部品）" ds={[at(0.4), at(0.58), at(0.82)]} note="NVD に 載っている CVSS 3.1 は 9.8（Microsoft が 付けた 値）。更新プログラムで 直っている" cells={[['🧠🧠', '同じ メモリを 2 回 返す', C.gold], ['🏴‍☠️', '離れた 所から 乗っ取り', C.red], ['🚨', '悪用を 確認（CISA の 一覧）', C.red]]} />;
};
const Mongo = () => {
  const at = useAt();
  return <Case id="CVE-2026-84964" name="MongoDB C Driver（データベースに つなぐ 部品）" ds={[at(0.36), at(0.6), at(0.78)]} note="CVSS 3.1 は 7.5（NVD が 付けた 値）。NVD の 記載では 1.30.9 と 2.5.2 より 前。相手は、アプリが 信頼している つなぎ先" cells={[['📜', '細工した 証明書', C.line], ['🧠🧠', '同じ メモリを 2 回 返す', C.gold], ['💥', 'アプリが 落ちる', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Caps items={[[0, '顔を 上げた 番台さん', C.gold], [at(0.22), '鍵を 受け取ったら、＋1', GREEN]]} size={56} />
      <Row gap={60}>
        <Pop d={at(0.25)}><Card color={GREEN} style={{ ...box(560, 360), ...col, gap: 26 }}><Big size={150}>👩🔑</Big><Title size={48} color={GREEN}>✔ 空き ＋1</Title></Card></Pop>
        <Big size={220}>👴</Big>
        <Pop d={at(0.74)}><Card color={C.red} style={{ ...box(560, 360), ...col, gap: 26 }}><Big size={150}>🦜❌</Big><Title size={42} color={C.red}>鍵が 無い → 増やさない</Title></Card></Pop>
      </Row>
      <Pop d={at(0.56)}><Title size={50}>鍵は 1 本だから、返せるのも 1 回</Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [18, 19], at: at(0.08) }]} fontSize={32} width={1500} />
      <Row gap={40}>
        <Pop d={at(0.32)}><Card color={GREEN} style={{ ...box(720, 150), padding: 10, ...col }}><Title size={44}>1 回目：予約中　<span style={{ color: GREEN }}>✔ 返せる</span></Title></Card></Pop>
        <Pop d={at(0.64)}><Card color={C.gold} style={{ ...box(820, 150), padding: 10, ...col }}><Title size={44}>2 回目：取り消し　<span style={{ color: C.gold }}>✖ 断る</span></Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={40}>
        <Pop d={at(0.2)}><Card color={GREEN} style={{ ...box(800, 230), ...col, gap: 18 }}><Title size={40} color={C.dim}>通った</Title><Title size={90} color={GREEN}>{GOOD.accepted} 回</Title></Card></Pop>
        <Pop d={at(0.38)}><Card color={C.gold} style={{ ...box(800, 230), ...col, gap: 12 }}><Title size={40} color={C.dim}>断った</Title><Title size={80} color={C.gold}>{GOOD.refused} 回</Title><Title size={30} color={C.dim}>「{plain(GOOD.reply)}」</Title></Card></Pop>
      </Row>
      <Pop d={at(0.58)}><Card color={GREEN} style={{ ...box(1640, 230), ...col, gap: 10 }}><Row gap={60}><Title size={84}>予約 {GOOD.bookings} 組</Title><Title size={84} color={GREEN}>＝</Title><Title size={84}>部屋 {REC.rooms}</Title></Row></Card></Pop>
      <Pop d={at(0.82)}><Title size={42} color={C.dim}>👩 花子さんは、予約の 前に「{plain(GOOD.hanakoReply)}」と 分かるので、ほかの 宿を 探せる</Title></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '32px 10px' };
  return (
    <Center gap={36}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>「日にちの 変更」を 足した。安全？</Title></Row>
      <Pop d={at(0.16)}><Card style={{ ...box(1660), padding: '30px 40px', ...col, gap: 26 }}>
        <Row gap={36}><Title size={44}>📅 元の 日の 部屋を <span style={{ color: C.gold }}>返す</span></Title><Title size={44} color={C.dim}>→</Title><Title size={44}>別の 日の 部屋を 取る</Title></Row>
        <Pop d={at(0.44)}><Title size={42} color={GREEN}>✔ キャンセルの 確かめは、直したまま</Title></Pop>
      </Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.76)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.86)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const n = useCount(at(0.12), at(0.32), 0, REC.move.accepted);
  return (
    <Center gap={36}>
      <Title size={54} color={C.red}>B　まだ 危ない</Title>
      <Pop d={at(0.08)}><Card color={C.red} style={{ ...box(1560, 170), ...col }}><Title size={60}>「変更」{n} 回　→　空き <span style={{ color: C.red }}>{n ? REC.move.frees[n - 1] : 0}</span></Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.42)}><Card color={GREEN} style={{ ...box(760, 200), ...col, gap: 16 }}><Title size={40} color={C.dim}>返す 所 1：キャンセル</Title><Title size={48} color={GREEN}>✔ 確かめる</Title></Card></Pop>
        <Pop d={at(0.6)}><Card color={C.red} style={{ ...box(760, 200), ...col, gap: 16 }}><Title size={40} color={C.dim}>返す 所 2：日にちの 変更</Title><Title size={48} color={C.red}>✖ 確かめ 忘れ</Title></Card></Pop>
      </Row>
      <Pop d={at(0.78)}><Title size={54}>返す 所は、<span style={{ color: GREEN }}>全部で 確かめる</span></Title></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={40}>
        <Card color={C.red} style={{ ...box(700, 170), ...col, gap: 14 }}><Title size={36} color={C.dim}>足し引き</Title><Mono size={50} color={C.red}>free += 1</Mono></Card>
        <Title size={70} color={C.dim}>→</Title>
        <Pop d={at(0.34)}><Card color={GREEN} style={{ ...box(860, 170), ...col, gap: 14 }}><Title size={36} color={C.dim}>毎回、数え直す</Title><Title size={50} color={GREEN}>部屋の 数 − 予約中の 数</Title></Card></Pop>
      </Row>
      <Pop d={at(0.44)}><Card color={GREEN} style={{ ...box(1660, 200), ...col }}><Title size={90}>{REC.rooms} − {REC.rooms - 1} ＝ <span style={{ color: GREEN }}>{REC.count.frees[0]}</span></Title></Card></Pop>
      <Pop d={at(0.72)}><Title size={54} color={GREEN}>{REC.count.accepted} 回 押しても、空きは {REC.count.frees[REC.count.frees.length - 1]} のまま</Title></Pop>
      <Note>キャンセルの 確かめを 入れていない 版で 試した 記録</Note>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.1)}><Card color={C.gold} style={{ ...box(1640), padding: '40px 20px' }}><Title size={56}>返せるのは、<span style={{ color: C.gold }}>いま 借りているもの</span>だけ</Title></Card></Pop>
      <Pop d={at(0.56)}><Card color={GREEN} style={{ ...box(1640), padding: '40px 20px' }}><Title size={56}>1 回 返したら、<span style={{ color: GREEN }}>2 回目は 断る</span></Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-1341', '同じ ものを、2 回以上 返す'], ['CWE-415', '同じ メモリを、2 回 返す（二重解放）'], ['ASVS V2.3.4', '数に 限りが あるものの、二重の 予約を 防ぐ']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="オウムの「返します」" />,
  s1: S1,
  s2: S2,
  s3: S3,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab162_parrot_return" />,
  code: Code,
  run: Run,
  total: Total,
  small: Small,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  ike: Ike,
  mongo: Mongo,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  s4: S4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab162_parrot_return" at={useAt()} />,
};
