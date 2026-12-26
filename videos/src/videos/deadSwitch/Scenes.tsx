import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab147.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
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

/** スマホの設定の画面。スイッチは on フレームでオンの絵に変わり、said フレームで返事が出る */
const Phone: React.FC<{ on: number; said: number; msg?: string; w?: number }> = ({ on, said, msg = BAD.message, w = 620 }) => {
  const f = useCurrentFrame();
  const v = ramp(f, on, 8);
  return (
    <div style={{ width: w, height: 470, background: '#fff', borderRadius: 36, overflow: 'hidden', boxShadow: '0 24px 60px #0008', display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: '#c77800', padding: '14px 0' }}><Title size={34} color="#fff">🌻 ひまわりポイント　設定</Title></div>
      <div style={{ flex: 1, ...col, gap: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
          <Title size={46} color="#222">二段階認証</Title>
          <Toggle v={v} />
        </div>
        <div style={{ height: 90, opacity: f >= said ? 1 : 0 }}><div style={{ background: '#e4f7ea', borderRadius: 18, padding: '14px 40px' }}><Title size={46} color="#0b7a3b">{msg}</Title></div></div>
      </div>
    </div>
  );
};
const Toggle: React.FC<{ v: number; h?: number }> = ({ v, h = 84 }) => (
  <div style={{ width: h * 1.9, height: h, borderRadius: h, background: v > 0.5 ? '#22b455' : '#b9c0cf', position: 'relative' }}>
    <div style={{ position: 'absolute', top: h * 0.1, left: h * (0.1 + 0.9 * v), width: h * 0.8, height: h * 0.8, borderRadius: h, background: '#fff' }} />
  </div>
);
const Big: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 150 }) => <div style={{ fontSize: size, lineHeight: 1.1, textAlign: 'center' }}>{children}</div>;

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Caps size={56} items={[[0, '二段階認証を オンにした', C.text], [at(0.52), 'パスワードだけで 入られた', C.red]]} />
      <Row gap={50}>
        <Pop><Phone on={at(0.1)} said={at(0.28)} /></Pop>
        <Pop d={at(0.54)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.56)}><Card color={C.red} style={{ ...box(720, 470), ...col, gap: 22 }}><Big size={110}>🕵️</Big><Title size={42} color={C.dim}>確認コードは 入れていない</Title><Pop d={at(0.78)}><Title size={58} color={C.red}>{BAD.passwordOnly}</Title></Pop></Card></Pop>
      </Row>
      <Note>手元の テスト用サイトの 記録を 絵にしたもの（お店も 会員も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.round(ramp(f, at(0.6), 50) * BAD.enteredPasswordOnly);
  return (
    <Center gap={44}>
      <Row gap={60}>
        <Pop><Card color={C.gold} style={{ ...box(760, 480), ...col, gap: 24 }}><Title size={46} color={C.dim}>👩 花子さんの 残り</Title><Title size={130} color={C.gold}>{REC.hanakoPoints.toLocaleString('en-US')}</Title><Title size={46}>ポイント</Title></Card></Pop>
        <Pop d={at(0.38)}><Card color={C.red} style={{ ...box(860, 480), ...col, gap: 24 }}><Title size={46} color={C.dim}>パスワードだけで 入れた 人</Title><Title size={130} color={C.red}>{n} 人</Title><Title size={46}>オンにした {REC.turnedOn} 人の うち</Title></Card></Pop>
      </Row>
      <Note>会員 {REC.members.toLocaleString('en-US')} 人の うち、{REC.turnedOn} 人が 二段階認証を オンにしている</Note>
    </Center>
  );
};

/** 壁のスイッチ。ランプは lit の時に光る */
const Wall: React.FC<{ lit: boolean }> = ({ lit }) => (
  <div style={{ width: 520, height: 480, background: '#efe6d3', borderRadius: 24, boxShadow: '0 24px 60px #0008', ...col, gap: 30 }}>
    <Title size={42} color="#5a4a2a">玄関の 鍵を 2 つにする</Title>
    <div style={{ width: 170, height: 210, background: '#fff', borderRadius: 20, border: '5px solid #c9bb9b', boxSizing: 'border-box', ...col }}><div style={{ width: 90, height: 130, borderRadius: 12, background: lit ? '#d7dce6' : '#eef0f5', boxShadow: lit ? 'inset 0 10px 14px #0005' : 'inset 0 -10px 14px #0003' }} /></div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}><div style={{ width: 54, height: 54, borderRadius: 54, background: lit ? '#22c55e' : '#8d8f95', boxShadow: lit ? '0 0 40px 12px #22c55eaa' : 'none' }} /><Title size={36} color="#5a4a2a">ランプ</Title></div>
  </div>
);
/** 玄関のドア。鍵が 2 つ付いている。second は 2 つ目がかかっているか */
const Door: React.FC<{ second: boolean; open?: boolean }> = ({ second, open }) => {
  const lock = (t: string, on: boolean) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, background: '#0006', borderRadius: 16, padding: '16px 10px', width: 410, boxSizing: 'border-box' }}><Title size={36}>{t}</Title><Title size={36} color={on ? GREEN : '#ff8fa3'}>{on ? '🔒 閉じてる' : '🔓 開いてる'}</Title></div>;
  return (
    <div style={{ width: 460, height: 480, background: open ? '#5a3a20' : '#8a5a30', border: `8px solid ${open ? C.red : '#5e3b1d'}`, boxSizing: 'border-box', borderRadius: 14, boxShadow: '0 24px 60px #0008', ...col, gap: 34 }}>
      <Title size={40} color="#ffe9c9">🚪 玄関</Title>
      {lock('1 つ目', !open)}
      {lock('2 つ目', second)}
    </div>
  );
};
const J1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={36}>
      <Caps items={[[0, '🏠 新しい 家の 壁に、スイッチが ある', C.gold], [at(0.52), '押すと、緑の ランプが 光る', GREEN]]} />
      <Row gap={90}>
        <Pop><Wall lit={f >= at(0.52)} /></Pop>
        <Pop d={at(0.74)}><Big>👩‍🦰</Big><Title size={52} color={GREEN}>「これで 安心」</Title></Pop>
      </Row>
    </Center>
  );
};
const J2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Caps items={[[0, '壁の 裏を 見ると……', C.gold], [at(0.24), '線が、ない', C.red], [at(0.76), '光ったのは、ランプだけ', C.red]]} />
      <Row gap={30}>
        <Wall lit />
        <Pop d={at(0.22)} style={{ width: 420, textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ width: 120, height: 14, borderRadius: 8, background: C.gold }} />
            <Title size={90} color={C.red}>✕</Title>
            <div style={{ width: 120, height: 14, borderRadius: 8, background: C.gold }} />
          </div>
          <Title size={42} color={C.red}>つながって いない</Title>
        </Pop>
        <Pop d={at(0.4)}><Door second={false} /></Pop>
      </Row>
    </Center>
  );
};
const J3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={36}>
      <Caps items={[[0, '合鍵を 1 本 拾った 人が 来る', C.gold], [at(0.26), 'かかっている 鍵は、1 つだけ', C.red], [at(0.72), '家の 人は、ランプを 見て 安心している', C.red]]} />
      <Row gap={70}>
        <Pop><Big>🕵️🔑</Big><Title size={44}>合鍵は 1 本</Title></Pop>
        <Pop d={at(0.2)}><Door second={false} open={f >= at(0.52)} /></Pop>
        <Pop d={at(0.7)}><Card color={GREEN} style={{ ...box(460, 480), ...col, gap: 30 }}><Big>😴</Big><Row gap={20}><div style={{ width: 50, height: 50, flexShrink: 0, borderRadius: 50, background: '#22c55e', boxShadow: '0 0 36px 10px #22c55eaa' }} /><Title size={42} color={GREEN}>「鍵は 2 つ」</Title></Row></Card></Pop>
      </Row>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <CodePanel snippet={K.CODE} maxLines={10} steps={[{ lines: [], at: 0 }, { lines: [4], at: at(0.16) }]} fontSize={32} width={1700} />
      <Row gap={30}>
        <Pop d={at(0.4)}><Card color={GREEN} style={{ ...box(520), padding: '16px 10px' }}><Mono size={42} color={GREEN}>nickname</Mono></Card></Pop>
        <Pop d={at(0.48)}><Card color={GREEN} style={{ ...box(520), padding: '16px 10px' }}><Mono size={42} color={GREEN}>news</Mono></Card></Pop>
        <Pop d={at(0.62)}><Card color={C.red} style={{ ...box(520), padding: '16px 10px' }}><Row gap={18}><Mono size={42} color={C.red}>two_step</Mono><Title size={36} color={C.red}>が 無い</Title></Row></Card></Pop>
      </Row>
    </Center>
  );
};
const Drop = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={36}>
        <Pop><Card color={C.gold} style={{ ...box(620, 150), padding: '10px 20px', ...col, gap: 8 }}><Title size={34} color={C.dim}>届いた もの</Title><Mono size={46} color={C.gold}>two_step: True</Mono></Card></Pop>
        <Pop d={at(0.18)}><Title size={80} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.22)}><Card color={C.red} style={{ ...box(700, 150), padding: '10px 20px', ...col }}><Title size={50} color={C.red}>🗑️ だまって 捨てる</Title></Card></Pop>
      </Row>
      <CodePanel snippet={K.CODE} maxLines={10} steps={[{ lines: [9, 10, 11], at: 0 }, { lines: [12], at: at(0.46) }]} fontSize={27} width={1500} />
    </Center>
  );
};
const Login = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.LOGIN} maxLines={7} steps={[{ lines: [], at: 0 }, { lines: [30], at: at(0.2) }]} fontSize={34} width={1700} />
      <Row gap={50}>
        <Pop d={at(0.44)}><Card color={C.line} style={{ ...box(800), padding: '22px 10px' }}><Title size={38} color={C.dim}>スイッチを オンにした 人</Title><Title size={64} color={C.gold}>{REC.turnedOn} 人</Title></Card></Pop>
        <Pop d={at(0.62)}><Card color={C.red} style={{ ...box(800), padding: '22px 10px' }}><Title size={38} color={C.dim}>会員の 情報で「オン」の 人</Title><Title size={64} color={C.red}>{BAD.storedOn} 人</Title></Card></Pop>
      </Row>
    </Center>
  );
};
type Rec = typeof BAD;
/** 画面・返事・会員の情報・ログインの記録を、上から並べる */
const Table: React.FC<{ r: Rec; d: number[] }> = ({ r, d }) => {
  const rows: [string, string, boolean][] = [
    ['📱 画面の スイッチ', r.switch, true],
    ['💬 画面の 返事', r.message, true],
    ['🗄️ 会員の 情報', r.stored ? 'オン' : 'オフ', r.stored],
    ['🔑 パスワードだけで 入る', r.passwordOnly, r.passwordOnly !== 'ログインしました'],
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {rows.map(([t, v, good], i) => (
        <Pop key={t} d={d[i]}><Card color={good ? GREEN : C.red} style={{ width: 1560, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '20px 44px' }}>
          <div style={{ width: 740, display: 'flex' }}><Title size={46}>{t}</Title></div>
          <Title size={46} color={good ? GREEN : C.red}>{v}</Title>
        </Card></Pop>
      ))}
    </div>
  );
};
const Test = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Caps items={[[0, '🧪 花子さんで 試した 記録', C.text], [at(0.6), '画面だけ 見ていると、気づかない', C.red]]} />
      <Table r={BAD} d={[0, at(0.14), at(0.32), at(0.5)]} />
    </Center>
  );
};
const Ie = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const radio = (t: string, on: boolean) => <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}><div style={{ width: 38, height: 38, borderRadius: 38, border: '4px solid #445', boxSizing: 'border-box', ...col }}>{on ? <div style={{ width: 18, height: 18, borderRadius: 18, background: '#1b62c9' }} /> : null}</div><Title size={42} color="#222">{t}</Title></div>;
  const off = f >= at(0.6);
  return (
    <Center gap={34}>
      <Pop><Title size={50} color={C.gold}>Internet Explorer（Windows XP）　CVE-2004-0979</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.3)}><div style={{ width: 860, background: '#ece9d8', borderRadius: 16, overflow: 'hidden', boxShadow: '0 24px 60px #0008' }}>
          <div style={{ background: '#1b62c9', padding: '12px 24px', display: 'flex' }}><Title size={32} color="#fff">セキュリティの 設定</Title></div>
          <div style={{ padding: '30px 44px', display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex' }}><Title size={36} color="#222">ファイルの ドラッグ アンド ドロップ</Title></div>
            {radio('確認する', false)}{radio('無効にする', off)}{radio('有効にする', !off)}
          </div>
        </div></Pop>
        <Pop d={at(0.8)}><Card color={C.red} style={{ ...box(560, 340), ...col, gap: 20 }}><Big size={110}>📄➡️</Big><Title size={48} color={C.red}>無効に ならない</Title></Card></Pop>
      </Row>
      <Note>NVD と Microsoft の MS04-038 の 説明を 絵にしたもの。設定の 名前は 短くしている</Note>
    </Center>
  );
};
const Ie2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Card color={GREEN} style={{ ...box(1600), padding: '32px 10px' }}><Title size={52} color={GREEN}>2004 年 10 月 12 日の 更新（MS04-038）で 修正</Title></Card></Pop>
      <Pop d={at(0.46)}><Card color={C.red} style={{ ...box(1600), padding: '32px 10px' }}><Title size={64} color={C.red}>CWE-447</Title><div style={{ height: 12 }} /><Title size={50}>画面には あるのに、中身が 無い 機能</Title></Card></Pop>
      <Note>危険度は NVD の 評価で 4.6（CVSS 2.0）。NVD の 説明に、悪用されたという 記述は ない</Note>
    </Center>
  );
};

const J4 = () => {
  const at = useAt();
  const step = (d: number, n: string, icon: string, t: React.ReactNode) => <Pop d={d}><Card color={GREEN} style={{ ...box(530, 460), ...col, gap: 28 }}><Title size={56} color={GREEN}>{n}</Title><Big size={130}>{icon}</Big><Title size={42}>{t}</Title></Card></Pop>;
  return (
    <Center gap={44}>
      <Caps items={[[0, '光らせる 前に、つなぐ', C.gold], [at(0.68), '最後は、自分で ドアを 引く', GREEN]]} />
      <Row gap={36}>
        {step(at(0.02), '①', '🔌', <>線を つなぐ</>)}
        {step(at(0.2), '②', '🔒💡', <>鍵が かかった 時だけ<br />光らせる</>)}
        {step(at(0.66), '③', '🚪✋', <>自分で 引いて みる</>)}
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <CodePanel snippet={K.FIX} maxLines={10} steps={[{ lines: [], at: 0 }, { lines: [4], at: at(0.14) }, { lines: [9, 10], at: at(0.42) }, { lines: [12], at: at(0.88) }]} fontSize={32} width={1700} />
      <Caps items={[[at(0.14), '4　しまう 項目に、two_step を 足す', GREEN], [at(0.42), '9　しまえない 項目が あったら、正直に 返す', GREEN], [at(0.88), '12　全部 しまった 時だけ「保存しました」', GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const cell = (t: string, n: number, c: string) => <Card color={c} style={{ ...box(768), padding: '16px 10px' }}><Title size={38} color={C.dim}>{t}</Title><Title size={70} color={c}>{n} 人</Title></Card>;
  return (
    <Center gap={28}>
      <Title size={48} color={GREEN}>直した 後の 記録</Title>
      <Table r={GOOD} d={[0, 3, 6, 9]} />
      <Row gap={24}>
        {f >= at(0.2) ? <Pop d={at(0.2)}>{cell(`パスワードだけで 入れた（${REC.turnedOn} 人の うち）`, GOOD.enteredPasswordOnly, GREEN)}</Pop> : <div style={{ height: 170 }} />}
        {f >= at(0.6) ? <Pop d={at(0.6)}>{cell('確認コードも 入れて 入れた', GOOD.enteredWithCode, GREEN)}</Pop> : null}
      </Row>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(800), padding: '30px 10px' };
  return (
    <Center gap={34}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>確認コードを 聞かれた。これで 安心？</Title></Row>
      <Pop d={at(0.12)}><Card color={GREEN} style={{ ...box(1000, 380), ...col, gap: 20 }}><Big size={120}>📱</Big><Title size={40} color={C.dim}>スマホで、パスワードを 入れると</Title><Title size={54} color={GREEN}>{GOOD.passwordOnly}</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.5)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　聞かれたので、安心</Title></Card></Pop>
        <Pop d={at(0.72)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　まだ、分からない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const way = (d: number, icon: string, t: string, r: string, n: number, c: string) => <Pop d={d}><Card color={c} style={{ ...box(800, 440), ...col, gap: 18 }}><Big size={110}>{icon}</Big><Title size={44}>{t}</Title><Title size={44} color={c}>{r}</Title><Title size={64} color={c}>{n} 人</Title></Card></Pop>;
  return (
    <Center gap={36}>
      <Title size={54} color={C.red}>B　まだ、分からない</Title>
      <Row gap={40}>
        {way(0, '📱', 'スマホ用の 入口', GOOD.passwordOnly, GOOD.enteredPasswordOnly, GREEN)}
        {way(at(0.12), '💻', 'パソコン用の 入口（設定を 見ない）', REC.pcDoor.passwordOnly, REC.pcDoor.enteredPasswordOnly, C.red)}
      </Row>
      <div style={{ height: 66 }}><Pop d={at(0.78)}><Title size={50} color={GREEN}>入口は、全部 試す</Title></Pop></div>
      <Note>人数は、パスワードだけで 入れた 人（{REC.turnedOn} 人の うち）</Note>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={52} color={C.gold}>使う 人にも できること</Title>
      <Row gap={30}>
        <Pop d={at(0.2)}><Card color={GREEN} style={{ ...box(440, 380), padding: '20px 10px', ...col, gap: 24 }}><Toggle v={1} h={100} /><Title size={44}>オンに する</Title></Card></Pop>
        <Title size={70} color={C.fire}>→</Title>
        <Pop d={at(0.32)}><Card color={GREEN} style={{ ...box(480, 380), padding: '20px 10px', ...col, gap: 24 }}><Big size={120}>🌐</Big><Title size={44}>いつもと 違う<br />ブラウザで 入る</Title></Card></Pop>
        <Title size={70} color={C.fire}>→</Title>
        <Pop d={at(0.6)}><Card color={C.red} style={{ ...box(480, 380), padding: '20px 10px', ...col, gap: 24 }}><Big size={120}>🤔</Big><Title size={44}>何も 聞かれない<br /><span style={{ color: C.red }}>効いていない かも</span></Title></Card></Pop>
      </Row>
      <Note>いつもの ブラウザは、覚えられていて、聞かれない ことが ある。試す 前に、予備の コードを 控えておく</Note>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.08)}><Card color={GREEN} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}>「保存しました」は、<span style={{ color: GREEN }}>しまった 時だけ</span> 言う</Title></Card></Pop>
      <Pop d={at(0.5)}><Card color={C.gold} style={{ ...box(1640), padding: '34px 20px' }}><Title size={54}>テストでは、画面の 文字ではなく、<span style={{ color: C.gold }}>効き目</span>を 試す</Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-447', '画面には あるのに、中身が 無い 機能'], ['ASVS V6.3.3', '多要素認証などを 通らないと 入れない'], ['ASVS V6.3.4', 'どの 入口でも、同じ 強さで 確かめる']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="線のないスイッチ" />,
  j1: J1,
  j2: J2,
  j3: J3,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab147_dead_switch" />,
  code: Code,
  drop: Drop,
  login: Login,
  test: Test,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  ie: Ie,
  ie2: Ie2,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  j4: J4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab="lab147_dead_switch" at={useAt()} />,
};
