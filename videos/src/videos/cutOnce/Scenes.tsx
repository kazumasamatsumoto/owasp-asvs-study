import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab114.json';

const BAD = REC.exercise;
const OK = REC.solution;
const HALF = REC.halfway;
const INK = '#222';

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number; down?: boolean }> = ({ d = 0, down }) => <Pop d={d}><Title size={down ? 56 : 80} color={C.fire}>{down ? '↓' : '→'}</Title></Pop>;
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;
const paper = { background: '#fff', borderRadius: 24, fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 18px 50px #0009', boxSizing: 'border-box' as const };

/** 1 文字ずつのタイル。cut の範囲は「切り取る字」、hot は「できてしまった字」 */
const Tiles: React.FC<{ text: string; cut?: [number, number]; hot?: [number, number]; size?: number; code?: boolean; showCut?: boolean }> = ({ text, cut, hot, size = 100, code, showCut = true }) => (
  <div style={{ display: 'flex', gap: size * 0.08 }}>
    {[...text].map((ch, i) => {
      const isCut = showCut && cut && i >= cut[0] && i < cut[1];
      const isHot = hot && i >= hot[0] && i < hot[1];
      return (
        <div key={i} style={{ width: size * (code ? 0.72 : 1), height: size * 1.15, borderRadius: size * 0.12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: code ? mono : sans, fontWeight: 900, fontSize: size * 0.72, background: isCut ? '#3f4653' : isHot ? '#fee2e2' : '#fff', color: isCut ? '#9aa4b5' : isHot ? '#b91c1c' : INK, border: `${size * 0.05}px ${isCut ? 'dashed #9aa4b5' : `solid ${isHot ? '#ef4444' : '#d6c9a8'}`}`, boxSizing: 'border-box', transform: isCut ? `translateY(${size * 0.22}px) rotate(-3deg)` : 'none' }}>{ch}</div>
      );
    })}
  </div>
);
/** ブラウザの画面。中身は記録した返事 */
const Browser: React.FC<{ name: string; body: string; bad?: boolean; w?: number }> = ({ name, body, bad, w = 1000 }) => (
  <div style={{ ...paper, width: w, overflow: 'hidden', border: `6px solid ${bad ? '#ef4444' : '#cbd5e1'}` }}>
    <div style={{ background: '#e2e8f0', padding: '14px 24px', fontFamily: mono, fontWeight: 800, fontSize: 28, whiteSpace: 'pre', fontVariantLigatures: 'none' }}>/shiryo?name=<span style={{ color: bad ? '#b91c1c' : INK }}>{name}</span></div>
    <div style={{ padding: '22px 34px', fontSize: 42, lineHeight: 1.45, whiteSpace: 'pre-line' }}>{body.trim()}</div>
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={50}>
        <Pop><Browser name={REC.names.nested} body={BAD.nested.body} bad w={980} /></Pop>
        <Pop d={at(0.14)}><Card color={C.red} style={col(600, 280)}><Title size={40}>読まれた 健診の 結果</Title><Title size={110} color={C.red}>{BAD.read.nested} 人分</Title></Card></Pop>
      </Row>
      <Pop d={at(0.58)}><Row gap={40}><Title size={48}>決め手は これ</Title><Tiles text="....//" code hot={[0, 6]} size={110} /></Row></Pop>
      <Note>手元の テスト用アプリの 記録（施設も 人も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={50}>🧹 危ない字「<Mono size={50} color={C.red}>../</Mono>」は、<span style={{ color: GREEN }}>ちゃんと 消していた</span></Title></Pop>
      <Pop d={at(0.36)}><Tiles text="....//" code cut={[2, 5]} size={120} /></Pop>
      <Go down d={at(0.56)} />
      <Pop d={at(0.6)}><Row gap={40}><Tiles text="../" code hot={[0, 3]} size={120} /><Title size={46} color={C.red}>また できた</Title></Row></Pop>
      <Pop d={at(0.82)}><Sticker>CWE-182</Sticker></Pop>
    </Center>
  );
};

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={52}>⛩️ 掲示板の 係　✂️</Title></Pop>
      <Pop d={at(0.32)}><Tiles text="あくまがくるよ" cut={[0, 3]} size={130} showCut /></Pop>
      <Go down d={at(0.66)} />
      <Pop d={at(0.7)}><Row gap={40}><Tiles text="がくるよ" size={130} /><Title size={44} color={C.dim}>残りを つなげて 貼る</Title></Row></Pop>
      <Pop d={at(0.42)}><Title size={46}>「あくま」と あれば、<span style={{ color: C.gold }}>切り取る</span></Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Row gap={36}><Title size={44} color={C.dim}>届いた 紙</Title><Tiles text="ああくまくま" size={120} /></Row></Pop>
      <Go down d={at(0.3)} />
      <Pop d={at(0.33)}><Row gap={36}><Title size={44} color={C.dim}>✂️ 切り取る</Title><Tiles text="ああくまくま" cut={[1, 4]} size={120} /></Row></Pop>
      <Go down d={at(0.62)} />
      <Pop d={at(0.76)}><Row gap={36}><Title size={44} color={C.dim}>つなげると</Title><Tiles text="あくま" hot={[0, 3]} size={150} /></Row></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Row gap={50}><Tiles text="あくま" size={130} /><Title size={80} color={C.fire}>＝</Title><Tiles text="../" code hot={[0, 3]} size={150} /></Row></Pop>
      <Pop d={at(0.32)}><Card color={C.gold} style={box(1100)}><Title size={50}>📁 「1 つ上の フォルダへ」という 意味</Title></Card></Pop>
      <Pop d={at(0.7)}><Title size={64} color={C.red}>CWE-182</Title></Pop>
      <Pop d={at(0.74)}><Title size={36} color={C.dim}>消したり 詰めたり した後の 値が、危ない 値に なる</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.22) }, { lines: [10], at: at(0.46) }]} fontSize={32} width={1500} />
      <Pop d={at(0.25)}><Title size={36} color={C.gold}>5　危ない字「../」を、消す</Title></Pop>
      <Pop d={at(0.5)}><Title size={36} color={C.gold}>10　残った 名前の ファイルを、開く</Title></Pop>
      <Pop d={at(0.76)}><Title size={36} color={C.red}>消した後の 字は、だれも 見ていない</Title></Pop>
    </Center>
  );
};
/** 送った名前 → 消した後 → 画面 */
const Trace: React.FC<{ sent: string; cut: [number, number]; after: string; hot?: number; at: (x: number) => number; t: [number, number] }> = ({ sent, cut, after, hot, at, t }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
    <Row gap={30}><div style={{ width: 210 }}><Title size={36} color={C.dim}>送った 名前</Title></div><div style={{ width: 1400, display: 'flex' }}><Tiles text={sent} code cut={cut} size={78} /></div></Row>
    <Go down d={at(t[0])} />
    <Pop d={at(t[1])}><Row gap={30}><div style={{ width: 210 }}><Title size={36} color={C.dim}>消した 後</Title></div><div style={{ width: 1400, display: 'flex' }}><Tiles text={after} code hot={hot ? [0, hot] : undefined} size={78} /></div></Row></Pop>
  </div>
);
const Self = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Trace sent={REC.names.plain} cut={[0, 3]} after={BAD.cleaned.plain} at={at} t={[0.36, 0.4]} />
      <Pop d={at(0.56)}><Browser name={REC.names.plain} body={BAD.plain.body} w={1000} /></Pop>
      <Pop d={at(0.76)}><Title size={44} color={GREEN}>ここまでは、防げている</Title></Pop>
    </Center>
  );
};
const Forged = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Trace sent={REC.names.nested} cut={[2, 5]} after={BAD.cleaned.nested} hot={3} at={at} t={[0.34, 0.42]} />
      <Pop d={at(0.76)}><Browser name={REC.names.nested} body={BAD.nested.body} bad w={1060} /></Pop>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={48}>受診番号を、順に 変えるだけ</Title></Pop>
      <Pop d={at(0.08)}><Card style={{ padding: '24px 50px' }}>
        {['0001', '0002', '0003'].map((n) => <div key={n}><Mono size={40}>....//kekka/<span style={{ color: C.gold }}>{n}</span>.txt</Mono></div>)}
        <Title size={36} color={C.dim}>⋮</Title>
        <div><Mono size={40}>....//kekka/<span style={{ color: C.gold }}>0260</span>.txt</Mono></div>
      </Card></Pop>
      <Pop d={at(0.38)}><Title size={72} color={C.red}>{BAD.read.nested} 人分が、全部 読めた</Title></Pop>
      <Pop d={at(0.72)}><Title size={40} color={C.dim}>本人は、何も 押していない</Title></Pop>
    </Center>
  );
};

const Cuberite = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50} color={C.gold}>CVE-2019-15516（2019 年 8 月 NVD に 登録）</Title>
      <Pop d={at(0.04)}><Card color={C.fire} style={box(1500)}><Title size={54}>🎮 Cuberite</Title><div style={{ height: 8 }} /><Title size={36} color={C.dim}>Minecraft 用の ゲームサーバー（2019-06-11 より 前の 版）</Title></Card></Pop>
      <Row gap={30}>
        <Pop d={at(0.36)}><Card color={C.gold} style={col(700, 220)}><Title size={40}>管理画面の 対策は</Title><Title size={42} color={C.gold}>「../」を 1 つ 消すだけ</Title></Card></Pop>
        <Go d={at(0.68)} />
        <Pop d={at(0.7)}><Card color={C.red} style={col(660, 220)}><Mono size={64} color={C.red}>....//</Mono><Title size={40}>で 抜けられた</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Cvss = () => <CvssCard score="7.5" sev="High" source="NVD CVSS 3.0" at={useAt()} chips={[['PR:N', 'ログインは いらない'], ['UI:N', '人が 押すのを 待たない'], ['C:H', '中身を 大きく 読まれる']]} />;
const Fuxa = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={50} color={C.gold}>CVE-2026-25951（2026 年 2 月 NVD に 登録）</Title>
      <Row gap={36}>
        <Pop d={at(0.14)}><Card color={C.fire} style={col(700, 320)}><Title size={90}>🏭</Title><Title size={48}>FUXA（1.2.11 より 前）</Title><Title size={34} color={C.dim}>工場の 機械を 見張る 画面を 作る</Title></Card></Pop>
        <Go d={at(0.5)} />
        <Pop d={at(0.54)}><Card color={C.red} style={col(740, 320)}><Mono size={64} color={C.red}>....//</Mono><Title size={42}>サーバーに ファイルを 書けた</Title><Title size={34} color={C.dim}>管理者の 権限が 必要</Title></Card></Pop>
      </Row>
      <Pop d={at(0.82)}><Title size={46}>CVSS <span style={{ color: C.fire }}>7.2 High</span>（NVD CVSS 3.1）</Title></Pop>
      <Note>どちらも、CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Note>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop><Title size={56}>✂️ 切って 直すのは、<span style={{ color: C.red }}>やめる</span></Title></Pop>
      <Row gap={40}>
        <Pop d={at(0.32)}><Card color={C.gold} style={col(700, 280)}><Title size={80}>👀</Title><Title size={44}>貼った後の 姿を、先に 見る</Title></Card></Pop>
        <Go d={at(0.64)} />
        <Pop d={at(0.68)}><Card color={GREEN} style={col(700, 280)}><Title size={80}>🙅</Title><Title size={44} color={GREEN}>だめなら、紙ごと 返す</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.14) }, { lines: [8, 9], at: at(0.52) }]} fontSize={34} width={1700} />
      <Pop d={at(0.18)}><Title size={42} color={GREEN}>7　「../」も 含めて たどった、本当の 行き先</Title></Pop>
      <Pop d={at(0.56)}><Title size={42} color={GREEN}>8　資料の フォルダでなければ、断る</Title></Pop>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.04)}><Row gap={40}><Browser name={REC.names.nested} body={OK.nested.body} w={980} /><Card color={GREEN} style={col(480, 200)}><Title size={34} color={C.dim}>読まれた 結果</Title><Title size={84} color={GREEN}>{OK.read.nested} 人</Title></Card></Row></Pop>
      <Pop d={at(0.54)}><Row gap={40}><Browser name={REC.names.normal} body={OK.normal.body} w={980} /><Card color={GREEN} style={col(480, 200)}><Title size={40}>普通の 資料</Title><Title size={44} color={GREEN}>✅ これまでどおり</Title></Card></Row></Pop>
      <Note>直した コードで、同じ 名前を 送った 記録（直す 前は {BAD.read.nested} 人）</Note>
    </Center>
  );
};
const Check = () => {
  const at = useAt();
  return (
    <Center gap={22}>
      <CodePanel snippet={K.CHECK} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.2) }, { lines: [8], at: at(0.5) }]} fontSize={28} width={1500} />
      <Pop d={at(0.54)}><Card color={C.red} style={{ ...box(1500), padding: '18px 30px' }}>
        <Title size={38}>「<Mono size={36}>{'<script>'}</Mono>」を 1 回 消す 関数　→　<span style={{ color: C.red }}>{REC.tricks['<script>'].length} 通りで 抜けられた</span></Title>
        <div style={{ height: 10 }} />
        <Mono size={32} color={C.gold}>{`${REC.tricks['<script>'][3]}   ${REC.tricks['<script>'][1]}   …`}</Mono>
      </Card></Pop>
      <Note>点検の 道具（clean_check.py）を 動かした 記録</Note>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><div><Title size={56}>危ない字は、消すと</Title><Title size={84} color={C.red}>また できることが ある</Title></div></Pop>
      <Pop d={at(0.48)}><Title size={60}>最後の 形を 確かめて、<span style={{ color: GREEN }}>断る</span></Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-182', '消した後の 値が、危ない 値に なる'], ['OWASP Top 10:2025 A01', 'アクセス制御の 不備（CWE-22 として）'], ['ASVS V5.3.2', '送られた 名前で、パスを 作らない']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(620, 100), padding: '18px 30px' };
  return (
    <Center gap={36}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={50}>消す 回数を、2 回に 増やした</Title></Row>
      <Pop d={at(0.08)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [5, 6], at: at(0.16) }]} fontSize={36} width={1400} /></Pop>
      <Pop d={at(0.42)}><Title size={46}>{REC.people} 人分の 結果は、守れる？</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.7)}><Card style={w}><Title size={46}><span style={{ color: C.gold }}>A</span>　守れる</Title></Card></Pop>
        <Pop d={at(0.84)}><Card style={w}><Title size={46}><span style={{ color: C.gold }}>B</span>　守れない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const row = (t: string, el: React.ReactNode, d: number) => <Pop d={d}><Row gap={30}><div style={{ width: 300 }}><Title size={38} color={C.dim}>{t}</Title></div><div style={{ width: 760, display: 'flex' }}>{el}</div></Row></Pop>;
  return (
    <Center gap={36}>
      <Title size={58} color={C.red}>B　守れない</Title>
      {row('3 重に はさむ', <Tiles text="......///" code cut={[4, 7]} size={84} />, at(0.12))}
      {row('1 回 消した 後', <Tiles text="....//" code cut={[2, 5]} size={84} />, at(0.3))}
      {row('2 回 消した 後', <Tiles text="../" code hot={[0, 3]} size={84} />, at(0.44))}
      <Pop d={at(0.76)}><Title size={54}>読まれた 結果　<span style={{ color: C.red }}>{HALF.read.triple} 人分</span></Title></Pop>
      <Note>惜しい 直し方（halfway.py）を 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="はさみの係" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab114_cut_once" />,
  code: Code,
  self: Self,
  forged: Forged,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  cuberite: Cuberite,
  cvss: Cvss,
  fuxa: Fuxa,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st3: St3,
  fix: Fix,
  fixRec: FixRec,
  check: Check,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab114_cut_once" at={useAt()} />,
};
