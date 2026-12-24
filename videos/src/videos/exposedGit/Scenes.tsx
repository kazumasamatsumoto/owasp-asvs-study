import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab64.json';

const EX = REC.exercise;
const SO = REC.solution;
const REQ = EX.recover.requests;
const COMMITS = EX.recover.commits; // 新しい順
const OLDEST = COMMITS[COMMITS.length - 1];
const SITE = 'https://shop.example';

/** 1 回頼んだ記録：URL の道／返事の番号／中身 */
const Req: React.FC<{ path: string; status: number; d: number; tone?: string; note?: string; children?: React.ReactNode }> = ({ path, status, d, tone, note, children }) => {
  const color = tone ?? (status === 200 ? GREEN : C.gold);
  return (
    <Pop d={d}>
      <Card color={color} style={{ width: 1740, boxSizing: 'border-box', padding: '18px 32px', display: 'flex', alignItems: 'center', gap: 28 }}>
        <div style={{ width: 760, flexShrink: 0 }}>
          {note && <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 28, color: C.dim }}>{note}</div>}
          <Mono size={38}>{path}</Mono>
        </div>
        <div style={{ width: 110, flexShrink: 0 }}><Mono size={42} color={color}>{status}</Mono></div>
        <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
      </Card>
    </Pop>
  );
};

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', gap }}>{children}</div>;

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={50}>お店のサイトに 足しただけ（記録）</Title></Pop>
      <Pop d={at(0.06)}><Card style={{ padding: '22px 40px' }}><Mono size={56} color={C.dim}>{SITE}</Mono><Mono size={56} color={C.red}>{EX.head.path}</Mono></Card></Pop>
      <Pop d={at(0.42)}><div style={{ fontSize: 56, color: C.fire, fontWeight: 900 }}>↓</div></Pop>
      <Pop d={at(0.6)}>
        <Card color={C.red} style={{ textAlign: 'center' }}>
          <Label>settings.json の いちばん古い記録</Label>
          <Mono size={58} color={C.red}>{OLDEST.files['settings.json'].trim()}</Mono>
        </Card>
      </Pop>
      <Pop d={at(0.78)}><Title size={54} color={C.red}>消したはずの 決済の鍵</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={72}>公開フォルダに残った .git</Title>
      <Pop d={at(0.12)}>
        <Card style={{ width: 1100, padding: '26px 44px' }}>
          <Label>📂 公開フォルダの中（記録）</Label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 60px' }}>
            {EX.site.map((n) => <div key={n} style={{ width: 460 }}><Mono size={42} color={n === '.git' ? C.red : C.text}>{n}</Mono></div>)}
          </div>
        </Card>
      </Pop>
      <Pop d={at(0.42)}><Title size={46}>これまでの変更の記録が 全部入っている</Title></Pop>
      <Pop d={at(0.78)}><Sticker>CWE-527</Sticker></Pop>
    </Center>
  );
};

/** メニューの紙。code があれば金庫の番号が書いてある */
const Paper: React.FC<{ name: string; d: number; code?: boolean; color?: string }> = ({ name, d, code, color = '#a8a29e' }) => (
  <Pop d={d}>
    <div style={{ width: 270, height: 290, boxSizing: 'border-box', background: '#faf3e0', borderRadius: 10, border: `7px solid ${color}`, padding: '20px 18px', textAlign: 'center', boxShadow: '0 20px 50px #0008' }}>
      <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 34, color: '#1c1917', whiteSpace: 'nowrap' }}>{name}</div>
      <div style={{ fontSize: 50, margin: '10px 0' }}>🍛 🍜</div>
      {code ? (
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 34, lineHeight: 1.25, color: '#dc2626' }}>金庫<br />4821</div>
      ) : (
        [0, 1, 2].map((i) => <div key={i} style={{ height: 8, background: '#d6d3d1', borderRadius: 4, margin: '14px 10px' }} />)
      )}
    </div>
  </Pop>
);

/** 引き出し（下書きをしまう箱） */
const Drawer: React.FC<{ d: number; children: React.ReactNode; color?: string; label?: string }> = ({ d, children, color = '#a16207', label = '🗄️ 引き出し' }) => (
  <Pop d={d}>
    <div style={{ border: `8px solid ${color}`, borderRadius: 20, background: '#3b2a14', padding: '18px 34px 30px' }}>
      <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 36, color: C.text, textAlign: 'center', marginBottom: 16 }}>{label}</div>
      <div style={{ display: 'flex', gap: 26, justifyContent: 'center' }}>{children}</div>
    </div>
  </Pop>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={44}>
        <Actor icon="🧑‍🍳" name="店長" d={at(0.02)} />
        <Paper name="メニュー" d={at(0.12)} color={GREEN} />
        <Arrow d={at(0.36)} />
        <Drawer d={at(0.36)}><Paper name="下書き 1" d={at(0.42)} /><Paper name="下書き 2" d={at(0.52)} /></Drawer>
      </Row>
      <Pop d={at(0.74)}><Title size={50} color={GREEN}>いつでも 前に戻せる</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Drawer d={0}><Paper name="下書き 1" d={at(0.05)} code color={C.red} /><Paper name="下書き 2" d={at(0.45)} /></Drawer>
        <Paper name="メニュー" d={at(0.5)} color={GREEN} />
      </Row>
      <Pop d={at(0.56)}><Title size={46} color={GREEN}>新しいメニューからは 消した</Title></Pop>
      <Pop d={at(0.78)}><Title size={50} color={C.red}>でも 下書きには残っている</Title></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={44}>
        <Paper name="メニュー" d={at(0.2)} color={GREEN} />
        <Drawer d={at(0.45)} color={C.red} label="🗄️ 引き出しごと 店先に"><Paper name="下書き 1" d={at(0.5)} code color={C.red} /><Paper name="下書き 2" d={at(0.5)} /></Drawer>
        <Pop d={at(0.76)}><div style={{ fontSize: 80 }}>👈</div></Pop>
        <Actor icon="🧍" name="お客さん" d={at(0.72)} />
      </Row>
      <Pop d={at(0.84)}><Title size={50} color={C.red}>だれでも 引き出しを開けられる</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['📄 メニュー', '公開するファイル', 'index.html など'],
    ['🗄️ 引き出し', '.git', 'git が 変更の記録をしまうフォルダ'],
    ['📝 下書き', '前のコミット', 'その時の ファイルの中身'],
    ['🔢 金庫の番号', '決済の鍵', '一度書いて 消したもの'],
  ];
  return (
    <Center gap={20}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.27, 0.5, 0.72][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1600 }}>
            <Card style={{ width: 520, padding: '22px 28px' }}><Title size={42}>{a}</Title></Card>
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
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.3) }, { lines: [17], at: at(0.64) }]} fontSize={32} width={1780} />
    </Center>
  );
};

const Now = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={50}>直す前 × 今の設定ファイルを開いた（記録）</Title></Pop>
      <Req path={EX.now.path} status={EX.now.status} d={at(0.12)}><Mono size={46} color={GREEN}>{EX.now.body}</Mono></Req>
      <Pop d={at(0.32)}><Title size={50} color={GREEN}>鍵の欄は 空</Title></Pop>
      <Pop d={at(0.72)}><Title size={46} color={C.gold}>ここだけ見ると 安全に見える</Title></Pop>
    </Center>
  );
};

/** /.git/objects/45/81f7… のように、長い番号は途中までにする */
const short = (p: string) => (p.length > 34 ? p.slice(0, 26) + '…' : p);

const Walk = () => {
  const at = useAt();
  return (
    <Center gap={22}>
      <Pop><Title size={48}>直す前 × .git を順に頼んだ（記録）</Title></Pop>
      <Req path={REQ[0].path} status={REQ[0].status} d={at(0.06)} tone={C.red}><Mono size={36} color={C.gold}>{EX.head.body}</Mono></Req>
      <Pop d={at(0.42)}><div style={{ fontSize: 40, lineHeight: 1, color: C.fire, fontWeight: 900 }}>↓</div></Pop>
      <Req path={REQ[1].path} status={REQ[1].status} d={at(0.44)} tone={C.red}><Mono size={36} color={C.gold}>{COMMITS[0].sha}…</Mono></Req>
      <Pop d={at(0.68)}><div style={{ fontSize: 40, lineHeight: 1, color: C.fire, fontWeight: 900 }}>↓</div></Pop>
      <Req path={short(REQ[2].path)} status={REQ[2].status} d={at(0.72)} tone={C.red}><Title size={34}>記録「{COMMITS[0].message}」</Title></Req>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop><Title size={50} color={C.red}>{REQ.length} 回頼んで 戻った記録</Title></Pop>
      {COMMITS.map((c, i) => {
        const bad = c === OLDEST;
        return (
          <Pop key={c.sha} d={at([0.18, 0.28, 0.42][i])}>
            <Card color={bad ? C.red : C.line} style={{ width: 1740, boxSizing: 'border-box', padding: '20px 32px', display: 'flex', alignItems: 'center', gap: 28 }}>
              <div style={{ width: 170, flexShrink: 0 }}><Mono size={34} color={C.dim}>{c.sha}</Mono></div>
              <div style={{ width: 560, flexShrink: 0, fontFamily: sans, fontWeight: 900, fontSize: 40, color: C.text }}>{c.message}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: mono, fontSize: 26, color: C.dim }}>settings.json</div>
                <Mono size={38} color={bad ? C.red : C.text}>{c.files['settings.json'].trim()}</Mono>
              </div>
            </Card>
          </Pop>
        );
      })}
      <Pop d={at(0.76)}><Title size={50} color={C.red}>消したはずの鍵が 残っていた</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Mono size={64} color={C.gold}>CVE-2026-84149</Mono></Pop>
      <Pop d={at(0.22)}><Title size={72}>Multi-tenant ERP System</Title></Pop>
      <Pop d={at(0.3)}><Title size={40} color={C.fn}>Manacle Technologies　会社の業務をまとめて扱うシステム</Title></Pop>
      <Pop d={at(0.72)}><Card color={C.red}><Title size={46} color={C.red}>.git が 外から読める状態だった</Title></Card></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={30}>
        <Actor icon="🕵️" name="ログインなし" d={at(0.02)} size={120} />
        <Arrow d={at(0.25)} />
        <Actor icon="🗄️" name="記録とファイル" d={at(0.3)} size={120} />
        <Arrow d={at(0.55)} />
        <Actor icon="🧩" name="ソースコード" d={at(0.6)} size={120} />
      </Row>
      <Pop d={at(0.7)}><Title size={40} color={C.dim}>組み立て直せるおそれ（NVD の説明より）</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard source="CVSS 4.0（CERT-In）" score="9.2" sev="Critical" at={at} chips={[['AV:N', 'ネットから'], ['PR:N/UI:N', 'ログインも操作も不要'], ['VC:H', '中身を見られる']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Row gap={60}>
        <Drawer d={at(0.5)} label="🚪 奥の部屋"><Paper name="下書き 1" d={at(0.52)} code /><Paper name="下書き 2" d={at(0.52)} /></Drawer>
        <Paper name="メニュー" d={at(0.1)} color={GREEN} />
        <Actor icon="🧍" name="お客さん" d={at(0.2)} />
      </Row>
      <Pop d={at(0.3)}><Title size={50} color={GREEN}>店先に置くのは 清書したメニューだけ</Title></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [5], at: at(0.16) }, { lines: [12, 13], at: at(0.52) }]} fontSize={36} width={1780} />
    </Center>
  );
};

const Fix2 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX2} steps={[{ lines: [], at: 0 }, { lines: [19, 20], at: at(0.2) }]} fontSize={34} width={1780} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Pop><Title size={50} color={GREEN}>直した後（記録）</Title></Pop>
      <Pop d={at(0.04)}><Mono size={36} color={C.dim}>{`公開フォルダ：${SO.site.join('　')}`}</Mono></Pop>
      <Req note="お店のページ" path={SO.top.path} status={SO.top.status} d={at(0.2)}><Mono size={34} color={GREEN}>{SO.top.body}</Mono></Req>
      <Req note=".git の入口" path={SO.head.path} status={SO.head.status} d={at(0.46)}><Title size={38} color={C.gold}>見つからない</Title></Req>
      <Pop d={at(0.74)}><Title size={50} color={GREEN}>取り出せた記録：{SO.recover.commits.length} 個</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🗑️ .git を消すだけでは 足りない', '読まれた後かもしれない', 0.05],
    ['🔑 中にあった鍵は 無効にして作り直す', '一度外に出た鍵は、もう秘密ではない', 0.36],
    ['🔍 公開した後に 自分のサイトを確かめる', '/.git/HEAD が 404 になるか', 0.66],
  ];
  return (
    <Center gap={30}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1700, boxSizing: 'border-box', textAlign: 'center' }}><Title size={48}>{a}</Title><Title size={34} color={C.dim}>{b}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={64} color={C.red}>消した秘密も 記録には残る</Title></Pop>
      <Pop d={at(0.45)}><Title size={64} color={GREEN}>公開するのは 名前を決めたファイルだけ</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-527', '変更の記録が 外から読める'],
        ['OWASP A01:2025', 'アクセス制御の不備'],
        ['ASVS V13.4.1', '.git を 公開しない'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Req path={EX.folder.path} status={EX.folder.status} d={at(0.08)}><Title size={40} color={C.gold}>一覧は 出なかった</Title></Req>
      <Pop d={at(0.46)}><Title size={54}>これで 安全と言える？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.68)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>A</Label><Title size={50}>言える</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>B</Label><Title size={50}>言えない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={72} color={GREEN}>B　言えない</Title>
      <Pop d={at(0.06)}><Title size={36} color={C.dim}>直す前のサイトの記録</Title></Pop>
      <Req note="フォルダを開く" path={EX.folder.path} status={EX.folder.status} d={at(0.14)}><Title size={38} color={C.gold}>一覧は 出ない</Title></Req>
      <Req note="名前で頼む" path={EX.head.path} status={EX.head.status} d={at(0.55)} tone={C.red}><Mono size={36} color={C.red}>{EX.head.body}</Mono></Req>
      <Pop d={at(0.75)}><Title size={46}>名前が決まっているので 順にたどれる</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="引き出しごと置いたメニュー" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab64_exposed_git" />,
  code: Code,
  now: Now,
  walk: Walk,
  attack: Attack,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fix2: Fix2,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab64_exposed_git" at={useAt()} />,
};
