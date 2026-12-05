import { interpolate, useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab35.json';

type Visit = { seen: string; framed: boolean; clicked: string; deleted: boolean };
type Btn = { label: string; action: string; x: number; y: number; w: number; h: number };
type Side = { origin: string; headers: Record<string, string>; button: Btn; attack: Visit; sameSite: Visit };
const EX = REC.exercise as Side;
const SO = REC.solution as Side;
const TRAP = REC.trap;
const host = (u: string) => u.replace('https://', '');

/**
 * 罠のページ（ブラウザの窓）。記録と同じ 1280×720 の座標を S 倍で描く。
 * frameOpacity: 重ねた枠の見え方（説明のために少し見せることがある。実際の罠は 0）
 * blocked: 枠に何も表示されない（直した後）
 */
const S = 0.78;
const TrapPage: React.FC<{ frameOpacity: number; blocked?: boolean; cursor?: number; pressed?: boolean; labels?: boolean }> = ({ frameOpacity, blocked, cursor = 1, pressed, labels }) => {
  const b = EX.button;
  const W = 1280 * S;
  const H = 720 * S;
  const bx = b.x * S;
  const by = b.y * S;
  const bw = b.w * S;
  const bh = b.h * S;
  return (
    <div style={{ width: W, borderRadius: 18, overflow: 'hidden', border: `3px solid ${C.line}`, boxShadow: '0 24px 60px #0008' }}>
      <div style={{ background: '#22222e', padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ display: 'flex', gap: 8 }}>{['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}</div>
        <div style={{ flex: 1, background: '#0d0d12', borderRadius: 10, padding: '4px 16px' }}><Mono size={24} color={C.dim}>{TRAP}</Mono></div>
      </div>
      <div style={{ position: 'relative', width: W, height: H, background: '#fff7e0' }}>
        {/* 下：罠のページ（見える） */}
        <div style={{ position: 'absolute', left: 0, top: 60, width: W, textAlign: 'center' }}>
          <div style={{ fontSize: 80 }}>🎁</div>
          <div style={{ fontFamily: 'sans-serif', fontWeight: 900, fontSize: 52, color: '#b45309' }}>おめでとうございます！</div>
          <div style={{ fontFamily: 'sans-serif', fontWeight: 700, fontSize: 30, color: '#78350f', marginTop: 8 }}>下のボタンで 景品を受け取れます</div>
        </div>
        <div style={{ position: 'absolute', left: bx, top: by, width: bw, height: bh, background: '#f59e0b', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', fontWeight: 900, fontSize: 26, color: '#fff' }}>景品を受け取る</div>
        {/* 上：透明な枠（本物の設定画面） */}
        <div style={{ position: 'absolute', inset: 0, opacity: frameOpacity, background: blocked ? 'transparent' : '#f4f6fb', border: labels ? `4px dashed ${C.red}` : 'none' }}>
          {!blocked && (
            <>
              <div style={{ background: '#1e3a8a', padding: '14px 24px', fontFamily: 'sans-serif', fontWeight: 900, fontSize: 30, color: '#fff' }}>{`📝 ${host(EX.origin)} ・ 設定（alice でログイン中）`}</div>
              <div style={{ position: 'absolute', left: 60, top: 140, fontFamily: 'sans-serif', fontWeight: 700, fontSize: 30, color: '#334155' }}>表示名：alice ／ テーマ：ライト</div>
              <div style={{ position: 'absolute', left: bx, top: by, width: bw, height: bh, background: '#dc2626', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', fontWeight: 900, fontSize: 26, color: '#fff' }}>{b.label}</div>
            </>
          )}
        </div>
        {/* マウスの矢印 */}
        <div style={{ position: 'absolute', left: bx + bw / 2 + 120 * (1 - cursor), top: by + bh / 2 + 120 * (1 - cursor), fontSize: 60, transform: `scale(${pressed ? 0.8 : 1})` }}>👆</div>
      </div>
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const cursor = interpolate(f, [at(0.05), at(0.3)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Center row gap={50}>
      <Pop><TrapPage frameOpacity={0} cursor={cursor} pressed={f > at(0.32)} /></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.45), 14, 14)}px)` }}>
        <Pop d={at(0.4)}>
          <Card color={C.red} style={{ width: 600, textAlign: 'center' }}>
            <Label>{`見えていた：${EX.attack.seen}`}</Label>
            <Title size={44}>押されたのは</Title>
            <Title size={56} color={C.red}>{EX.attack.clicked}</Title>
            <div style={{ marginTop: 16 }}><Title size={40} color={C.red}>{EX.attack.deleted ? '👩 alice：削除された' : '残っている'}</Title></div>
            <div style={{ marginTop: 10 }}><Mono size={24} color={C.dim}>直す前のアプリ・記録</Mono></div>
          </Card>
        </Pop>
      </div>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={120}>クリックジャッキング</Title>
      <Pop d={at(0.15)}><Title size={52} color={C.dim}>透明に重ねた本物の画面の 別のボタンを押させる</Title></Pop>
      <Pop d={at(0.5)}><Sticker>CWE-1021</Sticker></Pop>
    </Center>
  );
};

/** くじ引きの紙と、透明なシートの解約届 */
const Papers: React.FC<{ sheet: number; sheetOpacity: number; stamp?: number; reveal?: boolean }> = ({ sheet, sheetOpacity, stamp = 0, reveal }) => (
  <div style={{ position: 'relative', width: 900, height: 560 }}>
    <div style={{ position: 'absolute', inset: 0, background: '#fff7e0', borderRadius: 20, padding: 40, textAlign: 'center' }}>
      <div style={{ fontSize: 80 }}>🎯</div>
      <div style={{ fontFamily: 'sans-serif', fontWeight: 900, fontSize: 52, color: '#b45309' }}>くじ引き</div>
      <div style={{ fontFamily: 'sans-serif', fontWeight: 700, fontSize: 34, color: '#78350f', marginTop: 12 }}>ここに はんこを押すと 景品！</div>
      <div style={{ position: 'absolute', left: 350, top: 330, width: 200, height: 160, border: '5px dashed #b45309', borderRadius: 16, boxSizing: 'border-box' }} />
    </div>
    <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - sheet) * -700}px)`, opacity: sheet ? 1 : 0 }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 20, border: `4px solid ${C.fn}`, background: `rgba(200,230,255,${0.08 + sheetOpacity * 0.6})`, padding: 40, textAlign: 'center' }}>
        <div style={{ opacity: sheetOpacity, position: 'absolute', left: 30, top: 300, width: 300, textAlign: 'left' }}>
          <div style={{ fontFamily: 'sans-serif', fontWeight: 900, fontSize: 60, color: '#1e3a8a' }}>解約届</div>
          <div style={{ fontFamily: 'sans-serif', fontWeight: 700, fontSize: 26, color: '#1e3a8a', marginTop: 8 }}>アカウントを 解約します</div>
        </div>
        <div style={{ opacity: sheetOpacity, position: 'absolute', left: 575, top: 390, fontFamily: 'sans-serif', fontWeight: 700, fontSize: 30, color: '#1e3a8a' }}>← 本人の印</div>
        <div style={{ position: 'absolute', left: 350, top: 330, width: 200, height: 160, boxSizing: 'border-box', border: `5px solid rgba(30,58,138,${sheetOpacity})`, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {stamp > 0 && <div style={{ width: 120, height: 120, borderRadius: 60, border: '8px solid #dc2626', color: '#dc2626', fontFamily: 'sans-serif', fontWeight: 900, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${stamp})`, opacity: reveal ? 1 : 0.9 }}>印</div>}
        </div>
      </div>
    </div>
  </div>
);

const St1 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop><Papers sheet={0} sheetOpacity={0} /></Pop>
      <Pop d={at(0.4)}><Card color={C.gold} style={{ width: 520, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🙂</div><Title size={42}>見えているのは</Title><Title size={42} color={C.gold}>景品の紙だけ</Title></Card></Pop>
    </Center>
  );
};

const St2 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const sheet = interpolate(f, [at(0.1), at(0.35)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Center row gap={60}>
      <Papers sheet={sheet} sheetOpacity={0.55} />
      <Pop d={at(0.5)}><Card color={C.fn} style={{ width: 520, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🫥</div><Title size={42}>透明なシートの</Title><Title size={42} color={C.fn}>解約届が上に</Title><div style={{ marginTop: 10 }}><Mono size={26} color={C.dim}>（説明のため 少し見せています）</Mono></div></Card></Pop>
    </Center>
  );
};

const St3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const stamp = interpolate(f, [at(0.15), at(0.25)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const show = interpolate(f, [at(0.45), at(0.6)], [0.05, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Center row gap={60}>
      <Papers sheet={1} sheetOpacity={show} stamp={stamp} reveal={show > 0.5} />
      <Pop d={at(0.6)}><Card color={C.red} style={{ width: 520, textAlign: 'center' }}><div style={{ fontSize: 90 }}>😱</div><Title size={42}>はんこは</Title><Title size={42} color={C.red}>一番上の解約届に</Title></Card></Pop>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🫥 透明なシート', '透明にした枠', '<iframe style="opacity: 0">'],
    ['📄 解約届', 'ログイン中の本物の設定画面', host(EX.origin)],
    ['🎯 景品の紙', '罠のページ', host(TRAP)],
  ];
  return (
    <Center gap={24}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at(0.05 + i * 0.25)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 520, padding: '12px 28px' }}><Title size={40}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '8px 28px' }}>
              <Title size={42}>{b}</Title>
              <div style={{ textAlign: 'center' }}><Mono size={30} color={C.gold}>{c}</Mono></div>
            </Card>
          </div>
        </Pop>
      ))}
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop>
        <Card color={C.fire} style={{ width: 760, textAlign: 'center' }}>
          <div style={{ fontSize: 100 }}>👆</div>
          <Title size={44}>クリックは</Title>
          <Title size={44} color={C.fire}>一番上の物に届く</Title>
          <div style={{ marginTop: 12 }}><Mono size={30} color={C.dim}>opacity: 0 でも同じ</Mono></div>
        </Card>
      </Pop>
      <Pop d={at(0.45)}>
        <Card color={C.fire} style={{ width: 760, textAlign: 'center' }}>
          <div style={{ fontSize: 100 }}>🍪</div>
          <Title size={44}>枠の中の画面にも</Title>
          <Title size={44} color={C.fire}>ログイン中の Cookie</Title>
          <div style={{ marginTop: 12 }}><Mono size={28} color={C.dim}>SameSite=None なら 本人として操作</Mono></div>
        </Card>
      </Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [16], at: at(0.12) }, { lines: [14, 15], at: at(0.45) }]} fontSize={30} width={1860} />
    </Center>
  );
};

const Trap = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const op = interpolate(f, [at(0.5), at(0.8)], [0.6, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <Center row gap={40}>
      <Pop><TrapPage frameOpacity={op} labels /></Pop>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <Pop d={at(0.1)}><Card color={C.red} style={{ width: 640 }}><Label>上（透明にする枠）</Label><Mono size={30} color={C.gold}>{`${host(EX.origin)} の設定画面`}</Mono></Card></Pop>
        <Pop d={at(0.25)}><Card color={C.gold} style={{ width: 640 }}><Label>下（見えるボタン）</Label><Mono size={30} color={C.gold}>{`${host(TRAP)} の 景品を受け取る`}</Mono></Card></Pop>
        <Pop d={at(0.55)}><Card style={{ width: 640 }}><Title size={34}>🧪 動かすのは手元の</Title><Title size={34}>ブラウザのまね（browser.py）</Title></Card></Pop>
      </div>
    </Center>
  );
};

/** 記録の 1 行 */
const Row: React.FC<{ k: string; v: string; bad?: boolean; good?: boolean; d: number }> = ({ k, v, bad, good, d }) => (
  <Pop d={d}>
    <Card color={bad ? C.red : good ? GREEN : C.line} style={{ width: 1400, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 36px' }}>
      <Title size={40}>{k}</Title>
      <Title size={44} color={bad ? C.red : good ? GREEN : C.gold}>{v}</Title>
    </Card>
  </Pop>
);

const Records: React.FC<{ side: Side; label: string; at: (x: number) => number }> = ({ side, label, at }) => {
  const r = side.attack;
  return (
    <Center gap={22}>
      <Pop><Label>{label}</Label></Pop>
      <Row k="👀 見えていたボタン" v={r.seen} d={at(0.05)} />
      <Row k="🖼️ 枠に設定画面が表示された" v={r.framed ? 'はい' : 'いいえ（何も出ない）'} bad={r.framed} good={!r.framed} d={at(0.2)} />
      <Row k="👆 実際に押された物" v={r.clicked} bad={r.deleted} good={!r.deleted} d={at(0.35)} />
      <Row k="👩 alice のアカウント" v={r.deleted ? '削除された' : '残っている'} bad={r.deleted} good={!r.deleted} d={at(0.5)} />
    </Center>
  );
};

const Step = () => {
  const at = useAt();
  return <Records side={EX} label={`${host(TRAP)} の罠で「景品を受け取る」を押した（直す前・記録）`} at={at} />;
};

const Impact = () => {
  const at = useAt();
  const items: [string, string][] = [['🗑️', 'アカウント削除'], ['🌐', '全員に公開'], ['💸', '送金'], ['📷', 'カメラの許可']];
  return (
    <Center gap={50}>
      <div style={{ display: 'flex', gap: 30 }}>
        {items.map(([icon, t], i) => (
          <Pop key={t} d={at(0.05 + i * 0.12)}>
            <Card color={C.red} style={{ width: 380, textAlign: 'center' }}><div style={{ fontSize: 100 }}>{icon}</div><Title size={40}>{t}</Title></Card>
          </Pop>
        ))}
      </div>
      <Pop d={at(0.6)}><Title size={50} color={C.dim}>ボタン 1 つで済む操作なら 何でも狙われる</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2020-2105</Mono></Pop>
      <Pop d={at(0.12)}><Title size={120}>Jenkins</Title></Pop>
      <Pop d={at(0.3)}><Title size={44} color={C.dim}>開発の自動化に使うサーバー ・ 2020 年</Title></Pop>
      <Pop d={at(0.55)}><Card color={C.red} style={{ padding: '14px 36px' }}><Title size={40}>REST API の返事に 枠に入れさせないヘッダが無い</Title></Card></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card color={C.red} style={{ width: 500, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🎯</div><Title size={40}>罠のページで</Title><Title size={40}>API を枠に入れる</Title></Card></Pop>
      <Arrow d={at(0.2)} />
      <Pop d={at(0.25)}><Card color={C.red} style={{ width: 500, textAlign: 'center' }}><div style={{ fontSize: 100 }}>👀</div><Title size={40}>操作させて</Title><Title size={40}>中身を知る</Title></Card></Pop>
      <Arrow d={at(0.5)} />
      <Pop d={at(0.55)}><Card color={GREEN} style={{ width: 560, textAlign: 'center' }}><div style={{ fontSize: 100 }}>🩹</div><Title size={36}>2.219 ・ LTS 2.204.2</Title><Mono size={28} color={GREEN}>X-Frame-Options: deny</Mono></Card></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="5.4" sev="Medium" at={at} chips={[['AV:N', 'ネットワーク越し'], ['UI:R', '利用者の操作が要る'], ['C:L / I:L', '少し見る・変える']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop>
        <Card color={GREEN} style={{ width: 700, textAlign: 'center' }}>
          <div style={{ fontSize: 90 }}>📄</div>
          <Title size={44}>解約届</Title>
          <div style={{ marginTop: 12 }}><Mono size={30} color={GREEN}>※ 本社の机の上でしか使えない</Mono></div>
        </Card>
      </Pop>
      <Arrow d={at(0.35)} />
      <Pop d={at(0.4)}>
        <Card color={GREEN} style={{ width: 640, textAlign: 'center' }}>
          <div style={{ fontSize: 90 }}>🙅</div>
          <Title size={42}>受付</Title>
          <Title size={36} color={C.dim}>ほかの紙と重ねたものは</Title>
          <Title size={42} color={GREEN}>受け付けない</Title>
        </Card>
      </Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center gap={20}>
      <CodePanel snippet={K.FIX} steps={[{ lines: [3, 4, 5, 6, 7], at: at(0.1) }, { lines: [20], at: at(0.55) }]} fontSize={28} width={1860} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><div style={{ transform: 'scale(0.78)', margin: '-70px -110px' }}><TrapPage frameOpacity={1} blocked /></div></Pop>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Pop d={at(0.05)}><Label>直した後・同じ罠（記録）</Label></Pop>
        {[
          ['🖼️ 枠の表示', SO.attack.framed ? '表示された' : '何も出ない'],
          ['👆 押された物', SO.attack.clicked],
          ['👩 alice', SO.attack.deleted ? '削除された' : '残っている'],
        ].map(([k, v], i) => (
          <Pop key={k} d={at(0.15 + i * 0.15)}>
            <Card color={SO.attack.deleted ? C.red : GREEN} style={{ width: 860, padding: '14px 30px' }}>
              <Title size={34}>{k}</Title>
              <Title size={40} color={SO.attack.deleted ? C.red : GREEN}>{v}</Title>
            </Card>
          </Pop>
        ))}
      </div>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows = ['ヘッダは すべての返事に まとめてつける', 'Cookie は SameSite=Lax か Strict', '削除などの前に パスワードを聞き直す'];
  return (
    <Center gap={26}>
      <Pop><Label>あわせて</Label></Pop>
      {rows.map((t, i) => (
        <Pop key={t} d={at(0.1 + i * 0.2)}>
          <Card color={C.gold} style={{ width: 1500, textAlign: 'center', padding: '18px 30px' }}><Title size={44}>{t}</Title></Card>
        </Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={52} color={C.red}>透明な枠を重ねる → 見えているのと別のボタンを押させる</Title></Pop>
      <Pop d={at(0.45)}><Title size={60} color={GREEN}>枠に入れてよいページを ヘッダで決める</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-1021', '画面の重なりや枠を 正しく制限していない'],
        ['OWASP', 'Clickjacking Defense Cheat Sheet'],
        ['ASVS V3.4.6', 'すべての返事で frame-ancestors を使う'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Sticker>QUIZ</Sticker>
      <Pop><Title size={46}>直した後の設定画面を 同じサイトのページの枠に入れた</Title></Pop>
      <Pop d={at(0.12)}><Card color={C.gold} style={{ padding: '14px 36px' }}><Mono size={44} color={C.gold}>{`${host(SO.origin)} のページ → ${host(SO.origin)} の設定画面`}</Mono></Card></Pop>
      <Pop d={at(0.3)}><Title size={60}>表示される？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.45)}><Card style={{ width: 600, textAlign: 'center' }}><Label>A</Label><Title size={48}>される</Title></Card></Pop>
        <Pop d={at(0.5)}><Card style={{ width: 600, textAlign: 'center' }}><Label>B</Label><Title size={48}>されない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={90} color={GREEN}>{SO.sameSite.framed ? 'A' : 'B'}</Title>
      <Pop d={at(0.1)}><Label>直した後の記録（同じサイトのページの枠）</Label></Pop>
      <Pop d={at(0.15)}><Card color={C.gold} style={{ padding: '14px 36px' }}><Title size={44}>{`枠の表示：${SO.sameSite.framed ? '表示された' : '何も出ない'}`}</Title></Card></Pop>
      <Pop d={at(0.35)}><Mono size={40} color={C.gold}>{`frame-ancestors 'self' → 自分のサイトだけ許す`}</Mono></Pop>
      <Pop d={at(0.55)}><Title size={44} color={C.dim}>自分のサイトに罠を書き込まれない対策（XSS 対策）も大事</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="透明なシートで考える" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: Map,
  why: Why,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab35_clickjacking" />,
  code: Code,
  trap: Trap,
  step: Step,
  impact: Impact,
  ch3: () => <ChapterCard no="3" title="実際の脆弱性" />,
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
  outro: () => <OutroCard lab="lab35_clickjacking" at={useAt()} />,
};
