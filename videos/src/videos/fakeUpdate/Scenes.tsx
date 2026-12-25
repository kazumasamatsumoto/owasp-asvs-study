import { useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab87.json';

type Got = { result: string; version: string; leaked: number; file: Record<string, string> };
const EX: Record<string, Got> = REC.exercise;
const SO: Record<string, Got> = REC.solution;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;

/** 年賀状ソフトの窓。知らせの文と版は、記録の result・version をそのまま出す */
const App: React.FC<{ v: Got; width?: number; d?: number }> = ({ v, width = 720, d = 0 }) => (
  <div style={{ width, boxSizing: 'border-box', background: '#fff', borderRadius: 22, overflow: 'hidden', fontFamily: sans, fontWeight: 900, color: '#222', boxShadow: '0 24px 60px #0008' }}>
    <div style={{ background: '#c1121f', color: '#fff', fontSize: 34, padding: '12px 28px', display: 'flex', justifyContent: 'space-between' }}><span>🎍 はがき屋</span><span>{v.version}</span></div>
    <div style={{ padding: '30px 28px 34px', textAlign: 'center' }}>
      <div style={{ fontSize: 90, lineHeight: 1.2 }}>🐑 🌅</div>
      <Pop d={d}><div style={{ marginTop: 18, background: '#eef2ff', borderRadius: 14, padding: '16px 10px', fontSize: 38, whiteSpace: 'nowrap' }}>🔄 {v.result}</div></Pop>
    </div>
  </div>
);

/** 届いたファイルの中身（記録の file） */
const FileCard: React.FC<{ v: Got; d?: number }> = ({ v, d = 0 }) => {
  const bad = 'sends' in v.file;
  return (
    <Card color={bad ? C.red : GREEN} style={{ width: 860, boxSizing: 'border-box', padding: '20px 36px' }}>
      <Label>届いた ファイルの 中身（記録）</Label>
      <Title size={42}>📦 {v.file.app} {v.file.version} ＋ {v.file.adds}</Title>
      {bad ? <Pop d={d}><div style={{ height: 14 }} /><Title size={42} color={C.red}>🦹 外へ 送る：{v.file.sends}</Title></Pop> : null}
    </Card>
  );
};
const Leak: React.FC<{ v: Got }> = ({ v }) => (
  <Card color={v.leaked ? C.red : GREEN} style={{ width: 860, boxSizing: 'border-box', textAlign: 'center', padding: '20px 36px' }}>
    <Label>外へ 送られた パスワード（記録）</Label>
    <Title size={84} color={v.leaked ? C.red : GREEN}>🔑 {v.leaked} 件</Title>
  </Card>
);
const Col: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>{children}</div>;

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Row gap={50}>
        <App v={EX.fake} d={at(0.08)} />
        <Col>
          <Pop d={at(0.36)}><FileCard v={EX.fake} d={at(0.42)} /></Pop>
          <Pop d={at(0.6)}><Leak v={EX.fake} /></Pop>
        </Col>
      </Row>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（ソフトもサーバーも架空）</Title>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={90}>
        <Actor icon="👩" name="何も 押していない" />
        <Pop d={at(0.42)}><Actor icon="💻" name="ソフトが 自分で 動かした" /></Pop>
      </Row>
      <Pop d={at(0.6)}><Row gap={40}><Title size={56}>届いた ファイルを <span style={{ color: C.red }}>確かめない</span></Title><Sticker>CWE-494</Sticker></Row></Pop>
    </Center>
  );
};

/** 木の薬箱 */
const Medicine: React.FC<{ icon?: string; bad?: boolean }> = ({ icon = '💊 💊 💊', bad }) => (
  <div style={{ width: 460, fontFamily: sans, fontWeight: 900, textAlign: 'center' }}>
    <div style={{ width: 160, height: 46, margin: '0 auto -8px', border: '12px solid #5d3a17', borderBottom: 'none', borderRadius: '24px 24px 0 0', boxSizing: 'border-box' }} />
    <div style={{ background: '#a8713a', border: `10px solid ${bad ? C.red : '#5d3a17'}`, borderRadius: 18, padding: '22px 0' }}>
      <div style={{ display: 'inline-block', background: '#f6f1e3', color: '#c1121f', fontSize: 50, padding: '4px 36px', borderRadius: 8 }}>置き薬</div>
      <div style={{ fontSize: 72, marginTop: 16 }}>{icon}</div>
    </div>
  </div>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={90}>
        <Actor icon="👩" name="花子さん" />
        <Medicine />
        <Pop d={at(0.38)}><div style={{ fontSize: 90, color: C.fire, fontWeight: 900 }}>←</div></Pop>
        <Actor icon="🧑‍💼" name="薬の 会社の人" d={at(0.36)} />
      </Row>
      <Pop d={at(0.7)}><Title size={52} color={GREEN}>ときどき 新しい薬に 入れ替えてくれる</Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={40}>
      <Row gap={90}>
        <Actor icon="👩" name="「お願いします」" />
        {f < at(0.7) ? <Medicine /> : <Medicine icon="☠️ ☠️ ☠️" bad />}
        <Pop d={at(0.1)}><div style={{ fontSize: 90, color: C.red, fontWeight: 900 }}>←</div></Pop>
        <Actor icon="🦹" name="「補充に 来ました」" d={at(0.08)} />
      </Row>
      <Pop d={at(0.72)}><Title size={56} color={C.red}>入ったのは 偽物の 薬</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={64}>🧰 薬箱 ＝ <span style={{ color: C.fire }}>パソコン</span></Title>
      <Pop d={at(0.18)}><Title size={64}>🧑‍💼 補充 ＝ <span style={{ color: C.fire }}>自動更新</span></Title></Pop>
      <Pop d={at(0.42)}><Card color={C.red}><Title size={56} color={C.red}>いつも 来るから だれも 確かめない</Title></Card></Pop>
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
const Code = code(K.CODE, 40, [[7], 0.28], [[10], 0.52], [[12], 0.74]);
const Fix = code(K.FIX, 36, [[12], 0.24], [[13], 0.48], [[14], 0.82]);

const Run: React.FC<{ v: Got; who: string; color: string; a: number; b: number; c: number }> = ({ v, who, color, a, b, c }) => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={48} color={color}>{who}</Title>
      <Row gap={50}>
        <App v={v} d={at(a)} />
        <Col>
          <Pop d={at(b)}><FileCard v={v} d={at(b)} /></Pop>
          <Pop d={at(c)}><Leak v={v} /></Pop>
        </Col>
      </Row>
    </Center>
  );
};
const Normal = () => <Run v={EX.real} who="🖥️ いつもの 更新サーバー" color={GREEN} a={0.2} b={0.44} c={0.68} />;
const Attack = () => <Run v={EX.fake} who="🦹 乗っ取られた 更新サーバー" color={C.red} a={0.28} b={0.5} c={0.66} />;

const Why = () => {
  const at = useAt();
  const one = (label: string, v: Got, color: string) => <div style={{ textAlign: 'center' }}><Title size={46} color={color}>{label}</Title><div style={{ height: 18 }} /><App v={v} width={700} /></div>;
  return (
    <Center gap={36}>
      <Row gap={70}>{one('本物', EX.real, GREEN)}{one('偽物', EX.fake, C.red)}</Row>
      <Pop d={at(0.44)}><Title size={52}>気づけるのは <span style={{ color: C.gold }}>動かす前の ソフトだけ</span></Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  const path = (icon: string, name: string, color: string, dest: string) => (
    <Card color={color} style={{ width: 1420, boxSizing: 'border-box', padding: '18px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <Title size={44}>{icon} {name}</Title><div style={{ fontSize: 60, color, fontWeight: 900 }}>→</div><Title size={44} color={color}>{dest}</Title>
    </Card>
  );
  return (
    <Center gap={34}>
      <Pop><Title size={60} color={C.gold}>2025 年　Notepad++</Title></Pop>
      <Pop d={at(0.3)}><Title size={50}>🖥️ 更新の 案内を 出すサーバーが <span style={{ color: C.red }}>侵害</span></Title></Pop>
      <Pop d={at(0.5)}>{path('👥', 'ほとんどの 利用者', GREEN, '本物の 更新')}</Pop>
      <Pop d={at(0.62)}>{path('🎯', '選ばれた 一部の 利用者', C.red, '偽の 更新')}</Pop>
    </Center>
  );
};
const Cve2 = () => {
  const at = useAt();
  const w = { width: 700, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={68}>6 月 → 12 月　<span style={{ color: C.red }}>およそ 半年</span></Title></Pop>
      <Title size={34} color={C.dim}>開発元の 見積もり（2026 年 2 月の 発表）</Title>
      <Pop d={at(0.44)}><Title size={46} color={C.dim}>ねらわれたのは ソフトの コードではなく</Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.6)}><Card color={C.red} style={w}><Title size={54}>🖥️ 配る場所</Title></Card></Pop>
        <Pop d={at(0.72)}><Card color={C.red} style={w}><Title size={54}>🔄 確かめない 更新</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Cvss = () => <CvssCard score="7.5" sev="High" at={useAt()} chips={[['Notepad++', 'CVE-2025-15556'], ['CISA KEV', '悪用を 確認'], ['8.8.9', 'で 修正']]} />;

const Hanko: React.FC<{ s: string; color?: string }> = ({ s, color = '#c1121f' }) => (
  <div style={{ width: 170, height: 170, boxSizing: 'border-box', borderRadius: '50%', border: `10px solid ${color}`, color, fontFamily: sans, fontWeight: 900, fontSize: 84, lineHeight: '146px', textAlign: 'center', transform: 'rotate(-8deg)' }}>{s}</div>
);
const Bag: React.FC<{ title: string; s: string; color: string; note?: string; d: number; noteAt?: number }> = ({ title, s, color, note, d, noteAt = 0 }) => (
  <Pop d={d} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
    <Title size={46} color={color}>{title}</Title>
    <div style={{ width: 400, height: 330, background: '#f6f1e3', borderRadius: 18, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, border: `8px solid ${color}`, boxSizing: 'border-box' }}>
      <Hanko s={s} color={color === C.red ? '#555' : undefined} />
    </div>
    <div style={{ height: 64 }}>{note ? <Pop d={noteAt}><Title size={48} color={color}>{note}</Title></Pop> : null}</div>
  </Pop>
);
const St4 = () => {
  const at = useAt();
  return (
    <Center>
      <Row gap={90}>
        <Bag title="最初に もらった 見本" s="薬" color={C.gold} d={at(0.34)} />
        <Bag title="会社の 薬" s="薬" color={GREEN} note="⭕ 同じ" d={0} noteAt={at(0.56)} />
        <Bag title="偽物の 薬" s="楽" color={C.red} note="❌ 違う" d={at(0.7)} noteAt={at(0.84)} />
      </Row>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const v = SO.fake;
  return (
    <Center gap={34}>
      <Title size={48} color={GREEN}>直した後（記録）　🦹 乗っ取られた 更新サーバー</Title>
      <Row gap={50}>
        <App v={v} width={780} d={at(0.5)} />
        <Col>
          <Pop d={at(0.16)}><Card color={C.red} style={{ width: 860, boxSizing: 'border-box', padding: '20px 36px' }}><Title size={42}>📦 偽物 ＋ <span style={{ color: C.red }}>攻撃者の 鍵の 署名</span></Title><Pop d={at(0.4)}><div style={{ height: 12 }} /><Title size={42} color={C.gold}>作者の 鍵とは 合わない</Title></Pop></Card></Pop>
          <Pop d={at(0.74)}><Leak v={v} /></Pop>
        </Col>
      </Row>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const w = { width: 760, height: 260, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={44}>
      <Title size={54}>作る側：署名の 鍵は <span style={{ color: C.gold }}>別の場所</span></Title>
      <Row gap={50}>
        <Card color={C.fire} style={w}><Label>更新サーバー</Label><Title size={80}>🖥️ 📦</Title><Title size={40}>配るだけ</Title></Card>
        <Pop d={at(0.12)}><Card color={GREEN} style={w}><Label>別の場所</Label><Title size={80}>🔐 🔑</Title><Title size={40} color={GREEN}>署名の 鍵</Title></Card></Pop>
      </Row>
      <Pop d={at(0.5)}><Title size={46} color={C.red}>一緒に 盗まれたら 偽物にも 本物の はんこ</Title></Pop>
    </Center>
  );
};
const User = () => {
  const at = useAt();
  const card = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={40}>
      <Card color={GREEN} style={card}><Label>使う側</Label><Title size={60} color={GREEN}>🔄 更新は 止めない</Title><Pop d={at(0.26)}><Title size={40}>止めると 直された 弱点が 残る</Title></Pop></Card>
      <Pop d={at(0.54)}><Card color={C.gold} style={card}><Label>8.8.9 より前の Notepad++</Label><Title size={52} color={C.gold}>公式サイトから 手で 新しくする</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.08)}><Title size={60}>自動更新 ＝ 届いた プログラムを 動かす</Title></Pop>
      <Pop d={at(0.42)}><Title size={56} color={C.dim}>「どこから 来たか」ではなく</Title></Pop>
      <Pop d={at(0.62)}><Title size={68} color={GREEN}>「だれが 作ったか」を 署名で 確かめる</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-494', '確かめずに ダウンロードして 動かす'], ['OWASP Top 10:2025 A08', 'ソフトや データの 完全性'], ['ASVS V11.6.1', '署名は 認められた 方式で']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { width: 700, height: 150, boxSizing: 'border-box' as const, textAlign: 'center' as const, padding: '18px 30px' };
  return (
    <Center gap={40}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>署名の 代わりに ハッシュ値と 比べたら？</Title></Row>
      <Pop d={at(0.24)}><Card color={C.fire} style={{ width: 1440, boxSizing: 'border-box', textAlign: 'center' }}><Title size={46}>🖥️ サーバーが 教える ハッシュ値　＝？　📦 届いた ファイル</Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.66)}><Card style={w}><Label>A</Label><Title size={44}>偽物は 止まる</Title></Card></Pop>
        <Pop d={at(0.78)}><Card style={w}><Label>B</Label><Title size={44}>偽物は 止まらない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const line = (label: string, h: string) => <Card color={C.red} style={{ width: 1560, boxSizing: 'border-box', padding: '18px 36px' }}><Label>{label}</Label><Mono size={36} color={C.gold}>{h}</Mono></Card>;
  return (
    <Center gap={30}>
      <Title size={64} color={GREEN}>B　偽物は 止まらない</Title>
      <Pop d={at(0.3)}>{line('🦹 乗っ取られた サーバーが 教えた ハッシュ値（記録）', REC.hash.told)}</Pop>
      <Pop d={at(0.5)}>{line('📦 届いた 偽物の ハッシュ値（記録）', REC.hash.got)}</Pop>
      <Pop d={at(0.72)}><Title size={52} color={C.red}>{REC.hash.told === REC.hash.got ? 'ぴったり 合ってしまう' : '合わない'}</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="置き薬の補充" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab87_fake_update" />,
  code: Code,
  normal: Normal,
  attack: Attack,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  user: User,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab87_fake_update" at={useAt()} />,
};
