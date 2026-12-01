import { useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab21.json';

type Res = { ok: boolean; fields?: Record<string, string>; error?: string };
type Side = { normal: Res; xxe: Res; bomb: { ok: boolean; len: number; error: string | null } };
const EX = REC.exercise as Side;
const SO = REC.solution as Side;

/** 返ってきた控え（または断られたこと） */
const Reply: React.FC<{ title: string; res: Res; d?: number; leak?: boolean; width?: number }> = ({ title, res, d = 0, leak, width = 1500 }) => {
  const color = !res.ok ? GREEN : leak ? C.red : C.line;
  return (
    <Pop d={d}>
      <Card color={color} style={{ width }}>
        <Label>{title}</Label>
        {res.ok ? (
          Object.entries(res.fields ?? {}).map(([k, v]) => (
            <div key={k} style={{ display: 'flex', gap: 30, alignItems: 'baseline' }}>
              <div style={{ width: 160 }}><Mono size={38} color={C.dim}>{k}</Mono></div>
              <Mono size={44} color={leak && k === 'note' ? C.red : C.text}>{v}</Mono>
            </div>
          ))
        ) : (
          <Title size={52} color={GREEN}>{`断られた：${res.error}`}</Title>
        )}
      </Card>
    </Pop>
  );
};

/** 紙の注文用紙 */
const Slip: React.FC<{ rows: [string, string][]; color?: string; width?: number }> = ({ rows, color = C.line, width = 620 }) => (
  <Card color={color} style={{ width, background: '#fdf6e3' }}>
    <div style={{ fontSize: 30, color: '#555', fontWeight: 700, textAlign: 'center' }}>📝 注文用紙</div>
    {rows.map(([k, v]) => (
      <div key={k} style={{ display: 'flex', gap: 20, fontSize: 40, color: '#111', fontWeight: 800, marginTop: 8 }}>
        <div style={{ width: 120, color: '#666' }}>{k}</div>
        <div>{v}</div>
      </div>
    ))}
  </Card>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Title size={60}>注文を送っただけで</Title></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.5), 14, 14)}px)` }}>
        <Reply title="返ってきた控え（直す前・記録）" res={EX.xxe} leak d={at(0.2)} />
      </div>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={120}>XXE</Title>
      <Pop d={at(0.15)}><Title size={56}>XML の外部実体</Title></Pop>
      <Pop d={at(0.3)}><Title size={50} color={C.dim}>XML の中から サーバーのファイルを読ませる</Title></Pop>
      <Pop d={at(0.5)}><Sticker>CWE-611</Sticker></Pop>
    </Center>
  );
};

const Shop1 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Slip rows={[['品物', 'りんご 3 個'], ['備考', '玄関に置いて']]} /></Pop>
      <Arrow d={at(0.2)} />
      <Actor icon="🧑‍💼" name="店員が書き写す" d={at(0.25)} size={130} />
      <Arrow d={at(0.45)} />
      <Pop d={at(0.5)}><Slip rows={[['品物', 'りんご 3 個'], ['備考', '玄関に置いて']]} color={GREEN} width={520} /></Pop>
    </Center>
  );
};

const Shop2 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Slip rows={[['品物', 'りんご 3 個'], ['備考', '別紙を見て']]} /></Pop>
      <Arrow d={at(0.3)} />
      <Pop d={at(0.35)}><Card style={{ width: 520, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📄</div><Title size={42}>店員が 別紙を</Title><Title size={42}>取ってきて 写す</Title></Card></Pop>
    </Center>
  );
};

const Shop3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Actor icon="🦹" name="悪い客" size={110} />
        <Pop d={at(0.1)}><Slip rows={[['品物', 'りんご 3 個'], ['備考', '別紙を見て'], ['別紙', '事務所の金庫の書類']]} color={C.red} width={760} /></Pop>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30, transform: `translateX(${shake(f, at(0.65), 12, 12)}px)` }}>
        <Pop d={at(0.4)}><Card color={C.red} style={{ width: 420, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🗄️</div><Title size={40}>金庫の書類</Title></Card></Pop>
        <Arrow d={at(0.5)} />
        <Pop d={at(0.55)}><Card color={C.red} style={{ width: 640, textAlign: 'center' }}><Title size={44}>控えに写して</Title><Title size={44} color={C.red}>客に返してしまう</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['📝 注文用紙', 'XML', '<order> … </order>'],
    ['📄 別紙を見て', '外部実体', '<!ENTITY x SYSTEM …>'],
    ['🗄️ 金庫の書類', 'サーバーのファイル', '/srv/shop/config.ini'],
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
      <Pop><Card style={{ width: 500, textAlign: 'center' }}><Title size={46}>客が指した所を</Title></Card></Pop>
      <Arrow d={at(0.2)} />
      <Pop d={at(0.25)}><Card style={{ width: 440, textAlign: 'center' }}><Title size={46}>確かめずに読む</Title></Card></Pop>
      <Arrow d={at(0.45)} />
      <Pop d={at(0.5)}><Card color={C.red} style={{ width: 440, textAlign: 'center' }}><Title size={46} color={C.red}>中身が漏れる</Title></Card></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} highlight={[29, 30]} at={at(0.3)} fontSize={30} width={1820} />
    </Center>
  );
};

const Step1 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={50} color={C.dim}>① ふつうの注文（直す前・記録）</Title></Pop>
      <Reply title="返ってきた控え" res={EX.normal} d={at(0.25)} />
    </Center>
  );
};

const Xml = () => {
  const at = useAt();
  const lines = [
    ['<!DOCTYPE order [', C.text],
    ['  <!ENTITY x SYSTEM "file:///srv/shop/config.ini">', C.red],
    [']>', C.text],
    ['<order><item>りんご 3 個</item>', C.text],
    ['  <note>&x;</note></order>', C.red],
  ] as const;
  return (
    <Center gap={26}>
      <Pop><Title size={50} color={C.dim}>② 攻撃者が送る注文（記録で送った XML）</Title></Pop>
      <Pop d={at(0.15)}>
        <Card color={C.red} style={{ width: 1700 }}>
          {lines.map(([t, c], i) => (
            <Pop key={i} d={at(0.15 + i * 0.1)}>
              <Mono size={40} color={c}>{t}</Mono>
            </Pop>
          ))}
        </Card>
      </Pop>
      <Pop d={at(0.6)}><Sticker color={C.red}>備考に「x の中身」を入れて</Sticker></Pop>
    </Center>
  );
};

const Step2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Title size={50} color={C.dim}>③ 返ってきた控え（直す前・記録）</Title></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.45), 12, 12)}px)` }}>
        <Reply title="note に 設定ファイルの中身" res={EX.xxe} leak d={at(0.2)} />
      </div>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2019-9670</Mono></Pop>
      <Pop d={at(0.12)}><Title size={110}>Zimbra</Title></Pop>
      <Pop d={at(0.3)}><Title size={44} color={C.dim}>会社のメールサーバー（Collaboration Suite 8.7.x・8.7.11p10 より前）</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Pop>
        <Card color={C.red} style={{ width: 1400, textAlign: 'center' }}>
          <Label>メールの設定を 自動で探す入口</Label>
          <Mono size={56}>Autodiscover/Autodiscover.xml</Mono>
        </Card>
      </Pop>
      <Pop d={at(0.45)}><Sticker color={C.red}>XML を読む所に XXE</Sticker></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="9.8" sev="Critical" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログイン不要'], ['KEV', 'CISA が悪用を確認']]} />;
};

const Shop4 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Slip rows={[['品物', 'りんご 3 個'], ['備考', '別紙を見て']]} color={GREEN} /></Pop>
      <Arrow d={at(0.3)} />
      <Pop d={at(0.35)}><Card color={GREEN} style={{ width: 640, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🙅</div><Title size={42}>別紙は 取りに行かない</Title><Title size={42}>この用紙は 受け付けない</Title></Card></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} highlight={[35, 36, 37]} at={at(0.2)} fontSize={27} width={1840} />
    </Center>
  );
};

const Fix2 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.NODOC} highlight={[26, 27, 28]} at={at(0.05)} fontSize={30} width={1840} />
      <div style={{ height: 30 }} />
      <CodePanel snippet={K.USE} highlight={[38]} at={at(0.5)} fontSize={30} width={1840} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Reply title="直した後：同じ攻撃の注文（記録）" res={SO.xxe} />
      <Reply title="直した後：ふつうの注文（記録）" res={SO.normal} d={at(0.45)} />
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const items = ['安全な設定済みの部品を使う（例：defusedxml）', 'XML が要らなければ JSON にする', '読んだ結果を そのまま返さない'];
  return (
    <Center gap={22}>
      <Pop><Label>本番では</Label></Pop>
      {items.map((t, i) => (
        <Pop key={t} d={at(0.15 + i * 0.2)}><Card color={C.gold} style={{ width: 1400, textAlign: 'center', padding: '18px 30px' }}><Title size={50}>{t}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={62} color={C.red}>外部実体を読む XML 部品 → 客にファイルを読ませる</Title></Pop>
      <Pop d={at(0.45)}><Title size={62} color={GREEN}>外部実体を切り DOCTYPE は断る</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-611', 'XML 外部実体の参照を制限していない'],
        ['OWASP Top 10:2025 A02', 'Security Misconfiguration'],
        ['ASVS V1.5.1', 'XML の部品は 制限した設定で使う'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Sticker>QUIZ</Sticker>
      <Card style={{ width: 1500 }}>
        <Label>直す前のプログラム・ファイルは読まない実体</Label>
        <Mono size={40}>{'a = 10 文字\nb = a を 10 個\nc = b を 10 個 → 備考に c'}</Mono>
      </Card>
      <Pop d={at(0.5)}><Title size={70}>何文字になる？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Title size={80} color={C.red}>{`${EX.bomb.len} 文字`}</Title>
      <Pop d={at(0.15)}>
        <Card style={{ width: 1400 }}>
          <Label>同じ注文を送った記録</Label>
          <Title size={46} color={C.red}>{`直す前：${EX.bomb.ok ? `${EX.bomb.len} 文字に増えた` : '断られた'}`}</Title>
          <Title size={46} color={GREEN}>{`直した後：${SO.bomb.ok ? `${SO.bomb.len} 文字` : `断られた（${SO.bomb.error}）`}`}</Title>
        </Card>
      </Pop>
      <Pop d={at(0.5)}><Title size={40} color={C.dim}>段を増やすと メモリを使い切らせる</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="注文用紙の「別紙」で考える" />,
  shop1: Shop1,
  shop2: Shop2,
  shop3: Shop3,
  map: Map,
  core: Core,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab21_xxe" />,
  code: Code,
  step1: Step1,
  xml: Xml,
  step2: Step2,
  ch3: () => <ChapterCard no="3" title="実際に起きた事件" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  shop4: Shop4,
  fix: Fix,
  fix2: Fix2,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab21_xxe" at={useAt()} />,
};
