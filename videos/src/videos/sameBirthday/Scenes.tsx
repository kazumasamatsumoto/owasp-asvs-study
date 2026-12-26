import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab130.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const OK = REC.solution;
const INK = '#222';
const DARK_RED = '#d9103a';
const DARK_GREEN = '#15803d';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const n = (x: number) => x.toLocaleString('en-US');
type Person = typeof REC.me;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][] }> = ({ items }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 60 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={46} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** 白い紙の札。項目を 1 行ずつ並べる。色つきの行は目立たせる */
const Paper: React.FC<{ head: string; headBg: string; rows: [string, string, string?][]; w?: number; border?: string; size?: number }> = ({ head, headBg, rows, w = 760, border = '#cbd5e1', size = 40 }) => (
  <div style={{ width: w, background: '#fff', border: `8px solid ${border}`, borderRadius: 18, overflow: 'hidden', boxSizing: 'border-box', fontFamily: sans, fontWeight: 900, color: INK }}>
    <div style={{ background: headBg, fontSize: 34, padding: '12px 0', textAlign: 'center' }}>{head}</div>
    <div style={{ padding: '16px 34px 20px' }}>
      {rows.map(([k, v, c]) => (
        <div key={k} style={{ display: 'flex', alignItems: 'baseline', gap: 20, padding: '7px 0', fontSize: size, lineHeight: 1.35, color: c ?? INK }}>
          <div style={{ width: size * 5.4, flexShrink: 0, fontSize: size * 0.72, color: '#666' }}>{k}</div>
          <div style={{ whiteSpace: 'nowrap' }}>{v}</div>
        </div>
      ))}
    </div>
  </div>
);
/** 病院の画面。つながった人の記録をそのまま出す */
const Hospital: React.FC<{ p: Person; ng?: boolean; w?: number }> = ({ p, ng, w = 760 }) => (
  <Paper w={w} head="🏥 病院の 画面" headBg="#cfe8ff" border={ng ? C.red : GREEN} size={46}
    rows={[['名前', p.kana], ['飲んでいる 薬', p.meds, ng ? DARK_RED : undefined], ['アレルギー', p.allergy, ng ? DARK_RED : DARK_GREEN]]} />
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={60}>
        <Pop><Card color={C.gold} style={{ ...box(640), padding: '34px 30px' }}><Title size={96}>👩</Title><Title size={44}>花子さん 本人</Title><div style={{ height: 18 }} /><Title size={38} color={C.dim}>本当の アレルギー</Title><Title size={64} color={C.gold}>{REC.me.allergy}</Title></Card></Pop>
        <Pop d={at(0.2)}><Hospital p={BAD.hanako} ng w={860} /></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={62} color={C.red}>これは、別の 人の 記録</Title></Pop>
      <Note>手元の テスト用アプリの 記録（人も 病院も 架空のもの）</Note>
    </Center>
  );
};
/** 申込書 3,000 枚。1 マスが 10 枚。別の人とつながった束だけ赤 */
const Sheets: React.FC<{ wrong: number[]; from: number; to: number; cols?: number; size?: number }> = ({ wrong, from, to, cols = 50, size = 26 }) => {
  const f = useCurrentFrame();
  const cells = REC.forms / 10;
  const k = Math.floor(interpolate(f, [from, to], [0, cells], clamp));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap: 6 }}>
      {Array.from({ length: cells }, (_, i) => <div key={i} style={{ width: size, height: size, borderRadius: 5, background: i >= k ? '#33334a' : wrong.some((x) => Math.floor(x / 10) === i) ? C.red : GREEN }} />)}
    </div>
  );
};
const What = () => {
  const at = useAt();
  const cell = (k: string, v: string, d: number, same?: boolean) => <Pop d={d}><Card color={same ? C.gold : C.line} style={{ ...box(760), display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 34px' }}><Title size={34} color={C.dim}>{k}</Title><Title size={44}>{v}</Title></Card></Pop>;
  const [other, me] = REC.same;
  return (
    <Center gap={26}>
      <Row gap={60}><Pop><Title size={46} color={C.gold}>👩 花子さん</Title></Pop><Title size={46} color={C.dim}>と</Title><Pop d={3}><Title size={46} color={C.red}>👩‍🦱 別の 人</Title></Pop></Row>
      <Row>{cell('名前', me.kana, at(0.04), true)}<Title size={56} color={C.gold}>＝</Title>{cell('名前', other.kana, at(0.08), true)}</Row>
      <Row>{cell('誕生日', me.birth, at(0.22), true)}<Title size={56} color={C.gold}>＝</Title>{cell('誕生日', other.birth, at(0.25), true)}</Row>
      <Pop d={at(0.38)}><Title size={46}>窓口は、<span style={{ color: C.gold }}>名前と 誕生日だけ</span>で 本人を 探した</Title></Pop>
      <Pop d={at(0.68)}><Row gap={40}><Title size={70}>{n(REC.forms)} 人の うち <span style={{ color: C.red }}>{BAD.wrongCount} 人</span>が、別の 人と つながった</Title></Row></Pop>
      <Pop d={at(0.8)}><Sticker>CWE-1023</Sticker></Pop>
    </Center>
  );
};

/** 預かり所のコート掛け。tag は番号の札 */
type Coat = { no: number; bg: string; size: string; pocket: string; brand: string };
const COATS: Coat[] = [
  { no: 11, bg: '#a16207', size: 'L', pocket: '手袋', brand: '北風' },
  { no: 12, bg: '#111827', size: 'M', pocket: '家の 鍵', brand: '冬空' },
  { no: 13, bg: '#7f1d1d', size: 'M', pocket: 'ハンカチ', brand: '北風' },
  { no: 14, bg: '#111827', size: 'M', pocket: 'のど飴', brand: '北風' },
  { no: 15, bg: '#1e3a8a', size: 'S', pocket: '切符', brand: '冬空' },
];
const Coats: React.FC<{ hot?: Record<number, [number, string, string]>; pocketAt?: Record<number, number>; brand?: number }> = ({ hot = {}, pocketAt = {}, brand }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 1500 }}>
      <div style={{ height: 14, background: '#94a3b8', borderRadius: 7 }} />
      <div style={{ display: 'flex' }}>
        {COATS.map((c) => {
          const h = hot[c.no];
          const on = h && f >= h[0];
          const pocket = pocketAt[c.no] !== undefined && f >= pocketAt[c.no];
          return (
            <div key={c.no} style={{ width: 300, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: 8, height: 26, background: '#94a3b8' }} />
              <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 30, color: INK, background: '#fff', borderRadius: 8, padding: '2px 18px' }}>札 {c.no}</div>
              <svg width={230} height={250} viewBox="0 0 230 250" style={{ marginTop: 8, overflow: 'visible' }}>
                <path d="M85 8 L145 8 L190 32 L224 150 L190 160 L172 100 L176 244 L54 244 L58 100 L40 160 L6 150 L40 32 Z" fill={c.bg} stroke={on ? h[1] : '#cbd5e1'} strokeWidth={on ? 10 : 4} strokeLinejoin="round" />
                <path d="M85 8 L115 60 L145 8 M115 60 L115 244" fill="none" stroke="#cbd5e1" strokeWidth={4} />
                <text x={115} y={138} textAnchor="middle" fontFamily={sans} fontWeight={900} fontSize={56} fill="#fff" stroke={c.bg} strokeWidth={10} paintOrder="stroke">{c.size}</text>
                {brand !== undefined && f >= brand && <text x={115} y={186} textAnchor="middle" fontFamily={sans} fontWeight={900} fontSize={34} fill={C.gold} stroke={c.bg} strokeWidth={10} paintOrder="stroke">{c.brand}</text>}
              </svg>
              <div style={{ height: 50, marginTop: 8, fontFamily: sans, fontWeight: 900, fontSize: 34, color: on ? h[1] : C.dim, whiteSpace: 'nowrap' }}>{on ? h[2] : ''}</div>
              <div style={{ height: 50, fontFamily: sans, fontWeight: 900, fontSize: 32, color: C.gold, whiteSpace: 'nowrap' }}>{pocket ? `ポケット：${c.pocket}` : ''}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
const J1 = () => {
  const at = useAt();
  return (
    <Center gap={22}>
      <Pop><Title size={50}>🎭 札の 番号なら、<span style={{ color: GREEN }}>必ず 自分の コート</span></Title></Pop>
      <Pop d={4}><Coats hot={{ 14: [at(0.26), GREEN, '自分の コート'] }} /></Pop>
      <Pop d={at(0.62)}><Row gap={30}><Title size={46} color={C.red}>札を なくした</Title><Title size={46} color={C.fire}>→</Title><Title size={46} color={C.gold}>「黒で、M サイズです」</Title></Row></Pop>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  return (
    <Center gap={22}>
      <Pop><Title size={50}>「黒で、M サイズ」を、端から 探す</Title></Pop>
      <Pop d={4}><Coats hot={{ 12: [at(0.2), C.red, 'これを 渡した'], 14: [at(0.44), C.gold, '本当は こっち'] }} pocketAt={{ 12: at(0.82) }} /></Pop>
      <Pop d={at(0.62)}><Title size={50} color={C.red}>渡したのは、別の 人の コート</Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={40}><Card style={box(660)}><Title size={44}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(880)}><Title size={44}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={28}>
      {row('🎫 札の 番号', '1 人に 1 つの 番号', 0)}
      {row('🧥 色と サイズ', '名前と 誕生日', at(0.22))}
      {row('🙋 最初の 1 着を 渡す', '最初の 1 人と つなぐ', at(0.42))}
      <Pop d={at(0.76)}><Title size={72} color={C.red}>CWE-1023</Title></Pop>
      <Pop d={at(0.8)}><Title size={36} color={C.dim}>くらべる 項目が 足りないまま、「同じ」と 決める</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7, 8], at: at(0.32) }, { lines: [10], at: at(0.64) }]} fontSize={38} width={1760} />
      <Caps items={[[at(0.33), '7・8　名前（kana）と 誕生日（birth）だけ', C.gold], [at(0.65), '10　何人 見つかっても、1 人目を 返す', C.red]]} />
    </Center>
  );
};
const Record1: React.FC<{ p: Person; i: number; color: string; mark: string; markAt: number }> = ({ p, i, color, mark, markAt }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: 'relative' }}>
      <Paper w={800} head={`${i + 1} 人目　番号 ${p.number}`} headBg="#e2e8f0" border={f >= markAt ? color : '#cbd5e1'} size={38}
        rows={[['名前', p.kana], ['誕生日', p.birth], ['性別', p.sex], ['住所', p.address, DARK_RED], ['飲んでいる 薬', p.meds], ['アレルギー', p.allergy]]} />
      <div style={{ height: 66, marginTop: 12 }}><Pop d={markAt}><Title size={44} color={color}>{mark}</Title></Pop></div>
    </div>
  );
};
const Log = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop><Title size={44}>名前「{REC.form.kana}」・誕生日「{REC.form.birth}」で 探す → <span style={{ color: C.gold }}>{REC.same.length} 人</span></Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.16)}><Record1 p={REC.same[0]} i={0} color={C.red} mark="この 人の 記録が つながった" markAt={at(0.6)} /></Pop>
        <Pop d={at(0.22)}><Record1 p={REC.same[1]} i={1} color={C.gold} mark="申込書を 書いた 本人" markAt={at(0.74)} /></Pop>
      </Row>
    </Center>
  );
};
const Count: React.FC<{ label: string; v: number; color: string; w?: number }> = ({ label, v, color, w = 520 }) => (
  <Card color={color} style={{ ...box(w), padding: '18px 16px' }}><Title size={34} color={C.dim}>{label}</Title><Title size={76} color={color}>{n(v)} <span style={{ fontSize: 40 }}>人</span></Title></Card>
);
const All = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={48}>申込書 {n(REC.forms)} 枚を、台帳 {n(REC.people)} 人と くらべる</Title></Pop>
      <Pop d={4}><Sheets wrong={BAD.wrong} from={at(0.06)} to={at(0.4)} /></Pop>
      <Note>1 マスが 10 枚。赤は、別の 人と つながった 申込書が 入っている マス</Note>
      <Row gap={50}>
        <Pop d={at(0.2)}><Count label="正しく つながった" v={BAD.right} color={GREEN} /></Pop>
        <Pop d={at(0.42)}><Count label="別の 人と つながった" v={BAD.wrongCount} color={C.red} /></Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={48} color={C.gold}>少し 試しただけでは、気づかない。エラーも 出ない</Title></Pop>
    </Center>
  );
};

const Mhlw = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={52} color={C.gold}>健康保険証と マイナンバーの ひも付け</Title></Pop>
      <Pop d={at(0.2)}><Title size={40} color={C.dim}>2021 年 10 月 〜 2023 年 5 月 22 日</Title></Pop>
      <Row gap={60}>
        <Pop d={at(0.42)}><Card color={C.red} style={box(740)}><Title size={38} color={C.dim}>別の 人の 番号が 登録された</Title><Title size={120} color={C.red}>7,372 <span style={{ fontSize: 50 }}>件</span></Title></Card></Pop>
        <Pop d={at(0.7)}><Card color={C.fire} style={box(740)}><Title size={38} color={C.dim}>うち、薬などの 情報が 見られた</Title><Title size={120} color={C.fire}>10 <span style={{ fontSize: 50 }}>件</span></Title></Card></Pop>
      </Row>
      <Note>厚生労働省「オンライン資格確認等システムへの 登録データに 係る 全保険者による 点検結果」から</Note>
    </Center>
  );
};
const Cause = () => {
  const at = useAt();
  const item = (icon: string, t: string, d: number) => <Pop d={d}><Card color={GREEN} style={{ ...box(370), padding: '22px 10px' }}><Title size={64}>{icon}</Title><Title size={42}>{t}</Title></Card></Pop>;
  return (
    <Center gap={34}>
      <Pop><Title size={48}>番号が 書かれていない ときの <span style={{ color: GREEN }}>決まり</span></Title></Pop>
      <Row gap={26}>{item('📛', '氏名', at(0.22))}{item('🎂', '生年月日', at(0.29))}{item('🚻', '性別', at(0.38))}{item('🏠', '住所', at(0.43))}</Row>
      <Pop d={at(0.54)}><Title size={50} color={GREEN}>4 つ 全部が 合う ときだけ、登録する</Title></Pop>
      <Pop d={at(0.8)}><Title size={54} color={C.red}>→ 守られていなかった</Title></Pop>
      <Note>障害者手帳でも、カナ氏名と 生年月日だけで 探し、同姓同名の 他人と つながった 例（2023 年 6 月の 政府の 資料）</Note>
    </Center>
  );
};
const Cve = () => (
  <>
    <div style={{ position: 'absolute', top: 80, left: 0, right: 0 }}><Title size={46} color={C.gold}>CVE-2020-5425　Single Sign-On for VMware Tanzu</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>同じ ユーザー名の 2 人が 同時に 入ると、取り違える（CWE-287）</Title></div>
    <CvssCard score="7.9" sev="High" at={useAt()} chips={[['AC:H', '条件が そろったとき'], ['PR:L', 'ログインは 要る'], ['I:H', '勝手に 変えられる']]} />
    <div style={{ position: 'absolute', bottom: 285, left: 0, right: 0 }}><Note>名前は 同じでも、「どこから 入った 人か」が 違う。1.11.3・1.12.4・1.13.1 で 修正</Note></div>
  </>
);

const J3 = () => {
  const at = useAt();
  return (
    <Center gap={22}>
      <Pop><Title size={50}>色・サイズ・メーカー・ポケットの 中身</Title></Pop>
      <Pop d={4}><Coats brand={at(0.26)} pocketAt={{ 12: at(0.36), 14: at(0.36) }} hot={{ 14: [at(0.5), GREEN, '全部 合うのは 1 着'] }} /></Pop>
      <Caps items={[[at(0.48), '全部 合って、1 着だけなら 渡す', GREEN], [at(0.72), '迷ったら 渡さない。本人に もっと 聞く', C.gold]]} />
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [9, 10], at: at(0.14) }, { lines: [12, 13], at: at(0.5) }]} fontSize={31} width={1720} />
      <Caps items={[[at(0.15), '9・10　性別と 住所も くらべる', GREEN], [at(0.51), '12　ちょうど 1 人で なければ、つながない', C.gold], [at(0.8), '13　本人に、番号を 聞く', GREEN]]} />
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={46}>もう 一度、申込書 {n(REC.forms)} 枚</Title></Pop>
      <Row gap={34}>
        <Pop d={at(0.12)}><Count label="正しく つながった" v={OK.right} color={GREEN} /></Pop>
        <Pop d={at(0.26)}><Count label="別の 人と つながった" v={OK.wrongCount} color={GREEN} /></Pop>
        <Pop d={at(0.42)}><Count label="つながず、本人に 聞く" v={OK.asked} color={C.gold} /></Pop>
      </Row>
      <Pop d={at(0.78)}><Hospital p={OK.hanako} w={860} /></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><Title size={64}>名前と 誕生日が 同じでも、<br /><span style={{ color: C.red }}>同じ 人とは 限らない</span></Title></Pop>
      <Pop d={at(0.55)}><Title size={60} color={C.gold}>番号で 確かめる。迷ったら、つながない</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-1023', 'くらべる 項目が 足りない'], ['ASVS V2.2.3', '関係する 項目の 組み合わせを 確かめる'], ['ASVS V8.2.2', 'データは、権限の ある 本人にだけ']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(620, 110), padding: '24px 30px' };
  return (
    <Center gap={30}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={46}>くらべる 項目に、<span style={{ color: C.gold }}>性別だけ</span>を 足す</Title></Row>
      <Row gap={50}>
        <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.16) }]} fontSize={30} width={1000} /></Pop>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center' }}>
          <Pop d={at(0.52)}><Title size={44}>別の 人と つながる<br />{BAD.wrongCount} 人は、どうなる？</Title></Pop>
          <Pop d={at(0.72)}><Card style={w}><Title size={46}><span style={{ color: C.gold }}>A</span>　0 人に なる</Title></Card></Pop>
          <Pop d={at(0.84)}><Card style={w}><Title size={46}><span style={{ color: C.gold }}>B</span>　{BAD.wrongCount} 人の まま</Title></Card></Pop>
        </div>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const row = (t: string, v: number, color: string, d: number) => <Pop d={d}><Card color={color} style={{ ...box(1400), display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '22px 44px' }}><Title size={42}>{t}</Title><Title size={56} color={color}>{v} 人</Title></Card></Pop>;
  return (
    <Center gap={30}>
      <Title size={64} color={C.red}>B　{HALF.wrongCount} 人の まま</Title>
      <Pop d={at(0.14)}><Title size={46} color={C.gold}>同じ 名前の 人は、性別も たいてい 同じ</Title></Pop>
      {row('名前・誕生日', BAD.wrongCount, C.red, at(0.3))}
      {row('名前・誕生日・性別', HALF.wrongCount, C.red, at(0.45))}
      {row('名前・誕生日・性別・住所（1 人だけの とき）', OK.wrongCount, GREEN, at(0.6))}
      <Note>別の 人と つながった 人数。手元で 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="札をなくしたコート" />,
  j1: J1,
  j2: J2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab130_same_birthday" />,
  code: Code,
  log: Log,
  all: All,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  mhlw: Mhlw,
  cause: Cause,
  cve: Cve,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j3: J3,
  fix: Fix,
  fixRec: FixRec,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab130_same_birthday" at={useAt()} />,
};
