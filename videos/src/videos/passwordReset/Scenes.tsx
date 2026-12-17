import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, ResultRow, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab49.json';

const EX = REC.exercise;
const SO = REC.solution;
const [HANAKO, EVIL] = EX.attack.request.email;
const inboxOf = (r: { inbox: object }, who: string) => (r.inbox as Record<string, string[]>)[who] ?? [];
/** 記録のリンク。長いのでトークンの頭だけを出す */
const short = (link: string) => link.replace('https://', '').replace(/(token=.{8}).*/, '$1…');

/** 送った JSON。配列のときは 1 行に 1 つずつ */
const Request: React.FC<{ email: string | string[]; width?: number; size?: number }> = ({ email, width = 760, size = 36 }) => (
  <Card style={{ width, padding: '24px 34px', lineHeight: 1.5 }}>
    {Array.isArray(email) ? (
      <>
        <div><Mono size={size} color={C.dim}>{'{ "email": ['}</Mono></div>
        {email.map((e, i) => (
          <div key={e} style={{ paddingLeft: 40 }}><Mono size={size} color={e === EVIL ? C.red : GREEN}>{`"${e}"${i < email.length - 1 ? ',' : ''}`}</Mono></div>
        ))}
        <div><Mono size={size} color={C.dim}>{'] }'}</Mono></div>
      </>
    ) : (
      <>
        <div><Mono size={size} color={C.dim}>{'{ "email":'}</Mono></div>
        <div style={{ paddingLeft: 40 }}><Mono size={size} color={GREEN}>{`"${email}"`}</Mono></div>
        <div><Mono size={size} color={C.dim}>{'}'}</Mono></div>
      </>
    )}
  </Card>
);

/** 1 人分の受信箱 */
const Inbox: React.FC<{ icon: string; name: string; links: string[]; bad?: boolean; width?: number; d?: number }> = ({ icon, name, links, bad, width = 860, d = 0 }) => {
  const color = links.length === 0 ? C.line : bad ? C.red : GREEN;
  return (
    <Card color={color} style={{ width, padding: '20px 32px' }}>
      <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 40, color: C.text }}>{`${icon} ${name}の受信箱`}</div>
      <div style={{ marginTop: 12, minHeight: 104 }}>
        {links.length === 0 ? (
          <Title size={44} color={C.dim}>0 通</Title>
        ) : (
          links.map((l) => (
            <Pop key={l} d={d} style={{ transformOrigin: 'left' }}>
              <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 32, color: C.dim }}>✉️ パスワードの再設定</div>
              <Mono size={31} color={bad ? C.red : GREEN}>{short(l)}</Mono>
            </Pop>
          ))
        )}
      </div>
    </Card>
  );
};

const Boxes: React.FC<{ rec: { inbox: object }; d1?: number; d2?: number; width?: number }> = ({ rec, d1 = 0, d2 = 0, width }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
    <Pop d={d1}><Inbox icon="👩" name="花子さん" links={inboxOf(rec, HANAKO)} d={d1 + 6} width={width} /></Pop>
    <Pop d={d2}><Inbox icon="😈" name="攻撃者" links={inboxOf(rec, EVIL)} bad d={d2 + 6} width={width} /></Pop>
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><div><Label>「パスワードを忘れた」に送った内容</Label><Request email={EX.attack.request.email} width={740} /></div></Pop>
      <Arrow d={at(0.42)} />
      <div><Label>届いたメール（手元の記録）</Label><Boxes rec={EX.attack} d1={at(0.46)} d2={at(0.68)} width={840} /></div>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Title size={110}>パスワード再設定の不備</Title>
      <div style={{ display: 'flex', gap: 60 }}>
        <Pop d={at(0.25)}><Card color={GREEN} style={{ width: 700, textAlign: 'center' }}><Title size={54}>🔒 ログイン</Title><Title size={40} color={GREEN}>固い</Title></Card></Pop>
        <Pop d={at(0.52)}><Card color={C.red} style={{ width: 700, textAlign: 'center' }}><Title size={54}>🚪 忘れた人の入口</Title><Title size={40} color={C.red}>弱いと ここから入られる</Title></Card></Pop>
      </div>
      <Pop d={at(0.75)}><Sticker>CWE-640</Sticker></Pop>
    </Center>
  );
};

const paper: React.CSSProperties = { background: '#fffbeb', borderRadius: 14, padding: '32px 44px', boxShadow: '0 24px 60px #0008', fontFamily: sans, color: '#1c1917', fontWeight: 900 };

/** 管理人に届いた手紙 */
const Letter: React.FC<{ d1?: number; d2?: number; width?: number }> = ({ d1 = 0, d2 = 0, width = 820 }) => (
  <div style={{ ...paper, width }}>
    <div style={{ fontSize: 44 }}>✉️ 鍵をなくしました</div>
    <div style={{ fontSize: 36, fontWeight: 500, margin: '14px 0' }}>合鍵を ここに送ってください</div>
    <Pop d={d1} style={{ transformOrigin: 'left' }}><div style={{ fontSize: 44, borderTop: '3px solid #d6d3d1', padding: '14px 0' }}>① 花子の住所</div></Pop>
    <Pop d={d2} style={{ transformOrigin: 'left' }}><div style={{ fontSize: 44, borderTop: '3px solid #d6d3d1', padding: '14px 0', color: '#b91c1c' }}>② この住所</div></Pop>
  </div>
);
const Roster: React.FC<{ mark: number }> = ({ mark }) => (
  <div style={{ ...paper, width: 720 }}>
    <div style={{ fontSize: 44, marginBottom: 14 }}>📋 住んでいる人の名簿</div>
    {['花子', '太郎'].map((n) => (
      <div key={n} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 84, fontSize: 42, borderTop: '3px solid #d6d3d1' }}>
        <span>{`${n}の住所`}</span>
        {n === '花子' && <Pop d={mark}><span style={{ color: '#15803d' }}>✔ 載っている</span></Pop>}
      </div>
    ))}
  </div>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center row gap={70}>
      <Pop d={at(0.12)}><Letter d1={at(0.5)} d2={at(0.68)} /></Pop>
      <Arrow d={at(0.12)} />
      <Actor icon="👨‍💼" name="管理人" />
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center row gap={70}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <Actor icon="👨‍💼" name="管理人" />
        <Pop d={at(0.72)}><Card color={C.gold}><Title size={46} color={C.gold}>よし 本人だな</Title></Card></Pop>
      </div>
      <Pop d={at(0.08)}><Roster mark={at(0.45)} /></Pop>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Actor icon="👨‍💼" name="管理人" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
        <Pop d={at(0.35)}><Card color={GREEN} style={{ width: 980, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><Title size={70}>🔑 →</Title><Title size={54}>🏠 ① 花子さんの家</Title></Card></Pop>
        <Pop d={at(0.42)}><Card color={C.red} style={{ width: 980, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><Title size={70}>🔑 →</Title><Title size={54} color={C.red}>🏚️ ② この住所</Title></Card></Pop>
        <Pop d={at(0.74)}><Title size={56} color={C.red}>② は どろぼうの家</Title></Pop>
      </div>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['👨‍💼 管理人', '再設定の機能', 'サーバーのプログラム'],
    ['📋 名簿', 'DB', '登録済みのアドレス'],
    ['🔑 合鍵', '再設定のリンク', '持っている人が パスワードを決められる'],
  ];
  return (
    <Center gap={30}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.3, 0.52][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 560, padding: '30px 28px' }}><Title size={48}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '14px 28px', textAlign: 'center' }}>
              <Title size={50}>{b}</Title>
              <Title size={34} color={C.gold}>{c}</Title>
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
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [], at: 0 }, { lines: [11], at: at(0.32) }, { lines: [15], at: at(0.64) }]} fontSize={34} width={1720} maxLines={11} />
    </Center>
  );
};

const Normal = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop d={at(0.15)}><div><Label>花子さんが送った内容</Label><Request email={EX.normal.request.email} width={740} /></div></Pop>
      <Arrow d={at(0.45)} />
      <div><Label>届いたメール（記録）</Label><Boxes rec={EX.normal} d1={at(0.5)} d2={at(0.5)} width={840} /></div>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop><div><Label>攻撃者が送った内容</Label><Request email={EX.attack.request.email} width={740} /></div></Pop>
        <Arrow d={at(0.5)} />
        <div><Label>届いたメール（記録）</Label><Boxes rec={EX.attack} d1={at(0.55)} d2={at(0.62)} width={840} /></div>
      </div>
      <Pop d={at(0.74)}><Title size={50} color={C.red}>まったく同じリンク</Title></Pop>
    </Center>
  );
};

const Take = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Label>リンクが届いた後（記録）</Label></Pop>
      <ResultRow what="😈 攻撃者" input="リンクを開いて 新しいパスワードを決める" result={EX.attack.evil_set_password ? '変更できた' : '失敗'} ok={false} bad d={at(0.04)} size={42} />
      <ResultRow what="😈 攻撃者" input="新しいパスワードでログイン" result={EX.attack.evil_login} ok={false} bad d={at(0.42)} size={42} />
      <ResultRow what="👩 花子さん" input="自分のパスワードでログイン" result={EX.attack.owner_login} ok={false} d={at(0.62)} size={42} />
      <Pop d={at(0.8)}><Title size={60} color={C.red}>アカウントの乗っ取り</Title></Pop>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Card style={{ width: 1200, textAlign: 'center' }}><Title size={54} color={C.dim}>❌ 元のパスワード … いらない</Title></Card></Pop>
      <Pop d={at(0.3)}><Card style={{ width: 1200, textAlign: 'center' }}><Title size={54} color={C.dim}>❌ 総当たり … いらない</Title></Card></Pop>
      <Pop d={at(0.6)}><Card color={C.red} style={{ width: 1200, textAlign: 'center' }}><Title size={54} color={C.red}>✉️ 相手のメールアドレスだけ</Title><Mono size={42}>{HANAKO}</Mono></Card></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2023-7028</Mono></Pop>
      <Pop d={at(0.25)}><Title size={150}>GitLab</Title></Pop>
      <Pop d={at(0.5)}><Title size={44} color={C.dim}>ソースコードを預かる 開発チームのソフト ・ 2024 年 1 月公表</Title></Pop>
    </Center>
  );
};
const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop><Card style={{ width: 720, textAlign: 'center' }}><Title size={40} color={C.gold}>16.1.0 での変更</Title><Title size={46}>予備のアドレスでも<br />再設定できるように</Title></Card></Pop>
        <Arrow d={at(0.5)} />
        <Pop d={at(0.54)}><Card color={C.red} style={{ width: 720, textAlign: 'center' }}><Title size={40} color={C.red}>起きたこと</Title><Title size={46}>未確認のアドレスにも<br />リンクが届く</Title></Card></Pop>
      </div>
      <Pop d={at(0.78)}><Card color={GREEN} style={{ width: 1480, textAlign: 'center' }}><Title size={42} color={GREEN}>修正：複数のアドレスを受け付けない → 16.7.2 などに更新</Title></Card></Pop>
    </Center>
  );
};
const Cvss = () => {
  const at = useAt();
  return <CvssCard score="9.8" sev="Critical" at={at} chips={[['PR:N', 'ログイン不要'], ['UI:N', '相手の操作も不要'], ['CISA KEV', '悪用を確認']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><div style={{ position: 'relative' }}>
        <Letter width={620} />
        <div style={{ marginTop: 24 }}><Pop d={at(0.66)}><Title size={40} color={C.gold}>「だれの鍵か」を知るだけ</Title></Pop></div>
      </div></Pop>
      <Actor icon="👨‍💼" name="管理人" />
      <Arrow d={at(0.3)} />
      <Pop d={at(0.34)}><Card color={GREEN} style={{ width: 640, textAlign: 'center' }}><Title size={44} color={GREEN}>📋 名簿の住所にだけ</Title><div style={{ marginTop: 20 }}><Title size={54}>🔑 → 🏠</Title><Title size={50}>花子さんの家</Title></div></Card></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [8, 9], at: at(0.14) }, { lines: [14], at: at(0.5) }]} fontSize={34} width={1720} maxLines={10} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const count = (r: { inbox: object }) => Object.values(r.inbox).flat().length;
  return (
    <Center gap={30}>
      <Pop><Label color={GREEN}>直した後（記録）</Label></Pop>
      <div style={{ display: 'flex', gap: 50 }}>
        <Pop d={at(0.03)}><Card color={C.red} style={{ width: 840, height: 540 }}>
          <Title size={46}>😈 2 つ送る</Title>
          <div style={{ margin: '20px 0' }}><Request email={SO.attack.request.email} width={754} size={34} /></div>
          <Pop d={at(0.25)}><Title size={38} color={C.gold}>{`「${SO.attack.error}」`}</Title></Pop>
          <Pop d={at(0.4)}><Title size={50} color={GREEN}>{`メール ${count(SO.attack)} 通`}</Title></Pop>
        </Card></Pop>
        <Pop d={at(0.56)}><Card color={GREEN} style={{ width: 840, height: 540 }}>
          <Title size={46}>👩 1 つだけ送る</Title>
          <div style={{ margin: '20px 0' }}><Request email={SO.normal.request.email} width={754} size={34} /></div>
          <Pop d={at(0.78)}><div style={{ marginTop: 50 }}><Title size={50} color={GREEN}>{`花子さんに ${inboxOf(SO.normal, HANAKO).length} 通`}</Title></div></Pop>
        </Card></Pop>
      </div>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['⏱️ 短い時間で 1 回きり', 'Lab49 のリンクは 15 分・1 回で使えなくなる', 0.16],
    ['📣 変わったら 本人に知らせる', '覚えの無い変更に すぐ気づける', 0.46],
    ['📱 二段階認証', 'パスワードを変えられても もう 1 枚の壁が残る', 0.74],
  ];
  return (
    <Center gap={30}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1400, textAlign: 'center' }}><Title size={54}>{a}</Title><Title size={36} color={C.dim}>{b}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={72} color={C.gold}>再設定は もう一つのログイン</Title></Pop>
      <Pop d={at(0.45)}><Title size={72} color={GREEN}>宛先は 登録済みのアドレスを使う</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-640', '忘れたパスワードを戻す仕組みが弱い'],
        ['OWASP A07:2025', '認証の失敗'],
        ['ASVS V6.4.3', '安全な再設定の手順'],
        ['ASVS V2.2.1', '入力の形を確かめる'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Sticker>QUIZ</Sticker>
      <Pop d={at(0.1)}><Title size={60}>📱 太郎さんは 二段階認証を使っている</Title></Pop>
      <Pop d={at(0.3)}><Title size={50} color={C.dim}>直す前のコードで 同じ攻撃をしたら？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.53)}><Card style={{ width: 720, height: 230, textAlign: 'center' }}><Label>A</Label><Title size={48}>ログインされる</Title></Card></Pop>
        <Pop d={at(0.64)}><Card style={{ width: 720, height: 230, textAlign: 'center' }}><Label>B</Label><Title size={48}>パスワードは変わるが<br />ログインはされない</Title></Card></Pop>
      </div>
    </Center>
  );
};
const Answer = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={84} color={GREEN}>B　ログインはされない</Title>
      <Pop d={at(0.1)}><Label>二段階認証の太郎さんに 同じ攻撃（直す前のコード・記録）</Label></Pop>
      <ResultRow what="😈 攻撃者" input="届いたリンクでパスワードを変える" result={EX.mfa.evil_set_password ? '変更できた' : '失敗'} ok={false} bad d={at(0.12)} size={42} />
      <ResultRow what="😈 攻撃者" input="新しいパスワードでログイン" result={EX.mfa.evil_login} ok d={at(0.32)} size={42} />
      <ResultRow what="👨 太郎さん" input="元のパスワードでログイン" result={EX.mfa.owner_login} ok={false} bad d={at(0.6)} size={42} />
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="合鍵を送る管理人" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: Map,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab49_password_reset" />,
  code: Code,
  normal: Normal,
  attack: Attack,
  take: Take,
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
  answer: Answer,
  outro: () => <OutroCard lab="lab49_password_reset" at={useAt()} />,
};
