import { useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab70.json';

const EX = REC.exercise;
const SO = REC.solution;
type Rec = { tar: { name: string; link: string; size: number }[]; code: number; body: string };

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;

/** tar の中の 1 つ（写真か、リンクか） */
const Entry: React.FC<{ e: Rec['tar'][number]; size?: number }> = ({ e, size = 36 }) => (
  <div style={{ whiteSpace: 'nowrap', lineHeight: 1.45 }}>
    <span style={{ fontSize: size }}>{e.link ? '🔗 ' : '🖼️ '}</span>
    <Mono size={size} color={e.name.includes('/') ? C.red : C.text}>{e.name}</Mono>
    {e.link && <Mono size={size} color={C.red}>{` → ${e.link}`}</Mono>}
  </div>
);

/** 1 件の記録：送った tar の中身 → 番号と返事 */
const Sent: React.FC<{ what: string; r: Rec; d: number; color: string }> = ({ what, r, d, color }) => (
  <Pop d={d}>
    <Card color={color} style={{ width: 1740, boxSizing: 'border-box', padding: '16px 36px', display: 'flex', alignItems: 'center', gap: 30 }}>
      <div style={{ width: 960, flexShrink: 0 }}>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 32, color: C.dim, marginBottom: 4 }}>{what}</div>
        {r.tar.map((e, i) => <Entry key={i} e={e} />)}
      </div>
      <Mono size={56} color={color}>{r.code}</Mono>
      <div style={{ flex: 1, fontFamily: sans, fontWeight: 900, fontSize: 34, lineHeight: 1.35, color }}>{r.body}</div>
    </Card>
  </Pop>
);

/** 注文のページで開いた 1 枚の記録 */
const Opened: React.FC<{ name: string; r: { code: number; body: string }; d: number; color: string }> = ({ name, r, d, color }) => (
  <Pop d={d}>
    <Card color={color} style={{ width: 1740, boxSizing: 'border-box', padding: '18px 36px', display: 'flex', alignItems: 'center', gap: 30 }}>
      <div style={{ width: 620, flexShrink: 0, fontFamily: sans, fontWeight: 900, fontSize: 36, color: C.text }}>🌐 <Mono size={42}>{name}</Mono> を開く</div>
      <Mono size={56} color={color}>{r.code}</Mono>
      <div style={{ flex: 1 }}><Mono size={46} color={color}>{r.body || '（ありません）'}</Mono></div>
    </Card>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  const open = useCurrentFrame() >= at(0.62);
  return (
    <Center gap={44}>
      <Pop><Title size={50}>🎂 注文のページで 写真を開く（記録）</Title></Pop>
      <Pop><Card color={open ? C.red : C.line}><span style={{ fontSize: 60 }}>🖼️ </span><Mono size={76} color={C.gold}>cake2.jpg</Mono></Card></Pop>
      <Pop d={at(0.42)}><div style={{ fontSize: 70, color: C.fire, fontWeight: 900 }}>↓</div></Pop>
      <Pop d={at(0.62)}>
        <Card color={C.red} style={{ display: 'flex', alignItems: 'center', gap: 50, padding: '28px 60px' }}>
          <Mono size={84} color={C.red}>{EX.link.pages['cake2.jpg'].code}</Mono>
          <Mono size={60} color={C.red}>{EX.link.pages['cake2.jpg'].body}</Mono>
        </Card>
      </Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={50}>
        <Pop d={at(0.02)}><Card color={C.gold} style={{ width: 640, textAlign: 'center' }}><Label>写真のふりをした</Label><Title size={60} color={C.gold}>🔗 リンク</Title><Title size={38}>案内だけの ファイル</Title></Card></Pop>
        <Arrow d={at(0.5)} />
        <Pop d={at(0.52)}><Card color={C.red} style={{ width: 640, textAlign: 'center' }}><Label>行き先</Label><Title size={52} color={C.red}>🔑 別の場所の<br />ファイル</Title></Card></Pop>
      </Row>
      <Pop d={at(0.8)}><Sticker>CWE-59</Sticker></Pop>
    </Center>
  );
};

/** 写真屋に送るメモ */
const Memo: React.FC<{ size?: number }> = ({ size = 44 }) => (
  <div style={{ background: '#fef3c7', color: '#44403c', borderRadius: 8, padding: '34px 44px', transform: 'rotate(-2deg)', boxShadow: '0 18px 40px #0009', fontFamily: sans, fontWeight: 900, fontSize: size, lineHeight: 1.5, textAlign: 'center' }}>
    店長の引き出しの中のものを<br />ここに見せて
  </div>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Row gap={60}>
        <Actor icon="✉️" name="写真の封筒" d={at(0.02)} />
        <Arrow d={at(0.36)} />
        <Actor icon="👷" name="係" d={at(0.38)} />
        <Arrow d={at(0.58)} />
        <Actor icon="📖" name="アルバム" d={at(0.6)} />
      </Row>
      <Pop d={at(0.62)}><Title size={50}>1 枚ずつ 貼って、見せてくれる</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={70}>
        <Actor icon="🖼️" name="写真" />
        <Actor icon="🖼️" name="写真" d={4} />
        <Pop d={at(0.24)}><Memo /></Pop>
      </Row>
      <Pop d={at(0.3)}><Title size={50} color={C.red}>1 枚だけ 写真ではなく メモ</Title></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={50}>
        <Pop><Memo size={32} /></Pop>
        <Arrow d={at(0.04)} />
        <Actor icon="👷" name="係" d={at(0.04)} />
        <Arrow d={at(0.24)} />
        <Actor icon="🗄️" name="店長の引き出し" d={at(0.24)} />
        <Arrow d={at(0.42)} />
        <Actor icon="🔑" name="鍵を見せる" d={at(0.44)} />
      </Row>
      <Pop d={at(0.66)}><Title size={50} color={C.red}>開けたのは お客さんではなく 係</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['✉️ 封筒', 'tar', 'たくさんのファイルを 1 つにまとめたもの'],
    ['📝 メモ', 'シンボリックリンク', '別の場所を 指すだけのファイル'],
    ['👷 係', 'サーバー', 'お客さんが読めない場所も 読める'],
  ];
  return (
    <Center gap={26}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.44, 0.76][i])}>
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
const Code = code(K.CODE, 34, [[9, 10], 0.14], [[12, 13], 0.36], [[15], 0.64]);
const Fix = code(K.FIX, 32, [[14, 15], 0.16], [[17], 0.64]);

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50}>直す前（記録）</Title></Pop>
      <Sent what="写真を 2 枚" r={EX.photos} d={at(0.14)} color={GREEN} />
      <Sent what="名前に ../ を入れる" r={EX.dotdot} d={at(0.4)} color={GREEN} />
      <Pop d={at(0.84)}><Title size={48} color={GREEN}>ここまでは 正しい</Title></Pop>
    </Center>
  );
};

const Tar = () => {
  const at = useAt();
  const e = EX.link.tar[1];
  const rows: [string, React.ReactNode, number][] = [
    ['名前', <Mono key="n" size={50} color={C.gold}>{e.name}</Mono>, 0.24],
    ['行き先', <Mono key="l" size={50} color={C.red}>{e.link}</Mono>, 0.46],
    ['大きさ', <Mono key="s" size={50}>{`${e.size} バイト`}</Mono>, 0.8],
  ];
  return (
    <Center gap={30}>
      <Pop><Title size={50} color={C.red}>🔗 2 枚目を リンクにする（記録）</Title></Pop>
      {rows.map(([k, v, d]) => (
        <Pop key={k} d={at(d)}>
          <Card style={{ width: 1400, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 50, padding: '26px 50px' }}>
            <div style={{ width: 220, fontFamily: sans, fontWeight: 900, fontSize: 44, color: C.dim }}>{k}</div>{v}
          </Card>
        </Pop>
      ))}
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={50} color={C.red}>直す前 × リンク入りの tar（記録）</Title></Pop>
      <Sent what="写真 1 枚と リンク 1 つ" r={EX.link} d={at(0.02)} color={C.gold} />
      <Opened name="cake1.jpg" r={EX.link.pages['cake1.jpg']} d={at(0.34)} color={GREEN} />
      <Opened name="cake2.jpg" r={EX.link.pages['cake2.jpg']} d={at(0.5)} color={C.red} />
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={38}>
      <Pop><Mono size={64} color={C.gold}>CVE-2020-36193</Mono></Pop>
      <Row gap={50}>
        <Pop d={at(0.24)}><Card color={C.fire} style={{ width: 640, textAlign: 'center' }}><Title size={60}>Archive_Tar</Title><Title size={36} color={C.dim}>PHP で tar を広げる部品</Title></Card></Pop>
        <Arrow d={at(0.68)} />
        <Pop d={at(0.7)}><Card style={{ width: 640, textAlign: 'center' }}><Title size={60}>Drupal</Title><Title size={36} color={C.dim}>サイトを作るソフト</Title></Card></Pop>
      </Row>
      <Pop d={at(0.04)}><Title size={42} color={C.fn}>2021 年 1 月 公表</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop d={at(0.02)}><Card color={C.gold} style={{ width: 1640, boxSizing: 'border-box', textAlign: 'center' }}><Label>原因</Label><Title size={50} color={C.gold}>🔗 シンボリックリンクの 確かめ方が足りない</Title></Card></Pop>
      <Arrow d={at(0.5)} down />
      <Pop d={at(0.62)}><Card color={C.red} style={{ width: 1640, boxSizing: 'border-box', textAlign: 'center' }}><Label>起きること</Label><Title size={50} color={C.red}>✏️ 展開先の外に 書き込まれる おそれ</Title></Card></Pop>
      <Pop d={at(0.66)}><Title size={32} color={C.dim}>NVD の説明より。Drupal は tar などのアップロードを 許して処理する設定のとき</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard source="CVSS 3.1（NVD）" score="7.5" sev="High" at={at} chips={[['I:H', '書き換えの 影響が大'], ['CISA KEV', '悪用を 確認'], ['対策', '修正版へ 更新']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={60}>
        <Pop d={at(0.36)}><Card color={GREEN} style={{ width: 640, boxSizing: 'border-box', textAlign: 'center' }}><div style={{ fontSize: 120 }}>🖼️</div><Title size={50} color={GREEN}>写真 → 貼る</Title></Card></Pop>
        <Pop d={at(0.56)}><Card color={C.red} style={{ width: 640, boxSizing: 'border-box', textAlign: 'center' }}><div style={{ fontSize: 120 }}>📝</div><Title size={50} color={C.red}>メモ → 封筒ごと返す</Title></Card></Pop>
      </Row>
      <Pop d={at(0.04)}><Title size={52}>👷 貼る前に 1 枚ずつ見る</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Pop><Title size={50} color={GREEN}>直した後（記録）</Title></Pop>
      <Sent what="写真 1 枚と リンク 1 つ" r={SO.link} d={at(0.12)} color={GREEN} />
      <Opened name="cake2.jpg" r={SO.link.pages['cake2.jpg']} d={at(0.42)} color={GREEN} />
      <Sent what="写真を 2 枚" r={SO.photos} d={at(0.66)} color={GREEN} />
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🐍 filter="data" で広げる', 'Python 3.14 からは 何も書かなくても data。古い版では 自分で選ぶ', 0.03],
    ['🔑 鍵は アプリが読めない場所に', 'たどられても 読めないように、権限を分ける', 0.66],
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
      <Pop d={at(0.08)}><Title size={62} color={C.red}>名前が写真でも 中身はリンクかもしれない</Title></Pop>
      <Pop d={at(0.54)}><Title size={62} color={GREEN}>広げる前に ふつうのファイルかを確かめる</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-59', 'ファイルを開く前の リンクの確かめが足りない'],
        ['OWASP A01:2025', 'アクセス制御の不備'],
        ['ASVS V5.2.5', '圧縮ファイルの中の リンクを断る'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.1)}><Card><Label>直す前のコードに この順で送る</Label>{EX.twice.tar.map((e, i) => <Entry key={i} e={e} size={44} />)}</Card></Pop>
      <Pop d={at(0.48)}><Title size={50}>🔑 お店の鍵のファイルは どうなる？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.72)}><Card style={{ width: 660, height: 166, textAlign: 'center' }}><Label>A</Label><Title size={48}>そのまま</Title></Card></Pop>
        <Pop d={at(0.82)}><Card style={{ width: 660, height: 166, textAlign: 'center' }}><Label>B</Label><Title size={48}>写真で上書きされる</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={72} color={GREEN}>B　写真で上書きされる</Title>
      <Pop d={at(0.16)}><Title size={42}>書くときも 先に置いたリンクをたどる</Title></Pop>
      <Pop d={at(0.54)}>
        <Card color={C.red} style={{ textAlign: 'center' }}>
          <Label>鍵のファイル（secret/pay.key）の中身（記録）</Label>
          <div><Mono size={46} color={C.dim}>{EX.photos.key_after}</Mono></div>
          <div style={{ fontSize: 50, color: C.fire, fontWeight: 900 }}>↓</div>
          <div><Mono size={46} color={C.red}>{EX.twice.key_after}</Mono></div>
        </Card>
      </Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="写真屋のアルバム" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab70_symlink_in_archive" />,
  code: Code,
  normal: Normal,
  tar: Tar,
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
  outro: () => <OutroCard lab="lab70_symlink_in_archive" at={useAt()} />,
};
