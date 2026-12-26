import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { interpolate, useCurrentFrame } from 'remotion';
import { Card, Center, CvssCard, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab111.json';

const BAD = REC.exercise;
const OK = REC.solution;
const HALF = REC.halfway;
const INK = '#222';
const STAFF_MAIL = BAD.lie.mail; // taro@staff.yuki-onsen.example
const ADDED = BAD.add.mail.slice(STAFF_MAIL.length); // .taro-mail.example

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = (w: number, h: number) => ({ ...box(w, h), display: 'flex', flexDirection: 'column' as const, justifyContent: 'center', alignItems: 'center', gap: 16 });
const Go: React.FC<{ d?: number }> = ({ d = 0 }) => <Pop d={d}><Title size={80} color={C.fire}>→</Title></Pop>;
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={28} color={C.dim}>{children}</Title>;
const Who: React.FC<{ icon: string; children: React.ReactNode; w?: number }> = ({ icon, children, w = 330 }) => <div style={{ width: w, textAlign: 'center' }}><div style={{ fontSize: 150, lineHeight: 1.15 }}>{icon}</div><Title size={38}>{children}</Title></div>;

/** 書き足したアドレス。前は会社、後ろは太郎さん */
const Added: React.FC<{ size?: number; from?: number }> = ({ size = 44, from }) => {
  const f = useCurrentFrame();
  const n = from === undefined ? ADDED.length : Math.max(0, Math.min(ADDED.length, Math.floor((f - from) / 1.5)));
  return (
    <span style={{ fontFamily: mono, fontWeight: 800, fontSize: size, whiteSpace: 'pre' }}>
      <span style={{ color: C.text }}>{STAFF_MAIL}</span>
      <span style={{ color: C.red, background: n ? '#ff2d5533' : undefined, borderRadius: 8 }}>{ADDED.slice(0, n)}</span>
      <span style={{ opacity: 0 }}>{ADDED.slice(n)}</span>
    </span>
  );
};
/** 社員の連絡先の画面。from から k 人分ずつ出る */
const Contacts: React.FC<{ from: number; until: number }> = ({ from, until }) => {
  const f = useCurrentFrame();
  const k = Math.round(interpolate(f, [from, Math.max(from + 1, until)], [0, BAD.add.seen], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  return (
    <div style={{ width: 1240, boxSizing: 'border-box', background: '#fff', borderRadius: 24, padding: '28px 40px', fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 18px 50px #0009' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 42 }}><span>♨️ ゆき温泉ホテル 社員の 連絡先</span><span style={{ color: '#b91c1c', fontSize: 56 }}>{k} 人</span></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 20 }}>
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} style={{ background: '#f1f5f9', border: '2px solid #cbd5e1', borderRadius: 10, padding: '8px 14px', fontSize: 25, opacity: k > i * 17 ? 1 : 0.15, whiteSpace: 'nowrap' }}>
            👤 社員 {String(i + 1).padStart(3, '0')} <span style={{ fontFamily: mono, fontSize: 21, color: '#475569' }}>090-0000-{String(i).padStart(4, '0')}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Contacts from={at(0.02)} until={at(0.3)} /></Pop>
      <Pop d={at(0.5)}><Card color={C.red}><Added from={at(0.6)} /></Card></Pop>
      <Note>手元のテスト用アプリの記録（会社も 人も 番号も 架空のもの）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={50}>
        <Card color={GREEN} style={col(760, 340)}><Title size={90}>📋</Title><Title size={44} color={GREEN}>社員の 掲示板</Title><Title size={38}>会社の メールアドレスの 人だけ</Title></Card>
        <Pop d={at(0.5)}><Card color={C.red} style={col(760, 340)}><Title size={90}>👀✂️</Title><Title size={44} color={C.red}>確認が、途中まで</Title><Title size={38}>後ろの 続きを 読んでいない</Title></Card></Pop>
      </Row>
      <Pop d={at(0.8)}><Sticker>CWE-777</Sticker></Pop>
    </Center>
  );
};

const Address: React.FC<{ d?: number; read?: 'half' | 'all'; color?: string }> = ({ read, color = C.red }) => (
  <div style={{ background: '#fffdf5', border: '4px solid #d6c9a8', borderRadius: 14, padding: '26px 40px', fontFamily: sans, fontWeight: 900, fontSize: 54, color: INK, whiteSpace: 'nowrap' }}>
    ✉️ <span style={{ borderBottom: read ? `10px solid ${read === 'half' ? C.gold : color}` : undefined }}>ゆき温泉ホテル</span>
    <span style={{ borderBottom: read === 'all' ? `10px solid ${color}` : undefined, color: '#b91c1c' }}>の 向かいの 太郎の家</span>
  </div>
);
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={50}>
        <Who icon="🛎️">受付</Who>
        <Card color={C.gold} style={box(1080)}><Title size={34} color={C.dim}>受付の 決まり</Title><div style={{ height: 10 }} /><Title size={46}>住所が「ゆき温泉ホテル」の 人に、<br />社員の 鍵 🔑 を 送る</Title></Card>
      </Row>
      <Pop d={at(0.55)}><Row gap={36}><Title size={44}>👨 太郎さんの 住所</Title><Address /></Row></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={40}><Who icon="🛎️" w={300}>受付</Who><Address read="half" /><Pop d={at(0.25)}><Title size={50} color={C.gold}>よし！</Title></Pop></Row>
      <Pop d={at(0.45)}><Row gap={40}><Who icon="🚚" w={300}>配達の 人</Who><Address read="all" /><Pop d={at(0.78)}><Title size={50} color={C.red}>🔑 太郎へ</Title></Pop></Row></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const line = (a: string, b: string, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={box(740)}><Title size={44}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={box(740)}><Title size={44}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={34}>
      {line('🛎️ 受付', '正規表現での 確認', at(0.02))}
      {line('🔑 社員の 鍵', '📩 メールで 届く 番号', at(0.34))}
      <Pop d={at(0.62)}><Title size={64} color={C.red}>CWE-777</Title></Pop>
      <Pop d={at(0.68)}><Title size={36} color={C.dim}>正規表現の 頭や 終わりが、留められていない</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.2) }]} fontSize={35} width={1760} />
      <Pop d={at(0.42)}><Title size={44} color={GREEN}>re.match　頭から、形が 合っているか</Title></Pop>
      <Pop d={at(0.72)}><Title size={44} color={C.red}>後ろに 続きが あっても、「合っている」</Title></Pop>
    </Center>
  );
};

type Try = { mail: string; signup: number; to: string | null; confirm: number | null; seen: number };
const TryRow: React.FC<{ t: Try; d: number; mail?: React.ReactNode; to: string; good?: boolean }> = ({ t, d, mail, to, good }) => {
  const c = t.seen ? (good ? GREEN : C.red) : C.line;
  return (
    <Pop d={d}>
      <Card color={c} style={{ width: 1700, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {mail ?? <Mono size={44}>{t.mail}</Mono>}
        <div style={{ display: 'flex', gap: 60, alignItems: 'baseline' }}>
          <Title size={38} color={C.dim}>登録 <span style={{ fontFamily: mono, color: t.signup === 200 ? C.gold : C.dim }}>{t.signup}</span></Title>
          <Title size={38} color={t.seen ? c : C.dim}>{to}</Title>
        </div>
      </Card>
    </Pop>
  );
};
const Tries = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={44}>太郎さんが、登録してみる</Title>
      <TryRow t={BAD.other} d={at(0.08)} to="自分の アドレス → 断られた" />
      <TryRow t={BAD.lie} d={at(0.36)} to={`うその アドレス → 番号は ${BAD.lie.to}に 届く。太郎さんは 読めない`} />
      <Note>200 ＝ 通った　403 ＝ 断る（手元の アプリに 送った 記録）</Note>
    </Center>
  );
};
const Add = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={48}>会社の 名前の 後ろに、<span style={{ color: C.red }}>自分の ドメイン</span></Title>
      <Card color={C.red}><Added size={52} from={at(0.15)} /></Card>
      <Row gap={40}>
        <Pop d={at(0.55)}><Card color={C.gold} style={col(620, 200)}><Title size={38} color={C.dim}>登録</Title><Title size={70} color={C.gold}><span style={{ fontFamily: mono }}>{BAD.add.signup}</span> 通った</Title></Card></Pop>
        <Pop d={at(0.75)}><Card color={C.red} style={col(620, 200)}><Title size={38} color={C.dim}>確認の 番号が 届いたのは</Title><Title size={70} color={C.red}>📩 {BAD.add.to}さん</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <div style={{ display: 'flex', alignItems: 'flex-start' }}>
        <div style={{ textAlign: 'center' }}>
          <Mono size={50} color={C.dim}>{STAFF_MAIL}.</Mono>
          <Pop d={at(0.6)}><Title size={42} color={C.dim}>左は、何を 書いても 自由</Title></Pop>
        </div>
        <div style={{ textAlign: 'center' }}>
          <span style={{ borderBottom: `8px solid ${C.red}` }}><Mono size={50} color={C.red}>{ADDED.slice(1)}</Mono></span>
          <Pop d={at(0.25)}><Title size={42} color={C.red}>↑ 持ち主は 太郎さん</Title></Pop>
        </div>
      </div>
      <Pop d={at(0.1)}><Card color={C.gold}><Title size={52}>メールの 届け先は、<span style={{ color: C.gold }}>いちばん 右</span>で 決まる</Title></Card></Pop>
    </Center>
  );
};
const Seen = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Contacts from={at(0.15)} until={at(0.5)} /></Pop>
      <Pop d={at(0.7)}><Title size={50}>📩 確認の メールは、<span style={{ color: C.red }}>守りに ならなかった</span></Title></Pop>
      <Note>手元の アプリの 記録（登録 → 番号 → 連絡先の 一覧）</Note>
    </Center>
  );
};

const Affine = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={50} color={C.gold}>CVE-2026-25477（2026 年 3 月 NVD に 登録）</Title>
      <Pop d={at(0.16)}><Card color={C.fire} style={box(1500)}><Title size={56}>AFFiNE</Title><div style={{ height: 8 }} /><Title size={36} color={C.dim}>メモや 図を まとめる ソフト（0.26.0 で 修正）</Title></Card></Pop>
      <Row gap={30}>
        <Pop d={at(0.45)}><Card color={GREEN} style={col(620, 210)}><Title size={36} color={C.dim}>転送して よい 行き先</Title><Mono size={60} color={GREEN}>t.me</Mono></Card></Pop>
        <Go d={at(0.6)} />
        <Pop d={at(0.68)}><Card color={C.red} style={col(780, 210)}><Title size={36} color={C.dim}>これも 通った（別の ドメイン）</Title><span><Mono size={56} color={C.text}>affineredirec</Mono><Mono size={56} color={C.red}>t.me</Mono></span></Card></Pop>
      </Row>
      <Note>開発元の 報告に 載っている 例。こちらは「頭」の 留め忘れ</Note>
    </Center>
  );
};
const Cvss = () => <CvssCard score="6.1" sev="Medium" at={useAt()} chips={[['PR:N', 'ログインは いらない'], ['UI:R', '人が リンクを 開くと'], ['S:C', 'ほかの 所にも 及ぶ']]} />;
const Wago = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={50} color={C.gold}>CVE-2019-5134（2020 年 3 月 NVD に 登録）</Title>
      <Row gap={36}>
        <Pop d={at(0.08)}><Card color={C.fire} style={col(700, 320)}><Title size={90}>🏭</Title><Title size={46}>WAGO PFC100・PFC200</Title><Title size={34} color={C.dim}>工場などの 機械を 動かす 機器</Title></Card></Pop>
        <Go d={at(0.4)} />
        <Pop d={at(0.45)}><Card color={C.red} style={col(700, 320)}><Title size={40}>ログインの 確認の<br />正規表現に <span style={{ color: C.red }}>留め忘れ</span></Title><Title size={40} color={C.red}>→ 情報が もれる おそれ</Title><Mono size={36} color={C.dim}>CVSS 3.1（NVD）7.5</Mono></Card></Pop>
      </Row>
      <Note>どちらも、CISA の「悪用が 確認された 弱点」の 一覧には 載っていない（2026 年 12 月 26 日 時点）</Note>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={40}><Who icon="🛎️" w={300}>受付</Who><Address read="all" color={GREEN} /><Pop d={at(0.3)}><Title size={50} color={GREEN}>違う！</Title></Pop></Row>
      <Row gap={40}>
        <Pop d={at(0.5)}><Card style={box(680)}><Title size={46} color={C.dim}>✕「入っているか」</Title></Card></Pop>
        <Go d={at(0.7)} />
        <Pop d={at(0.72)}><Card color={GREEN} style={box(680)}><Title size={46} color={GREEN}>◯「まるごと 同じか」</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.14) }, { lines: [12], at: at(0.48) }]} fontSize={31} width={1640} />
      <Pop d={at(0.16)}><Title size={40} color={GREEN}>9　@ の 前と 後ろに 分ける</Title></Pop>
      <Pop d={at(0.5)}><Title size={40} color={GREEN}>12　後ろは、会社の ドメインと まるごと 同じか</Title></Pop>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  const c = (icon: string, t: React.ReactNode, v: React.ReactNode, sub: string, d: number) => <Pop d={d}><Card color={GREEN} style={col(530, 400)}><Title size={90}>{icon}</Title><Title size={38}>{t}</Title><Title size={90} color={GREEN}>{v}</Title><Title size={32} color={C.dim}>{sub}</Title></Card></Pop>;
  return (
    <Center gap={36}>
      <Added size={40} />
      <Row gap={36}>
        {c('👨', '太郎さんの 登録', <span style={{ fontFamily: mono }}>{OK.add.signup}</span>, '断られた', at(0.16))}
        {c('📋', '見えた 連絡先', `${OK.add.seen} 人`, `直す 前は ${BAD.add.seen} 人`, at(0.5))}
        {c('👩', '社員の 花子さん', <span style={{ fontFamily: mono }}>{OK.hanako.confirm}</span>, 'これまでどおり 入れた', at(0.7))}
      </Row>
      <Note>同じ ことを、直した コードで 動かした 記録</Note>
    </Center>
  );
};
const Check = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Title size={44}>通っては いけない 見本 {REC.bad.length} つ</Title>
      <Card style={{ width: 1640, boxSizing: 'border-box', padding: '16px 36px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 190px 190px', rowGap: 14, alignItems: 'center' }}>
          <span /><Title size={32} color={C.dim}>直す 前</Title><Title size={32} color={C.dim}>直した 後</Title>
          {REC.bad.map((m, i) => {
            const hit = (BAD.passed as string[]).includes(m);
            const ok = (OK.passed as string[]).includes(m);
            return [
              <Mono key={`m${i}`} size={34}>{m}</Mono>,
              <Pop key={`b${i}`} d={at(0.4)}><Title size={34} color={hit ? C.red : C.dim}>{hit ? '通った' : '断った'}</Title></Pop>,
              <Pop key={`a${i}`} d={at(0.55)}><Title size={34} color={ok ? C.red : GREEN}>{ok ? '通った' : '断った'}</Title></Pop>,
            ];
          })}
        </div>
      </Card>
      <Pop d={at(0.55)}><Title size={46}>通った 数　<span style={{ color: C.red }}>{BAD.passed.length}</span> → <span style={{ color: GREEN }}>{OK.passed.length}</span></Title></Pop>
      <Note>labs/lab111_half_read/bad_samples.py を 動かした 記録</Note>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={60}>
      <Pop d={at(0.08)}><div><Title size={56}>途中まで 合っていても、</Title><Title size={84} color={C.red}>本物とは 限らない</Title></div></Pop>
      <Pop d={at(0.55)}><Title size={60}>最後まで 読んで、<span style={{ color: GREEN }}>まるごと 比べる</span></Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-777', '正規表現の 留め忘れ'], ['OWASP Top 10:2025 A06', '安全でない 設計（近い CWE-183 が 載る）'], ['ASVS V2.2.1', '入力が、決めた 形どおりか 確かめる']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { ...box(700, 110), padding: '24px 30px' };
  return (
    <Center gap={32}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>最後に $ を 足した。太郎さんは？</Title></Row>
      <Pop d={at(0.06)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [7], at: at(0.14) }]} fontSize={32} width={1720} /></Pop>
      <Pop d={at(0.42)}><Card color={C.gold} style={{ ...box(1200), padding: '18px 30px' }}><Mono size={46}>taro@staff</Mono><Mono size={60} color={C.red}>-</Mono><Mono size={46}>{HALF.dash.mail.slice('taro@staff-'.length)}</Mono></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.7)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>A</span>　入れない</Title></Card></Pop>
        <Pop d={at(0.78)}><Card style={w}><Title size={44}><span style={{ color: C.gold }}>B</span>　入れる</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={58} color={C.red}>B　入れる</Title>
      <Row gap={36}>
        <Pop d={at(0.14)}><Card color={C.gold} style={col(760, 300)}><Title size={40}>正規表現の <span style={{ fontFamily: mono, color: C.gold }}>.</span> ＝ 何でも 1 文字</Title><span><Mono size={56}>staff</Mono><Mono size={56} color={C.gold}>.</Mono><Mono size={56}>yuki</Mono></span><span><Mono size={56}>staff</Mono><Mono size={56} color={C.red}>-</Mono><Mono size={56}>yuki</Mono></span></Card></Pop>
        <Go d={at(0.5)} />
        <Pop d={at(0.52)}><Card color={C.red} style={col(680, 300)}><Title size={40} color={C.dim}>太郎さんに 見えた 連絡先</Title><Title size={90} color={C.red}>{HALF.dash.seen} 人</Title></Card></Pop>
      </Row>
      <Pop d={at(0.76)}><Title size={46}><span style={{ color: GREEN }}>まるごと 比べる</span>なら、断れる（{OK.dash.signup}）</Title></Pop>
      <Note>惜しい 直し方（halfway.py）を 動かした 記録</Note>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="途中まで読む受付" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab111_half_read" />,
  code: Code,
  tries: Tries,
  add: Add,
  why: Why,
  seen: Seen,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  affine: Affine,
  cvss: Cvss,
  wago: Wago,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st3: St3,
  fix: Fix,
  fixRec: FixRec,
  check: Check,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab111_half_read" at={useAt()} />,
};
