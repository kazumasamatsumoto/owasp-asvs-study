import { useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab40.json';

type Found = [number, string, string, string, string];
type Audit = { checked: number; found: Found[]; unknown: string[] };
type Adv = { id: string; package: string; cvss: number; summary: string };
const EXR = REC.exercise.requirements as unknown as Audit;
const EXI = REC.exercise.installed as unknown as Audit;
const SOR = REC.solution.requirements as unknown as Audit;
const SOI = REC.solution.installed as unknown as Audit;
const QZ = REC.quiz.result as unknown as Audit;
const ADV = REC.advisories as unknown as Adv[];
const summary = (id: string) => ADV.find((a) => a.id === id)?.summary ?? '';
const sevColor = (s: number) => (s >= 9 ? C.red : s >= 7 ? C.fire : C.gold);
const NEW = new Set(EXI.found.map((f) => f[1]).filter((n) => !EXR.found.some((g) => g[1] === n)));

/** 照らし合わせの結果（記録） */
const Findings: React.FC<{ run: Audit; title: string; d?: number; step?: number; size?: number; mark?: Set<string>; markAt?: number; width?: number }> = ({ run, title, d = 0, step = 0.12, size = 36, mark, markAt = 0, width = 1800 }) => {
  const f = useCurrentFrame();
  return (
    <Card style={{ width, padding: '20px 36px' }}>
      <Label>{title}</Label>
      {run.found.length === 0 && <Title size={52} color={GREEN}>当たり 0 件</Title>}
      {run.found.map(([cvss, name, v, id, fixed], i) => {
        const hot = mark?.has(name) && f >= markAt;
        return (
          <Pop key={`${name}-${id}`} d={d + i * step}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 22, margin: '7px 0', padding: '2px 10px', borderRadius: 12, background: hot ? '#ffffff14' : 'transparent', outline: hot ? `3px solid ${C.fire}` : 'none' }}>
              <div style={{ width: 96, textAlign: 'center', background: sevColor(cvss), borderRadius: 10 }}><Title size={size} color="#111">{cvss.toFixed(1)}</Title></div>
              <div style={{ width: 380 }}><Mono size={size * 0.85} color={C.fn}>{`${name}==${v}`}</Mono></div>
              <div style={{ width: 340 }}><Mono size={size * 0.78} color={C.gold}>{id}</Mono></div>
              <div style={{ flex: 1, fontFamily: sans, fontWeight: 900, fontSize: size * 0.78, color: C.dim }}>{`直った版 ${fixed}`}</div>
              {hot && <div style={{ background: C.fire, borderRadius: 10, padding: '0 14px' }}><Title size={size * 0.78} color="#111">増えた</Title></div>}
            </div>
          </Pop>
        );
      })}
      {run.unknown.map((u, i) => (
        <Pop key={u} d={d + (run.found.length + i) * step}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, margin: '7px 0', padding: '2px 10px' }}>
            <div style={{ width: 96, textAlign: 'center', background: C.line, borderRadius: 10 }}><Title size={size} color="#111">？</Title></div>
            <div style={{ width: 380 }}><Mono size={size * 0.85} color={C.fn}>{u}</Mono></div>
            <Title size={size * 0.85} color={C.dim}>版が決まっていない → 判定できない</Title>
          </div>
        </Pop>
      ))}
    </Card>
  );
};

const Summary: React.FC<{ label: string; run: Audit; color: string; size?: number; width?: number }> = ({ label, run, color, size = 50, width = 1700 }) => (
  <Card color={color} style={{ width, display: 'flex', alignItems: 'center', gap: 34, padding: '18px 36px' }}>
    <div style={{ width: 640 }}><Title size={size * 0.8}>{label}</Title></div>
    <Title size={size * 1.3} color={color}>{`${run.found.length} 件`}</Title>
    <Title size={size * 0.62} color={C.dim}>{`調べた ${run.checked} 行・判定できない ${run.unknown.length} 行`}</Title>
  </Card>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Title size={50} color={C.gold}>部品表 × 既知の弱点の一覧（記録）</Title></Pop>
      <Pop d={at(0.15)}><Summary label="人が書いた部品表" run={EXR} color={C.gold} /></Pop>
      <div style={{ transform: `translateX(${shake(f, at(0.62), 10, 10)}px)` }}>
        <Pop d={at(0.55)}><Summary label="実際に入っているもの" run={EXI} color={C.red} /></Pop>
      </div>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Sticker>診断編</Sticker></Pop>
      <Pop d={at(0.05)}><Title size={96}>使っているライブラリの診断</Title></Pop>
      <Pop d={at(0.3)}><Title size={60} color={C.fn}>何を見て どこで見落とす？</Title></Pop>
      <Pop d={at(0.55)}><Title size={50} color={C.gold}>pip-audit と同じ考え方の 小さな検査で</Title></Pop>
    </Center>
  );
};

const Tag: React.FC<{ name: string; lot?: string; hot?: boolean; color?: string }> = ({ name, lot, hot, color }) => (
  <div style={{ width: 400, background: '#f5f1e6', border: `5px solid ${hot ? C.red : color ?? C.line}`, borderRadius: 16, padding: '18px 20px', textAlign: 'center' }}>
    <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 38, color: '#222' }}>{name}</div>
    <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 32, color: lot ? '#555' : C.red }}>{lot ? `ロット ${lot}` : 'ロット ？'}</div>
  </div>
);

const Fridge1 = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Card color={C.red} style={{ width: 1300, textAlign: 'center' }}><Label>📢 自主回収のお知らせ</Label><Title size={54}>ごまドレッシング ロット B201〜B240</Title></Card></Pop>
      <Arrow d={at(0.3)} down />
      <div style={{ display: 'flex', gap: 34 }}>
        <Pop d={at(0.35)}><Tag name="牛乳" lot="M015" /></Pop>
        <Pop d={at(0.42)}><Tag name="ごまドレッシング" lot="B233" hot /></Pop>
        <Pop d={at(0.49)}><Tag name="ヨーグルト" lot="Y102" /></Pop>
        <Pop d={at(0.56)}><Tag name="ジャム" lot="J310" /></Pop>
      </div>
      <Pop d={at(0.7)}><Title size={50} color={C.gold}>品名と番号を 見比べるだけ</Title></Pop>
    </Center>
  );
};

const Fridge2 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop>
        <Card color={C.gold} style={{ width: 780, textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}><Tag name="手作りの漬物" color={C.gold} /></div>
          <div style={{ marginTop: 24 }}><Title size={46} color={C.gold}>番号が無い</Title></div>
          <Title size={38} color={C.dim}>＝ 当たるか 判定できない</Title>
        </Card>
      </Pop>
      <Pop d={at(0.45)}>
        <Card color={C.red} style={{ width: 860, textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}><Tag name="合わせ調味料" lot="S008" color={C.red} /></div>
          <div style={{ marginTop: 16 }}><Title size={34} color={C.dim}>原材料：…ごまドレッシング（B233）…</Title></div>
          <div style={{ marginTop: 12 }}><Title size={46} color={C.red}>中の材料は 品名に出ない</Title></div>
        </Card>
      </Pop>
    </Center>
  );
};

const Tools = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Pop><Card color={C.fn} style={{ width: 480, textAlign: 'center' }}><Title size={34} color={C.dim}>Python</Title><Mono size={56} color={C.fn}>pip-audit</Mono></Card></Pop>
          <Pop d={at(0.15)}><Card color={C.gold} style={{ width: 480, textAlign: 'center' }}><Title size={34} color={C.dim}>JavaScript</Title><Mono size={56} color={C.gold}>npm audit</Mono></Card></Pop>
        </div>
        <Arrow d={at(0.35)} />
        <Pop d={at(0.4)}><Card style={{ width: 400, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📋</div><Title size={44}>部品表</Title><Title size={32} color={C.dim}>名前と版</Title></Card></Pop>
        <Title size={70} color={C.fire}>⇄</Title>
        <Pop d={at(0.55)}><Card color={C.red} style={{ width: 400, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📚</div><Title size={44}>弱点の</Title><Title size={44}>データベース</Title></Card></Pop>
      </div>
      <Pop d={at(0.75)}><Title size={46} color={C.dim}>どちらも 無料で使える</Title></Pop>
    </Center>
  );
};

const STEPS: [string, string, string][] = [['📋', '部品表を作る', '名前と版'], ['🔎', '一覧と照らし合わせる', '影響する版の範囲'], ['⬆️', '直った版に上げる', '当たったものから']];

const Steps = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        {STEPS.map(([icon, t, s], i) => (
          <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            {i > 0 && <Arrow d={at(0.1 + i * 0.2)} />}
            <Pop d={at(0.08 + i * 0.2)}><Card color={i === 2 ? GREEN : C.fn} style={{ width: 500, textAlign: 'center', padding: '28px 10px' }}><div style={{ fontSize: 90 }}>{icon}</div><Title size={44}>{t}</Title><Title size={32} color={C.dim}>{s}</Title></Card></Pop>
          </div>
        ))}
      </div>
      <Pop d={at(0.72)}><Card color={C.red} style={{ padding: '12px 40px' }}><Title size={44} color={C.red}>ソースは読まない・アプリは動かさない</Title></Card></Pop>
    </Center>
  );
};

const Req = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.REQ} steps={[{ lines: [5, 6, 7], at: at(0.15) }, { lines: [8, 9], at: at(0.6) }]} fontSize={38} width={1700} />
    </Center>
  );
};

const AdvScene = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.ADV} steps={[{ lines: [2, 3], at: at(0.2) }, { lines: [4, 5, 6], at: at(0.5) }]} fontSize={17} width={1860} />
    </Center>
  );
};

const AuditScene = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.AUDIT} steps={[{ lines: [25, 26, 27], at: at(0.12) }, { lines: [28], at: at(0.45) }, { lines: [31, 32, 33], at: at(0.6) }]} fontSize={21} width={1860} maxLines={16} />
    </Center>
  );
};

const Found1 = () => {
  const at = useAt();
  return (
    <Center>
      <Findings run={EXR} d={at(0.08)} step={0.15} size={42} title={`人が書いた部品表（記録）：${EXR.found.length} 件 当たり・判定できない ${EXR.unknown.length} 行`} />
    </Center>
  );
};

const Inst = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop><Title size={48} color={C.gold}>実際に入っているもの（pip freeze）</Title></Pop>
      <CodePanel snippet={K.INST} steps={[{ lines: [21], at: at(0.35) }, { lines: [16, 17], at: at(0.65) }]} fontSize={27} width={1500} />
    </Center>
  );
};

const Found2 = () => {
  const at = useAt();
  return (
    <Center>
      <Findings run={EXI} d={at(0.06)} step={0.1} size={38} mark={NEW} markAt={at(0.4)} title={`実際に入っているもの（記録）：${EXI.found.length} 件 当たり`} />
    </Center>
  );
};

const Read = () => {
  const at = useAt();
  const top = EXI.found.filter((x) => x[0] >= 9);
  return (
    <Center gap={26}>
      <Pop><Card color={C.red} style={{ width: 1600, textAlign: 'center' }}><Title size={52}>CVSS の高いものから直す</Title></Card></Pop>
      {top.map(([cvss, name, , id], i) => (
        <Pop key={id} d={at(0.2 + i * 0.15)}>
          <Card color={C.red} style={{ width: 1600, display: 'flex', alignItems: 'center', gap: 30, padding: '14px 34px' }}>
            <Title size={48} color={C.red}>{cvss.toFixed(1)}</Title>
            <div style={{ width: 200 }}><Mono size={38} color={C.fn}>{name}</Mono></div>
            <Title size={38}>{summary(id)}</Title>
          </Card>
        </Pop>
      ))}
      <Pop d={at(0.7)}><Card color={C.gold} style={{ width: 1600, textAlign: 'center' }}><Title size={46} color={C.gold}>使っている機能に 当たるか も確かめる</Title></Card></Pop>
    </Center>
  );
};

const Limit = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Card color={C.fn} style={{ width: 1400, textAlign: 'center' }}><Title size={50}>見るのは 名前と版 だけ</Title></Card></Pop>
      <div style={{ display: 'flex', gap: 50 }}>
        <Pop d={at(0.3)}><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><div style={{ fontSize: 90 }}>📚❓</div><Title size={44}>一覧に まだ無い弱点</Title><Title size={44} color={C.red}>見つからない</Title></Card></Pop>
        <Pop d={at(0.55)}><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><div style={{ fontSize: 90 }}>🧑‍💻🐛</div><Title size={44}>自分で書いたコードの弱点</Title><Title size={44} color={C.red}>見つからない</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [5, 6, 7, 8], at: at(0.12) }, { lines: [21], at: at(0.5) }, { lines: [16, 17], at: at(0.7) }]} fontSize={22} width={1500} maxLines={20} />
    </Center>
  );
};

const Retest = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={52}>再検査・直した後（記録）</Title></Pop>
      <Pop d={at(0.15)}><Summary label="人が書いた部品表" run={SOR} color={GREEN} /></Pop>
      <Pop d={at(0.35)}><Summary label="実際に入っているもの" run={SOI} color={GREEN} /></Pop>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><Card color={C.fn} style={{ width: 780, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📋⇄📚</div><Title size={50}>部品表 × 弱点の一覧</Title><Title size={38} color={C.dim}>名前と版で 照らし合わせる</Title></Card></Pop>
      <Title size={70} color={C.fire}>＋</Title>
      <Pop d={at(0.45)}><Card color={C.gold} style={{ width: 780, textAlign: 'center' }}><div style={{ fontSize: 100 }}>📌</div><Title size={50}>調べるのは</Title><Title size={38} color={C.dim}>版を決めた</Title><Title size={46} color={C.gold}>実際に入っているもの</Title></Card></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-1395', '既知の弱点がある部品に頼る'],
        ['OWASP Top 10:2025', 'A03 Software Supply Chain Failures'],
        ['ASVS V15.2.1', '弱点のある版を 期限を過ぎて使わない'],
        ['ASVS V15.1.2', '部品表（SBOM）を持つ'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Sticker>QUIZ</Sticker>
      <Pop>
        <Card style={{ width: 1500, textAlign: 'center' }}>
          <Label>直した後の部品表の 1 行を 範囲で書く</Label>
          <div><Mono size={40} color={C.dim}>{'requests==2.32.4'}</Mono></div>
          <Title size={44} color={C.fire}>↓</Title>
          <div><Mono size={56} color={C.fn}>{REC.quiz.line}</Mono></div>
        </Card>
      </Pop>
      <Pop d={at(0.5)}><Title size={66}>警告は 出る？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Title size={80} color={C.gold}>出ない。でも…</Title>
      <Pop d={at(0.1)}><Findings run={QZ} size={42} width={1600} title={`範囲で書いた部品表（記録）：当たり ${QZ.found.length} 件・判定できない ${QZ.unknown.length} 行`} /></Pop>
      <Pop d={at(0.6)}><Title size={50} color={C.gold}>実際に入れたものの版で 調べる</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="冷蔵庫とリコールのお知らせで考える" />,
  fridge1: Fridge1,
  fridge2: Fridge2,
  ch2: () => <ChapterCard no="2" title="ライブラリの診断は何をするか" />,
  tools: Tools,
  steps: Steps,
  ch3: () => <ChapterCard no="3" title="手元でやってみる" sub="labs/lab40_dependency_audit" />,
  req: Req,
  adv: AdvScene,
  audit: AuditScene,
  found1: Found1,
  inst: Inst,
  found2: Found2,
  ch4: () => <ChapterCard no="4" title="結果の読み方・直し方" />,
  read: Read,
  limit: Limit,
  fix: Fix,
  retest: Retest,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab40_dependency_audit" at={useAt()} />,
};
