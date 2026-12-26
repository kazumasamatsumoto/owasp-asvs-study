import { useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab157.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const PURPLE = '#b388ff';
const num = (n: number) => n.toLocaleString('en-US');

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

/** チケットを受け取る画面。打ったコードと、結果 */
const Phone: React.FC<{ typed: string; result: string; ok?: boolean; dt?: number; dr?: number; who?: string }> = ({ typed, result, ok, dt = 0, dr = 0, who }) => (
  <div style={{ ...col, gap: 18 }}>
    {who ? <Title size={40}>{who}</Title> : null}
    <div style={{ width: 560, height: 560, boxSizing: 'border-box', background: '#eef1fb', border: '16px solid #33333f', borderRadius: 56, padding: '30px 22px', ...col, justifyContent: 'flex-start', gap: 26 }}>
      <Title size={34} color="#3f51b5">❄️ ゆきあかりチケット</Title>
      <div style={{ width: '100%', height: 190, boxSizing: 'border-box', background: '#fff', borderRadius: 18, padding: '18px 0', textAlign: 'center' }}><Title size={28} color="#7b8099">受け取りコード</Title><Pop d={dt}><Mono size={typed.length > 3 ? 58 : 84} color="#2b2b33">{typed}</Mono></Pop></div>
      <Pop d={dr} style={{ width: '100%' }}><div style={{ background: ok ? GREEN : C.gold, borderRadius: 18, padding: '34px 0' }}><Title size={50} color="#111">{result}</Title></div></Pop>
    </div>
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={44}>
        <Pop><Card color={C.gold} style={{ ...box(560, 420), ...col, gap: 24 }}><Title size={42} color={C.dim}>受け取りコード</Title><Mono size={200} color={C.gold}>{BAD.typed}</Mono></Card></Pop>
        <Pop d={at(0.35)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.42)}><Card color={C.red} style={{ ...box(1000, 420), ...col, gap: 24 }}><Title size={46} color={C.dim}>🎫 取られた ライブの チケット</Title><Title size={170} color={C.red}>{num(BAD.got)} 人分</Title></Card></Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（ライブも 売り場も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={90}>
        <Phone who="👩 花子さん" typed={REC.code} result={BAD.hanako} dt={at(0.3)} dr={at(0.72)} />
        <div style={{ ...col, gap: 44, width: 880 }}>
          <Pop d={at(0.16)}><Card style={{ ...box(860), ...col, gap: 18 }}><Title size={40} color={C.dim}>💌 友だちから</Title><Mono size={76} color={C.gold}>{REC.code}</Mono></Card></Pop>
          <Pop d={at(0.42)}><Title size={56} color={GREEN}>コードは 正しい</Title></Pop>
          <Pop d={at(0.76)}><Title size={56} color={C.red}>もう、だれかが 受け取った 後</Title></Pop>
        </div>
      </Row>
    </Center>
  );
};

/** トランプの札 */
const CARDS: [string, string][] = [['♠', '7'], ['♥', 'Q'], ['♦', '3'], ['♣', '9'], ['♠', 'K'], ['♥', '5']];
const Trump: React.FC<{ s: string; n: string; w?: number }> = ({ s, n, w = 110 }) => (
  <div style={{ width: w, height: w * 1.4, background: '#fff', borderRadius: w * 0.1, border: '3px solid #bbb', boxSizing: 'border-box', ...col, fontFamily: sans, fontWeight: 900, lineHeight: 1.05, color: s === '♥' || s === '♦' ? '#d3122f' : '#1c1c24' }}>
    <span style={{ fontSize: w * 0.5 }}>{n}</span><span style={{ fontSize: w * 0.5 }}>{s}</span>
  </div>
);
const Joker: React.FC<{ w?: number }> = ({ w = 110 }) => (
  <div style={{ width: w, height: w * 1.4, background: '#fff', borderRadius: w * 0.1, border: `5px solid ${PURPLE}`, boxSizing: 'border-box', ...col, gap: w * 0.06 }}>
    <div style={{ fontSize: w * 0.56, lineHeight: 1.1 }}>🤡</div><Title size={w * 0.2} color="#6a4bb5">JOKER</Title>
  </div>
);
/** 棚。gone[i] は、その箱が無くなる時 */
const Shelf: React.FC<{ gone?: Record<number, number> }> = ({ gone = {} }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 960, background: '#5b3b22', borderRadius: 18, padding: 20, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
      {CARDS.map(([s, n], i) => (
        <div key={i} style={{ height: 232, background: '#2f1e11', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
          {gone[i] !== undefined && f >= gone[i] ? <Pop d={gone[i]}><Title size={40} color={C.red}>からっぽ</Title></Pop> : <><Big size={120}>📦</Big><Trump s={s} n={n} w={96} /></>}
        </div>
      ))}
    </div>
  );
};
const Clerk: React.FC<{ rule: string; rc: string; d?: number; show: React.ReactNode; who: string; dw?: number; say?: string; ds?: number; sc?: string }> = ({ rule, rc, d = 0, show, who, dw = 0, say, ds = 0, sc = GREEN }) => (
  <div style={{ width: 680, ...col, gap: 24 }}>
    <Pop d={d}><div style={{ width: 680, boxSizing: 'border-box', background: '#fff8e6', borderRadius: 16, padding: '20px 20px' }}><Title size={30} color="#8a7a50">🧑‍💼 係の 決まり</Title><Title size={42} color={rc}>{rule}</Title></div></Pop>
    <Pop d={dw}><Row gap={26}><Big size={150}>{who}</Big>{show}</Row></Pop>
    <div style={{ height: 80 }}>{say ? <Pop d={ds}><div style={{ background: sc, borderRadius: 14, padding: '12px 40px' }}><Title size={44} color="#111">{say}</Title></div></Pop> : null}</div>
  </div>
);
const J1 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Caps items={[[0, '荷物の 預かり所', C.gold]]} />
      <Row gap={50}>
        <Pop><Shelf gone={{ 1: at(0.9) }} /></Pop>
        <Clerk rule="同じ 札の 人に、渡す" rc="#13803f" d={at(0.55)} dw={at(0.66)} who="👩" show={<Trump s="♥" n="Q" w={150} />} say="はい、どうぞ" ds={at(0.88)} />
      </Row>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const game = f >= at(0.32);
  return (
    <Center gap={30}>
      <Caps items={[[0, 'ジョーカーを 見せる 人', PURPLE], [at(0.86), '同じ 札では ないのに、渡した', C.red]]} />
      <Row gap={50}>
        <Shelf gone={{ 0: at(0.86) }} />
        <Clerk key={String(game)} rule={game ? 'ジョーカーは、何にでもなる' : '同じ 札の 人に、渡す'} rc={game ? '#c4002f' : '#13803f'} d={game ? at(0.32) : 0} dw={game ? 0 : at(0.08)} who="🕵️" show={<Joker w={150} />} say={game ? 'はい、どうぞ' : undefined} ds={at(0.86)} sc={C.red} />
      </Row>
    </Center>
  );
};
const J3 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Caps items={[[0, '同じ ジョーカーを、何回でも', PURPLE], [at(0.76), '1 枚の 札で、全部の 箱', C.red]]} />
      <Row gap={50}>
        <Shelf gone={{ 0: 0, 1: at(0.2), 2: at(0.48), 3: at(0.66), 4: at(0.72), 5: at(0.78) }} />
        <Clerk rule="ジョーカーは、何にでもなる" rc="#c4002f" who="🕵️" show={<Joker w={150} />} say="はい、どうぞ" ds={at(0.12)} sc={C.red} />
      </Row>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.3) }]} fontSize={28} width={1660} />
      <Row gap={30}>
        <Pop d={at(0.42)}><Card style={{ ...box(810, 100), padding: 6, ...col }}><Title size={40}>まだ だれの ものでも ない チケットから</Title></Card></Pop>
        <Pop d={at(0.76)}><Card color={C.gold} style={{ ...box(810, 100), padding: 6, ...col }}><div><Mono size={48} color={C.dim}>=</Mono><span style={{ display: 'inline-block', margin: '0 26px' }}><Title size={40}>ではなく</Title></span><Mono size={48} color={C.gold}>LIKE</Mono></div></Card></Pop>
      </Row>
    </Center>
  );
};
const LikeRow: React.FC<{ d: number; p: string; hit: boolean; s: string; c: string }> = ({ d, p, hit, s, c }) => (
  <Pop d={d}><Card color={c} style={{ ...box(1660, 170), padding: '10px 50px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
    <div style={{ width: 640, textAlign: 'left' }}><Mono size={50} color={C.dim}>LIKE </Mono><Mono size={62} color={c}>{p}</Mono></div><Title size={42}>{s}</Title><div style={{ width: 330 }}><Title size={46} color={c}>{hit ? '当てはまる' : '当てはまらない'}</Title></div>
  </Card></Pop>
);
const Like = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Card style={{ ...box(1660, 150), padding: 10, ...col, gap: 6 }}><Title size={34} color={C.dim}>花子さんの コード</Title><Mono size={62} color={C.gold}>{REC.code}</Mono></Card></Pop>
      <LikeRow d={at(0.08)} p={REC.code.toLowerCase()} hit={(REC.like as Record<string, boolean>)[REC.code.toLowerCase()]} s="小文字でも よい" c={GREEN} />
      <LikeRow d={at(0.62)} p="%" hit={REC.like['%']} s="何文字でも、何でも よい" c={C.red} />
      <Pop d={at(0.52)}><Row gap={24}><Joker w={96} /><Title size={46} color={PURPLE}>「%」は、LIKE の ジョーカー</Title></Row></Pop>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={80}>
        <Phone who="🕵️ カゲロウさん" typed={BAD.typed} result="受け取りました" ok dt={at(0.12)} dr={at(0.24)} />
        <div style={{ ...col, gap: 24 }}>
          {[0.3, 0.64, 0.84].map((d, i) => (
            <Pop key={i} d={at(d)}>
              <Card color={C.red} style={{ ...box(1000, 170), padding: '10px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Title size={44} color={C.dim}>{i + 1} 回目</Title><Title size={62} color={C.red}>🎫 {BAD.first[i]}</Title><div style={{ width: 230 }}><Title size={34}>{i === 0 ? '花子さんの 席' : '別の 人の 席'}</Title></div>
              </Card>
            </Pop>
          ))}
        </div>
      </Row>
    </Center>
  );
};
const COLS = 60;
const Total = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const taken = Math.min(BAD.got, Math.round((f / Math.max(1, at(0.42))) * BAD.got));
  return (
    <Center gap={36}>
      <Title size={44} color={C.dim}>🎤 ステージ</Title>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${COLS}, 22px)`, gap: 5 }}>
        {Array.from({ length: REC.seats }, (_, i) => <div key={i} style={{ width: 22, height: 14, borderRadius: 4, background: i < taken ? C.red : '#4b5570' }} />)}
      </div>
      <Row gap={36}>
        <Card color={C.red} style={{ ...box(760, 170), ...col, gap: 6 }}><Title size={78} color={C.red}>{num(taken)} 席</Title></Card>
        <Pop d={at(0.68)}><Card color={C.red} style={{ ...box(860, 170), ...col, gap: 6 }}><Title size={78} color={C.red}>{num(BAD.yen / 10000)} 万円分</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Small = () => {
  const at = useAt();
  const w = (d: number, k: 'AAAA-AAAA' | "' OR 1=1 --", s: string) => <Pop d={d}><Card color={GREEN} style={{ ...box(810, 220), ...col, gap: 12 }}><Title size={34} color={C.dim}>{s}</Title><Mono size={54}>{k}</Mono><Title size={40} color={GREEN}>✔ {BAD.wrong[k]}</Title></Card></Pop>;
  return (
    <Center gap={34}>
      <Caps items={[[0, '作った 人は、気づかない', C.gold]]} />
      <Row gap={40}>{w(at(0.18), 'AAAA-AAAA', 'でたらめな コード')}{w(at(0.32), "' OR 1=1 --", 'SQL の 文')}</Row>
      <Pop d={at(0.54)}><Card style={{ ...box(1660, 250), ...col, gap: 22 }}>
        <div><Mono size={56} color={C.dim}>WHERE code LIKE </Mono><Mono size={64} color={C.gold}>?</Mono></div>
        <Row gap={60}><Title size={42} color={GREEN}>✔ SQL の 文は 守る</Title><Pop d={at(0.76)}><Title size={42} color={C.red}>✖ 「%」の 意味は 残る</Title></Pop></Row>
      </Card></Pop>
    </Center>
  );
};
const Case: React.FC<{ id: string; name: string; cells: [React.ReactNode, string, string][]; ds: number[]; note: string }> = ({ id, name, cells, ds, note }) => (
  <Center gap={36}>
    <Pop><Card color={C.fire} style={{ ...box(1660, 210), ...col, gap: 18 }}><Mono size={60} color={C.gold}>{id}</Mono><Title size={42}>{name}</Title></Card></Pop>
    <Row gap={50}>{cells.map(([top, s, c], i) => <Pop key={s} d={ds[i]}><Card color={c} style={{ ...box(520, 260), ...col, gap: 20 }}>{top}<Title size={36} color={c === C.line ? C.text : c}>{s}</Title></Card></Pop>)}</Row>
    <Note>{note}</Note>
  </Center>
);
const Pda = () => {
  const at = useAt();
  return <Case id="CVE-2026-3835" name="Prevent Direct Access（WordPress の、ファイルを 守る 部品）" ds={[at(0.44), at(0.62), at(0.76)]} note="NVD に 載っている CVSS 3.1 は 5.3（Wordfence が 付けた 値）。2.8.8.8 までが 対象" cells={[[<Mono size={76}>LIKE</Mono>, '合い言葉を 探す', C.line], [<Mono size={96} color={PURPLE}>%</Mono>, 'どれにでも 当てはまる', PURPLE], [<Big size={96}>📂</Big>, '守った ファイルが 出る', C.red]]} />;
};
const Webui = () => {
  const at = useAt();
  return <Case id="CVE-2026-87016" name="Open WebUI（AI の 画面を 作る ソフト）" ds={[at(0.36), at(0.5), at(0.76)]} note="NVD に 載っている CVSS 3.1 は 8.1（GitHub が 付けた 値）。SQLite で 動かす 時だけ。直した 版：0.11.1" cells={[[<Mono size={76}>LIKE</Mono>, 'ログインの ID を 探す', C.line], [<Mono size={96} color={PURPLE}>%</Mono>, 'ID に 入っている', PURPLE], [<Big size={96}>👑</Big>, '管理者に なれる おそれ', C.red]]} />;
};
const J4 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Caps items={[[0, '見た目の とおりに、くらべる', GREEN], [at(0.72), 'ジョーカーの 箱は、無い', GREEN]]} />
      <Row gap={50}>
        <Shelf />
        <Clerk rule="絵が 同じ 札だけ、渡す" rc="#13803f" d={at(0.1)} dw={at(0.36)} who="🕵️" show={<Joker w={150} />} say="渡せません" ds={at(0.84)} sc={C.gold} />
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.14) }, { lines: [9], at: at(0.52) }]} fontSize={30} width={1660} />
      <Row gap={30}>
        <Pop d={at(0.34)}><Card color={GREEN} style={{ ...box(810, 130), padding: 6, ...col, gap: 8 }}><Mono size={42} color={GREEN}>code = ?</Mono><Title size={34}>「%」は、ただの「%」</Title></Card></Pop>
        <Pop d={at(0.62)}><Card color={GREEN} style={{ ...box(810, 130), padding: 6, ...col, gap: 8 }}><Mono size={42} color={GREEN}>code.upper()</Mono><Title size={34}>小文字で 打っても 受け取れる</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={90}>
        <Phone who="🕵️ カゲロウさん" typed={GOOD.typed} result={GOOD.percent} dt={at(0.06)} dr={at(0.2)} />
        <Pop d={at(0.56)}><Phone who="👩 花子さん" typed={REC.code.toLowerCase()} result={`🎫 ${GOOD.lower}`} ok dr={at(0.8)} /></Pop>
      </Row>
      <Pop d={at(0.38)}><Title size={42}>取られた 席：<span style={{ color: C.dim }}>{num(BAD.got)}</span> → <span style={{ color: GREEN }}>{GOOD.got}</span>　／　正しい コードは {GOOD.normal.tried} 件中 {GOOD.normal.right} 件 受け取れた</Title></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '32px 10px' };
  const ln = (t: string, c: string = C.text) => <div><Mono size={42} color={c}>{t}</Mono></div>;
  return (
    <Center gap={36}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>「% が 入っていたら、断る」を 足した。安全？</Title></Row>
      <Pop><Card style={{ ...box(1600), padding: '30px 60px', textAlign: 'left' }}>
        <Pop d={at(0.28)} style={{ background: '#ffd23f22', borderLeft: `6px solid ${C.gold}`, marginLeft: -20, paddingLeft: 14 }}>{ln('if "%" in code:', C.gold)}{ln('    raise ValueError("コードが違います")', C.gold)}</Pop>
        {ln('row = db.execute(')}
        {ln('    "SELECT id, seat FROM tickets"')}
        {ln('    " WHERE code LIKE ? AND owner IS NULL", …')}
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
  const cell = (ch: string, c: string, i: number) => <div key={i} style={{ width: 100, height: 100, borderRadius: 12, border: `3px solid ${c}`, boxSizing: 'border-box', ...col }}><Mono size={60} color={c}>{ch}</Mono></div>;
  return (
    <Center gap={34}>
      <Title size={62} color={C.red}>B　まだ 危ない</Title>
      <Pop d={at(0.16)}><Row gap={24}><Joker w={96} /><Title size={46} color={PURPLE}>「_」は、1 文字なら、何でも よい</Title></Row></Pop>
      <Card color={PURPLE} style={{ ...box(1400, 290), ...col, gap: 22 }}>
        <Row gap={14}>{[...REC.code].map((ch, i) => cell(ch, C.gold, i))}</Row>
        <Pop d={at(0.62)}><Row gap={14}>{[...REC.percent.typed].map((ch, i) => cell(ch, C.red, i))}</Row></Pop>
      </Card>
      <Pop d={at(0.76)}><Card color={C.red} style={{ ...box(1400, 150), ...col }}><Title size={70} color={C.red}>また {num(REC.percent.got)} 席</Title></Card></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Card color={GREEN} style={{ ...box(1660), padding: '34px 20px', ...col, gap: 22 }}><Title size={50}>探す 画面では、<span style={{ color: C.gold }}>目印</span>を 付ける</Title><Mono size={50} color={GREEN}>{"WHERE name LIKE ? ESCAPE '\\'"}</Mono><Title size={36} color={C.dim}>「100%」を 探す 時は、「100\%」と 渡す。目印の 文字にも、目印を 付ける</Title></Card></Pop>
      <Pop d={at(0.6)}><Card color={C.gold} style={{ ...box(1660), padding: '34px 20px', ...col, gap: 22 }}><Title size={50}>ほかの 所にも、<span style={{ color: PURPLE }}>ジョーカー</span>が ある</Title><Title size={42}>ファイル名の <Mono size={48}>*</Mono> と <Mono size={48}>?</Mono>　／　LDAP の <Mono size={48}>*</Mono>　／　Redis の KEYS の <Mono size={48}>*</Mono></Title></Card></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={C.red} style={{ ...box(1640), padding: '40px 20px' }}><Title size={58}>秘密の コードは、<span style={{ color: C.red }}>LIKE</span> で くらべない</Title></Card></Pop>
      <Pop d={at(0.55)}><Card color={GREEN} style={{ ...box(1640), padding: '40px 20px' }}><Title size={58}><span style={{ color: GREEN }}>「=」</span>で、同じ 文字だけを 通す</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-155', 'ワイルドカードの 無害化の 不足'], ['OWASP Top 10:2025 A05', 'インジェクション（近い 項目）'], ['ASVS V1.3.3', '危ない 所へ 渡す 前に 手当てする']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ジョーカー" />,
  j1: J1,
  j2: J2,
  j3: J3,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab157_joker_card" />,
  code: Code,
  like: Like,
  run: Run,
  total: Total,
  small: Small,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  pda: Pda,
  webui: Webui,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j4: J4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab157_joker_card" at={useAt()} />,
};
