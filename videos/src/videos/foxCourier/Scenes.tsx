import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab169.json';

const BAD = REC.exercise;
const LAB = 'lab169_fox_courier';
const num = (n: number) => n.toLocaleString('en-US');
const plain = (s: string) => s.replace(/^\w+: /, '');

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
/** 相談の手紙。gone の行は、erasedAt から線で消える */
const Letter: React.FC<{ head: string; items: [string, string][]; gone?: number; erasedAt?: number; w?: number; mono?: boolean; c?: string }> = ({ head, items, gone = -1, erasedAt = 0, w = 460, mono, c = C.gold }) => {
  const f = useCurrentFrame();
  const cut = interpolate(f, [erasedAt, erasedAt + 12], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ ...box(w), background: '#fff8e7', borderRadius: 18, border: `6px solid ${c}`, padding: '20px 24px 26px' }}>
      <Title size={30} color="#7c6f57">{head}</Title>
      {items.map(([icon, s], i) => (
        <div key={s} style={{ position: 'relative', marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, height: 74, opacity: i === gone ? 1 - (cut / 100) * 0.65 : 1 }}>
          <Big size={52}>{icon}</Big>{mono ? <Mono size={52} color="#222">{s}</Mono> : <Title size={46} color="#222">{s}</Title>}
          {i === gone ? <div style={{ position: 'absolute', left: '4%', top: 32, height: 12, width: `${cut * 0.92}%`, background: C.red, borderRadius: 6 }} /> : null}
        </div>
      ))}
    </div>
  );
};
/** 180 通の封筒。n 通目まで開く */
const Mails: React.FC<{ n: number; s?: number; per?: number }> = ({ n, s = 44, per = 30 }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, width: per * (s + 6) }}>
    {Array.from({ length: REC.people }, (_, i) => <div key={i} style={{ width: s, height: s, ...col, borderRadius: 7, background: i < n ? '#4a1420' : '#1a2238', border: `2px solid ${i < n ? C.red : '#4b5878'}`, boxSizing: 'border-box', fontSize: s * 0.56, lineHeight: 1 }}>{i < n ? '👁️' : '🔒'}</div>)}
  </div>
);

const Hook = () => {
  const at = useAt();
  const n = useCount(at(0.62), at(0.88), 0, BAD.read);
  return (
    <Center gap={30}>
      <Row gap={40}>
        <Who icon="📱" name="花子さん" size={130} w={200} />
        <Pop d={at(0.18)}><Card color={C.gold} style={{ ...box(1300, 190), ...col }}><Title size={54}>「{BAD.first}」</Title></Card></Pop>
      </Row>
      <Pop d={at(0.54)}><Mails n={n} /></Pop>
      <Pop d={at(0.62)}><Title size={64}>📡 空港の Wi-Fi で 読まれた 相談　<span style={{ color: C.red }}>{n} ／ {REC.people} 通</span></Title></Pop>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（病院も 人も 架空）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Row gap={60}>
        <Pop d={at(0.1)}><Card color={GREEN} style={{ ...box(680, 330), ...col, gap: 20 }}><Big size={120}>📱💪</Big><Title size={46}>スマホ：<span style={{ color: GREEN }}>強い 暗号</span></Title></Card></Pop>
        <Pop d={at(0.22)}><Card color={GREEN} style={{ ...box(680, 330), ...col, gap: 20 }}><Big size={120}>🏥💪</Big><Title size={46}>病院：<span style={{ color: GREEN }}>強い 暗号</span></Title></Card></Pop>
      </Row>
      <Pop d={at(0.52)}><Title size={50} color={C.dim}>壊されては いない</Title></Pop>
      <Pop d={at(0.72)}><Title size={90} color={C.gold}>なぜ、読めた？</Title></Pop>
    </Center>
  );
};
const S1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={40}>
        <Pop d={at(0.03)}><Who icon="🐻" name="クマさん" size={210} w={320} /></Pop>
        <Pop d={at(0.38)}><Letter head="うちに ある 箱" items={[['🔐', '鉄の 箱'], ['📦', '紙の 箱']]} w={520} /></Pop>
        <Arrow d={at(0.5)} />
        <Pop d={at(0.12)}><Who icon="🐰" name="ウサギさん" size={210} w={320} /></Pop>
      </Row>
      <Pop d={at(0.8)}><Card color={C.fire} style={{ ...box(1100, 190), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40 }}><Big size={120}>🦊</Big><Title size={50}>手紙も 荷物も、<span style={{ color: C.fire }}>キツネが 運ぶ</span></Title></Card></Pop>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={44}>
        <div style={{ ...col, gap: 10 }}><Big size={150}>🦊✏️</Big><Title size={38} color={C.red}>字を 消す</Title></div>
        <Letter head="うちに ある 箱" items={[['🔐', '鉄の 箱'], ['📦', '紙の 箱']]} gone={0} erasedAt={at(0.12)} w={520} c={C.red} />
        <Arrow d={at(0.34)} />
        <Pop d={at(0.36)}><div style={{ ...col, gap: 18 }}><Big size={170}>🐰</Big><Title size={42}>「紙しか 無いのか。</Title><Title size={42}>では、<span style={{ color: C.gold }}>紙の 箱で</span>」</Title></div></Pop>
      </Row>
      <Pop d={at(0.78)}><Card color={C.red} style={{ ...box(1000, 190), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40 }}><Big size={110}>🦊👀📦</Big><Title size={56} color={C.red}>のぞき放題</Title></Card></Pop>
    </Center>
  );
};
const Form = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50} color={C.gold}>お医者さんに 相談する アプリ</Title>
      <Row gap={30}>
        <Who icon="📱" name="スマホ" size={150} w={200} />
        <Pop d={at(0.2)}><Letter head="① 使える 暗号の 一覧" items={[['💪', 'new'], ['👴', 'old']]} mono w={440} /></Pop>
        <Arrow d={at(0.3)} />
        <Who icon="🏥" name="病院" size={150} w={200} />
        <Arrow d={at(0.4)} />
        <Pop d={at(0.42)}><Letter head="② これで 送って" items={[['💪', 'new']]} mono w={380} c={GREEN} /></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.56)}><Card color={GREEN} style={{ ...box(800, 210), ...col, gap: 14 }}><Row gap={20}><Mono size={56} color={GREEN}>new</Mono><Title size={44}>強い 暗号</Title></Row><Title size={38} color={C.dim}>鍵は {REC.keys.newDigits} けたの 数だけ。試し切れない</Title></Card></Pop>
        <Pop d={at(0.7)}><Card color={C.red} style={{ ...box(800, 210), ...col, gap: 14 }}><Row gap={20}><Mono size={56} color={C.red}>old</Mono><Title size={44}>古い 暗号</Title></Row><Title size={38} color={C.dim}>鍵は <span style={{ color: C.red }}>{num(REC.keys.old)} とおり</span>だけ</Title></Card></Pop>
      </Row>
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
      <CodePanel snippet={K.CODE} maxLines={17} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.1) }, { lines: [10, 11, 12], at: at(0.34) }, { lines: [18], at: at(0.68) }]} fontSize={25} width={1220} />
      <CodeTags ds={[at(0.14), at(0.38), at(0.72)]} tags={[['5 行目', '使える 暗号。強い 順', C.gold], ['10 行目：病院', '強い ほうから 探す', GREEN], ['18 行目：スマホ', '知っている 暗号か', GREEN]]} />
    </Center>
  );
};
const Guard = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={56} color={C.gold}>正しく 見える</Title>
      <Pop d={at(0.18)}><Card color={GREEN} style={{ ...box(1640, 220), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36 }}><Title size={46}>📱 new ・ 🏥 new</Title><Title size={56} color={C.fire}>→</Title><Title size={52} color={GREEN}>✔ 必ず new</Title></Card></Pop>
      <Pop d={at(0.56)}><Card color={GREEN} style={{ ...box(1640, 270), ...col, gap: 24 }}><Row gap={36}><Title size={46}>「暗号なし」に 書きかえる</Title><Title size={56} color={C.fire}>→</Title><Title size={52} color={GREEN}>✔ 断る</Title></Row><Title size={34} color={C.dim}>病院「{plain(REC.none.hospital)}」　スマホ「{plain(REC.none.phone)}」</Title></Card></Pop>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={46}>📡 一覧の 手紙は、<span style={{ color: C.red }}>まだ 暗号に なっていない</span></Title>
      <Row gap={26}>
        <Who icon="📱" name="花子さん" size={130} w={180} />
        <Arrow d={at(0.2)} />
        <Pop d={at(0.24)}><div style={{ ...col, gap: 18 }}><Title size={38} color={C.red}>📡 カゲロウさんの Wi-Fi</Title><Letter head="使える 暗号の 一覧" items={[['💪', 'new'], ['👴', 'old']]} mono gone={0} erasedAt={at(0.46)} w={480} c={C.red} /></div></Pop>
        <Arrow d={at(0.58)} />
        <Pop d={at(0.6)}><Letter head="病院に 届いた 一覧" items={REC.offer.arrived.map((s) => ['👴', s] as [string, string])} mono w={400} /></Pop>
        <Who icon="🏥" name="病院" size={130} w={180} />
      </Row>
      <Pop d={at(0.8)}><Card color={C.red} style={{ ...box(1500, 170), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30 }}><Title size={50}>🏥「古い スマホの 人だな」→</Title><Mono size={64} color={C.red}>{REC.offer.picked}</Mono><Title size={50}>を 選んだ</Title></Card></Pop>
    </Center>
  );
};
const Open = () => {
  const at = useAt();
  const tried = useCount(at(0.24), at(0.48), 0, BAD.tried);
  const n = useCount(at(0.66), at(0.88), 1, BAD.read);
  const f = useCurrentFrame();
  const open = f > at(0.5);
  return (
    <Center gap={28}>
      <Row gap={36}>
        <Pop d={at(0.18)}><Card color={C.gold} style={{ ...box(620, 260), ...col, gap: 16 }}><Title size={36} color={C.dim}>🗝️ 試した 鍵</Title><Title size={84} color={C.gold}>{num(tried)}</Title><Title size={34} color={C.dim}>／ {num(REC.keys.old)} とおり</Title></Card></Pop>
        <Card color={open ? C.red : C.line} style={{ ...box(980, 260), padding: 20, ...col, gap: 20 }}><Title size={36} color={C.dim}>花子さんの 相談</Title>{open ? <Title size={40} color={C.red}>「{BAD.first}」</Title> : <Title size={70}>🔒 ？？？？？</Title>}</Card>
      </Row>
      <Pop d={at(0.62)}><Mails n={open ? n : 0} s={42} per={30} /></Pop>
      <Pop d={at(0.66)}><Title size={56}>開いた 相談　<span style={{ color: C.red }}>{n} ／ {REC.people} 通</span><span style={{ fontSize: 36, color: C.dim }}>　（全部で {Math.round(BAD.seconds)} 秒）</span></Title></Pop>
    </Center>
  );
};
const Year = () => {
  const at = useAt();
  const cell = (d: number, icon: string, top: string, s: string) => <Pop d={d}><Card color={GREEN} style={{ ...box(800, 300), padding: 14, ...col, gap: 18 }}><Big size={84}>{icon}</Big><Title size={38} color={C.dim}>{top}</Title><Title size={58} color={GREEN}>{s}</Title></Card></Pop>;
  return (
    <Center gap={40}>
      <Title size={56} color={C.gold}>🏥 病院は、気づかない</Title>
      <Row gap={40}>
        {cell(at(0.12), '📡', '書きかえられた 日も、届く', `✔ ${BAD.arrived} ／ ${REC.people} 通`)}
        {cell(at(0.34), '📅', 'ふつうの 1 年', `✔ ${num(REC.year.arrived)} ／ ${num(REC.year.sent)} 通`)}
      </Row>
      <Pop d={at(0.62)}><Card color={C.gold} style={{ ...box(1640, 170), ...col }}><Title size={46}>👴 <Mono size={50} color={C.gold}>old</Mono> は、古い スマホの <span style={{ color: C.gold }}>{REC.year.old} 通</span>の ための、親切</Title></Card></Pop>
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
const Knob = () => {
  const at = useAt();
  return <Case id="CVE-2019-9506" name="Bluetooth（イヤホンや キーボードを つなぐ 電波）の 規格" ds={[at(0.2), at(0.5), at(0.76)]} note="別名 KNOB。NVD の CVSS 3.1 は 8.1。規格の 5.1 までが 対象" cells={[['🎧📱', '鍵の 長さを 相談', C.line], ['🧍📶', '近くの 人が 割りこむ', C.gold], ['🔑', '鍵は たった 256 とおり', C.red]]} />;
};
const Erlang = () => {
  const at = useAt();
  return <Case id="CVE-2026-55953" name="Erlang（通信の ソフトを 作る 言語）の、TLS 1.2 で つなぐ 側" ds={[at(0.3), at(0.56), at(0.76)]} note="CWE-757。NVD の CVSS 3.1 は 7.4。OTP 27.3.4.15 ／ 28.5.0.4 ／ 29.0.4 で 直された" cells={[['📜❓', '返事を 一覧と 比べない', C.line], ['🧍✏️', '途中の 人が 返事を 作る', C.gold], ['👀', '相手を 確かめない 暗号に', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={60}>
        <Who icon="🐻" name="クマさん" size={190} w={280} />
        <Pop d={at(0.14)}><Card color={C.red} style={{ ...box(440, 330), ...col, gap: 20 }}><Big size={130}>🗑️📦</Big><Title size={42} color={C.red}>紙の 箱は 捨てた</Title></Card></Pop>
        <Pop d={at(0.38)}><Card color={GREEN} style={{ ...box(440, 330), ...col, gap: 20 }}><Big size={130}>🔐</Big><Title size={42} color={GREEN}>鉄の 箱だけ</Title></Card></Pop>
        <Who icon="🐰" name="ウサギさん" size={190} w={280} />
      </Row>
      <Pop d={at(0.62)}><Card color={GREEN} style={{ ...box(1500, 180), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40 }}><Big size={100}>🦊✏️</Big><Title size={50}>字を 消されたら、<span style={{ color: GREEN }}>送らない</span></Title></Card></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <CodePanel snippet={K.FIX} maxLines={17} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.1) }, { lines: [5, 10, 18], at: at(0.55) }]} fontSize={25} width={1220} />
      <CodeTags ds={[at(0.2), at(0.58), at(0.72)]} tags={[['5 行目', 'old を 消す', GREEN], ['10 行目', '病院が 使う', C.gold], ['18 行目', 'スマホも 使う', C.gold]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  const cell = (d: number, icon: string, top: string, s: string, c = GREEN, size = 52) => <Pop d={d}><Card color={c} style={{ ...box(810, 280), padding: 14, ...col, gap: 16 }}><Big size={76}>{icon}</Big><Title size={36} color={C.dim}>{top}</Title><Title size={size} color={c}>{s}</Title></Card></Pop>;
  return (
    <Center gap={34}>
      <Row gap={40}>
        {cell(at(0.1), '📡🛑', '同じ Wi-Fi：送る 前に 止まった', `${REC.solution.refused} ／ ${REC.people} 通`)}
        {cell(at(0.28), '👀', '読まれた 相談', `${REC.solution.read} 通`)}
      </Row>
      <Row gap={40}>
        {cell(at(0.42), '📶', '別の 電波なら、new で 届く', `✔ ${REC.solutionPlain.arrived} ／ ${REC.people} 通`)}
        {cell(at(0.64), '👴📱', `古い スマホの ${REC.yearGood.refused} 通`, `「${REC.yearGood.why[0]}」`, C.gold, 42)}
      </Row>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '26px 10px' };
  const list = (icon: string, name: string, s: string, c: string) => <Card color={c} style={{ ...box(780, 210), ...col, gap: 18 }}><Title size={42}>{icon} {name}</Title><Mono size={48} color={c}>{s}</Mono></Card>;
  return (
    <Center gap={36}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>病院だけ 直せば、安全？</Title></Row>
      <Row gap={40}>
        <Pop d={at(0.14)}>{list('📱', 'スマホ：そのまま', '["new", "old"]', C.gold)}</Pop>
        <Pop d={at(0.28)}>{list('🏥', '病院：old を 消した', '["new"]', GREEN)}</Pop>
      </Row>
      <Pop d={at(0.44)}><Card color={GREEN} style={{ ...box(1600, 130), ...col }}><Title size={44}>📡 さっきの 手口　<span style={{ color: GREEN }}>✔ {REC.hospitalOnlyFox.refused} 通とも 断れた</span></Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.62)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.72)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const R = REC.hospitalOnlyFake;
  return (
    <Center gap={36}>
      <Title size={56} color={C.red}>B　まだ 危ない</Title>
      <Row gap={26}>
        <Who icon="🏥" name="病院" size={120} w={240} />
        <Pop d={at(0.14)}><Letter head="病院の 返事" items={[['💪', 'new']]} mono w={330} c={GREEN} /></Pop>
        <Arrow d={at(0.2)} />
        <Pop d={at(0.24)}><div style={{ ...col, gap: 14 }}><Title size={36} color={C.red}>📡✏️ 書きかえ</Title><Letter head="病院の 返事？" items={[['👴', 'old']]} mono w={330} c={C.red} /></div></Pop>
        <Arrow d={at(0.42)} />
        <Pop d={at(0.44)}><Who icon="📱" name="信じて old で 送る" size={120} w={360} /></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.62)}><Card style={{ ...box(780, 210), ...col, gap: 14 }}><Title size={38} color={C.dim}>🏥 病院に 届いた</Title><Title size={76}>{R.arrived} 通</Title></Card></Pop>
        <Pop d={at(0.76)}><Card color={C.red} style={{ ...box(780, 210), ...col, gap: 14 }}><Title size={38} color={C.dim}>👀 読まれた</Title><Title size={76} color={C.red}>{R.read} 通</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={54} color={C.gold}>もっと よい 直し方</Title>
      <Row gap={30}>
        <Pop d={at(0.14)}><Card style={{ ...box(480, 330), ...col, gap: 24 }}><Big size={110}>✉️✉️</Big><Title size={42}>一覧と 返事の 手紙</Title></Card></Pop>
        <Arrow d={at(0.28)} />
        <Pop d={at(0.3)}><Card color={C.gold} style={{ ...box(480, 330), ...col, gap: 24 }}><Big size={110}>✍️</Big><Title size={42} color={C.gold}>後から 署名</Title></Card></Pop>
        <Arrow d={at(0.42)} />
        <Pop d={at(0.44)}><Card color={GREEN} style={{ ...box(480, 330), ...col, gap: 24 }}><Big size={110}>🔍</Big><Title size={42} color={GREEN}>書きかえが 分かる</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Card color={GREEN} style={{ ...box(1640, 160), ...col }}><Title size={48}>自分で 作らずに、<span style={{ color: GREEN }}>TLS 1.3 を 使う</span></Title></Card></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.1)}><Card color={C.red} style={{ ...box(1660), padding: '40px 20px' }}><Title size={56}>弱い 暗号が 残っていると、<span style={{ color: C.red }}>そちらを 選ばされる</span></Title></Card></Pop>
      <Pop d={at(0.62)}><Card color={GREEN} style={{ ...box(1660), padding: '40px 20px' }}><Title size={60}>新しいのを 足したら、<span style={{ color: GREEN }}>古い ほうを 捨てる</span></Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-757', '暗号を 決める ときに、弱い ほうを 選んでしまう'], ['ASVS V12.1.1', '新しい 版の TLS だけを 使う'], ['ASVS V12.1.2', '推奨される 暗号だけを 使う']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="キツネの、荷物の相談" />,
  s1: S1,
  s2: S2,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub={`labs/${LAB}`} />,
  form: Form,
  code: Code,
  guard: Guard,
  run: Run,
  open: Open,
  year: Year,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  knob: Knob,
  erlang: Erlang,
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
