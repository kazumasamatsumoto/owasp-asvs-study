import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab168.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const LAB = 'lab168_hamster_seeds';
const num = (n: number) => n.toLocaleString('en-US');
const LINES = REC.laugh.xml.split('\n');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const Big: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 150 }) => <div style={{ fontSize: size, lineHeight: 1.1, textAlign: 'center', whiteSpace: 'nowrap' }}>{children}</div>;
const lerp = (f: number, from: number, to: number, a: number, b: number) => interpolate(f, [from, to], [a, b], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

/** 「笑」で埋まっていく紙。n 個まで出す */
const Laughs: React.FC<{ n: number; w: number; h: number; size?: number }> = ({ n, w, h, size = 40 }) => (
  <div style={{ width: w, height: h, overflow: 'hidden', background: '#fff8e7', borderRadius: 18, border: `6px solid ${C.red}`, boxSizing: 'border-box', padding: 8, color: '#b91c1c', fontWeight: 900, fontSize: size, lineHeight: 1.12, wordBreak: 'break-all', textAlign: 'left' }}>{'笑'.repeat(n)}</div>
);
/** 電報の実物（記録の 11 行）を、小さく見せる紙 */
const Telegram: React.FC<{ size?: number; w?: number }> = ({ size = 19, w = 620 }) => (
  <div style={{ ...box(w), textAlign: 'left', background: '#fff8e7', borderRadius: 18, border: `6px solid ${C.gold}`, padding: '22px 24px', lineHeight: 1.6 }}>
    {LINES.map((l) => <div key={l} style={{ height: size * 1.6 }}><Mono size={size} color="#222">{l}</Mono></div>)}
  </div>
);
const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Row gap={30}>
        <div style={{ ...col, gap: 14 }}><Title size={44}>💌 11 行の 祝電</Title><Telegram w={640} /></div>
        <Arrow d={at(0.34)} />
        <Pop d={at(0.38)}><div style={{ ...col, gap: 14 }}><Title size={44} color={C.red}>「笑」が 10 億字</Title><Laughs n={Math.round(lerp(f, at(0.38), at(0.6), 1, 240))} w={920} h={396} size={46} /></div></Pop>
      </Row>
      <Pop d={at(0.62)}><Card color={C.red} style={{ ...box(1660, 150), ...col }}><Title size={60}>🖨️💥 機械が 停止　ほかの 祝電 <span style={{ color: C.red }}>{BAD.printed} ／ {REC.guests} 通</span></Title></Card></Pop>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（会社も 人も 架空）。10 億字は、計算した 値</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.1)}><Card color={GREEN} style={{ ...box(1500, 170), ...col }}><Title size={56}>🖨️ {num(REC.maxInput)} 字を 超える 電報は、<span style={{ color: GREEN }}>断る</span></Title></Card></Pop>
      <Row gap={50}>
        <Pop d={at(0.44)}><Card color={C.gold} style={{ ...box(600, 290), ...col, gap: 20 }}><Title size={42} color={C.dim}>届いた 電報</Title><Title size={110} color={C.gold}>{REC.laugh.chars} 字</Title></Card></Pop>
        <Arrow d={at(0.72)} />
        <Pop d={at(0.76)}><Card color={C.red} style={{ ...box(600, 290), ...col, gap: 20 }}><Title size={42} color={C.dim}>開くと</Title><Title size={110} color={C.red}>10 億字</Title></Card></Pop>
      </Row>
      <Pop d={at(0.84)}><Title size={70}>なぜ？</Title></Pop>
    </Center>
  );
};
/** ひまわりの種 1 粒 */
const Seed: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 34 }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: s * 0.58, height: s, borderRadius: '50% 50% 50% 50% / 75% 75% 35% 35%', background: 'linear-gradient(90deg, #1f2937 0 22%, #e5e7eb 22% 36%, #1f2937 36% 64%, #e5e7eb 64% 78%, #1f2937 78%)', border: '1.5px solid #cbd5e1', transform: `rotate(${r}deg)` }} />
);
/** 底から積もった種。h は積もる高さ */
const Pile: React.FC<{ w: number; h: number; s?: number }> = ({ w, h, s = 34 }) => {
  const cols = Math.ceil(w / (s * 0.72)) + 1;
  const rows = Math.ceil(h / (s * 0.62));
  return <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: h, overflow: 'hidden' }}>{Array.from({ length: cols * rows }, (_, i) => <Seed key={i} x={(i % cols) * s * 0.72 - s * 0.3 + ((i * 37) % 9)} y={Math.floor(i / cols) * s * 0.62 + ((i * 53) % 9)} r={(i * 67) % 360} s={s} />)}</div>;
};
const S1 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={30}><Big size={170}>🐹</Big><Title size={52}>「お礼は 1 粒。<span style={{ color: C.gold }}>明日は その倍</span>。それを 30 日」</Title></Row>
      <Row gap={26}>
        {[1, 2, 4, 8].map((n, i) => (
          <Pop key={n} d={at(0.2 + i * 0.1)}><Card style={{ ...box(370, 300), padding: 16, ...col, gap: 18 }}>
            <Title size={36} color={C.dim}>{i + 1} 日目</Title>
            <div style={{ position: 'relative', width: 280, height: 100 }}>{Array.from({ length: n }, (_, k) => <Seed key={k} x={140 - (Math.min(n, 4) * 60) / 2 + (k % 4) * 60 + 16} y={Math.floor(k / 4) * 54 + (n > 4 ? 0 : 26)} r={0} s={46} />)}</div>
            <Title size={50}>{n} 粒</Title>
          </Card></Pop>
        ))}
      </Row>
      <Pop d={at(0.7)}><Title size={52}>🧑‍🌾「なんだ、かわいいものだ」</Title></Pop>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  const cell = (d: number, day: string, s: string, n: number, h: number, c: string) => (
    <Pop d={d}><Card color={c} style={{ ...box(530, 620), padding: 0, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 20 }}><Big size={210}>🏪</Big></div>
      <Pile w={530} h={h} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, padding: '22px 0 18px', background: C.panel }}><Title size={38} color={C.dim}>{day}</Title><Title size={58} color={c === C.line ? C.text : c}>{s}</Title><Title size={32} color={C.dim}>{n > 999 ? `${num(n)} 粒` : "\u00a0"}</Title></div>
    </Card></Pop>
  );
  return (
    <Center gap={36}>
      <Title size={50}>🐹 毎日、<span style={{ color: C.gold }}>倍</span></Title>
      <Row gap={40}>
        {cell(at(0.04), '10 日目', '512 粒', REC.seeds.day10, 30, C.line)}
        {cell(at(0.26), '20 日目', '52 万粒', REC.seeds.day20, 130, C.gold)}
        {cell(at(0.5), '30 日目', '5 億 3 千万粒', REC.seeds.day30, 440, C.red)}
      </Row>
    </Center>
  );
};
const Form = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Title size={48} color={C.gold}>🖨️ 祝電を 刷る 機械</Title>
      <Pop d={at(0.26)}><Card style={{ ...box(1660, 148), padding: 12, ...col, gap: 8 }}><Title size={34} color={C.dim}>短い 言葉を 決める</Title><Mono size={50} color={C.gold}>{'<!ENTITY h "花子さん">'}</Mono></Card></Pop>
      <Row gap={30}>
        <Pop d={at(0.46)}><Card style={{ ...box(770, 160), padding: 12, ...col, gap: 10 }}><Title size={34} color={C.dim}>届いた 本文</Title><Mono size={46}><span style={{ color: C.gold }}>&amp;h;</span>、おめでとう</Mono></Card></Pop>
        <Arrow d={at(0.56)} />
        <Pop d={at(0.58)}><Card color={GREEN} style={{ ...box(770, 160), padding: 12, ...col, gap: 10 }}><Title size={34} color={C.dim}>紙に 書く 文</Title><Title size={46}><span style={{ color: GREEN }}>花子さん</span>、おめでとう</Title></Card></Pop>
      </Row>
      <Pop d={at(0.76)}><Card color={C.fire} style={{ ...box(1660, 148), padding: 12, ...col, gap: 8 }}><Title size={34} color={C.fire}>短い 言葉の 中に、短い 言葉も 入る</Title><Mono size={50} color={C.gold}>{'<!ENTITY o "'}<span style={{ color: C.fire }}>&amp;h;</span>{'、おめでとう">'}</Mono></Card></Pop>
    </Center>
  );
};
const CodeTags: React.FC<{ tags: [string, string, string][]; ds: number[]; w?: number }> = ({ tags, ds, w = 540 }) => (
  <Row gap={30}>{tags.map(([k, s, c], i) => <Pop key={k} d={ds[i]}><Card color={c} style={{ ...box(w, 126), padding: 6, ...col, gap: 8 }}><Title size={28} color={C.dim}>{k}</Title><Title size={38} color={c}>{s}</Title></Card></Pop>)}</Row>
);
const Code = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.14) }, { lines: [10], at: at(0.32) }, { lines: [12], at: at(0.76) }]} fontSize={34} width={1680} />
      <CodeTags ds={[at(0.18), at(0.36), at(0.8)]} tags={[['8 行目', '短い 言葉か', C.gold], ['10 行目', '戻して、くり返す', C.fire], ['12 行目', '紙に 書く', GREEN]]} />
    </Center>
  );
};
const Guard = () => {
  const at = useAt();
  const cell = (d: number, d2: number, icon: string, top: React.ReactNode, sub: string, msg: string) => (
    <Pop d={d}><Card color={GREEN} style={{ ...box(810, 480), padding: 18, ...col, gap: 26 }}>
      <Big size={110}>{icon}</Big>{top}<Title size={34} color={C.dim}>{sub}</Title>
      <Pop d={d2}><Title size={50} color={GREEN}>✔ 断る</Title><div style={{ height: 14 }} /><Title size={30} color={C.dim}>「{msg}」</Title></Pop>
    </Card></Pop>
  );
  return (
    <Center gap={40}>
      <Title size={54} color={C.gold}>作った 人も、用心は した</Title>
      <Row gap={40}>
        {cell(at(0.2), at(0.38), '📜', <Title size={46}>{num(REC.maxInput)} 字を 超える 電報</Title>, '届いた 文が、長すぎる', REC.refusedBefore[1])}
        {cell(at(0.52), at(0.8), '🔁', <Mono size={40} color={C.gold}>{'<!ENTITY a "&a;">'}</Mono>, 'a の 中に a。いつまでも 終わらない', REC.refusedBefore[0])}
      </Row>
    </Center>
  );
};
const RUN_AT = [0.16, 0.32, 0.47, 0.62, 0.66, 0.7, 0.74, 0.78, 0.84];
const Run = () => {
  const at = useAt();
  return (
    <Center gap={8}>
      <Title size={44}>💌 カゲロウさんの 電報　<span style={{ color: C.gold }}>1 行ごとに、10 倍</span><span style={{ fontSize: 28, color: C.dim }}>　（棒は、桁の 数）</span></Title>
      {LINES.slice(1, 10).map((l, i) => {
        const last = i === 8;
        return (
          <Pop key={l} d={at(RUN_AT[i])}>
            <div style={{ ...box(1700, 58), display: 'flex', alignItems: 'center', background: last ? '#4a1420' : C.panel, border: `3px solid ${last ? C.red : C.line}`, borderRadius: 14, padding: '0 24px' }}>
              <div style={{ width: 860, textAlign: 'left' }}><Mono size={29} color={C.gold}>{l}</Mono></div>
              <div style={{ width: 380 }}><div style={{ width: ((i + 1) / 9) * 360, height: 24, borderRadius: 8, background: last ? C.red : C.fire }} /></div>
              <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}><Title size={38} color={last ? C.red : C.text}>{num(REC.laugh.sizes[i])} 字</Title></div>
            </div>
          </Pop>
        );
      })}
    </Center>
  );
};
const DownScene = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop d={at(0.03)}><Card style={{ ...box(1660), padding: '20px 30px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}><div style={{ width: 330 }}><Title size={36} color={C.dim}>全部 書くと</Title></div><div style={{ width: 960, height: 56, borderRadius: 10, background: C.red }} /><Title size={50} color={C.red}>3GB</Title></div>
        <Pop d={at(0.16)}><div style={{ display: 'flex', alignItems: 'center', gap: 24 }}><div style={{ width: 330 }}><Title size={36} color={C.dim}>機械の メモリ</Title></div><div style={{ width: (960 * REC.memoryMB * 1024 ** 2) / REC.laugh.bytes, height: 56, borderRadius: 6, background: GREEN }} /><Title size={50} color={GREEN}>{REC.memoryMB}MB</Title></div></Pop>
      </Card></Pop>
      <Pop d={at(0.44)}><Card color={C.gold} style={{ ...box(1660, 176), padding: '10px 24px', ...col, gap: 12 }}>
        <Title size={34} color={C.dim}>電報の 列（先頭は、いつも 同じ 電報）</Title>
        <Row gap={14}><div style={{ ...box(110, 90), ...col, border: `5px solid ${C.red}`, borderRadius: 14, background: '#4a1420' }}><Big size={56}>💌</Big></div>{Array.from({ length: 14 }, (_, i) => <Big key={i} size={56}>✉️</Big>)}<Title size={40}>… {REC.guests} 通</Title></Row>
      </Card></Pop>
      <Row gap={28}>
        {Array.from({ length: BAD.downs }, (_, i) => (
          <Pop key={i} d={i === 0 ? at(0.3) : at(0.6 + i * 0.05)}><Card color={C.red} style={{ ...box(270, 196), padding: 10, ...col, gap: 14 }}><Big size={80}>🖨️💥</Big><Title size={34} color={C.red}>{i === 0 ? '停止' : `入れ直し ${i}`}</Title></Card></Pop>
        ))}
        <Pop d={at(0.86)}><Card color={C.red} style={{ ...box(460, 196), padding: 10, ...col, gap: 10 }}><Title size={34} color={C.dim}>朝の 祝電</Title><Title size={96} color={C.red}>{BAD.printed} 通</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Year = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={56} color={C.gold}>ふつうに 使うと、何も 起きない（1 年）</Title>
      <Pop d={at(0.4)}><Card color={GREEN} style={{ ...box(1300, 360), padding: 14, ...col, gap: 26 }}><Big size={110}>💌💐🎂</Big><Title size={76} color={GREEN}>✔ {num(REC.year.right)} ／ {num(REC.year.sent)} 通</Title></Card></Pop>
      <Pop d={at(0.7)}><Title size={42} color={C.dim}>一番 長い 祝電でも、紙に 書いたのは {REC.year.longest} 字</Title></Pop>
    </Center>
  );
};
const Case: React.FC<{ id: string; name: string; cells: [string, string, string][]; ds: number[]; note: string }> = ({ id, name, cells, ds, note }) => (
  <Center gap={36}>
    <Pop><Card color={C.fire} style={{ ...box(1660, 210), ...col, gap: 18 }}><Mono size={60} color={C.gold}>{id}</Mono><Title size={42}>{name}</Title></Card></Pop>
    <Row gap={50}>{cells.map(([icon, s, c], i) => <Pop key={s} d={ds[i]}><Card color={c} style={{ ...box(520, 260), padding: '20px 14px', ...col, gap: 24 }}><Big size={96}>{icon}</Big><Title size={36} color={c === C.line ? C.text : c}>{s}</Title></Card></Pop>)}</Row>
    <Note>{note}</Note>
  </Center>
);
const Kube = () => {
  const at = useAt();
  return <Case id="CVE-2019-11253" name="Kubernetes（たくさんの サーバーを 動かす、まとめ役）" ds={[at(0.46), at(0.62), at(0.78)]} note="NVD の CVSS 3.1 は 7.5。1.13.12 ／ 1.14.8 ／ 1.15.5 ／ 1.16.2 で 直された" cells={[['📄', '入れ子の 設定ファイル', C.line], ['🎈', '読むと、ふくらむ', C.gold], ['🧑‍✈️💥', 'まとめ役が 止まる おそれ', C.red]]} />;
};
const Grav = () => {
  const at = useAt();
  return <Case id="CVE-2026-155895" name="Grav（プログラミング言語）の、設定ファイルを 読む 部品" ds={[at(0.56), at(0.72), at(0.86)]} note="NVD に 載っている CVSS 3.1 は 7.5（VulnCheck が 付けた 値）。1.13.0 から 1.21.0 より 前までが 対象" cells={[['📄', '小さな ファイル 1 つ', C.line], ['🎈', 'メモリを 使い切る', C.gold], ['💥', 'プログラムが 止まる', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={54}>「倍でも いい。ただし、<span style={{ color: C.gold }}>全部で、バケツ 1 杯まで</span>」</Title>
      <Row gap={90}>
        <Big size={260}>🧑‍🌾</Big>
        <Pop d={at(0.5)}><div style={{ position: 'relative', width: 460, height: 440 }}>
          <div style={{ position: 'absolute', left: 0, top: 60, width: 460, height: 380, clipPath: 'polygon(0 0, 100% 0, 84% 100%, 16% 100%)', background: '#60a5fa' }}>
            <div style={{ position: 'absolute', left: 14, right: 14, top: 14, bottom: 14, clipPath: 'polygon(0 0, 100% 0, 84% 100%, 16% 100%)', background: '#0f172a' }}><Pile w={432} h={340} s={40} /></div>
          </div>
          <div style={{ position: 'absolute', left: -30, right: -30, top: 74, borderTop: `8px dashed ${C.red}` }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0 }}><Title size={42} color={C.red}>ここまで</Title></div>
        </div></Pop>
        <Pop d={at(0.76)}><div style={{ ...col, gap: 10 }}><Big size={220}>🐹</Big><Title size={44} color={GREEN}>店は、埋まらない</Title></div></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <CodePanel snippet={K.FIX} maxLines={13} steps={[{ lines: [], at: 0 }, { lines: [13], at: at(0.1) }, { lines: [14], at: at(0.6) }]} fontSize={24} width={1600} />
      <CodeTags w={785} ds={[at(0.3), at(0.72)]} tags={[['13 行目：書く 前に', '書いた 後の 長さを 見る', GREEN], ['14 行目：2,000 字を 超えるなら', 'その 1 通だけを 断る', C.gold]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.round(lerp(f, at(0.5), at(0.68), 0, GOOD.right));
  const cell = (d: number, top: string, s: string) => <Pop d={d}><Card color={GREEN} style={{ ...box(810, 170), padding: 8, ...col, gap: 10 }}><Title size={36} color={C.dim}>{top}</Title><Title size={52} color={GREEN}>{s}</Title></Card></Pop>;
  return (
    <Center gap={22}>
      <Row gap={40}>
        {cell(at(0.16), `💌「${GOOD.refused[0]}」`, '✔ 断った')}
        {cell(at(0.38), '🖨️ 機械が 止まった 回数', `${GOOD.downs} 回`)}
      </Row>
      <Pop d={at(0.48)}><Card color={GREEN} style={{ ...box(1660), padding: '22px 24px', ...col, gap: 18 }}>
        <Title size={50}>届いた 祝電　<span style={{ color: GREEN }}>{n} ／ {REC.guests} 通</span></Title>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 6, width: 31 * 50 }}>{Array.from({ length: REC.guests }, (_, i) => <div key={i} style={{ width: 44, height: 46, fontSize: 36, lineHeight: '46px', textAlign: 'center', opacity: i < n ? 1 : 0.15 }}>💌</div>)}</div>
      </Card></Pop>
      <Pop d={at(0.8)}><Title size={42} color={C.dim}>ふつうの 1 年も　✔ {num(REC.yearGood.right)} ／ {num(REC.yearGood.sent)} 通</Title></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '26px 10px' };
  return (
    <Center gap={40}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>入れ子を 3 段までに すれば、安全？</Title></Row>
      <Pop d={at(0.18)}><Card style={{ ...box(1600, 160), ...col }}><Title size={46}>長さは 数えず、<span style={{ color: C.gold }}>段だけを 数える</span></Title></Card></Pop>
      <Pop d={at(0.42)}><Card color={GREEN} style={{ ...box(1600, 190), ...col, gap: 16 }}><Title size={48}>💌 9 段の 電報　<span style={{ color: GREEN }}>✔ 断れた</span></Title><Title size={32} color={C.dim}>「{REC.stepsLaugh.refused[0]}」　祝電 {REC.stepsLaugh.right} ／ {REC.guests} 通</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.68)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.78)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const cell = (d: number, name: string, steps: number, w: number, chars: number, size: string, c: string) => (
    <Pop d={d}><Card color={c} style={{ ...box(810, 480), padding: 18, ...col, justifyContent: 'space-between' }}>
      <Title size={40}>{name}</Title>
      <div style={{ ...col, height: 200, gap: 6 }}>{Array.from({ length: steps }, (_, i) => <div key={i} style={{ width: w, height: steps > 5 ? 14 : 52, borderRadius: 6, background: c }} />)}</div>
      <Title size={34} color={C.dim}>届いた 長さ {num(chars)} 字</Title>
      <Title size={64} color={c}>{size}</Title>
    </Card></Pop>
  );
  return (
    <Center gap={34}>
      <Title size={56} color={C.red}>B　まだ 危ない</Title>
      <Row gap={40}>
        {cell(at(0.12), 'さっきの 電報：9 段', 9, 200, REC.laugh.chars, '10 億字', C.gold)}
        {cell(at(0.42), `横に 並べる：${REC.wide.words} 段だけ`, REC.wide.words, 720, REC.wide.chars, '20 億字', C.red)}
      </Row>
      <Pop d={at(0.78)}><Title size={46}>🖨️💥 また 機械が 停止。祝電は <span style={{ color: C.red }}>{REC.stepsWide.printed} 通</span></Title></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  const cell = (d: number, icon: string, s: string, mark: string, c: string) => <Pop d={d}><Card color={c} style={{ ...box(520, 330), padding: 14, ...col, gap: 22 }}><Big size={96}>{icon}</Big><Title size={42}>{s}</Title><Title size={48} color={c}>{mark}</Title></Card></Pop>;
  return (
    <Center gap={50}>
      <Title size={54} color={C.gold}>何を 数えるか</Title>
      <Row gap={40}>
        {cell(at(0.1), '📨', '届いた 長さ', '✘ 足りない', C.red)}
        {cell(at(0.26), '🪜', '入れ子の 段', '✘ 足りない', C.red)}
        {cell(at(0.42), '📜', 'できあがりの 長さ', '✔ これ', GREEN)}
      </Row>
      <Pop d={at(0.62)}><Card color={GREEN} style={{ ...box(1640, 150), ...col }}><Title size={46}>要らないなら、<span style={{ color: GREEN }}>短い 言葉の 機能を 止める</span></Title></Card></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.1)}><Card color={C.red} style={{ ...box(1660), padding: '40px 20px' }}><Title size={60}>小さく 届いても、<span style={{ color: C.red }}>広げると 大きい</span></Title></Card></Pop>
      <Pop d={at(0.48)}><Card color={GREEN} style={{ ...box(1660), padding: '40px 20px' }}><Title size={56}>広げながら 数えて、<span style={{ color: GREEN }}>超えたら、やめる</span></Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-776', '短い 言葉の 入れ子が、ふくらみ続ける'], ['ASVS V1.5.1', 'XML を 読む 部品の、危ない 機能を 止める'], ['ASVS V15.2.2', '重い 処理で、止まらないように 備える']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ハムスターの、ひまわりの種" />,
  s1: S1,
  s2: S2,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub={`labs/${LAB}`} />,
  form: Form,
  code: Code,
  guard: Guard,
  run: Run,
  down: DownScene,
  year: Year,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" sub="Billion Laughs（10 億の 笑い）" />,
  kube: Kube,
  grav: Grav,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  s4: S4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab={LAB} at={useAt()} />,
};
