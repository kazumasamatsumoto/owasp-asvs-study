import { useCurrentFrame } from 'remotion';
import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab34.json';

type Reply = [number, Record<string, string>, string];
type Finding = { no: number; title: string; cwe: string; 影響: string; 起こりやすさ: string; 再現: [string, string, Record<string, string>]; 証拠: [string, string | number]; 対策: string; severity: string };
type Row = { no: number; reproduced: boolean; reply: Reply };
const FINDINGS = REC.findings as unknown as Finding[];
const EX = REC.exercise as unknown as Row[];
const SO = REC.solution as unknown as Row[];
const RN = REC.renumbered as unknown as { report_step: { send: [string, string, Record<string, string>]; reply: Reply; reproduced: boolean }; known_id: { send: [string, string, Record<string, string>]; reply: Reply } };
const byNo = (no: number) => FINDINGS.find((f) => f.no === no)!;
const rowOf = (rows: Row[], no: number) => rows.find((r) => r.no === no)!;

const sevColor = (s: string) => (s === '高' ? C.red : s === '中' ? C.fire : s === '低' ? C.gold : C.fn);
const Sev: React.FC<{ s: string; size?: number }> = ({ s, size = 36 }) => (
  <div style={{ width: size * 2.4, textAlign: 'center', background: sevColor(s), borderRadius: 10 }}><Title size={size} color="#111">{s}</Title></div>
);
const sendText = (send: [string, string, Record<string, string>]) => `${send[0]} → ${send[1]}?id=${send[2].id}`;

/** 指摘の一覧（報告書） */
const FindingList: React.FC<{ d?: number; step?: number; size?: number; width?: number; title?: string; marks?: Row[] }> = ({ d = 0, step = 0.12, size = 36, width = 1760, title = '指摘の一覧（報告書）', marks }) => (
  <Card style={{ width }}>
    <Label>{title}</Label>
    {REC.plan.map((no, i) => {
      const f = byNo(no);
      const r = marks ? rowOf(marks, no) : undefined;
      return (
        <Pop key={no} d={d + i * step}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, margin: '9px 0' }}>
            <div style={{ width: 90 }}><Mono size={size * 0.85} color={C.dim}>{`No.${no}`}</Mono></div>
            <Sev s={f.severity} size={size} />
            <div style={{ width: 230 }}><Mono size={size * 0.8} color={C.gold}>{f.cwe}</Mono></div>
            <div style={{ flex: 1, fontFamily: sans, fontWeight: 900, fontSize: size, color: C.text }}>{f.title}</div>
            {r && <div style={{ width: 230, textAlign: 'right' }}><Title size={size} color={r.reproduced ? C.red : GREEN}>{r.reproduced ? '再現した' : '再現しない'}</Title></div>}
          </div>
        </Pop>
      );
    })}
  </Card>
);

/** 送ったものと、返事（記録） */
const Exchange: React.FC<{ label: string; send: string; reply: Reply; show?: string; d: number; bad?: boolean; width?: number; size?: number; stack?: boolean }> = ({ label, send, reply, show, d, bad = true, width = 1760, size = 32, stack = false }) => (
  <Pop d={d}>
    <Card color={bad ? C.red : GREEN} style={{ width, padding: '14px 30px' }}>
      <Label>{label}</Label>
      <div style={{ display: 'flex', gap: 22, alignItems: 'center' }}>
        <Mono size={size} color={C.fire}>{send}</Mono>
        <Title size={34} color={C.fire}>→</Title>
        <Mono size={size * 0.95} color={C.dim}>{`${reply[0]}`}</Mono>
        {!stack && <div style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}><Mono size={size} color={bad ? C.red : GREEN}>{show ?? reply[2]}</Mono></div>}
      </div>
      {stack && <div style={{ marginTop: 8, whiteSpace: 'pre-wrap', wordBreak: 'break-all', fontFamily: mono, fontWeight: 800, fontSize: size, color: bad ? C.red : GREEN }}>{show ?? reply[2]}</div>}
    </Card>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Title size={60}>診断の報告書（作り物）：指摘 4 件</Title></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.6), 10, 8)}px)` }}>
        <FindingList d={at(0.1)} step={0.08} title="再現手順を 手元で試した（記録）" marks={EX} size={34} />
      </div>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Sticker>診断編</Sticker></Pop>
      <Pop d={at(0.05)}><Title size={110}>診断報告書の 読み方</Title></Pop>
      <Pop d={at(0.4)}><Title size={56} color={C.gold}>危険度 ・ 再現手順 ・ 対策</Title></Pop>
    </Center>
  );
};

const SHEET: [string, string, string][] = [['血圧', '152', 'D'], ['血糖', '98', 'A'], ['肝機能', '41', 'B']];
const gradeColor = (g: string) => (g === 'D' ? C.red : g === 'B' ? C.gold : GREEN);

const Kenko1 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><div style={{ fontSize: 200 }}>🩺</div></Pop>
      <Card style={{ width: 1100 }}>
        <Label>健康診断の結果票（例）</Label>
        <div style={{ display: 'flex', gap: 20, margin: '6px 0' }}>
          <div style={{ width: 300 }}><Title size={34} color={C.dim}>検査</Title></div>
          <div style={{ width: 250 }}><Title size={34} color={C.dim}>数値</Title></div>
          <Title size={34} color={C.dim}>判定</Title>
        </div>
        {SHEET.map(([k, v, g], i) => (
          <Pop key={k} d={at(0.12 + i * 0.12)}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center', margin: '8px 0' }}>
              <div style={{ width: 300 }}><Title size={48}>{k}</Title></div>
              <div style={{ width: 250 }}><Mono size={48} color={C.fn}>{v}</Mono></div>
              <div style={{ width: 90, textAlign: 'center', background: gradeColor(g), borderRadius: 10 }}><Title size={48} color="#111">{g}</Title></div>
            </div>
          </Pop>
        ))}
        <Pop d={at(0.65)}><div style={{ marginTop: 14, borderTop: `2px solid ${C.line}`, paddingTop: 14 }}><Title size={40} color={C.gold}>指導：塩分を控えて 再検査を</Title></div></Pop>
      </Card>
    </Center>
  );
};

const Kenko2 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><div style={{ fontSize: 110 }}>👀</div><Title size={50}>判定の悪い所から</Title><Title size={40} color={C.dim}>D → B → A</Title></Card></Pop>
      <Pop d={at(0.45)}><Card color={C.fn} style={{ width: 760, textAlign: 'center' }}><div style={{ fontSize: 110 }}>🔁</div><Title size={50}>同じ検査で</Title><Title size={40} color={C.dim}>もう一度 確かめられる</Title></Card></Pop>
    </Center>
  );
};

const Kenko3 = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Pop><Card color={C.red} style={{ width: 400, textAlign: 'center' }}><Title size={40}>血圧</Title><Mono size={60} color={C.red}>152</Mono></Card></Pop>
        <Arrow d={at(0.15)} />
        <Pop d={at(0.2)}><Card style={{ width: 400, textAlign: 'center' }}><div style={{ fontSize: 80 }}>💊</div><Title size={40}>治療</Title></Card></Pop>
        <Arrow d={at(0.3)} />
        <Pop d={at(0.35)}><Card color={GREEN} style={{ width: 400, textAlign: 'center' }}><Title size={40}>再検査</Title><Mono size={60} color={GREEN}>124</Mono></Card></Pop>
      </div>
      <Pop d={at(0.6)}><Title size={56} color={C.gold}>報告書も 同じ読み方</Title></Pop>
    </Center>
  );
};

const PARTS: [string, string, string][] = [['📊', '概要', '危険度ごとの件数'], ['📋', '指摘の一覧', '番号・題・危険度'], ['🔎', '指摘ごとの詳細', '場所・再現手順・影響・対策']];

const Parts = () => {
  const at = useAt();
  return (
    <Center row gap={20}>
      {PARTS.map(([icon, t, s], i) => (
        <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {i > 0 && <Arrow d={at(0.1 + i * 0.22)} />}
          <Pop d={at(0.08 + i * 0.22)}><Card color={i === 2 ? C.fire : C.gold} style={{ width: 500, textAlign: 'center', padding: '24px 10px' }}><div style={{ fontSize: 90 }}>{icon}</div><Title size={46}>{t}</Title><Title size={30} color={C.dim}>{s}</Title></Card></Pop>
        </div>
      ))}
    </Center>
  );
};

/** 危険度の表（影響 × 起こりやすさ） */
const Matrix: React.FC<{ d?: number; hi?: [string, string] }> = ({ d = 0, hi }) => {
  const imp = ['大', '中', '小'];
  const lik = ['高', '低'];
  const RISK: Record<string, string> = { 大高: '高', 大低: '中', 中高: '中', 中低: '低', 小高: '低', 小低: '情報' };
  return (
    <Card style={{ width: 900 }}>
      <Label>危険度 ＝ 影響 × 起こりやすさ</Label>
      <div style={{ display: 'flex', gap: 14, margin: '8px 0' }}>
        <div style={{ width: 230 }} />
        {lik.map((l) => <div key={l} style={{ width: 260, textAlign: 'center' }}><Title size={30} color={C.dim}>{`起こりやすさ ${l}`}</Title></div>)}
      </div>
      {imp.map((m, i) => (
        <Pop key={m} d={d + i * 0.1}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', margin: '10px 0' }}>
            <div style={{ width: 230 }}><Title size={40} color={C.dim}>{`影響 ${m}`}</Title></div>
            {lik.map((l) => {
              const s = RISK[m + l];
              const on = hi && hi[0] === m && hi[1] === l;
              return <div key={l} style={{ width: 260, textAlign: 'center', background: sevColor(s), borderRadius: 12, padding: '6px 0', outline: on ? `6px solid ${C.text}` : undefined }}><Title size={46} color="#111">{s}</Title></div>;
            })}
          </div>
        </Pop>
      ))}
    </Card>
  );
};

const Risk = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><Matrix d={at(0.1)} /></Pop>
      <Pop d={at(0.6)}><Card color={C.gold} style={{ width: 620, textAlign: 'center' }}><Title size={56}>CVSS</Title><Title size={36} color={C.dim}>共通の物差しで</Title><Mono size={56} color={C.gold}>0.0 〜 10.0</Mono></Card></Pop>
    </Center>
  );
};

const Fixes = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><Card color={GREEN} style={{ width: 760, textAlign: 'center' }}><div style={{ fontSize: 110 }}>🛠️</div><Title size={54}>根本の直し方</Title><Title size={38} color={C.dim}>原因そのものを なくす</Title></Card></Pop>
      <Pop d={at(0.35)}><Card color={C.gold} style={{ width: 760, textAlign: 'center' }}><div style={{ fontSize: 110 }}>🩹</div><Title size={54}>とりあえずの手当て</Title><Title size={38} color={C.red}>これだけで 終わらせない</Title></Card></Pop>
    </Center>
  );
};

const Lab = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card style={{ width: 640, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📮</div><Title size={44}>小さな問い合わせ窓口</Title><Mono size={28} color={C.dim}>exercise.py</Mono></Card></Pop>
      <Arrow d={at(0.25)} />
      <Pop d={at(0.3)}><Card color={C.gold} style={{ width: 640, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📄</div><Title size={44}>作り物の報告書</Title><Mono size={28} color={C.dim}>report.py</Mono></Card></Pop>
    </Center>
  );
};

const Site = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.SITE} steps={[{ lines: [13], at: at(0.12) }, { lines: [10], at: at(0.3) }, { lines: [15], at: at(0.48) }, { lines: [16], at: at(0.66) }]} fontSize={26} width={1860} />
    </Center>
  );
};

const RiskCode = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={24}>
      <CodePanel snippet={K.RISK} steps={[{ lines: [7], at: at(0.15) }, { lines: [9], at: at(0.55) }]} fontSize={30} width={1500} />
      <div style={{ display: 'flex', gap: 30 }}>
        {[['大', '高', '高'], ['小', '低', '情報']].map(([m, l, r], i) => (
          <Pop key={r} d={at(0.15 + i * 0.4)}><Card color={sevColor(r)} style={{ display: 'flex', alignItems: 'center', gap: 22, padding: '12px 30px', opacity: (i === 0 ? f < at(0.55) : f >= at(0.55)) ? 1 : 0.45 }}><Title size={40}>{`影響 ${m} × 起こりやすさ ${l}`}</Title><Title size={40} color={C.fire}>→</Title><Sev s={r} size={40} /></Card></Pop>
        ))}
      </div>
    </Center>
  );
};

const FindingScene = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FINDING} steps={[{ lines: [14], at: at(0.1) }, { lines: [15], at: at(0.35) }, { lines: [16], at: at(0.75) }]} fontSize={26} width={1860} />
    </Center>
  );
};

const List = () => {
  const at = useAt();
  const counts = ['高', '中', '低', '情報'].map((s) => [s, FINDINGS.filter((f) => f.severity === s).length] as const);
  return (
    <Center gap={30}>
      <Pop>
        <div style={{ display: 'flex', gap: 24 }}>
          <Card style={{ display: 'flex', alignItems: 'center', gap: 26, padding: '14px 30px' }}>
            <Label>概要</Label>
            {counts.map(([s, n]) => <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Sev s={s} size={34} /><Title size={40}>{`${n} 件`}</Title></div>)}
          </Card>
        </div>
      </Pop>
      <FindingList d={at(0.15)} step={0.12} title="指摘の一覧（報告書）：直す順番" />
    </Center>
  );
};

const Repro = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.REPRO} steps={[{ lines: [39], at: at(0.15) }, { lines: [40], at: at(0.45) }, { lines: [41, 42], at: at(0.65) }]} fontSize={32} width={1500} />
    </Center>
  );
};

const ReproRec = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const r1 = rowOf(EX, 1);
  const r2 = rowOf(EX, 2);
  return (
    <Center gap={30}>
      <Pop><Title size={52}>再現手順を 手元で試した（記録）</Title></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.2), 10, 8)}px)` }}>
        <Exchange label="No.1 他人の問い合わせ（bob の 2 番）" send={sendText(byNo(1).再現)} reply={r1.reply} d={at(0.1)} size={36} />
      </div>
      <Exchange label="No.2 番号に文字を入れる" send={sendText(byNo(2).再現)} reply={r2.reply} d={at(0.5)} size={34} stack />
    </Center>
  );
};

const ReproRec2 = () => {
  const at = useAt();
  const h = rowOf(EX, 3).reply[1];
  return (
    <Center gap={24}>
      <Pop>
        <Card color={C.red} style={{ width: 1760, padding: '16px 30px' }}>
          <Label>{`返事のヘッダ（記録）：${sendText(byNo(3).再現)}`}</Label>
          {Object.entries(h).map(([k, v], i) => (
            <Pop key={k} d={at(0.08 + i * 0.25)}>
              <div style={{ display: 'flex', gap: 20, alignItems: 'center', margin: '8px 0' }}>
                <Mono size={40} color={C.gold}>{`${k}:`}</Mono>
                <Mono size={40} color={C.text}>{v}</Mono>
                <Title size={34} color={C.red}>{k === 'Server' ? '← 製品名と版（No.4）' : '← HttpOnly が無い（No.3）'}</Title>
              </div>
            </Pop>
          ))}
        </Card>
      </Pop>
      <FindingList d={at(0.55)} step={0.06} title="4 件とも（記録）" marks={EX} size={30} width={1760} />
    </Center>
  );
};

const Read = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><Label>見えるのが 住所</Label><Title size={46}>影響 大</Title><div style={{ marginTop: 14, display: 'flex', justifyContent: 'center' }}><Sev s="高" size={60} /></div></Card></Pop>
      <Arrow d={at(0.35)} />
      <Pop d={at(0.4)}><Card color={C.gold} style={{ width: 760, textAlign: 'center' }}><Label>見えるのが 公開済みの情報</Label><Title size={46}>影響 小</Title><div style={{ marginTop: 14, display: 'flex', justifyContent: 'center' }}><Sev s="低" size={60} /></div></Card></Pop>
    </Center>
  );
};

const Low = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={64}>低 ・ 情報も 捨てない</Title></Pop>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Pop d={at(0.2)}><Card color={C.gold} style={{ width: 560, textAlign: 'center' }}><Title size={40}>HttpOnly が無い</Title><Title size={32} color={C.dim}>No.3（低）</Title></Card></Pop>
        <Title size={60} color={C.fire}>＋</Title>
        <Pop d={at(0.4)}><Card color={C.red} style={{ width: 560, textAlign: 'center' }}><Title size={40}>別に XSS</Title><Title size={32} color={C.dim}>あとで見つかる</Title></Card></Pop>
        <Arrow d={at(0.55)} />
        <Pop d={at(0.6)}><Card color={C.red} style={{ width: 420, textAlign: 'center' }}><div style={{ fontSize: 70 }}>🍪</div><Title size={36} color={C.red}>盗まれやすい</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [10], at: at(0.1) }, { lines: [14, 15], at: at(0.55) }]} fontSize={23} width={1860} />
    </Center>
  );
};

const Retest = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <FindingList d={at(0.1)} step={0.12} title="再診断・直した後（記録）：同じ再現手順" marks={SO} />
      <Exchange label="No.1 他人の問い合わせ" send={sendText(byNo(1).再現)} reply={rowOf(SO, 1).reply} d={at(0.6)} bad={false} size={34} />
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const items: [string, string][] = [['🧪', '再現手順を 検証用の環境で 自分で試す'], ['🛠️', '根本の対策を 選ぶ'], ['🔁', '直したら 再診断で確かめる']];
  return (
    <Center gap={22}>
      {items.map(([icon, t], i) => (
        <Pop key={t} d={at(0.1 + i * 0.25)}><Card color={C.gold} style={{ width: 1400, display: 'flex', gap: 30, alignItems: 'center', padding: '18px 34px' }}><div style={{ fontSize: 64 }}>{icon}</div><Title size={52}>{t}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  const items: [string, string, string][] = [['📊', '危険度', '順番を決める'], ['🔁', '再現手順', '本当に起きるか'], ['🛠️', '対策', '根本から直す'], ['✅', '再診断', 'まで ひとまとまり']];
  return (
    <Center row gap={16}>
      {items.map(([icon, t, s], i) => (
        <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {i > 0 && <Arrow d={at(0.1 + i * 0.18)} />}
          <Pop d={at(0.08 + i * 0.18)}><Card color={i === 3 ? GREEN : C.gold} style={{ width: 360, textAlign: 'center', padding: '24px 10px' }}><div style={{ fontSize: 80 }}>{icon}</div><Title size={46}>{t}</Title><Title size={32} color={C.dim}>{s}</Title></Card></Pop>
        </div>
      ))}
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-639 ・ CWE-209', '他人の問い合わせ ・ エラーの中身'],
        ['CWE-1004 ・ CWE-200', 'HttpOnly が無い ・ 版が出る'],
        ['OWASP Top 10:2025', 'A01 ・ A02'],
        ['ASVS', 'V8.2.2 ・ V16.5.1 ・ V3.3.4 ・ V13.4.6'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={20}>
      <Sticker>QUIZ</Sticker>
      <Pop>
        <Card style={{ width: 1600 }}>
          <Label>直す前の窓口で 番号だけを変えた</Label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
            <Mono size={48} color={C.dim}>1, 2</Mono>
            <Title size={44} color={C.fire}>→</Title>
            <Mono size={48} color={C.fn}>q7x2m9, k3v8p5</Mono>
          </div>
          <Title size={36} color={C.dim}>（持ち主の確認は 無いまま）</Title>
        </Card>
      </Pop>
      <Exchange label="報告書の再現手順（記録）" send={sendText(RN.report_step.send)} reply={RN.report_step.reply} d={at(0.35)} bad={false} width={1600} size={36} />
      <Pop d={at(0.6)}><Title size={58}>No.1 は 直った？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Title size={80} color={C.red}>直っていない</Title>
      <div style={{ transform: `translateX(${shake(f, at(0.25), 10, 8)}px)` }}>
        <Exchange label="bob の本当の番号を知っている alice（記録）" send={sendText(RN.known_id.send)} reply={RN.known_id.reply} d={at(0.15)} width={1600} size={38} />
      </div>
      <Pop d={at(0.55)}><Card color={GREEN} style={{ width: 1600, textAlign: 'center' }}><Title size={50}>根本の対策：持ち主かどうかを 毎回確かめる</Title></Card></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="健康診断の結果票で考える" />,
  kenko1: Kenko1,
  kenko2: Kenko2,
  kenko3: Kenko3,
  ch2: () => <ChapterCard no="2" title="報告書に何が書いてあるか" />,
  parts: Parts,
  risk: Risk,
  fixes: Fixes,
  ch3: () => <ChapterCard no="3" title="手元でやってみる" sub="labs/lab34_assessment_report" />,
  lab: Lab,
  site: Site,
  riskCode: RiskCode,
  finding: FindingScene,
  list: List,
  repro: Repro,
  reproRec: ReproRec,
  reproRec2: ReproRec2,
  ch4: () => <ChapterCard no="4" title="結果の読み方・直し方" />,
  read: Read,
  low: Low,
  fix: Fix,
  retest: Retest,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab34_assessment_report" at={useAt()} />,
};
