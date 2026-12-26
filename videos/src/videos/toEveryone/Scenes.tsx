import { interpolate, useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab120.json';

const BAD = REC.exercise;
const HALF = REC.halfway;
const REMOVED = REC.bccRemoved;
const OK = REC.solution;
const INK = '#222';
const num = (n: number) => n.toLocaleString('en-US');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const Stack: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 24 }) => <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;
const useCount = (from: number, to: number, a: number, b: number) => Math.round(interpolate(useCurrentFrame(), [from, Math.max(from + 1, to)], [a, b], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

/** 同じ場所で、時間に合わせて入れ替わる説明 */
const Caps: React.FC<{ items: [number, string, string][] }> = ({ items }) => {
  const f = useCurrentFrame();
  const now = [...items].reverse().find(([d]) => f >= d);
  return <div style={{ height: 60, marginBottom: 24 }}>{now ? <Pop key={now[1]} d={now[0]}><Title size={44} color={now[2]}>{now[1]}</Title></Pop> : null}</div>;
};
const Chip: React.FC<{ children: React.ReactNode; hot?: boolean; size?: number }> = ({ children, hot, size = 24 }) => (
  <span style={{ fontFamily: mono, fontWeight: 800, fontSize: size, color: hot ? '#fff' : INK, background: hot ? '#dc2626' : '#e2e8f0', borderRadius: 10, padding: '4px 14px', whiteSpace: 'nowrap', fontVariantLigatures: 'none' }}>{children}</span>
);
/** 届いたメールの画面。label の行に宛先が並ぶ */
const Mail: React.FC<{ to: string[]; label?: string; rest?: number; toAt?: number; hot?: string; w?: number; bad?: boolean; chip?: number }> = ({ to, label = '宛先', rest = 0, toAt = 0, hot, w = 1160, bad, chip = 24 }) => (
  <div style={{ background: '#fff', borderRadius: 24, width: w, border: `6px solid ${bad ? '#ef4444' : '#cbd5e1'}`, boxShadow: '0 18px 50px #0009', boxSizing: 'border-box', overflow: 'hidden', fontFamily: sans, fontWeight: 900, color: INK }}>
    <div style={{ background: '#4338ca', color: '#fff', fontSize: 34, padding: '10px 28px' }}>✉️ みなと心の相談室</div>
    <div style={{ padding: '20px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ fontSize: 38 }}>2 月の日程が変わります</div>
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        <span style={{ fontSize: 28, color: '#64748b', flexShrink: 0, lineHeight: '42px' }}>{label}</span>
        <Pop d={toAt} style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {to.map((a) => <Chip key={a} hot={a === hot} size={chip}>{a}</Chip>)}
          {rest ? <span style={{ fontSize: 28, color: '#dc2626', lineHeight: '42px' }}>…ほか {rest} 人</span> : null}
        </Pop>
      </div>
      <div style={{ fontSize: 30, borderTop: '3px solid #e2e8f0', paddingTop: 14 }}>2 月 10 日の会は、17 日になりました。</div>
    </div>
  </div>
);
/** 会員 240 人（1 マスが 1 人）。done 人まで結果が出ている */
const Crowd: React.FC<{ done: number; ok?: boolean; cell?: number }> = ({ done, ok, cell = 34 }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `repeat(30, ${cell}px)`, gap: 7 }}>
    {Array.from({ length: BAD.members }, (_, k) => (
      <div key={k} style={{ height: cell, borderRadius: 8, background: k < done ? (ok ? '#15803d' : '#b91c1c') : '#334155', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: cell * 0.6 }}>{k < done ? (ok ? '✉️' : '👁️') : ''}</div>
    ))}
  </div>
);
/** はがき。names の数だけ宛名の線が入る */
const Postcard: React.FC<{ names: string[]; many?: boolean; w?: number }> = ({ names, many, w = 300 }) => (
  <div style={{ width: w, height: w * 1.3, background: '#fffbeb', border: `6px solid ${many ? '#ef4444' : '#d6c8a0'}`, borderRadius: 12, boxSizing: 'border-box', padding: 16, fontFamily: sans, fontWeight: 900, color: INK, textAlign: 'center', overflow: 'hidden' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: w * 0.09, color: '#b45309' }}><span>📮</span><span>宛名</span></div>
    {many ? (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px 6px', marginTop: 8, fontSize: w * 0.062, lineHeight: 1.35, whiteSpace: 'nowrap' }}>{names.map((n, i) => <span key={i}>{n}</span>)}</div>
    ) : (
      <div style={{ marginTop: w * 0.35, fontSize: w * 0.15 }}>{names[0]} 様</div>
    )}
  </div>
);
const FAMILY = ['佐藤', '伊藤', '山田', '小林', '加藤', '吉田', '佐々木', '松田', '井上', '木村', '林', '斎藤', '清水', '森', '池田', '阿部'];
const LIST = Array.from({ length: 33 }, (_, i) => (i === 16 ? '鈴木 花子' : `${FAMILY[i % 16]} ${['結衣', '葵', '芽衣', '凛', '空'][i % 5]}`));

const Hook = () => {
  const at = useAt();
  const done = useCount(at(0.4), at(0.75), 0, BAD.members);
  return (
    <div style={{ position: 'absolute', inset: 0, top: 10 }}><Center gap={16}>
      <Pop><Mail to={BAD.first.slice(0, 5)} rest={BAD.members - 5} toAt={at(0.24)} bad w={1240} /></Pop>
      <Pop d={at(0.38)}><Crowd done={done} cell={26} /></Pop>
      <Pop d={at(0.7)}><Title size={50} color={C.red}>相談室に 通う {BAD.members} 人が、おたがいに 分かる</Title></Pop>
      <Note>手元の テスト用アプリの 記録（相談室も 人も 架空のもの）</Note>
    </Center></div>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Pop><Card style={box(1200)}><Title size={56}>🥷 攻撃した 人　<span style={{ color: C.dim }}>→ いない</span></Title></Card></Pop>
      <Pop d={at(0.38)}><Row gap={40}><Title size={64}>👥 全員の アドレス</Title><Title size={64} color={C.fire}>→</Title><Title size={64} color={C.red}>1 つの「宛先」に</Title></Row></Pop>
      <Pop d={at(0.7)}><Sticker>CWE-201</Sticker></Pop>
    </Center>
  );
};

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={48} color={C.dim}>✍️ お知らせの はがきを、240 人に 出す</Title>
      <Row gap={50}>
        {['佐藤', '鈴木', '田中', '山田'].map((n, i) => <Pop key={n} d={at(0.3 + i * 0.06)}><Postcard names={[n]} w={280} /></Pop>)}
        <Pop d={at(0.56)}><Title size={70} color={C.dim}>…</Title></Pop>
      </Row>
      <Pop d={at(0.66)}><Title size={54} color={GREEN}>自分の 名前しか 見えない</Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={90}>
        <Pop d={at(0.1)}><Postcard names={LIST} many w={470} /></Pop>
        <Stack gap={34}>
          <Pop d={at(0.38)}><Card style={box(860)}><Title size={48}>同じ 物を 240 枚 刷って、全員へ</Title></Card></Pop>
          <Pop d={at(0.55)}><Card style={box(860)}><Title size={48}>裏の 中身　<span style={{ color: GREEN }}>ただの 日程</span></Title></Card></Pop>
          <Pop d={at(0.72)}><Card color={C.red} style={box(860)}><Title size={48}>宛名の 面　<span style={{ color: C.red }}>会員名簿</span></Title></Card></Pop>
        </Stack>
      </Row>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const row = (a: string, b: string, d: number) => <Pop d={d}><Row gap={40}><Card style={box(680)}><Title size={46}>{a}</Title></Card><Title size={70} color={C.fire}>＝</Title><Card color={C.gold} style={box(820)}><Title size={46}>{b}</Title></Card></Row></Pop>;
  return (
    <Center gap={34}>
      {row('📮 宛名の 面', 'メールの「宛先」の 行', 0)}
      {row('👥 240 人の 名前', '見せては いけない 情報', at(0.2))}
      <Pop d={at(0.56)}><Title size={72} color={C.red}>CWE-201</Title></Pop>
      <Pop d={at(0.62)}><Title size={36} color={C.dim}>送る データの 中に、相手に 見せては いけない 情報が 入っている</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [11], at: at(0.14) }, { lines: [14], at: at(0.56) }]} fontSize={32} width={1780} />
      <Caps items={[[at(0.15), '11　240 人の アドレスを、1 通の「宛先」に 並べる', C.red], [at(0.57), '14　送る。全員に、ちゃんと 届く', GREEN], [at(0.76), '動くから、気づきにくい', C.gold]]} />
    </Center>
  );
};
const Taro = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Row gap={50}>
        <Pop><Title size={150}>🧔</Title><Title size={46}>太郎さん</Title></Pop>
        <Pop d={at(0.06)}><Mail to={BAD.first} rest={BAD.taroSees - BAD.first.length} toAt={at(0.5)} bad w={1400} chip={23} /></Pop>
      </Row>
      <Pop d={at(0.66)}><Title size={60} color={C.red}>ほかの {BAD.taroSees} 人の アドレスが 見える</Title></Pop>
      <Note>太郎さんの 郵便受けに 届いた メールを、そのまま 読んだ 記録</Note>
    </Center>
  );
};
const Hanako = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={44} color={C.dim}>太郎さんの アドレス　<Mono size={40} color={C.text}>{REC.taro}</Mono></Title>
      <Pop d={at(0.08)}><Card color={C.red} style={{ padding: '26px 44px' }}><Stack gap={14}><Title size={42} color={C.dim}>宛先の 中に、同じ 会社の アドレスが {BAD.sameCompany.length} つ</Title><Mono size={60} color={C.gold}>{BAD.sameCompany[0]}</Mono></Stack></Card></Pop>
      <Row gap={50}>
        <Pop d={at(0.3)}><Title size={130}>👩</Title><Title size={44}>花子さん</Title></Pop>
        <Pop d={at(0.42)}><Card style={col(560, 190)}><Title size={44}>🤫 だれにも</Title><Title size={44}>言っていない</Title></Card></Pop>
        <Go d={at(0.6)} />
        <Pop d={at(0.64)}><Card color={C.red} style={col(560, 190)}><Title size={44} color={C.red}>👁️ 同僚に、相談室の</Title><Title size={44} color={C.red}>ことが 分かった</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const CrowdScene = () => {
  const at = useAt();
  const done = useCount(at(0.03), at(0.24), 0, BAD.delivered);
  return (
    <Center gap={26}>
      <Title size={50}>📬 同じ メールが、<span style={{ color: C.red }}>{done} 人</span>に 届いた</Title>
      <Crowd done={done} cell={40} />
      <Pop d={at(0.2)}><Title size={42} color={C.dim}>{BAD.members} 人 × ほかの {BAD.most} 人分 ＝ のべ {num(BAD.total)} 件の アドレス</Title></Pop>
      <Pop d={at(0.36)}><Title size={56} color={C.red}>⛔ 送った メールは、取り消せない</Title></Pop>
      <Pop d={at(0.62)}><Title size={50} color={C.gold}>↩️「全員に 返信」で、また 全員に 届く</Title></Pop>
    </Center>
  );
};

const Gitea = () => {
  const at = useAt();
  return (
    <>
      <div style={{ position: 'absolute', top: 88, left: 0, right: 0 }}><Title size={48} color={C.gold}>CVE-2018-1000803　Gitea（1.5.1 より前）</Title><div style={{ height: 10 }} /><Title size={36} color={C.dim}>知らせの メールに、ほかの 受取人の アドレス（分類は 親の CWE-200）</Title></div>
      <CvssCard score="5.3" sev="Medium" source="NVD CVSS 3.0" at={at} chips={[['AV:N', 'ネット越しに 届く'], ['PR:N', '特別な 権限は 要らない'], ['C:L', '情報が 一部 もれる']]} />
      <div style={{ position: 'absolute', bottom: 290, left: 0, right: 0 }}><Note>CISA の「悪用が 確認された 弱点」の 一覧には 無い（2026 年 12 月 26 日 時点）</Note></div>
    </>
  );
};
const Scot = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={48} color={C.gold}>2020 年 2 月　イギリスの 支援団体（HIV Scotland）</Title>
      <Row gap={30}>
        <Pop d={at(0.24)}><Card style={col(480, 270)}><Title size={42} color={C.dim}>CC で 送った 相手</Title><Title size={110}>105 人</Title></Card></Pop>
        <Pop d={at(0.54)}><Card color={C.fire} style={col(480, 270)}><Title size={42} color={C.dim}>名前が 分かる</Title><Title size={110} color={C.fire}>65 件</Title></Card></Pop>
        <Pop d={at(0.76)}><Card color={C.red} style={col(560, 270)}><Title size={42} color={C.dim}>制裁金（2021 年）</Title><Title size={96} color={C.red}>1 万ポンド</Title></Card></Pop>
      </Row>
      <Note>制裁金を 決めたのは、ICO（イギリスの 個人情報の 監督機関）</Note>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={50}>
        {['佐藤', '鈴木', '田中', '山田'].map((n, i) => <Pop key={n} d={at(0.12 + i * 0.05)}><Postcard names={[n]} w={280} /></Pop>)}
        <Pop d={at(0.34)}><Title size={60} color={C.gold}>× 240 枚</Title></Pop>
      </Row>
      <Pop d={at(0.6)}><Row gap={40}><Title size={52} color={C.dim}>✍️ 人には 面倒</Title><Title size={52} color={C.fire}>→</Title><Title size={52} color={GREEN}>💻 プログラムなら、くり返すだけ</Title></Row></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.14) }, { lines: [10], at: at(0.4) }, { lines: [12], at: at(0.68) }]} fontSize={32} width={1780} />
      <Caps items={[[at(0.15), '9　会員を、1 人ずつ 取り出す', GREEN], [at(0.41), '10　その人の ための、新しい メール', GREEN], [at(0.69), '12　宛先は、その人だけ', GREEN]]} />
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  const done = useCount(at(0.08), at(0.3), 0, OK.delivered);
  return (
    <Center gap={24}>
      <Row gap={50}>
        <Pop d={at(0.36)}><Title size={120}>🧔</Title><Title size={42}>太郎さん</Title></Pop>
        <Pop d={at(0.38)}><Mail to={[OK.to]} w={1100} chip={32} /></Pop>
      </Row>
      <Crowd done={done} ok />
      <Row gap={70}>
        <Title size={46} color={GREEN}>届いた　{done} 人</Title>
        <Pop d={at(0.66)}><Title size={46} color={GREEN}>見えた ほかの人の アドレス　{OK.total} 件</Title></Pop>
      </Row>
    </Center>
  );
};
const Check = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['To に 全員', 'send_message', BAD.most],
    ['Bcc に 全員', 'send_message', REMOVED.most],
    ['1 人に 1 通', 'send_message', OK.most],
  ];
  return (
    <Center gap={24}>
      <Title size={50} color={C.gold}>🔍 届いた メールを、丸ごと 探す</Title>
      <Pop d={at(0.1)}><Card style={{ ...box(1500), padding: '16px 30px' }}><Title size={40}>見出し（From・To・Cc・Bcc）　＋　本文</Title></Card></Pop>
      {rows.map(([a, b, n], i) => (
        <Pop key={a} d={at(0.3 + i * 0.1)}><Card color={n ? C.red : GREEN} style={{ width: 1500, boxSizing: 'border-box', padding: '18px 36px' }}><Row gap={30}><div style={{ width: 420 }}><Title size={44}>{a}</Title></div><div style={{ width: 420, textAlign: 'center' }}><Mono size={38} color={C.dim}>{b}</Mono></div><div style={{ width: 520 }}><Title size={44} color={n ? C.red : GREEN}>ほかの人 {n} 人分</Title></div></Row></Card></Pop>
      ))}
      <Pop d={at(0.68)}><Title size={48} color={C.gold}>画面に 出ない 行も、見る</Title></Pop>
      <Note>mail_check.py を 手元で 動かした 記録。send_message は、送る前に Bcc の 行を 消す（Python 3.14）</Note>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><Title size={60}>宛先に 並べた 名前は、全員に 見える 名簿</Title></Pop>
      <Pop d={at(0.56)}><Title size={84} color={C.gold}>1 人に、1 通ずつ</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-201', '送る データに、見せては いけない 情報が 入る'], ['OWASP Top 10:2025 A01', 'アクセス制御の 不備'], ['ASVS V14.2.6', '必要な、最小限の 情報だけを 返す']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(620, 88), padding: '12px 30px' };
  return (
    <Center gap={20}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={46}>隠せる はずの Bcc に、全員を 書いた</Title></Row>
      <Pop d={at(0.04)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [11], at: at(0.22) }, { lines: [14], at: at(0.46) }]} fontSize={27} width={1500} /></Pop>
      <Pop d={at(0.56)}><Title size={46}>ほかの人の アドレスは、<span style={{ color: C.gold }}>見える？</span></Title></Pop>
      <Row gap={50}>
        <Pop d={at(0.7)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　見えない</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　見える</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Title size={62} color={C.red}>B　見える</Title>
      <Pop d={at(0.16)}><div style={{ background: '#0a0a0e', border: `3px solid ${C.red}`, borderRadius: 18, padding: '20px 34px', width: 1560, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Mono size={34} color={C.dim}>From: oshirase@kokoro.example</Mono>
        <Mono size={34} color={C.gold}>{`Bcc: ${HALF.first.slice(0, 2).join(', ')}, …`}</Mono>
      </div></Pop>
      <Pop d={at(0.44)}><Title size={50} color={C.red}>届いた メールに、ほかの {HALF.taroSees} 人分が そのまま</Title></Pop>
      <Pop d={at(0.5)}><Title size={40} color={C.dim}>画面には 出なくても、「メールの ソースを 表示」で 読める</Title></Pop>
      <Pop d={at(0.6)}><Title size={34} color={C.dim}>本物の 例：CVE-2008-7281（OTRS 2.2.7 より前。送る メールに Bcc の 行が 残っていた）</Title></Pop>
      <Pop d={at(0.72)}><Title size={54} color={GREEN}>隠す 行に 頼らず、1 人に 1 通</Title></Pop>
      <Note>halfway.py を 手元で 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="宛名に全員が載ったはがき" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab120_to_everyone" />,
  code: Code,
  taro: Taro,
  hanako: Hanako,
  crowd: CrowdScene,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  gitea: Gitea,
  scot: Scot,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st3: St3,
  fix: Fix,
  fixRec: FixRec,
  check: Check,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab120_to_everyone" at={useAt()} />,
};
