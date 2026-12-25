import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab88.json';

type Got = { headers: Record<string, string>; status: number; body: string[] | string; count: number };
const EX = REC.exercise as unknown as Record<string, Got>;
const SO = REC.solution as unknown as Record<string, Got>;
const QUIZ = REC.quiz as unknown as Got;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const Col: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 28 }) => <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap }}>{children}</div>;

/** 送ったリクエスト（記録の headers をそのまま出す） */
const Req: React.FC<{ v: Got; d?: number; width?: number }> = ({ v, d = 0, width = 780 }) => {
  const extra = Object.entries(v.headers);
  return (
    <Card style={{ width, boxSizing: 'border-box', padding: '22px 34px' }}>
      <Label>送った リクエスト（記録）</Label>
      <Mono size={38}>GET /staff/guests</Mono>
      {extra.map(([k, x]) => <Pop key={k} d={d} style={{ marginTop: 14, background: `${C.red}33`, borderLeft: `8px solid ${C.red}`, padding: '10px 16px' }}><Mono size={x.length > 8 ? 30 : 38} color={C.gold}>{k}: {x}</Mono></Pop>)}
      <div style={{ marginTop: 14 }}><Title size={34} color={C.dim}>🔑 ログイン：なし</Title></div>
    </Card>
  );
};

/** 返ってきた画面（記録の status・body・count をそのまま出す） */
const Page: React.FC<{ v: Got; width?: number }> = ({ v, width = 860 }) => {
  const open = Array.isArray(v.body);
  return (
    <div style={{ width, boxSizing: 'border-box', background: '#fff', borderRadius: 22, overflow: 'hidden', fontFamily: sans, fontWeight: 900, color: '#222', boxShadow: '0 24px 60px #0008' }}>
      <div style={{ background: '#1d3557', color: '#fff', fontSize: 32, padding: '12px 28px', display: 'flex', justifyContent: 'space-between' }}><span>♨️ 雪見の宿</span><span style={{ fontFamily: mono }}>{v.status}</span></div>
      <div style={{ padding: '22px 28px 26px' }}>
        {open ? (
          <>
            <div style={{ fontSize: 40, color: '#c1121f', marginBottom: 12 }}>📒 予約の一覧　{v.count} 組</div>
            {(v.body as string[]).map((b) => <div key={b} style={{ fontSize: 34, padding: '8px 0', borderTop: '2px solid #ddd', whiteSpace: 'nowrap' }}>{b}</div>)}
            <div style={{ fontSize: 30, color: '#777', borderTop: '2px solid #ddd', paddingTop: 8 }}>… ほか {v.count - v.body.length} 組</div>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: 44, marginBottom: 20 }}>🔒 ログインの 画面へ</div>
            <div style={{ fontFamily: mono, fontSize: 40, color: '#1d3557' }}>→ {v.body}</div>
          </div>
        )}
      </div>
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Row gap={50}>
        <Req v={EX.attack} d={at(0.08)} />
        <Pop d={at(0.34)}><Page v={EX.attack} /></Pop>
      </Row>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（旅館も お客さんも 架空）</Title>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Sticker>事件編</Sticker>
      <Title size={130}>Next.js</Title>
      <Pop d={at(0.6)}><Mono size={64} color={C.gold}>CVE-2025-29927</Mono></Pop>
    </Center>
  );
};

const box = (color: string, w = 420): React.CSSProperties => ({ width: w, height: 250, boxSizing: 'border-box', textAlign: 'center', borderColor: color, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '16px 20px' });
const Big = ({ children, color = C.fire }: { children: React.ReactNode; color?: string }) => <div style={{ fontSize: 80, color, fontWeight: 900, fontFamily: sans }}>{children}</div>;

const Soft = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={56}>Next.js ＝ Web サイトを 作る <span style={{ color: C.gold }}>土台</span></Title>
      <Row>
        <Card style={box(C.line)}><Title size={80}>👤</Title><Title size={42}>見る人</Title></Card>
        <Big>→</Big>
        <Pop d={at(0.42)}><Card style={box(C.fire, 480)}><Title size={80}>👮</Title><Title size={42} color={C.fire}>ミドルウェア（係）</Title></Card></Pop>
        <Big>→</Big>
        <Card style={box(C.line)}><Title size={80}>📄</Title><Title size={42}>ページ</Title></Card>
      </Row>
      <Pop d={at(0.7)}><Title size={50}>係が ログインを 確かめる</Title></Pop>
    </Center>
  );
};
const EventScene = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={60} color={C.gold}>2025 年 3 月 21 日 公開</Title>
      <Row>
        <Card style={box(C.red)}><Title size={80}>👤 🏷️</Title><Title size={42} color={C.red}>ヘッダを 1 つ</Title></Card>
        <Big color={C.red}>→</Big>
        <Pop d={at(0.7)} style={{ opacity: 0.65 }}><Card style={box(C.line, 480)}><Title size={80}>👮</Title><Title size={42} color={C.dim}>係は 飛ばされる</Title></Card></Pop>
        <Big color={C.red}>→</Big>
        <Card style={box(C.red)}><Title size={80}>📄</Title><Title size={42} color={C.red}>そのまま ページ</Title></Card>
      </Row>
    </Center>
  );
};
const Cvss = () => <CvssCard score="9.1" sev="Critical" at={useAt()} chips={[['Next.js', 'CVE-2025-29927'], ['CISA KEV', '2026-12-16 追加'], ['CWE-863', '誤った 認可']]} />;

/** 胸に貼るシール */
const Seal: React.FC<{ s?: string; bg?: string; size?: number }> = ({ s = '', bg = '#e63946', size = 110 }) => (
  <div style={{ width: size, height: size, borderRadius: '50%', background: bg, border: '6px solid #fff', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.55 }}>{s}</div>
);
/** 楽屋口 */
const Door: React.FC<{ name?: string }> = ({ name = '楽屋口' }) => (
  <div style={{ width: 260, height: 360, background: '#6b4226', border: '12px solid #3e2413', borderRadius: '16px 16px 0 0', boxSizing: 'border-box', textAlign: 'center', paddingTop: 34, position: 'relative' }}>
    <span style={{ background: '#f6f1e3', color: '#222', fontFamily: sans, fontWeight: 900, fontSize: 38, padding: '6px 18px', borderRadius: 8 }}>{name}</span>
    <div style={{ position: 'absolute', right: 22, top: 180, width: 28, height: 28, borderRadius: 14, background: C.gold }} />
  </div>
);
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={100}>
        <Pop d={at(0.5)}><Actor icon="🧑‍🎤" name="名札 ⭕" /></Pop>
        <Actor icon="👮" name="係" />
        <Door />
      </Row>
      <Title size={52}>🎍 年越しライブ　<span style={{ color: GREEN }}>スタッフだけ 通す</span></Title>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={90}>
        <Actor icon="👮" name="係も 中に 入る" />
        <Pop d={at(0.24)}><Title size={50} color={C.dim}>毎回 自分を 調べる？<br />🔁 終わらない</Title></Pop>
        <Door />
      </Row>
      <Pop d={at(0.62)}><Card color={C.red}><Row gap={30}><Seal /><Title size={54}>赤い シールの 人は 調べない</Title></Row></Card></Pop>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={80}>
        <Col gap={14}><Actor icon="👨" name="太郎さん" size={130} /><Pop d={at(0.3)}><Seal /></Pop></Col>
        <Pop d={at(0.3)}><Title size={44} color={C.dim}>お店で 買った<br />同じ シール</Title></Pop>
        <Pop d={at(0.62)}><Actor icon="👮" name="「どうぞ」" /></Pop>
        <Door />
      </Row>
      <Pop d={at(0.75)}><Title size={56} color={C.red}>何も 聞かずに 通した</Title></Pop>
    </Center>
  );
};

const code = (snippet: typeof K.CODE, fontSize: number, ...steps: [number[], number][]) => () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={snippet} maxLines={13} steps={[{ lines: [], at: 0 }, ...steps.map(([lines, d]) => ({ lines, at: at(d) }))]} fontSize={fontSize} width={1720} />
    </Center>
  );
};
const Code = code(K.CODE, 36, [[3], 0.3], [[9], 0.62]);
const Fix = code(K.FIX, 33, [[4], 0.16], [[11], 0.52], [[12], 0.82]);
const Fix2 = code(K.FIX2, 40, [[21], 0.1], [[22], 0.62]);

const Run: React.FC<{ v: Got; who: string; color: string; a: number; b: number; note?: string }> = ({ v, who, color, a, b, note }) => {
  const at = useAt();
  return (
    <Center gap={32}>
      <Title size={48} color={color}>{who}</Title>
      <Row gap={50}>
        <Req v={v} d={at(a)} />
        <Pop d={at(b)}><Page v={v} /></Pop>
      </Row>
      {note ? <Pop d={at(b + 0.15)}><Title size={50} color={color}>{note}</Title></Pop> : null}
    </Center>
  );
};
const Normal = () => <Run v={EX.plain} who="ふつうに 開く" color={GREEN} a={0} b={0.5} note="👮 係が 止めた" />;
const Attack = () => <Run v={EX.attack} who="1 行 足して 開く" color={C.red} a={0.12} b={0.46} />;
const FixRec = () => <Run v={SO.attack} who="直した後（記録）　同じ 1 行を 足して 開く" color={GREEN} a={0.1} b={0.42} note={`見えた 予約 ${SO.attack.count} 組`} />;

const Why = () => {
  const at = useAt();
  const one = (who: string, d: number) => <Pop d={d}><Card color={C.fire} style={{ width: 760, boxSizing: 'border-box', textAlign: 'center' }}><Title size={46}>{who}</Title><div style={{ height: 16 }} /><Mono size={42} color={C.gold}>x-gate-passed: yes</Mono></Card></Pop>;
  return (
    <Center gap={50}>
      <Title size={56}>ヘッダは <span style={{ color: C.red }}>送る人が 好きに 書ける</span></Title>
      <Row gap={50}>{one('👮 中の 係が 付けた 印', at(0.3))}{one('👨 外の人が 付けた 印', at(0.52))}</Row>
      <Pop d={at(0.74)}><Title size={60} color={C.red}>見分けが つかない</Title></Pop>
    </Center>
  );
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={60}>
        <Card color={GREEN} style={{ width: 760, height: 430, boxSizing: 'border-box', textAlign: 'center' }}>
          <Title size={44}>🌅 今朝の くじ引き</Title>
          <div style={{ height: 30 }} />
          <Row gap={50}><Seal s="🦊" bg="#f6f1e3" size={170} /><Pop d={at(0.36)}><Title size={42} color={GREEN}>知っているのは<br />👮 係だけ</Title></Pop></Row>
        </Card>
        <Pop d={at(0.6)}><Card color={GREEN} style={{ width: 760, height: 430, boxSizing: 'border-box', textAlign: 'center' }}><Row gap={50}><Door name="楽屋" /><Title size={44} color={GREEN}>ドアでも<br />もう一度<br />📛 名札</Title></Row></Card></Pop>
      </Row>
    </Center>
  );
};

const Real = () => {
  const at = useAt();
  const w = { width: 1400, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={36}>
      <Card color={GREEN} style={w}><Label>Next.js の 修正版</Label><Title size={52} color={GREEN}>🎲 起動するたびに 作る 乱数で 確かめる</Title></Card>
      <Pop d={at(0.46)}><Title size={46}>自分の サーバーで 動かしているなら 更新</Title></Pop>
      <Row gap={26}>{['12.3.5', '13.5.9', '14.2.25', '15.2.3'].map((x, i) => <Pop key={x} d={at(0.56 + i * 0.05)}><Card color={C.gold} style={{ width: 330, boxSizing: 'border-box', textAlign: 'center' }}><Mono size={52} color={C.gold}>{x}</Mono></Card></Pop>)}</Row>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  const w = { width: 1560, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={40}>
      <Card color={C.fire} style={w}><Label>すぐ 更新できないとき</Label><Title size={48}>🚪 手前の サーバーで 取り除く</Title><div style={{ height: 12 }} /><Mono size={42} color={C.gold}>x-middleware-subrequest</Mono></Card>
      <Pop d={at(0.62)}><Card color={GREEN} style={w}><Label>開発元の 振り返り（2025 年 3 月）</Label><Title size={48} color={GREEN}>ミドルウェアだけで 守るのは 勧めない</Title></Card></Pop>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.08)}><Title size={56}>「確認済み」の 印は 外の人にも 付けられる</Title></Pop>
      <Pop d={at(0.42)}><Title size={66} color={C.red}>外から 来た 印は 信じない</Title></Pop>
      <Pop d={at(0.66)}><Title size={66} color={GREEN}>大事な ページは そのページでも 確かめる</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CVE-2025-29927 / CWE-863', '誤った 認可'], ['OWASP Top 10:2025 A01', 'アクセス制御の 不備'], ['ASVS V4.1.3', '内部用の ヘッダを 上書きさせない'], ['ASVS V8.3.1', '信頼できる 場所で 確かめる']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { width: 700, height: 150, boxSizing: 'border-box' as const, textAlign: 'center' as const, padding: '18px 30px' };
  return (
    <Center gap={40}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>印を 長い 決まった文字に 変えたら？</Title></Row>
      <Pop d={at(0.18)}><Card color={C.fire} style={{ width: 1440, boxSizing: 'border-box', textAlign: 'center' }}><Mono size={46} color={C.gold}>{`MARK = "${QUIZ.headers['x-gate-passed']}"`}</Mono><Title size={38}>📖 コードは だれでも 読める</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.76)}><Card style={w}><Label>A</Label><Title size={44}>止まる</Title></Card></Pop>
        <Pop d={at(0.86)}><Card style={w}><Label>B</Label><Title size={44}>止まらない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Title size={60} color={GREEN}>B　止まらない</Title>
      <Row gap={50}><Req v={QUIZ} d={at(0.12)} /><Pop d={at(0.38)}><Page v={QUIZ} /></Pop></Row>
      <Pop d={at(0.66)}><Title size={46}>長さより <span style={{ color: C.gold }}>毎回 変わって 外に 出ない</span></Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="何が起きたか" />,
  soft: Soft,
  event: EventScene,
  cvss: Cvss,
  ch2: () => <ChapterCard no="2" title="年越しライブの楽屋口" />,
  st1: St1,
  st2: St2,
  st3: St3,
  ch3: () => <ChapterCard no="3" title="手元で再現する" sub="labs/lab88_internal_header" />,
  code: Code,
  normal: Normal,
  attack: Attack,
  why: Why,
  ch4: () => <ChapterCard no="4" title="どう直されたか" />,
  st4: St4,
  fix: Fix,
  fix2: Fix2,
  fixRec: FixRec,
  real: Real,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab88_internal_header" at={useAt()} />,
};
