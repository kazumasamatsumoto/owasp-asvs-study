import { Img, interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab124.json';

const BAD = REC.exercise;
const OK = REC.solution;
const FOUND = Object.entries(BAD.found as Record<string, string>);
const HANAKO = (BAD.found as Record<string, string>)['12'];
const BLUE = '#38bdf8';
const FULL_H = 260;
const KEEP_H = 136;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const bytes = (n: number) => `${n.toLocaleString('en-US')} バイト`;

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][]; size?: number }> = ({ items, size = 46 }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 64 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={size} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};

/** 録った写真をそのまま拡大して出す（幅 400 点）。h は写真の高さ（点） */
const Photo: React.FC<{ src: string; h: number; w?: number; color?: string }> = ({ src, h, w = 800, color = C.line }) => (
  <div style={{ width: w, height: (w / 400) * h, border: `8px solid ${color}`, boxSizing: 'content-box', borderRadius: 14, overflow: 'hidden', background: '#fff', boxShadow: '0 18px 50px #0009' }}>
    <Img src={src} style={{ width: w, height: (w / 400) * h, display: 'block', imageRendering: 'pixelated' }} />
  </div>
);

/** ファイルの中身を横の帯で表す。幅は録った大きさに比例 */
const Bar: React.FC<{ label: string; head: number; rest: number; d?: number; showRest?: number; headText: string; restText?: string }> = ({ label, head, rest, d = 0, showRest = 0, headText, restText }) => {
  const f = useCurrentFrame();
  const px = 1300 / REC.original.size;
  const cell = { height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 900, fontSize: 36, whiteSpace: 'nowrap' as const };
  return (
    <Pop d={d}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24, width: 1700 }}>
        <div style={{ width: 340 }}><Title size={38}>{label}</Title></div>
        <div style={{ display: 'flex', borderRadius: 16, overflow: 'hidden' }}>
          <div style={{ ...cell, width: head * px, background: '#0e7490', color: '#fff' }}>{headText}</div>
          {rest ? <div style={{ ...cell, width: rest * px, background: f >= showRest ? '#b91c1c' : '#334155', color: '#fff' }}>{f >= showRest ? restText : ''}</div> : null}
        </div>
      </div>
    </Pop>
  );
};

/** 48 枚の「後ろに残っていたもの」。上から順に開く */
const Wall: React.FC<{ from: number; to: number; w?: number; cols?: number; empty?: boolean }> = ({ from, to, w = 210, cols = 8, empty }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [from, to], [0, REC.people], clamp);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, ${w}px)`, gap: 10 }}>
      {FOUND.map(([n, src], i) => {
        const open = i < k;
        const h = (w / 400) * (FULL_H - KEEP_H);
        return (
          <div key={n} style={{ width: w, height: h, boxSizing: 'border-box', borderRadius: 8, overflow: 'hidden', background: C.panel, border: `3px solid ${open ? (empty ? GREEN : C.red) : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 900, fontSize: 24, color: open ? GREEN : C.dim }}>
            {open && !empty ? <Img src={src} style={{ width: w, height: h, imageRendering: 'auto' }} /> : open ? '何も無い' : `No.${n}`}
          </div>
        );
      })}
    </div>
  );
};

/** カセットテープの帯。30 分のうち、頭の song 分が歌に変わる */
const Tape: React.FC<{ song: number; play?: number; cut?: boolean }> = ({ song, play, cut }) => {
  const W = 1500;
  const cell = { height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sans, fontWeight: 900, fontSize: 46, color: '#fff', whiteSpace: 'nowrap' as const, overflow: 'hidden' };
  return (
    <div style={{ width: W, position: 'relative' }}>
      <div style={{ display: 'flex', borderRadius: 20, overflow: 'hidden', border: `6px solid ${C.line}`, boxSizing: 'border-box' }}>
        <div style={{ ...cell, width: (W * song) / 30, background: '#0e7490', flexShrink: 0 }}>{song > 6 ? '🎵 歌' : ''}</div>
        <div style={{ ...cell, flex: 1, background: cut ? '#1e293b' : '#b91c1c', color: cut ? C.dim : '#fff' }}>{cut ? '何も無い' : '🤫 内緒の 電話'}</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>{['0 分', '10 分', '20 分', '30 分'].map((t) => <Title key={t} size={32} color={C.dim}>{t}</Title>)}</div>
      {play === undefined ? null : <div style={{ position: 'absolute', top: -70, left: (W * play) / 30 - 30, fontSize: 60, color: C.gold }}>▼</div>}
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Row gap={60}>
        <Pop><Title size={40} color={C.gold}>花子さんが 載せた 写真</Title><div style={{ height: 16 }} /><Photo src={REC.shownPng} h={KEEP_H} w={780} color={BLUE} /></Pop>
        <Pop d={at(0.56)}><Title size={40} color={C.red}>その 写真から 出てきた</Title><div style={{ height: 16 }} /><Photo src={HANAKO} h={FULL_H - KEEP_H} w={780} color={C.red} /></Pop>
      </Row>
      <Pop d={at(0.22)}><Title size={52}>✂️ 住所は <span style={{ color: BLUE }}>切り取ってから</span> 載せた</Title></Pop>
      <Pop d={at(0.64)}><Title size={60} color={C.red}>なのに、知らない人に 住所が 分かった</Title></Pop>
      <Note>手元の テスト用アプリの 記録（人も 住所も 町も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Wall from={at(0.02)} to={at(0.35)} w={176} cols={6} />
      <div style={{ width: 560, display: 'flex', flexDirection: 'column', gap: 34, alignItems: 'center' }}>
        <Title size={44}>住所が 出てきた</Title>
        <Title size={130} color={C.red}>{BAD.read} 人</Title>
        <Pop d={at(0.45)}><Title size={40}>🔑 パスワード <span style={{ color: C.gold }}>なし</span></Title></Pop>
        <Pop d={at(0.7)}><Title size={40}>写真を 保存して<br />ファイルの <span style={{ color: C.gold }}>後ろを 見ただけ</span></Title></Pop>
        <Pop d={at(0.84)}><Sticker>CWE-359</Sticker></Pop>
      </div>
    </Center>
  );
};

const Tape1 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const song = interpolate(f, [at(0.68), at(0.95)], [0, 10], clamp);
  return (
    <Center gap={90}>
      <Title size={54} color={C.gold}>📼 30 分の カセットテープ</Title>
      <Pop d={at(0.05)}><Tape song={song} play={f >= at(0.55) ? song : undefined} /></Pop>
      <Caps items={[[at(0.12), '内緒の 電話を 録音した', C.text], [at(0.42), '消したくなって、頭から 10 分の 歌を 録り直す', BLUE]]} />
    </Center>
  );
};
const Tape2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const play = interpolate(f, [at(0.12), at(0.4), at(0.5), at(0.95)], [0, 10, 10, 22], clamp);
  return (
    <Center gap={90}>
      <Title size={54} color={C.gold}>▶️ 頭から 再生してみる</Title>
      <Tape song={10} play={play} />
      <Caps items={[[at(0.14), '消えたのは、最初の 10 分だけ', BLUE], [at(0.5), '残り 20 分は、内緒の 電話の まま', C.red]]} size={52} />
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={40}><Card style={box(660)}><Title size={44}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(840)}><Title size={44}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={28}>
      {row('📼 テープ', '写真の ファイル', 0)}
      {row('🎵 頭から 録った 歌', '切り取った あとの、短い 写真', at(0.12))}
      {row('🤫 残った 電話', '後ろに 残った、前の 写真', at(0.3))}
      <Pop d={at(0.66)}><Title size={72} color={C.red}>CWE-359</Title></Pop>
      <Pop d={at(0.7)}><Title size={36} color={C.dim}>個人の 情報が、見ては いけない 人に 見える</Title></Pop>
    </Center>
  );
};

const App = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <div style={{ display: 'flex', gap: 70, alignItems: 'flex-start' }}>
        <Pop><Title size={42} color={C.gold}>元の 写真</Title><div style={{ height: 16 }} /><Photo src={REC.original.png} h={FULL_H} w={780} /></Pop>
        <Pop d={at(0.2)}><Title size={42} color={BLUE}>切り取って 保存した 写真</Title><div style={{ height: 16 }} /><Photo src={REC.shownPng} h={KEEP_H} w={780} color={BLUE} /><div style={{ height: 40 }} /><Pop d={at(0.72)}><Title size={46} color={GREEN}>住所は、見えない</Title></Pop></Pop>
      </div>
      <Note>写真アプリで、上の 136 行だけを 残した（全部で 260 行）</Note>
    </Center>
  );
};
const Size = () => {
  const at = useAt();
  const cell = (label: string, h: number, src: string, n: number, d: number, color: string) => (
    <Pop d={d}><div style={{ height: 370, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}><Photo src={src} h={h} w={520} /></div><Title size={40}>{label}</Title><Title size={70} color={color}>{bytes(n)}</Title></Pop>
  );
  return (
    <Center gap={40}>
      <Row gap={140}>
        {cell('切り取る 前', FULL_H, REC.original.png, REC.original.size, at(0.1), C.text)}
        {cell('切り取った 後', KEEP_H, REC.shownPng, BAD.size, at(0.3), C.red)}
      </Row>
      <Pop d={at(0.66)}><Title size={54} color={C.gold}>写真は 半分近く 減ったのに、<span style={{ color: C.red }}>1 バイトも 減っていない</span></Title></Pop>
    </Center>
  );
};
const Code = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.13) }, { lines: [10], at: at(0.38) }]} fontSize={38} width={1740} />
      <Caps items={[[at(0.14), '9　ファイルの 先頭に 戻る', C.gold], [at(0.39), '10　短い 写真を、上から 書く', C.gold], [at(0.6), '後ろには、だれも 触っていない', C.red]]} size={50} />
    </Center>
  );
};
const Peek = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Bar label="掲示板の 写真" head={BAD.shown} rest={BAD.rest} showRest={at(0.5)} headText={`画面に 出る ${bytes(BAD.shown)}`} restText={`残り ${bytes(BAD.rest)}`} />
      <Row gap={50}>
        <Pop d={at(0.05)}><Title size={38} color={BLUE}>👀 アプリが 描くのは ここまで</Title><div style={{ height: 14 }} /><Photo src={REC.shownPng} h={KEEP_H} w={780} color={BLUE} /></Pop>
        <Pop d={at(0.68)}><Title size={38} color={C.red}>📂 残りを 写真として 開く</Title><div style={{ height: 14 }} /><Photo src={HANAKO} h={FULL_H - KEEP_H} w={780} color={C.red} /></Pop>
      </Row>
      <Note>この 写真は 圧縮しない 形（PBM）。PNG や JPEG では もっと 手間が かかり、戻るのは 一部の ことも ある</Note>
    </Center>
  );
};
const All = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [at(0.08), at(0.55)], [0, BAD.read], clamp));
  return (
    <Center gap={30}>
      <Title size={60}>住所が 出てきた　<span style={{ color: C.red }}>{n} / {REC.people} 人</span></Title>
      <Wall from={at(0.08)} to={at(0.55)} w={206} />
    </Center>
  );
};

const Pixel = () => {
  const at = useAt();
  return (
    <>
      <div style={{ position: 'absolute', top: 80, left: 0, right: 0 }}><Title size={48} color={C.gold}>Pixel の スマホ　CVE-2023-21036（2023 年 3 月）</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>📱 画面の 写真を 切り取っても、元の 写真の 終わりが 残っていた</Title></div>
      <CvssCard score="5.5" sev="Medium" source="NVD CVSS 3.1" at={at} chips={[['AV:L', 'ファイルを 持つ 人が'], ['AC:L', 'むずかしい 条件が ない'], ['C:H', '情報が 大きく もれる']]} />
      <div style={{ position: 'absolute', bottom: 290, left: 0, right: 0 }}><Note>調べた 人（David Buchanan さん）の ブログから。NVD では、弱点の 種類の 番号は 付いていない</Note></div>
    </>
  );
};
const Windows = () => {
  const at = useAt();
  return (
    <>
      <div style={{ position: 'absolute', top: 80, left: 0, right: 0 }}><Title size={48} color={C.gold}>Windows の 切り取りツール　CVE-2023-28303</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>💻 Microsoft が 付けた 種類の 番号は、CWE-359</Title></div>
      <CvssCard score="3.3" sev="Low" source="CVSS 3.1" at={at} chips={[['AV:L', 'ファイルを 持つ 人が'], ['UI:R', '利用者の 操作が いる'], ['C:L', '情報が 一部 もれる']]} />
      <div style={{ position: 'absolute', bottom: 290, left: 0, right: 0 }}><Note>点数は Microsoft の 採点（NVD に 掲載）。どちらも 更新で 直っている。2026 年 12 月 26 日に 確認</Note></div>
    </>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [11], at: at(0.14) }]} fontSize={34} width={1740} />
      <Caps items={[[at(0.32), '11　書き終わった ところで、ファイルを 切る', GREEN], [at(0.6), '✂️ 歌の 終わりで、テープを 切る', C.gold]]} size={48} />
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Bar label="直す 前" head={BAD.shown} rest={BAD.rest} headText={bytes(BAD.shown)} restText={`残り ${bytes(BAD.rest)}`} />
      <Bar label="直した 後" head={OK.shown} rest={OK.rest} d={at(0.22)} headText={bytes(OK.size)} />
      <Row gap={70}>
        <Pop d={at(0.28)}><Photo src={OK.png} h={KEEP_H} w={640} color={GREEN} /><div style={{ height: 10 }} /><Title size={34} color={C.dim}>見え方は、前と 同じ</Title></Pop>
        <div style={{ width: 700, display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center' }}>
          <Pop d={at(0.48)}><Title size={46}>後ろに 残った データ　<span style={{ color: GREEN }}>{OK.rest} バイト</span></Title></Pop>
          <Pop d={at(0.72)}><Title size={46}>住所が 出てきた 人</Title><Title size={120} color={GREEN}>{OK.read} 人</Title></Pop>
        </div>
      </Row>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  const card = (icon: string, a: string, b: string, d: number, color: string) => <Pop d={d}><Card color={color} style={{ ...box(500, 320), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}><Title size={90}>{icon}</Title><Title size={42} color={color === C.line ? C.text : color}>{a}</Title><Title size={32} color={C.dim}>{b}</Title></Card></Pop>;
  return (
    <Center gap={46}>
      <Title size={52} color={C.gold}>載せる 側の サイトでも、止める</Title>
      <Row gap={26}>
        {card('📥', '届いた 写真', '後ろに 何か 残っているかも', at(0.05), C.line)}
        <Title size={70} color={C.fire}>→</Title>
        {card('🔍', '読み直す', '見える 部分だけ', at(0.3), C.line)}
        <Title size={70} color={C.fire}>→</Title>
        {card('🆕', '新しい ファイル', 'これを 公開する', at(0.52), GREEN)}
      </Row>
      <Pop d={at(0.76)}><Title size={46} color={GREEN}>アプリが 失敗していても、ここで 消える</Title></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.1)}><Title size={72}>見えない ≠ 消えた</Title></Pop>
      <Pop d={at(0.56)}><Title size={76} color={C.gold}>短く 書き直したら、後ろを 切る</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-359', '個人の 情報が、他人に 見える'], ['OWASP A01:2025', 'アクセス制御の 不備'], ['ASVS V14.2.6', '必要な 分だけを 渡す']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(620, 100), padding: '16px 30px' };
  return (
    <Center gap={44}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={50}>アプリを、直した 版に 更新した</Title></Row>
      <Row gap={60}>
        <Pop d={at(0.12)}><Card color={GREEN} style={box(560)}><Title size={80}>📱⬆️</Title><Title size={42} color={GREEN}>アプリは 新しい</Title></Card></Pop>
        <Pop d={at(0.32)}><Card style={box(560)}><Title size={80}>🖼️</Title><Title size={42}>先月 載せた 写真</Title></Card></Pop>
      </Row>
      <Pop d={at(0.5)}><Title size={50} color={C.gold}>前の 写真も、これで 安心？</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.62)}><Card style={w}><Title size={46}><span style={{ color: C.gold }}>A</span>　安心</Title></Card></Pop>
        <Pop d={at(0.72)}><Card style={w}><Title size={46}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const card = (a: string, n: number, color: string, d: number) => <Pop d={d}><Card color={color} style={box(760)}><Title size={42}>{a}</Title><div style={{ height: 12 }} /><Title size={130} color={color}>{n} 人</Title></Card></Pop>;
  return (
    <Center gap={44}>
      <Title size={70} color={C.red}>B　まだ 危ない</Title>
      <Pop d={at(0.18)}><Title size={46}>載せた 写真の ファイルは、前の まま</Title></Pop>
      <Row gap={50}>
        {card('更新した あと', REC.afterUpdate, C.red, at(0.35))}
        {card('保存し直して、載せ替えた あと', REC.resaved, GREEN, at(0.62))}
      </Row>
      <Note>住所が 出てきた 人の 数。手元で 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="カセットテープの録り直し" />,
  tape1: Tape1,
  tape2: Tape2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab124_cut_off_address" />,
  app: App,
  size: Size,
  code: Code,
  peek: Peek,
  all: All,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  pixel: Pixel,
  windows: Windows,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab124_cut_off_address" at={useAt()} />,
};
