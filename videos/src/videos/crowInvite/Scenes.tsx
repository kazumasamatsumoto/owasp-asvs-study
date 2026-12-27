import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab170.json';

const BAD = REC.exercise;
const GOOD = REC.solution;
const LAB = 'lab170_crow_invite';
const N = REC.villas;
const [HANAKO, KAGEROU] = BAD.links.map(([no]) => String(no));
const num = (n: number) => n.toLocaleString('en-US');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const box = (w: number, h?: number) => ({ width: w, height: h, boxSizing: 'border-box' as const, textAlign: 'center' as const });
const col = { display: 'flex', flexDirection: 'column' as const, alignItems: 'center' as const, justifyContent: 'center' as const };
const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => <Title size={30} color={C.dim}>{children}</Title>;
const Big: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 150 }) => <div style={{ fontSize: size, lineHeight: 1.1, textAlign: 'center', whiteSpace: 'nowrap' }}>{children}</div>;
/** from から to のフレームで a → b に変わる数 */
const useCount = (from: number, to: number, a: number, b: number) => Math.round(interpolate(useCurrentFrame(), [from, to], [a, b], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

/** 絵文字の下に名前 */
const Who: React.FC<{ icon: string; name: string; size?: number; w?: number; c?: string }> = ({ icon, name, size = 150, w = 260, c = C.text }) => (
  <div style={{ width: w, ...col, gap: 12 }}><Big size={size}>{icon}</Big><Title size={36} color={c}>{name}</Title></div>
);
/** 130 軒の別荘。n 軒目まで開く */
const Villas: React.FC<{ n: number; s?: number; per?: number }> = ({ n, s = 54, per = 26 }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, width: per * (s + 6) }}>
    {Array.from({ length: N }, (_, i) => <div key={i} style={{ width: s, height: s, ...col, borderRadius: 8, background: i < n ? '#4a1420' : '#1a2238', border: `2px solid ${i < n ? C.red : '#4b5878'}`, boxSizing: 'border-box', fontSize: s * 0.56, lineHeight: 1 }}>{i < n ? '🚪' : '🔒'}</div>)}
  </div>
);
/** 紙に、上から順に行を書く。d は行が出るフレーム、mark は行の右の印 */
const Paper: React.FC<{ head: string; rows: { s: string; d?: number; mark?: string; markAt?: number; c?: string }[]; w?: number; c?: string; size?: number }> = ({ head, rows, w = 560, c = C.gold, size = 44 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ ...box(w), background: '#fff8e7', borderRadius: 18, border: `6px solid ${c}`, padding: '20px 24px 26px' }}>
      <Title size={30} color="#7c6f57">{head}</Title>
      {rows.map(({ s, d = 0, mark, markAt = 0, c: rc = '#222' }) => (
        <div key={s} style={{ marginTop: 14, height: 70, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', borderRadius: 12, background: mark && f > markAt ? '#f5dfae' : 'transparent', opacity: f >= d ? 1 : 0 }}>
          <Title size={size} color={rc}>{s}</Title>{mark ? <span style={{ fontSize: 44, opacity: f > markAt ? 1 : 0 }}>{mark}</span> : null}
        </div>
      ))}
    </div>
  );
};
/** 数を 1 つ見せる箱 */
const Stat: React.FC<{ icon: string; top: string; s: string; c?: string; w?: number; h?: number; size?: number }> = ({ icon, top, s, c = GREEN, w = 800, h = 270, size = 56 }) => (
  <Card color={c} style={{ ...box(w, h), padding: 14, ...col, gap: 14 }}><Big size={76}>{icon}</Big><Title size={36} color={C.dim}>{top}</Title><Title size={size} color={c}>{s}</Title></Card>
);

const Hook = () => {
  const at = useAt();
  const n = useCount(at(0.68), at(0.9), 0, BAD.kagerou);
  return (
    <Center gap={34}>
      <Row gap={30}>
        <Pop d={at(0.02)}><Card style={{ ...box(500, 200), ...col, gap: 14 }}><Big size={80}>📱💦</Big><Title size={40}>スマホを 落とした</Title></Card></Pop>
        <Pop d={at(0.18)}><Card color={C.gold} style={{ ...box(500, 200), ...col, gap: 14 }}><Big size={80}>🔑🏡</Big><Title size={40}>貸別荘 {N} 軒の 鍵</Title></Card></Pop>
        <Pop d={at(0.42)}><Card color={GREEN} style={{ ...box(500, 200), ...col, gap: 14 }}><Big size={80}>🛑🔑</Big><Title size={40} color={GREEN}>すぐに 止めた</Title></Card></Pop>
      </Row>
      <Pop d={at(0.58)}><Villas n={n} /></Pop>
      <Pop d={at(0.64)}><Title size={64}>🌙 その夜 開いた 別荘　<span style={{ color: C.red }}>{n} ／ {N} 軒</span></Title></Pop>
      <Note>手元の テスト用アプリの 記録を 絵にしたもの（会社も 人も 架空）</Note>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Row gap={50}>
        <Who icon="📱" name="花子さんの 鍵" size={190} w={380} />
        <Arrow d={at(0.24)} />
        <Pop d={at(0.26)}><Card color={GREEN} style={{ ...box(840, 300), ...col, gap: 24 }}><Title size={46} color={C.dim}>止めた 後に 試すと</Title><Title size={84} color={GREEN}>{BAD.hanako} ／ {N} 軒</Title></Card></Pop>
      </Row>
      <Pop d={at(0.68)}><Title size={90} color={C.gold}>何の 鍵で、開いた？</Title></Pop>
    </Center>
  );
};
const S1 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={40}>
        <Pop d={at(0.03)}><Who icon="🐻🎂" name="クマさんの 誕生会" size={150} w={400} /></Pop>
        <Pop d={at(0.18)}><Paper head="💌 招待状" rows={[{ s: '🐻 クマより' }, { s: '🐦‍⬛ カラスへ', d: at(0.2) }]} w={440} /></Pop>
        <Pop d={at(0.36)}><Card color={C.line} style={{ ...box(560, 250), ...col, gap: 18 }}><Big size={90}>✍️💌</Big><Title size={40}>友だちにも 書いてよい</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Card color={C.red} style={{ ...box(1480, 210), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40 }}><Big size={110}>🐦‍⬛🎂💨</Big><Title size={50}>ケーキを 全部 食べるので、<span style={{ color: C.red }}>取り消し</span></Title></Card></Pop>
    </Center>
  );
};
const S2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={50}>
        <Who icon="🦉" name="門番の フクロウ" size={170} w={320} />
        <Pop d={at(0.1)}><Paper head="🚫 お断りの 一覧" rows={[{ s: '🐦‍⬛ カラス' }]} w={420} c={C.red} /></Pop>
        <Pop d={at(0.28)}><Card color={GREEN} style={{ ...box(560, 200), ...col, gap: 14 }}><Big size={80}>🐦‍⬛</Big><Title size={44} color={GREEN}>✔ お断り</Title></Card></Pop>
      </Row>
      <Row gap={50}>
        <Pop d={at(0.44)}><Who icon="🐭" name="ネズミさん" size={150} w={320} /></Pop>
        <Pop d={at(0.54)}><Paper head="💌 招待状" rows={[{ s: '🐦‍⬛ カラスより' }, { s: '🐭 ネズミへ' }]} w={420} /></Pop>
        <Pop d={at(0.74)}><Card color={C.red} style={{ ...box(560, 230), ...col, gap: 18 }}><Title size={38}>「ネズミは、一覧に 無い」</Title><Title size={60} color={C.red}>どうぞ</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const Form = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={50} color={C.gold}>貸別荘の、スマホの 鍵</Title>
      <Row gap={36}>
        <Pop d={at(0.12)}><Who icon="🧹📱" name="掃除の 花子さん" size={130} w={330} /></Pop>
        <Pop d={at(0.3)}><div style={{ ...col, gap: 10 }}><Title size={36} color={C.dim}>合鍵を 作る</Title><Arrow d={at(0.3)} /></div></Pop>
        <Pop d={at(0.34)}><Who icon="🙋📱" name="手伝いの人" size={130} w={330} /></Pop>
        <Pop d={at(0.74)}><Paper head="🔑 合鍵に 書いて あること" rows={[{ s: '① 花子さんの 鍵' }, { s: '② 手伝いの人の 鍵', d: at(0.8) }]} w={620} /></Pop>
      </Row>
      <Pop d={at(0.52)}><Card color={C.gold} style={{ ...box(1400, 150), ...col }}><Title size={48}>会社に 聞かず、<span style={{ color: C.gold }}>スマホだけで 作れる</span></Title></Card></Pop>
    </Center>
  );
};
const CodeTags: React.FC<{ tags: [string, string, string][]; ds: number[]; w?: number }> = ({ tags, ds, w = 440 }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 34 }}>
    {tags.map(([k, s, c], i) => <Pop key={k} d={ds[i]}><Card color={c} style={{ ...box(w, 136), padding: 6, ...col, gap: 10 }}><Title size={28} color={C.dim}>{k}</Title><Title size={36} color={c}>{s}</Title></Card></Pop>)}
  </div>
);
const Code = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <CodePanel snippet={K.CODE} maxLines={16} steps={[{ lines: [], at: 0 }, { lines: [14, 15], at: at(0.12) }, { lines: [16, 17, 18], at: at(0.36) }, { lines: [19], at: at(0.7) }]} fontSize={26} width={1220} />
      <CodeTags ds={[at(0.16), at(0.42), at(0.74)]} tags={[['14 行目', '本物の 鍵か', GREEN], ['16 行目から', '別荘と 期限を 順に', GREEN], ['19 行目', '止めた 鍵の 一覧', C.gold]]} />
    </Center>
  );
};
const Guard = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={56} color={C.gold}>正しく 見える</Title>
      <Pop d={at(0.16)}><Card color={GREEN} style={{ ...box(1640, 220), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36 }}><Title size={46}>🔑 1 軒だけの 鍵の、合鍵</Title><Title size={56} color={C.fire}>→</Title><Title size={52} color={GREEN}>✔ 開くのは {BAD.friend} 軒だけ</Title></Card></Pop>
      <Pop d={at(0.58)}><Card color={GREEN} style={{ ...box(1640, 220), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36 }}><Title size={46}>✏️「花子さん」の 行を 消した 合鍵</Title><Title size={56} color={C.fire}>→</Title><Title size={52} color={GREEN}>✔ {BAD.forged} 軒</Title></Card></Pop>
    </Center>
  );
};
const Run = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={50}>
        <Pop d={at(0.04)}><Who icon="🕵️📱" name="拾った カゲロウさん" size={150} w={400} c={C.red} /></Pop>
        <Arrow d={at(0.22)} />
        <Pop d={at(0.26)}><Paper head="🔑 カゲロウさんの 合鍵" rows={[{ s: `① ${HANAKO}　花子さん` }, { s: `② ${KAGEROU}　カゲロウさん`, d: at(0.46), c: '#b91c1c' }]} w={720} c={C.red} size={46} /></Pop>
      </Row>
      <Pop d={at(0.68)}><Card color={C.gold} style={{ ...box(1240, 230), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 50 }}><Title size={48}>🏢 会社が 止めた 鍵</Title><Title size={56} color={C.fire}>→</Title><div style={{ ...col, gap: 8 }}><Mono size={80} color={C.gold}>{BAD.stopped.join(', ')}</Mono><Title size={34} color={C.dim}>花子さん</Title></div></Card></Pop>
    </Center>
  );
};
const Open = () => {
  const at = useAt();
  const n = useCount(at(0.44), at(0.66), 0, BAD.kagerou);
  return (
    <Center gap={30}>
      <Row gap={40}>
        <Pop d={at(0.1)}><Card color={GREEN} style={{ ...box(760, 190), ...col, gap: 14 }}><Title size={38} color={C.dim}>🌙 花子さんの 鍵（{HANAKO}）</Title><Title size={64} color={GREEN}>{BAD.hanako} 軒</Title></Card></Pop>
        <Pop d={at(0.34)}><Card color={C.red} style={{ ...box(760, 190), ...col, gap: 14 }}><Title size={38} color={C.dim}>🌙 カゲロウさんの 合鍵（{KAGEROU}）</Title><Title size={64} color={C.red}>{n} ／ {N} 軒</Title></Card></Pop>
      </Row>
      <Pop d={at(0.3)}><Villas n={n} s={50} /></Pop>
      <Pop d={at(0.74)}><Card color={C.gold} style={{ ...box(1560, 170), ...col, gap: 16 }}><Mono size={42} color={C.text}>return key.number not in stopped</Mono><Title size={40}>見たのは <span style={{ color: C.gold }}>{KAGEROU}</span> だけ。<span style={{ color: C.red }}>{HANAKO} は 見ていない</span></Title></Card></Pop>
    </Center>
  );
};
const Year = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={56} color={C.gold}>🏢 会社は、気づかない</Title>
      <Row gap={40}>
        <Pop d={at(0.18)}><Stat icon="🛑🔑" top="止めた 鍵を 試すと" s="✔ 開かない" h={330} /></Pop>
        <Pop d={at(0.5)}><Stat icon="📅" top="ふつうの 1 年の、ドアの 答え" s={`✔ ${num(REC.year.right)} ／ ${num(REC.year.came)} 回`} h={330} /></Pop>
      </Row>
    </Center>
  );
};
const Case: React.FC<{ id: string; name: string; cells: [string, string, string][]; ds: number[]; note: string }> = ({ id, name, cells, ds, note }) => (
  <Center gap={36}>
    <Pop><Card color={C.fire} style={{ ...box(1660, 210), ...col, gap: 18 }}><Mono size={60} color={C.gold}>{id}</Mono><Title size={42}>{name}</Title></Card></Pop>
    <Row gap={26}>{cells.map(([icon, s, c], i) => <Row key={s} gap={26}>{i ? <Arrow d={ds[i]} /> : null}<Pop d={ds[i]}><Card color={c} style={{ ...box(480, 260), padding: '20px 10px', ...col, gap: 24 }}><Big size={90}>{icon}</Big><Title size={36} color={c === C.line ? C.text : c}>{s}</Title></Card></Pop></Row>)}</Row>
    <Note>{note}</Note>
  </Center>
);
const Mongo = () => {
  const at = useAt();
  return <Case id="CVE-2025-3085" name="データベースの MongoDB Server（Linux で、取り消しを 見る 設定のとき）" ds={[at(0.12), at(0.22), at(0.3)]} note="CWE-299。NVD の CVSS 3.1 は 9.8。5.0.31 ／ 6.0.20 ／ 7.0.16 ／ 8.0.4 で 直された" cells={[['📜', 'いちばん 上の 親', C.line], ['📜🚫', '途中の 親：取り消し', C.red], ['📜', '子：見たのは ここだけ', C.gold]]} />;
};
const Plc = () => {
  const at = useAt();
  return <Case id="CVE-2026-9636" name="工場の 機械を 動かす コンピューター（Rockwell Automation）" ds={[at(0.4), at(0.6), at(0.8)]} note="CWE-299。CVSS 4.0 は 開発元が 付けた 8.2（NVD の 点は まだ 無い）" cells={[['📜🚫', '取り消された 親', C.red], ['📜✍️', '親が 印を 付けた 子', C.gold], ['🏭🔓', '断れなかった', C.red]]} />;
};
const S4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={60}>
        <Who icon="🦉👓" name="上から 全部 読む" size={170} w={420} />
        <Pop d={at(0.18)}><Paper head="💌 ネズミの 招待状" rows={[{ s: '🐻 クマより' }, { s: '🐦‍⬛ カラスへ、カラスより', mark: '🚫', markAt: at(0.7) }, { s: '🐭 ネズミへ' }]} w={700} /></Pop>
        <Pop d={at(0.22)}><Paper head="🚫 お断りの 一覧" rows={[{ s: '🐦‍⬛ カラス' }]} w={400} c={C.red} /></Pop>
      </Row>
      <Pop d={at(0.76)}><Card color={GREEN} style={{ ...box(1300, 160), ...col }}><Title size={52}>途中に カラスが いる → <span style={{ color: GREEN }}>お断り</span></Title></Card></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <CodePanel snippet={K.FIX} maxLines={18} steps={[{ lines: [], at: 0 }, { lines: [17, 18], at: at(0.08) }, { lines: [16, 17, 18], at: at(0.32) }]} fontSize={23} width={1220} />
      <CodeTags ds={[at(0.14), at(0.36), at(0.62)]} tags={[['17 行目', '止めた 鍵なら 断る', GREEN], ['16 行目', '親の 鍵から 順に', C.gold], ['見る 番号', `${HANAKO} も ${KAGEROU} も`, GREEN]]} />
    </Center>
  );
};
const Result = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop d={at(0.08)}><Stat icon="🕵️🔑" top="カゲロウさんの 合鍵" s={`✔ ${GOOD.kagerou} ／ ${N} 軒`} w={1640} h={280} size={56} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.38)}><Stat icon="🙋🔑" top="手伝いの人の 合鍵も 止まる" s={`${GOOD.helper} 軒`} c={C.gold} h={270} /></Pop>
        <Pop d={at(0.62)}><Stat icon="🙋✨" top="花子さんの 新しい 鍵から 作り直す" s={`✔ ${GOOD.fresh.helper} 軒`} h={280} /></Pop>
      </Row>
    </Center>
  );
};
const Quiz = () => {
  const at = useAt();
  const w = { ...box(780), padding: '26px 10px' };
  return (
    <Center gap={36}>
      <Row gap={40}><Pop><Sticker size={40}>QUIZ</Sticker></Pop><Title size={50}>合鍵も 見つけて 止めれば、安全？</Title></Row>
      <Pop d={at(0.18)}><Card color={C.gold} style={{ ...box(1600, 160), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 50 }}><Title size={46}>🛑 止めた 鍵の 一覧</Title><Mono size={72} color={C.gold}>{BAD.quiz.stopped.join(', ')}</Mono></Card></Pop>
      <Pop d={at(0.42)}><Card color={GREEN} style={{ ...box(1600, 120), ...col }}><Title size={46}>🕵️ {KAGEROU} の 合鍵　<span style={{ color: GREEN }}>✔ {BAD.quiz.first} ／ {N} 軒</span></Title></Card></Pop>
      <Row gap={40}>
        <Pop d={at(0.66)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>A</span>　安全</Title></Card></Pop>
        <Pop d={at(0.76)}><Card style={w}><Title size={48}><span style={{ color: C.gold }}>B</span>　まだ 危ない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const n = useCount(at(0.74), at(0.92), 0, BAD.quiz.again);
  return (
    <Center gap={34}>
      <Title size={56} color={C.red}>B　まだ 危ない</Title>
      <Row gap={36}>
        <Pop d={at(0.14)}><Who icon="🕵️📱" name="スマホは まだ 手元" size={120} w={380} /></Pop>
        <Arrow d={at(0.4)} />
        <Pop d={at(0.42)}><Card color={C.red} style={{ ...box(500, 230), ...col, gap: 14 }}><Title size={36} color={C.dim}>🔑 もう 1 本 作る</Title><Mono size={80} color={C.red}>{BAD.quiz.number}</Mono></Card></Pop>
        <Pop d={at(0.58)}><Card color={C.gold} style={{ ...box(560, 230), ...col, gap: 14 }}><Title size={36} color={C.dim}>🛑 止めた 鍵の 一覧</Title><Mono size={56} color={C.gold}>{BAD.quiz.stopped.join(', ')}</Mono><Title size={36} color={C.red}>{BAD.quiz.number} は 無い</Title></Card></Pop>
      </Row>
      <Pop d={at(0.7)}><Villas n={n} s={44} /></Pop>
      <Pop d={at(0.72)}><Title size={54}>開いた 別荘　<span style={{ color: C.red }}>{n} ／ {N} 軒</span></Title></Pop>
    </Center>
  );
};
const More = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={54} color={C.gold}>証明書なら、部品の 設定を 見る（Python の ssl）</Title>
      <Pop d={at(0.38)}><Card color={C.red} style={{ ...box(1640, 220), ...col, gap: 22 }}><Mono size={52} color={C.red}>ssl.VERIFY_CRL_CHECK_LEAF</Mono><Title size={42}>いちばん 下だけ 見る</Title></Card></Pop>
      <Pop d={at(0.6)}><Card color={GREEN} style={{ ...box(1640, 220), ...col, gap: 22 }}><Mono size={52} color={GREEN}>ssl.VERIFY_CRL_CHECK_CHAIN</Mono><Title size={42}>つながりの <span style={{ color: GREEN }}>全部を 見る</span></Title></Card></Pop>
      <Note>CRL ＝ 取り消した 証明書の 一覧。別に 読み込んで 使う</Note>
    </Center>
  );
};
const Recap = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Pop d={at(0.1)}><Card color={C.red} style={{ ...box(1660), padding: '40px 20px' }}><Title size={56}>止めた 鍵から 作った 物も、<span style={{ color: C.red }}>全部 止まるか</span></Title></Card></Pop>
      <Pop d={at(0.62)}><Card color={GREEN} style={{ ...box(1660), padding: '40px 20px' }}><Title size={60}>親まで <span style={{ color: GREEN }}>さかのぼって 確かめる</span></Title></Card></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-299', '取り消されていないかの、確かめ不足'], ['ASVS V12.1.4', '証明書の 取り消しを 正しく 確かめる'], ['ASVS V7.4.1', '終わらせた ものは、もう 使えない']]} />;

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="カラスの、招待状" />,
  s1: S1,
  s2: S2,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub={`labs/${LAB}`} />,
  form: Form,
  code: Code,
  guard: Guard,
  run: Run,
  open: Open,
  year: Year,
  ch3: () => <ChapterCard no="3" title="実際に見つかった例" />,
  mongo: Mongo,
  plc: Plc,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  s4: S4,
  fix: Fix,
  result: Result,
  quiz: Quiz,
  answer: AnswerScene,
  more: More,
  recap: Recap,
  refs: Refs,
  outro: () => <OutroCard lab={LAB} at={useAt()} />,
};
