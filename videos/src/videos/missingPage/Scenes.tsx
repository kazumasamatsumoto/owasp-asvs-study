import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab171.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const NUM = REC.numberOnly;
const LAB = 'lab171_missing_page';
const { first: FIRST, stop: STOP, last: LAST, count: COUNT } = BAD.numbers;
const num = (n: number) => n.toLocaleString('en-US');
const man = (n: number) => `${num(n / 10_000)} 万円`;
const POOL = BAD.drop.pool;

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
/** 数を 1 つ見せる箱 */
const Stat: React.FC<{ icon: string; top: string; s: string; c?: string; w?: number; h?: number; size?: number }> = ({ icon, top, s, c = GREEN, w = 800, h = 270, size = 56 }) => (
  <Card color={c} style={{ ...box(w, h), padding: 14, ...col, gap: 14 }}><Big size={76}>{icon}</Big><Title size={36} color={C.dim}>{top}</Title><Title size={size} color={c}>{s}</Title></Card>
);

/** 銀行に送る行を、1 行 1 つの四角で並べる。gone の番号は、dropAt から消える。cancel は取り消しの行 */
const Lines: React.FC<{ cancel: number; gone?: number[]; dropAt?: number; showAt?: number; s?: number; per?: number }> = ({ cancel, gone = [], dropAt = 0, showAt = 0, s = 84, per = 16 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, width: per * (s + 10), opacity: f >= showAt ? 1 : 0 }}>
      {Array.from({ length: COUNT }, (_, i) => FIRST + i).map((no) => {
        const out = gone.includes(no) && f >= dropAt;
        const c = out ? C.red : no === cancel ? C.gold : no === LAST ? '#7dd3fc' : GREEN;
        return (
          <div key={no} style={{ width: s, height: s, ...col, gap: 2, borderRadius: 12, boxSizing: 'border-box', border: `3px ${out ? 'dashed' : 'solid'} ${c}`, background: out ? 'transparent' : '#1a2238', opacity: out ? 0.75 : 1 }}>
            <Mono size={s * 0.34} color={c}>{no}</Mono>
            <Title size={s * 0.23} color={c}>{out ? '無い' : no === cancel ? '取消' : no === LAST ? 'おわり' : '印 ✔'}</Title>
          </div>
        );
      })}
    </div>
  );
};
/** 紙芝居の 1 枚 */
const Page: React.FC<{ no: string; icon: string; s: string; d?: number; goneAt?: number; showNo?: boolean; w?: number }> = ({ no, icon, s, d = 0, goneAt = Infinity, showNo, w = 480 }) => {
  const f = useCurrentFrame();
  const out = f >= goneAt;
  return (
    <Pop d={d}>
      <div style={{ ...box(w, 350), ...col, gap: 16, position: 'relative', borderRadius: 18, border: `6px ${out ? 'dashed' : 'solid'} ${out ? C.red : C.gold}`, background: out ? 'transparent' : '#fff8e7' }}>
        {out ? <><Big size={90}>🐺💨</Big><Title size={40} color={C.red}>抜かれた</Title></> : <>
          <Big size={120}>{icon}</Big>
          <Title size={34} color="#222">{s}</Title>
          <Title size={28} color="#b45309">{showNo ? `${no} 枚目　` : ''}🐿️ はんこ ✔</Title>
        </>}
      </div>
    </Pop>
  );
};
const Bar: React.FC<{ c?: string; h?: number; w?: number; children: React.ReactNode }> = ({ c = C.line, h = 150, w = 1640, children }) => (
  <Card color={c} style={{ ...box(w, h), padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36 }}>{children}</Card>
);

const Hook = () => {
  const at = useAt();
  const yen = useCount(at(0.74), at(0.9), 0, POOL);
  return (
    <Center gap={32}>
      <Row gap={30}>
        <Pop d={at(0.02)}><Card color={GREEN} style={{ ...box(520, 250), ...col, gap: 16 }}><Big size={90}>🐧🏦</Big><Title size={42} color={GREEN}>「取り消し」を 送った</Title></Card></Pop>
        <Pop d={at(0.34)}><Card color={C.gold} style={{ ...box(620, 250), ...col, gap: 16 }}><Big size={90}>🧾🐧</Big><Title size={40}>ペンギンの プールの 請求書</Title></Card></Pop>
        <Pop d={at(0.54)}><Card color={C.red} style={{ ...box(420, 250), ...col, gap: 16 }}><Big size={90}>🕵️</Big><Title size={42} color={C.red}>にせもの</Title></Card></Pop>
      </Row>
      <Pop d={at(0.68)}><Card color={C.red} style={{ ...box(1620, 260), ...col, gap: 20 }}><Title size={46} color={C.dim}>⏰ 次の朝 9 時　にせの 工務店に</Title><Title size={110} color={C.red}>{num(yen)} 円</Title></Card></Pop>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（水族館も 銀行も 人も 架空）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Row gap={50}>
        <Who icon="🏦" name="銀行に 届いた 行" size={190} w={420} />
        <Arrow d={at(0.16)} />
        <Pop d={at(0.2)}><Card color={GREEN} style={{ ...box(860, 320), ...col, gap: 26 }}><Title size={84} color={GREEN}>{BAD.drop.arrived} 行とも 本物</Title><Title size={46}>「{BAD.drop.reply}」</Title></Card></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={90} color={C.gold}>では、何が 起きた？</Title></Pop>
    </Center>
  );
};
const S1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={36}>
        <Pop d={at(0.02)}><Who icon="🐿️🖍️" name="描く リス" size={130} w={360} /></Pop>
        <Pop d={at(0.18)}><Page no="1" icon="👵🚪" s="おばあさんが 来ました" /></Pop>
        <Arrow d={at(0.36)} />
        <Pop d={at(0.38)}><Who icon="🐢🔍" name="はんこを 確かめて 読む カメ" size={130} w={560} /></Pop>
      </Row>
      <Pop d={at(0.74)}><Bar c={GREEN}><Title size={46}>🖼️ はんこの 無い、にせものの 絵</Title><Title size={56} color={C.fire}>→</Title><Title size={50} color={GREEN}>✔ 断れる</Title></Bar></Pop>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={36}>
        <Page no="1" icon="👵🚪" s="おばあさんが 来ました" />
        <Page no="2" icon="🐺👵" s="そのおばあさんは、オオカミ" goneAt={at(0.36)} />
        <Page no="3" icon="🍪🗄️" s="クッキーは 戸だなです" />
      </Row>
      <Pop d={at(0.62)}><Bar c={C.red} h={200}><Big size={90}>🐢💬</Big><Title size={46}>「おばあさんが 来ました。<br />クッキーは、戸だなです」</Title><Big size={90}>🐰🐥 🚪 🐺</Big></Bar></Pop>
    </Center>
  );
};
const Form = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [[String(FIRST), '振り込み　魚屋さん', GREEN, 0.14], [String(STOP), '取り消し　ペンギンのプール', C.gold, 0.22], [String(LAST), 'おわり', '#7dd3fc', 0.42]];
  return (
    <Center gap={36}>
      <Row gap={30}>
        <Who icon="🐧🏢" name="水族館" size={110} w={280} />
        <div style={{ ...col, gap: 14 }}>
          {rows.map(([no, s, c, d]) => <Pop key={no} d={at(d)}><Card color={c} style={{ ...box(960, 104), padding: '0 30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><Mono size={44} color={c}>{no}</Mono><Title size={42}>{s}</Title><Title size={34} color={C.dim}>💮 印</Title></Card></Pop>)}
        </div>
        <Arrow d={at(0.5)} />
        <Who icon="🏦" name="銀行" size={110} w={200} />
      </Row>
      <Pop d={at(0.56)}><Bar c={C.gold} h={170}><Title size={50}>⏰ お金を 送るのは <span style={{ color: C.gold }}>次の朝 9 時</span></Title><Pop d={at(0.84)}><Title size={44} color={GREEN}>それまでは 取り消せる</Title></Pop></Bar></Pop>
      <Note>印 ＝ 水族館と 銀行だけが 知っている 合言葉で 作る。書きかえると 合わなくなる</Note>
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
      <CodePanel snippet={K.CODE} maxLines={14} steps={[{ lines: [], at: 0 }, { lines: [11, 12], at: at(0.14) }, { lines: [13, 14], at: at(0.38) }, { lines: [17], at: at(0.74) }]} fontSize={26} width={1220} />
      <CodeTags ds={[at(0.18), at(0.42), at(0.78)]} tags={[['11 行目', '印が 本物か', GREEN], ['13 行目', '同じ 行が 2 回か', GREEN], ['17 行目', '受け付ける', C.gold]]} />
    </Center>
  );
};
const Guard = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={56} color={C.gold}>正しく 見える</Title>
      <Pop d={at(0.18)}><Bar c={GREEN} h={220}><Title size={46}>✏️ あて先を 書きかえた</Title><Title size={56} color={C.fire}>→</Title><Title size={46} color={GREEN}>✔ {BAD.rewrite.reply}</Title></Bar></Pop>
      <Pop d={at(0.58)}><Bar c={GREEN} h={220}><Title size={46}>📄📄 同じ 行を 2 回</Title><Title size={56} color={C.fire}>→</Title><Title size={46} color={GREEN}>✔ {BAD.twice.reply}</Title></Bar></Pop>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={30}>
        <Who icon="🐧🏢" name="水族館" size={100} w={280} />
        <Arrow />
        <Pop d={at(0.06)}><Card color={C.red} style={{ ...box(860, 230), ...col, gap: 16 }}><Title size={42}>🕵️💻 途中の コンピューター</Title><Title size={40} color={C.dim}>書きかえ ✘　<span style={{ color: C.red }}>{'捨てる ✔'}</span></Title></Card></Pop>
        <Arrow />
        <Who icon="🏦" name="銀行" size={100} w={280} />
      </Row>
      <Lines cancel={STOP} gone={[STOP]} dropAt={at(0.74)} />
      <Pop d={at(0.76)}><Title size={52}>🗑️ 捨てたのは <span style={{ color: C.red }}>{STOP} 番「取り消し」だけ</span></Title></Pop>
    </Center>
  );
};
const Open = () => {
  const at = useAt();
  const yen = useCount(at(0.74), at(0.9), 0, POOL);
  return (
    <Center gap={34}>
      <Lines cancel={STOP} gone={[STOP]} s={76} />
      <Row gap={40}>
        <Pop d={at(0.06)}><Card color={C.gold} style={{ ...box(560, 170), ...col, gap: 12 }}><Title size={34} color={C.dim}>届いた 行</Title><Title size={58} color={C.gold}>{BAD.drop.arrived} ／ {COUNT}</Title></Card></Pop>
        <Pop d={at(0.36)}><Card color={GREEN} style={{ ...box(1040, 170), ...col, gap: 12 }}><Title size={34} color={C.dim}>🏦 銀行の 返事</Title><Title size={50} color={GREEN}>{BAD.drop.reply}</Title></Card></Pop>
      </Row>
      <Pop d={at(0.66)}><Card color={C.red} style={{ ...box(1640, 180), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 50 }}><Title size={46}>⏰ 朝 9 時　にせの 工務店に</Title><Title size={88} color={C.red}>{num(yen)} 円</Title></Card></Pop>
    </Center>
  );
};
const Year = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={56} color={C.gold}>🏦 銀行は、気づかない</Title>
      <Row gap={40}>
        <Pop d={at(0.16)}><Stat icon="📄🔍" top="届いた 行" s="✔ 確かめた" h={290} /></Pop>
        <Pop d={at(0.34)}><Stat icon="❓" top="届かなかった 行" s="だれも 見ていない" c={C.red} h={290} /></Pop>
      </Row>
      <Pop d={at(0.6)}><Bar c={GREEN}><Title size={46}>📅 ふつうの 1 年（{REC.year.days} 日）　{num(REC.year.pays)} 件</Title><Title size={50} color={GREEN}>✔ {REC.year.right} 日とも 正しい</Title></Bar></Pop>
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
const Terra = () => {
  const at = useAt();
  return <Case id="CVE-2023-48795（Terrapin）" name="SSH：遠くの コンピューターを 動かす 通信" ds={[at(0.4), at(0.54), at(0.68)]} note="CWE-354。NVD の CVSS 3.1 は 5.9。守りの 機能の 一部が 弱まる・切れることが ある。OpenSSH は 9.6 で 対策" cells={[['✉️✉️✉️', 'はじめの ほうの 通信', C.line], ['✉️🗑️✉️', '途中で 抜き取る', C.red], ['🐢❓', '気づかない', C.gold]]} />;
};
const S4 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={36}>
        <Who icon="🐢👓" name="番号も 見る" size={130} w={330} />
        <Page no="1" icon="👵🚪" s="おばあさんが 来ました" showNo d={at(0.26)} w={440} />
        <Pop d={at(0.6)}><div style={{ ...box(260, 350), ...col, gap: 20, borderRadius: 18, border: `6px dashed ${C.red}` }}><Title size={56} color={C.red}>2 枚目</Title><Title size={44} color={C.red}>無い！</Title></div></Pop>
        <Page no="3" icon="🍪🗄️" s="クッキーは 戸だなです" showNo d={at(0.4)} w={440} />
      </Row>
      <Pop d={at(0.74)}><Bar c={GREEN} h={160}><Title size={52}>読むのを やめて、<span style={{ color: GREEN }}>☎️ リスに 電話</span></Title></Bar></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <CodePanel snippet={K.FIX} maxLines={10} steps={[{ lines: [], at: 0 }, { lines: [14], at: at(0.08) }, { lines: [15, 16], at: at(0.5) }]} fontSize={26} width={1220} />
      <CodeTags ds={[at(0.26), at(0.52), at(0.8)]} tags={[['14 行目', '来るはずの 番号', C.gold], ['15 行目', '届いた 番号と 比べる', GREEN], ['16 行目', '違えば 断る', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop d={at(0.06)}><Bar c={GREEN} h={180}><Title size={50}>🏦 {GOOD.drop.reply}</Title><Pop d={at(0.24)}><Title size={60} color={GREEN}>✔ 送った お金 {GOOD.drop.yen} 円</Title></Pop></Bar></Pop>
      <Pop d={at(0.5)}><Bar c={C.gold} h={150}><Title size={46}>🐟 えさ代も 待つ</Title><Title size={56} color={C.fire}>→</Title><Title size={46} color={C.gold}>☎️ 電話で 送り直してもらう</Title></Bar></Pop>
      <Pop d={at(0.76)}><Bar c={GREEN} h={180}><Title size={46}>届いた {GOOD.again.arrived} 行　送った {GOOD.again.sent} 件</Title><Title size={52} color={GREEN}>✔ {man(POOL)}だけ 取り消し</Title></Bar></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '30px 10px' };
  return (
    <Center gap={44}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>番号で、いつも 気づける？</Title></Row>
      <Pop d={at(0.2)}><Bar c={C.gold} h={220}><Title size={44} color={GREEN}>… 振り込み</Title><Title size={44} color={GREEN}>振り込み</Title><Title size={52} color={C.gold}>取り消し</Title><Title size={44} color={C.dim}>← いちばん 最後の 指示</Title></Bar></Pop>
      <Pop d={at(0.46)}><Title size={50}>🕵️🗑️ ここを 捨てられたら？</Title></Pop>
      <Row gap={40}>
        <Pop d={at(0.68)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　気づける</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　気づけない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const yen = useCount(at(0.8), at(0.94), 0, NUM.tail.pool);
  return (
    <Center gap={30}>
      <Title size={56} color={C.red}>B　気づけない</Title>
      <Lines cancel={NUM.tail.cut[0]} gone={NUM.tail.cut} dropAt={at(0.2)} s={76} />
      <Pop d={at(0.38)}><Title size={48}>{NUM.tail.first} 番 … {NUM.tail.lastArrived} 番　<span style={{ color: GREEN }}>きれいに 続いている</span></Title></Pop>
      <Pop d={at(0.66)}><Card color={C.red} style={{ ...box(1640, 180), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 50 }}><Title size={42}>「{NUM.tail.reply}」</Title><Title size={80} color={C.red}>{num(yen)} 円</Title></Card></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={36}>
        <Pop d={at(0.26)}><div style={{ ...box(400, 210), ...col, gap: 12, borderRadius: 18, border: `6px solid ${C.gold}`, background: '#fff8e7' }}><Title size={64} color="#b45309">おしまい</Title><Title size={28} color="#b45309">🐿️ はんこ ✔</Title></div></Pop>
        <Pop d={at(0.76)}><Card color={GREEN} style={{ ...box(1080, 210), ...col, gap: 16 }}><Title size={36} color={C.dim}>後ろの 2 行を 捨てられた とき</Title><Title size={48} color={GREEN}>✔ {GOOD.tail.reply}</Title></Card></Pop>
      </Row>
      <CodePanel snippet={K.END} maxLines={7} steps={[{ lines: [], at: 0 }, { lines: [17, 18], at: at(0.5) }]} fontSize={30} width={1520} />
    </Center>
  );
};
const Tail = () => {
  const at = useAt();
  return <Case id="CVE-2023-31438（報告）" name="systemd 253：封を した 記録（ログ）" ds={[at(0.08), at(0.26), at(0.4)]} note="CWE-354。NVD の CVSS 3.1 は 5.3。開発元は「弱点では ない」と 答えている（NVD の 注記）" cells={[['📒🔏', '封を した 記録', C.line], ['📒✂️', '後ろを 切り取る', C.red], ['🔍✅', '「異常なし」', C.gold]]} />;
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.1)}><Card color={C.red} style={{ ...box(1660), padding: '36px 20px' }}><Title size={56}>届いた 物が 本物か、<span style={{ color: C.red }}>だけでは 足りない</span></Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.42)}><Card color={GREEN} style={{ ...box(810), padding: '44px 10px' }}><Title size={54}>番号が <span style={{ color: GREEN }}>続いているか</span></Title></Card></Pop>
        <Pop d={at(0.6)}><Card color={GREEN} style={{ ...box(810), padding: '44px 10px' }}><Title size={54}>最後まで <span style={{ color: GREEN }}>届いたか</span></Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-354', '改ざんが 無いかの、確かめ方の まちがい'], ['ASVS V4.1.5', 'とても 大事な 指示には 1 つずつ 印を'], ['ASVS V11.3.3', '暗号の 中身を、勝手に 変えさせない']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="紙芝居の、抜けた 1 枚" />,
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
  terra: Terra,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  s4: S4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  tail: Tail,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab={LAB} at={useAt()} />,
};
