import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab94.json';

type Case = { form: { work: string; args: (string | number)[] }; reply: string[]; people: number; top: string };
const EX: Record<'normal' | 'attack' | 'other', Case> = REC.exercise;
const HALF: Record<'normal' | 'attack' | 'other', Case> = REC.halfway;
const SO: Record<'normal' | 'attack' | 'other', Case> = REC.solution;
const INK = '#222';
const BAD = '#c1121f';

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const paper = { background: '#fff', borderRadius: 22, overflow: 'hidden', fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 24px 60px #0008', boxSizing: 'border-box' as const };
const box = (width: number) => ({ width, boxSizing: 'border-box' as const, textAlign: 'center' as const });

/** スキー場のトップページ（記録の top） */
const Site: React.FC<{ top: string; width?: number }> = ({ top, width = 640 }) => {
  const closed = top !== REC.top;
  const [name, open] = top.split(' ');
  return (
    <div style={{ ...paper, width, textAlign: 'center' }}>
      <div style={{ background: closed ? '#555' : '#2b6cb0', color: '#fff', fontSize: 30, padding: '10px 20px' }}>トップページ</div>
      <div style={{ fontSize: 90, lineHeight: 1.3 }}>{closed ? '🚫' : '⛷️'}</div>
      <div style={{ fontSize: closed ? 72 : 42, color: closed ? BAD : INK }}>{closed ? top : name}</div>
      <div style={{ fontSize: 32, color: '#777', padding: '4px 0 22px' }}>{closed ? '（書き換えられた 後）' : `${open} オープン`}</div>
    </div>
  );
};
/** 返事に並んだ予約（記録の reply と people） */
const Bookings: React.FC<{ v: Case; width?: number; d?: number; size?: number }> = ({ v, width = 820, d = 0, size = 38 }) => (
  <div style={{ ...paper, width, background: '#fffbea' }}>
    <div style={{ background: BAD, color: '#fff', fontSize: 32, padding: '10px 28px' }}>返ってきた 予約（記録）</div>
    <div style={{ padding: '12px 32px 18px' }}>
      {v.reply.map((l) => {
        const [name, tel] = l.split(',');
        return (
          <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: size, lineHeight: 1.6, borderBottom: '2px solid #e6dfc4', whiteSpace: 'nowrap' }}>
            <span>{name}</span>
            <span style={{ color: '#666' }}>{tel}</span>
          </div>
        );
      })}
      <Pop d={d}><div style={{ fontSize: 54, textAlign: 'center', marginTop: 12, color: BAD }}>全部で {v.people} 人分</div></Pop>
    </div>
  </div>
);
/** 送った申込書（記録の form） */
const Form: React.FC<{ v: Case; bad?: boolean; width?: number; size?: number }> = ({ v, bad, width = 1600, size = 38 }) => (
  <Card color={bad ? C.red : C.fire} style={{ width, boxSizing: 'border-box', padding: '20px 36px' }}>
    <Label>📝 送った 申込書</Label>
    <div><Mono size={size} color={C.dim}>work: </Mono><Mono size={size} color={bad ? C.red : C.gold}>{`"${v.form.work}"`}</Mono></div>
    <div><Mono size={size} color={C.dim}>args: </Mono><Mono size={size}>{v.form.args.length ? JSON.stringify(v.form.args).slice(1, -1) : '（なし）'}</Mono></div>
  </Card>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={36}>
        <Card color={C.fire} style={{ ...box(270), padding: '28px 16px' }}><div style={{ fontSize: 110, lineHeight: 1.3 }}>📝</div><Title size={42}>申込書<br />1 通</Title></Card>
        <Title size={80} color={C.fire}>→</Title>
        <Pop d={at(0.24)}><Bookings v={EX.attack} width={700} size={34} d={at(0.34)} /></Pop>
        <Pop d={at(0.66)}><Site top={EX.attack.top} width={520} /></Pop>
      </Row>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（スキー場も 人も 電話番号も 架空。通信は していない）</Title>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={70}>ログイン：<span style={{ color: C.red }}>していない</span></Title>
      <Pop d={at(0.24)}><Card color={C.fire} style={box(1200)}><Label>同じ 考え方の 弱点が 見つかった</Label><Title size={110}>⚛️ React</Title></Card></Pop>
      <Pop d={at(0.76)}><Sticker size={56}>React2Shell（CVE-2025-55182）</Sticker></Pop>
    </Center>
  );
};

const Soft = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={64}>⚛️ React ＝ Web の 画面を 作る 部品</Title>
      <Row gap={50}>
        <Pop d={at(0.62)}><Card style={box(520)}><div style={{ fontSize: 120, lineHeight: 1.3 }}>🖥️</div><Title size={46}>ブラウザ</Title></Card></Pop>
        <Pop d={at(0.68)}><div style={{ textAlign: 'center' }}><Title size={40} color={C.gold}>データ</Title><Title size={90} color={C.fire}>→</Title></div></Pop>
        <Pop d={at(0.3)}><Card color={C.gold} style={box(680)}><div style={{ fontSize: 120, lineHeight: 1.3 }}>🗄️⚛️</div><Title size={46}>サーバーの React</Title><Pop d={at(0.84)}><Title size={40} color={C.gold}>届いた データを 読み解く</Title></Pop></Card></Pop>
      </Row>
    </Center>
  );
};
const Event = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Title size={64} color={C.gold}>2025 年 12 月 3 日 公表</Title>
      <Row gap={50}>
        <Pop d={at(0.3)}><Actor icon="✉️" name="細工した データ 1 通" size={130} /></Pop>
        <Pop d={at(0.5)}><Title size={90} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.54)}><Card color={C.red} style={box(900)}><Title size={50}>🔓 ログイン なしで</Title><div style={{ height: 16 }} /><Pop d={at(0.68)}><Title size={44} color={C.red}>サーバーで 好きな プログラムが 動く</Title></Pop></Card></Pop>
      </Row>
      <Pop d={at(0.6)}><Title size={34} color={C.dim}>影響：React Server Components 19.0.0・19.1.0・19.1.1・19.2.0</Title></Pop>
    </Center>
  );
};
const Cvss = () => <CvssCard score="10.0" sev="Critical" source="CVSS 3.1" at={useAt()} chips={[['AV:N', 'ネットから 届く'], ['PR:N', 'ログイン なしで'], ['UI:N', '相手の 操作も いらない']]} />;
const Spread = () => {
  const at = useAt();
  const line = (when: string, what: string, d: number, color: string) => (
    <Pop d={d}><Card color={color} style={{ width: 1600, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 50, padding: '26px 44px' }}><div style={{ width: 380 }}><Title size={50} color={color}>{when}</Title></div><Title size={46}>{what}</Title></Card></Pop>
  );
  return (
    <Center gap={34}>
      {line('数時間 後', '攻撃の 試みが 見つかる（AWS の 発表）', at(0.02), C.fire)}
      {line('2 日 後', 'CISA の「悪用を 確認」リストに 載る', at(0.28), C.gold)}
      {line('その後', '身代金を 要求する 攻撃にも 使われた（CISA）', at(0.7), C.red)}
    </Center>
  );
};

const Slip: React.FC<{ who: string; color: string }> = ({ who, color }) => (
  <div style={{ ...paper, width: 420, padding: '26px 34px', textAlign: 'center' }}><div style={{ fontSize: 40, borderBottom: '3px solid #ccc', paddingBottom: 12 }}>申込書</div><div style={{ fontSize: 34, color: '#777', marginTop: 20 }}>担当</div><div style={{ fontSize: 64, color }}>{who}</div></div>
);
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={60}>
        <Pop d={at(0.08)}><Slip who="予約係" color="#2b6cb0" /></Pop>
        <Pop d={at(0.46)}><Actor icon="🙋" name="受付" size={150} /></Pop>
        <Pop d={at(0.6)}><div style={{ textAlign: 'center' }}><Title size={38} color={C.gold}>名前で 呼ぶ</Title><Title size={90} color={C.fire}>→</Title></div></Pop>
        <Pop d={at(0.68)}><Actor icon="👩‍💼" name="予約係" size={150} /></Pop>
      </Row>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Row gap={60}>
        <Pop d={at(0.04)}><Slip who="金庫番" color={BAD} /></Pop>
        <Actor icon="🙋" name="受付" size={150} />
        <Pop d={at(0.38)}><div style={{ textAlign: 'center' }}><Title size={38} color={C.gold}>名前で 呼ぶ</Title><Title size={90} color={C.fire}>→</Title></div></Pop>
        <Pop d={at(0.42)}><Card color={C.red} style={box(420)}><div style={{ fontSize: 140, lineHeight: 1.3, whiteSpace: 'nowrap' }}>💂💰</div><Title size={46}>奥の 金庫番</Title></Card></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={56}>窓口の 係か どうかを <span style={{ color: C.red }}>確かめていない</span></Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.26) }, { lines: [8], at: at(0.74) }]} fontSize={42} width={1720} />
      <Pop d={at(0.36)}><Row gap={30}><Mono size={42} color={C.gold}>form["work"]</Mono><Title size={42}>＝ 申込書に 書かれた 名前</Title></Row></Pop>
    </Center>
  );
};
const Desk = () => {
  const at = useAt();
  const item = (name: string, what: string, color: string, d: number) => (
    <Pop d={d}><Card color={color} style={{ width: 1500, boxSizing: 'border-box', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 40px' }}><Mono size={44} color={color}>{name}</Mono><Title size={42}>{what}</Title></Card></Pop>
  );
  return (
    <Center gap={18}>
      <Title size={48}>📁 desk.py に 入っている 物</Title>
      {item('reserve', '🪟 窓口：リフト券の 予約', GREEN, at(0.12))}
      {item('stock', '🪟 窓口：残りの 枚数', GREEN, at(0.22))}
      {item('getoutput', '🔧 コマンドを 動かす 道具', C.red, at(0.44))}
      {item('all_bookings', '🚪 奥：予約の 一覧の 印刷', C.dim, at(0.32))}
      <Pop d={at(0.72)}><Title size={42} color={C.dim}>getoutput は、受付票に 今日の 日付を 入れるために 読み込んだ</Title></Pop>
    </Center>
  );
};
const Attack = () => {
  const at = useAt();
  const v = EX.attack;
  return (
    <Center gap={28}>
      <Pop d={at(0.04)}><Form v={v} bad size={38} width={1560} /></Pop>
      <Row gap={50}>
        <Pop d={at(0.38)}><Bookings v={v} d={at(0.5)} size={34} width={860} /></Pop>
        <Pop d={at(0.68)}><Site top={v.top} width={620} /></Pop>
      </Row>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.02)}><Card color={C.red} style={box(1400)}><Label>動かす 物を 選んでいたのは</Label><Title size={76} color={C.red}>✉️ 送ってきた 人</Title></Card></Pop>
      <Pop d={at(0.5)}><Title size={56}>頼む つもりの なかった 物まで <span style={{ color: C.red }}>呼べてしまう</span></Title></Pop>
    </Center>
  );
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={70}>
        <Actor icon="🙋" name="受付" size={150} />
        <Pop d={at(0.12)}><div style={{ ...paper, width: 520, textAlign: 'center', paddingBottom: 26 }}><div style={{ background: '#15803d', color: '#fff', fontSize: 40, padding: '12px 0' }}>窓口の 係の 名簿</div><div style={{ fontSize: 52, lineHeight: 1.7, marginTop: 10 }}>予約係<br />残り枚数の 係</div></div></Pop>
        <Pop d={at(0.5)}><Card color={C.red} style={box(500)}><Title size={50} color={C.red}>金庫番 ✕</Title><div style={{ height: 14 }} /><Title size={40}>名簿に ない</Title></Card></Pop>
      </Row>
      <Pop d={at(0.68)}><Title size={60} color={GREEN}>呼びに 行かずに 断る</Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return <Center><CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.14) }, { lines: [10, 11], at: at(0.58) }]} fontSize={38} width={1720} /></Center>;
};
const FixRec = () => {
  const at = useAt();
  const v = SO.attack;
  return (
    <Center gap={28}>
      <Form v={v} size={36} width={1560} />
      <Row gap={50}>
        <Pop d={at(0.16)}><Card color={GREEN} style={{ ...box(860), padding: '24px 30px' }}><Label>返事（記録）</Label><Title size={44}>「{v.reply[0]}」</Title><div style={{ height: 14 }} /><Pop d={at(0.26)}><Title size={60} color={GREEN}>読まれた 予約 {v.people} 人分</Title></Pop></Card></Pop>
        <Pop d={at(0.46)}><Site top={v.top} width={620} /></Pop>
      </Row>
      <Pop d={at(0.68)}><Title size={38}>ふつうの 予約 → <span style={{ color: GREEN }}>{SO.normal.reply[0]}</span></Title></Pop>
    </Center>
  );
};
const Real = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={60}>⚛️ React の 修正版</Title>
      <Row gap={40}>
        <Pop d={at(0.18)}><Card color={C.gold} style={box(420)}><Title size={46}>✉️ 届いた 名前</Title></Card></Pop>
        <Title size={70} color={C.fire}>→</Title>
        <Pop d={at(0.38)}><Card color={GREEN} style={box(720)}><Mono size={48} color={GREEN}>hasOwnProperty</Mono><Title size={42}>自分の 持ち物か？</Title></Card></Pop>
        <Title size={70} color={C.fire}>→</Title>
        <Pop d={at(0.76)}><Card style={box(300)}><Title size={46}>使う</Title></Card></Pop>
      </Row>
      <Title size={34} color={C.dim}>最初に 直った版：19.0.1・19.1.2・19.2.1（2025 年 12 月 3 日）</Title>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop d={at(0.04)}><Card color={GREEN} style={box(1560)}><Title size={50}>⬆️ サーバーで 動かしているなら、いちばん 新しい 版に</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>Next.js など、React を 含む 土台も いっしょに</Title></Card></Pop>
      <Pop d={at(0.42)}><Card color={C.gold} style={box(1560)}><Title size={50}>🩹 あとから 別の 弱点も 直っている</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>サービスの 停止・ソースコードが 見える（CVE-2025-55184 など）</Title></Card></Pop>
      <Pop d={at(0.68)}><Card style={box(1560)}><Title size={50}>🖥️ ブラウザだけで 動く React は 対象外</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={54}>
      <Pop d={at(0.08)}><Title size={62}>届いた 名前で 動かす 物を <span style={{ color: C.red }}>選ばない</span></Title></Pop>
      <Pop d={at(0.36)}><Title size={66} color={GREEN}>選ぶなら 名簿の 中から だけ</Title></Pop>
      <Pop d={at(0.62)}><Title size={54}>📢 大きな 弱点の 知らせは その日の うちに 確かめる</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CVE-2025-55182', 'React2Shell'], ['CWE-502', '信頼できない データを 読み解く'], ['OWASP Top 10:2025 A08', 'ソフトウェアや データの 完全性'], ['ASVS V1.5.2・V15.2.1', '許可した 種類だけ・部品の 更新']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(700), height: 150, padding: '18px 30px' };
  return (
    <Center gap={36}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>予約の 一覧は 守れる？</Title></Row>
      <Pop d={at(0.1)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [7, 8], at: at(0.2) }]} fontSize={36} width={1560} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.68)}><Card style={w}><Label>A</Label><Title size={44}>守れる</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={w}><Label>B</Label><Title size={44}>守れない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const v = HALF.other;
  return (
    <Center gap={30}>
      <Title size={60} color={GREEN}>B　守れない</Title>
      <Row gap={40}>
        <Pop d={at(0.12)}><Form v={v} bad width={680} size={40} /></Pop>
        <Pop d={at(0.42)}><Bookings v={v} width={800} size={32} d={at(0.46)} /></Pop>
      </Row>
      <Pop d={at(0.68)}><Title size={52}>断る 名前ではなく、<span style={{ color: GREEN }}>通す 名前を 決める</span></Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="どんなソフトで、何が起きたか" />,
  soft: Soft,
  event: Event,
  cvss: Cvss,
  spread: Spread,
  ch2: () => <ChapterCard no="2" title="受付と、申込書" />,
  st1: St1,
  st2: St2,
  ch3: () => <ChapterCard no="3" title="手元で再現する" sub="labs/lab94_window_roster" />,
  code: Code,
  desk: Desk,
  attack: Attack,
  why: Why,
  ch4: () => <ChapterCard no="4" title="どう直されたか" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  real: Real,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab94_window_roster" at={useAt()} />,
};
