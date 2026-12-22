import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab58.json';

const EX = REC.exercise;
const SO = REC.solution;
type Visit = { path: string; sid: string | null; cache: string; status: number; body: string; app_called: boolean; cache_control: string | null };

const WHO: Record<string, string> = { 'sid-hanako': '👩 花子さん', 'sid-taro': '👨 太郎さん', none: '🕵️ ログインしていない人' };
const OWNER: Record<string, string> = { 'sid-hanako': '花子', 'sid-taro': '太郎' };
/** 会員のページが、その本人以外に出ているか */
const leaked = (v: Visit) => v.body.includes('お届け先') && !(v.sid && v.body.startsWith(OWNER[v.sid]));

/** 共有キャッシュ越しに 1 回開いた記録 */
const VisitRow: React.FC<{ v: Visit; d: number; width?: number }> = ({ v, d, width = 1720 }) => {
  const bad = leaked(v);
  const hit = v.cache === 'HIT';
  return (
    <Pop d={d}>
      <Card color={bad ? C.red : C.line} style={{ width, padding: '18px 32px', display: 'flex', alignItems: 'center', gap: 28 }}>
        <div style={{ width: 500, flexShrink: 0 }}>
          <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 38, color: C.text }}>{WHO[v.sid ?? 'none']}</div>
          <Mono size={32} color={C.dim}>{`GET ${v.path}`}</Mono>
        </div>
        <div style={{ width: 300, flexShrink: 0, textAlign: 'center' }}>
          <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 46, color: hit ? C.gold : C.fn }}>{v.cache}</div>
          <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 26, color: C.dim }}>{v.app_called ? 'アプリに聞いた' : 'アプリに聞いていない'}</div>
        </div>
        <div style={{ flex: 1 }}>
          <Mono size={36} color={bad ? C.red : v.status === 200 ? GREEN : C.gold}>{String(v.status)}</Mono>
          <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 36, color: bad ? C.red : C.text, lineHeight: 1.3 }}>{v.body}</div>
        </div>
      </Card>
    </Pop>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={56}>同じ URL を 続けて 2 人が開いた（記録）</Title></Pop>
      <VisitRow v={EX.mypage[0]} d={at(0.08)} />
      <VisitRow v={EX.mypage[1]} d={at(0.25)} />
      <Pop d={at(0.62)}><Title size={54} color={C.red}>ログインしていないのに 花子さんの住所</Title></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={76}>共有キャッシュに残る 個人の画面</Title>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop d={at(0.15)}><Card style={{ width: 680, textAlign: 'center' }}><Title size={46}>1 人ぶんの返事を</Title><Title size={34} color={C.dim}>マイページ・注文の履歴</Title></Card></Pop>
        <Arrow d={at(0.3)} />
        <Pop d={at(0.35)}><Card color={C.red} style={{ width: 680, textAlign: 'center' }}><Title size={46} color={C.red}>全員で使い回す</Title><Title size={34} color={C.dim}>CDN・リバースプロキシ</Title></Card></Pop>
      </div>
      <Pop d={at(0.65)}><Sticker>CWE-524</Sticker></Pop>
    </Center>
  );
};

const paper: React.CSSProperties = { position: 'relative', background: '#fffbeb', borderRadius: 10, padding: '24px 36px', boxShadow: '0 24px 60px #0008', fontFamily: sans, color: '#1c1917', fontWeight: 900, fontSize: 42, width: 470, lineHeight: 1.5 };
const Paper: React.FC<{ title: string; body: string; d: number; copy?: boolean; stamp?: number }> = ({ title, body, d, copy, stamp }) => (
  <Pop d={d}>
    <div style={paper}>
      <div style={{ fontSize: 30, color: '#78716c' }}>{copy ? 'コピー' : '原本'}</div>
      <div>{title}</div>
      <div style={{ fontSize: 34, color: '#57534e' }}>{body}</div>
      {stamp !== undefined && (
        <div style={{ position: 'absolute', right: -40, top: -34 }}>
          <Pop d={stamp}><div style={{ border: '6px solid #dc2626', color: '#dc2626', background: '#fffbeb', borderRadius: 12, padding: '4px 18px', fontSize: 38, transform: 'rotate(8deg)' }}>コピー禁止</div></Pop>
        </div>
      )}
    </div>
  </Pop>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
        <Actor icon="🧑‍💼" name="受付" />
        <Paper title="診療時間の表" body="だれにでも同じ" copy d={at(0.25)} />
        <Arrow d={at(0.5)} />
        <Actor icon="🧍" name="来た人" d={at(0.55)} />
      </div>
      <Pop d={at(0.7)}><Title size={48} color={GREEN}>奥に聞かずに すぐ渡せる</Title></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={46} color={C.gold}>「私の検査結果をください」</Title></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
        <Actor icon="👩" name="花子さん" />
        <Arrow d={at(0.2)} />
        <Actor icon="🧑‍⚕️" name="奥の係（本人か確認）" d={at(0.35)} />
        <Arrow d={at(0.5)} />
        <Paper title="検査結果" body="花子さん" d={at(0.55)} />
      </div>
      <Pop d={at(0.78)}><Title size={48} color={C.red}>受付は これもコピーして置いた</Title></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={46} color={C.gold}>「私の検査結果をください」（同じ言葉）</Title></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
        <Actor icon="🧑‍💼" name="受付" d={at(0.2)} />
        <Arrow d={at(0.45)} />
        <Paper title="検査結果" body="花子さん" copy d={at(0.5)} />
        <Arrow d={at(0.6)} />
        <Actor icon="🕵️" name="次の人" d={0} />
      </div>
      <Pop d={at(0.75)}><Title size={52} color={C.red}>花子さんの結果が 次の人へ</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🧑‍💼 受付', '共有キャッシュ', '同じ言葉なら 置いてあるコピーを渡す'],
    ['🧑‍⚕️ 奥の係', 'アプリ', '本人かどうかを 確かめている'],
    ['💬 頼む言葉', 'URL', 'だれが頼んでも GET /mypage'],
  ];
  return (
    <Center gap={28}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.22, 0.4][i])}>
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
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [], at: 0 }, { lines: [15, 16], at: at(0.2) }, { lines: [18], at: at(0.52) }]} fontSize={31} width={1820} maxLines={11} />
    </Center>
  );
};

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={50}>直す前 × まだだれも開いていない（記録）</Title></Pop>
      <VisitRow v={EX.first[0]} d={at(0.2)} />
      <Pop d={at(0.65)}><Title size={48} color={GREEN}>アプリの確認は 正しく動いている</Title></Pop>
    </Center>
  );
};

const Leak = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={50}>直す前 × 花子さんが先に開いた（記録）</Title></Pop>
      <VisitRow v={EX.mypage[0]} d={at(0.05)} />
      <VisitRow v={EX.mypage[1]} d={at(0.42)} />
      <Pop d={at(0.65)}>
        <div style={{ display: 'flex', gap: 60, fontFamily: sans, fontWeight: 900, fontSize: 38 }}>
          <span style={{ color: C.fn }}>MISS：アプリに聞いた</span>
          <span style={{ color: C.gold }}>HIT：置いてある返事を渡した</span>
        </div>
      </Pop>
    </Center>
  );
};

const Taro = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={50}>続けて ログイン中の太郎さんが開いた（記録）</Title></Pop>
      <VisitRow v={EX.mypage[2]} d={at(0.08)} />
      <Pop d={at(0.55)}>
        <Card color={C.fire} style={{ textAlign: 'center', width: 1300 }}>
          <Label>キャッシュが見ているもの</Label>
          <Mono size={50} color={C.gold}>{`URL = ${EX.mypage[2].path}`}</Mono>
          <Title size={36} color={C.dim}>Cookie（だれが来たか）は 見ていない</Title>
        </Card>
      </Pop>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['💻 手元', 'キャッシュが無いことが多い', 'いつも正しい'],
    ['🙋 1 人で試す', '自分のページが出る', '正しく見える'],
    ['🌐 本番で 2 人目', '前の人のページが出る', 'ここで初めて起きる'],
  ];
  return (
    <Center gap={28}>
      <Pop><Title size={56}>なぜ 気づけないのか</Title></Pop>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.1, 0.35, 0.65][i])}>
          <Card color={i === 2 ? C.red : C.line} style={{ width: 1640, padding: '22px 36px', display: 'flex', alignItems: 'center' }}>
            <div style={{ width: 480, fontFamily: sans, fontWeight: 900, fontSize: 44, color: C.text }}>{a}</div>
            <div style={{ flex: 1, fontFamily: sans, fontWeight: 900, fontSize: 40, color: C.dim }}>{b}</div>
            <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 40, color: i === 2 ? C.red : GREEN }}>{c}</div>
          </Card>
        </Pop>
      ))}
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2026-53943</Mono></Pop>
      <Pop d={at(0.12)}><Title size={110}>Ghost</Title></Pop>
      <Pop d={at(0.25)}><Title size={48} color={C.fn}>ブログや会員制サイトを作るソフト（4.0.0 から 6.37.0 より前）</Title></Pop>
      <Pop d={at(0.65)}>
        <Card style={{ padding: '16px 34px', textAlign: 'center' }}>
          <Label>付けると 返ってくるページの見た目が変わるヘッダ</Label>
          <Mono size={46} color={C.red}>x-ghost-preview</Mono>
        </Card>
      </Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Actor icon="🕵️" name="ヘッダを付けた人" />
        <Arrow d={at(0.08)} />
        <Actor icon="📦" name="共有キャッシュ" d={at(0.15)} />
        <Arrow d={at(0.35)} />
        <Actor icon="👥" name="同じページを開いた人" d={at(0.4)} />
      </div>
      <Pop d={at(0.48)}><Title size={50} color={C.red}>1 人ぶんの返事が ほかの人にも配られる</Title></Pop>
      <Pop d={at(0.7)}><Card style={{ textAlign: 'center' }}><Title size={38}>サイトと管理画面が同じドメインだと スタッフの乗っ取りにも</Title></Card></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="9.6" sev="Critical" source="NVD に載った CVSS 3.1" at={at} chips={[['AV:N', 'ネットから'], ['PR:N', 'ログイン不要'], ['UI:R', '相手が開くと起きる']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 50 }}>
        <Actor icon="🧑‍⚕️" name="奥の係" />
        <Arrow d={at(0.1)} />
        <Paper title="検査結果" body="花子さん" d={at(0.12)} stamp={at(0.3)} />
        <Arrow d={at(0.5)} />
        <Actor icon="🧑‍💼" name="受付（残さない）" d={at(0.52)} />
      </div>
      <Pop d={at(0.75)}><Title size={50} color={GREEN}>判のある紙は 毎回 奥に聞く</Title></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [17, 18], at: at(0.12) }, { lines: [19], at: at(0.75) }]} fontSize={34} width={1820} maxLines={8} />
      <Pop d={at(0.45)}>
        <div style={{ display: 'flex', gap: 60, fontFamily: sans, fontWeight: 900, fontSize: 36, color: C.dim }}>
          <span><Mono size={38} color={C.gold}>private</Mono> 共有の場所に置かない</span>
          <span><Mono size={38} color={C.gold}>no-store</Mono> どこにも残さない</span>
        </div>
      </Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop><Title size={50} color={GREEN}>直した後 × 同じ順番で開いた（記録）</Title></Pop>
      {SO.mypage.map((v, i) => <VisitRow key={i} v={v} d={at([0.05, 0.5, 0.7][i])} />)}
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🖼️ 置いてよい場所を 絞る', '画像・CSS など、全員に同じものだけ', 0.04],
    ['🍪 ログイン中のリクエストは キャッシュを通さない', 'nginx：proxy_cache_bypass と proxy_no_cache', 0.33],
    ['👥 公開の前に 2 人で 同じ URL を続けて開く', '2 人目に 1 人目の画面が出ないか', 0.6],
  ];
  return (
    <Center gap={30}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1700, textAlign: 'center' }}><Title size={48}>{a}</Title><Title size={34} color={C.dim}>{b}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={64} color={C.red}>キャッシュは だれが来たかを見ない</Title></Pop>
      <Pop d={at(0.45)}><Title size={62} color={GREEN}>人によって違う返事には no-store</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-524', '機密の入ったキャッシュを 他人が読める'],
        ['ASVS V14.2.2', 'サーバ側のキャッシュに 機微な情報を残さない'],
        ['ASVS V14.3.2', 'no-store で ブラウザにも残さない'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <div style={{ marginTop: -60 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.1)}><Title size={50}>直した後のお店で 花子さんの次に</Title></Pop>
      <Pop d={at(0.25)}><Title size={50}>太郎さんが トップページ（/）を開いた</Title></Pop>
      <Pop d={at(0.45)}><Title size={50}>返事は どこから来る？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.6)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>A</Label><Title size={52}>キャッシュ</Title></Card></Pop>
        <Pop d={at(0.7)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>B</Label><Title size={52}>アプリ</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Title size={80} color={GREEN}>A　キャッシュ</Title>
      {SO.top.map((v, i) => <VisitRow key={i} v={v} d={at(0.12 + i * 0.12)} />)}
      <Pop d={at(0.4)}><Mono size={40} color={C.gold}>{`Cache-Control: ${SO.top[1].cache_control}`}</Mono></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="病院の受付のコピー" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab58_shared_cache" />,
  code: Code,
  normal: Normal,
  leak: Leak,
  taro: Taro,
  why: Why,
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
  outro: () => <OutroCard lab="lab58_shared_cache" at={useAt()} />,
};
