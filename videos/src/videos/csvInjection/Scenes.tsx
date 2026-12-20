import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab54.json';

const EX = REC.exercise;
const SO = REC.solution;
const ROWS = REC.rows;

type Cell = { kind: string; shown: string; link?: string };

/** 表計算ソフトのまね（_sheet.py）で開いたときの見え方。名前のセル（A2）は記録の値 */
const Sheet: React.FC<{ a2: Cell; width?: number }> = ({ a2, width = 1700 }) => {
  const isLink = !!a2.link;
  const head: React.CSSProperties = { background: '#e5e7eb', color: '#374151', fontWeight: 900, textAlign: 'center', padding: '6px 0', border: '1px solid #cbd5e1' };
  const td: React.CSSProperties = { background: '#fff', color: '#111827', padding: '10px 16px', border: '1px solid #cbd5e1', fontSize: 32, fontFamily: sans, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden' };
  const grid = [
    ['名前', '電話', '内容'],
    [null, ROWS[0].phone, ROWS[0].message],
    EX.victimRow,
  ];
  return (
    <div style={{ width, borderRadius: 12, overflow: 'hidden', boxShadow: '0 24px 60px #0008', fontFamily: sans }}>
      <div style={{ background: '#15803d', color: '#fff', fontWeight: 900, fontSize: 28, padding: '8px 18px' }}>📊 inquiries.csv（表計算ソフトで開いた見え方のまね）</div>
      <div style={{ display: 'grid', gridTemplateColumns: `70px ${isLink ? 520 : 820}px 1fr 1fr` }}>
        <div style={head} />
        {['A', 'B', 'C'].map((c) => <div key={c} style={{ ...head, fontSize: 26 }}>{c}</div>)}
        {grid.flatMap((row, i) => [
            <div key={`n${i}`} style={{ ...head, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</div>,
            ...row.map((v, j) => {
              if (i === 1 && j === 0) {
                return (
                  <div key={`c${i}${j}`} style={{ ...td, background: isLink ? '#fef2f2' : '#f0fdf4', fontSize: isLink ? 36 : 22, color: isLink ? '#1d4ed8' : '#111827', textDecoration: isLink ? 'underline' : 'none', fontWeight: 900, fontFamily: isLink ? sans : mono, whiteSpace: 'normal', wordBreak: 'break-all' }}>
                    {a2.shown}
                  </div>
                );
              }
              return <div key={`c${i}${j}`} style={{ ...td, fontWeight: i === 0 ? 900 : 500, background: i === 2 && j === 1 && isLink ? '#fef9c3' : td.background }}>{v}</div>;
            }),
        ])}
      </div>
    </div>
  );
};

const LinkTip: React.FC<{ url: string }> = ({ url }) => {
  const i = url.indexOf('p=') + 2;
  return (
    <Card color={C.red} style={{ padding: '16px 30px' }}>
      <Label color={C.red}>🔗 名前のセルのリンク先（記録）</Label>
      <Mono size={40} color={C.text}>{url.slice(0, i)}<span style={{ color: C.red, fontWeight: 800 }}>{url.slice(i)}</span></Mono>
    </Card>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={22}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, marginBottom: 120 }}>
        <Pop><Card style={{ width: 1700, padding: '14px 30px' }}><Label>✍️ 問い合わせの名前の欄に送った 1 行</Label><Mono size={38} color={C.gold}>{ROWS[0].name}</Mono></Card></Pop>
        <Pop d={at(0.25)}><Sheet a2={EX.attackCell} /></Pop>
        <Pop d={at(0.55)}><LinkTip url={EX.attackCell.link ?? ''} /></Pop>
      </div>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={84}>CSV インジェクション</Title>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop d={at(0.25)}><Card style={{ width: 640, textAlign: 'center' }}><Title size={46}>フォームの入力</Title><Title size={34} color={C.dim}>そのまま CSV に書き出す</Title></Card></Pop>
        <Arrow d={at(0.4)} />
        <Pop d={at(0.45)}><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><Title size={46} color={C.red}>表計算ソフトで 式として動く</Title><Title size={34} color={C.dim}>開いた管理者の パソコンで</Title></Card></Pop>
      </div>
      <Pop d={at(0.7)}><Sticker>CWE-1236</Sticker></Pop>
    </Center>
  );
};

const paper: React.CSSProperties = { background: '#fffbeb', borderRadius: 14, padding: '22px 34px', boxShadow: '0 24px 60px #0008', fontFamily: sans, color: '#1c1917', fontWeight: 900, fontSize: 40 };

const St1 = () => {
  const at = useAt();
  return (
    <Center row gap={46}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <Actor icon="🙋" name="お客さん" />
        <Pop d={at(0.1)}><div style={paper}>📝 申込用紙<br />名前：山田 花子<br />電話：090-1234-5678</div></Pop>
      </div>
      <Arrow d={at(0.35)} />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <Actor icon="🧑‍💼" name="事務の人" d={at(0.4)} />
        <Pop d={at(0.55)}><div style={paper}>📒 帳簿に 書き写す</div></Pop>
      </div>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><div style={{ ...paper, fontSize: 48 }}>📒 帳簿の決まり：行の頭が「＝」なら 指示として実行</div></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop d={at(0.35)}><div style={paper}>＝ 3 ＋ 4</div></Pop>
        <Arrow d={at(0.45)} />
        <Actor icon="🧮" name="計算係" d={at(0.5)} />
        <Arrow d={at(0.6)} />
        <Pop d={at(0.65)}><div style={{ ...paper, color: '#15803d' }}>7</div></Pop>
      </div>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
        <Actor icon="🕵️" name="ある客" />
        <Pop d={at(0.08)}><div style={{ ...paper, color: '#b91c1c' }}>名前：＝ 次の行の電話番号を<br />　　　この住所へ 送れ</div></Pop>
      </div>
      <Arrow down d={at(0.4)} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
        <Actor icon="🧮" name="計算係" d={at(0.45)} />
        <Arrow d={at(0.55)} />
        <Pop d={at(0.6)}><Card color={C.red} style={{ textAlign: 'center' }}><Title size={48} color={C.red}>✉️ 山田さんの電話番号を 送ってしまう</Title></Card></Pop>
      </div>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['📝 申込用紙', 'フォームの入力', '名前・電話・内容'],
    ['📒 帳簿', '書き出した CSV', '管理者がダウンロード'],
    ['🧮 計算係', '表計算ソフト', '開いた人の パソコンで動く'],
    ['＝ 行の頭', '式の合図', '= + - @ で始まる値'],
  ];
  return (
    <Center gap={24}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.2, 0.4, 0.65][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 520, padding: '24px 28px' }}><Title size={44}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '12px 28px', textAlign: 'center' }}>
              <Title size={46}>{b}</Title>
              <Title size={32} color={C.gold}>{c}</Title>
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
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.15) }, { lines: [12, 13], at: at(0.6) }]} fontSize={30} width={1820} maxLines={10} />
    </Center>
  );
};

const Input = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Label>📨 届いた問い合わせ（記録）</Label></Pop>
      {ROWS.map((r, i) => (
        <Pop key={i} d={at(i === 0 ? 0.08 : 0.5)}>
          <Card color={i === 0 ? C.red : C.line} style={{ width: 1700, padding: '18px 30px' }}>
            <Label color={i === 0 ? C.red : C.dim}>{`${i + 1} 件目`}</Label>
            <div><Mono size={i === 0 ? 36 : 40} color={i === 0 ? C.gold : C.text}>{`名前: ${r.name}`}</Mono></div>
            <div><Mono size={34} color={C.dim}>{`電話: ${r.phone}　内容: ${r.message}`}</Mono></div>
          </Card>
        </Pop>
      ))}
    </Center>
  );
};

const CsvText: React.FC<{ lines: string[]; good?: boolean }> = ({ lines, good }) => (
  <Card color={good ? GREEN : C.red} style={{ width: 1800, padding: '20px 30px' }}>
    <Label color={good ? GREEN : C.red}>📄 書き出した CSV（記録）</Label>
    {lines.map((l, i) => {
      const k = l.indexOf('=');
      const hit = i === 1 && k >= 0;
      return (
        <div key={i}><Mono size={30} color={i === 0 ? C.dim : C.text}>
          {hit ? <>{l.slice(0, k - (good ? 1 : 0))}<span style={{ color: good ? GREEN : C.red, background: '#0006', fontWeight: 800 }}>{l.slice(k - (good ? 1 : 0), k + 1)}</span>{l.slice(k + 1)}</> : l}
        </Mono></div>
      );
    })}
  </Card>
);

const Csv = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><CsvText lines={EX.csv} /></Pop>
      <div style={{ display: 'flex', gap: 30 }}>
        <Pop d={at(0.3)}><Card color={GREEN} style={{ width: 760, textAlign: 'center' }}><Title size={42} color={GREEN}>, と " は 正しく囲まれた</Title></Card></Pop>
        <Pop d={at(0.55)}><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><Title size={42} color={C.red}>先頭は「=」のまま</Title></Card></Pop>
      </div>
    </Center>
  );
};

const SheetScene = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Sheet a2={EX.attackCell} /></Pop>
      <Pop d={at(0.3)}><LinkTip url={EX.attackCell.link ?? ''} /></Pop>
      <Pop d={at(0.6)}><Title size={44} color={C.gold}>{`B3（山田さんの電話）＝ ${EX.victimRow[1]} が 行き先につながった`}</Title></Pop>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Actor icon="🧑‍💻" name="信頼されている 管理者" />
        <Arrow d={at(0.15)} />
        <Pop d={at(0.2)}><Card style={{ textAlign: 'center' }}><Title size={48}>🖱️「詳細」を押す</Title></Card></Pop>
        <Arrow d={at(0.35)} />
        <Pop d={at(0.4)}><Card color={C.red} style={{ textAlign: 'center' }}><Title size={48} color={C.red}>🌐 evil.example</Title><Title size={34} color={C.dim}>ほかのお客さんの電話番号</Title></Card></Pop>
      </div>
      <Pop d={at(0.6)}><Title size={46} color={C.gold}>攻撃した人は 管理画面に 入っていない</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2019-12765</Mono></Pop>
      <Pop d={at(0.12)}><Title size={110}>Joomla!</Title></Pop>
      <Pop d={at(0.3)}><Title size={50} color={C.fn}>ホームページの管理ソフト（3.9.7 より前）</Title></Pop>
      <Pop d={at(0.5)}><Title size={42} color={C.dim}>操作の記録（com_actionlogs）の CSV 書き出しが CSV インジェクションに弱い（NVD）</Title></Pop>
    </Center>
  );
};
const Cvss = () => {
  const at = useAt();
  return <CvssCard score="9.8" sev="Critical" source="NVD CVSS 3.1" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログイン不要'], ['C/I/A:H', '影響が大きい']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Actor icon="🧑‍💼" name="事務の人" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <Pop d={at(0.1)}><div style={{ ...paper, color: '#15803d' }}>📒 名前：［これは文字］＝ 次の行の電話番号を…</div></Pop>
        <Pop d={at(0.5)}><Title size={46} color={GREEN}>🧮 計算係は 印のある行を 実行しない</Title></Pop>
      </div>
    </Center>
  );
};

const FixCell = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX_CELL} steps={[{ lines: [5], at: 0 }, { lines: [11], at: at(0.55) }]} fontSize={28} width={1860} maxLines={7} />
    </Center>
  );
};

const FixUse = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX_USE} steps={[{ lines: [], at: 0 }, { lines: [20, 21], at: at(0.1) }, { lines: [17], at: at(0.55) }]} fontSize={32} width={1820} maxLines={9} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Label color={GREEN}>直した後（記録）</Label></Pop>
      <Pop d={at(0.05)}><CsvText lines={SO.csv.slice(0, 2)} good /></Pop>
      <Pop d={at(0.4)}><Sheet a2={SO.attackCell} /></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['✍️ 入力のときに 名前や電話番号の 使える文字を絞る', '電話番号は 数字と - だけ など', 0.04],
    ['⚠️ 開く人は 外へのリンクの警告を 無視しない', '表計算ソフトの 警告や 保護ビュー', 0.5],
  ];
  return (
    <Center gap={36}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1650, textAlign: 'center' }}><Title size={50}>{a}</Title><Title size={36} color={C.dim}>{b}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={68} color={C.red}>CSV は 表計算ソフトで開かれる</Title></Pop>
      <Pop d={at(0.4)}><Title size={60} color={GREEN}>= + - @ で始まる値には 先頭に ' をつける</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-1236', 'CSV ファイルの式の要素の 不適切な無害化'],
        ['OWASP A05:2025', 'インジェクション'],
        ['ASVS V1.2.10', 'CSV の書き出しで 式として読まれないようにする'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Sticker>QUIZ</Sticker>
      <Pop d={at(0.1)}><Title size={52}>直した後のコードで 内容の欄に送った</Title></Pop>
      <Pop d={at(0.2)}><Mono size={56} color={C.gold}>{SO.quiz.input}</Mono></Pop>
      <Pop d={at(0.35)}><Title size={60}>先頭に ' はつく？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.55)}><Card style={{ width: 700, height: 170, textAlign: 'center' }}><Label>A</Label><Title size={52}>つく</Title></Card></Pop>
        <Pop d={at(0.67)}><Card style={{ width: 700, height: 170, textAlign: 'center' }}><Label>B</Label><Title size={52}>つかない</Title></Card></Pop>
      </div>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={84} color={GREEN}>B　つかない</Title>
      <Pop d={at(0.15)}><Title size={50}>式の合図は 先頭の 1 文字だけ</Title></Pop>
      <Pop d={at(0.45)}><Card color={GREEN} style={{ padding: '18px 30px' }}><Label color={GREEN}>📄 CSV の行（記録）</Label><Mono size={44}>{SO.quiz.csvLine}</Mono></Card></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="お店の帳簿と計算係" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab54_csv_injection" />,
  code: Code,
  input: Input,
  csv: Csv,
  sheet: SheetScene,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  cve: Cve,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fixCell: FixCell,
  fixUse: FixUse,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab54_csv_injection" at={useAt()} />,
};
