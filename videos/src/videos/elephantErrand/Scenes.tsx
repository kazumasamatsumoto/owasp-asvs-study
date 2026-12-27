import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab172.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const ASKED = REC.asked;
const HOMES = BAD.kagerou.homes;
const LAB = 'lab172_elephant_errand';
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


/** 許可の紙・注文の紙。白い紙に、1 行ずつ */
const Paper: React.FC<{ top: string; lines: React.ReactNode[]; w?: number; h?: number; size?: number; c?: string }> = ({ top, lines, w = 620, h = 280, size = 42, c = C.gold }) => (
  <div style={{ ...box(w, h), ...col, gap: 18, padding: '14px 16px', borderRadius: 14, border: `6px solid ${c}`, background: '#fff8e7' }}>
    <Title size={30} color="#b45309">{top}</Title>
    {lines.map((s, i) => <Title key={i} size={size} color="#222">{s}</Title>)}
  </div>
);
/** 届いた冊子の、最初の 3 軒 */
const Booklet: React.FC<{ ds: number[]; w?: number }> = ({ ds, w = 1000 }) => (
  <div style={{ width: w, boxSizing: 'border-box', padding: '20px 26px', borderRadius: 16, border: `6px solid ${C.red}`, background: '#fff8e7', ...col, gap: 12 }}>
    {BAD.kagerou.first!.map((x, i) => (
      <Pop key={x.home} d={ds[i]}><div style={{ width: w - 80, display: 'flex', justifyContent: 'space-between', borderBottom: '2px dashed #b4530955', paddingBottom: 8 }}>
        <Title size={36} color="#222">🏠 {x.home}</Title><Title size={36} color="#222">🧳 {x.away}</Title><Title size={36} color="#b91c1c">🔑 {x.key}</Title>
      </div></Pop>
    ))}
    <Title size={32} color="#b45309">… 全部で {num(HOMES)} 軒</Title>
  </div>
);

const Hook = () => {
  const at = useAt();
  const n = useCount(at(0.3), at(0.5), 0, HOMES);
  return (
    <Center gap={34}>
      <Row gap={50}>
        <Pop d={at(0.02)}><Who icon="📮🕵️" name="カゲロウさんの 家" size={130} w={400} /></Pop>
        <Pop d={at(0.18)}><Booklet ds={[at(0.44), at(0.54), at(0.64)]} w={1100} /></Pop>
      </Row>
      <Pop d={at(0.28)}><Card color={C.red} style={{ ...box(1620, 190), ...col }}><Title size={84} color={C.red}>よその家 {n} 軒の 留守と 鍵</Title></Card></Pop>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（お店も 家も 人も 架空）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Row gap={50}>
        <Who icon="🕵️" name="カゲロウさん" size={170} w={360} />
        <Arrow d={at(0.12)} />
        <Pop d={at(0.16)}><Who icon="📦🔒" name="名簿の 箱" size={150} w={420} /></Pop>
        <Pop d={at(0.42)}><Card color={GREEN} style={{ ...box(620, 260), ...col, gap: 20 }}><Title size={40} color={C.dim}>🏢 倉庫の 返事</Title><Title size={46} color={GREEN}>✔「{BAD.direct.reply}」</Title></Card></Pop>
      </Row>
      <Pop d={at(0.74)}><Title size={90} color={C.gold}>では、だれが 開けた？</Title></Pop>
    </Center>
  );
};
const S1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={40}>
        <Pop d={at(0.02)}><Who icon="🐰" name="預けた ウサギ" size={150} w={360} /></Pop>
        <Pop d={at(0.28)}><Who icon="🐘💪" name="お使いの ゾウ" size={150} w={420} /></Pop>
        <Pop d={at(0.48)}><Who icon="🦉🏚️" name="倉庫番の フクロウ" size={150} w={420} /></Pop>
        <Pop d={at(0.1)}><Who icon="🥕🥕" name="ニンジンの 棚" size={120} w={320} /></Pop>
      </Row>
      <Pop d={at(0.62)}><Paper top="📜 ウサギの 紙" w={1100} h={230} size={56} lines={['ゾウさんが 来たら、渡してください']} /></Pop>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const x = interpolate(f, [at(0.72), at(0.94)], [0, 900], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Center gap={44}>
      <Row gap={36}>
        <Pop d={at(0.02)}><Who icon="🦊" name="キツネ" size={130} w={230} /></Pop>
        <Pop d={at(0.14)}><Card color={C.red} style={{ ...box(620, 200), ...col }}><Title size={44}>💬「ウサギの 棚の、<br />ニンジンを 全部」</Title></Card></Pop>
        <Arrow d={at(0.3)} />
        <Pop d={at(0.38)}><Card color={GREEN} style={{ ...box(560, 200), ...col, gap: 14 }}><Title size={44}>🦉📜「ゾウだ。ある」</Title><Title size={40} color={GREEN}>✔ 渡す</Title></Card></Pop>
      </Row>
      <Pop d={at(0.6)}><div style={{ position: 'relative', width: 1640, height: 270, borderBottom: `6px solid ${C.line}` }}>
        <div style={{ position: 'absolute', left: x + 40, bottom: 8, fontSize: 130, whiteSpace: 'nowrap' }}>🥕🥕<span style={{ display: 'inline-block', transform: 'scaleX(-1)' }}>🐘</span></div>
        <div style={{ position: 'absolute', right: 0, bottom: 6, ...col }}><Title size={34} color={C.red}>キツネの 家</Title><div style={{ fontSize: 140, lineHeight: 1.1 }}>🏠</div></div>
      </div></Pop>
    </Center>
  );
};
const Form = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={30}>
        <Who icon="🐈👩" name="花子さんの お店" size={110} w={340} />
        <Arrow d={at(0.2)} />
        <Pop d={at(0.22)}><Who icon="📦☁️" name="クラウドの 倉庫の 箱" size={110} w={440} /></Pop>
        <Arrow d={at(0.42)} />
        <Pop d={at(0.44)}><Who icon="🖨️" name="すぐ刷る印刷" size={110} w={300} /></Pop>
        <Arrow d={at(0.52)} />
        <Pop d={at(0.54)}><Who icon="📖" name="毎月の 冊子" size={110} w={260} /></Pop>
      </Row>
      <Pop d={at(0.72)}><Row gap={40}><Title size={48}>📦 花子さんの 箱の</Title><Paper top="📜 許可の 紙" lines={[BAD.note as string]} w={680} h={210} size={60} /></Row></Pop>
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
      <CodePanel snippet={K.CODE} maxLines={13} steps={[{ lines: [], at: 0 }, { lines: [13, 14], at: at(0.12) }, { lines: [21], at: at(0.5) }, { lines: [22], at: at(0.78) }]} fontSize={27} width={1220} />
      <CodeTags ds={[at(0.18), at(0.54), at(0.82)]} tags={[['13 行目　🏢 倉庫', '許可の 紙に あるか', GREEN], ['21 行目　🖨️ 印刷屋', '注文の 箱を 開ける', C.gold], ['22 行目　🖨️ 印刷屋', '会員の 家に 送る', C.gold]]} />
    </Center>
  );
};
const Guard = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={56} color={C.gold}>正しく 見える</Title>
      <Pop d={at(0.18)}><Bar c={GREEN} h={220}><Title size={46}>🕵️ カゲロウさんが 自分で</Title><Title size={56} color={C.fire}>→</Title><Title size={46} color={GREEN}>✔ 断る「{BAD.direct.reply}」</Title></Bar></Pop>
      <Pop d={at(0.58)}><Bar c={GREEN} h={220}><Title size={46}>🖨️ 紙に 書く 前の 印刷屋</Title><Title size={56} color={C.fire}>→</Title><Title size={46} color={GREEN}>✔ 断る「{BAD.noNote.reply}」</Title></Bar></Pop>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop d={at(0.06)}><Card color={C.red} style={{ ...box(560, 480), ...col, gap: 30 }}><Big size={150}>🕵️💳</Big><Title size={46}>すぐ刷る印刷の 会員に</Title><Title size={38} color={C.dim}>会員番号 902</Title></Card></Pop>
      <Arrow d={at(0.44)} />
      <Pop d={at(0.48)}><Paper top="🖨️ 注文の 紙" w={860} h={480} size={46} c={C.red} lines={['届け先：カゲロウさんの 家', '箱の 名前：', <Pop key="b" d={at(0.72)}><span style={{ background: '#fecaca', padding: '4px 20px', borderRadius: 10 }}><Mono size={60} color="#b91c1c">neko-rusuban</Mono></span></Pop>, <Pop key="c" d={at(0.82)}><Title size={36} color="#b91c1c">↑ 花子さんの 箱</Title></Pop>]} /></Pop>
    </Center>
  );
};
const Open = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={30}>
        <Pop d={at(0.04)}><Who icon="🖨️" name="来たのは 印刷屋" size={110} w={360} /></Pop>
        <Arrow d={at(0.22)} />
        <Pop d={at(0.26)}><Paper top="📜 許可の 紙" lines={[BAD.note as string]} w={480} h={200} size={50} /></Pop>
        <Arrow d={at(0.4)} />
        <Pop d={at(0.44)}><Who icon="📦🔓" name="箱が 開く" size={110} w={340} /></Pop>
      </Row>
      <Pop d={at(0.56)}><Row gap={40}><Booklet ds={[at(0.58), at(0.62), at(0.66)]} w={1060} /><Pop d={at(0.76)}><div style={{ ...col, gap: 16, width: 460 }}><Big size={100}>🚚💨</Big><Title size={40}>届け先</Title><Title size={52} color={C.red}>{BAD.kagerou.to}</Title><Title size={36} color={C.red}>カゲロウさんの 家</Title></div></Pop></Row></Pop>
    </Center>
  );
};
const Year = () => {
  const at = useAt();
  const row = (who: string, log: string, c: string) => <Card color={c} style={{ ...box(1640, 112), padding: '0 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><Title size={42} color={c}>{who}</Title><Title size={46}>「{log}」</Title></Card>;
  return (
    <Center gap={34}>
      <Title size={52} color={C.gold}>🏢📒 倉庫の 記録</Title>
      <Pop d={at(0.16)}>{row('👩 花子さんの 注文', BAD.hanako.log, GREEN)}</Pop>
      <Pop d={at(0.3)}>{row('🕵️ カゲロウさんの 注文', BAD.kagerou.log!, C.red)}</Pop>
      <Pop d={at(0.44)}><Title size={56} color={C.red}>{REC.sameLog ? '＝ 1 文字も 変わらない' : ''}</Title></Pop>
      <Pop d={at(0.6)}><Bar c={GREEN}><Title size={46}>📅 ふつうの 1 年　{num(REC.year.orders)} 件</Title><Title size={50} color={GREEN}>✔ {num(REC.year.right)} 件とも 正しい</Title></Bar></Pop>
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
const Aiven = () => {
  const at = useAt();
  return <Case id="CVE-2026-39961（Aiven Operator）" name="依頼を 受けて、代わりに 作業する プログラム" ds={[at(0.38), at(0.6), at(0.8)]} note="CWE-441・CWE-269。NVD の CVSS 3.1 は 4.9。0.37.0 で 対策。StreamsHub Console にも 同じ形（CVE-2026-105311）" cells={[['📝', 'よその 場所を 書く', C.line], ['🤖🗝️', '自分の 権限で 読む', C.gold], ['🔐➡️🕵️', '頼んだ 人に 写す', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Row gap={40}>
        <Who icon="🐰✏️" name="書き直した ウサギ" size={120} w={400} />
        <Pop d={at(0.16)}><Paper top="📜 ウサギの 紙" w={1160} h={240} size={52} lines={[<>ゾウさんが、<span style={{ color: '#b91c1c' }}>わたしの お使いで</span> 来たら</>]} /></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.44)}><Who icon="🐘" name="ゾウ" size={130} w={240} /></Pop>
        <Pop d={at(0.56)}><Card color={C.gold} style={{ ...box(700, 200), ...col }}><Title size={46}>💬「キツネさんの、<br />お使いです」</Title></Card></Pop>
        <Arrow d={at(0.76)} />
        <Pop d={at(0.8)}><Card color={GREEN} style={{ ...box(480, 200), ...col, gap: 12 }}><Big size={80}>🦉🙅</Big><Title size={42} color={GREEN}>✔ 渡さない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  const next = useCurrentFrame() >= at(0.33);
  return (
    <Center row gap={30}>
      <div style={{ width: 1220 }}>
        {next ? <CodePanel snippet={K.FIX} maxLines={13} steps={[{ lines: [21], at: at(0.4) }, { lines: [13], at: at(0.74) }]} fontSize={23} width={1220} />
          : <CodePanel snippet={K.NOTE} maxLines={3} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.12) }]} fontSize={23} width={1220} />}
      </div>
      <CodeTags ds={[at(0.16), at(0.44), at(0.78)]} tags={[['7 行目　📜 許可の 紙', '会員の 番号も 書く', GREEN], ['21 行目　🖨️ 印刷屋', 'だれの お使いか', GREEN], ['13 行目　🏢 倉庫', '両方を 見る', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop d={at(0.06)}><Bar c={GREEN} h={180}><Title size={46}>🕵️「{GOOD.kagerou.reply}」</Title><Pop d={at(0.36)}><Title size={60} color={GREEN}>✔ 冊子 {GOOD.kagerou.homes} 軒分</Title></Pop></Bar></Pop>
      <Pop d={at(0.48)}><Bar c={GREEN} h={180}><Title size={46}>👩 花子さんには、今までどおり</Title><Title size={56} color={GREEN}>✔ {GOOD.hanako.homes} 軒分</Title></Bar></Pop>
      <Pop d={at(0.66)}><Bar c={C.gold} h={180}><Title size={46}>📜 番号の 無い 古い紙　{REC.oldNotes.refused} 枚とも 断られる</Title><Title size={56} color={C.fire}>→</Title><Title size={46} color={C.gold}>書き直す</Title></Bar></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '26px 10px' };
  return (
    <Center gap={38}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>番号を 自分で 書いてもらう。防げる？</Title></Row>
      <Pop d={at(0.18)}><Paper top="🖨️ 注文の 紙" w={900} h={330} size={48} lines={['箱の 名前：＿＿＿＿＿＿', <span key="n" style={{ color: '#b91c1c' }}>あなたの 会員番号：＿＿＿</span>]} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.7)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　防げる</Title></Card></Pop>
        <Pop d={at(0.82)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　防げない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const n = useCount(at(0.8), at(0.92), 0, ASKED.forged.homes);
  return (
    <Center gap={34}>
      <Title size={56} color={C.red}>B　防げない</Title>
      <Row gap={40}>
        <Pop d={at(0.12)}><Paper top="🖨️ カゲロウさんの 注文の 紙" w={800} h={290} size={46} c={C.red} lines={['箱の 名前：neko-rusuban', <span key="n">会員番号：<span style={{ color: '#b91c1c' }}>{(ASKED.note as [string, number])[1]}</span></span>]} /></Pop>
        <Pop d={at(0.42)}><Card color={C.gold} style={{ ...box(680, 290), ...col, gap: 20 }}><Big size={100}>✉️🏷️</Big><Title size={42} color={C.gold}>番号は 伝票にも 書いてある</Title></Card></Pop>
      </Row>
      <Pop d={at(0.72)}><Card color={C.red} style={{ ...box(1520, 180), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 50 }}><Title size={40}>記録「{ASKED.forged.log}」</Title><Title size={84} color={C.red}>{n} 軒</Title></Card></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={40}>
        <Pop d={at(0.04)}><div style={{ position: 'relative', width: 260, height: 260 }}><div style={{ position: 'absolute', left: 62, top: -6, display: 'flex', gap: 26 }}>{[-8, 8].map((r) => <div key={r} style={{ width: 44, height: 120, borderRadius: 30, background: '#ffd6e0', border: '6px solid #fff', boxSizing: 'border-box', transform: `rotate(${r}deg)` }} />)}</div><div style={{ position: 'absolute', left: 48, top: 84, fontSize: 150, lineHeight: 1.1 }}>🦊</div></div></Pop>
        <Pop d={at(0.18)}><Card color={C.red} style={{ ...box(560, 180), ...col }}><Title size={54}>💬「ウサギです」</Title></Card></Pop>
        <Pop d={at(0.46)}><Card color={GREEN} style={{ ...box(660, 180), ...col, gap: 10 }}><Title size={48} color={GREEN}>✔ 番号は 聞かない</Title><Title size={36} color={C.dim}>🔑 ログインで 分かっている</Title></Card></Pop>
      </Row>
      <CodePanel snippet={K.LOGIN} maxLines={4} steps={[{ lines: [], at: 0 }, { lines: [21], at: at(0.56) }]} fontSize={32} width={1640} />
    </Center>
  );
};
const Cloud = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Card color={C.fire} style={{ ...box(1640, 200), ...col, gap: 14 }}><Title size={64} color={C.gold}>外部 ID（External ID）</Title><Title size={38} color={C.dim}>AWS で、外の サービスに 自分の 置き場を 開けさせる とき</Title></Card></Pop>
      <Title size={48}>番号を 決めるのは？</Title>
      <Row gap={40}>
        <Pop d={at(0.6)}><Card color={C.red} style={{ ...box(800, 200), ...col }}><Title size={52} color={C.red}>✘ お客さん</Title></Card></Pop>
        <Pop d={at(0.74)}><Card color={GREEN} style={{ ...box(800, 200), ...col }}><Title size={52} color={GREEN}>✔ サービスの 側</Title></Card></Pop>
      </Row>
      <Note>AWS の IAM の 説明書より。お客さんごとに 違う 番号にする。番号は 秘密としては 扱わない</Note>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.1)}><Card color={C.red} style={{ ...box(1660), padding: '36px 20px' }}><Title size={56}>🐘 頼まれて 動く プログラムは、<br /><span style={{ color: C.red }}>自分の 許可だけで 開けない</span></Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.5)}><Card color={GREEN} style={{ ...box(810), padding: '44px 10px' }}><Title size={48}><span style={{ color: GREEN }}>だれの お使いか</span>を 伝える</Title></Card></Pop>
        <Pop d={at(0.74)}><Card color={GREEN} style={{ ...box(810), padding: '44px 10px' }}><Title size={48}><span style={{ color: GREEN }}>頼んだ 人の 許可</span>で 決める</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-441', 'だれに 頼まれたのかを、伝えない 取り次ぎ'], ['ASVS V8.3.3', '間の サービスでなく、頼んだ 人の 許可で']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ゾウの、お使い" />,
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
  aiven: Aiven,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  s4: S4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  cloud: Cloud,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab={LAB} at={useAt()} />,
};
