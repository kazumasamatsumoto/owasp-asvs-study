import { interpolate, useCurrentFrame } from 'remotion';
import { C, mono } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab155.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const num = (n: number) => n.toLocaleString('en-US');
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const FAKE = BAD.erase.screen[0];
const TRUE_HEAD = `${num(BAD.erase.data)} 円 / ${REC.to} / `;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const Big: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 150 }) => <div style={{ fontSize: size, lineHeight: 1.1, textAlign: 'center' }}>{children}</div>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 48 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: size * 1.45 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** 文字だけの黒い画面。中の 1 行は children で渡す */
const Black: React.FC<{ children: React.ReactNode; w?: number; h?: number; size?: number; title?: string; color?: string }> = ({ children, w = 1700, h, size = 46, title = '承認する 人の 画面', color = C.line }) => (
  <div style={{ width: w, background: '#000', border: `3px solid ${color}`, borderRadius: 20, overflow: 'hidden', boxShadow: '0 24px 60px #0008' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 22px', borderBottom: `2px solid ${C.line}` }}>
      {[C.red, C.gold, GREEN].map((c) => <span key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
      <span style={{ marginLeft: 14 }}><Title size={28} color={C.dim}>{title}</Title></span>
    </div>
    <div style={{ height: h, boxSizing: 'border-box', padding: '24px 32px', fontFamily: mono, fontWeight: 800, fontVariantLigatures: 'none', fontSize: size, lineHeight: 1.55, whiteSpace: 'pre', color: C.text }}>{children}</div>
  </div>
);
const Caret = () => <span style={{ display: 'inline-block', width: 22, height: 46, background: C.gold, verticalAlign: 'middle' }} />;
/** 命令の文字（\x1b[2K と \r）だけ赤くする */
const Orders: React.FC<{ text: string; color?: string }> = ({ text, color = C.red }) => <>{text.split(/(\\x1b\[2K|\\r|\[2K)/).map((t, i) => <span key={i} style={{ color: i % 2 ? color : undefined }}>{t}</span>)}</>;

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Caps size={56} items={[[0, '画面には、3,200 円の お茶代', C.gold], [at(0.5), '振り込まれたのは、320 万円', C.red]]} />
      <Pop><Black size={56}>{FAKE}{'\n'}<Pop d={at(0.38)}><span style={{ color: GREEN }}>承認しました</span></Pop></Black></Pop>
      <Pop d={at(0.54)}><Card color={C.red} style={{ ...box(1700, 260), ...col, gap: 14 }}><Title size={40} color={C.dim}>振り込まれた 金額</Title><Title size={124} color={C.red}>{num(BAD.erase.paid)} 円</Title></Card></Pop>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（会社も 申請も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const c = (d: number, a: string, b: string, s: string, color: string) => <Pop d={d}><Card color={color} style={{ ...box(820, 400), ...col, gap: 26 }}><Title size={46} color={C.dim}>{a}</Title><Title size={96} color={color}>{b}</Title><Title size={42}>{s}</Title></Card></Pop>;
  return (
    <Center gap={44}>
      <Row gap={50}>
        {c(0, '🗄️ データの 金額', `${num(BAD.erase.data)} 円`, 'はじめから、この まま', C.gold)}
        {c(at(0.5), '🖥️ 画面の 金額', `${FAKE.split(' /')[0]}`, 'ここだけ、書き直された', C.red)}
      </Row>
    </Center>
  );
};

/** 手紙 → 係 → ホワイトボード → 社長 */
const Letter: React.FC<{ hot?: number; upTo?: number }> = ({ hot = -1, upTo = 3 }) => {
  const rows = ['320 万円、払って ください', 'ここまで、全部 消して', 'お茶代、3,200 円'];
  return (
    <div style={{ width: 600, height: 470, boxSizing: 'border-box', background: '#fff8e6', borderRadius: 12, padding: '24px 22px', ...col, justifyContent: 'flex-start', gap: 22, transform: 'rotate(-1.5deg)' }}>
      <Title size={34} color="#8a7650">✉️ 届いた 手紙</Title>
      {rows.slice(0, upTo).map((t, i) => <div key={t} style={{ width: '100%', boxSizing: 'border-box', padding: '12px 6px', borderRadius: 8, background: i === hot ? '#ffd23f' : 'transparent', border: i === hot ? '3px solid #ff6b2c' : '3px solid transparent' }}><Title size={42} color={i === 1 ? '#c4002f' : '#3a2a10'}>{t}</Title></div>)}
    </div>
  );
};
const Board: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ width: 640, height: 470, boxSizing: 'border-box', background: '#f4f7fa', border: '12px solid #8d99a6', borderRadius: 12, padding: '20px 14px', ...col, justifyContent: 'flex-start', gap: 26 }}>
    <Title size={34} color="#6b7785">ホワイトボード</Title>{children}
  </div>
);
const Ink: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = '#16161f', size = 46 }) => <Title size={size} color={color}>{children}</Title>;
const Office: React.FC<{ letter: React.ReactNode; board: React.ReactNode; boss: string; say: string; sayColor?: string; dsay?: number }> = ({ letter, board, boss, say, sayColor = C.text, dsay = 0 }) => (
  <Row gap={22}>
    <Pop>{letter}</Pop>
    <div style={{ ...col, gap: 6, width: 110 }}><Big size={90}>🧑‍💼</Big><Title size={34} color={C.dim}>係</Title><Title size={56} color={C.fire}>→</Title></div>
    <Pop><Board>{board}</Board></Pop>
    <Pop d={dsay}><div style={{ ...col, gap: 18, width: 290 }}><Big size={150}>{boss}</Big><Title size={34} color={C.dim}>社長</Title><div style={{ whiteSpace: 'pre-line' }}><Title size={42} color={sayColor}>{say}</Title></div></div></Pop>
  </Row>
);
const PlainLetter = () => (
  <div style={{ width: 600, height: 470, boxSizing: 'border-box', background: '#fff8e6', borderRadius: 12, padding: '24px 22px', ...col, justifyContent: 'flex-start', gap: 40, transform: 'rotate(-1.5deg)' }}>
    <Title size={34} color="#8a7650">✉️ 届いた 手紙</Title><Title size={46} color="#3a2a10">チラシ 500 枚</Title><Title size={46} color="#3a2a10">52,200 円</Title>
  </div>
);
const J1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Caps items={[[0, '係が、手紙を ボードに 書き写す', C.gold], [at(0.48), '社長は、ボードだけを 見て 決める', C.gold]]} />
      <Office letter={<PlainLetter />} boss="👴" dsay={at(0.48)} say="払おう" board={<><Pop d={at(0.2)}><Ink>チラシ 500 枚</Ink></Pop><Pop d={at(0.3)}><Ink>52,200 円</Ink></Pop></>} />
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const two = f >= at(0.5);
  return (
    <Center gap={40}>
      <Caps items={[[0, '1 行目は、320 万円', C.gold], [at(0.5), '2 行目は、係への 命令', C.red]]} />
      <Office letter={<Letter hot={two ? 1 : 0} upTo={two ? 2 : 1} />} boss="👴" say="……" board={<Pop d={at(0.2)}><Ink size={42}>320 万円、払って ください</Ink></Pop>} />
    </Center>
  );
};
const J3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const wipe = interpolate(f, [at(0.1), at(0.28)], [0, 100], clamp);
  return (
    <Center gap={40}>
      <Caps items={[[0, '書いて ある とおりに、消す', C.red], [at(0.36), '3 行目を 書く', C.gold], [at(0.74), '社長に 見えるのは、これだけ', C.red]]} />
      <Office letter={<Letter hot={f >= at(0.36) ? 2 : 1} />} boss="👴" say={f >= at(0.74) ? 'お茶代か。\n払おう' : '……'} sayColor={f >= at(0.74) ? C.red : C.text}
        board={wipe < 100 ? <div style={{ clipPath: `inset(0 0 0 ${wipe}%)` }}><Ink size={42}>320 万円、払って ください</Ink></div> : <Pop d={at(0.42)}><Ink size={50}>お茶代、3,200 円</Ink></Pop>} />
    </Center>
  );
};

const Match: React.FC<{ items: [string, string, string, number][]; h?: number }> = ({ items, h = 170 }) => (
  <Row gap={30}>{items.map(([a, b, c, d]) => <Pop key={a} d={d}><Card color={c} style={{ ...box(items.length > 2 ? 545 : 840, h), padding: '10px', ...col, gap: h < 150 ? 6 : 12 }}><Mono size={42} color={c}>{a}</Mono><Title size={38}>{b}</Title></Card></Pop>)}</Row>
);
const Code = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.32) }, { lines: [7], at: at(0.84) }]} fontSize={42} width={1700} />
      <Match items={[['req.yen', '金額', C.gold, at(0.42)], ['req.to', '振込先', C.gold, at(0.5)], ['req.note', '申請した 人が 書いた 理由', C.red, at(0.6)]]} />
    </Center>
  );
};
const Chars = () => {
  const at = useAt();
  const r = (d: number, a: string, b: string, s: string, color: string) => <Pop d={d}><Card color={color} style={{ ...box(1660, 160), padding: '10px 50px', display: 'flex', alignItems: 'center', gap: 40 }}><div style={{ width: 340, textAlign: 'left' }}><Mono size={56} color={color}>{a}</Mono></div><div style={{ width: 560 }}><Title size={52}>{b}</Title></div><div style={{ flex: 1 }}><Title size={36} color={C.dim}>{s}</Title></div></Card></Pop>;
  return (
    <Center gap={32}>
      <Caps items={[[0, '黒い 画面には、目に 見えない「命令の 文字」が ある', C.gold]]} />
      {r(at(0.38), '\\x1b[2K', 'この 行を 消す', '\\x1b は ESC という 1 文字', C.red)}
      {r(at(0.54), '\\r', '左端に 戻る', 'これも 1 文字', C.red)}
      {r(at(0.72), '\\x1b[32m', '文字を 緑に する', 'ふだんは、こう 使う', GREEN)}
      <Note>左の 文字は、プログラムでの 書き方。画面には、出て こない</Note>
    </Center>
  );
};
const Through = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const [a, b, c] = [at(0.36), at(0.54), at(0.62)];
  const typed = FAKE.slice(0, Math.round(interpolate(f, [c, at(0.82)], [0, FAKE.length], clamp)));
  const body = f < a ? <>{TRUE_HEAD}<Caret /></> : f < b ? <><span style={{ visibility: 'hidden' }}>{TRUE_HEAD}</span><Caret /></> : <><span style={{ color: C.red }}>{typed}</span><Caret /></>;
  return (
    <Center gap={44}>
      <Caps items={[[0, '理由の 欄に、命令 2 つと にせの 1 行', C.gold], [a, '「この 行を 消す」→ 320 万円が 消える', C.red], [b, '「左端に 戻る」', C.red], [c, 'にせの 1 行が 書かれる', C.red]]} />
      <Pop><Card color={C.gold} style={{ ...box(1700, 190), ...col, gap: 16 }}><Title size={36} color={C.dim}>理由の 欄に 入れた 文字</Title><Mono size={44}><Orders text={REC.note} /></Mono></Card></Pop>
      <Pop d={at(0.06)}><Black size={54} h={150}>{body}</Black></Pop>
      <Note>黄色の 四角は、次に 文字が 書かれる 場所</Note>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Black size={48} title="承認の 前">{BAD.erase.screen[0]}</Black></Pop>
      <Row gap={40}>
        <Pop d={at(0.18)}><Row gap={20}><Big size={110}>👩‍💼</Big><Title size={46} color={C.gold}>お茶代ね。承認</Title></Row></Pop>
        <Pop d={at(0.34)}><Title size={70} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.38)}><Card color={C.red} style={{ ...box(820, 170), ...col }}><Title size={78} color={C.red}>−{num(BAD.erase.paid)} 円</Title></Card></Pop>
      </Row>
      <Pop d={at(0.74)}><Black size={48} title="もう一度 開いても" color={C.red}>{BAD.erase.again[0]}</Black></Pop>
    </Center>
  );
};
const Small = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <Caps items={[[0, '作った 人は、気づかない', C.gold], [at(0.68), 'データの 金額は、正しい まま', C.red]]} />
      <Pop d={at(0.18)}><Black size={42} title="ふつうの 申請">{REC.sample.join('\n')}</Black></Pop>
      <Row gap={40}>
        <Pop d={at(0.34)}><Card color={GREEN} style={{ ...box(830, 160), ...col }}><Title size={46} color={GREEN}>✔ {BAD.normal.same} 件とも 正しく 出る</Title></Card></Pop>
        <Pop d={at(0.68)}><Card color={GREEN} style={{ ...box(830, 160), ...col }}><Title size={46} color={GREEN}>✔ データは {num(BAD.erase.data)} 円</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Tom = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Card color={C.fire} style={{ ...box(1660, 230), ...col, gap: 18 }}><Mono size={64} color={C.gold}>CVE-2025-55754</Mono><Title size={44}>Apache Tomcat（サイトを 動かす ソフト）</Title></Card></Pop>
      <Pop d={at(0.5)}><Card style={{ ...box(1660, 270), ...col, gap: 24 }}><Title size={42} color={C.dim}>届いた 命令の 文字を</Title><Title size={54}>記録（ログ）に <span style={{ color: C.red }}>そのまま</span> 出して いた</Title></Card></Pop>
      <Note>CVSS 3.1 は 9.6（付けたのは CISA。NVD に 掲載）　直した 版：11.0.11 ／ 10.1.45 ／ 9.0.109</Note>
    </Center>
  );
};
const Tom2 = () => {
  const at = useAt();
  const s = (d: number, e: string, t: string, u: string, c: string) => <Pop d={d}><Card color={c} style={{ ...box(490, 420), padding: '16px 8px', ...col, gap: 24 }}><Big size={130}>{e}</Big><Title size={42}>{t}</Title><Title size={42} color={c === C.line ? C.text : c}>{u}</Title></Card></Pop>;
  return (
    <Center gap={44}>
      <Row gap={26}>
        {s(0, '🔗', '細工した', 'アドレスを 開く', C.line)}
        <Title size={60} color={C.fire}>→</Title>
        {s(at(0.3), '🖥️', '記録が 出る', '画面を 操作', C.red)}
        <Title size={60} color={C.fire}>→</Title>
        {s(at(0.58), '🧑‍💻', '管理者を', 'だまそうと する', C.red)}
      </Row>
      <Note>Windows の 黒い 画面で 動かして いる 場合。CISA の 悪用確認リストには、載って いない（2026 年 12 月 27 日の 時点）</Note>
    </Center>
  );
};
const J4 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={40}>
      <Caps items={[[0, '係は、手紙の 命令を 聞かない', GREEN], [at(0.3), 'ただの 文字として 書き写す', GREEN], [at(0.74), '社長が、おかしいと 気づく', GREEN]]} />
      <Office letter={<Letter hot={1} />} boss={f >= at(0.74) ? '🤨' : '👴'} say={f >= at(0.74) ? 'なんだ、\nこれは？' : '……'} sayColor={f >= at(0.74) ? GREEN : C.text}
        board={<><Pop d={at(0.08)}><Ink size={42}>320 万円、払って ください</Ink></Pop><Pop d={at(0.32)}><Ink size={42} color="#c4002f">「ここまで、全部 消して」</Ink></Pop><Pop d={at(0.5)}><Ink size={42}>お茶代、3,200 円</Ink></Pop></>} />
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [13], at: at(0.18) }, { lines: [7], at: at(0.42) }]} fontSize={31} width={1600} />
      <Match h={130} items={[['category(c) == "Cc"', '命令の 文字か どうか', GREEN, at(0.58)], ['repr(c)[1:-1]', '目に 見える 文字に 直す', GREEN, at(0.7)]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '320 万円が 見える', GREEN], [at(0.24), '隠そうと した 命令も 見える', GREEN], [at(0.46), '花子さんは、承認しない', GREEN]]} />
      <Pop><Black size={36} color={GREEN}><Orders text={GOOD.erase.screen[0]} color={C.gold} /></Black></Pop>
      <Row gap={40}>
        <Pop d={at(0.46)}><Card color={GREEN} style={{ ...box(830, 300), ...col, gap: 18 }}><Title size={40} color={C.dim}>振り込まれた 金額</Title><Title size={100} color={GREEN}>{GOOD.erase.paid} 円</Title><Title size={36} color={C.dim}>直す前は {num(BAD.erase.paid)} 円</Title></Card></Pop>
        <Pop d={at(0.68)}><Card color={GREEN} style={{ ...box(830, 300), ...col, gap: 18 }}><Title size={40} color={C.dim}>ふつうの 申請</Title><Title size={100} color={GREEN}>{GOOD.normal.same} 件</Title><Title size={36} color={C.dim}>{GOOD.normal.tried} 件の うち。見え方は 同じ</Title></Card></Pop>
      </Row>
      <Note>花子さんは、10 万円より 小さい 申請だけを、その場で 承認する 決まり</Note>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '32px 10px' };
  const ln = (t: string, c: string = C.text) => <div><Mono size={40} color={c}>{t}</Mono></div>;
  return (
    <Center gap={40}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>ESC（\x1b）だけを 取り除いた。安全？</Title></Row>
      <Pop><Card style={{ ...box(1700), padding: '32px 60px', textAlign: 'left' }}>
        {ln('line = f"{req.yen:,} 円 / {req.to} / {req.note}"')}
        <Pop d={at(0.3)} style={{ background: '#ffd23f22', borderLeft: `6px solid ${C.gold}`, marginLeft: -20, paddingLeft: 14 }}>{ln('line = line.replace("\\x1b", "")', C.gold)}</Pop>
        {ln('return line')}
      </Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.68)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.78)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const e = REC.escOnly.returnOnly;
  return (
    <Center gap={34}>
      <Title size={58} color={C.red}>B　まだ 危ない（「左端に 戻る」が 残って いる）</Title>
      <Pop d={at(0.14)}><Card color={C.gold} style={{ ...box(1700, 180), ...col, gap: 14 }}><Title size={34} color={C.dim}>理由の 欄に 入れた 文字</Title><div style={{ display: 'flex', alignItems: 'center' }}><Mono size={42}><Orders text={`\\r${FAKE}`} /></Mono><Pop d={at(0.46)} style={{ marginLeft: 10, padding: '4px 30px', border: `3px dashed ${C.red}`, borderRadius: 8 }}><Title size={34} color={C.red}>空白 40 個</Title></Pop></div></Card></Pop>
      <Pop d={at(0.6)}><Black size={48} color={C.red}>{e.screen[0]}</Black></Pop>
      <Pop d={at(0.78)}><Card color={C.red} style={{ ...box(1700, 150), ...col }}><Title size={62} color={C.red}>承認すると、また {num(e.paid)} 円</Title></Card></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Card color={GREEN} style={{ ...box(1660), padding: '34px 20px', ...col, gap: 22 }}><Title size={50}>命令の 文字は、<span style={{ color: C.gold }}>種類ごと 全部</span> 直す</Title><Mono size={42} color={C.dim}>{'\\x1b  \\r  \\n  \\b  \\x9b  …'}</Mono><Title size={36} color={C.dim}>この 種類の 名前が、Cc（制御文字）</Title></Card></Pop>
      <Pop d={at(0.54)}><Card color={GREEN} style={{ ...box(1660), padding: '34px 20px', ...col, gap: 22 }}><Title size={50}><span style={{ color: C.gold }}>記録を 見る 画面</span>でも、同じように</Title><Title size={38} color={C.dim}>外から 届いた 文字を、黒い 画面に 出す 所は 全部</Title></Card></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={C.gold} style={{ ...box(1640), padding: '40px 20px' }}><Title size={58}>外から 届いた 文字は、<span style={{ color: C.gold }}>画面への 命令</span>にも なる</Title></Card></Pop>
      <Pop d={at(0.5)}><Card color={GREEN} style={{ ...box(1640), padding: '40px 20px' }}><Title size={58}><span style={{ color: GREEN }}>出す 直前に</span>、目に 見える 文字に 直す</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-150', '命令の 文字を そのまま 渡す'], ['OWASP Top 10:2025 A05', 'インジェクション（近い 項目）'], ['ASVS V1.1.2', '渡す 直前に、相手に 合わせて 直す']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="「消して」と書いてある手紙" />,
  j1: J1,
  j2: J2,
  j3: J3,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab155_obeyed_letter" />,
  code: Code,
  chars: Chars,
  through: Through,
  run: Run,
  small: Small,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  tom: Tom,
  tom2: Tom2,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j4: J4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab155_obeyed_letter" at={useAt()} />,
};
