import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab150.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const SENT = BAD.owner.said;
const num = (n: number) => n.toLocaleString('en-US');
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const ramp = (f: number, a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], clamp);

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 48 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: size * 1.45 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

const Big: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 150 }) => <div style={{ fontSize: size, lineHeight: 1.1, textAlign: 'center' }}>{children}</div>;

/** 再発行の申し込みの画面 */
const Phone: React.FC<{ who: string; number: string; birthday: string; pin: string; said: string; color: string; d?: number; h?: number }> = ({ who, number, birthday, pin, said, color, d = 0, h = 500 }) => (
  <div style={{ ...col, gap: 16 }}>
    <Title size={40}>{who}</Title>
    <div style={{ width: 760, height: h - 64, background: '#16202c', borderRadius: 30, border: `6px solid ${color}`, boxShadow: '0 24px 60px #0008', boxSizing: 'border-box', padding: '22px 34px', ...col, gap: 14 }}>
      {[['電話番号', number], ['生年月日', birthday], ['暗証番号', pin]].map(([k, v]) => (
        <div key={k} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#ffffff12', borderRadius: 12, padding: '10px 24px', boxSizing: 'border-box' }}><Title size={36} color={C.dim}>{k}</Title><Mono size={38}>{v}</Mono></div>
      ))}
      <div style={{ height: 90, marginTop: 8 }}><Pop d={d}><div style={{ background: said === SENT ? '#1d6b45' : '#7c2430', borderRadius: 14, padding: '14px 28px' }}><Title size={44} color="#fff">{said}</Title></div></Pop></div>
    </div>
  </div>
);

/** 廊下。窓口 3 つと、出口の扉（exit 番目の窓口の後ろ）。walk は、人がどこまで進んだか（0〜3） */
const Hall: React.FC<{ exit: number; walk: number; extra?: boolean; idle?: boolean }> = ({ exit, walk, extra, idle }) => {
  const names = extra ? ['契約', '誕生日', '暗証番号', '住所'] : ['契約', '誕生日', '暗証番号'];
  const cw = extra ? 270 : 320;
  const dw = 170;
  const gap = 30;
  const left = (i: number) => i * (cw + gap) + (i >= exit ? dw + gap : 0);
  const total = names.length * (cw + gap) + dw;
  const start = -150;
  const stops = [start, ...names.slice(0, exit).map((_, i) => left(i) + cw / 2 - 55), exit * (cw + gap) + dw / 2 - 55];
  const x = interpolate(walk, stops.map((_, i) => i), stops, clamp);
  return (
    <div style={{ position: 'relative', width: total, height: 430 }}>
      {names.map((n, i) => {
        const dead = i >= exit;
        return (
          <div key={n} style={{ position: 'absolute', left: left(i), top: 0, width: cw, height: 270, boxSizing: 'border-box', borderRadius: 20, background: C.panel, border: `4px solid ${dead ? '#55556a' : GREEN}`, opacity: dead && !idle ? 0.6 : 1, ...col, gap: 10 }}>
            <Big size={96}>{dead ? '🥱' : '🧑‍💼'}</Big>
            <Title size={extra ? 31 : 38} color={dead ? C.dim : C.text}>{n}の 窓口</Title>
            <Title size={30} color={dead ? C.red : GREEN}>{dead ? 'だれも 来ない' : '調べる'}</Title>
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: exit * (cw + gap), top: 0, width: dw, height: 270, boxSizing: 'border-box', borderRadius: 14, background: exit < names.length ? '#7c2430' : '#1d6b45', border: `5px solid ${exit < names.length ? C.red : GREEN}`, ...col, gap: 10 }}>
        <Big size={96}>🚪</Big><Title size={44} color="#fff">出口</Title>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 412, height: 6, borderRadius: 3, background: '#55556a' }} />
      <div style={{ position: 'absolute', left: x, top: 292, width: 110 }}><Big size={100}>🕵️</Big></div>
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Caps size={56} items={[[0, '電話番号しか 知らない人の 申し込み', C.text], [at(0.76), 'でたらめなのに、通った', C.red]]} />
      <Row gap={50}>
        <Pop><Phone who="🕵️ SIM の 再発行の 申し込み" number={REC.number} birthday="2000-01-31" pin="0000" said={BAD.stranger.said} color={C.red} d={at(0.74)} /></Pop>
        <Pop d={at(0.42)}><Card color={C.gold} style={{ ...box(700, 500), ...col, gap: 34 }}><Title size={44} color={C.gold}>花子さんの 本当の 契約とは</Title><Title size={46}>電話番号　<span style={{ color: GREEN }}>同じ</span></Title><Title size={46}>生年月日　<span style={{ color: C.red }}>違う</span></Title><Title size={46}>暗証番号　<span style={{ color: C.red }}>違う</span></Title></Card></Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（会社も 電話番号も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={40}>
      <Pop><Card color={C.red} style={{ ...box(1560, 330), ...col, gap: 10 }}><Title size={46} color={C.dim}>電話番号だけで、新しい SIM が 送られた 契約</Title><Title size={130} color={C.red}>{num(Math.round(ramp(f, 4, 36) * BAD.sent))} 件</Title><Title size={38} color={C.dim}>契約 {num(REC.contracts)} 件の うち</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.3)}><Card color={C.gold} style={{ ...box(760, 230), ...col, gap: 16 }}><Title size={64}>📞　💬　→　🕵️</Title><Title size={42} color={C.gold}>電話も SMS も、知らない人に</Title></Card></Pop>
        <Pop d={at(0.78)}><Card color={C.red} style={{ ...box(760, 230), ...col, gap: 20 }}><Title size={42}>原因は、空白 4 つ</Title><Row gap={10}>{[0, 1, 2, 3].map((i) => <div key={i} style={{ width: 60, height: 74, border: `4px dashed ${C.red}`, borderRadius: 8 }} />)}<Mono size={56} color={C.gold}>return</Mono></Row></Card></Pop>
      </Row>
      <Note>SIM は、電話番号が 入った 小さな カード。これを 入れた スマホに、電話が かかってくる</Note>
    </Center>
  );
};
const J1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={56}>
      <Caps items={[[0, '廊下に、窓口が 3 つ', C.gold], [at(0.66), '3 つとも 通った人だけに、SIM を 渡したい', GREEN]]} />
      <Hall exit={3} walk={interpolate(f, [at(0.2), at(0.95)], [0, 4], clamp)} />
      <Note>これは、作った人の つもり</Note>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={56}>
      <Caps items={[[0, '出口の 扉が、1 つ目の すぐ後ろに', C.red], [at(0.56), '「問題なし」と 言われたら、もう 外', C.red]]} />
      <Hall exit={1} walk={interpolate(f, [at(0.3), at(0.5), at(0.78), at(0.92)], [0, 1, 1, 2], clamp)} />
      <Note>実際に 付けて しまった 場所</Note>
    </Center>
  );
};
const J3 = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Caps items={[[0, '係の人は、座っている', C.gold], [at(0.38), 'でも、だれも 来ない', C.red], [at(0.6), '外からは、3 つとも 調べて いるように 見える', C.gold]]} />
      <Hall exit={1} walk={2} idle />
      <Note>窓口が ある ことと、通る ことは、別の 話</Note>
    </Center>
  );
};
const Code = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [4], at: 0 }, { lines: [9], at: at(0.27) }, { lines: [11], at: at(0.5) }, { lines: [13], at: at(0.74) }]} fontSize={34} width={1660} />
      <Caps items={[[0, '4　確かめが 3 つ：契約・誕生日・暗証番号', GREEN], [at(0.27), '9　順番に 取り出す', GREEN], [at(0.5), '11　問題が あるか', GREEN], [at(0.74), '13　理由を 返して 終わる', C.red]]} />
    </Center>
  );
};
/** 11〜13 行目を大きく出し、字下げのマスを見せる */
const Lines: React.FC<{ last: number; color: string; d: number }> = ({ last, color, d }) => {
  const cell = (k: number, c: string) => <div key={k} style={{ width: 38, height: 60, boxSizing: 'border-box', border: `2px solid ${c}`, borderRadius: 6 }} />;
  const line = (no: number, indent: number, code: string, c: string, hot?: boolean) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '8px 20px', background: hot ? `${color}22` : undefined, borderRadius: 10 }}>
      <div style={{ width: 90 }}><Mono size={40} color={C.dim}>{no}</Mono></div>
      {Array.from({ length: indent }, (_, k) => cell(k, hot ? (k >= 8 ? GREEN : color) : '#4a4a60'))}
      <div style={{ marginLeft: 10 }}><Mono size={48} color={c}>{code}</Mono></div>
    </div>
  );
  return (
    <Card style={{ width: 1560, boxSizing: 'border-box', padding: '26px 30px' }}>
      {line(11, 8, 'if problem:', C.gold)}
      {line(12, 12, 'log.append(problem)', C.text)}
      <Pop d={d} style={{ transformOrigin: 'left center' }}>{line(13, last, 'return problem', color, true)}</Pop>
    </Card>
  );
};
const Indent = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '13 行目は、空白が 4 つ 少ない', C.red], [at(0.4), '「もし 問題が あれば」の 外', C.red], [at(0.68), '問題が 無くても、ここで 終わる', C.red]]} />
      <Lines last={8} color={C.red} d={at(0.04)} />
      <Row gap={30}>
        <Pop d={at(0.42)}><Card style={{ ...box(765), padding: '22px 10px' }}><Title size={42}>12 行目：問題が あった 時だけ</Title></Card></Pop>
        <Pop d={at(0.5)}><Card color={C.red} style={{ ...box(765), padding: '22px 10px' }}><Title size={42} color={C.red}>13 行目：いつでも</Title></Card></Pop>
      </Row>
      <Note>Python では、行の 頭の 空白が、「どこまでが if の 中か」を 決める</Note>
    </Center>
  );
};
const Small = () => {
  const at = useAt();
  const card = (d: number, icon: string, t: string, input: string, said: string) => (
    <Pop d={d}><Card color={GREEN} style={{ ...box(780, 400), padding: '20px 16px', ...col, gap: 22 }}><Big size={96}>{icon}</Big><Title size={42}>{t}</Title><Mono size={36} color={C.dim}>{input}</Mono><Title size={42} color={GREEN}>{said}</Title></Card></Pop>
  );
  return (
    <Center gap={40}>
      <Caps items={[[0, '作った人も、試した', C.gold], [at(0.6), 'どちらも 正しい', GREEN], [at(0.78), 'だから、安心して しまう', C.red]]} />
      <Row gap={40}>
        {card(at(0.16), '👩', '本人の 申し込み', REC.number, BAD.owner.said)}
        {card(at(0.38), '❓', '契約の 無い 番号', REC.nobodyNumber, BAD.nobody.said)}
      </Row>
      <Note>どちらも、1 つ目の 確かめだけで 答えが 合って しまう</Note>
    </Center>
  );
};
/** 送った数と、通った数の帯 */
const Bar: React.FC<{ sent: number; color: string; d0: number; len: number }> = ({ sent, color, d0, len }) => {
  const f = useCurrentFrame();
  const p = ramp(f, d0, len);
  const w = 1560;
  return (
    <div style={{ ...col, gap: 28 }}>
      {([['送った 番号', REC.tried, C.gold], ['再発行が 通った', sent, color]] as const).map(([t, n, c]) => (
        <div key={t} style={{ width: w }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}><Title size={42}>{t}</Title><Title size={56} color={c}>{num(Math.round(n * p))} 件</Title></div>
          <div style={{ height: 54, background: '#ffffff14', borderRadius: 10, overflow: 'hidden' }}><div style={{ height: '100%', width: (w * n * p) / REC.tried, background: c, borderRadius: 10 }} /></div>
        </div>
      ))}
    </div>
  );
};
const Run = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Caps items={[[0, '番号を 1 万個、順番に 送る', C.gold], [at(0.34), '誕生日も 暗証番号も、でたらめの まま', C.gold], [at(0.68), '契約の ある 2,400 件が、全部 通った', C.red]]} />
      <Bar sent={BAD.sent} color={C.red} d0={4} len={at(0.66)} />
      <Row gap={40}>
        <Pop d={at(0.72)}><Card color={C.red} style={{ ...box(760), padding: '24px 10px' }}><Title size={42}>調べた 確かめ　<span style={{ color: C.red }}>{BAD.checks} つの うち {BAD.stranger.used.length} つ</span></Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={{ ...box(760), padding: '24px 10px' }}><Title size={42} color={C.dim}>断ったのは、契約の 無い 番号だけ</Title></Card></Pop>
      </Row>
      <Note>090-0000-0000 から 090-0000-9999 まで。どれも 架空の 番号</Note>
    </Center>
  );
};
const Goto: React.FC<{ d: number }> = ({ d }) => (
  <Card color={C.gold} style={{ width: 960, height: 370, boxSizing: 'border-box', ...col, alignItems: 'flex-start', gap: 20 }}>
    <Mono size={42} color={C.dim}>if (途中の 確かめ)</Mono>
    <Mono size={50} color={C.text}>{'    goto fail;'}</Mono>
    <Pop d={d}><div style={{ background: `${C.red}33`, borderLeft: `6px solid ${C.red}`, padding: '6px 20px 6px 0', marginLeft: -6 }}><Mono size={50} color={C.red}>{'    goto fail;'}</Mono></div></Pop>
    <Mono size={42} color={C.dim}>（最後の 署名の 確かめ）</Mono>
  </Card>
);
const Apple = () => {
  const at = useAt();
  return (
    <Center gap={38}>
      <Pop><Title size={54} color={C.gold}>Apple の「goto fail」　CVE-2014-1266</Title></Pop>
      <Row gap={36}>
        <Goto d={at(0.78)} />
        <Pop d={at(0.34)}><Card style={{ ...box(560, 370), ...col, gap: 26 }}><Big size={110}>📱 🔒 🏦</Big><Title size={42}>通信相手が 本物かを<br />調べる 所</Title></Card></Pop>
      </Row>
      <Note>2014 年 2 月に 修正（iOS 7.0.6 など）。コードは 形だけを 書いた 説明用の もの</Note>
    </Center>
  );
};
const Apple2 = () => {
  const at = useAt();
  const step = (d: number, icon: string, t: React.ReactNode, c: string) => <Pop d={d}><Card color={c} style={{ ...box(490, 320), padding: '20px 8px', ...col, gap: 24 }}><Big size={100}>{icon}</Big><Title size={42} color={c}>{t}</Title></Card></Pop>;
  return (
    <Center gap={38}>
      <Caps items={[[0, '2 つ目の 行は、「もし」の 外', C.red], [at(0.3), '最後の 確かめが、動かない', C.red], [at(0.74), 'NVD の CVSS 3.1 は 7.4（High）', C.gold]]} />
      <Row gap={36}>
        {step(0, '⏭️', <>必ず<br />終わりへ 飛ぶ</>, C.gold)}
        {step(at(0.3), '✍️', <>署名の 確かめを<br />飛ばす</>, C.red)}
        {step(at(0.55), '👌', <>「問題なし」で<br />終わる</>, C.red)}
      </Row>
      <Note>通信の 途中に いる人が、本物の サーバーに なりすませた。NVD の 分類は CWE-295。CWE-483 の 例に 挙げたのは MITRE</Note>
    </Center>
  );
};
const J4 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={56}>
      <Caps items={[[0, '出口の 扉を、3 つ目の 後ろに 移す', GREEN], [at(0.5), '途中で 帰るのは、問題が 見つかった人だけ', GREEN]]} />
      <Hall exit={3} walk={interpolate(f, [at(0.1), at(0.3), at(0.4), at(0.62)], [0, 1, 1, 2], clamp)} />
      <div style={{ height: 60 }}><Pop d={at(0.66)}><Title size={46} color={C.red}>🧑‍💼「誕生日が 違います。お帰りください」</Title></Pop></div>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [13], at: at(0.14) }]} fontSize={34} width={1660} />
      <Caps items={[[at(0.14), '13　頭に、空白を 4 つ 足した', GREEN], [at(0.44), '問題が あった 時だけ、終わる', GREEN], [at(0.76), '無ければ、次の 確かめへ', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={50}>
        <Pop><Phone who="🕵️ 同じ 申し込み" number={REC.number} birthday="2000-01-31" pin="0000" said={GOOD.stranger.said} color={GREEN} d={at(0.12)} h={480} /></Pop>
        <Pop d={at(0.24)}><Card color={GREEN} style={{ ...box(700, 480), ...col, gap: 18 }}><Title size={42} color={C.dim}>電話番号だけで 通った</Title><Title size={130} color={GREEN}>{GOOD.sent} 件</Title><Title size={42} color={C.dim}>{num(REC.tried)} 個の うち</Title></Card></Pop>
      </Row>
      <Pop d={at(0.52)}><Card color={C.gold} style={{ ...box(1510), padding: '26px 20px' }}><Title size={46}>本人の 正しい 申し込みは、<span style={{ color: C.gold }}>{num(REC.contracts)} 件の うち {num(GOOD.owners)} 件</span> 通る</Title></Card></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '32px 10px' };
  return (
    <Center gap={44}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>確かめを 足せば、でたらめは 止まる？</Title></Row>
      <Pop d={at(0.12)}><Card color={C.gold} style={{ ...box(1600), padding: '36px 10px', ...col, gap: 24 }}><Title size={50}>契約　→　誕生日　→　暗証番号　→　<span style={{ color: C.gold }}>住所</span></Title><Title size={42} color={C.dim}>return の 空白は、直さない まま</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.7)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　止まる</Title></Card></Pop>
        <Pop d={at(0.84)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　止まらない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={54} color={C.red}>B　止まらない</Title>
      <Hall exit={1} walk={2} extra />
      <Row gap={40}>
        <Pop d={at(0.66)}><Card color={C.red} style={{ ...box(780), padding: '22px 10px' }}><Title size={44}>住所を 足した　<span style={{ color: C.red }}>{num(REC.more.sent)} 件 通る</span></Title></Card></Pop>
        <Pop d={at(0.8)}><Card color={GREEN} style={{ ...box(780), padding: '22px 10px' }}><Title size={44}>空白を 直した　<span style={{ color: GREEN }}>{GOOD.sent} 件</span></Title></Card></Pop>
      </Row>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  const head = (t: string, w: number) => <div style={{ width: w }}><Title size={34} color={C.dim}>{t}</Title></div>;
  const row = (d: number, t: string, a: string, b: string) => (
    <Pop d={d}><Card style={{ width: 1660, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '26px 30px' }}><div style={{ width: 480 }}><Title size={42} color={C.gold}>{t}</Title></div><div style={{ width: 580 }}><Title size={38} color={C.red}>{a}</Title></div><div style={{ width: 460 }}><Title size={38} color={GREEN}>{b}</Title></div></Card></Pop>
  );
  return (
    <Center gap={30}>
      <Caps items={[[0, '1 つだけ 間違えた 申し込みを 送る', C.gold], [at(0.84), 'どれも 断れば、合格', GREEN]]} />
      <div style={{ width: 1600, display: 'flex', justifyContent: 'space-between' }}>{head('送る もの', 480)}{head('直す 前の 返事', 580)}{head('直した 後の 返事', 460)}</div>
      {row(at(0.42), '誕生日だけ 違う', BAD.birthday.said, GOOD.birthday.said)}
      {row(at(0.6), '暗証番号だけ 違う', BAD.pin.said, GOOD.pin.said)}
      <Note>{'かっこ { } の ある 言語では、if の 中が 1 行でも、かっこを 書く'}</Note>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={GREEN} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}>終わる 行が、<span style={{ color: GREEN }}>「もし」の 中</span>に あるかを 見る</Title></Card></Pop>
      <Pop d={at(0.48)}><Card color={C.gold} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}><span style={{ color: C.gold }}>1 つずつ 間違えて</span>、本当に 断るかを 試す</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-483', 'ひとまとまりにする 行の、区切りの 間違い'], ['OWASP Top 10:2025 A07', '認証の 失敗'], ['ASVS V2.3.1', '手順を、決まった 順番で、飛ばさずに 進める']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="3 つの窓口と、出口の扉" />,
  j1: J1,
  j2: J2,
  j3: J3,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab150_early_exit" />,
  code: Code,
  indent: Indent,
  small: Small,
  run: Run,
  ch3: () => <ChapterCard no="3" title="実際に起きたこと" />,
  apple: Apple,
  apple2: Apple2,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j4: J4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab150_early_exit" at={useAt()} />,
};
