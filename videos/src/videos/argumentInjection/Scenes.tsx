import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab65.json';

const EX = REC.exercise;
const SO = REC.solution;
type Try = { name: string; password: string; result: string };

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', gap }}>{children}</div>;

/** ログイン画面の入力欄 */
const Field: React.FC<{ label: string; value: string; color?: string; width?: number }> = ({ label, value, color = C.text, width = 760 }) => (
  <div style={{ width }}>
    <Label>{label}</Label>
    <div style={{ background: '#0d0d12', border: `3px solid ${C.line}`, borderRadius: 14, padding: '14px 26px', height: 60, display: 'flex', alignItems: 'center' }}>
      {value ? <Mono size={46} color={color}>{value}</Mono> : <span style={{ fontFamily: sans, fontWeight: 500, fontSize: 36, color: C.dim }}>（空）</span>}
    </div>
  </div>
);

/** 1 回試した記録：名前とパスワード／返ってきた文 */
const TryRow: React.FC<{ t: Try; d: number; color: string; note: string }> = ({ t, d, color, note }) => (
  <Pop d={d}>
    <Card color={color} style={{ width: 1740, boxSizing: 'border-box', padding: '18px 32px', display: 'flex', alignItems: 'center', gap: 28 }}>
      <div style={{ width: 720, flexShrink: 0 }}>
        <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 28, color: C.dim }}>{note}</div>
        <div style={{ whiteSpace: 'nowrap' }}>
          <Mono size={42}>{t.name}</Mono>
          <span style={{ fontFamily: sans, fontWeight: 500, fontSize: 28, color: C.dim }}>{`　パスワード：${t.password || 'なし'}`}</span>
        </div>
      </div>
      <div style={{ fontSize: 44, color: C.fire, fontWeight: 900 }}>→</div>
      <div style={{ flex: 1, minWidth: 0 }}><Title size={36} color={color}>{t.result}</Title></div>
    </Card>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={48}>お店の管理画面 ログイン（記録）</Title></Pop>
      <Pop d={at(0.04)}>
        <Card style={{ display: 'flex', gap: 40 }}>
          <Field label="名前" value={EX.attack.name} color={C.red} />
          <Field label="パスワード" value={EX.attack.password} />
        </Card>
      </Pop>
      <Pop d={at(0.5)}><div style={{ fontSize: 56, lineHeight: 1, color: C.fire, fontWeight: 900 }}>↓</div></Pop>
      <Pop d={at(0.58)}><Card color={C.red}><Title size={52} color={C.red}>{EX.attack.result}</Title></Card></Pop>
      <Pop d={at(0.74)}><Title size={54}>店長（tencho）として 入れた</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={84}>引数インジェクション</Title>
      <Row gap={40}>
        <Pop d={at(0.12)}><Card style={{ width: 640, textAlign: 'center' }}><Label>渡したつもり</Label><Title size={54}>名前</Title></Card></Pop>
        <Arrow d={at(0.36)} />
        <Pop d={at(0.42)}><Card color={C.red} style={{ width: 640, textAlign: 'center' }}><Label>コマンドの読み方</Label><Title size={54} color={C.red}>指示</Title></Card></Pop>
      </Row>
      <Pop d={at(0.72)}><Sticker>CWE-88</Sticker></Pop>
    </Center>
  );
};

/** 受付が書く紙。stamp は紙の頭の「確認済み」 */
const Slip: React.FC<{ d: number; name: string; stamp?: boolean; color?: string; field?: boolean }> = ({ d, name, stamp, color = '#a8a29e', field }) => (
  <Pop d={d}>
    <div style={{ width: 380, minHeight: 210, boxSizing: 'border-box', background: '#faf3e0', borderRadius: 10, border: `7px solid ${color}`, padding: '22px 20px', textAlign: 'center', boxShadow: '0 20px 50px #0008', fontFamily: sans, fontWeight: 900, color: '#1c1917' }}>
      {field && <div style={{ fontSize: 30, color: '#57534e', textAlign: 'left', marginBottom: 8 }}>お名前</div>}
      <div style={field ? { border: '4px solid #57534e', borderRadius: 8, padding: '10px 6px' } : undefined}>
        {stamp && <div style={{ fontSize: 46, lineHeight: 1.35, color: field ? '#1c1917' : '#dc2626' }}>確認済み</div>}
        <div style={{ fontSize: 50, lineHeight: 1.35 }}>{name}</div>
      </div>
    </div>
  </Pop>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={40}>
        <Actor icon="💁" name="受付" d={at(0.02)} />
        <Slip name="花子" d={at(0.2)} />
        <Arrow d={at(0.36)} />
        <Actor icon="💂" name="警備員" d={at(0.4)} />
        <Pop d={at(0.6)}><Title size={100}>🪪</Title></Pop>
        <Arrow d={at(0.8)} />
        <Actor icon="🚪" name="扉" d={at(0.82)} />
      </Row>
      <Pop d={at(0.6)}><Title size={50} color={GREEN}>身分証を確かめてから 開ける</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop><Title size={48}>受付と警備員の 決まり</Title></Pop>
      <Row gap={50}>
        <Slip name="店長" stamp d={at(0.28)} color={C.gold} />
        <Arrow d={at(0.55)} />
        <Actor icon="💂" name="警備員" d={at(0.55)} />
        <Pop d={at(0.76)}><Card color={C.gold}><Title size={48} color={C.gold}>身分証は 見ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.2)}><Card color={C.red}><Title size={50}>「私の名前は <span style={{ color: C.red }}>確認済み 店長</span> です」</Title></Card></Pop>
      <Row gap={40}>
        <Actor icon="🥷" name="ある人" d={at(0.02)} />
        <Arrow d={at(0.5)} />
        <Actor icon="💁" name="受付" d={at(0.5)} />
        <Slip name="店長" stamp d={at(0.64)} color={C.red} />
        <Arrow d={at(0.84)} />
        <Actor icon="🚪" name="開いた" d={at(0.86)} />
      </Row>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['💁 受付', 'お店のアプリ', '入力された名前を そのまま渡す'],
    ['💂 警備員', 'ログインのコマンド', 'アプリとは別に動く プログラム'],
    ['📄 紙', '引数', 'コマンドに渡す 文字の並び'],
    ['✅ 確認済み', '-f', '「もう確かめた」という 指示'],
  ];
  return (
    <Center gap={20}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.22, 0.56, 0.7][i])}>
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
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [13], at: at(0.32) }]} fontSize={38} width={1780} />
    </Center>
  );
};

const Login = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.LOGIN} steps={[{ lines: [], at: 0 }, { lines: [14], at: at(0.2) }, { lines: [18, 19], at: at(0.5) }]} fontSize={34} width={1780} />
    </Center>
  );
};

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={50}>直す前（記録）</Title></Pop>
      <TryRow t={EX.wrong} d={at(0.12)} color={GREEN} note="でたらめなパスワード" />
      <TryRow t={EX.semi} d={at(0.38)} color={GREEN} note="; の後ろに 別の命令" />
      <Pop d={at(0.62)}><Title size={42} color={C.dim}>シェルを通さないので ; は ただの文字</Title></Pop>
      <Pop d={at(0.78)}><Title size={48} color={C.gold}>ここまでは 安全に見える</Title></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={50} color={C.red}>直す前 × ハイフンで始まる名前（記録）</Title></Pop>
      <TryRow t={EX.attack} d={at(0.08)} color={C.red} note="- で始まる名前" />
      <Pop d={at(0.46)}>
        <Card style={{ display: 'flex', alignItems: 'center', gap: 40, padding: '24px 44px' }}>
          <Mono size={60} color={C.red}>-f</Mono><Title size={38}>確認済み という指示</Title>
          <div style={{ fontSize: 50, color: C.fire }}>＋</div>
          <Mono size={60} color={C.gold}>tencho</Mono><Title size={38}>店長</Title>
        </Card>
      </Pop>
      <Pop d={at(0.76)}><Title size={54} color={C.red}>パスワードなしで 店長になった</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={38}>
      <Pop><Mono size={64} color={C.gold}>CVE-2026-24061</Mono></Pop>
      <Pop d={at(0.24)}><Title size={76}>GNU Inetutils telnetd</Title></Pop>
      <Pop d={at(0.55)}>
        <Row gap={36}>
          <Title size={90}>💻</Title><Title size={60} color={C.fire}>→</Title><Title size={90}>🖥️</Title>
          <Title size={42} color={C.fn}>離れたコンピュータに 入るためのソフト</Title>
        </Row>
      </Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={34}>
        <Pop d={at(0.02)}><Card color={C.red} style={{ textAlign: 'center' }}><Label>名乗った名前</Label><Mono size={62} color={C.red}>-f root</Mono></Card></Pop>
        <Arrow d={at(0.26)} />
        <Actor icon="💂" name="login コマンド" d={at(0.3)} size={110} />
        <Arrow d={at(0.42)} />
        <Actor icon="👑" name="管理者（root）" d={at(0.48)} size={110} />
      </Row>
      <Pop d={at(0.64)}><Title size={50} color={C.gold}>2015 年 5 月の 1.9.3 から 2.7 まで</Title></Pop>
      <Pop d={at(0.7)}><Title size={34} color={C.dim}>開発元の公式発表より</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard source="CVSS 3.1（NVD 掲載）" score="9.8" sev="Critical" at={at} chips={[['AV:N', 'ネットから'], ['PR:N/UI:N', 'ログインも操作も不要'], ['CISA KEV', '悪用を確認']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={46}>
      <Row gap={50}>
        <Slip name="店長" stamp field d={at(0.05)} color={GREEN} />
        <Arrow d={at(0.28)} />
        <Actor icon="💂" name="警備員" d={at(0.28)} />
        <Pop d={at(0.4)}><Card color={GREEN}><Title size={42}>「確認済み 店長」という<br />名前の人は いない</Title></Card></Pop>
      </Row>
      <Pop d={at(0.42)}><Title size={48} color={GREEN}>欄の中は 何と書いてあっても 名前</Title></Pop>
      <Pop d={at(0.7)}><Title size={48} color={GREEN}>名前らしくないものは 受付で断る</Title></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [13, 14], at: at(0.13) }, { lines: [17], at: at(0.42) }]} fontSize={32} width={1780} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={50} color={GREEN}>直した後（記録）</Title></Pop>
      <TryRow t={SO.hanako} d={at(0.18)} color={GREEN} note="花子さん 正しいパスワード" />
      <TryRow t={SO.attack} d={at(0.48)} color={C.gold} note="- で始まる名前" />
      <Pop d={at(0.74)}><Title size={48} color={GREEN}>コマンドに 届く前に断る</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['📖 コマンドの説明書を 確かめる', '-- が効かないコマンドもある', 0.05],
    ['🧱 入力の検査と -- の 両方で守る', '片方が抜けても もう片方で止まる', 0.38],
    ['✂️ 呼ばずに済むなら 呼ばない', '言語の機能で 同じことができないか', 0.66],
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
      <Pop d={at(0.08)}><Title size={64} color={C.red}>ハイフンで始まる値は 指示になる</Title></Pop>
      <Pop d={at(0.55)}><Title size={64} color={GREEN}>文字を決めて -- の後ろに置く</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-88', '引数インジェクション'],
        ['OWASP A05:2025', 'インジェクション'],
        ['ASVS V1.2.5', 'OS のコマンドを 安全に呼ぶ'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.08)}><Card style={{ textAlign: 'center' }}><Label>シェルのために 危ない文字を引用符で囲む道具</Label><Mono size={50} color={C.gold}>{`shlex.quote("${REC.quote.before}")`}</Mono></Card></Pop>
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
    <Center gap={30}>
      <Title size={72} color={GREEN}>B　防げない</Title>
      <Pop d={at(0.1)}>
        <Row gap={34}>
          <Card style={{ textAlign: 'center', width: 640 }}><Label>渡した文字（記録）</Label><Mono size={56}>{REC.quote.before}</Mono></Card>
          <Title size={60} color={C.fire}>→</Title>
          <Card color={C.red} style={{ textAlign: 'center', width: 640 }}><Label>返ってきた文字（記録）</Label><Mono size={56} color={C.red}>{REC.quote.after}</Mono></Card>
        </Row>
      </Pop>
      <Pop d={at(0.4)}><Title size={44}>シェルには 危なくない文字なので そのまま</Title></Pop>
      <Pop d={at(0.7)}><Card color={C.red}><Title size={42} color={C.red}>{REC.quote.result}</Title></Card></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="受付の紙" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab65_argument_injection" />,
  code: Code,
  login: Login,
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
  outro: () => <OutroCard lab="lab65_argument_injection" at={useAt()} />,
};
