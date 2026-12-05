import { useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab36.json';

type Build = { error: string | null; keys: string[] | null; login: Record<string, string> };
type Case = 'git' | 'release' | 'quiz';
type Side = Record<Case, Build>;
const EX = REC.exercise as Side;
const SO = REC.solution as Side;
const GIT = REC.git as Record<string, string>;
const RELEASE = REC.release as Record<string, string>;
const KEYS = ['alice-key', 'attacker-key'];

/** 組み立ての結果（記録）：鍵の一覧と、2 つの鍵でのログイン */
const BuildResult: React.FC<{ b: Build; d?: number; title: string; color?: string; width?: number }> = ({ b, d = 0, title, color = C.line, width = 1600 }) => (
  <Pop d={d}>
    <Card color={color} style={{ width, padding: '16px 36px' }}>
      <Label>{title}</Label>
      {b.error ? (
        <Mono size={46} color={GREEN}>{`ValueError: ${b.error}`}</Mono>
      ) : (
        <Mono size={40}>
          <span style={{ color: C.dim }}>{'lib["keys"] = '}</span>
          {b.keys!.map((k, i) => (
            <span key={k} style={{ color: k === 'attacker-key' ? C.red : C.gold }}>{(i ? ', ' : '') + k}</span>
          ))}
        </Mono>
      )}
      <div style={{ display: 'flex', gap: 40, marginTop: 12 }}>
        {KEYS.map((k) => {
          const r = b.login[k];
          const bad = k === 'attacker-key' && r === 'ログインできた';
          return (
            <div key={k} style={{ flex: 1 }}>
              <Mono size={34} color={C.dim}>{`login(${k}) → `}</Mono>
              <Mono size={38} color={bad ? C.red : r === '拒否' || b.error ? GREEN : C.text}>{r}</Mono>
            </div>
          );
        })}
      </div>
    </Card>
  </Pop>
);

/** build.cfg の中身（記録） */
const Cfg: React.FC<{ files: Record<string, string>; title: string; color?: string; d?: number; width?: number }> = ({ files, title, color = C.line, d = 0, width = 820 }) => (
  <Pop d={d}>
    <Card color={color} style={{ width, padding: '16px 30px' }}>
      <Label>{title}</Label>
      <Mono size={28} color={C.dim}>build.cfg</Mono>
      {files['build.cfg'].split('\n').map((l) => (
        <div key={l}><Mono size={38} color={l.startsWith('unpack') ? C.red : C.text}>{l}</Mono></div>
      ))}
    </Card>
  </Pop>
);

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 30 }) => (
  <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={26}>
      <BuildResult b={EX.git} title="Git のソースから組み立て（記録）" />
      <div style={{ transform: `translateX(${shake(f, at(0.5), 14, 14)}px)` }}>
        <BuildResult b={EX.release} title="配布用ファイルから組み立て（記録）" color={C.red} d={at(0.35)} />
      </div>
      <Pop d={at(0.65)}><Mono size={30} color={C.dim}>手元の Lab36・直す前の組み立て・鍵は作り物</Mono></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Sticker>事件編</Sticker></Pop>
      <Title size={120}>xz utils</Title>
      <Pop d={at(0.15)}><Mono size={60} color={C.gold}>CVE-2024-3094</Mono></Pop>
      <Pop d={at(0.45)}><Title size={56} color={C.red}>部品そのものに 裏口</Title></Pop>
    </Center>
  );
};

const Soft = () => {
  const at = useAt();
  return (
    <Center row gap={24}>
      <Pop><Card style={{ width: 520, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🗜️</div><Title size={52}>xz utils</Title><Title size={34} color={C.dim}>ファイルを圧縮する道具</Title></Card></Pop>
      <Arrow d={at(0.2)} />
      <Pop d={at(0.25)}><Card color={C.fire} style={{ width: 560, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📚</div><Title size={52}>liblzma</Title><Title size={34} color={C.dim}>その中のライブラリ</Title></Card></Pop>
      <Arrow d={at(0.5)} />
      <Pop d={at(0.55)}><Card style={{ width: 520, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🐧</div><Title size={40}>多くの Linux で</Title><Title size={40}>ほかのソフトが</Title><Title size={40}>読み込む</Title></Card></Pop>
    </Center>
  );
};

const DateScene = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 1400, display: 'flex', gap: 50, alignItems: 'center', padding: '18px 40px' }}><div style={{ width: 400 }}><Mono size={60} color={C.gold}>2024-03-29</Mono></div><Title size={52}>公表（NVD・CISA も同じ日）</Title></Card></Pop>
      <Pop d={at(0.4)}><Card color={C.red} style={{ width: 1400, textAlign: 'center', padding: '22px 40px' }}><Label>裏口があったのは</Label><Mono size={64} color={C.red}>5.6.0 ・ 5.6.1 の配布用ファイル</Mono></Card></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return (
    <CvssCard score="10.0" sev="Critical" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログインなしで'], ['CWE-506', '埋め込まれた悪意のあるコード']]} />
  );
};

const Kev = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 1500, textAlign: 'center' }}><Label>CISA（アメリカの政府機関）</Label><Title size={52}>悪用が確認された脆弱性のリスト</Title><Title size={56} color={C.gold}>載っていない</Title></Card></Pop>
      <Pop d={at(0.5)}><Title size={52} color={GREEN}>広く使われる版に入る前に 見つかった</Title></Pop>
    </Center>
  );
};

const Found1 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Label>見つけた開発者の報告（oss-security 2024-03-29）</Label></Pop>
      <Pop d={at(0.1)}><Card style={{ width: 1400, textAlign: 'center' }}><div style={{ fontSize: 80 }}>🧑‍💻</div><Title size={48}>Debian の開発中の版で ssh のログイン</Title></Card></Pop>
      <Pop d={at(0.4)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
          <Mono size={80} color={C.text}>0.3 秒</Mono>
          <div style={{ fontSize: 70, color: C.fire }}>→</div>
          <Mono size={80} color={C.red}>0.8 秒</Mono>
        </div>
      </Pop>
      <Pop d={at(0.7)}><Title size={50} color={C.gold}>「おかしい」と調べた</Title></Pop>
    </Center>
  );
};

const Found2 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 800, textAlign: 'center', minHeight: 420 }}><Label>Git</Label><div style={{ fontSize: 80 }}>🧪</div><Title size={42}>テスト用ファイルに</Title><Title size={42}>見せかけた中身</Title><div style={{ marginTop: 16 }}><Mono size={26} color={C.dim}>tests/files/bad-3-corrupt_lzma2.xz など</Mono></div></Card></Pop>
      <Pop d={at(0.35)}><Card color={C.red} style={{ width: 800, textAlign: 'center', minHeight: 420 }}><Label>配布用ファイル（tarball）にだけ</Label><div style={{ fontSize: 80 }}>⚙️</div><Title size={42}>それを取り出して</Title><Title size={42} color={C.red}>組み込む手順</Title><div style={{ marginTop: 16 }}><Mono size={26} color={C.dim}>m4/build-to-host.m4</Mono></div></Card></Pop>
    </Center>
  );
};

const Found3 = () => {
  const at = useAt();
  const box = (icon: string, t: string, s: string, color = C.line) => (
    <Card color={color} style={{ width: 400, textAlign: 'center' }}><div style={{ fontSize: 80 }}>{icon}</div><Title size={42}>{t}</Title><Mono size={26} color={C.dim}>{s}</Mono></Card>
  );
  return (
    <Center gap={34}>
      <Row gap={20}>
        <Pop>{box('🔐', 'sshd', 'ssh の受付')}</Pop>
        <Arrow d={at(0.15)} />
        <Pop d={at(0.2)}>{box('⚙️', 'libsystemd', 'systemd の部品')}</Pop>
        <Arrow d={at(0.35)} />
        <Pop d={at(0.4)}>{box('📚', 'liblzma', '裏口入り', C.red)}</Pop>
      </Row>
      <Pop d={at(0.6)}><Title size={52} color={C.red}>公開鍵の確認に 割り込む</Title></Pop>
    </Center>
  );
};

/** 手順書のコピー */
const Sheet: React.FC<{ extra?: boolean; d?: number; color?: string; title?: string }> = ({ extra, d = 0, color, title = '📄 工場に届いた 手順書のコピー' }) => (
  <Pop d={d}>
    <Card color={color ?? (extra ? C.red : C.line)} style={{ width: 1200 }}>
      <Label>{title}</Label>
      <Title size={46}>1. 設計図どおりに 錠前を作る</Title>
      {extra && <Title size={46} color={C.red}>2. 見本の箱を開けて 中の部品も組み込む</Title>}
    </Card>
  </Pop>
);

const Lock1 = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Row gap={30}>
        <Pop><Card style={{ width: 520, textAlign: 'center' }}><div style={{ fontSize: 80 }}>🏢</div><Title size={44}>本社の設計図</Title></Card></Pop>
        <Arrow d={at(0.15)} />
        <Pop d={at(0.2)}><Card color={C.fire} style={{ width: 560, textAlign: 'center' }}><div style={{ fontSize: 80 }}>🏭</div><Title size={44}>錠前の工場</Title></Card></Pop>
      </Row>
      <Sheet d={at(0.4)} />
      <Pop d={at(0.7)}><Title size={46} color={C.dim}>棚には 📦 検査用の見本の箱</Title></Pop>
    </Center>
  );
};

const Lock2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Sheet extra />
      <Pop d={at(0.45)}><Title size={50} color={C.gold}>設計図には この行は無い</Title></Pop>
    </Center>
  );
};

const Lock3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Card color={C.red} style={{ width: 1100, textAlign: 'center' }}><div style={{ fontSize: 80 }}>📦 → 🗝️</div><Title size={50}>見本の箱の中身は <span style={{ color: C.red }}>合鍵の型</span></Title></Card></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.4), 12, 12)}px)` }}>
        <Pop d={at(0.3)}><Title size={56}>🔒 住人の鍵でも 😈 悪い人の合鍵でも 開く</Title></Pop>
      </div>
      <Pop d={at(0.65)}><Title size={48} color={C.dim}>設計図を見ても 何も見つからない</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🏢 設計図', 'Git のソース', 'みんなが読んで確かめる所'],
    ['📄 手順書のコピー', '配布用ファイル（tarball）', 'ここにだけ 1 行足された'],
    ['📦 見本の箱', 'テスト用ファイル', '中身は ふつうは読めない形'],
  ];
  return (
    <Center gap={22}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at(0.05 + i * 0.25)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 520, padding: '16px 28px' }}><Title size={42}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '12px 28px' }}>
              <Title size={42}>{b}</Title>
              <div style={{ textAlign: 'center' }}><Mono size={28} color={C.dim}>{c}</Mono></div>
            </Card>
          </div>
        </Pop>
      ))}
    </Center>
  );
};

const Lab = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 700, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🐍</div><Title size={44}>小さな組み立て処理</Title><Mono size={28} color={C.dim}>labs/lab36_release_backdoor</Mono></Card></Pop>
      <Pop d={at(0.35)}><Card color={GREEN} style={{ width: 660, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🧪</div><Title size={44}>鍵も中身も 作り物</Title><Title size={36} color={C.dim}>本物の xz は使わない</Title></Card></Pop>
    </Center>
  );
};

const Code1 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BUILD} steps={[{ lines: [8, 9, 10, 11], at: at(0.05) }, { lines: [12, 13, 14], at: at(0.45) }]} fontSize={27} width={1840} />
    </Center>
  );
};

const Code2 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.LOGIN} highlight={[20]} at={at(0.2)} fontSize={36} width={1700} />
    </Center>
  );
};

const Diff = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Row gap={40}>
        <Cfg files={GIT} title="Git（記録）" />
        <Cfg files={RELEASE} title="配布用ファイル（記録）" color={C.red} d={at(0.25)} />
      </Row>
      <Pop d={at(0.55)}>
        <Card color={C.gold} style={{ width: 1680, padding: '14px 30px' }}>
          <Mono size={34} color={C.dim}>{`違うファイル：`}</Mono><Mono size={38} color={C.gold}>{REC.diff.join(', ')}</Mono>
          <div><Mono size={30} color={C.dim}>{`tests/files/bad-3.xz の中身（どちらも同じ）：`}</Mono><Mono size={32}>{REC.payload.stored}</Mono></div>
        </Card>
      </Pop>
    </Center>
  );
};

const GitBuild = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Label>直す前の組み立て</Label></Pop>
      <BuildResult b={EX.git} title="Git から組み立て（記録）" d={at(0.1)} />
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={26}>
      <Pop><Card style={{ width: 1600, padding: '14px 30px' }}><Label>unpack tests/files/bad-3.xz</Label><Mono size={40}><span style={{ color: C.dim }}>{REC.payload.stored}</span><span style={{ color: C.fire }}>{'  → 解くと →  '}</span><span style={{ color: C.red }}>{REC.payload.decoded}</span></Mono></Card></Pop>
      <Arrow d={at(0.2)} down />
      <div style={{ transform: `translateX(${shake(f, at(0.45), 12, 12)}px)` }}>
        <BuildResult b={EX.release} title="配布用ファイルから組み立て（記録）" color={C.red} d={at(0.3)} />
      </div>
    </Center>
  );
};

const Lock4 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Row gap={30}>
        <Pop><Card style={{ width: 520, textAlign: 'center' }}><div style={{ fontSize: 70 }}>🏢</div><Title size={42}>設計図</Title></Card></Pop>
        <Pop d={at(0.1)}><div style={{ fontSize: 70, color: GREEN }}>⇄</div></Pop>
        <Pop d={at(0.15)}><Card color={GREEN} style={{ width: 560, textAlign: 'center' }}><div style={{ fontSize: 70 }}>📄</div><Title size={42}>手順書のコピー</Title></Card></Pop>
      </Row>
      <Pop d={at(0.35)}><Title size={52} color={GREEN}>照らし合わせて 違えば作らない</Title></Pop>
      <Pop d={at(0.6)}><Title size={52} color={GREEN}>📦 見本の箱は 組み立てに使わない</Title></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [6, 7, 8, 9], at: at(0.1) }, { lines: [13, 14, 15], at: at(0.5) }]} fontSize={28} width={1840} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Label>直した後（記録）</Label></Pop>
      <BuildResult b={SO.git} title="Git から組み立て" d={at(0.05)} />
      <BuildResult b={SO.release} title="配布用ファイルから組み立て" color={GREEN} d={at(0.35)} />
    </Center>
  );
};

const Real = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Label>本物の xz utils（CISA の注意喚起・開発元の説明より）</Label></Pop>
      <Pop d={at(0.1)}><Card style={{ width: 1500, display: 'flex', gap: 40, alignItems: 'center', padding: '18px 40px' }}><div style={{ width: 380 }}><Mono size={52} color={C.gold}>2024-03-29</Mono></div><Title size={46}>CISA：<span style={{ color: GREEN }}>5.4.6 など</span> 問題の無い版に戻す</Title></Card></Pop>
      <Pop d={at(0.5)}><Card style={{ width: 1500, display: 'flex', gap: 40, alignItems: 'center', padding: '18px 40px' }}><div style={{ width: 380 }}><Mono size={52} color={C.gold}>2024-05-29</Mono></div><Title size={46}>きれいな新しい版が出る</Title></Card></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const items = ['配布物を Git から作り直して 比べる', 'どの部品の どの版を使うか 一覧を持つ', '小さな違和感（0.5 秒）を 見逃さない'];
  return (
    <Center gap={26}>
      <Pop><Label>さらに</Label></Pop>
      {items.map((t, i) => (
        <Pop key={t} d={at(0.05 + i * 0.28)}><Card color={C.gold} style={{ width: 1500, textAlign: 'center', padding: '18px 30px' }}><Title size={50}>{t}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={58} color={GREEN}>部品は 決めた出どころの中身のまま</Title></Pop>
      <Pop d={at(0.3)}><Title size={58} color={GREEN}>テスト用の物を 組み立てに混ぜない</Title></Pop>
      <Pop d={at(0.6)}><Title size={58} color={GREEN}>おかしな版は すぐに入れ替える</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CVE-2024-3094', 'xz utils 5.6.0・5.6.1 の配布用ファイル'],
        ['CWE-506', '埋め込まれた悪意のあるコード'],
        ['OWASP Top 10:2025', 'A03 Software Supply Chain Failures'],
        ['ASVS V15.2.4・V15.2.3・V15.2.1', '出どころ ・ テスト用 ・ 入れ替え'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Sticker>QUIZ</Sticker>
      <Row gap={40}>
        <Cfg files={RELEASE} title="Git" width={760} d={at(0.1)} />
        <Cfg files={RELEASE} title="配布用ファイル" width={760} d={at(0.2)} />
      </Row>
      <Pop d={at(0.5)}><Title size={64}>直した組み立ては どうなる？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Title size={60} color={GREEN}>テスト用ファイルを読む手順で 止まる</Title>
      <BuildResult b={SO.quiz} title="直した後（記録）" color={GREEN} d={at(0.15)} width={1700} />
      <BuildResult b={EX.quiz} title="直す前（記録）" color={C.red} d={at(0.45)} width={1700} />
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="どんなソフトで 何が起きたか" />,
  soft: Soft,
  date: DateScene,
  cvss: Cvss,
  kev: Kev,
  found1: Found1,
  found2: Found2,
  found3: Found3,
  ch2: () => <ChapterCard no="2" title="錠前の工場で考える" />,
  lock1: Lock1,
  lock2: Lock2,
  lock3: Lock3,
  map: MapScene,
  ch3: () => <ChapterCard no="3" title="手元で再現する" sub="labs/lab36_release_backdoor" />,
  lab: Lab,
  code1: Code1,
  code2: Code2,
  diff: Diff,
  gitBuild: GitBuild,
  attack: Attack,
  ch4: () => <ChapterCard no="4" title="どう防ぐか" />,
  lock4: Lock4,
  fix: Fix,
  fixRec: FixRec,
  real: Real,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab36_release_backdoor" at={useAt()} />,
};
