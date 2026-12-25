import { useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab71.json';

const EX = REC.exercise;
const SO = REC.solution;
const MEMO = EX.phone.memo;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;

/** 口コミに載った写真（白いふちのプリント） */
const Photo: React.FC<{ size?: number; name?: string }> = ({ size = 300, name }) => (
  <div style={{ background: '#fff', borderRadius: 10, padding: 18, boxShadow: '0 18px 40px #0009' }}>
    <div style={{ width: size, height: size * 0.8, background: 'linear-gradient(#fde2e4,#fbc4ab)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.55 }}>🍰</div>
    {name && <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 32, color: '#44403c', textAlign: 'center', marginTop: 10 }}>{name}</div>}
  </div>
);

/** 写真の裏（カメラが書いたメモ） */
const Back: React.FC<{ size?: number }> = ({ size = 44 }) => (
  <div style={{ background: '#fef3c7', color: '#44403c', borderRadius: 10, padding: '34px 48px', transform: 'rotate(-2deg)', boxShadow: '0 18px 40px #0009', fontFamily: sans, fontWeight: 900, fontSize: size, lineHeight: 1.6 }}>
    📅 12 月 24 日 19:05<br />📍 撮った場所
  </div>
);

/** 中のメモの 1 行 */
const MemoRow: React.FC<{ k: string; v: string; d?: number; hot?: boolean; width?: number }> = ({ k, v, d = 0, hot, width = 1000 }) => (
  <Pop d={d}>
    <Card color={hot ? C.red : C.line} style={{ width, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 36, padding: '18px 40px' }}>
      <div style={{ width: 190, flexShrink: 0, fontFamily: sans, fontWeight: 900, fontSize: 40, color: C.dim }}>{k}</div>
      <Mono size={hot ? 54 : 44} color={hot ? C.red : C.text}>{v}</Mono>
    </Card>
  </Pop>
);

/** 1 件の記録：何を載せようとしたか → 番号と返事 */
const Sent: React.FC<{ what: string; r: { code: number; body: string }; d: number; color: string }> = ({ what, r, d, color }) => (
  <Pop d={d}>
    <Card color={color} style={{ width: 1640, boxSizing: 'border-box', padding: '30px 44px', display: 'flex', alignItems: 'center', gap: 36 }}>
      <div style={{ width: 640, flexShrink: 0, fontFamily: sans, fontWeight: 900, fontSize: 42, color: C.text }}>{what}</div>
      <Mono size={60} color={color}>{r.code}</Mono>
      <div style={{ flex: 1, fontFamily: sans, fontWeight: 900, fontSize: 40, color }}>{r.body}</div>
    </Card>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={50}>🎂 口コミの写真を 保存して 中を読む（記録）</Title></Pop>
      <Row gap={50}>
        <Pop><Photo size={420} name="花子さんの口コミ" /></Pop>
        <Arrow d={at(0.38)} />
        <Pop d={at(0.56)}>
          <Card color={C.red} style={{ textAlign: 'center', padding: '44px 60px' }}>
            <Title size={48} color={C.dim}>📍 撮った場所</Title>
            <div style={{ height: 20 }} />
            <Mono size={76} color={C.red}>{MEMO['場所']}</Mono>
          </Card>
        </Pop>
      </Row>
      {useCurrentFrame() >= at(0.56) && <Title size={30} color={C.dim}>花子さんは架空の人。場所は 例として 東京駅を入れた</Title>}
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Pop d={at(0.02)}><Card style={{ width: 560, textAlign: 'center' }}><Label>画面に出る</Label><div style={{ fontSize: 110 }}>🍰</div><Title size={54}>絵</Title></Card></Pop>
        <Pop d={at(0.2)}><Title size={90} color={C.fire}>＋</Title></Pop>
        <Pop d={at(0.3)}><Card color={C.red} style={{ width: 560, textAlign: 'center' }}><Label>画面に出ない</Label><div style={{ fontSize: 110 }}>📝</div><Title size={54} color={C.red}>メモ</Title></Card></Pop>
      </Row>
      <Pop d={at(0.6)}><Title size={50} color={C.gold}>🏠 家で撮れば 家の場所</Title></Pop>
      <Pop d={at(0.8)}><Sticker>CWE-212</Sticker></Pop>
    </Center>
  );
};

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Row gap={60}>
        <Actor icon="👩" name="花子さん" d={at(0.02)} />
        <Pop d={at(0.2)}><Photo size={220} /></Pop>
        <Arrow d={at(0.4)} />
        <Actor icon="🧑‍🍳" name="店員" d={at(0.42)} />
        <Arrow d={at(0.66)} />
        <Actor icon="📌" name="店の掲示板" d={at(0.68)} />
      </Row>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={90}>
        <div style={{ textAlign: 'center' }}><Label>表</Label><Photo size={320} /></div>
        <Pop d={at(0.14)}><div style={{ textAlign: 'center' }}><Label>裏</Label><Back size={52} /></div></Pop>
      </Row>
      <Pop d={at(0.7)}><Title size={52} color={C.red}>めくれば だれでも読める</Title></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ['👩', '花子さん', '裏のメモを 知らない', 0.02],
    ['📱', 'カメラ', '自動で 書いた', 0.36],
    ['🧑‍🍳', '店員', '表しか 見ていない', 0.7],
  ];
  return (
    <Center>
      <Row gap={50}>
        {rows.map(([i, n, t, d]) => (
          <Pop key={n} d={at(d)}><Card color={n === 'カメラ' ? C.red : C.line} style={{ width: 500, boxSizing: 'border-box', textAlign: 'center' }}><div style={{ fontSize: 130 }}>{i}</div><Title size={46}>{n}</Title><div style={{ height: 14 }} /><Title size={42} color={C.gold}>{t}</Title></Card></Pop>
        ))}
      </Row>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🍰 表の絵', '画面に出る写真', 'ブラウザが 見せるのは ここだけ'],
    ['📝 裏のメモ', 'Exif', '日時・機種・場所などの 記録'],
    ['🧑‍🍳 店員', 'サーバー', '受け取って 公開する'],
  ];
  return (
    <Center gap={26}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.34, 0.78][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1500 }}>
            <Card style={{ width: 480, padding: '28px' }}><Title size={46}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '14px 28px', textAlign: 'center' }}>
              <Title size={46}>{b}</Title>
              <Title size={32} color={C.gold}>{c}</Title>
            </Card>
          </div>
        </Pop>
      ))}
    </Center>
  );
};

const code = (snippet: typeof K.CODE, fontSize: number, ...steps: [number[], number][]) => () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={snippet} steps={[{ lines: [], at: 0 }, ...steps.map(([lines, d]) => ({ lines, at: at(d) }))]} fontSize={fontSize} width={1780} />
    </Center>
  );
};
const Code = code(K.CODE, 38, [[7, 8], 0.36], [[10], 0.68]);
const Fix = code(K.FIX, 33, [[5], 0.14], [[13, 14], 0.58]);

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={50}>直す前（記録）</Title></Pop>
      <Sent what="🖼️ メモの無い写真" r={EX.plain} d={at(0.18)} color={GREEN} />
      <Sent what="📄 写真ではないファイル" r={EX.text} d={at(0.4)} color={GREEN} />
      <Pop d={at(0.78)}><Title size={48} color={GREEN}>ここまでは 正しい</Title></Pop>
    </Center>
  );
};

/** JPEG の区画の役目 */
const ROLE: Record<string, string> = { E0: '形式', E1: '📝 メモ（Exif）', C0: '大きさ', C4: '明るさと色の表', DB: '細かさの表', DD: '区切り' };
const Inside = () => {
  const at = useAt();
  const hot = useCurrentFrame() >= at(0.72);
  return (
    <Center gap={36}>
      <Pop><Title size={50}>📱 スマホの写真の中（記録・{EX.phone.sent} バイト）</Title></Pop>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, width: 1720, justifyContent: 'center' }}>
        {EX.phone.segments.map((s, i) => {
          const memo = s.kind === 'E1';
          return (
            <Pop key={i} d={at(0.14 + i * 0.035)}>
              <Card color={memo && hot ? C.red : C.line} style={{ width: 320, boxSizing: 'border-box', padding: '20px 12px', textAlign: 'center', opacity: hot && !memo ? 0.45 : 1 }}>
                <Title size={34} color={memo && hot ? C.red : C.text}>{ROLE[s.kind]}</Title>
                <Mono size={30} color={C.dim}>{`${s.size} バイト`}</Mono>
              </Card>
            </Pop>
          );
        })}
        <Pop d={at(0.14 + EX.phone.segments.length * 0.035)}><Card style={{ width: 660, boxSizing: 'border-box', padding: '20px 12px', textAlign: 'center', opacity: hot ? 0.45 : 1 }}><Title size={34}>🍰 絵の本体</Title><Mono size={30} color={C.dim}>最後まで</Mono></Card></Pop>
      </div>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={50} color={C.red}>直す前 × スマホの写真（記録）</Title></Pop>
      <Row gap={60}>
        <Pop d={at(0.02)}><Photo size={360} name="保存した写真" /></Pop>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <MemoRow k="日時" v={MEMO['日時']} d={at(0.32)} />
          <MemoRow k="機種" v={MEMO['機種']} d={at(0.4)} />
          <MemoRow k="📍 場所" v={MEMO['場所']} d={at(0.52)} hot />
        </div>
      </Row>
      <Pop d={at(0.64)}><Title size={46} color={C.gold}>{`送った ${EX.phone.sent} バイト ＝ 公開した ${EX.phone.shown} バイト`}</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={38}>
      <Pop><Mono size={64} color={C.gold}>CVE-2019-10109</Mono></Pop>
      <Pop d={at(0.04)}><Title size={42} color={C.fn}>2019 年 5 月 NVD に公開</Title></Pop>
      <Pop d={at(0.24)}><Card color={C.fire} style={{ width: 1100, textAlign: 'center' }}><Title size={76}>GitLab</Title><div style={{ height: 12 }} /><Title size={42} color={C.dim}>コードを置いて チームで開発するソフト</Title></Card></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop d={at(0.02)}><Card color={C.gold} style={{ width: 1640, boxSizing: 'border-box', textAlign: 'center' }}><Label>原因</Label><Title size={50} color={C.gold}>🖼️ 載せた画像から 位置情報を消していなかった</Title></Card></Pop>
      <Arrow d={at(0.42)} down />
      <Pop d={at(0.48)}><Card color={C.red} style={{ width: 1640, boxSizing: 'border-box', textAlign: 'center' }}><Label>画像を見られる人に 読めたもの（入っていれば）</Label><Title size={50} color={C.red}>📍 撮った場所　📱 機器　💿 ソフトの版</Title></Card></Pop>
      <Pop d={at(0.6)}><Title size={32} color={C.dim}>NVD の説明より。11.7.8・11.8.4・11.9.2 で修正</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard source="CVSS 3.0（NVD）" score="5.3" sev="Medium" at={at} chips={[['PR:N', 'ログイン 不要'], ['C:L', '漏れる量は 一部'], ['対策', '修正版へ 更新']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={50}>
        <Pop d={at(0.02)}><Photo size={260} name="もらった写真" /></Pop>
        <Arrow d={at(0.12)} />
        <Actor icon="🖨️" name="表だけ コピー" d={at(0.14)} />
        <Arrow d={at(0.38)} />
        <Pop d={at(0.4)}><Photo size={260} name="コピーを貼る" /></Pop>
      </Row>
      <Pop d={at(0.64)}><Title size={52} color={GREEN}>裏のメモは 写らない</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={50} color={GREEN}>直した後 × 同じ写真（記録）</Title></Pop>
      <Sent what="📱 スマホの写真" r={SO.phone} d={at(0.06)} color={GREEN} />
      <Pop d={at(0.26)}>
        <Row gap={40}><Mono size={76} color={C.red}>{`${SO.phone.sent} バイト`}</Mono><Title size={70} color={C.fire}>→</Title><Mono size={76} color={GREEN}>{`${SO.phone.shown} バイト`}</Mono></Row>
      </Pop>
      <Row gap={40}>
        <Pop d={at(0.64)}><Card color={GREEN} style={{ width: 780, boxSizing: 'border-box', textAlign: 'center' }}><Label>中のメモ</Label><Title size={54} color={GREEN}>{Object.keys(SO.phone.memo).length === 0 ? '（空っぽ）' : '残っている'}</Title></Card></Pop>
        <Pop d={at(0.78)}><Card color={GREEN} style={{ width: 780, boxSizing: 'border-box', textAlign: 'center' }}><Label>絵のデータ</Label><Title size={54} color={GREEN}>{SO.phone.picture_same ? '🍰 元のまま' : '変わった'}</Title></Card></Pop>
      </Row>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['📚 画像ライブラリで 保存し直す', '自作の切り分けより 確実。Exif を引き継がずに 保存する', 0.03],
    ['🔄 向きを直してから 捨てる', '向きも Exif の中。先に絵を回さないと 横倒しになる', 0.42],
  ];
  return (
    <Center gap={40}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1640, boxSizing: 'border-box', textAlign: 'center' }}><Title size={54}>{a}</Title><Title size={38} color={C.dim}>{b}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={62} color={C.red}>写真には 画面に出ないメモが入っている</Title></Pop>
      <Pop d={at(0.48)}><Title size={62} color={GREEN}>公開する前に 絵だけの新しい写真を作る</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-212', '渡す前に 機密情報を消していない'],
        ['ASVS V14.2.8', '送られたファイルの メモを消す'],
        ['OWASP A01:2025', 'アクセス制御の不備（CWE-200 など）'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.1)}><Title size={50}>直し方を「Exif だけを消す」に変えた</Title></Pop>
      <Pop d={at(0.34)}><Card color={C.gold} style={{ textAlign: 'center' }}><Label>写真の コメントの欄</Label><Title size={54} color={C.gold}>{`「${REC.exif_only.before['コメント']}」`}</Title></Card></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.68)}><Card style={{ width: 660, height: 166, boxSizing: 'border-box', textAlign: 'center' }}><Label>A</Label><Title size={48}>一緒に消える</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={{ width: 660, height: 166, boxSizing: 'border-box', textAlign: 'center' }}><Label>B</Label><Title size={48}>残る</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={72} color={GREEN}>B　残る</Title>
      <Pop d={at(0.1)}><Label>Exif だけを消して 公開した写真のメモ（記録）</Label></Pop>
      <MemoRow k="📍 場所" v={'場所' in REC.exif_only.memo ? '残っている' : '（消えた）'} d={at(0.14)} width={1300} />
      <MemoRow k="コメント" v={REC.exif_only.memo['コメント']} d={at(0.34)} width={1300} hot />
      <Pop d={at(0.76)}><Title size={48} color={C.gold}>消すものではなく 残すものを決める</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="写真の裏のメモ" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab71_photo_location" />,
  code: Code,
  normal: Normal,
  inside: Inside,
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
  outro: () => <OutroCard lab="lab71_photo_location" at={useAt()} />,
};
