import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab66.json';

const EX = REC.exercise;
const SO = REC.solution;
type Try = { path: string; user: string | null; code: number; body: string };

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', gap }}>{children}</div>;

/** パスの中の大文字だけを赤くする */
const Path: React.FC<{ path: string; size?: number; color?: string }> = ({ path, size = 46, color = C.text }) => (
  <span style={{ whiteSpace: 'nowrap' }}>
    {[...path].map((c, i) => <Mono key={i} size={size} color={/[A-Z]/.test(c) ? C.red : color}>{c}</Mono>)}
  </span>
);

/** 1 回開いた記録：パスと、だれが開いたか／番号と中身 */
const TryRow: React.FC<{ t: Try; d: number; color: string }> = ({ t, d, color }) => (
  <Pop d={d}>
    <Card color={color} style={{ width: 1740, boxSizing: 'border-box', padding: '18px 32px', display: 'flex', alignItems: 'center', gap: 28 }}>
      <div style={{ width: 520, flexShrink: 0 }}>
        <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 28, color: C.dim }}>{t.user ? '店長（tencho）でログイン中' : 'ログインなし'}</div>
        <Path path={t.path} size={46} />
      </div>
      <div style={{ fontSize: 44, color: C.fire, fontWeight: 900 }}>→</div>
      <Mono size={54} color={color}>{t.code}</Mono>
      <div style={{ flex: 1, minWidth: 0 }}><Title size={34} color={color}>{t.body}</Title></div>
    </Card>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={48}>お店のサイト ログインなし（記録）</Title></Pop>
      <Pop d={at(0.04)}>
        <Card style={{ width: 1100, borderRadius: 60, padding: '20px 50px', boxSizing: 'border-box' }}><Path path={EX.attack.path} size={76} /></Card>
      </Pop>
      <Pop d={at(0.42)}><div style={{ fontSize: 56, lineHeight: 1, color: C.fire, fontWeight: 900 }}>↓</div></Pop>
      <Pop d={at(0.5)}><Card color={C.red}><Title size={52} color={C.red}>{EX.attack.body}</Title></Card></Pop>
      <Pop d={at(0.68)}><Title size={54}>店長だけの 注文一覧が 開いた</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={80}>「同じ」の決まりが 違う</Title>
      <Row gap={40}>
        <Pop d={at(0.12)}><Card style={{ width: 740, textAlign: 'center' }}><Label>止める側</Label><Title size={50}>/admin <span style={{ color: C.red }}>≠</span> /Admin</Title></Card></Pop>
        <Pop d={at(0.26)}><Card color={C.red} style={{ width: 740, textAlign: 'center' }}><Label>探す側</Label><Title size={50}>/admin <span style={{ color: C.red }}>＝</span> /Admin</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={46}>大文字と小文字の 扱いの不備</Title></Pop>
      <Pop d={at(0.76)}><Sticker>CWE-178</Sticker></Pop>
    </Center>
  );
};

/** ほしい物を書いた紙 */
const Slip: React.FC<{ d: number; name: string; color?: string; label?: string }> = ({ d, name, color = '#a8a29e', label = 'ほしい物' }) => (
  <Pop d={d}>
    <div style={{ minWidth: 300, boxSizing: 'border-box', background: '#faf3e0', borderRadius: 10, border: `7px solid ${color}`, padding: '20px 24px', textAlign: 'center', boxShadow: '0 20px 50px #0008', fontFamily: sans, fontWeight: 900, color: '#1c1917' }}>
      <div style={{ fontSize: 28, color: '#57534e' }}>{label}</div>
      <div style={{ fontSize: 60, lineHeight: 1.35, whiteSpace: 'nowrap' }}>{name}</div>
    </div>
  </Pop>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={40}>
        <Slip name="ハシゴ" d={at(0.05)} />
        <Arrow d={at(0.24)} />
        <Actor icon="💁" name="受付" d={at(0.26)} />
        <Arrow d={at(0.5)} />
        <Actor icon="👷" name="倉庫係" d={at(0.64)} />
        <Arrow d={at(0.8)} />
        <Actor icon="🪜" name="持ってくる" d={at(0.82)} />
      </Row>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.06)}><Card color={C.gold}><Label>受付のメモ</Label><Title size={56} color={C.gold}>キンコ は 店長だけ</Title></Card></Pop>
      <Row gap={50}>
        <Slip name="キンコ" d={at(0.5)} />
        <Arrow d={at(0.62)} />
        <Actor icon="💁" name="受付" d={at(0.1)} />
        <Pop d={at(0.8)}><Card color={GREEN}><Title size={48} color={GREEN}>メモと 同じ字 → 断る</Title></Card></Pop>
      </Row>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={34}>
        <Slip name="きんこ" d={at(0.08)} color={C.red} />
        <Arrow d={at(0.28)} />
        <Actor icon="💁" name="受付" d={at(0.28)} />
        <Arrow d={at(0.56)} />
        <Actor icon="👷" name="倉庫係" d={at(0.58)} />
        <Arrow d={at(0.84)} />
        <Actor icon="💰" name="金庫" d={at(0.86)} />
      </Row>
      <Row gap={40}>
        <Pop d={at(0.38)}><Card color={C.red} style={{ width: 720, textAlign: 'center' }}><Label>受付</Label><Title size={42}>「キンコ」とは 違う字 → 通す</Title></Card></Pop>
        <Pop d={at(0.68)}><Card color={C.red} style={{ width: 720, textAlign: 'center' }}><Label>倉庫係</Label><Title size={42}>「キンコ」と 同じ物</Title></Card></Pop>
      </Row>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['💁 受付のメモ', 'URL を見て 止めるコード', '小文字の /admin だけを 知っている'],
    ['👷 倉庫係', 'ページを 探すコード', '大文字でも 小文字でも 見つける'],
    ['✏️ キンコ ／ きんこ', '/admin ／ /Admin', '書き方が違うだけで 同じ物'],
    ['💰 金庫', '店長だけの 注文一覧', '花子さんの 住所と注文'],
  ];
  return (
    <Center gap={20}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.34, 0.62, 0.84][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1600 }}>
            <Card style={{ width: 580, padding: '22px 28px' }}><Title size={42}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '10px 28px', textAlign: 'center' }}>
              <Title size={42}>{b}</Title>
              <Title size={30} color={C.gold}>{c}</Title>
            </Card>
          </div>
        </Pop>
      ))}
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [8, 9], at: at(0.32) }]} fontSize={36} width={1780} />
    </Center>
  );
};

const Find = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIND} steps={[{ lines: [], at: 0 }, { lines: [18], at: at(0.26) }]} fontSize={34} width={1780} />
    </Center>
  );
};

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50}>直す前（記録）</Title></Pop>
      <TryRow t={EX.menu} d={at(0.24)} color={GREEN} />
      <TryRow t={EX.lower} d={at(0.44)} color={GREEN} />
      <Pop d={at(0.84)}><Title size={48} color={GREEN}>ここまでは 正しい</Title></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50} color={C.red}>直す前 × A だけ大文字（記録）</Title></Pop>
      <TryRow t={EX.lower} d={0} color={C.dim} />
      <TryRow t={EX.attack} d={at(0.12)} color={C.red} />
      <Pop d={at(0.6)}><Title size={54} color={C.red}>住所と注文が そのまま出た</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={38}>
      <Pop><Mono size={64} color={C.gold}>CVE-2024-23331</Mono></Pop>
      <Pop d={at(0.24)}><Title size={96}>Vite</Title></Pop>
      <Pop d={at(0.5)}>
        <Row gap={36}>
          <Title size={90}>👩‍💻</Title><Title size={60} color={C.fire}>→</Title><Title size={90}>🖥️</Title>
          <Title size={42} color={C.fn}>作りかけの画面を 手元で確かめる道具</Title>
        </Row>
      </Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={40}>
        <Pop d={at(0.03)}><Card style={{ width: 780, boxSizing: 'border-box', textAlign: 'center' }}><Label>見せないファイルの一覧</Label><Title size={46}>大文字と小文字を <span style={{ color: GREEN }}>区別する</span></Title></Card></Pop>
        <Pop d={at(0.4)}><Card color={C.red} style={{ width: 780, boxSizing: 'border-box', textAlign: 'center' }}><Label>Windows のファイル名</Label><Title size={46}>大文字と小文字を <span style={{ color: C.red }}>区別しない</span></Title></Card></Pop>
      </Row>
      <Pop d={at(0.72)}><Title size={52} color={C.red}>大文字を混ぜた名前で 秘密のファイルが読めた</Title></Pop>
      <Pop d={at(0.8)}><Title size={34} color={C.dim}>開発元の公式発表より（5.0.12 などで修正済み）</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="7.5" sev="High" at={at} chips={[['AV:N', 'ネットから'], ['PR:N/UI:N', 'ログインも操作も不要'], ['C:H', '秘密が読まれる']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Row gap={44}>
        <Slip name="きんこ" d={at(0.45)} />
        <Arrow d={at(0.5)} />
        <Actor icon="👷" name="倉庫係" d={at(0.5)} />
        <Arrow d={at(0.6)} />
        <Pop d={at(0.12)}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <div style={{ fontSize: 150, lineHeight: 1.1 }}>💰</div>
            <Card color={GREEN} style={{ padding: '12px 30px' }}><Title size={46} color={GREEN}>🏷️ 店長だけ</Title></Card>
          </div>
        </Pop>
      </Row>
      <Pop d={at(0.66)}><Title size={50} color={GREEN}>紙の字ではなく 渡すときに 札を見る</Title></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.16) }, { lines: [11, 12], at: at(0.42) }]} fontSize={36} width={1780} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={50} color={GREEN}>直した後（記録）</Title></Pop>
      <TryRow t={SO.attack} d={at(0.14)} color={GREEN} />
      <TryRow t={SO.tencho} d={at(0.36)} color={GREEN} />
      <Pop d={at(0.6)}><Title size={48}>{`admin の書き方 ${SO.spellings.all} 通り → 開いたのは `}<span style={{ color: GREEN }}>{SO.spellings.opened}</span></Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🔤 そろえてから 比べる', 'URL で止めるなら 探す側と同じ決まりで', 0.05],
    ['🚫 札がなければ 開かない', '付け忘れたページは だれにも見せない', 0.56],
  ];
  return (
    <Center gap={40}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1600, boxSizing: 'border-box', textAlign: 'center' }}><Title size={56}>{a}</Title><Title size={38} color={C.dim}>{b}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={62} color={C.red}>「同じ」の決まりが違うと すき間ができる</Title></Pop>
      <Pop d={at(0.6)}><Title size={62} color={GREEN}>名前ではなく 見つかった物の札で決める</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-178', '大文字と小文字の 扱いの不備'],
        ['OWASP A01:2025', 'アクセス制御の不備（近い分類）'],
        ['ASVS V8.2.1', '機能を使えるのは 権限のある人だけ'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.08)}><Card style={{ textAlign: 'center' }}><Label>直す前のコードに 1 行足す</Label><Title size={50}><Path path="/admin" size={50} /> に加えて <Path path="/Admin" size={50} /> も 止める</Title></Card></Pop>
      <Pop d={at(0.5)}><Title size={54}>これで 防げる？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.7)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>A</Label><Title size={50}>防げる</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>B</Label><Title size={50}>防げない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={72} color={GREEN}>B　防げない</Title>
      <Pop d={at(0.14)}><Title size={46}>a d m i n の 5 文字 → 2×2×2×2×2 ＝ {REC.one_more.all} 通り</Title></Pop>
      <Pop d={at(0.5)}>
        <Row gap={34}>
          {REC.one_more.examples.map((p) => <Card key={p} color={C.red} style={{ textAlign: 'center', width: 640 }}><Label>開いた（記録）</Label><Path path={p} size={56} /></Card>)}
        </Row>
      </Pop>
      <Pop d={at(0.72)}><Title size={54} color={C.red}>{`残りの ${REC.one_more.opened} 通りで 開いた（記録）`}</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="倉庫の受付" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab66_case_sensitivity" />,
  code: Code,
  find: Find,
  normal: Normal,
  attack: Attack,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab66_case_sensitivity" at={useAt()} />,
};
