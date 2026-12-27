import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab173.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const ONLY = REC.phoneOnly;
const yen = (n: number) => `${num(n)} 円`;
const LAB = 'lab173_kitchen_door';
const num = (n: number) => n.toLocaleString('en-US');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const Big: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 150 }) => <div style={{ fontSize: size, lineHeight: 1.1, textAlign: 'center', whiteSpace: 'nowrap' }}>{children}</div>;
/** from から to のフレームで a → b に変わる数 */
const useCount = (from: number, to: number, a: number, b: number) => Math.round(interpolate(useCurrentFrame(), [from, to], [a, b], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

/** 絵文字の下に名前 */
const Who: React.FC<{ icon: string; name: string; size?: number; w?: number; c?: string }> = ({ icon, name, size = 150, w = 260, c = C.text }) => (
  <div style={{ width: w, ...col, gap: 12 }}><Big size={size}>{icon}</Big><Title size={36} color={c}>{name}</Title></div>
);

const Bar: React.FC<{ c?: string; h?: number; w?: number; children: React.ReactNode }> = ({ c = C.line, h = 150, w = 1640, children }) => (
  <Card color={c} style={{ ...box(w, h), padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36 }}>{children}</Card>
);

/** 入り口の札 */
const Door: React.FC<{ icon: string; name: string; c?: string; w?: number; h?: number; sub?: React.ReactNode }> = ({ icon, name, c = C.line, w = 500, h = 300, sub }) => (
  <Card color={c} style={{ ...box(w, h), padding: '14px 10px', ...col, gap: 16 }}><Big size={100}>{icon}</Big><Title size={40}>{name}</Title>{sub}</Card>
);
const Say: React.FC<{ children: React.ReactNode; c?: string; w?: number; h?: number; size?: number }> = ({ children, c = C.line, w = 480, h = 110, size = 40 }) => (
  <Card color={c} style={{ ...box(w, h), padding: '6px 12px', ...col }}><Title size={size} color={c === C.line ? C.text : c}>{children}</Title></Card>
);
/** 試した番号が、順に流れる電話の画面 */
const Dial: React.FC<{ from: number; to: number; w?: number; h?: number }> = ({ from, to, w = 760, h = 420 }) => {
  const n = useCount(from, to, 1, BAD.phone.tries!);
  const hit = n >= BAD.phone.tries!;
  return (
    <Card color={hit ? C.red : C.line} style={{ ...box(w, h), ...col, gap: 18 }}>
      <Title size={36} color={C.dim}>📞 {num(n)} 回目</Title>
      <Mono size={150} color={hit ? C.red : C.gold}>{String(n - 1).padStart(4, '0')}</Mono>
      <Title size={44} color={hit ? C.red : C.text}>{hit ? '🔓 入れた' : `「${BAD.phone.first![0]}」`}</Title>
    </Card>
  );
};

const Stop = () => { const [a, b] = BAD.app.stop!.split('。'); return <>✔「{a}。<br />{b}」</>; };

const Hook = () => {
  const at = useAt();
  const left = useCount(at(0.34), at(0.5), REC.saved, BAD.phone.left);
  return (
    <Center gap={36}>
      <Row gap={50}>
        <Pop d={0}><Card color={C.gold} style={{ ...box(460, 330), ...col, gap: 16 }}><Big size={110}>🌙🕓</Big><Title size={76} color={C.gold}>朝 {BAD.phone.clock}</Title></Card></Pop>
        <Pop d={at(0.16)}><Card color={C.red} style={{ ...box(1100, 330), ...col, gap: 24 }}><Title size={46}>🧳 花子さんの 旅の 積み立て</Title><Title size={130} color={C.red}>{yen(left)}</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Card color={C.red} style={{ ...box(1610, 180), ...col }}><Title size={74}>暗証番号　<span style={{ color: C.red }}>{num(BAD.phone.tries!)} 回目で 当てられた</span></Title></Card></Pop>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（会社も 人も 架空）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Row gap={40}>
        <Pop d={at(0.06)}><Who icon="📱" name="会社の アプリ" size={170} w={360} /></Pop>
        <Row gap={14}>{Array.from({ length: BAD.app.wrong! }, (_, i) => <Pop key={i} d={at(0.18 + i * 0.03)}><Title size={100} color={C.red}>✘</Title></Pop>)}</Row>
        <Arrow d={at(0.4)} />
        <Pop d={at(0.44)}><Say c={GREEN} w={640} h={200} size={44}><Stop /></Say></Pop>
      </Row>
      <Pop d={at(0.74)}><Title size={90} color={C.gold}>では、どこで {num(BAD.phone.tries!)} 回も？</Title></Pop>
    </Center>
  );
};
const S1 = () => {
  const at = useAt();
  return (
    <Center gap={54}>
      <Row gap={60}>
        <Pop d={at(0.02)}><Who icon="🏠🍯" name="クマの 家" size={150} w={420} /></Pop>
        <Pop d={at(0.26)}><Who icon="🚪🐻" name="玄関の 番は クマ" size={150} w={460} /></Pop>
        <Pop d={at(0.46)}><Who icon="🦊" name="キツネ" size={150} w={260} /></Pop>
      </Row>
      <Row gap={30}>
        {['🦊「うみ？」', '🦊「そら？」', '🦊「つき？」'].map((s, i) => <Pop key={s} d={at(0.5 + i * 0.06)}><Say c={C.red} w={330} h={130} size={44}>{s}</Say></Pop>)}
        <Arrow d={at(0.7)} />
        <Pop d={at(0.72)}><Say c={GREEN} w={480} h={130} size={48}>🐻「また、あした」</Say></Pop>
      </Row>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const night = interpolate(f, [at(0.6), at(0.78)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Center row gap={70}>
      <div style={{ ...col, gap: 30, width: 560 }}>
        <Big size={90}>{night < 0.5 ? '☀️' : '🌇'}</Big>
        <Who icon="🍳🚪🐭" name="台所の 番は ネズミ" size={130} w={560} />
        <Who icon="🦊" name="キツネ" size={130} w={260} />
      </div>
      <div style={{ ...col, gap: 24 }}>
        {[['やま？', 'ちがうよ', 0.3], ['かわ？', 'ちがうよ', 0.42]].map(([q, a, d]) => <Pop key={q} d={at(d as number)}><Row gap={30}><Say w={430} size={50}>🦊「{q}」</Say><Say w={430} size={50}>🐭「{a}」</Say></Row></Pop>)}
        <Pop d={at(0.56)}><Title size={44} color={C.dim}>… 何回でも 答えてくれる …</Title></Pop>
        <Pop d={at(0.8)}><Row gap={30}><Say c={C.red} w={430} h={130} size={46}>🦊「どんぐり？」</Say><Say c={C.red} w={430} h={130} size={46}>🐭「どうぞ」🍯</Say></Row></Pop>
      </div>
    </Center>
  );
};
const Form = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={54} color={C.gold}>🧳 旅の 積み立て　入り口は 3 つ</Title>
      <Row gap={50}>
        <Pop d={at(0.28)}><Door icon="📱" name="アプリ" /></Pop>
        <Pop d={at(0.36)}><Door icon="📞" name="電話の 自動音声" /></Pop>
        <Pop d={at(0.5)}><Door icon="📟" name="昔の ケータイの ページ" /></Pop>
      </Row>
      <Pop d={at(0.7)}><Bar h={170}><Title size={46}>会員番号　<Mono size={52} color={C.gold}>2046</Mono></Title><Title size={56} color={C.fire}>＋</Title><Title size={46}>4 けたの 暗証番号　<Mono size={52} color={C.gold}>＊＊＊＊</Mono></Title></Bar></Pop>
    </Center>
  );
};
const CodeTags: React.FC<{ tags: [string, string, string][]; ds: number[]; w?: number }> = ({ tags, ds, w = 440 }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 34 }}>
    {tags.map(([k, s, c], i) => <Pop key={k} d={ds[i]}><Card color={c} style={{ ...box(w, 136), padding: 6, ...col, gap: 10 }}><Title size={28} color={C.dim}>{k}</Title><Title size={36} color={c}>{s}</Title></Card></Pop>)}
  </div>
);
const Code = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <CodePanel snippet={K.CODE} maxLines={13} steps={[{ lines: [], at: 0 }, { lines: [11], at: at(0.12) }, { lines: [8, 9], at: at(0.32) }, { lines: [21], at: at(0.6) }]} fontSize={26} width={1220} />
      <CodeTags ds={[at(0.16), at(0.36), at(0.66)]} tags={[['11 行目　📱 アプリ', 'まちがいを 数える', GREEN], ['8 行目　📱 アプリ', '5 回で 止める', GREEN], ['21 行目　📞 電話', '数えていない', C.red]]} />
    </Center>
  );
};
const Guard = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Who icon="📱" name="アプリ" size={170} w={260} />
      <div style={{ ...col, gap: 14 }}>
        {Array.from({ length: BAD.app.wrong! }, (_, i) => <Pop key={i} d={at(0.12 + i * 0.045)}><Card color={C.line} style={{ ...box(620, 84), padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><Mono size={46} color={C.gold}>{String(i).padStart(4, '0')}</Mono><Title size={38} color={C.red}>✘ ちがいます</Title></Card></Pop>)}
      </div>
      <div style={{ ...col, gap: 36 }}>
        <Pop d={at(0.44)}><Say c={GREEN} w={640} h={180} size={44}><Stop /></Say></Pop>
        <Pop d={at(0.74)}><Card color={GREEN} style={{ ...box(640, 200), ...col, gap: 14 }}><Title size={42}>正しい <Mono size={48} color={C.gold}>{REC.pin}</Mono> でも</Title><Title size={48} color={GREEN}>{BAD.app.rightPin ? '✔ 入れない' : ''}</Title></Card></Pop>
      </div>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={50}>
        <Pop d={at(0.1)}><Card style={{ ...box(560, 420), ...col, gap: 26 }}><Big size={120}>🤖📞</Big><Title size={42}>夜 10 時から 試し続ける</Title><Title size={42} color={C.gold}>1 回 6 秒</Title></Card></Pop>
        <Pop d={at(0.24)}><Dial from={at(0.3)} to={at(0.86)} w={960} /></Pop>
      </Row>
      <Pop d={at(0.72)}><Bar c={C.red} h={160} w={1570}><Title size={60} color={C.gold}>🕓 朝 {BAD.phone.clock}</Title><Pop d={at(0.86)}><Title size={60} color={C.red}>🧳 {yen(BAD.phone.yen)}が 引き出された</Title></Pop></Bar></Pop>
    </Center>
  );
};
const Year = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.04)}><Bar c={C.gold} h={190}><Title size={48}>👩 花子さんの「まちがえた 回数」</Title><Pop d={at(0.22)}><Title size={100} color={C.gold}>{BAD.phone.misses} 回</Title></Pop></Bar></Pop>
      <Pop d={at(0.34)}><Bar c={GREEN}><Title size={46}>📅 ふつうの 1 年　{num(REC.year.uses)} 回</Title><Title size={50} color={GREEN}>✔ {num(REC.year.right)} 回とも 正しい</Title></Bar></Pop>
      <Pop d={at(0.6)}><Bar c={GREEN}><Title size={46}>🔍📱 アプリを 試した 人</Title><Title size={50} color={GREEN}>✔「止まります。合格」</Title></Bar></Pop>
    </Center>
  );
};
const Case: React.FC<{ id: string; name: string; cells: [string, string, string][]; ds: number[]; note: string }> = ({ id, name, cells, ds, note }) => (
  <Center gap={36}>
    <Pop><Card color={C.fire} style={{ ...box(1660, 210), ...col, gap: 18 }}><Mono size={60} color={C.gold}>{id}</Mono><Title size={42}>{name}</Title></Card></Pop>
    <Row gap={26}>{cells.map(([icon, s, c], i) => <Row key={s} gap={26}>{i ? <Arrow d={ds[i]} /> : null}<Pop d={ds[i]}><Card color={c} style={{ ...box(480, 260), padding: '20px 10px', ...col, gap: 24 }}><Big size={90}>{icon}</Big><Title size={36} color={c === C.line ? C.text : c}>{s}</Title></Card></Pop></Row>)}</Row>
    <Note>{note}</Note>
  </Center>
);
const Avideo = () => {
  const at = useAt();
  return <Case id="CVE-2026-86729（WWBN AVideo）" name="動画サイトを 作る ソフト" ds={[at(0.32), at(0.56), at(0.82)]} note="NVD の 分類は CWE-307。CVSS 3.1 は 7.4（VulnCheck）。29.1.0 で 対策。近い 例：Nextcloud（CVE-2023-39960）" cells={[['🚪', '5 分に 10 回まで', GREEN], ['🚪📄❓', '説明書に 無い 入り口', C.gold], ['🔁🔓', '何回でも 試せた', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={46}>
        <Pop d={at(0.36)}><Who icon="🍳🚪" name="台所" size={120} w={280} /></Pop>
        <Pop d={at(0.42)}><Who icon="🐭🦊" name="こちらへ どうぞ" size={120} w={400} /></Pop>
        <Arrow d={at(0.52)} />
        <Pop d={at(0.12)}><Card color={GREEN} style={{ ...box(720, 280), ...col, gap: 14 }}><Big size={120}>🐻</Big><Title size={42} color={GREEN}>合言葉を 聞くのは、クマだけ</Title></Card></Pop>
      </Row>
      <Row gap={30}>
        <Pop d={at(0.66)}><Say w={400} h={150} size={46}>🚪 玄関 2 回</Say></Pop>
        <Title size={60} color={C.fire}>＋</Title>
        <Pop d={at(0.76)}><Say w={400} h={150} size={46}>🍳 台所 1 回</Say></Pop>
        <Title size={60} color={C.fire}>＝</Title>
        <Pop d={at(0.86)}><Say c={GREEN} w={560} h={150} size={48}>3 回「また、あした」</Say></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <CodePanel snippet={K.FIX} maxLines={13} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.18) }, { lines: [19, 24], at: at(0.52) }, { lines: [11], at: at(0.78) }]} fontSize={26} width={1220} />
      <CodeTags ds={[at(0.24), at(0.54), at(0.82)]} tags={[['5 行目', '番号を 見るのは ここだけ', GREEN], ['19・24 行目　📱📞', 'そこへ 聞く', GREEN], ['11 行目', '同じ 数に 足す', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop d={at(0.04)}><Bar c={GREEN} h={180}><Title size={46}>📞 {GOOD.phone.wrong} 回 まちがえて「{GOOD.phone.stop}」</Title></Bar></Pop>
      <Pop d={at(0.28)}><Bar c={GREEN} h={180}><Title size={46}>🧳 花子さんの 積み立て</Title><Title size={64} color={GREEN}>✔ {yen(GOOD.phone.left)}</Title></Bar></Pop>
      <Pop d={at(0.5)}><Bar c={C.gold} h={180}><Title size={46}>📱 アプリも 一緒に 止まる</Title><Pop d={at(0.7)}><Title size={46} color={C.gold}>忘れた {REC.yearGood.window} 人は 窓口へ</Title></Pop></Bar></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '26px 10px' };
  return (
    <Center gap={50}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>数える 行を、電話にも 書き写した。防げる？</Title></Row>
      <Row gap={50}>
        <Pop d={at(0.16)}><Door icon="📱" name="アプリ" c={GREEN} w={560} sub={<Title size={36} color={GREEN}>✔ 5 回で 止める 行</Title>} /></Pop>
        <Pop d={at(0.3)}><Title size={44} color={C.fire}>書き写す<br />→</Title></Pop>
        <Pop d={at(0.38)}><Door icon="📞" name="電話の 自動音声" c={GREEN} w={560} sub={<Title size={36} color={GREEN}>✔ 5 回で 止める 行</Title>} /></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.72)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　防げる</Title></Card></Pop>
        <Pop d={at(0.84)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　防げない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const n = useCount(at(0.66), at(0.8), 0, ONLY.keitai.tries!);
  return (
    <Center gap={36}>
      <Title size={56} color={C.red}>B　防げない</Title>
      <Row gap={40}>
        <Pop d={at(0.04)}><Door icon="📱" name="アプリ" c={GREEN} sub={<Title size={36} color={GREEN}>✔ {ONLY.app.wrong} 回で 止まる</Title>} /></Pop>
        <Pop d={at(0.14)}><Door icon="📞" name="電話" c={GREEN} sub={<Title size={36} color={GREEN}>✔ {ONLY.phone.wrong} 回で 止まる</Title>} /></Pop>
        <Pop d={at(0.46)}><Door icon="📟" name="昔の ケータイの ページ" c={C.red} sub={<Title size={36} color={C.red}>✘ 数えていない</Title>} /></Pop>
      </Row>
      <Pop d={at(0.64)}><Bar c={C.red} h={170} w={1580}><Title size={60} color={C.red}>{num(n)} 回目{n >= ONLY.keitai.tries! ? 'で 入れた' : ''}</Title><Pop d={at(0.84)}><Title size={56}>🧳 また {yen(ONLY.keitai.left)}</Title></Pop></Bar></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [['🚪 玄関', '✔ クマ', GREEN, 0.26], ['🍳 台所の 戸', '✔ クマのところへ', GREEN, 0.34], ['🪟 屋根うらの 窓', '🔨 使わない → ふさぐ', C.gold, 0.5]];
  return (
    <Center gap={40}>
      <Row gap={60}>
        <Pop d={at(0.02)}><Who icon="🐻📝" name="戸を 全部、紙に 書く" size={150} w={480} /></Pop>
        <div style={{ ...col, gap: 20, padding: '26px 30px', borderRadius: 16, border: `6px solid ${C.gold}`, background: '#fff8e7' }}>
          <Title size={34} color="#b45309">📝 うちの 戸</Title>
          {rows.map(([a, b, c, d]) => <Pop key={a} d={at(d)}><div style={{ width: 960, display: 'flex', justifyContent: 'space-between', borderBottom: '2px dashed #b4530955', paddingBottom: 10 }}><Title size={44} color="#222">{a}</Title><Title size={44} color={c === GREEN ? '#15803d' : '#b91c1c'}>{b}</Title></div></Pop>)}
        </div>
      </Row>
      <Pop d={at(0.68)}><Bar c={C.gold} h={170} w={1580}><Title size={48}>📟 昔の ケータイの ページ</Title><Title size={56} color={C.fire}>→</Title><Title size={48} color={C.gold}>だれも 使わないなら 閉じる</Title></Bar></Pop>
    </Center>
  );
};
const Doors = () => {
  const at = useAt();
  const cells: [string, string, number][] = [['🕰️🔌', '前の 版の API', 0.18], ['📱🔌', 'スマホの アプリ専用', 0.34], ['📞', '電話', 0.52], ['🧑‍💼🖥️', 'お店の 人の 画面', 0.6]];
  return (
    <Center gap={50}>
      <Title size={60} color={C.gold}>忘れやすい 入り口</Title>
      <Row gap={30}>{cells.map(([i, n, d]) => <Pop key={n} d={at(d)}><Door icon={i} name={n} c={C.fire} w={410} h={290} /></Pop>)}</Row>
      <Pop d={at(0.78)}><Title size={48}>🖥️ 表の 画面だけを 試しても、<span style={{ color: C.red }}>見つからない</span></Title></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.08)}><Card color={C.red} style={{ ...box(1660), padding: '36px 20px' }}><Title size={56}>🚪🔒 玄関が 強くても、<br /><span style={{ color: C.red }}>台所の 戸から 入られる</span></Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.6)}><Card color={GREEN} style={{ ...box(810), padding: '44px 10px' }}><Title size={48}>入り口を <span style={{ color: GREEN }}>全部 数える</span></Title></Card></Pop>
        <Pop d={at(0.78)}><Card color={GREEN} style={{ ...box(810), padding: '44px 10px' }}><Title size={48}><span style={{ color: GREEN }}>同じ 場所</span>で 確かめる</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-420', '別の 入り口が、同じ 強さで 守られていない'], ['ASVS V6.3.4', 'どの 入り口も、同じ 強さで']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="クマの、台所の戸" />,
  s1: S1,
  s2: S2,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub={`labs/${LAB}`} />,
  form: Form,
  code: Code,
  guard: Guard,
  run: Run,
  year: Year,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  avideo: Avideo,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  s4: S4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  doors: Doors,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab={LAB} at={useAt()} />,
};
