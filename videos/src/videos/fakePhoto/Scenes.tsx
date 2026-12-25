import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab84.json';

type Got = { name: string; mime: string; head: string; show: string; tap: string; stolen: number };
const EX: Record<string, Got> = REC.exercise;
const SO: Record<string, Got> = REC.solution;

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center', gap: 24 };

/** トークの画面。記録の show（画面に出た種類）をそのまま出す */
const Talk: React.FC<{ v: Got; from?: string; width?: number }> = ({ v, from = '友だち', width = 560 }) => {
  const known = v.show === '写真';
  return (
    <div style={{ width, boxSizing: 'border-box', background: '#dfe8ef', borderRadius: 28, padding: '22px 28px 28px', fontFamily: sans, fontWeight: 900, color: '#222', boxShadow: '0 24px 60px #0008' }}>
      <div style={{ fontSize: 30, color: '#556' }}>💬 {from}</div>
      <div style={{ marginTop: 14, background: '#fff', borderRadius: 20, padding: '16px 24px', fontSize: 32 }}>あけまして おめでとう！</div>
      <div style={{ marginTop: 14, background: '#fff', borderRadius: 20, padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 22 }}>
        <div style={{ fontSize: 84, lineHeight: 1.1 }}>{known ? '🖼️' : '❔'}</div>
        <div style={{ fontSize: known ? 52 : 40, color: known ? '#222' : '#c1121f' }}>{v.show}</div>
      </div>
    </div>
  );
};

/** ファイルに付いてきたもの。mime と name は送った人が書いた文字 */
const FileCard: React.FC<{ v: Got; color?: string; head?: boolean; mark?: 'mime' | 'name' | 'head'; label?: string; width?: number }> = ({ v, color = C.line, head, mark, label = '届いた ファイル', width = 640 }) => {
  const line = (k: string, key: 'mime' | 'name' | 'head', val: string) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 20, marginTop: 8 }}>
      <Title size={34} color={C.dim}>{k}</Title>
      <Mono size={38} color={mark === key ? C.red : C.text}>{val}</Mono>
    </div>
  );
  return (
    <Card color={color} style={{ width, boxSizing: 'border-box' }}>
      <Label><span style={{ marginRight: 14 }}>📎</span>{label}</Label>
      {line('種類', 'mime', v.mime)}
      {line('名前', 'name', v.name)}
      {head ? line('中身の先頭', 'head', v.head) : null}
    </Card>
  );
};

const Result: React.FC<{ v: Got; color: string; label?: string }> = ({ v, color, label = '押した結果（記録）' }) => (
  <Card color={color} style={{ width: 600, boxSizing: 'border-box', textAlign: 'center' }}>
    <Label>{label}</Label>
    <Title size={50} color={color}>{v.tap}</Title>
  </Card>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={30} color={C.dim}>手元のテスト用アプリの記録（アプリも会員も架空）</Title>
      <Row gap={50}>
        <Talk v={EX.fake} />
        <Arrow d={at(0.3)} />
        <div style={{ ...col, gap: 30 }}>
          <Pop d={at(0.38)}><Card color={C.red} style={{ width: 760, boxSizing: 'border-box', textAlign: 'center' }}><Label>押したら</Label><Title size={66} color={C.red}>{EX.fake.tap}</Title></Card></Pop>
          <Pop d={at(0.6)}><Card color={C.red} style={{ width: 760, boxSizing: 'border-box', textAlign: 'center' }}><Label>読まれた 住所録</Label><Title size={92} color={C.red}>📒 {EX.fake.stolen} 人分</Title></Card></Pop>
        </div>
      </Row>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Talk v={EX.fake} />
        <Pop d={at(0.42)}><Actor icon="👆" name="1 回 押しただけ" /></Pop>
        <Pop d={at(0.42)}><Actor icon="👩" name="花子さん" /></Pop>
      </Row>
      <Pop d={at(0.14)}><Row gap={40}><Title size={54}>画面には 確かに 「{EX.fake.show}」</Title><Sticker>CWE-451</Sticker></Row></Pop>
    </Center>
  );
};

/** 箱に貼った紙 1 枚 */
const Tag: React.FC<{ head: string; body: string; color?: string }> = ({ head, body, color = '#222' }) => (
  <div style={{ width: 460, height: 270, boxSizing: 'border-box', background: '#f6f1e3', borderRadius: 12, padding: '26px 34px', fontFamily: sans, fontWeight: 900, color: '#222', boxShadow: '0 24px 60px #0008' }}>
    <div style={{ fontSize: 32, color: '#666' }}>{head}</div>
    <div style={{ fontSize: 50, marginTop: 24, lineHeight: 1.35, color, whiteSpace: 'pre-line' }}>{body}</div>
  </div>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={46}>
        <Actor icon="📦" name="届いた箱" />
        <Pop d={at(0.24)}><Tag head="表の紙・品名" body="🍊 みかん" /></Pop>
        <Arrow d={at(0.3)} />
        <Pop d={at(0.16)}><Actor icon="🧑‍💼" name="受付の人" /></Pop>
        <Arrow d={at(0.6)} />
        <Pop d={at(0.8)}><Actor icon="👩" name="花子さん" /></Pop>
      </Row>
      <Pop d={at(0.56)}><Title size={54}>「みかんが 届きましたよ」</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={46}>
        <Actor icon="👩" name="「開けて」" />
        <Arrow d={at(0.24)} />
        <Pop d={at(0.28)}><Actor icon="👷" name="開ける係" /></Pop>
        <Arrow d={at(0.46)} />
        <Pop d={at(0.48)}><Tag head="裏の紙・開け方" body={'🎆 花火\n火をつける'} color="#c1121f" /></Pop>
        <Pop d={at(0.84)}><Actor icon="🔥" name="点火" /></Pop>
      </Row>
      <Pop d={at(0.5)}><Title size={54} color={C.red}>受付とは 別の紙を 見ている</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string, number][] = [
    ['🧑‍💼 受付', 'トークの画面', '種類の欄（mime）を見る', 0.02],
    ['👷 開ける係', 'パソコン', '名前の最後（.jpg .exe）を見る', 0.2],
  ];
  return (
    <Center gap={34}>
      {rows.map(([a, b, c, d]) => (
        <Pop key={a} d={at(d)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 480, boxSizing: 'border-box' }}><Title size={50}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, textAlign: 'center' }}><Title size={52}>{b}</Title><Title size={38} color={C.gold}>{c}</Title></Card>
          </div>
        </Pop>
      ))}
      <Pop d={at(0.64)}><Title size={52} color={C.red}>2 枚とも 送った人が 自由に 書ける</Title></Pop>
    </Center>
  );
};

const code = (snippet: typeof K.CODE, fontSize: number, maxLines: number, ...steps: [number[], number][]) => () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={snippet} maxLines={maxLines} steps={[{ lines: [], at: 0 }, ...steps.map(([lines, d]) => ({ lines, at: at(d) }))]} fontSize={fontSize} width={1720} />
    </Center>
  );
};
const Code = code(K.CODE, 32, 13, [[10], 0.18], [[16], 0.6]);
const Fix = code(K.FIX, 32, 13, [[13], 0.12], [[14], 0.42], [[20, 21], 0.76]);

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={36}>
        <FileCard v={EX.photo} color={GREEN} />
        <Arrow d={at(0.3)} />
        <Pop d={at(0.36)}><Talk v={EX.photo} width={500} /></Pop>
      </Row>
      <Pop d={at(0.54)}><Row><Title size={46}>👆 押すと</Title><Result v={EX.photo} color={GREEN} /></Row></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={36}>
        <Pop d={at(0.04)}><FileCard v={EX.fake} color={C.red} mark="name" label="写真と 名乗る ファイル" /></Pop>
        <Arrow d={at(0.44)} />
        <Pop d={at(0.5)}><Talk v={EX.fake} width={500} /></Pop>
      </Row>
      <Pop d={at(0.72)}><Row><Title size={46}>👆 押すと</Title><Result v={EX.fake} color={C.red} /><Title size={46}>📒 {EX.fake.stolen} 人分</Title></Row></Pop>
    </Center>
  );
};

const Exe = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={140}>
        <div style={col}><Talk v={EX.photo} /><Mono size={46} color={GREEN}>{EX.photo.name}</Mono></div>
        <div style={col}><Talk v={EX.fake} /><Mono size={46} color={C.red}>{EX.fake.name}</Mono></div>
      </Row>
      <Pop d={at(0.42)}><Title size={54} color={C.red}>花子さんの 画面では どちらも 「写真」</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop><Mono size={64} color={C.gold}>CVE-2025-30401</Mono></Pop>
      <Pop d={at(0.24)}><Title size={76}>WhatsApp for Windows</Title></Pop>
      <Pop d={at(0.48)}><Card color={C.fire} style={{ textAlign: 'center' }}><Title size={50}>💬 世界中で 使われている トークアプリ</Title></Card></Pop>
      <Pop d={at(0.7)}><Title size={38} color={C.dim}>2.2450.6 より前の版</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  const card = { width: 720, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Pop d={at(0.04)}><Card style={card}><Label>画面の表示</Label><Title size={52}>種類の欄（MIME）</Title></Card></Pop>
        <Pop d={at(0.26)}><Title size={80} color={C.red}>≠</Title></Pop>
        <Pop d={at(0.26)}><Card color={C.red} style={card}><Label>開くアプリ</Label><Title size={52} color={C.red}>名前の最後（拡張子）</Title></Card></Pop>
      </Row>
      <Pop d={at(0.54)}><Title size={52}>見るつもりで 開くと <span style={{ color: C.red }}>コードが動く おそれ</span></Title></Pop>
      <Pop d={at(0.76)}><Title size={36} color={C.dim}>開発元の分類は CWE-430（開く担当を 間違える）</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="6.7" sev="Medium" source="CVSS 3.1（NVD に掲載）" at={at} chips={[['AV:N', 'ネットワーク越し'], ['UI:R', '相手が 開く 必要'], ['悪用の証拠', '見ていない（開発元）']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Pop d={at(0.02)}><Actor icon="🧑‍💼" name="受付" /></Pop>
        <Arrow d={at(0.14)} />
        <Pop d={at(0.14)}><Tag head="裏の紙・開け方" body={'🎆 花火\n火をつける'} color="#c1121f" /></Pop>
        <Pop d={at(0.48)}><Actor icon="👀" name="中を のぞく" /></Pop>
        <Pop d={at(0.78)}><Actor icon="🙅" name="開けない" /></Pop>
      </Row>
      <Pop d={at(0.2)}><Title size={54} color={GREEN}>受付も 開ける係と 同じ紙を 見る</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Row gap={70}>
        <Title size={46} color={GREEN}>直した後（記録）</Title>
        <Pop d={at(0.44)}><Title size={46}>📒 読まれた 住所録 <span style={{ color: GREEN }}>{SO.fake.stolen} 人</span></Title></Pop>
      </Row>
      <Row gap={90}>
        <div style={col}>
          <Mono size={42} color={C.red}>{SO.fake.name}</Mono>
          <Talk v={SO.fake} width={600} />
          <Pop d={at(0.26)}><Result v={SO.fake} color={GREEN} /></Pop>
        </div>
        <Pop d={at(0.68)} style={col}>
          <Mono size={42} color={GREEN}>{SO.photo.name}</Mono>
          <Talk v={SO.photo} width={600} />
          <Result v={SO.photo} color={GREEN} />
        </Pop>
      </Row>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const card = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center gap={44}>
      <Pop d={at(0.2)}><Card color={GREEN} style={card}><Label>作る側</Label><Title size={52} color={GREEN}>🔍 ウイルススキャンも 重ねる</Title></Card></Pop>
      <Pop d={at(0.5)}><Card color={C.gold} style={card}><Label>使う側</Label><Title size={52} color={C.gold}>⬆️ アプリを 新しくする</Title><div style={{ height: 14 }} /><Title size={52} color={C.gold}>📞 怪しいときは 送った本人に 確かめる</Title></Card></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop d={at(0.08)}><Title size={60} color={C.gold}>見せるものと 動かすものを 別々に 決めない</Title></Pop>
      <Pop d={at(0.54)}><Title size={60} color={GREEN}>中身が 合わない ファイルは 開かない</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-451', '画面が 大事な情報を 誤って見せる'],
        ['ASVS V5.2.2', '拡張子と 中身が 合うか 確かめる'],
        ['ASVS V5.4.3', '届いたファイルを ウイルススキャン'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  const w = { width: 640, height: 150, boxSizing: 'border-box' as const, textAlign: 'center' as const, padding: '18px 40px' };
  return (
    <Center gap={34}>
      <Sticker size={40}>QUIZ</Sticker>
      <Pop d={at(0.16)}><FileCard v={SO.renamed} color={C.red} label="中身は プログラムの まま" mark="name" width={860} /></Pop>
      <Pop d={at(0.54)}><Title size={46}>直した後の アプリの 画面には？</Title></Pop>
      <Row gap={40}>
        <Pop d={at(0.72)}><Card style={w}><Label>A</Label><Title size={46}>写真</Title></Card></Pop>
        <Pop d={at(0.82)}><Card style={w}><Label>B</Label><Title size={46}>不明なファイル</Title></Card></Pop>
      </Row>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={64} color={GREEN}>B　{SO.renamed.show}</Title>
      <Row gap={50}>
        <Pop d={at(0.06)}><FileCard v={SO.renamed} color={C.red} head mark="head" label="名前だけ 変えた ファイル" width={760} /></Pop>
        <Pop d={at(0.24)}><FileCard v={SO.photo} color={GREEN} head label="本物の 写真" width={760} /></Pop>
      </Row>
      <Pop d={at(0.6)}><Title size={50}>名前は 変えられても <span style={{ color: C.gold }}>中身と 合わない</span></Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="みかんの箱と 2 枚の紙" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab84_fake_photo" />,
  code: Code,
  normal: Normal,
  attack: Attack,
  exe: Exe,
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
  outro: () => <OutroCard lab="lab84_fake_photo" at={useAt()} />,
};
