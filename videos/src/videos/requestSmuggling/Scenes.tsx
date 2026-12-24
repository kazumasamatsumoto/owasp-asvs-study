import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab60.json';

const EX = REC.exercise;
const SO = REC.solution;
type Sent = { raw: string; reply: string | null; left: string; reviews: string[] };

/** 記録の生の文字を、1 行ずつの文字列にする（終わりの空の行は落とす） */
const rows = (raw: string) => raw.replace(/(\r\n)+$/, '').split('\r\n');

/** 線に届いた文字。paint(行) で色を決める */
const Raw: React.FC<{ raw: string; paint?: (line: string, i: number) => string; size?: number }> = ({ raw, paint, size = 32 }) => (
  <div style={{ display: 'flex', flexDirection: 'column' }}>
    {rows(raw).map((l, i) => (
      <div key={i} style={{ height: size * 1.35 }}><Mono size={size} color={paint ? paint(l, i) : C.text}>{l || ' '}</Mono></div>
    ))}
  </div>
);

/** 送った 1 回の記録（誰が・何を・返事） */
const SentRow: React.FC<{ who: string; what: string; v: Sent; d: number; bad?: boolean }> = ({ who, what, v, d, bad }) => {
  const reply = v.reply ?? '';
  const color = bad ? C.red : reply.startsWith('4') ? C.gold : GREEN;
  return (
    <Pop d={d}>
      <Card color={bad ? C.red : C.line} style={{ width: 1720, padding: '20px 32px', display: 'flex', alignItems: 'center', gap: 28 }}>
        <div style={{ width: 460, flexShrink: 0, fontFamily: sans, fontWeight: 900, fontSize: 38, color: C.text }}>{who}</div>
        <div style={{ flex: 1 }}><Mono size={32} color={C.fn}>{what}</Mono></div>
        <div style={{ width: 600, flexShrink: 0, textAlign: 'center' }}>
          <Mono size={46} color={color}>{reply.slice(0, 3)}</Mono>
          <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 32, color }}>{reply.slice(4)}</div>
        </div>
      </Card>
    </Pop>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <Pop><Title size={56}>⭐ 口コミのページに 載ったもの（記録）</Title></Pop>
      <Pop d={at(0.2)}>
        <Card color={C.red} style={{ width: 1300 }}>
          <Raw raw={EX.attack[1].reviews[0]} size={50} paint={(l) => (l.startsWith('Cookie') ? C.red : C.dim)} />
        </Card>
      </Pop>
      <Pop d={at(0.6)}><Title size={54} color={C.red}>花子さんの Cookie（ログインの印）</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={76}>HTTP リクエストスマグリング</Title>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Actor icon="🖥️" name="前のサーバー" d={at(0.35)} />
        <Pop d={at(0.55)}><Card color={C.red} style={{ width: 620, textAlign: 'center' }}><Title size={46} color={C.red}>切れ目が ずれる</Title><Title size={34} color={C.dim}>どこまでが 1 件？</Title></Card></Pop>
        <Actor icon="🗄️" name="後ろのサーバー" d={at(0.4)} />
      </div>
      <Pop d={at(0.75)}><Sticker>CWE-444</Sticker></Pop>
    </Center>
  );
};

/** 巻紙の 1 切れ */
const Paper: React.FC<{ children: React.ReactNode; d?: number; bg?: string; w?: number }> = ({ children, d = 0, bg = '#f3e9d2', w = 420 }) => (
  <Pop d={d}>
    <div style={{ width: w, height: 170, background: bg, color: '#222', fontFamily: sans, fontWeight: 900, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', lineHeight: 1.35, padding: '0 16px' }}>{children}</div>
  </Pop>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 90 }}>
        <Actor icon="🙋" name="受付" />
        <Arrow d={at(0.4)} />
        <Actor icon="🧑‍💼" name="奥の係" d={at(0.45)} />
      </div>
      <div style={{ display: 'flex' }}>
        <Paper d={at(0.12)}>太郎さんの手紙</Paper>
        <Paper d={at(0.2)} bg="#e6d8b8">次郎さんの手紙</Paper>
        <Paper d={at(0.28)}>花子さんの手紙</Paper>
      </div>
      <Pop d={at(0.7)}><Title size={46} color={C.gold}>✂️ 切れ目は 奥の係が 自分で決める</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ display: 'flex' }}>
        <Paper w={620}>全部で 8 行<br />…おわり</Paper>
        <Paper w={620} bg="#f0a8a8" d={at(0.12)}>次の文を 口コミに載せて：</Paper>
      </div>
      <Pop d={at(0.35)}><Card style={{ width: 1240, textAlign: 'center' }}><Label>🙋 受付は「全部で 8 行」を信じる</Label><Title size={44}>ここまで全部で 1 通</Title></Card></Pop>
      <Pop d={at(0.68)}><Card color={C.red} style={{ width: 1240, textAlign: 'center' }}><Label>🧑‍💼 奥の係は「おわり」の印で切る</Label><Title size={44} color={C.red}>左だけで 1 通 赤い紙が余る</Title></Card></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={48}>
      <div style={{ display: 'flex' }}>
        <Paper w={680} bg="#f0a8a8">余り：次の文を<br />口コミに載せて：</Paper>
        <Paper w={680} d={at(0.6)}>👩 花子さんの手紙</Paper>
      </div>
      <Pop d={at(0.75)}><Title size={52} color={C.red}>奥の係には つながった 1 通に見える</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const list: [string, string, string][] = [
    ['🙋 受付', '前のサーバー', '「全部で 8 行」＝ Content-Length'],
    ['🧑‍💼 奥の係', '後ろのサーバー', '「おわり」の印 ＝ Transfer-Encoding'],
    ['📜 巻紙', 'つなぎっぱなしの線', 'みんなで使い回す'],
  ];
  return (
    <Center gap={28}>
      {list.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.25, 0.5][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 460, padding: '24px 28px' }}><Title size={44}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '12px 28px', textAlign: 'center' }}>
              <Title size={46}>{b}</Title>
              <Title size={34} color={C.gold}>{c}</Title>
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
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [], at: 0 }, { lines: [10, 11], at: at(0.2) }, { lines: [9], at: at(0.65) }]} fontSize={34} width={1820} maxLines={10} />
    </Center>
  );
};

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50}>直す前 × ふつうに使う（記録）</Title></Pop>
      <SentRow who="🧍 口コミを書く人" what={rows(EX.normal[0].raw)[0]} v={EX.normal[0]} d={at(0.2)} />
      <SentRow who="👩 花子さん" what={rows(EX.normal[1].raw)[0]} v={EX.normal[1]} d={at(0.58)} />
    </Center>
  );
};

const HEAD_LINES = rows(EX.attack[0].raw).length - rows(EX.attack[0].left).length;

const Evil = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop><Title size={48}>直す前 × 長さを 2 通りに書く（記録）</Title></Pop>
      <div style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
        <Pop d={at(0.05)}>
          <Card style={{ width: 900 }}>
            <Raw raw={EX.attack[0].raw} size={37} paint={(l, i) => (i >= HEAD_LINES ? C.red : /^(Content-Length|Transfer)/.test(l) || l === '0' ? C.gold : C.text)} />
          </Card>
        </Pop>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <Pop d={at(0.3)}><Card style={{ width: 760 }}><Label>前のサーバー：Content-Length</Label><Title size={42}>最後まで全部で 1 件</Title></Card></Pop>
          <Pop d={at(0.55)}><Card style={{ width: 760 }}><Label>後ろのサーバー：Transfer-Encoding</Label><Title size={42}>「0」で終わり</Title></Card></Pop>
          <Pop d={at(0.78)}><Card color={C.red} style={{ width: 760 }}><Title size={42} color={C.red}>赤い所が 線に残る</Title></Card></Pop>
        </div>
      </div>
    </Center>
  );
};

const Join = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop><Title size={48}>後ろのサーバーが 次に読んだ文字（記録）</Title></Pop>
      <Card color={C.red} style={{ width: 1240 }}>
        <Raw raw={EX.attack[0].left} size={42} paint={() => C.red} />
        <Pop d={at(0.2)} style={{ borderTop: `4px dashed ${C.gold}`, marginTop: 10, paddingTop: 10 }}>
          <Label color={C.gold}>ここから 花子さんのリクエスト</Label>
          <Raw raw={EX.attack[1].raw} size={42} paint={(l) => (l.startsWith('Cookie') ? C.gold : C.text)} />
        </Pop>
      </Card>
      <Pop d={at(0.65)}><Title size={46} color={C.red}>まるごと text= の続き（口コミの本文）になった</Title></Pop>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <SentRow who="👩 花子さん" what={rows(EX.attack[1].raw)[0]} v={EX.attack[1]} d={0} bad />
      <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
        <Actor icon="⭐" name="口コミのページ" d={at(0.4)} />
        <Arrow d={at(0.45)} />
        <Actor icon="🕵️" name="Cookie を読んだ人" d={at(0.48)} />
        <Arrow d={at(0.65)} />
        <Actor icon="🏪" name="花子さんとして入る" d={at(0.68)} />
      </div>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Mono size={64} color={C.gold}>CVE-2025-55315</Mono></Pop>
      <Pop d={at(0.25)}><Title size={110}>ASP.NET Core</Title></Pop>
      <Pop d={at(0.3)}><Title size={46} color={C.fn}>Web アプリの土台（Microsoft）</Title></Pop>
      <Pop d={at(0.62)}><Card style={{ textAlign: 'center' }}><Title size={44} color={C.red}>リクエストの読み方が ほかのサーバーと食い違う</Title></Card></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={48}>開発元の担当者が挙げた 起こりうること</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.15)}><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><Title size={46} color={C.red}>別の人としてログイン</Title></Card></Pop>
        <Pop d={at(0.35)}><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><Title size={46} color={C.red}>内部へのリクエスト</Title></Card></Pop>
      </div>
      <Pop d={at(0.65)}><Title size={46} color={C.gold}>どこまで起きるかは アプリの作りによる</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="9.9" sev="Critical" at={at} chips={[['AV:N', 'ネットから'], ['PR:L', '低い権限が必要'], ['S:C', '影響が外へ広がる']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 50 }}>
        <Paper w={520}>全部で 8 行<br />…おわり</Paper>
        <Arrow d={at(0.2)} />
        <Actor icon="🧑‍💼" name="奥の係" />
      </div>
      <Pop d={at(0.32)}><Title size={52} color={GREEN}>「長さが 2 通りなので 受け取れません」</Title></Pop>
      <Pop d={at(0.6)}><Card color={GREEN} style={{ textAlign: 'center' }}><Title size={44}>✂️ 巻紙も切る 余りは 次の人につながらない</Title></Card></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [10], at: at(0.15) }, { lines: [10, 11], at: at(0.55) }]} fontSize={32} width={1820} maxLines={12} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={50} color={GREEN}>直した後 × 同じように送った（記録）</Title></Pop>
      <SentRow who="🕵️ 攻撃" what={rows(SO.attack[0].raw)[0]} v={SO.attack[0]} d={at(0.12)} />
      <SentRow who="👩 花子さん" what={rows(SO.attack[1].raw)[0]} v={SO.attack[1]} d={at(0.55)} />
      <Pop d={at(0.8)}><Title size={44} color={C.gold}>{`線に残った文字：${SO.attack[0].left.length}　口コミ：${SO.attack[1].reviews.length} 件`}</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const list: [string, string, number][] = [
    ['🔄 前も後ろも 新しい版にする', 'HTTP を読む部分は 自分で書かない', 0.04],
    ['🚧 前のサーバーでも 断る', '長さが 2 通りなど、あいまいなリクエスト', 0.38],
    ['🔗 間の線を HTTP/2 にする', '長さの書き方が 1 つに決まる', 0.62],
  ];
  return (
    <Center gap={30}>
      {list.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1500, textAlign: 'center' }}><Title size={48}>{a}</Title><Title size={34} color={C.dim}>{b}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={62} color={C.red}>切れ目がずれると 残りが次の人にくっつく</Title></Pop>
      <Pop d={at(0.5)}><Title size={62} color={GREEN}>長さが 2 通りなら 断って線を切る</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-444', 'HTTP リクエストの解釈の食い違い'],
        ['ASVS V4.2.1', 'メッセージの境界を 正しく決める'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <div style={{ marginTop: -60 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.1)}><Title size={50}>直した後のサーバーに ふつうの口コミを送った</Title></Pop>
      <Pop d={at(0.25)}><Card style={{ padding: '16px 34px' }}><Mono size={42} color={C.gold}>{rows(SO.chunked.raw)[1]}</Mono><Title size={32} color={C.dim}>Content-Length は 書いていない</Title></Card></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.65)}><Card style={{ width: 640, height: 176, textAlign: 'center' }}><Label>A</Label><Title size={52}>400 で断られる</Title></Card></Pop>
        <Pop d={at(0.78)}><Card style={{ width: 640, height: 176, textAlign: 'center' }}><Label>B</Label><Title size={52}>口コミが載る</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={80} color={GREEN}>B　口コミが載る</Title>
      <SentRow who="🧍 口コミを書く人" what={rows(SO.chunked.raw)[1]} v={SO.chunked} d={at(0.12)} />
      <Pop d={at(0.55)}><Title size={46} color={C.gold}>危ないのは 2 つ同時に書かれたとき</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="長い巻紙" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab60_request_smuggling" />,
  code: Code,
  normal: Normal,
  evil: Evil,
  join: Join,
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
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab60_request_smuggling" at={useAt()} />,
};
