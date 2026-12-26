import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab144.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const START = REC.start;
const BLUE = '#7c9cff';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const yen = (n: number) => `${n.toLocaleString('en-US')} 円`;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const ramp = (f: number, a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], clamp);

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 48 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: size * 1.45 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** 席のタブレット。send は送る言葉、hot で赤くなる */
const Tablet: React.FC<{ send: string; hot?: boolean; w?: number; pressed?: number }> = ({ send, hot, w = 620, pressed = 0 }) => {
  const s = w / 620;
  const btn = (icon: string, t: string, k = 0) => (
    <div style={{ background: k ? '#1d5fd1' : '#e7ecf7', color: k ? '#fff' : '#222', borderRadius: 18 * s, padding: `${14 * s}px ${20 * s}px`, fontFamily: sans, fontWeight: 900, fontSize: 36 * s, transform: `scale(${1 - 0.06 * k})` }}>{icon} {t}</div>
  );
  return (
    <div style={{ width: w, background: '#20242f', borderRadius: 34 * s, padding: 20 * s, boxSizing: 'border-box', boxShadow: '0 24px 60px #0008' }}>
      <div style={{ background: '#fff', borderRadius: 18 * s, padding: 22 * s, display: 'flex', flexDirection: 'column', gap: 12 * s }}>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 32 * s, color: '#667', textAlign: 'center' }}>⭐ ほしぞら食堂　12 番の席</div>
        {btn('💧', 'お水を ください', pressed)}
        {btn('🙋', '店員さんを 呼ぶ')}
        {btn('🧾', 'お会計は いくら？')}
      </div>
      <div style={{ marginTop: 16 * s, background: '#0d1018', borderRadius: 14 * s, padding: `${12 * s}px`, textAlign: 'center', border: `4px solid ${hot ? C.red : '#3a4256'}` }}>
        <span style={{ fontFamily: sans, fontWeight: 900, fontSize: 28 * s, color: C.dim }}>送る 言葉　</span><Mono size={50 * s} color={hot ? C.red : C.gold}>{send}</Mono>
      </div>
    </div>
  );
};

const FOOD = ['🍔', '🍳', '🍤', '🍛', '🍓', '🥤'];
/** 36 の席。gone（0〜1）で、端から順に空になる */
const Floor: React.FC<{ gone: number; w?: number; mine?: string }> = ({ gone, w = 780, mine = C.gold }) => (
  <div style={{ width: w, display: 'grid', gridTemplateColumns: 'repeat(9, 1fr)', gap: 10 }}>
    {Array.from({ length: START.tables }, (_, i) => {
      const empty = gone * START.tables > i;
      return (
        <div key={i} style={{ height: w / 9 - 4, borderRadius: 14, background: empty ? '#191d28' : '#3a2f22', border: `4px solid ${i === 11 ? mine : empty ? '#2b3142' : '#7a5b34'}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: w / 18 }}>{empty ? '' : FOOD[(i * 5 + (i >> 2)) % 6]}</div>
      );
    })}
  </div>
);
const Count: React.FC<{ gone: number; size?: number }> = ({ gone, size = 72 }) => {
  const n = Math.round(START.dishes + (BAD.finish_day.after.dishes - START.dishes) * gone);
  return <Title size={size} color={gone > 0 ? C.red : C.text}>注文　{n} 品</Title>;
};

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const gone = interpolate(f, [at(0.6), at(0.88)], [0, 1], clamp);
  return (
    <Center gap={34}>
      <Caps size={56} items={[[0, '土曜の 夜 7 時、ファミレス', C.text], [at(0.28), 'タブレットから、たった 1 語', C.gold], [at(0.58), '店じゅうの 注文が、消えた', C.red]]} />
      <Row gap={60}>
        <Pop d={at(0.06)}><Tablet send={f > at(0.4) ? 'finish_day' : 'water'} hot={f > at(0.4)} /></Pop>
        <Pop d={4}><div style={{ textAlign: 'center' }}><Floor gone={gone} w={900} /><div style={{ height: 18 }} /><Count gone={gone} size={84} /></div></Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（店も 人も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const word = (t: string, sub: string, c: string) => <Card color={c} style={{ ...box(600), padding: '34px 10px' }}><Mono size={76} color={c}>{t}</Mono><div style={{ height: 8 }} /><Title size={44} color={C.dim}>{sub}</Title></Card>;
  return (
    <Center gap={48}>
      <Row gap={60}>
        <Tablet w={560} send={f > at(0.5) ? 'finish_day' : 'water'} hot={f > at(0.5)} pressed={interpolate(f, [at(0.12), at(0.16), at(0.24)], [0, 1, 0], clamp)} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center' }}>
          <Pop d={at(0.26)}>{word('water', '水', BLUE)}</Pop>
          <Pop d={at(0.46)}><Title size={70} color={C.fire}>↓ 書き換える</Title></Pop>
          <Pop d={at(0.5)}>{word('finish_day', '閉店', C.red)}</Pop>
        </div>
      </Row>
      <div style={{ height: 76 }}><Pop d={at(0.76)}><Title size={52} color={C.red}>店の サーバーは、そのとおりに 動いた</Title></Pop></div>
    </Center>
  );
};

/** 吹き出し */
const Say: React.FC<{ children: React.ReactNode; right?: boolean; color?: string; w?: number }> = ({ children, right, color = '#222', w = 620 }) => (
  <div style={{ position: 'relative', width: w, background: '#fff', borderRadius: 30, padding: '24px 20px', boxSizing: 'border-box', fontFamily: sans, fontWeight: 900, fontSize: 44, color, textAlign: 'center' }}>
    {children}
    <div style={{ position: 'absolute', top: '50%', marginTop: -16, [right ? 'right' : 'left']: -24, borderTop: '16px solid transparent', borderBottom: '16px solid transparent', [right ? 'borderLeft' : 'borderRight']: '26px solid #fff' }} />
  </div>
);
const Who: React.FC<{ icon: string; name: string; children?: React.ReactNode }> = ({ icon, name, children }) => <div style={{ textAlign: 'center', width: 300 }}><div style={{ fontSize: 190, lineHeight: 1.1 }}>{icon}</div><Title size={42}>{name}</Title>{children}</div>;
const Talk: React.FC<{ rows: [number, string, number, string, boolean][] }> = ({ rows }) => (
  <Row gap={40}>
    <Who icon="👨" name="お客さん" />
    <div style={{ display: 'flex', flexDirection: 'column', gap: 26, height: 440, justifyContent: 'center' }}>
      {rows.map(([a, ask, b, ans, bad]) => (
        <Row key={ask} gap={50}>
          <Pop d={a}><Say>{ask}</Say></Pop>
          <Pop d={b}><Say right color={bad ? '#d3123d' : '#0b7a3b'} w={500}>{ans}</Say></Pop>
        </Row>
      ))}
    </div>
    <Who icon="🧑‍🍳" name="新人さん" />
  </Row>
);
const J1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Caps items={[[0, 'とても 素直な、新人の 店員さん', C.gold]]} />
      <Talk rows={[[at(0.26), 'お水を ください', at(0.44), 'はい！ 💧', false], [at(0.62), 'お会計は いくら？', at(0.82), '5,430 円です 🧾', false]]} />
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Caps items={[[0, 'でも、こう 言われたら…', C.text], [at(0.68), 'だれの 頼みか、頼んで よいことかを、考えない', C.red]]} />
      <Talk rows={[[at(0.12), '今日は もう 閉店にして', at(0.38), 'はい！', true]]} />
      <div style={{ height: 120 }}><Pop d={at(0.5)}><Card color={C.red} style={{ ...box(900), padding: '20px 10px' }}><Title size={54} color={C.red}>🚪 本日は 閉店しました</Title></Card></Pop></div>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number, c: string) => (
    <Pop d={d}><Card color={c} style={{ width: 1600, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '30px 40px' }}><div style={{ width: 560 }}><Title size={46}>{a}</Title></div><Title size={56} color={C.fire}>＝</Title><div style={{ flex: 1, textAlign: 'center' }}><Title size={46} color={c}>{b}</Title></div></Card></Pop>
  );
  return (
    <Center gap={34}>
      {row('💬 頼みごと', '外から 届いた 文字', at(0.03), BLUE)}
      {row('🧑‍🍳 新人さん', '同じ 名前の 処理を、探して 動かす', at(0.2), C.red)}
      <Pop d={at(0.48)}><Title size={50} color={C.red}>CWE-470　外から 届いた 名前で、動かす コードを 選ぶ</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <CodePanel snippet={K.CODE} maxLines={6} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.12) }, { lines: [9], at: at(0.66) }]} fontSize={36} width={1760} />
      <Caps items={[[at(0.12), '6　名前を 渡すと、同じ 名前の 処理を 探してくる', C.gold], [at(0.66), '9　見つかったものを、そのまま 動かす', C.red]]} />
    </Center>
  );
};
const Jobs = () => {
  const at = useAt();
  const item = (n: string, t: string, c: string) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 6px' }}><Mono size={44} color={c}>{n}</Mono><Title size={38}>{t}</Title></div>;
  return (
    <Center gap={36}>
      <Title size={50}>同じ 場所に 入っている、店の 仕事</Title>
      <Row gap={40}>
        <Pop d={at(0.04)}><Card color={BLUE} style={{ ...box(800, 400), padding: '26px 34px' }}><Title size={44} color={BLUE}>お客さんの ボタン</Title>{item('water', 'お水', BLUE)}{item('call', '店員を 呼ぶ', BLUE)}{item('total', 'お会計を 見る', BLUE)}</Card></Pop>
        <Pop d={at(0.22)}><Card color={C.red} style={{ ...box(800, 400), padding: '26px 34px' }}><Title size={44} color={C.red}>店員の 仕事</Title><Pop d={at(0.36)}>{item('free_bill', '会計を 0 円に', C.red)}</Pop><Pop d={at(0.54)}>{item('finish_day', '閉店', C.red)}</Pop></Card></Pop>
      </Row>
      <div style={{ height: 76 }}><Pop d={at(0.68)}><Title size={50} color={C.red}>画面に ボタンが 無くても、名前を 送れば 動く</Title></Pop></div>
    </Center>
  );
};
/** 送った言葉と、返ってきた記録 */
const Sent: React.FC<{ word: string; status: number; message: string | null; d: number; ok?: boolean; w?: number }> = ({ word, status, message, d, ok, w = 1640 }) => {
  const c = ok ? GREEN : C.red;
  return (
    <Card color={c} style={{ width: w, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 34, padding: '20px 36px' }}>
      <div style={{ width: 330 }}><Mono size={48} color={C.gold}>{word}</Mono></div>
      <Title size={50} color={C.fire}>→</Title>
      <Pop d={d}><div style={{ display: 'flex', alignItems: 'center', gap: 26 }}><Mono size={48} color={c}>{status}</Mono><Title size={38}>{message}</Title></div></Pop>
    </Card>
  );
};
const Free = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const p = Math.round(interpolate(f, [at(0.66), at(0.86)], [START.mine, BAD.free_bill.after.mine], clamp));
  return (
    <Center gap={44}>
      <Title size={50}>👨 12 番の 席の、太郎さん</Title>
      <Pop d={at(0.2)}><Sent word="free_bill" status={BAD.free_bill.status} message={BAD.free_bill.message} d={at(0.5)} /></Pop>
      <Pop d={at(0.1)}>
        <div style={{ width: 760, background: '#fbf9f2', borderRadius: 14, padding: '30px 20px', boxShadow: '0 20px 50px #0008', textAlign: 'center' }}>
          <Title size={40} color="#667">🧾 お会計</Title>
          <div style={{ fontSize: 76, lineHeight: 1.3 }}>🍔🍳🍛🍓🍓🥤🥤</div>
          <Title size={92} color={p < START.mine ? '#d3123d' : '#222'}>{yen(p)}</Title>
        </div>
      </Pop>
    </Center>
  );
};
const Finish = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const gone = interpolate(f, [at(0.2), at(0.42)], [0, 1], clamp);
  return (
    <Center gap={32}>
      <Pop><Sent word="finish_day" status={BAD.finish_day.status} message={BAD.finish_day.message} d={at(0.16)} /></Pop>
      <Row gap={50}>
        <Floor gone={gone} w={920} />
        <div style={{ width: 640, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <Pop d={at(0.2)}><Card color={C.red} style={{ ...box(640), padding: '20px 10px' }}><Title size={42} color={C.dim}>{START.tables} の 席</Title><Count gone={gone} /></Card></Pop>
          <Pop d={at(0.56)}><Card color={C.red} style={{ ...box(640), padding: '20px 10px' }}><Title size={42} color={C.dim}>消えた 金額</Title><Title size={68} color={C.red}>{yen(START.sales - BAD.finish_day.after.sales)}</Title></Card></Pop>
        </div>
      </Row>
      <div style={{ height: 68 }}><Pop d={at(0.8)}><Title size={46} color={C.dim}>👨‍🍳 台所には、もう 何も 届かない</Title></Pop></div>
    </Center>
  );
};
const GitHub = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50} color={C.gold}>GitHub Enterprise Server　CVE-2024-0200</Title></Pop>
      <Row gap={40}>
        <Pop d={at(0.24)}><Card color={C.red} style={{ ...box(780), padding: '30px 10px' }}><div style={{ fontSize: 100, lineHeight: 1.15 }}>💬⚙️</div><Title size={42} color={C.red}>利用者が 選んだ 処理が 動く</Title></Card></Pop>
        <Pop d={at(0.4)}><Card color={BLUE} style={{ ...box(780), padding: '30px 10px' }}><div style={{ fontSize: 100, lineHeight: 1.15 }}>👑</div><Title size={42} color={BLUE}>悪用できるのは「組織の 持ち主」</Title></Card></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.62)}><Card color={C.fire} style={{ ...box(780), padding: '22px 10px' }}><Title size={46} color={C.fire}>9.8（NVD）・7.2（GitHub）</Title></Card></Pop>
        <Pop d={at(0.88)}><Card color={GREEN} style={{ ...box(780), padding: '22px 10px' }}><Title size={46} color={GREEN}>3.11.3 などで 修正</Title></Card></Pop>
      </Row>
      <Note>2024-01-16 公開。CVSS 3.1（どちらも NVD に 掲載）。NVD の 説明に、悪用の 報告は 書かれていない</Note>
    </Center>
  );
};

/** お客さんから頼まれてよいことの表 */
const Sheet: React.FC<{ at: number[] }> = ({ at }) => (
  <div style={{ width: 620, background: '#fbf6e6', borderRadius: 14, padding: '26px 34px', boxSizing: 'border-box', boxShadow: '0 20px 50px #0008', transform: 'rotate(-1.5deg)' }}>
    <Title size={38} color="#7a5b34">頼まれて よいこと</Title>
    {['💧 お水', '🙋 呼び出し', '🧾 お会計'].map((t, i) => <Pop key={t} d={at[i]}><div style={{ fontFamily: sans, fontWeight: 900, fontSize: 48, color: '#222', padding: '12px 10px', borderTop: '3px dashed #c9b58a' }}>{t}　<span style={{ color: '#0b7a3b' }}>✓</span></div></Pop>)}
  </div>
);
const J3 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Caps items={[[0, '新人さんに、紙を 1 枚 渡す', C.gold], [at(0.76), '載っていなければ、断る', GREEN]]} />
      <Row gap={60}>
        <Who icon="🧑‍🍳" name="新人さん" />
        <Pop d={at(0.14)}><Sheet at={[at(0.48), at(0.54), at(0.62)]} /></Pop>
        <div style={{ width: 640, display: 'flex', flexDirection: 'column', gap: 30 }}>
          <Pop d={at(0.74)}><Say>👨「閉店にして」</Say></Pop>
          <Pop d={at(0.84)}><Say color="#0b7a3b">🧑‍🍳「表に 無いので、<br />できません」</Say></Pop>
        </div>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.FIX} maxLines={13} steps={[{ lines: [], at: 0 }, { lines: [4, 5, 6, 7, 8], at: at(0.12) }, { lines: [13], at: at(0.34) }, { lines: [15], at: at(0.7) }]} fontSize={27} width={1500} />
      <Caps items={[[at(0.12), '4〜8　お客さんが 頼めることの、表', GREEN], [at(0.34), '13　表の 中だけを 探す', GREEN], [at(0.7), '15　無ければ「ありません」', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Title size={46} color={GREEN}>直した 後の 記録</Title>
      <Pop d={at(0.06)}><Sent ok word="free_bill" status={GOOD.free_bill.status} message={GOOD.free_bill.message} d={at(0.18)} /></Pop>
      <Pop d={at(0.2)}><Sent ok word="finish_day" status={GOOD.finish_day.status} message={GOOD.finish_day.message} d={at(0.3)} /></Pop>
      <Pop d={at(0.44)}><Title size={72} color={GREEN}>注文　{GOOD.finish_day.after.dishes} 品の まま</Title></Pop>
      <Pop d={at(0.66)}><Sent ok word="water" status={GOOD.water.status} message={GOOD.water.message} d={at(0.72)} /></Pop>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(800), padding: '30px 10px' };
  return (
    <Center gap={44}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>危ない 2 つだけを 断る。安心？</Title></Row>
      <Row gap={40}>
        <Pop d={at(0.16)}><Card color={C.red} style={{ ...box(620), padding: '30px 10px' }}><Mono size={56} color={C.red}>🚫 free_bill</Mono></Card></Pop>
        <Pop d={at(0.24)}><Card color={C.red} style={{ ...box(620), padding: '30px 10px' }}><Mono size={56} color={C.red}>🚫 finish_day</Mono></Card></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.5)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　危ないのは 2 つだけ。安心</Title></Card></Pop>
        <Pop d={at(0.74)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ、注文を 全部 消せる</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const a = REC.deny.__init__;
  const gone = interpolate(f, [at(0.68), at(0.88)], [0, 1], clamp);
  return (
    <Center gap={20}>
      <Title size={50} color={C.red}>B　まだ、消せる</Title>
      <Pop d={at(0.1)}><Card color={C.gold} style={{ ...box(1640), padding: '14px 10px' }}><Row gap={30}><Mono size={56} color={C.gold}>__init__</Mono><Title size={44}>店を 開けるときに 動く、決まった 名前</Title></Row></Card></Pop>
      <Row gap={50}>
        <Floor gone={gone} w={620} mine="#4a4f60" />
        <div style={{ width: 720, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Pop d={at(0.46)}><Card color={C.red} style={{ ...box(720), padding: '12px 10px' }}><Row gap={20}><Mono size={44} color={C.gold}>__init__</Mono><Title size={44} color={C.fire}>→</Title><Mono size={52} color={C.red}>{a.status}</Mono></Row><Title size={42} color={C.dim}>店が、開け直しに なる</Title></Card></Pop>
          <Pop d={at(0.66)}><Card color={C.red} style={{ ...box(720), padding: '12px 10px' }}><Count gone={gone} /></Card></Pop>
        </div>
      </Row>
      <Note>表で 選ぶ 直し方なら、同じ 言葉を 送っても {GOOD.__init__.status}。注文は {GOOD.__init__.after.dishes} 品の まま</Note>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  const row = (i: string, t: React.ReactNode, d: number, c = GREEN) => <Pop d={d}><Card color={c} style={{ width: 1600, boxSizing: 'border-box', padding: '30px 30px' }}><Title size={46}>{i}　{t}</Title></Card></Pop>;
  return (
    <Center gap={34}>
      {row('✕', <>断る 名前を 並べる　→　<span style={{ color: C.red }}>どこかで 漏れる</span></>, 0, C.red)}
      {row('✓', <><span style={{ color: GREEN }}>よい 名前のほうを</span> 並べる</>, at(0.32))}
      {row('✓', <>店員の 仕事は、<span style={{ color: GREEN }}>ログインを 確かめる 別の 入口</span>へ</>, at(0.58))}
      <Note>ほかの 言語でも 同じ：Ruby の send、Java の Class.forName、JavaScript の obj[name]()</Note>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={C.red} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}>届いた 名前で、<span style={{ color: C.red }}>そのまま 処理を 選ばない</span></Title></Card></Pop>
      <Pop d={at(0.46)}><Card color={GREEN} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}><span style={{ color: GREEN }}>頼まれて よいことの 表</span>に あるものだけ、動かす</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-470', '外から 届いた 名前で コードを 選ぶ'], ['ASVS V8.2.1', '機能は、許可された 人だけに'], ['ASVS V2.2.1', '入力は、よい値の 一覧で 確かめる']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="何でも聞く店員" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab144_obedient_waiter" />,
  code: Code,
  jobs: Jobs,
  free: Free,
  finish: Finish,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  github: GitHub,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab144_obedient_waiter" at={useAt()} />,
};
