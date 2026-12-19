import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab53.json';

const EX = REC.exercise;
const SO = REC.solution;

/** sid を送ったときの答え（記録）。user が null なら「通らない」 */
const Answer: React.FC<{ when: string; user: string | null; sid: string; width?: number; size?: number }> = ({ when, user, sid, width = 1300, size = 56 }) => {
  const ok = user !== null;
  return (
    <div>
      <Label color={ok ? C.red : GREEN}>{`🕒 ${when}　同じ sid を送った（記録）`}</Label>
      <Card color={ok ? C.red : GREEN} style={{ width, padding: '24px 36px', display: 'flex', alignItems: 'center', gap: 30 }}>
        <Mono size={34} color={C.gold}>{`sid=${sid}`}</Mono>
        <div style={{ fontSize: 44, color: C.fire }}>→</div>
        <Title size={size} color={ok ? C.red : GREEN}>{ok ? `${user}（入れた）` : 'None（通らない）'}</Title>
      </Card>
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 1300, textAlign: 'center' }}><Title size={50}>🚪 ログアウト済み　→　Cookie は消えた</Title></Card></Pop>
      <Arrow down d={at(0.2)} />
      <Pop d={at(0.25)}><Answer when={EX.after.at} user={EX.after.user} sid={EX.sid} /></Pop>
      <Pop d={at(0.6)}><Answer when={EX.idle.at} user={EX.idle.user} sid={EX.idle.sid} /></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={80}>セッションの 期限切れが不十分</Title>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop d={at(0.3)}><Card style={{ width: 620, textAlign: 'center' }}><Title size={48}>ログアウト・時間切れ</Title><Title size={34} color={C.dim}>本人は 終わったつもり</Title></Card></Pop>
        <Arrow d={at(0.45)} />
        <Pop d={at(0.5)}><Card color={C.red} style={{ width: 720, textAlign: 'center' }}><Title size={48} color={C.red}>同じセッションが まだ使える</Title><Title size={34} color={C.dim}>サーバーの控えが 生きている</Title></Card></Pop>
      </div>
      <Pop d={at(0.75)}><Sticker>CWE-613</Sticker></Pop>
    </Center>
  );
};

const keyCard: React.CSSProperties = { width: 300, height: 190, borderRadius: 20, background: 'linear-gradient(135deg,#1e3a8a,#0ea5e9)', boxShadow: '0 20px 50px #0008', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', fontFamily: sans, fontWeight: 900, color: '#fff' };
const ledger: React.CSSProperties = { background: '#fffbeb', borderRadius: 14, padding: '24px 36px', boxShadow: '0 24px 60px #0008', fontFamily: sans, color: '#1c1917', fontWeight: 900, fontSize: 40 };

const KeyCard: React.FC<{ label?: string; copy?: boolean }> = ({ label = '305', copy }) => (
  <div style={{ ...keyCard, background: copy ? 'linear-gradient(135deg,#7f1d1d,#ef4444)' : keyCard.background }}>
    <div style={{ fontSize: 30 }}>{copy ? '複製したカード' : 'HOTEL'}</div>
    <div style={{ fontSize: 64 }}>🔑 {label}</div>
  </div>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><KeyCard /></Pop>
      <Arrow d={at(0.2)} />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <Actor icon="🖥️" name="フロントの機械" d={at(0.22)} />
        <Pop d={at(0.35)}><div style={ledger}>📒 登録：このカード → 305 号室</div></Pop>
      </div>
      <Arrow d={at(0.6)} />
      <Pop d={at(0.65)}><Title size={90}>🚪✅</Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <Actor icon="🧑‍💼" name="フロント" />
        <Pop d={at(0.1)}><Card><Title size={44}>「カードは 捨ててください」</Title></Card></Pop>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <Pop d={at(0.35)}><div style={{ display: 'flex', alignItems: 'center', gap: 30 }}><KeyCard /><div style={{ fontSize: 56, color: C.fire }}>→</div><div style={{ fontSize: 150 }}>🗑️</div></div></Pop>
        <Pop d={at(0.55)}><div style={{ ...ledger, color: '#b91c1c' }}>📒 登録：このカード → 305 号室（消していない）</div></Pop>
      </div>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 50 }}>
        <Actor icon="🕵️" name="複製していた人" />
        <Pop d={at(0.1)}><KeyCard copy /></Pop>
        <Arrow d={at(0.25)} />
        <Pop d={at(0.3)}><Title size={90}>🚪✅</Title></Pop>
      </div>
      <div style={{ display: 'flex', gap: 30 }}>
        {['チェックアウト後', '3 日後', '1 か月後'].map((t, i) => (
          <Pop key={t} d={at(0.45 + 0.12 * i)}><Card color={C.red} style={{ width: 520, textAlign: 'center' }}><Title size={44} color={C.red}>{t}も 開く</Title></Card></Pop>
        ))}
      </div>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🔑 カードキー', 'Cookie の sid', 'ブラウザが 毎回送る 合言葉'],
    ['📒 機械の登録', 'サーバーの セッションの控え', 'sid → 山田 花子'],
    ['🗑️ 捨ててください', 'Cookie を消すだけの ログアウト', '控えは 生きている'],
    ['📅 登録に期限がない', '時間切れが ない', 'いつまでも 通る'],
  ];
  return (
    <Center gap={24}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.2, 0.45, 0.7][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 560, padding: '24px 28px' }}><Title size={44}>{a}</Title></Card>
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
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.2) }, { lines: [14, 15], at: at(0.6) }]} fontSize={34} width={1780} maxLines={12} />
    </Center>
  );
};

const Login = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
        <Actor icon="🙋" name="山田 花子" />
        <Arrow d={at(0.1)} />
        <Pop d={at(0.15)}><Card style={{ padding: '20px 32px' }}><Label>🍪 配られた Cookie</Label><Mono size={44} color={C.gold}>{`sid=${EX.sid}`}</Mono></Card></Pop>
      </div>
      <Pop d={at(0.45)}><Answer when={EX.before.at} user={EX.before.user} sid={EX.sid} /></Pop>
    </Center>
  );
};

const After = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 1300, padding: '18px 32px' }}>
        <Label>🚪 ログアウトで返したヘッダ（記録）</Label>
        <Mono size={40} color={GREEN}>{`Set-Cookie: ${EX.logout['Set-Cookie']}`}</Mono>
        <Title size={34} color={C.red}>{`サーバーの控え：${EX.serverKept ? '残っている' : '消えた'}`}</Title>
      </Card></Pop>
      <Arrow down d={at(0.3)} />
      <Pop d={at(0.35)}><Answer when={EX.after.at} user={EX.after.user} sid={EX.sid} /></Pop>
    </Center>
  );
};

const Idle = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={64}>📅 ログアウトせずに 3 日</Title></Pop>
      <Pop d={at(0.15)}><Answer when={EX.idle.at} user={EX.idle.user} sid={EX.idle.sid} /></Pop>
      <Pop d={at(0.55)}><Title size={46} color={C.gold}>控えに 期限がない → いつまでも通る</Title></Pop>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  const leaks = ['🖥️ 共用のパソコン', '🍪 盗まれた Cookie', '📜 ログに残った sid'];
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', gap: 30 }}>
        {leaks.map((t, i) => (
          <Pop key={t} d={at(0.04 + 0.12 * i)}><Card color={C.gold} style={{ width: 500, textAlign: 'center' }}><Title size={44}>{t}</Title></Card></Pop>
        ))}
      </div>
      <Arrow down d={at(0.45)} />
      <Pop d={at(0.5)}><Card color={C.red} style={{ width: 1500, textAlign: 'center' }}><Title size={54} color={C.red}>漏れた後も 使える時間が長いほど 被害が大きい</Title></Card></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2021-37866</Mono></Pop>
      <Pop d={at(0.12)}><Title size={110}>Mattermost Boards</Title></Pop>
      <Pop d={at(0.3)}><Title size={50} color={C.fn}>チャットの Mattermost のプラグイン（v0.10.0 以前）</Title></Pop>
      <Pop d={at(0.5)}><Title size={42} color={C.dim}>ログアウトしても サーバー側のセッションが消えず 古いトークンが使えた（NVD）</Title></Pop>
    </Center>
  );
};
const Cvss = () => {
  const at = useAt();
  return (
    <>
      <CvssCard score="7.5" sev="High" source="NVD CVSS 3.1" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログイン不要'], ['C:H', '情報が漏れる']]} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 250, textAlign: 'center' }}>
        <Pop d={at(0.55)}><Title size={42} color={C.gold}>開発元（Mattermost）の評価は 4.7 Medium</Title></Pop>
      </div>
    </>
  );
};

const St4 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Actor icon="🧑‍💼" name="フロント" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <Pop d={at(0.1)}><div style={{ ...ledger, color: '#15803d' }}>📒 チェックアウト → 登録を消す</div></Pop>
        <Pop d={at(0.45)}><div style={{ ...ledger, color: '#15803d' }}>📅 登録に期限：チェックアウトの時刻まで</div></Pop>
        <Pop d={at(0.7)}><Title size={44} color={GREEN}>複製したカードも 開かない</Title></Pop>
      </div>
    </Center>
  );
};

const FixOut = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX_OUT} steps={[{ lines: [], at: 0 }, { lines: [11], at: at(0.15) }, { lines: [12], at: at(0.55) }]} fontSize={36} width={1780} maxLines={6} />
    </Center>
  );
};

const FixCheck = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX_CHECK} steps={[{ lines: [4, 5], at: 0 }, { lines: [19, 20, 21], at: at(0.5) }]} fontSize={32} width={1800} maxLines={12} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Label color={GREEN}>直した後（記録）</Label></Pop>
      <Pop d={at(0.05)}><Answer when={SO.after.at} user={SO.after.user} sid={SO.sid} /></Pop>
      <Pop d={at(0.3)}><Answer when={SO.idle.at} user={SO.idle.user} sid={SO.idle.sid} /></Pop>
      <Pop d={at(0.55)}><Title size={50} color={GREEN}>{`サーバーの控え：${SO.serverKept ? '残っている' : '消えた'}`}</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['🔁 パスワードを変えたら ほかの端末のセッションも消す', 'ASVS V7.4.3', 0.04],
    ['📋 JWT など 控えを持たない方式は 取り消しの一覧を持つ', '「この時刻より前の発行は無効」でもよい', 0.3],
    ['🔐 大事な操作の前は もう一度ログイン', '送金・メールアドレスの変更など', 0.62],
  ];
  return (
    <Center gap={30}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1650, textAlign: 'center' }}><Title size={48}>{a}</Title><Title size={34} color={C.dim}>{b}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={68} color={C.red}>Cookie を消すだけでは ログアウトにならない</Title></Pop>
      <Pop d={at(0.45)}><Title size={68} color={GREEN}>サーバーの控えを消し 期限をつける</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-613', 'セッションの期限切れが不十分'],
        ['OWASP A07:2025', '認証の失敗'],
        ['ASVS V7.4.1', 'ログアウトの後は 同じセッションを使わせない'],
        ['ASVS V7.3.1 / V7.3.2', '何もしない時間と ログインからの時間に 上限'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Sticker>QUIZ</Sticker>
      <Pop d={at(0.1)}><Title size={56}>直した後のコードで 20 分ごとに操作を続けた</Title></Pop>
      <Pop d={at(0.25)}><Title size={64} color={C.gold}>ログインから 9 時間後、まだ入れる？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.5)}><Card style={{ width: 700, height: 180, textAlign: 'center' }}><Label>A</Label><Title size={52}>入れる</Title></Card></Pop>
        <Pop d={at(0.62)}><Card style={{ width: 700, height: 180, textAlign: 'center' }}><Label>B</Label><Title size={52}>入れない</Title></Card></Pop>
      </div>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const first = SO.quiz.firstNone ?? 0;
  return (
    <Center gap={34}>
      <Title size={84} color={GREEN}>B　入れない</Title>
      <div style={{ display: 'flex', gap: 30 }}>
        <Pop d={at(0.1)}><Card style={{ width: 640, textAlign: 'center' }}><Title size={40}>何もしない時間</Title><Title size={48} color={GREEN}>20 分 ＜ 30 分</Title></Card></Pop>
        <Pop d={at(0.3)}><Card color={C.red} style={{ width: 640, textAlign: 'center' }}><Title size={40}>ログインからの時間</Title><Title size={48} color={C.red}>上限 8 時間</Title></Card></Pop>
      </div>
      <Pop d={at(0.55)}><Title size={50} color={C.gold}>{`記録：${Math.floor(first / 60)} 時間 ${first % 60} 分の操作で 通らなくなった`}</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="ホテルのカードキー" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab53_session_expiration" />,
  code: Code,
  login: Login,
  after: After,
  idle: Idle,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  cve: Cve,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fixOut: FixOut,
  fixCheck: FixCheck,
  fixRec: FixRec,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: AnswerScene,
  outro: () => <OutroCard lab="lab53_session_expiration" at={useAt()} />,
};
