import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab77.json';

type Reply = { shop: string; status: number; text: string };
const EX = REC.exercise.manual;
const SO = REC.solution.manual;
const ICON: Record<string, string> = { ケーキ屋: '🍰', 花屋: '💐', 美容室: '💇', パン屋: '🥐', 本屋: '📚' };

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;

/** お店 1 軒のカメラと、返事（記録のステータスと文） */
const Shop: React.FC<{ r: Reply; pass: string; color: string; d?: number; passSize?: number }> = ({ r, pass, color, d = 0, passSize = 34 }) => (
  <Pop d={d}>
    <div style={{ width: 1680, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 30, background: C.panel, border: `3px solid ${color}`, borderRadius: 22, padding: '13px 36px', boxShadow: '0 24px 60px #0008', whiteSpace: 'nowrap' }}>
      <div style={{ width: 330, flexShrink: 0, fontFamily: sans, fontWeight: 900, fontSize: 38, color: C.text }}>{ICON[r.shop]} {r.shop}</div>
      <div style={{ width: 400, flexShrink: 0 }}><Mono size={passSize} color={C.gold}>{pass}</Mono></div>
      <div style={{ width: 100, flexShrink: 0 }}><Mono size={38} color={color}>{r.status}</Mono></div>
      <div style={{ flex: 1, fontFamily: sans, fontWeight: 900, fontSize: 36, color }}>{r.status === 200 ? '📹 ' : ''}{r.text}</div>
    </div>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  const r = EX.rows[0];
  return (
    <Center gap={34}>
      <Pop>
        <div style={{ width: 1300, background: C.panel, border: `3px solid ${C.line}`, borderRadius: 22, overflow: 'hidden', boxShadow: '0 24px 60px #0008' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 34px', borderBottom: `2px solid ${C.line}`, fontFamily: sans, fontWeight: 900, fontSize: 34, color: C.text }}>
            <span>📹 {r.shop}の 防犯カメラ</span><span style={{ color: C.fn }}>ログイン</span>
          </div>
          <div style={{ padding: '30px 40px', display: 'flex', flexDirection: 'column', gap: 26 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
              <div style={{ width: 260, flexShrink: 0, fontFamily: sans, fontWeight: 900, fontSize: 34, color: C.dim }}>パスワード</div>
              <div style={{ flex: 1, height: 76, display: 'flex', alignItems: 'center', background: '#0a0a0e', borderRadius: 12, padding: '0 26px' }}>
                <Pop d={at(0.3)}><Mono size={44} color={C.gold}>{EX.password}</Mono></Pop>
              </div>
            </div>
            <Pop d={at(0.66)}><Row gap={30}><Mono size={52} color={C.red}>{r.status}</Mono><Title size={52} color={C.red}>{r.text}</Title></Row></Pop>
          </div>
        </div>
      </Pop>
      <Pop d={at(0.76)}><Sticker size={56}>1 回で 開いた</Sticker></Pop>
      <Pop d={at(0.66)}><Title size={32} color={C.dim}>手元のテスト用アプリの記録</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop d={at(0.16)}>
        <Card color={C.gold} style={{ width: 1240, boxSizing: 'border-box', textAlign: 'center' }}>
          <Label>📖 カメラの説明書</Label>
          <Title size={44}>買ったときの パスワード</Title>
          <div style={{ marginTop: 18 }}><Mono size={76} color={C.gold}>{EX.password}</Mono></div>
        </Card>
      </Pop>
      <Row gap={70}>
        <Pop d={at(0.72)}><Title size={54} color={C.red}>お店は 変えていなかった</Title></Pop>
        <Pop d={at(0.84)}><Sticker>CWE-1393</Sticker></Pop>
      </Row>
    </Center>
  );
};

/** スーツケースのダイヤル */
const Dial: React.FC<{ nums: string[]; color?: string }> = ({ nums, color = C.gold }) => (
  <Row gap={18}>
    {nums.map((n, i) => (
      <div key={i} style={{ width: 110, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0e', border: `4px solid ${color}`, borderRadius: 16 }}><Mono size={84} color={color}>{n}</Mono></div>
    ))}
  </Row>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={90}>
        <Actor icon="🧳" name="新しいスーツケース" size={170} />
        <Pop d={at(0.3)}><Dial nums={['0', '0', '0']} /></Pop>
      </Row>
      <Pop d={at(0.62)}><Card style={{ textAlign: 'center' }}><Title size={48}>📖「自分の番号に 変えてください」</Title></Card></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={90}>
        <Actor icon="🧳" name="変えずに 旅行へ" size={150} />
        <Pop d={at(0.24)}><Title size={56} color={GREEN}>🔒 鍵は 掛かっている</Title></Pop>
      </Row>
      <Pop d={at(0.48)}>
        <Card color={C.red} style={{ display: 'flex', alignItems: 'center', gap: 50 }}>
          <Title size={48}>🕵️ 最初に 試す番号</Title>
          <Dial nums={['0', '0', '0']} color={C.red} />
        </Card>
      </Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🧳 スーツケース', '📹 カメラ', 0.02],
    ['🔢 000', '📖 買ったときの パスワード', 0.2],
  ];
  return (
    <Center gap={36}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1560 }}>
            <Card style={{ width: 560, boxSizing: 'border-box' }}><Title size={50}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1 }}><Title size={50}>{b}</Title></Card>
          </div>
        </Pop>
      ))}
      <Pop d={at(0.7)}><Title size={52} color={C.red}>みんな同じで 知られている</Title></Pop>
    </Center>
  );
};

const code = (snippet: typeof K.CODE, fontSize: number, ...steps: [number[], number][]) => () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={snippet} maxLines={14} steps={[{ lines: [], at: 0 }, ...steps.map(([lines, d]) => ({ lines, at: at(d) }))]} fontSize={fontSize} width={1700} />
    </Center>
  );
};
const Code = code(K.CODE, 34, [[8, 9], 0.18], [[16, 17], 0.6]);
const Fix = code(K.FIX, 30, [[8, 9], 0.14], [[16, 17, 18], 0.54]);

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <Pop><Title size={44} color={C.red}>直す前（記録）　説明書のパスワードを 1 回ずつ</Title></Pop>
      {EX.rows.map((r, i) => <Shop key={r.shop} r={r} pass={EX.password} color={r.status === 200 ? C.red : C.dim} d={at(0.06 + i * 0.05)} />)}
      <Pop d={at(0.68)}><Title size={48} color={C.red}>{EX.rows.length} 軒のうち {EX.opened} 軒が 開いた</Title></Pop>
    </Center>
  );
};

const Worse = () => {
  const at = useAt();
  const card = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={34}>
      <Pop><Card color={C.red} style={card}><Title size={50}>🎯 1 回で 当たる</Title></Card></Pop>
      <Pop d={at(0.18)}><Title size={46} color={C.dim}>→ 試せる回数の制限では 止まらない</Title></Pop>
      <Pop d={at(0.54)}><Card color={C.red} style={card}><Title size={50}>📖 1 つ 覚えれば</Title></Card></Pop>
      <Pop d={at(0.68)}><Title size={46} color={C.red}>→ 同じ機種の 変えていないカメラが みんな開く</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Mono size={60} color={C.gold}>CVE-2023-6448</Mono></Pop>
      <Pop d={at(0.04)}><Title size={42} color={C.fn}>2023 年 11 月　アメリカの水道施設</Title></Pop>
      <Pop d={at(0.34)}>
        <Card color={C.fire} style={{ width: 1400, boxSizing: 'border-box', textAlign: 'center' }}>
          <Title size={58}>🚰 Unitronics の制御装置（PLC）</Title>
          <div style={{ marginTop: 12 }}><Title size={38} color={C.dim}>機械を 動かす装置</Title></div>
        </Card>
      </Pop>
      <Pop d={at(0.7)}><Row gap={30}><Title size={46}>買ったときの パスワード</Title><Mono size={72} color={C.red}>1111</Mono></Row></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  const card = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={30}>
      <Pop d={at(0.02)}><Card style={card}><Title size={48}>🔌 すぐに切り離して 手動に切り替え</Title></Card></Pop>
      <Pop d={at(0.38)}><Card color={GREEN} style={card}><Title size={48} color={GREEN}>💧 飲み水に 分かっている危険は無し</Title></Card></Pop>
      <Pop d={at(0.7)}><Card color={C.red} style={card}><Title size={56} color={C.red}>侵入された装置　少なくとも 75 台</Title></Card></Pop>
      <Pop d={at(0.7)}><Title size={32} color={C.dim}>CISA の発表より（75 台は 2023 年 11 月〜2024 年 1 月の合計）</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="9.8" sev="Critical" source="CVSS 3.1（NVD の評価）" at={at} chips={[['AV:N', 'ネットワーク越し'], ['AC:L', '難しい条件 なし'], ['PR:N', '事前の権限 不要']]} />;
};

const St4 = () => {
  const at = useAt();
  const nums = [['4', '7', '2'], ['9', '0', '5'], ['1', '8', '6']];
  return (
    <Center gap={44}>
      <Row gap={70}>
        {nums.map((n, i) => <Pop key={i} d={at(0.06 + i * 0.08)}><div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}><div style={{ fontSize: 110 }}>🧳</div><Dial nums={n} color={GREEN} /></div></Pop>)}
      </Row>
      <Pop d={at(0.54)}><Card color={GREEN} style={{ textAlign: 'center' }}><Title size={48} color={GREEN}>自分の番号を決めるまで 荷物を入れられない</Title></Card></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={18}>
      <Pop><Title size={44} color={GREEN}>直した後（記録）　同じ 5 軒に 入れる</Title></Pop>
      {SO.rows.map((r, i) => <Shop key={r.shop} r={r} pass={SO.password} color={GREEN} d={at(0.08 + i * 0.05)} />)}
      <Pop d={at(0.54)}><Title size={48} color={GREEN}>開いたのは {SO.opened} 軒</Title></Pop>
    </Center>
  );
};

const Owner = () => {
  const at = useAt();
  const when = [0.04, 0.38, 0.72, 0.8];
  return (
    <Center gap={22}>
      <Pop><Title size={44} color={GREEN}>直した後（記録）　🍰 ケーキ屋の 持ち主</Title></Pop>
      {REC.solution.owner.steps.map((s, i) => {
        const color = s.status === 200 ? GREEN : C.gold;
        return (
          <Pop key={i} d={at(when[i])}>
            <div style={{ width: 1760, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 28, background: C.panel, border: `3px solid ${color}`, borderRadius: 22, padding: '18px 34px', whiteSpace: 'nowrap', fontFamily: sans, fontWeight: 900, fontSize: 34 }}>
              <div style={{ width: 170, flexShrink: 0, color: C.text }}>{s.what === '見る' ? '📹 見る' : '🔑 決める'}</div>
              <div style={{ width: 210, flexShrink: 0, color: C.dim }}>{s.input === REC.solution.owner.label ? 'シールのまま' : '自分で決めた'}</div>
              <div style={{ width: 360, flexShrink: 0 }}><Mono size={32} color={C.gold}>{s.input}</Mono></div>
              <div style={{ width: 80, flexShrink: 0 }}><Mono size={36} color={color}>{s.status}</Mono></div>
              <div style={{ flex: 1, color, fontSize: 30 }}>{s.text}</div>
            </div>
          </Pop>
        );
      })}
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const card = { width: 1560, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={32}>
      <Pop d={at(0.02)}><Card color={GREEN} style={card}><Label>🛠️ 作る人</Label><Title size={48} color={GREEN}>見本の admin / admin を 本番に残さない</Title></Card></Pop>
      <Pop d={at(0.46)}><Card color={GREEN} style={card}><Label>🏠 使う人</Label><Title size={48} color={GREEN}>最初に パスワードを変える</Title></Card></Pop>
      <Pop d={at(0.68)}><Card color={GREEN} style={card}><Title size={48} color={GREEN}>🌐 管理画面を インターネットに出さない</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={64}>買ったときのパスワードは 秘密ではない</Title></Pop>
      <Pop d={at(0.46)}><Title size={64} color={GREEN}>1 台ごとに 違うものに</Title></Pop>
      <Pop d={at(0.72)}><Title size={64} color={GREEN}>変えるまで 使えない作りに</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-1393', '買ったときのパスワードを使う'],
        ['OWASP A07:2025', '認証の失敗'],
        ['ASVS V6.4.1', '初期パスワードを 使い続けさせない'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.08)}>
        <Card style={{ textAlign: 'center' }}>
          <Label>直す前のコードで 全部のカメラを これに変えた</Label>
          <Row gap={34}><Mono size={42} color={C.dim}>{EX.password}</Mono><Arrow /><Mono size={52} color={C.gold}>{REC.strong.password}</Mono></Row>
        </Card>
      </Pop>
      <Pop d={at(0.58)}><Title size={54}>これで 防げる？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.74)}><Card style={{ width: 600, height: 176, boxSizing: 'border-box', textAlign: 'center' }}><Label>A</Label><Title size={50}>防げる</Title></Card></Pop>
        <Pop d={at(0.86)}><Card style={{ width: 600, height: 176, boxSizing: 'border-box', textAlign: 'center' }}><Label>B</Label><Title size={50}>防げない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={16}>
      <Title size={60} color={GREEN}>B　防げない</Title>
      {REC.strong.rows.map((r, i) => <Shop key={r.shop} r={r} pass={REC.strong.password} color={r.status === 200 ? C.red : C.dim} d={at(0.12 + i * 0.03)} />)}
      <Pop d={at(0.42)}><Title size={42} color={C.red}>長くても 全部同じで 説明書に載っている（記録）</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="000 のスーツケース" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab77_default_password" />,
  code: Code,
  attack: Attack,
  worse: Worse,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  owner: Owner,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab77_default_password" at={useAt()} />,
};
