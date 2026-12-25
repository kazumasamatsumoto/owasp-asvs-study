import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab95.json';

type Who = { service: string; id: number; email: string; email_verified: boolean };
type Visit = { who: Who; member: string | null; address?: string; before?: number; tickets: number; hanako_points: number };
type Run = { attack: Visit; hanako: { who: Who; member: string; points: number; again: boolean }; number: Visit & { hanako: Who } };
const EX = REC.exercise as Run;
const HALF = REC.halfway as Run;
const SO = REC.solution as Run;
const INK = '#222';
const BAD = '#c1121f';
const num = (n = 0) => n.toLocaleString('en-US');
const py = (b: boolean) => (b ? 'True' : 'False');

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;
const paper = { background: '#fff', borderRadius: 22, overflow: 'hidden', fontFamily: sans, fontWeight: 900, color: INK, boxShadow: '0 24px 60px #0008', boxSizing: 'border-box' as const, textAlign: 'center' as const };
const wide = { width: 1500, boxSizing: 'border-box' as const, textAlign: 'center' as const };

/** お店の会員ページ（記録の値）。d でポイントが 0 になったところを出す */
const MyPage: React.FC<{ v: Visit; d: number; width?: number }> = ({ v, d, width = 860 }) => (
  <div style={{ ...paper, width }}>
    <div style={{ background: '#2b5d8a', color: '#fff', fontSize: 34, padding: '14px 20px' }}>🐻‍❄️ しろくま書店　会員ページ</div>
    <div style={{ padding: '20px 36px 28px' }}>
      <div style={{ fontSize: 56 }}>{v.member} さん</div>
      <div style={{ fontSize: 32, color: '#666', marginTop: 4 }}>お届け先：{v.address}</div>
      <div style={{ fontSize: 60, marginTop: 14 }}>{num(v.before)} ポイント</div>
      <Pop d={d}>
        <div style={{ fontSize: 38, color: BAD, marginTop: 6 }}>電子図書券 {v.tickets} 枚に 交換</div>
        <div style={{ fontSize: 72, color: BAD, lineHeight: 1.25 }}>残り {num(v.hanako_points)}</div>
      </Pop>
    </div>
  </div>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Row gap={56}>
        <Actor icon="🦹" name="知らない人" size={170} />
        <Title size={80} color={C.fire}>→</Title>
        <MyPage v={EX.attack} d={at(0.36)} />
      </Row>
      <Pop d={at(0.68)}><Title size={54}>花子さんの パスワードは <span style={{ color: C.red }}>漏れていない</span></Title></Pop>
      <Title size={28} color={C.dim}>手元のテスト用アプリの記録（お店も サービスも 人も 架空。通信は していない）</Title>
    </Center>
  );
};
const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={50}>
        <Pop d={at(0.14)}>
          <div style={{ ...paper, width: 800 }}>
            <div style={{ background: '#6a4bb0', color: '#fff', fontSize: 34, padding: '14px 20px' }}>① 💬 ともだちネット　新規登録</div>
            <div style={{ padding: '30px 36px 40px', textAlign: 'left' }}>
              <div style={{ fontSize: 30, color: '#777' }}>メールアドレス</div>
              <div style={{ border: '3px solid #bbb', borderRadius: 12, padding: '14px 20px', fontSize: 42, marginTop: 8 }}>{EX.attack.who.email}</div>
              <div style={{ fontSize: 32, color: BAD, marginTop: 18 }}>↑ 花子さんの アドレスを 書いた</div>
            </div>
          </div>
        </Pop>
        <Pop d={at(0.62)}>
          <div style={{ ...paper, width: 760 }}>
            <div style={{ background: '#2b5d8a', color: '#fff', fontSize: 34, padding: '14px 20px' }}>② 🐻‍❄️ しろくま書店　ログイン</div>
            <div style={{ padding: '58px 36px 64px' }}>
              <div style={{ background: '#6a4bb0', color: '#fff', borderRadius: 16, fontSize: 38, padding: '26px 0' }}>💬 ともだちネットで ログイン</div>
              <div style={{ fontSize: 32, color: BAD, marginTop: 24 }}>↑ 押した</div>
            </div>
          </div>
        </Pop>
      </Row>
      <Pop d={at(0.8)}><Sticker>CWE-287</Sticker></Pop>
    </Center>
  );
};

/** 写真屋さんの名札 */
const Badge: React.FC<{ note: string; bad?: boolean; d?: number; size?: number }> = ({ note, bad, d = 0, size = 1 }) => (
  <div style={{ ...paper, width: 460 * size, border: `${8 * size}px solid #d9a441` }}>
    <div style={{ background: '#d9a441', fontSize: 28 * size, padding: `${8 * size}px 0` }}>📷 駅前の 写真屋</div>
    <div style={{ fontSize: 92 * size, lineHeight: 1.5 }}>花子</div>
    <Pop d={d}><div style={{ fontSize: 28 * size, color: bad ? BAD : '#1c7c3a', paddingBottom: 14 * size }}>{note}</div></Pop>
  </div>
);
const St1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={70}>
        <Actor icon="👩" name="花子さん" size={140} />
        <Pop d={at(0.44)}><Badge note="本人と 確認済み" /></Pop>
        <Pop d={at(0.66)}><Title size={80} color={C.fire}>→</Title></Pop>
        <Pop d={at(0.1)}><Card color={C.gold} style={{ textAlign: 'center', width: 520, boxSizing: 'border-box' }}><Title size={42} color={C.gold}>🏨 旅館</Title><div style={{ fontSize: 130, lineHeight: 1.4 }}>🧳</div><Title size={36}>預かった 荷物</Title></Card></Pop>
      </Row>
      <Pop d={at(0.62)}><Title size={52}>名札を 見せれば <span style={{ color: C.gold }}>荷物を 返す</span></Title></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={70}>
        <Actor icon="🦹" name="知らない人" size={140} />
        <Pop d={at(0.14)}><Badge note="本人かどうかは 未確認" bad d={at(0.42)} size={1.15} /></Pop>
        <Pop d={at(0.76)}><Title size={80} color={C.red}>→</Title></Pop>
        <Pop d={at(0.76)}><Card color={C.red} style={{ textAlign: 'center', width: 520, boxSizing: 'border-box' }}><Title size={42} color={C.red}>🏨 旅館</Title><div style={{ fontSize: 130, lineHeight: 1.4 }}>🧳</div><Title size={36}>渡してしまった</Title></Card></Pop>
      </Row>
      <Pop d={at(0.68)}><Title size={54}>名前だけ 見て、<span style={{ color: C.red }}>隅の 字を 読まなかった</span></Title></Pop>
    </Center>
  );
};
const MapScene = () => {
  const at = useAt();
  const line = (a: string, b: string, d: number) => (
    <Pop d={d}><Row gap={40}><Card style={{ width: 560, boxSizing: 'border-box', textAlign: 'center' }}><Title size={48}>{a}</Title></Card><Title size={60} color={C.fire}>＝</Title><Card color={C.gold} style={{ width: 960, boxSizing: 'border-box', textAlign: 'center' }}><Title size={48}>{b}</Title></Card></Row></Pop>
  );
  return (
    <Center gap={32}>
      {line('🏨 旅館', '🐻‍❄️ お店', at(0.02))}
      {line('📛 名札', '💬 別のサービスから 届く プロフィール', at(0.14))}
      <Pop d={at(0.42)}><Title size={50}>本人かどうかを きちんと 確かめない</Title></Pop>
      <Pop d={at(0.72)}><Title size={70} color={C.red}>CWE-287</Title></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <CodePanel snippet={K.CODE} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.26) }]} fontSize={38} width={1760} />
      <Pop d={at(0.62)}><Title size={54}>アドレスが 同じ <span style={{ color: C.fire }}>→</span> <span style={{ color: C.red }}>同じ人だと 思う</span></Title></Pop>
    </Center>
  );
};
const Fix = () => {
  const at = useAt();
  return <Center><CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [8, 9], at: at(0.12) }, { lines: [5], at: at(0.52) }]} fontSize={38} width={1760} /></Center>;
};

/** 外のサービスから届いた中身（記録の who） */
const Profile: React.FC<{ who: Who; d: number; size?: number; color?: string }> = ({ who, d, size = 44, color = C.fire }) => (
  <Card color={color} style={{ width: 1240, boxSizing: 'border-box' }}>
    <Label>お店に 届いた 中身（記録）</Label>
    {([['service', who.service], ['id', String(who.id)], ['email', who.email]] as const).map(([k, v]) => <div key={k} style={{ lineHeight: 1.6 }}><Mono size={size} color={C.dim}>{k.padEnd(16)}</Mono><Mono size={size}>{v}</Mono></div>)}
    <Pop d={d} style={{ transformOrigin: 'left', lineHeight: 1.6 }}><Mono size={size} color={C.gold}>{'email_verified'.padEnd(16)}</Mono><Mono size={size} color={who.email_verified ? GREEN : C.red}>{py(who.email_verified)}</Mono></Pop>
  </Card>
);
const ProfileScene = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Row gap={40}>
        <Title size={46}>🦹 登録した</Title>
        <Pop d={at(0.34)}><Title size={46} color={C.dim}>📧 確認メールは 👩 花子さんに 届く</Title></Pop>
        <Pop d={at(0.54)}><Title size={46} color={C.red}>開けない</Title></Pop>
      </Row>
      <Pop d={at(0.1)}><Profile who={EX.attack.who} d={at(0.68)} /></Pop>
      <Pop d={at(0.76)}><Title size={50}>email_verified ＝ 「持ち主だと 確認済みか」 → <span style={{ color: C.red }}>いいえ</span></Title></Pop>
    </Center>
  );
};
const Attack = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={44}>🦹 「ともだちネットで ログイン」を 押した（記録）</Title>
      <Pop d={at(0.06)}><MyPage v={EX.attack} d={at(0.52)} width={1000} /></Pop>
    </Center>
  );
};
const Why = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Row gap={40}>
        <Card color={C.fire} style={{ width: 760, boxSizing: 'border-box', textAlign: 'center' }}><Label>届いていた</Label><Mono size={46} color={C.gold}>email_verified: {py(EX.attack.who.email_verified)}</Mono></Card>
        <Pop d={at(0.22)}><Card color={C.red} style={{ width: 760, boxSizing: 'border-box', textAlign: 'center' }}><Label>お店が 見たのは</Label><Mono size={46}>email</Mono><span style={{ fontFamily: sans, fontWeight: 900, fontSize: 42, color: C.red }}>　だけ</span></Card></Pop>
      </Row>
      <Pop d={at(0.46)}><Title size={56}>✍️ メールアドレスは だれでも 書ける</Title></Pop>
      <Pop d={at(0.7)}><Title size={64} color={C.red}>書ける ≠ 本人の 証拠</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={48}>
      <Title size={60} color={C.gold}>CVE-2026-41574（2026 年 5 月 公表）</Title>
      <Pop d={at(0.24)}><Card color={C.fire} style={wide}><Label>アプリに ログイン機能などを 付ける、開発者向けの サービス</Label><Title size={96}>Nhost</Title></Card></Pop>
      <Pop d={at(0.5)}><Title size={50}>「Discord で ログイン」なども 付けられる</Title></Pop>
    </Center>
  );
};
const Cause = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Card style={wide}><Label>Discord が 返す 中身（確認済みか どうかも 入っている）</Label><Mono size={48}>email, <span style={{ color: C.gold }}>verified</span></Mono></Card>
      <Pop d={at(0.42)}><Card color={C.red} style={wide}><Label color={C.red}>Nhost（0.49.1 より前）</Label><Title size={52}><span style={{ color: C.gold }}>verified</span> を 読まずに 捨てる</Title></Card></Pop>
      <Pop d={at(0.7)}><Title size={60} color={C.red}>アドレスが ある → 「確認済み」</Title></Pop>
      <Pop d={at(0.76)}><Title size={28} color={C.dim}>悪用されたという 発表は 見つかっていない（2026 年 12 月 26 日 時点）</Title></Pop>
    </Center>
  );
};
const Cvss = () => <CvssCard score="9.8" sev="Critical" at={useAt()} chips={[['AV:N', 'ネットから 届く'], ['PR:N', '権限が いらない'], ['UI:N', '相手の 操作も いらない']]} />;

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Row gap={70}>
        <Badge note="本人かどうかは 未確認" bad size={1.15} />
        <Pop d={at(0.2)}><Actor icon="🔎" name="隅まで 読む" size={140} /></Pop>
        <Pop d={at(0.6)}><Card color={GREEN} style={{ textAlign: 'center', width: 520, boxSizing: 'border-box' }}><Title size={42} color={GREEN}>🏨 旅館</Title><div style={{ fontSize: 130, lineHeight: 1.4, whiteSpace: 'nowrap' }}>🔒🧳</div><Title size={36}>渡さない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const FixRec = () => {
  const at = useAt();
  const w = { width: 780, height: 500, boxSizing: 'border-box' as const, textAlign: 'center' as const };
  return (
    <Center>
      <Row gap={56}>
        <Pop d={at(0.04)}>
          <Card color={GREEN} style={w}>
            <Label>🦹 知らない人（記録）</Label>
            <Mono size={36} color={C.dim}>email_verified: {py(SO.attack.who.email_verified)}</Mono>
            <Pop d={at(0.16)}><Title size={84} color={GREEN}>{SO.attack.member === null ? '断られた' : '入れた'}</Title></Pop>
            <div style={{ height: 24 }} />
            <Pop d={at(0.32)}><Title size={40}>花子さんの ポイント</Title><Title size={84}>{num(SO.attack.hanako_points)}</Title></Pop>
          </Card>
        </Pop>
        <Pop d={at(0.54)}>
          <Card color={C.gold} style={w}>
            <Label>👩 花子さん 本人（記録）</Label>
            <Mono size={36} color={C.dim}>email_verified: {py(SO.hanako.who.email_verified)}</Mono>
            <Pop d={at(0.78)}><Title size={84} color={GREEN}>{SO.hanako.member === '花子' ? '入れた' : '入れない'}</Title></Pop>
            <div style={{ height: 24 }} />
            <Pop d={at(0.82)}><Title size={40}>ポイント</Title><Title size={84}>{num(SO.hanako.points)}</Title></Pop>
          </Card>
        </Pop>
      </Row>
    </Center>
  );
};
const Layers = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop d={at(0.14)}><Card color={GREEN} style={wide}><Title size={50}>🔑 もう 会員が いる アドレスなら</Title><div style={{ height: 8 }} /><Title size={44} color={GREEN}>つなぐ 前に お店の パスワードも 聞く</Title></Card></Pop>
      <Pop d={at(0.62)}><Card color={GREEN} style={wide}><Title size={50}>📧 つないだら 本人に メールで 知らせる</Title></Card></Pop>
      <Pop d={at(0.72)}><Title size={34} color={C.dim}>「確認済み」が 正しいかは サービスしだい。だから もう一段</Title></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={54}>
      <Pop d={at(0.06)}><Title size={60}>アドレスを 書けた だけでは <span style={{ color: C.red }}>本人の 証拠に ならない</span></Title></Pop>
      <Pop d={at(0.48)}><Title size={64} color={GREEN}>「確認済み」を 読む</Title></Pop>
      <Pop d={at(0.68)}><Title size={64} color={C.gold}>人は サービスと 番号の 組で 覚える</Title></Pop>
    </Center>
  );
};
const Refs = () => <RefList at={useAt()} refs={[['CWE-287', '本人かどうかの 確かめ方が 足りない'], ['OWASP Top 10:2025 A07', '認証の不備'], ['ASVS V6.8.1', '別のサービスで なりすませない']]} />;

const Quiz = () => {
  const at = useAt();
  const w = { width: 700, height: 140, boxSizing: 'border-box' as const, textAlign: 'center' as const, padding: '14px 30px' };
  return (
    <Center gap={28}>
      <Row gap={40}><Sticker size={40}>QUIZ</Sticker><Title size={48}>花子さんは 守れる？</Title></Row>
      <Pop d={at(0.08)}><CodePanel snippet={K.HALF} steps={[{ lines: [], at: 0 }, { lines: [7, 8], at: at(0.12) }, { lines: [5], at: at(0.3) }]} fontSize={32} width={1560} /></Pop>
      <Row gap={40}>
        <Pop d={at(0.66)}><Card style={w}><Label>A</Label><Title size={44}>守れる</Title></Card></Pop>
        <Pop d={at(0.76)}><Card style={w}><Label>B</Label><Title size={44}>守れない</Title></Card></Pop>
      </Row>
    </Center>
  );
};
const AnswerScene = () => {
  const at = useAt();
  const v = HALF.number;
  const box = (icon: string, name: string, w: Who, color: string) => (
    <Card color={color} style={{ width: 720, boxSizing: 'border-box', textAlign: 'center' }}><Title size={44}>{icon} {name}</Title><div style={{ height: 14 }} /><Title size={42} color={C.dim}>{w.service}</Title><Title size={84} color={C.gold}>{w.id} 番</Title></Card>
  );
  return (
    <Center gap={36}>
      <Title size={64} color={GREEN}>B　守れない</Title>
      <Row gap={50}>
        <Pop d={at(0.14)}>{box('👩', '花子さん', v.hanako, GREEN)}</Pop>
        <Pop d={at(0.46)}>{box('🦹', '知らない人', v.who, C.red)}</Pop>
      </Row>
      <Pop d={at(0.7)}><Title size={60} color={C.red}>{v.member}さんの ページが 開いた（記録）</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="旅館と、名札" />,
  st1: St1,
  st2: St2,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab95_social_login" />,
  code: Code,
  profile: ProfileScene,
  attack: Attack,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事例" />,
  cve: Cve,
  cause: Cause,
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
  outro: () => <OutroCard lab="lab95_social_login" at={useAt()} />,
};
