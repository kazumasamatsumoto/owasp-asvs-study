import { useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab33.json';

type Run = { response: string; ran: string[] };
type Key = 'normal' | 'wrong' | 'attack' | 'leak' | 'quiz';
type Side = Record<Key, Run>;
const EX = REC.exercise as Side;
const SO = REC.solution as Side;
const CASES = REC.cases as Record<Key, string>;

/** 送ったヘッダ（記録） */
const SendCard: React.FC<{ k: Key; d?: number; color?: string; width?: number; title?: string }> = ({ k, d = 0, color = C.line, width = 1500, title = '送ったヘッダ' }) => (
  <Pop d={d}>
    <Card color={color} style={{ width, padding: '16px 36px' }}>
      <Label>{title}</Label>
      <Mono size={50}>
        <span style={{ color: C.dim }}>Content-Type: </span>
        <span style={{ color: C.gold }}>{CASES[k]}</span>
      </Mono>
    </Card>
  </Pop>
);

/** 返ってきた応答（記録） */
const Reply: React.FC<{ run: Run; d?: number; color?: string; width?: number; size?: number; title?: string }> = ({ run, d = 0, color = C.line, width = 1500, size = 50, title = '返ってきた応答' }) => (
  <Pop d={d}>
    <Card color={color} style={{ width, padding: '16px 36px' }}>
      <Label>{title}</Label>
      <Mono size={size} color={color === C.red ? C.red : color === GREEN ? GREEN : C.text}>{run.response}</Mono>
      <div style={{ marginTop: 8 }}>
        <Mono size={30} color={C.dim}>{`動いたコマンド：${run.ran.length ? run.ran.join(', ') : 'なし'}`}</Mono>
      </div>
    </Card>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <SendCard k="attack" color={C.red} />
      <Arrow d={at(0.25)} down />
      <div style={{ transform: `translateX(${shake(f, at(0.45), 14, 14)}px)` }}>
        <Reply run={EX.attack} d={at(0.35)} color={C.red} size={60} />
      </div>
      <Pop d={at(0.6)}><Mono size={30} color={C.dim}>手元の Lab33・直す前のサーバー・コマンドは偽物</Mono></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Sticker>事件編</Sticker></Pop>
      <Title size={120}>Apache Struts</Title>
      <Pop d={at(0.15)}><Mono size={60} color={C.gold}>CVE-2017-5638</Mono></Pop>
      <Pop d={at(0.45)}><Title size={52} color={C.red}>→ Equifax の 大きな情報漏えい</Title></Pop>
    </Center>
  );
};

const Soft = () => {
  const at = useAt();
  return (
    <Center row gap={24}>
      <Pop><Card style={{ width: 340, textAlign: 'center' }}><div style={{ fontSize: 100 }}>💻</div><Title size={44}>ブラウザ</Title><Title size={34} color={C.dim}>ファイルを送る</Title></Card></Pop>
      <Arrow d={at(0.2)} />
      <Pop d={at(0.25)}><Card color={C.fire} style={{ width: 680, textAlign: 'center' }}><div style={{ fontSize: 100 }}>☕</div><Title size={52}>Apache Struts 2</Title><Title size={34} color={C.dim}>Java の Web アプリの枠組み</Title><Title size={38} color={C.red}>弱点：ファイルを受け取る部品</Title></Card></Pop>
      <Arrow d={at(0.5)} />
      <Pop d={at(0.55)}><Card color={C.red} style={{ width: 440, textAlign: 'center' }}><div style={{ fontSize: 90 }}>⚠️</div><Title size={40}>エラーの文言の</Title><Title size={40} color={C.red}>中の式を計算</Title></Card></Pop>
    </Center>
  );
};


const DateScene = () => {
  const at = useAt();
  const rows: [string, string][] = [
    ['2017-03', 'Apache が修正版（S2-045）'],
    ['2017-03-11', 'NVD で公開'],
    ['2017-03', 'すでに悪用されていた（NVD）'],
  ];
  return (
    <Center gap={26}>
      {rows.map(([d, t], i) => (
        <Pop key={t} d={at(0.05 + i * 0.25)}>
          <Card color={i === 2 ? C.red : C.line} style={{ width: 1400, display: 'flex', gap: 50, alignItems: 'center', padding: '18px 40px' }}>
            <div style={{ width: 380 }}><Mono size={60} color={C.gold}>{d}</Mono></div>
            <Title size={52} color={i === 2 ? C.red : C.text}>{t}</Title>
          </Card>
        </Pop>
      ))}
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="9.8" sev="Critical" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログインなしで'], ['C/I/A:H', 'コマンドが動く']]} />;
};

const Kev = () => (
  <Center gap={30}>
    <Pop><Card color={C.red} style={{ width: 1500, textAlign: 'center' }}><Label>CISA（アメリカの政府機関）</Label><Title size={52}>悪用が確認された脆弱性のリスト</Title><Title size={52} color={C.red}>2021-11-03 に追加</Title></Card></Pop>
  </Center>
);

const Timeline: React.FC<{ rows: [string, string, boolean?][]; at: (x: number) => number; source?: boolean; footer?: React.ReactNode }> = ({ rows, at, source = true, footer }) => (
  <Center gap={20}>
    {source && <Pop><Label>アメリカ会計検査院（GAO）の報告 GAO-18-559 より</Label></Pop>}
    {rows.map(([d, t, hot], i) => (
      <Pop key={t} d={at(0.05 + i * 0.22)}>
        <Card color={hot ? C.red : C.line} style={{ width: 1600, display: 'flex', gap: 46, alignItems: 'center', padding: '16px 36px' }}>
          <div style={{ width: 340 }}><Mono size={52} color={C.gold}>{d}</Mono></div>
          <Title size={46} color={hot ? C.red : C.text}>{t}</Title>
        </Card>
      </Pop>
    ))}
    {footer}
  </Center>
);

const Equifax1 = () => (
  <Timeline at={useAt()} rows={[
    ['2017-03-08', 'US-CERT が Struts の弱点を公表'],
    ['2017-03-10', '苦情受付サイトが古い版のままと見つけられる', true],
  ]} />
);

const Equifax2 = () => {
  const at = useAt();
  return (
    <Timeline at={at} rows={[
      ['2017-05-13', 'データの持ち出しが始まる', true],
      ['2017-07-29', 'Equifax が気づく'],
      ['2017-09-07', '公表'],
    ]} footer={<Pop d={at(0.75)}><Title size={56} color={C.red}>名前・社会保障番号など 少なくとも 1 億 4550 万人分</Title></Pop>} />
  );
};

/** 受付係のメモ */
const Memo: React.FC<{ rest?: string; d?: number; hot?: boolean; color?: string }> = ({ rest, d = 0, hot, color }) => (
  <Pop d={d}>
    <Card color={color ?? (hot ? C.red : C.line)} style={{ width: 1300, textAlign: 'center' }}>
      <Label>📝 ロボットに渡すメモ</Label>
      <Title size={54}>種類が違います{rest !== undefined && <span>：<span style={{ color: hot ? C.red : C.gold }}>{rest}</span></span>}</Title>
    </Card>
  </Pop>
);

const Robot1 = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Card style={{ width: 1100, textAlign: 'center' }}><div style={{ fontSize: 80 }}>📦</div><Title size={50}>伝票「荷物の種類」：<span style={{ color: C.gold }}>ぞう</span></Title></Card></Pop>
      <Arrow d={at(0.25)} down />
      <Pop d={at(0.3)}><Title size={46} color={C.dim}>🧑‍💼 受付係「おかしい」</Title></Pop>
      <Memo d={at(0.45)} />
      <Pop d={at(0.7)}><Title size={46} color={C.dim}>→ 🤖 倉庫ロボットへ</Title></Pop>
    </Center>
  );
};

const Robot2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Memo rest="ぞう" />
      <Pop d={at(0.35)}><Card color={C.fire} style={{ width: 1300, textAlign: 'center' }}><div style={{ fontSize: 80 }}>🤖</div><Title size={48}>メモの中の <span style={{ color: C.gold }}>{'｛ … ｝'}</span> は</Title><Title size={48}>命令として実行する</Title></Card></Pop>
    </Center>
  );
};

const Robot3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={26}>
      <Pop><Card color={C.red} style={{ width: 1100, textAlign: 'center' }}><div style={{ fontSize: 70 }}>😈📦</div><Title size={50}>伝票「荷物の種類」：<span style={{ color: C.red }}>{'｛金庫を開けろ｝'}</span></Title></Card></Pop>
      <Memo rest="｛金庫を開けろ｝" d={at(0.25)} hot />
      <div style={{ transform: `translateX(${shake(f, at(0.6), 12, 12)}px)` }}>
        <Pop d={at(0.5)}><Title size={60} color={C.red}>🤖 → 🔓 金庫が開いた</Title></Pop>
      </div>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['📦 伝票の欄', 'Content-Type ヘッダ', '利用者が自由に書ける'],
    ['📝 メモ', 'エラーの文言', '届いたヘッダを書き写す'],
    ['🤖 ロボット', '文言の中の式を計算する仕組み', '本物は OGNL という式言語'],
  ];
  return (
    <Center gap={22}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at(0.05 + i * 0.25)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 460, padding: '16px 28px' }}><Title size={42}>{a}</Title></Card>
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
      <Pop><Card style={{ width: 700, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🐍</div><Title size={44}>小さなアップロード受付</Title><Mono size={28} color={C.dim}>labs/lab33_header_expression</Mono></Card></Pop>
      <Pop d={at(0.35)}><Card color={GREEN} style={{ width: 660, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🧪</div><Title size={44}>コマンドは偽物</Title><Title size={36} color={C.dim}>パスワードも作り物</Title></Card></Pop>
    </Center>
  );
};

const Code1 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.PARSE} steps={[{ lines: [27, 28], at: at(0.05) }, { lines: [35, 36, 37], at: at(0.45) }]} fontSize={28} width={1840} />
    </Center>
  );
};

const Code2 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.MESSAGE} steps={[{ lines: [14, 15], at: at(0.05) }, { lines: [18, 19, 20, 21], at: at(0.45) }]} fontSize={30} width={1840} />
    </Center>
  );
};

const Normal = () => {
  const at = useAt();
  const rows: [string, Key][] = [
    ['ふつう', 'normal'],
    ['形式が違う', 'wrong'],
  ];
  return (
    <Center gap={30}>
      <Pop><Label>直す前（記録）</Label></Pop>
      {rows.map(([t, k], i) => (
        <Pop key={t} d={at(0.05 + i * 0.4)}>
          <Card style={{ width: 1600, padding: '18px 36px' }}>
            <Label>{t}</Label>
            <Mono size={44}><span style={{ color: C.dim }}>Content-Type: </span><span style={{ color: C.gold }}>{CASES[k]}</span></Mono>
            <div style={{ marginTop: 10 }}><Mono size={48}>{`→ ${EX[k].response}`}</Mono></div>
          </Card>
        </Pop>
      ))}
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <SendCard k="attack" title="ヘッダに式を書く" color={C.red} />
      <Arrow d={at(0.2)} down />
      <div style={{ transform: `translateX(${shake(f, at(0.45), 12, 12)}px)` }}>
        <Reply run={EX.attack} d={at(0.35)} color={C.red} size={60} />
      </div>
    </Center>
  );
};

const Leak = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <SendCard k="leak" title="設定値の式を書く" color={C.red} />
      <Arrow d={at(0.2)} down />
      <div style={{ transform: `translateX(${shake(f, at(0.45), 12, 12)}px)` }}>
        <Reply run={EX.leak} d={at(0.35)} color={C.red} size={60} />
      </div>
    </Center>
  );
};

const Robot4 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 1100, textAlign: 'center' }}><div style={{ fontSize: 70 }}>😈📦</div><Title size={50}>伝票「荷物の種類」：<span style={{ color: C.red }}>{'｛金庫を開けろ｝'}</span></Title></Card></Pop>
      <Arrow d={at(0.25)} down />
      <Memo d={at(0.3)} color={GREEN} />
      <Pop d={at(0.6)}><Title size={50} color={GREEN}>客の文字は写さない → 🤖 に命令が届かない</Title></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.FIX} highlight={[35, 36, 37]} at={at(0.2)} fontSize={32} width={1840} />
      <Pop d={at(0.55)}><Title size={46} color={C.dim}>例外の時は 決まった文言だけ</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const rows: [string, Key][] = [
    ['ふつう', 'normal'],
    ['攻撃 1', 'attack'],
    ['攻撃 2', 'leak'],
  ];
  return (
    <Center gap={22}>
      <Pop><Label>直した後（記録）</Label></Pop>
      {rows.map(([t, k], i) => (
        <Pop key={t} d={at(0.05 + i * 0.22)}>
          <Card color={i === 0 ? C.line : GREEN} style={{ width: 1700, display: 'flex', alignItems: 'center', gap: 30, padding: '16px 30px' }}>
            <div style={{ width: 170 }}><Title size={38}>{t}</Title></div>
            <div style={{ flex: 1 }}><Mono size={34} color={C.gold}>{CASES[k]}</Mono></div>
            <div style={{ width: 640, textAlign: 'right' }}>
              <Mono size={36} color={i === 0 ? C.text : GREEN}>{SO[k].response}</Mono>
              <div><Mono size={26} color={C.dim}>{`動いたコマンド：${SO[k].ran.length ? SO[k].ran.join(', ') : 'なし'}`}</Mono></div>
            </div>
          </Card>
        </Pop>
      ))}
    </Center>
  );
};

const Real = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Label>本物の Struts（Apache の告知 S2-045 と NVD より）</Label></Pop>
      <Pop d={at(0.1)}><Card style={{ width: 1400, textAlign: 'center' }}><Title size={42}>弱点があった版</Title><Mono size={44} color={C.red}>2.3.32 より前の 2.3.x ・ 2.5.10.1 より前の 2.5.x</Mono><div style={{ height: 16 }} /><Title size={42}>直った版</Title><Mono size={44} color={GREEN}>2.3.32 ・ 2.5.10.1</Mono></Card></Pop>
      <Pop d={at(0.55)}><Title size={60} color={GREEN}>使う側は すぐに修正版に更新する</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const items = ['どこでその部品を使っているか 一覧を持つ', '修正の知らせが 担当者に届く仕組みを作る'];
  return (
    <Center gap={26}>
      <Pop><Card color={C.red} style={{ width: 1500, textAlign: 'center', padding: '14px 30px' }}><Title size={44} color={C.red}>Equifax：修正の知らせが 古い宛先リストで担当者に届かなかった</Title></Card></Pop>
      <Pop d={at(0.05)}><Label>だから</Label></Pop>
      {items.map((t, i) => (
        <Pop key={t} d={at(0.35 + i * 0.25)}><Card color={C.gold} style={{ width: 1500, textAlign: 'center', padding: '18px 30px' }}><Title size={50}>{t}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={60} color={C.red}>届いた文字を 式として計算しない</Title></Pop>
      <Pop d={at(0.3)}><Title size={60} color={GREEN}>エラーの時は 決まった文言だけ</Title></Pop>
      <Pop d={at(0.6)}><Title size={60} color={GREEN}>部品の弱点は 更新で直す</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CVE-2017-5638', 'Apache Struts 2 のファイル受け取り部品'],
        ['CWE-755', '例外の扱いの誤り（NVD の分類）'],
        ['OWASP Top 10:2025', 'A03 Software Supply Chain Failures'],
        ['ASVS V1.3.2・V16.5.1・V15.2.1', '式にしない ・ 漏らさない ・ 更新する'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Sticker>QUIZ</Sticker>
      <SendCard k="quiz" title="直す前のサーバーに" width={1400} />
      <Pop d={at(0.5)}><Title size={70}>何が返ってくる？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Title size={64} color={C.red}>400 のエラーに パスワードが出る</Title>
      <Reply run={EX.quiz} d={at(0.15)} color={C.red} size={56} width={1400} title="直す前（記録）" />
      <Reply run={SO.quiz} d={at(0.45)} color={GREEN} size={56} width={1400} title="直した後（記録）" />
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
  equifax1: Equifax1,
  equifax2: Equifax2,
  ch2: () => <ChapterCard no="2" title="宅配の受付と倉庫ロボット" />,
  robot1: Robot1,
  robot2: Robot2,
  robot3: Robot3,
  map: MapScene,
  ch3: () => <ChapterCard no="3" title="手元で再現する" sub="labs/lab33_header_expression" />,
  lab: Lab,
  code1: Code1,
  code2: Code2,
  normal: Normal,
  attack: Attack,
  leak: Leak,
  ch4: () => <ChapterCard no="4" title="どう直すか" />,
  robot4: Robot4,
  fix: Fix,
  fixRec: FixRec,
  real: Real,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab33_header_expression" at={useAt()} />,
};
