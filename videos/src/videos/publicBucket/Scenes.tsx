import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab93.json';

type Case = { who: string; status: number; files: number; people: number; sample: string[]; url?: string; names?: number; first?: string[]; tried?: number };
type Run = { list: Case; number: Case; staff: Case; logo: number };
const EX: Run = REC.exercise;
const HALF: Run = REC.halfway;
const SO: Run = REC.solution;
const BASE = EX.list.url ?? '';
const TAIL = REC.logoUrl.slice(BASE.length);
const INK = '#222';
const BAD = '#c1121f';
const num = (n: number) => n.toLocaleString('en-US');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const paper = { background: '#fff', borderRadius: 22, overflow: 'hidden', fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 24px 60px #0008', boxSizing: 'border-box' as const };

/** 読まれた宛名（記録の sample と people） */
const Names: React.FC<{ v: Case; title: string; width?: number; d?: number }> = ({ v, title, width = 900, d = 0 }) => (
  <div style={{ ...paper, width, background: '#fffbea' }}>
    <div style={{ background: BAD, color: '#fff', fontSize: 34, padding: '12px 28px' }}>{title}</div>
    <div style={{ padding: '18px 32px 24px' }}>
      {v.sample.map((l) => {
        const [name, addr] = l.split(',');
        return (
          <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 36, lineHeight: 1.75, borderBottom: '2px solid #e6dfc4', whiteSpace: 'nowrap' }}>
            <span>{name}</span>
            <span style={{ color: '#666' }}>{addr}</span>
          </div>
        );
      })}
      <Pop d={d}><div style={{ fontSize: 60, textAlign: 'center', marginTop: 16, color: BAD }}>全部で {num(v.people)} 人分</div></Pop>
    </div>
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Row gap={56}>
        <div style={{ ...paper, width: 560, textAlign: 'center' }}>
          <div style={{ background: '#b3541e', color: '#fff', fontSize: 34, padding: '14px 20px' }}>年賀状の 宛名印刷</div>
          <div style={{ fontSize: 150, lineHeight: 1.3 }}>🦉</div>
          <div style={{ fontSize: 60 }}>ふくろう堂</div>
          <div style={{ fontSize: 32, color: '#777', padding: '10px 0 30px' }}>住所録を 送るだけで 印刷します</div>
        </div>
        <Pop d={at(0.1)}><Title size={80} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.14)}><Names v={EX.list} title="🦹 知らない人が 読んだ 宛名（記録）" d={at(0.3)} /></Pop>
      </Row>
      <Pop d={at(0.72)}><Title size={52}>パスワードは <span style={{ color: C.red }}>いらなかった</span></Title></Pop>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（お店も 人も 住所も 架空。通信は していない）</Title>
    </Center>
  );
};

/** URL の最後を消す */
const Url: React.FC<{ d: number; size?: number }> = ({ d, size = 44 }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start' }}>
    <div><Mono size={size}>{BASE}</Mono><Mono size={size} color={C.gold}>{TAIL}</Mono></div>
    <Pop d={d} style={{ transformOrigin: 'left' }}><Mono size={size}>{BASE}</Mono><span style={{ fontFamily: sans, fontWeight: 900, fontSize: 36, color: C.red }}>　← 最後を 消した</span></Pop>
  </div>
);
/** 返ってきた一覧（記録の first と names） */
const Listing: React.FC<{ v: Case; size?: number }> = ({ v, size = 36 }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 60, rowGap: 8 }}>
    {(v.first ?? []).map((n) => <Mono key={n} size={size} color={n.startsWith('public') ? C.gold : C.text}>{n}</Mono>)}
  </div>
);
const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Card color={C.fire} style={{ width: 1560, boxSizing: 'border-box' }}><Label>🦉 お店の ロゴの URL</Label><Url d={at(0.36)} /></Card>
      <Pop d={at(0.66)}><Card color={C.red} style={{ width: 1560, boxSizing: 'border-box' }}><Label color={C.red}>置いてある ファイルの 一覧（記録。最初の 6 個）</Label><Listing v={EX.list} /></Card></Pop>
      <Pop d={at(0.82)}><Sticker>CWE-732</Sticker></Pop>
    </Center>
  );
};

/** 倉庫。open で扉が開く */
const Store: React.FC<{ children: React.ReactNode; color: string; label: string }> = ({ children, color, label }) => (
  <Card color={color} style={{ width: 1100, boxSizing: 'border-box', textAlign: 'center' }}><Title size={42} color={color}>{label}</Title><div style={{ height: 20 }} /><Row gap={60}>{children}</Row></Card>
);
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Store color={C.gold} label="🏬 通りに 面した 倉庫">
        <Pop d={at(0.3)}><Actor icon="📦📦📦" name="住所録の 箱" size={110} /></Pop>
        <Pop d={at(0.72)}><Actor icon="🪧" name="お店の 看板" size={110} /></Pop>
      </Store>
      <Pop d={at(0.42)}><Title size={50}>お客さんから <span style={{ color: C.gold }}>預かった 物</span></Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={50}>
        <Actor icon="🚶" name="通りの人" size={130} />
        <Pop d={at(0.24)}><Actor icon="🚪" name="開けっぱなし" size={130} /></Pop>
        <Store color={C.red} label="🏬 倉庫の 中">
          <Actor icon="🪧" name="看板" size={100} />
          <Pop d={at(0.6)}><Actor icon="📋" name="一覧表" size={100} /></Pop>
          <Pop d={at(0.72)}><Actor icon="📦📦📦" name="住所録の 箱" size={100} /></Pop>
        </Store>
      </Row>
      <Pop d={at(0.84)}><Title size={56}>見せたいのは 看板だけ なのに、<span style={{ color: C.red }}>全部 見える</span></Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const w = { width: 560, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  const line = (a: string, b: string, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={w}><Title size={50}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={{ ...w, width: 860 }}><Title size={50}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={36}>
      {line('🏬 倉庫', '☁️ クラウドの 置き場', at(0.02))}
      {line('🚪 扉', '⚙️ 公開の 設定', at(0.2))}
      <Pop d={at(0.4)}><Title size={50}>大事な物を だれでも 見られる 設定にする</Title></Pop>
      <Pop d={at(0.72)}><Title size={70} color={C.red}>CWE-732</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  const chip = (k: string, v: string, d: number) => <Pop d={d}><Card color={C.fire} style={{ width: 520, boxSizing: 'border-box', textAlign: 'center', padding: '18px 24px' }}><Mono size={46} color={C.gold}>{k}</Mono><Title size={38}>{v}</Title></Card></Pop>;
  return (
    <Center gap={44}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.2) }]} fontSize={42} width={1720} />
      <Row gap={36}>{chip('*', 'だれでも・全部', at(0.3))}{chip('list', '一覧を 見る', at(0.58))}{chip('get', '中身を 開く', at(0.74))}</Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return <Center><CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.14) }, { lines: [8], at: at(0.52) }]} fontSize={42} width={1720} /></Center>;
};

const ListScene = () => {
  const at = useAt();
  const v = EX.list;
  const w = { width: 1600, boxSizing: 'border-box' as const };
  return (
    <Center gap={28}>
      <Title size={44}>🦹 ログインしていない人が 開く（記録）</Title>
      <Pop d={at(0.14)}><Card color={C.fire} style={w}><Url d={at(0.34)} size={42} /></Card></Pop>
      <Pop d={at(0.52)}>
        <Card color={C.red} style={w}>
          <Row gap={50}>
            <Title size={100} color={C.red}>{v.status}</Title>
            <Listing v={v} size={32} />
          </Row>
        </Card>
      </Pop>
      <Pop d={at(0.7)}><Title size={60} color={C.red}>{v.names} 個の 名前が 全部 並んだ<span style={{ fontSize: 32, color: C.dim }}>（画面は 最初の 6 個）</span></Title></Pop>
    </Center>
  );
};
const Attack = () => {
  const at = useAt();
  const v = EX.list;
  return (
    <Center>
      <Row gap={56}>
        <Card color={C.fire} style={{ width: 620, boxSizing: 'border-box' }}>
          <Label>上から 順に 開く（記録）</Label>
          {(v.first ?? []).filter((n) => n.startsWith('orders')).map((n, i) => <Pop key={n} d={at(0.05 + i * 0.05)} style={{ transformOrigin: 'left', lineHeight: 1.7 }}><Mono size={34}>{n}</Mono></Pop>)}
          <Pop d={at(0.32)}><Title size={56} color={C.gold}>… {v.files} 件</Title></Pop>
        </Card>
        <Pop d={at(0.42)}><Names v={v} title="🦹 読めた 宛名（記録）" d={at(0.5)} /></Pop>
      </Row>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={60}><Title size={52} color={C.dim}>壊した物：なし</Title><Pop d={at(0.12)}><Title size={52} color={C.dim}>だました相手：なし</Title></Pop></Row>
      <Pop d={at(0.34)}><Card color={C.red} style={{ width: 1300, boxSizing: 'border-box', textAlign: 'center' }}><Label>設定</Label><Mono size={56} color={C.red}>"who": "*"</Mono><Title size={48}>だれでも よい</Title></Card></Pop>
      <Pop d={at(0.7)}><Title size={54}>☁️ 「設定の とおりに 返しました」</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={60} color={C.gold}>CVE-2026-54381（2026 年 11 月 公表）</Title>
      <Pop d={at(0.24)}><Card color={C.fire} style={{ width: 1300, boxSizing: 'border-box', textAlign: 'center' }}><Label>スマート体重計の アプリ</Label><Title size={84}>⚖️ VitaFit</Title></Card></Pop>
      <Pop d={at(0.62)}><Row gap={36}><Title size={54}>☁️ クラウドの 置き場</Title><Title size={60} color={C.fire}>→</Title><Title size={54} color={C.red}>ログインなしで 一覧も 中身も</Title></Row></Pop>
    </Center>
  );
};
const Cvss = () => <CvssCard score="7.5" sev="High" source="CVSS 3.1" at={useAt()} chips={[['AV:N', 'ネットから 届く'], ['PR:N', 'ログイン なしで'], ['UI:N', '相手の 操作も いらない']]} />;
const Scale = () => {
  const at = useAt();
  const w = { width: 1300, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={36}>
      <Card style={w}><Label>置いてあった 物</Label><Title size={84}>{num(129947)} 個</Title></Card>
      <Pop d={at(0.3)}><Card color={C.red} style={w}><Label>そのうち、利用者の プロフィール画像</Label><Title size={84} color={C.red}>{num(126881)} 枚</Title></Card></Pop>
      <Pop d={at(0.72)}><Title size={52} color={GREEN}>研究者が 知らせて、10 月 30 日に 直った</Title></Pop>
      <Pop d={at(0.76)}><Title size={28} color={C.dim}>悪用されたという 発表は 見つかっていない（2026 年 12 月 26 日 時点）</Title></Pop>
    </Center>
  );
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={70}>
        <Pop d={at(0.04)}><Card color={C.gold} style={{ width: 640, boxSizing: 'border-box', textAlign: 'center' }}><Title size={42} color={C.gold}>外の ショーケース</Title><div style={{ fontSize: 150, lineHeight: 1.4 }}>🪧</div><Title size={44}>だれでも 見られる</Title></Card></Pop>
        <Pop d={at(0.38)}><Card color={GREEN} style={{ width: 760, boxSizing: 'border-box', textAlign: 'center' }}><Title size={42} color={GREEN}>倉庫（鍵つき）</Title><div style={{ fontSize: 130, lineHeight: 1.6, whiteSpace: 'nowrap' }}>🔒📋📦</div><Pop d={at(0.68)}><Title size={44}>入れるのは 👷 印刷の係だけ</Title></Pop></Card></Pop>
      </Row>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  const w = { width: 760, height: 480, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center>
      <Row gap={60}>
        <Pop d={at(0.04)}>
          <Card color={GREEN} style={w}>
            <Label>🦹 ログインしていない人（記録）</Label>
            <Pop d={at(0.18)}><Title size={150} color={GREEN}>{SO.list.status}</Title></Pop>
            <Pop d={at(0.32)}><Title size={60}>読めた 宛名 {SO.list.people} 人分</Title></Pop>
          </Card>
        </Pop>
        <Pop d={at(0.5)}>
          <Card color={C.gold} style={w}>
            <Label>いつもどおりの 仕事（記録）</Label>
            <div style={{ height: 30 }} />
            <Title size={54}>🪧 ロゴ <span style={{ color: GREEN }}>{SO.logo}</span></Title>
            <div style={{ height: 50 }} />
            <Pop d={at(0.7)}><Title size={54}>👷 印刷の係<br />宛名の表 <span style={{ color: GREEN }}>{SO.staff.files} 件</span></Title></Pop>
          </Card>
        </Pop>
      </Row>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  const w = { width: 1560, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={34}>
      <Pop d={at(0.04)}><Card color={GREEN} style={w}><Title size={50}>☁️☁️ 公開する 置き場と、しない 置き場を 分ける</Title></Card></Pop>
      <Pop d={at(0.36)}><Card color={GREEN} style={w}><Title size={50}>🛑 「公開を 止める」 スイッチを 入れる</Title><div style={{ height: 8 }} /><Title size={34} color={C.dim}>Amazon S3 なら「ブロックパブリックアクセス」</Title></Card></Pop>
      <Pop d={at(0.72)}><Card color={C.gold} style={w}><Title size={50}>🕰️ 古い 置き場は 設定を 見直す</Title><div style={{ height: 8 }} /><Title size={34} color={C.dim}>S3 で 初めから 止まっているのは、2023 年 4 月 以降に 作った 置き場</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={54}>
      <Pop d={at(0.08)}><Title size={62}>見せたいのは <span style={{ color: C.gold }}>ロゴだけ</span></Title></Pop>
      <Pop d={at(0.26)}><Title size={66} color={GREEN}>開けるのも ロゴだけに する</Title></Pop>
      <Pop d={at(0.6)}><Title size={54}>🔎 ログインしていない ブラウザで 開いて 確かめる</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-732', '大事な物の 権限の 付け間違い'], ['OWASP Top 10:2025 A01', 'アクセス制御の不備'], ['ASVS V8.2.2', 'データごとに 許可した 相手だけ']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { width: 700, height: 150, boxSizing: 'border-box' as const, textAlign: 'center' as const, padding: '18px 30px' };
  return (
    <Center gap={36}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>宛名の表は 守れる？</Title></Row>
      <Pop d={at(0.1)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [6], at: at(0.2) }]} fontSize={36} width={1560} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.68)}><Card style={w}><Label>A</Label><Title size={44}>守れる</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={w}><Label>B</Label><Title size={44}>守れない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const v = HALF.number;
  return (
    <Center gap={36}>
      <Title size={64} color={GREEN}>B　守れない</Title>
      <Pop d={at(0.14)}>
        <Card color={C.red} style={{ width: 1300, boxSizing: 'border-box' }}>
          <Label>番号を 1 番から 当てはめる（記録）</Label>
          <div><Mono size={44} color={C.dim}>一覧 → {v.status}</Mono></div>
          <div style={{ marginTop: 10 }}><Mono size={44}>orders/2026-<span style={{ color: C.gold }}>0001</span>.csv … <span style={{ color: C.gold }}>{String(v.tried).padStart(4, '0')}</span>.csv</Mono></div>
          <div style={{ marginTop: 10 }}><Mono size={44} color={C.red}>{v.files} / {v.tried} 件 開けた</Mono></div>
        </Card>
      </Pop>
      <Pop d={at(0.64)}><Title size={70} color={C.red}>{num(v.people)} 人分が 読めた</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="看板と、倉庫" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab93_public_bucket" />,
  code: Code,
  list: ListScene,
  attack: Attack,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  cve: Cve,
  cvss: Cvss,
  scale: Scale,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab93_public_bucket" at={useAt()} />,
};
