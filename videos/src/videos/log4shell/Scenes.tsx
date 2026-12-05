import { useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab24.json';

type Run = { status: string; log: string[]; calls: string[]; ran: string[] };
type Side = Record<'normal' | 'attack' | 'leak' | 'quiz', Run>;
const EX = REC.exercise as Side;
const SO = REC.solution as Side;
const CASES = REC.cases;

/** 送ったリクエスト（記録） */
const ReqCard: React.FC<{ title: string; path?: string; ua: string; d?: number; color?: string; uaColor?: string }> = ({ title, path = '/', ua, d = 0, color = C.line, uaColor = C.gold }) => (
  <Pop d={d}>
    <Card color={color} style={{ width: 1600 }}>
      <Label>{title}</Label>
      <div><Mono size={34} color={C.dim}>{`GET ${path}`}</Mono></div>
      <div style={{ wordBreak: 'break-all' }}><Mono size={34} color={C.dim}>User-Agent: </Mono><Mono size={40} color={uaColor}>{ua}</Mono></div>
    </Card>
  </Pop>
);

/** サーバーで起きたこと（記録）。ログの行・外への通信・動いたプログラム */
const ResultCard: React.FC<{ run: Run; d?: number; color?: string; width?: number }> = ({ run, d = 0, color = C.line, width = 1600 }) => {
  const at = useAt();
  return (
    <Pop d={d}>
      <Card color={color} style={{ width }}>
        <Label>ログに書かれた行</Label>
        <div style={{ wordBreak: 'break-all' }}><Mono size={36} color={C.text}>{run.log[0]}</Mono></div>
        <div style={{ marginTop: 14 }}><Label>外への通信</Label></div>
        <Mono size={36} color={run.calls.length ? C.red : GREEN}>{run.calls.length ? run.calls.join(' ') : 'なし'}</Mono>
        {run.ran.length > 0 && (
          <>
            <div style={{ marginTop: 14 }}><Label>サーバーの中で</Label></div>
            <Title size={44} color={C.red}>{`⚠️ ${run.ran[0]}`}</Title>
          </>
        )}
      </Card>
    </Pop>
  );
};

/** ホテルの名簿の 1 行 */
const Ledger: React.FC<{ name: string; color?: string; note?: string; width?: number }> = ({ name, color = C.line, note, width = 760 }) => (
  <Card color={color} style={{ width, textAlign: 'center' }}>
    <div style={{ fontSize: 90 }}>📒</div>
    <Label>名前の欄</Label>
    <Title size={46} color={C.gold}>{name}</Title>
    {note && <div style={{ marginTop: 8 }}><Title size={36} color={C.dim}>{note}</Title></div>}
  </Card>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <ReqCard title="ブラウザの名前の欄に 1 行（記録）" ua={CASES.attack.ua} />
      <Arrow d={at(0.3)} down />
      <div style={{ transform: `translateX(${shake(f, at(0.55), 14, 14)}px)` }}>
        <Pop d={at(0.5)}><Card color={C.red} style={{ width: 1600, textAlign: 'center' }}><Title size={58} color={C.red}>{`⚠️ ${EX.attack.ran[0]}`}</Title></Card></Pop>
      </div>
      <Pop d={at(0.6)}><Mono size={30} color={C.dim}>手元の Lab24・直す前のロガー・偽のサーバー</Mono></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Sticker>事件編</Sticker></Pop>
      <Title size={130}>Log4Shell</Title>
      <Pop d={at(0.2)}><Title size={52} color={C.dim}>ログを書く部品が 文字の中の命令を実行した</Title></Pop>
      <Pop d={at(0.45)}><Mono size={56} color={C.gold}>CVE-2021-44228</Mono></Pop>
    </Center>
  );
};

const Soft = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 520, textAlign: 'center' }}><div style={{ fontSize: 100 }}>☕</div><Title size={44}>Java のプログラム</Title><Mono size={30} color={C.dim}>Web サーバー・業務システム …</Mono></Card></Pop>
      <Arrow d={at(0.25)} />
      <Pop d={at(0.3)}><Card color={C.fire} style={{ width: 640, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📝</div><Title size={52}>Apache Log4j 2</Title><Title size={36} color={C.dim}>ログを書くための部品</Title></Card></Pop>
    </Center>
  );
};

const DateScene = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Label>NVD で公開</Label></Pop>
      <Pop d={at(0.05)}><Title size={110}>2021 年 12 月 10 日</Title></Pop>
      <Pop d={at(0.45)}><Mono size={70} color={C.gold}>CVE-2021-44228</Mono></Pop>
      <Pop d={at(0.55)}><Mono size={30} color={C.dim}>対象：Log4j 2.0-beta9 〜 2.15.0（2.12.2・2.12.3・2.3.1 を除く）</Mono></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="10.0" sev="Critical" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログインなしで'], ['C/I/A:H', 'すべて重大']]} />;
};

const Kev = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Card color={C.red} style={{ width: 1400, textAlign: 'center' }}><Label>CISA（アメリカの政府機関）</Label><Title size={60}>悪用が確認された脆弱性のリスト</Title><Mono size={34} color={C.dim}>Known Exploited Vulnerabilities</Mono></Card></Pop>
      <Pop d={at(0.4)}><Title size={60} color={C.red}>2021-12-10 に追加</Title></Pop>
    </Center>
  );
};

const Hotel1 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Ledger name="山田 花子" width={560} /></Pop>
      <Arrow d={at(0.3)} />
      <Pop d={at(0.35)}><Card style={{ width: 560, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🧑‍💼</div><Title size={42}>係が帳簿に写す</Title><Title size={42} color={C.gold}>山田 花子</Title></Card></Pop>
    </Center>
  );
};

const Hotel2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Label>係の決まり</Label></Pop>
      <Pop d={at(0.1)}><Card color={C.fire} style={{ width: 1500, textAlign: 'center' }}><Title size={56}>「電話：番号」と書いてあれば</Title></Card></Pop>
      <Arrow d={at(0.4)} down />
      <Pop d={at(0.45)}><Card color={C.fire} style={{ width: 1500, textAlign: 'center' }}><Title size={56}>📞 電話して 言われたとおりにした結果を写す</Title></Card></Pop>
    </Center>
  );
};

const Hotel3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center row gap={34}>
      <Pop><Ledger name="電話：悪い人の番号" color={C.red} width={560} /></Pop>
      <Arrow d={at(0.25)} />
      <Pop d={at(0.3)}><Card style={{ width: 460, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📞</div><Title size={40}>係が電話する</Title><Title size={34} color={C.dim}>「金庫を開けて」</Title></Card></Pop>
      <Arrow d={at(0.55)} />
      <div style={{ transform: `translateX(${shake(f, at(0.62), 12, 12)}px)` }}>
        <Pop d={at(0.6)}><Card color={C.red} style={{ width: 420, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🔓</div><Title size={42} color={C.red}>金庫が開いた</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🧑‍💼 名簿の係', 'ログを書く部品', 'Log4j'],
    ['📒 名前の欄', '利用者が送る文字', 'User-Agent など'],
    ['📞 電話する', '外のサーバーに取りに行く', '${jndi:ldap://…}'],
  ];
  return (
    <Center gap={22}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at(0.05 + i * 0.25)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1600 }}>
            <Card style={{ width: 500, padding: '16px 28px' }}><Title size={42}>{a}</Title></Card>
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

const Core = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 480, textAlign: 'center' }}><Title size={46}>書き写すだけ</Title><Title size={46}>のはずの文字</Title></Card></Pop>
      <Arrow d={at(0.25)} />
      <Pop d={at(0.3)}><Card color={C.red} style={{ width: 520, textAlign: 'center' }}><Title size={46} color={C.red}>命令として読む</Title></Card></Pop>
    </Center>
  );
};

const Lab = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 600, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🐍</div><Title size={44}>小さなロガー</Title><Mono size={30} color={C.dim}>labs/lab24_log_lookup</Mono></Card></Pop>
      <Pop d={at(0.35)}><Card color={GREEN} style={{ width: 640, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🧪</div><Title size={44}>外のサーバーは偽物</Title><Title size={36} color={C.dim}>本物の通信はしない</Title></Card></Pop>
    </Center>
  );
};

const Handler = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.HANDLER} highlight={[30]} at={at(0.3)} fontSize={34} width={1700} />
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [15, 16], at: at(0.1) }, { lines: [22, 23, 24], at: at(0.5) }]} maxLines={13} fontSize={26} width={1860} />
    </Center>
  );
};

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <ReqCard title="ふつうのアクセス" ua={CASES.normal.ua} />
      <Arrow d={at(0.3)} down />
      <ResultCard run={EX.normal} d={at(0.35)} />
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <ReqCard title="ブラウザの名前を この 1 行にして送る" ua={CASES.attack.ua} color={C.red} />
      <Pop d={at(0.45)}><Title size={44} color={C.dim}>${'{'} … {'}'} の中身を ロガーが調べる</Title></Pop>
    </Center>
  );
};

const Attack2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Label>直す前のロガー・記録</Label></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.4), 12, 12)}px)` }}>
        <ResultCard run={EX.attack} color={C.red} />
      </div>
    </Center>
  );
};

const Leak = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <ReqCard title="中に env を入れる" ua={CASES.leak.ua} color={C.red} />
      <Arrow d={at(0.3)} down />
      <ResultCard run={EX.leak} d={at(0.35)} color={C.red} />
    </Center>
  );
};

const Hotel4 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Ledger name="電話：悪い人の番号" width={560} /></Pop>
      <Arrow d={at(0.3)} />
      <Pop d={at(0.35)}><Card color={GREEN} style={{ width: 720, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🧑‍💼</div><Title size={40}>ただの文字として写す</Title><Title size={40} color={C.gold}>電話：悪い人の番号</Title><Title size={36} color={GREEN}>電話はしない</Title></Card></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.FIX} highlight={[12]} at={at(0.2)} fontSize={30} width={1860} />
      <Pop d={at(0.55)}><Title size={46} color={C.dim}>${'{'} … {'}'} を調べない・外に取りに行かない</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Pop><Label>直した後：同じ 2 つの攻撃（記録）</Label></Pop>
      <ResultCard run={SO.attack} color={GREEN} d={at(0.05)} />
      <ResultCard run={SO.leak} color={GREEN} d={at(0.3)} />
    </Center>
  );
};

const Real = () => {
  const at = useAt();
  const steps: [string, string][] = [
    ['2.15.0', 'この動きを 最初から止めた'],
    ['2.16.0', '機能そのものを 取り除いた'],
  ];
  return (
    <Center gap={26}>
      <Pop><Label>本物の Log4j（NVD の説明より）</Label></Pop>
      {steps.map(([v, t], i) => (
        <Pop key={v} d={at(0.1 + i * 0.25)}>
          <Card color={GREEN} style={{ width: 1400, display: 'flex', gap: 40, alignItems: 'center', padding: '18px 34px' }}>
            <Mono size={56} color={C.gold}>{v}</Mono>
            <Title size={48}>{t}</Title>
          </Card>
        </Pop>
      ))}
      <Pop d={at(0.7)}><Title size={56} color={GREEN}>使う側は 修正版に更新する</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const items = ['使っている部品の一覧を持つ', 'すぐ更新できるようにしておく', 'サーバーから外への通信は 必要な先だけ'];
  return (
    <Center gap={22}>
      <Pop><Label>加えて</Label></Pop>
      {items.map((t, i) => (
        <Pop key={t} d={at(0.1 + i * 0.22)}><Card color={C.gold} style={{ width: 1400, textAlign: 'center', padding: '18px 30px' }}><Title size={50}>{t}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={62} color={C.red}>ログに書く文字を 命令として読まない</Title></Pop>
      <Pop d={at(0.45)}><Title size={62} color={GREEN}>部品の弱点は 更新で直す</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CVE-2021-44228', 'Apache Log4j 2（Log4Shell）'],
        ['CWE-917', '式言語のインジェクション（NVD の分類）'],
        ['OWASP Top 10:2025', 'A05 Injection ・ A03 Supply Chain'],
        ['ASVS V16.4.1・V15.2.1', 'ログはデータとして扱う ・ 部品を期限内に更新'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Sticker>QUIZ</Sticker>
      <Pop>
        <Card style={{ width: 1400 }}>
          <Label>直す前のロガー・ページのパスに入れて開く</Label>
          <Mono size={52} color={C.gold}>{`GET ${CASES.quiz.path}`}</Mono>
        </Card>
      </Pop>
      <Pop d={at(0.5)}><Title size={70}>ログには何が書かれる？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Title size={72} color={C.red}>設定のパスワードが書かれる</Title>
      <Pop d={at(0.15)}>
        <Card style={{ width: 1500 }}>
          <Label>直す前（記録）</Label>
          <div><Mono size={44} color={C.red}>{EX.quiz.log[0]}</Mono></div>
          <div style={{ marginTop: 14 }}><Label>直した後（記録）</Label></div>
          <div><Mono size={44} color={GREEN}>{SO.quiz.log[0]}</Mono></div>
        </Card>
      </Pop>
      <Pop d={at(0.4)}><Mono size={28} color={C.dim}>パスワードは作り物</Mono></Pop>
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
  ch2: () => <ChapterCard no="2" title="ホテルの宿泊名簿で考える" />,
  hotel1: Hotel1,
  hotel2: Hotel2,
  hotel3: Hotel3,
  map: Map,
  core: Core,
  ch3: () => <ChapterCard no="3" title="手元で再現する" sub="labs/lab24_log_lookup" />,
  lab: Lab,
  handler: Handler,
  code: Code,
  normal: Normal,
  attack: Attack,
  attack2: Attack2,
  leak: Leak,
  ch4: () => <ChapterCard no="4" title="どう直されたか" />,
  hotel4: Hotel4,
  fix: Fix,
  fixRec: FixRec,
  real: Real,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab24_log_lookup" at={useAt()} />,
};
