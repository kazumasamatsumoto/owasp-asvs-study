import { interpolate, useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab69.json';

const EX = REC.exercise;
const SO = REC.solution;
type Rec = { cookie: string; code: number; body: string };

const Row: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 36 }) => <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap }}>{children}</div>;

/** 長い番号は、頭と終わりだけ見せる */
const short = (v: string) => (v.length > 20 ? `${v.slice(0, 8)}…${v.slice(-4)}` : v);
const value = (cookie: string) => short(cookie.split('=').slice(1).join('='));

/** ブラウザが送る Cookie の 1 行 */
const Cookie: React.FC<{ cookie: string; size?: number; color?: string }> = ({ cookie, size = 44, color = C.gold }) =>
  cookie ? (
    <><Mono size={size} color={C.dim}>remember=</Mono><Mono size={size} color={color}>{value(cookie)}</Mono></>
  ) : (
    <span style={{ fontFamily: sans, fontWeight: 900, fontSize: size, color: C.dim }}>Cookie なし</span>
  );

/** 1 件の記録：何をしたか・送った Cookie → 番号と返事 */
const Line1: React.FC<{ what: string; r: Rec; d: number; color: string; valueColor?: string }> = ({ what, r, d, color, valueColor }) => (
  <Pop d={d}>
    <Card color={color} style={{ width: 1740, boxSizing: 'border-box', padding: '18px 36px', display: 'flex', alignItems: 'center', gap: 30 }}>
      <div style={{ width: 740, flexShrink: 0 }}>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 34, color: C.text, marginBottom: 6 }}>{what}</div>
        <Cookie cookie={r.cookie} size={40} color={valueColor} />
      </div>
      <Mono size={56} color={color}>{r.code}</Mono>
      <div style={{ flex: 1, fontFamily: sans, fontWeight: 900, fontSize: 38, lineHeight: 1.35, color }}>{r.body.split('　').map((t) => <div key={t}>{t}</div>)}</div>
    </Card>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const changed = f >= at(0.2);
  return (
    <Center gap={44}>
      <Pop><Title size={50}>🍪 Cookie を 書き換える（記録）</Title></Pop>
      <Pop>
        <div style={{ background: '#0a0a0e', border: `3px solid ${changed ? C.red : C.line}`, borderRadius: 16, padding: '24px 48px' }}>
          <Mono size={72} color={C.dim}>remember=</Mono><Mono size={72} color={changed ? C.red : C.gold}>{changed ? value(EX.hanako.cookie) : value(EX.own.cookie)}</Mono>
        </div>
      </Pop>
      <Pop d={at(0.36)}><Title size={46} color={C.dim}>パスワードは 入れていない</Title></Pop>
      <Pop d={at(0.6)}>
        <Card color={C.red} style={{ display: 'flex', alignItems: 'center', gap: 50, padding: '28px 60px' }}>
          <Mono size={90} color={C.red}>{EX.hanako.code}</Mono>
          <Title size={56} color={C.red}>{EX.hanako.body}</Title>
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
        <Pop d={at(0.02)}><Card color={C.gold} style={{ width: 720, textAlign: 'center' }}><Label>💻 自分のブラウザ</Label><Title size={64} color={C.gold}>🍪 Cookie</Title><Pop d={at(0.32)}><Title size={42}>✏️ 自分で 書き換えられる</Title></Pop></Card></Pop>
        <Arrow d={at(0.6)} />
        <Pop d={at(0.62)}><Card color={C.red} style={{ width: 620, textAlign: 'center' }}><Label>🏪 お店のサーバー</Label><Title size={52} color={C.red}>中身を そのまま<br />信じる</Title></Card></Pop>
      </Row>
      <Pop d={at(0.8)}><Sticker>CWE-565</Sticker></Pop>
    </Center>
  );
};

/** 預かり所の札。鉛筆の字は灰色、書き直した字は赤 */
const Tag: React.FC<{ name: string; erased?: string; eraseAt?: number; writeAt?: number; size?: number; color?: string }> = ({ name, erased, eraseAt = 0, writeAt = 0, size = 110, color = '#57534e' }) => {
  const f = useCurrentFrame();
  const gone = erased ? interpolate(f, [eraseAt, eraseAt + 10], [1, 0.12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;
  const shown = erased ? interpolate(f, [writeAt, writeAt + 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 1;
  return (
    <div style={{ position: 'relative', width: 460, height: 250, background: '#f5deb3', borderRadius: '24px 24px 24px 24px', boxShadow: '0 18px 40px #0009', fontFamily: sans, fontWeight: 900, fontSize: size }}>
      <div style={{ position: 'absolute', top: 18, left: 212, width: 36, height: 36, borderRadius: 18, background: C.bg }} />
      {erased && <div style={{ position: 'absolute', inset: '50px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#57534e', opacity: gone }}>{erased}</div>}
      <div style={{ position: 'absolute', inset: '50px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: erased ? '#dc2626' : color, opacity: shown }}>{name}</div>
    </div>
  );
};

const St1 = () => {
  const at = useAt();
  return (
    <Center gap={56}>
      <Row gap={50}>
        <Pop d={0}><Title size={44} color={C.dim}>初めての日</Title></Pop>
        <Actor icon="🪪" name="身分証" d={at(0.1)} size={120} />
        <Arrow d={at(0.3)} />
        <Actor icon="🏷️" name="札をもらう" d={at(0.32)} size={120} />
      </Row>
      <Row gap={50}>
        <Pop d={at(0.48)}><Title size={44} color={C.dim}>次から</Title></Pop>
        <Actor icon="🏷️" name="札を見せる" d={at(0.56)} size={120} />
        <Arrow d={at(0.76)} />
        <Actor icon="🧳" name="荷物が出てくる" d={at(0.78)} size={120} />
      </Row>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={90}>
        <Pop d={at(0.08)}><Tag name="太郎" /></Pop>
        <Arrow d={at(0.64)} />
        <Actor icon="🏠" name="太郎さんの家" d={at(0.66)} />
      </Row>
      <Pop d={at(0.32)}><Title size={50}>✏️ 鉛筆で 名前だけ</Title></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={60}>
        <Pop><Tag name="花子" erased="太郎" eraseAt={at(0.06)} writeAt={at(0.24)} /></Pop>
        <Arrow d={at(0.42)} />
        <Actor icon="👷" name="係" d={at(0.42)} />
        <Arrow d={at(0.66)} />
        <Actor icon="🧳" name="花子さんの荷物" d={at(0.68)} />
      </Row>
      <Pop d={at(0.5)}><Title size={50} color={C.red}>係は 札の名前だけを 見ている</Title></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🏷️ 札', 'Cookie', '持ち主の手元（ブラウザ）に 置かれる'],
    ['🪪 身分証', 'パスワード', '最初の 1 回だけ 確かめる'],
    ['🧳 荷物', 'マイページ', '本人にだけ 見せるもの'],
  ];
  return (
    <Center gap={26}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.32, 0.62][i])}>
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

const CookieScene = () => {
  const at = useAt();
  const [head, ...rest] = EX.set_cookie.split('; ');
  return (
    <Center gap={50}>
      <Pop><Title size={50}>ログインした太郎さんに 渡るもの（記録）</Title></Pop>
      <Pop d={at(0.04)}>
        <div style={{ background: '#0a0a0e', border: `3px solid ${C.line}`, borderRadius: 16, padding: '26px 44px', lineHeight: 1.7 }}>
          <div><Mono size={50} color={C.fn}>Set-Cookie: </Mono><Mono size={50} color={C.dim}>{head.split('=')[0]}=</Mono><Mono size={50} color={C.gold}>{head.split('=')[1]}</Mono><Mono size={50} color={C.dim}>;</Mono></div>
          <div><Mono size={38} color={C.dim}>{`  ${rest.join('; ')}`}</Mono></div>
        </div>
      </Pop>
      <Row gap={40}>
        <Pop d={at(0.36)}><Card style={{ width: 760, boxSizing: 'border-box', textAlign: 'center' }}><Title size={42}>🔑 次から パスワードを省く</Title></Card></Pop>
        <Pop d={at(0.72)}><Card color={C.gold} style={{ width: 760, boxSizing: 'border-box', textAlign: 'center' }}><Title size={42} color={C.gold}>中身は 名前そのまま</Title></Card></Pop>
      </Row>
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
const Code = code(K.CODE, 34, [[7, 8], 0.16], [[13, 14], 0.4], [[17], 0.68]);
const Fix = code(K.FIX, 32, [[9], 0.16], [[10], 0.44], [[16, 17], 0.62]);

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50}>直す前（記録）</Title></Pop>
      <Line1 what="何も持っていない人" r={EX.none} d={at(0.14)} color={GREEN} />
      <Line1 what="もらった Cookie のまま" r={EX.own} d={at(0.46)} color={GREEN} />
      <Pop d={at(0.82)}><Title size={48} color={GREEN}>ここまでは 正しい</Title></Pop>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={50} color={C.red}>直す前 × 名前を書き換え（記録）</Title></Pop>
      <Line1 what="もらった Cookie のまま" r={EX.own} d={0} color={C.dim} />
      <Line1 what="✏️ 名前を hanako に書き換え" r={EX.hanako} d={at(0.08)} color={C.red} valueColor={C.red} />
      <Pop d={at(0.66)}><Title size={50} color={C.red}>名前さえ分かれば だれにでもなれる</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={38}>
      <Pop><Mono size={64} color={C.gold}>CVE-2026-0257</Mono></Pop>
      <Row gap={50}>
        <Actor icon="💻" name="社外" d={at(0.44)} size={120} />
        <Arrow d={at(0.5)} />
        <Pop d={at(0.18)}><Card color={C.fire} style={{ width: 620, textAlign: 'center' }}><Title size={60}>PAN-OS</Title><Title size={36} color={C.dim}>GlobalProtect（VPN の入り口）</Title></Card></Pop>
        <Arrow d={at(0.7)} />
        <Actor icon="🏢" name="会社の中" d={at(0.7)} size={120} />
      </Row>
      <Pop d={at(0.04)}><Title size={42} color={C.fn}>2026 年 5 月 公表</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop d={at(0.02)}><Card color={C.gold} style={{ width: 1640, boxSizing: 'border-box', textAlign: 'center' }}><Label>影響する設定</Label><Title size={50} color={C.gold}>🍪 前にログインした人の 確認を省く Cookie</Title></Card></Pop>
      <Arrow d={at(0.5)} down />
      <Pop d={at(0.52)}><Card color={C.red} style={{ width: 1640, boxSizing: 'border-box', textAlign: 'center' }}><Label>起きること</Label><Title size={50} color={C.red}>認証を通らずに VPN につながれる おそれ</Title></Card></Pop>
      <Pop d={at(0.56)}><Title size={32} color={C.dim}>NVD と開発元の説明より。証明書の設定にも条件あり。くわしい攻撃方法は 書かれていない</Title></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard source="CVSS 3.1（NVD）" score="9.1" sev="Critical" at={at} chips={[['PR:N', 'ログインが 要らない'], ['CISA KEV', '悪用を 確認'], ['対策', '修正版へ 更新']]} />;
};

/** お店の台帳（番号 → 名前） */
const Ledger: React.FC<{ d: number; size?: number }> = ({ d, size = 40 }) => (
  <Pop d={d}>
    <Card color={GREEN} style={{ width: 760, boxSizing: 'border-box' }}>
      <Label>📒 お店の台帳</Label>
      {SO.ledger.map((l) => <div key={l.token} style={{ whiteSpace: 'nowrap', lineHeight: 1.6 }}><Mono size={size} color={GREEN}>{short(l.token)}</Mono><Mono size={size} color={C.dim}> → </Mono><Mono size={size}>{l.user}</Mono></div>)}
    </Card>
  </Pop>
);

const St4 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Row gap={70}>
        <Pop d={at(0.04)}><Tag name={short(SO.ledger[0].token)} size={42} color="#166534" /></Pop>
        <Arrow d={at(0.32)} />
        <Ledger d={at(0.34)} />
      </Row>
      <Pop d={at(0.66)}><Title size={52} color={GREEN}>書き換えた札は 台帳に無い → わたさない</Title></Pop>
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Pop><Title size={50} color={GREEN}>直した後（記録）</Title></Pop>
      <Line1 what="✏️ 名前を書く" r={SO.hanako} d={at(0.16)} color={GREEN} valueColor={C.red} />
      <Line1 what="✏️ 番号の最後の 1 文字を変える" r={SO.one} d={at(0.4)} color={GREEN} valueColor={C.red} />
      <Line1 what="もらった Cookie のまま" r={SO.own} d={at(0.66)} color={GREEN} />
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['⏰ 番号に期限を付け、ログアウトで 台帳から消す', '台帳には 番号をハッシュにして置く', 0.03],
    ['🔏 中身を置くなら、署名を付ける', '読む前に 必ず確かめる', 0.5],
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
      <Pop d={at(0.08)}><Title size={62} color={C.red}>Cookie は お客さんの手元にある</Title></Pop>
      <Pop d={at(0.5)}><Title size={62} color={GREEN}>だれなのかは お店の台帳で決める</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-565', '確かめていない Cookie を 頼りにする'],
        ['OWASP A08:2025', 'ソフトウェアやデータの 完全性の失敗'],
        ['ASVS V7.2.3', '当てられない番号を 使う'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={32}>
      <div style={{ marginTop: -40 }}><Sticker>QUIZ</Sticker></div>
      <Pop d={at(0.08)}><Card style={{ textAlign: 'center' }}><Label>直す前のコードで 名前を Base64 にしてから渡す</Label><Mono size={50}>taro → </Mono><Mono size={50} color={C.gold}>{REC.base64[0].cookie.replace('remember=', '')}</Mono></Card></Pop>
      <Pop d={at(0.56)}><Title size={54}>これで 防げる？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.7)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>A</Label><Title size={50}>防げる</Title></Card></Pop>
        <Pop d={at(0.8)}><Card style={{ width: 600, height: 176, textAlign: 'center' }}><Label>B</Label><Title size={50}>防げない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const AnswerScene = () => {
  const at = useAt();
  const [t, h] = REC.base64;
  return (
    <Center gap={30}>
      <Title size={72} color={GREEN}>B　防げない</Title>
      <Pop d={at(0.12)}><Title size={42}>Base64 は 書き方を変えるだけ（鍵は 要らない）</Title></Pop>
      <Line1 what="もらった Cookie のまま" r={t} d={at(0.3)} color={GREEN} />
      <Line1 what="✏️ hanako を Base64 にして送る" r={h} d={at(0.6)} color={C.red} valueColor={C.red} />
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="荷物の預かり所" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab69_trusted_cookie" />,
  cookie: CookieScene,
  code: Code,
  normal: Normal,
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
  outro: () => <OutroCard lab="lab69_trusted_cookie" at={useAt()} />,
};
