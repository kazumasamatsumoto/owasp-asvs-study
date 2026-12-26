import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab145.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const BLUE = '#7c9cff';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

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

/** 設定のページの「住所を見せますか？」 */
const Ask: React.FC<{ w?: number; picked?: boolean; saved?: boolean }> = ({ w = 640, picked, saved }) => {
  const s = w / 640;
  const opt = (t: string, on?: boolean) => (
    <div style={{ flex: 1, background: on ? '#1d5fd1' : '#e7ecf7', color: on ? '#fff' : '#334', borderRadius: 18 * s, padding: `${18 * s}px 0`, fontFamily: sans, fontWeight: 900, fontSize: 46 * s, textAlign: 'center' }}>{on ? '● ' : '○ '}{t}</div>
  );
  return (
    <div style={{ width: w, background: '#fff', borderRadius: 26 * s, padding: 30 * s, boxSizing: 'border-box', boxShadow: '0 24px 60px #0008' }}>
      <Title size={32 * s} color="#667">🏫 みなと中学 同窓会</Title>
      <div style={{ height: 18 * s }} />
      <Title size={46 * s} color="#222">住所を、同窓生に<br />見せますか？</Title>
      <div style={{ display: 'flex', gap: 18 * s, marginTop: 24 * s }}>{opt('はい')}{opt('いいえ', picked)}</div>
      <div style={{ height: 62 * s, marginTop: 16 * s }}>{saved ? <Title size={40 * s} color="#0b7a3b">✓ {BAD.message}</Title> : null}</div>
    </div>
  );
};
/** 同窓生なら、だれでも見られる名簿。open になると、「いいえ」の人の住所が出る */
const Roster: React.FC<{ rows: string[][]; answers: (string | null)[]; open?: number; w?: number; said?: boolean }> = ({ rows, answers, open = 99, w = 1040, said = true }) => (
  <div style={{ width: w, background: '#fbf9f2', borderRadius: 18, padding: '22px 30px', boxSizing: 'border-box', boxShadow: '0 24px 60px #0008' }}>
    <Title size={36} color="#7a5b34">📒 同窓生の 名簿</Title>
    <div style={{ height: 10 }} />
    {rows.map(([n, a], i) => {
      const no = answers[i] === 'false';
      const shown = i < open;
      const leak = no && a !== '（見せない）' && shown;
      return (
        <div key={i} style={{ display: 'flex', alignItems: 'center', height: 68, borderTop: '3px dashed #d8c9a4', fontFamily: sans, fontWeight: 900, fontSize: 38, color: '#222', background: leak ? '#ffd9df' : 'transparent' }}>
          <div style={{ width: 210, paddingLeft: 10 }}>{n}</div>
          {said ? <div style={{ width: 200, textAlign: 'center', fontSize: 32, color: no ? '#d3123d' : answers[i] ? '#0b7a3b' : '#888' }}>{no ? 'いいえ' : answers[i] ? 'はい' : 'まだ'}</div> : null}
          <div style={{ flex: 1, color: leak ? '#d3123d' : a === '（見せない）' || !shown ? '#999' : '#222' }}>{shown ? a : '（見せない）'}</div>
        </div>
      );
    })}
  </div>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={34}>
      <Caps size={56} items={[[0, '「住所を 見せますか？」 →「いいえ」', C.text], [at(0.56), `「いいえ」の ${BAD.count.no.shown} 人の 住所が、名簿に 載った`, C.red]]} />
      <Row gap={50}>
        <Pop><Ask picked={f > at(0.24)} saved={f > at(0.42)} /></Pop>
        <Pop d={6}><Roster rows={BAD.roster} answers={BAD.answers} open={Math.floor(ramp(f, at(0.54), 30) * 6)} /></Pop>
      </Row>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（同窓会も 人も 住所も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Caps items={[[0, '👩 花子さん　住所を 知られたくない 同級生が いる', C.gold]]} />
      <Row gap={60}>
        <Pop d={at(0.42)}><Ask w={680} picked saved /></Pop>
        <Pop d={at(0.62)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.66)}>
          <div style={{ width: 720, background: '#fbf9f2', borderRadius: 18, padding: '40px 20px', boxSizing: 'border-box', boxShadow: '0 24px 60px #0008' }}>
            <Title size={40} color="#7a5b34">📒 同窓生の 名簿</Title>
            <div style={{ height: 24 }} />
            <Title size={60} color="#222">{BAD.hanako[0]}</Title>
            <div style={{ height: 12 }} />
            <Title size={56} color="#d3123d">{BAD.hanako[1]}</Title>
          </div>
        </Pop>
      </Row>
    </Center>
  );
};

/** 封筒。note は中の紙に書いてある字（null は空）、out（0〜1）で紙が上に出てくる */
const Envelope: React.FC<{ note: string | null; out?: number; w?: number }> = ({ note, out = 0, w = 380 }) => (
  <div style={{ position: 'relative', width: w, height: w * 0.95 }}>
    {note !== null ? <div style={{ position: 'absolute', left: w * 0.1, width: w * 0.8, height: w * 0.5, bottom: w * (0.06 + 0.4 * out), background: '#fff', borderRadius: 8, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: w * 0.07, boxSizing: 'border-box', fontFamily: sans, fontWeight: 900, fontSize: w * 0.19, color: '#d3123d' }}>{note}</div> : null}
    <div style={{ position: 'absolute', left: 0, bottom: 0, width: w, height: w * 0.58, background: '#d9b27c', borderRadius: 14, border: '4px solid #a67c42', boxSizing: 'border-box', overflow: 'hidden' }}>
      <svg width="100%" height="100%" viewBox="0 0 100 58" preserveAspectRatio="none"><path d="M0 58 L50 24 L100 58" fill="none" stroke="#a67c42" strokeWidth="1.6" /></svg>
    </div>
  </div>
);
const J1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const col = (d: number, note: string | null, feel: string, res: string, c: string, out = 0) => (
    <Pop d={d}><Card color={c} style={{ ...box(640), padding: '20px 10px 26px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}><Envelope note={note} out={out} w={330} /><Title size={42} color={C.dim}>{feel}</Title><Title size={64} color={c}>{res}</Title></Card></Pop>
  );
  return (
    <Center gap={36}>
      <Caps items={[[0, '封筒に、答えの 紙を 入れて 出す', C.gold], [at(0.3), '係の 人は、手で 触って 数える ✋', C.gold]]} />
      <Row gap={70}>
        {col(at(0.02), '？', '✋ 紙が 入っている', f > at(0.62) ? '「はい」' : '　', GREEN, 1 - ramp(f, at(0.12), 16))}
        {col(at(0.7), null, '✋ 空っぽ', f > at(0.78) ? '「いいえ」' : '　', BLUE)}
      </Row>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={40}>
      <Caps items={[[0, '花子さんの 封筒', C.gold], [at(0.36), '係の 人は、紙を 読まない', C.red]]} />
      <Row gap={70}>
        <div style={{ textAlign: 'center' }}><div style={{ fontSize: 170, lineHeight: 1.1 }}>👩</div><Title size={42}>花子さん</Title></div>
        <Pop d={at(0.06)}><Envelope note="いいえ" out={1 - ramp(f, at(0.36), 16)} w={470} /></Pop>
        <div style={{ textAlign: 'center' }}><div style={{ fontSize: 170, lineHeight: 1.1 }}>✋</div><Title size={42}>係の 人</Title></div>
        <div style={{ width: 460 }}><Pop d={at(0.58)}><Title size={46} color={C.dim}>「入っている。<br />だから…」</Title></Pop><div style={{ height: 24 }} /><Pop d={at(0.84)}><Title size={104} color={C.red}>「はい」</Title></Pop></div>
      </Row>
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
      {row('📄 紙', 'アプリに 届いた 文字', at(0.03), BLUE)}
      {row('✋ 係の 人', '文字を「はい・いいえ」に 変える コード', at(0.24), C.red)}
      <Pop d={at(0.56)}><Title size={50} color={C.red}>CWE-704　型の 変換の 間違い</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.CODE} maxLines={5} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.14) }]} fontSize={36} width={1700} />
      <Caps items={[[at(0.14), '7　届いた 答えを、True か False に 変えて、しまう', C.gold]]} />
      <Row gap={60}><Pop d={at(0.5)}><Card color={GREEN} style={{ ...box(560), padding: '18px 10px' }}><Row gap={22}><Mono size={54} color={GREEN}>True</Mono><Title size={48}>＝「はい」</Title></Row></Card></Pop><Pop d={at(0.62)}><Card color={BLUE} style={{ ...box(560), padding: '18px 10px' }}><Row gap={22}><Mono size={54} color={BLUE}>False</Mono><Title size={48}>＝「いいえ」</Title></Row></Card></Pop></Row>
    </Center>
  );
};
const Trap = () => {
  const at = useAt();
  const row = (d: number, d2: number, a: string, b: string, c: string, note: string) => (
    <Pop d={d}><Card color={c} style={{ width: 1500, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '26px 40px' }}><div style={{ width: 640 }}><Mono size={60} color={C.text}>{a}</Mono></div><Title size={56} color={C.fire}>→</Title><div style={{ width: 280, textAlign: 'center' }}><Pop d={d2}><Mono size={64} color={c}>{b}</Mono></Pop></div><div style={{ flex: 1 }}><Pop d={d2}><Title size={42} color={c}>{note}</Title></Pop></div></Card></Pop>
  );
  return (
    <Center gap={34}>
      <Row gap={20}>
        <Title size={52}>「いいえ」＝</Title>
        {[...'false'].map((c, i) => <Pop key={i} d={at(0.12) + i * 4}><div style={{ width: 96, height: 110, background: '#fff', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Mono size={70} color="#d3123d">{c}</Mono></div></Pop>)}
        <Pop d={at(0.24)}><Title size={52}>5 文字</Title></Pop>
      </Row>
      <Caps items={[[at(0.36), 'bool は、文字を 読まない。空かどうかだけを 見る', C.gold]]} />
      {row(at(0.4), at(0.84), 'bool("false")', 'True', C.red, '「はい」に なる')}
      {row(at(0.5), at(0.58), 'bool("")', 'False', BLUE, '空の ときだけ')}
    </Center>
  );
};
/** 答えごとの人数の帯。shown の人は赤か緑、隠れた人は灰色 */
const Bars: React.FC<{ rec: typeof BAD; d: number[]; good?: boolean }> = ({ rec, d, good }) => {
  const f = useCurrentFrame();
  const rows: [string, { people: number; shown: number }, string][] = [['「はい」', rec.count.yes, GREEN], ['「いいえ」', rec.count.no, C.red], ['まだ', rec.count.none, C.dim]];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
      {rows.map(([t, c, col], i) => {
        const on = ramp(f, d[i], 20);
        const wrong = i === 1 && !good;
        return (
          <Card key={t} color={wrong && on ? C.red : C.line} style={{ width: 1640, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 30, padding: '24px 36px' }}>
            <div style={{ width: 270 }}><Title size={50}>{t}</Title></div>
            <div style={{ width: 170 }}><Title size={46} color={C.dim}>{c.people} 人</Title></div>
            <div style={{ width: 640 }}><div style={{ width: (c.people / 190) * 640, height: 64, borderRadius: 10, background: '#343a4b', overflow: 'hidden' }}><div style={{ width: `${(c.shown / c.people) * 100 * on}%`, height: '100%', background: col }} /></div></div>
            <div style={{ flex: 1 }}><Pop d={d[i]}><Title size={44} color={c.shown ? (wrong ? C.red : GREEN) : C.dim}>{c.shown ? `📒 ${c.shown} 人 出た` : '🔒 全員 隠れた'}</Title></Pop></div>
          </Card>
        );
      })}
    </div>
  );
};
const Count = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50}>会員 400 人の、名簿に 出た 住所</Title>
      <Bars rec={BAD} d={[at(0.14), at(0.34), at(0.72)]} />
      <div style={{ height: 66 }}><Pop d={at(0.5)}><Title size={48} color={C.red}>「いいえ」が、そっくり「はい」に なった</Title></Pop></div>
    </Center>
  );
};
const Test = () => {
  const at = useAt();
  const col = (d: number, d2: number, t: string, v: string, r: string, c: string) => (
    <Pop d={d}><Card color={c} style={{ ...box(780, 460), padding: '30px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}><Title size={48}>{t}</Title><Mono size={76} color={C.gold}>{v}</Mono><Title size={50} color={C.fire}>↓</Title><Pop d={d2}><Title size={56} color={c}>{r}</Title></Pop></Card></Pop>
  );
  return (
    <Center gap={44}>
      <Caps items={[[0, '🧪 作った 人は、テストも していた', C.gold]]} />
      <Row gap={50}>
        {col(at(0.26), at(0.74), '🧪 テスト：本物の False', 'False', BAD.realFalse ? '出た' : '🔒 隠れた　合格 ✓', GREEN)}
        {col(at(0.36), at(0.44), '🌐 本番：文字', '"false"', BAD.words.false.show ? '📒 住所が 出た' : '隠れた', C.red)}
      </Row>
    </Center>
  );
};
const Edx = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50} color={C.gold}>オンライン講座　edX　CVE-2015-2186</Title></Pop>
      <Pop d={at(0.14)}><Card color={C.line} style={{ ...box(1560), padding: '26px 10px' }}><Title size={42} color={C.dim}>設定　どの サイトからでも 許可する？</Title><Mono size={52} color={C.text}>CORS_ORIGIN_ALLOW_ALL</Mono></Card></Pop>
      <Row gap={50}>
        <Pop d={at(0.38)}><Card color={GREEN} style={{ ...box(755), padding: '24px 10px' }}><Title size={42} color={C.dim}>書きたかったもの</Title><Mono size={64} color={GREEN}>False</Mono></Card></Pop>
        <Pop d={at(0.54)}><Card color={C.red} style={{ ...box(755), padding: '24px 10px' }}><Title size={42} color={C.dim}>書いてあったもの（文字）</Title><Mono size={64} color={C.red}>"False"</Mono></Card></Pop>
      </Row>
      <div style={{ height: 70 }}><Pop d={at(0.76)}><Title size={50} color={C.red}>よその サイトが、利用者に なりすませた</Title></Pop></div>
    </Center>
  );
};
const Edx2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={40}>
        <Pop d={at(0.02)}><Card color={GREEN} style={{ ...box(700), padding: '36px 10px' }}><Title size={40} color={C.dim}>つもり</Title><Title size={64} color={GREEN}>🚫 許可しない</Title></Card></Pop>
        <Title size={76} color={C.fire}>→</Title>
        <Pop d={at(0.2)}><Card color={C.red} style={{ ...box(700), padding: '36px 10px' }}><Title size={40} color={C.dim}>実際</Title><Title size={64} color={C.red}>⭕ 許可する</Title></Card></Pop>
      </Row>
      <Row gap={40}>
        <Pop d={at(0.44)}><Card color={C.fire} style={{ ...box(780), padding: '26px 10px' }}><Title size={52} color={C.fire}>危険度 7.5（NVD）</Title></Card></Pop>
        <Pop d={at(0.84)}><Card color={GREEN} style={{ ...box(780), padding: '26px 10px' }}><Title size={52} color={GREEN}>2015-03-06 に 修正</Title></Card></Pop>
      </Row>
      <Note>CVSS 3.0。NVD の 分類は CWE-20（入力の 確かめ不足）。NVD の 説明に、悪用の 報告は 書かれていない</Note>
    </Center>
  );
};

const J3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const col = (d: number, d2: number, note: string, res: string, c: string) => (
    <Pop d={d}><Card color={c} style={{ ...box(500), padding: '24px 10px 28px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}><Envelope note={note} out={ramp(f, at(0.1), 18)} w={350} /><Pop d={d2}><Title size={50} color={c}>{res}</Title></Pop></Card></Pop>
  );
  return (
    <Center gap={40}>
      <Caps items={[[0, '封筒を 開けて、紙を 読む 👀', C.gold], [at(0.68), '読めない 字なら、本人に 聞き返す', GREEN]]} />
      <Row gap={44}>
        {col(0, at(0.38), 'はい', '「はい」', GREEN)}
        {col(4, at(0.46), 'いいえ', '「いいえ」', BLUE)}
        {col(8, at(0.74), '〆〇ゞ', '🙋 聞き返す', C.gold)}
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <CodePanel snippet={K.FIX} maxLines={10} steps={[{ lines: [], at: 0 }, { lines: [3], at: at(0.1) }, { lines: [8], at: at(0.42) }, { lines: [9, 10], at: at(0.62) }]} fontSize={29} width={1600} />
      <Caps items={[[at(0.1), '3　届いてよい 文字と、その 意味の 表', GREEN], [at(0.42), '8　表を 引く', GREEN], [at(0.62), '10　表に 無ければ 断る。設定は 変えない', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50} color={GREEN}>直した 後の 記録（同じ 400 人）</Title>
      <Bars rec={GOOD} good d={[at(0.34), at(0.68), at(0.86)]} />
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(860), padding: '30px 10px' };
  return (
    <Center gap={48}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>1 行 足した。これで 安心？</Title></Row>
      <Pop d={at(0.14)}><Card color={C.gold} style={{ ...box(1500), padding: '34px 10px' }}><Row gap={26}><Mono size={60} color={C.gold}>"false"</Mono><Title size={50}>の ときだけ、「いいえ」に する</Title></Row></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.46)}><Card style={w}><Title size={40}><span style={{ color: C.gold }}>A</span>　「いいえ」を 読めるので、安心</Title></Card></Pop>
        <Pop d={at(0.68)}><Card style={w}><Title size={40}><span style={{ color: C.gold }}>B</span>　まだ「はい」に なる「いいえ」が ある</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const words = REC.special.words;
  const good = GOOD.words;
  const list: ['False' | '0' | 'no' | 'off', number][] = [['False', 0.14], ['0', 0.29], ['no', 0.36], ['off', 0.42]];
  return (
    <Center gap={40}>
      <Title size={54} color={C.red}>B　まだ ある</Title>
      <Row gap={30}>
        {list.map(([t, d]) => (
          <Pop key={t} d={at(d)}><Card color={C.red} style={{ ...box(390, 330), padding: '34px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}><Mono size={70} color={C.gold}>{`"${t}"`}</Mono><Title size={46} color={C.fire}>↓</Title><Pop d={at(0.8)}><Title size={56} color={C.red}>{words[t].show ? '「はい」' : '「いいえ」'}</Title></Pop></Card></Pop>
        ))}
      </Row>
      <div style={{ height: 66 }}><Pop d={at(0.54)}><Title size={48}>「いいえ」の 書き方は、いくつも ある</Title></Pop></div>
      <Note>表で 読む 直し方なら、4 つとも {good.False.status} で 断り、住所は 隠れた まま</Note>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  const row = (d: number, t: React.ReactNode, c = GREEN) => <Pop d={d}><Card color={c} style={{ width: 1640, boxSizing: 'border-box', padding: '32px 30px' }}><Title size={46}>{t}</Title></Card></Pop>;
  return (
    <Center gap={34}>
      {row(0, <>JavaScript　<Mono size={48} color={C.gold}>Boolean("false")</Mono>　→　<Mono size={48} color={C.red}>true</Mono></>, C.red)}
      {row(at(0.3), <>⚙️ 設定ファイルの　<Mono size={48} color={C.gold}>DEBUG=false</Mono>　も、文字で 届く ことが 多い</>, C.red)}
      {row(at(0.62), <>🧪 テストは、<span style={{ color: GREEN }}>本番と 同じ、文字の 形</span>で 試す</>)}
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={C.red} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}>届いた 文字を、<span style={{ color: C.red }}>そのまま「はい・いいえ」に 変えない</span></Title></Card></Pop>
      <Pop d={at(0.54)}><Card color={GREEN} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}><span style={{ color: GREEN }}>よい 文字の 表</span>で 読み、表に 無ければ 断る</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-704', '型の 変換の 間違い'], ['ASVS V15.3.5', '値が 正しい 型かを 確かめる'], ['ASVS V2.2.1', '入力は、よい値の 一覧で 確かめる']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="紙が入っていれば「はい」" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab145_any_paper" />,
  code: Code,
  trap: Trap,
  count: Count,
  test: Test,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  edx: Edx,
  edx2: Edx2,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab145_any_paper" at={useAt()} />,
};
