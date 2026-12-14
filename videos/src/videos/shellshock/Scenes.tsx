import { useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab42.json';

type Req = { funcs: string[]; output: string[] };
type Imp = { funcs: Record<string, string>; output: string[] };
type ReqKey = 'normal' | 'attack' | 'quiz';
type Side = Record<ReqKey, Req> & { export: Imp; exportTrail: Imp };
const EX = REC.exercise as Side;
const SO = REC.solution as Side;
const UA = REC.requests as Record<ReqKey, string>;
const ENVS = REC.envs as Record<'export' | 'exportTrail', Record<string, string>>;
const SECRET = REC.secret;

/** 送った User-Agent（記録） */
const ReqCard: React.FC<{ k: ReqKey; d?: number; color?: string; width?: number; title?: string }> = ({ k, d = 0, color = C.line, width = 1600, title = '送った User-Agent' }) => (
  <Pop d={d}>
    <Card color={color} style={{ width, display: 'flex', alignItems: 'center', gap: 40, padding: '16px 36px' }}>
      <Label>{title}</Label>
      <Mono size={46} color={C.gold}>{UA[k]}</Mono>
    </Card>
  </Pop>
);

/** 返ってきた行（記録）。作り物のパスワードは赤 */
const Reply: React.FC<{ run: Req; d?: number; color?: string; width?: number; size?: number; title?: string }> = ({ run, d = 0, color = C.line, width = 1600, size = 46, title = '返事（記録）' }) => (
  <Pop d={d}>
    <Card color={color} style={{ width }}>
      <Label>{`${title}・${run.output.length} 行`}</Label>
      {run.output.map((l, i) => (
        <div key={i}><Mono size={size} color={l === SECRET ? C.red : l === 'Hello' ? C.text : C.gold}>{l}</Mono></div>
      ))}
      <div style={{ marginTop: 8 }}><Mono size={28} color={C.dim}>{`作られた関数：${run.funcs.length ? run.funcs.join(', ') : 'なし'}`}</Mono></div>
    </Card>
  </Pop>
);

const Box: React.FC<{ icon: string; t: string; sub?: string; color?: string; w?: number; d?: number }> = ({ icon, t, sub, color = C.line, w = 440, d = 0 }) => (
  <Pop d={d}>
    <Card color={color} style={{ width: w, textAlign: 'center' }}>
      <div style={{ fontSize: 90 }}>{icon}</div>
      <Title size={42}>{t}</Title>
      {sub ? <Title size={30} color={C.dim}>{sub}</Title> : null}
    </Card>
  </Pop>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <ReqCard k="attack" color={C.red} />
      <Arrow d={at(0.2)} down />
      <div style={{ transform: `translateX(${shake(f, at(0.45), 14, 14)}px)` }}>
        <Reply run={EX.attack} d={at(0.3)} color={C.red} size={52} />
      </div>
      <Pop d={at(0.6)}><Mono size={30} color={C.dim}>手元の Lab42・直す前・作り物のシェルとパスワード</Mono></Pop>
    </Center>
  );
};

const Hook2 = () => {
  const at = useAt();
  return (
    <Center row gap={26}>
      <Box icon="📨" t="リクエスト" sub="User-Agent に 1 行" />
      <Arrow d={at(0.15)} />
      <Box icon="🖥️" t="Web のプログラム" sub="受け取って渡すだけ" d={at(0.2)} />
      <Arrow d={at(0.35)} />
      <Box icon="🐚" t="シェル（Bash）" sub="起動したときに命令が動く" color={C.red} w={520} d={at(0.4)} />
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Sticker>事件編</Sticker></Pop>
      <Title size={130}>Shellshock</Title>
      <Pop d={at(0.2)}><Title size={52} color={C.dim}>シェル Bash で ヘッダ 1 行の命令が動く</Title></Pop>
      <Pop d={at(0.45)}><Mono size={56} color={C.gold}>CVE-2014-6271</Mono></Pop>
    </Center>
  );
};

const Soft = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      <Box icon="🌐" t="ブラウザ" sub="リクエストを送る" />
      <Arrow d={at(0.2)} />
      <Box icon="🖥️" t="Web サーバー" sub="裏でスクリプトを起動" d={at(0.25)} />
      <Arrow d={at(0.45)} />
      <Box icon="🐚" t="GNU Bash" sub="命令を動かすシェル" color={C.fire} d={at(0.5)} />
    </Center>
  );
};

const DateScene = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 1300, display: 'flex', gap: 50, alignItems: 'center', padding: '18px 40px' }}><Mono size={64} color={C.gold}>2014-09-24</Mono><Title size={56}>NVD で公開</Title></Card></Pop>
      <Pop d={at(0.25)}><Mono size={40} color={C.dim}>GNU Bash 4.3 まで</Mono></Pop>
      <Pop d={at(0.55)}><Mono size={70} color={C.gold}>CVE-2014-6271</Mono></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <CvssCard score="9.8" sev="Critical" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログインなしで'], ['C・I・A:H', 'サーバーで命令が動く']]} />
    </div>
  );
};

const Kev = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 1500, display: 'flex', gap: 40, alignItems: 'center', padding: '18px 40px' }}><Mono size={52} color={C.gold}>2014-09-25</Mono><div><Title size={44}>CVE-2014-7169 を追加</Title><Title size={32} color={C.dim}>最初の修正が不完全だった</Title></div></Card></Pop>
      <Pop d={at(0.45)}><Card color={C.red} style={{ width: 1500, textAlign: 'center' }}><Label>CISA（アメリカの政府機関）悪用が確認された脆弱性のリスト</Label><Title size={52} color={C.red}>2022-01-28 に 両方を追加</Title></Card></Pop>
    </Center>
  );
};

/** メモ箱の 1 枚 */
const Memo: React.FC<{ head: string; body: string; rest?: string; d?: number; hot?: boolean; who?: string }> = ({ head, body, rest, d = 0, hot, who = '📝 店のメモ' }) => (
  <Pop d={d}>
    <Card color={hot ? C.red : C.line} style={{ width: 1500 }}>
      <Label>{who}</Label>
      <div style={{ fontFamily: sans, fontSize: 50, fontWeight: 900 }}>
        <span style={{ color: C.gold }}>{head}</span>
        <span style={{ color: C.text }}>{body}</span>
        {rest ? <span style={{ color: C.red }}>{rest}</span> : null}
      </div>
    </Card>
  </Pop>
);

const Memo1 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={56}>🧑‍💼 出勤したら メモ箱を全部読む</Title></Pop>
      <Memo head="手順：" body="｛ 開店したら レジを数える ｝" d={at(0.25)} />
      <Arrow d={at(0.5)} down />
      <Pop d={at(0.55)}><Title size={48} color={GREEN}>店のやり方として 覚える</Title></Pop>
    </Center>
  );
};

const Memo2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Memo head="手順：" body="｛ 開店したら レジを数える ｝" rest="　続けて：床をふく" />
      <Arrow d={at(0.3)} down />
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.35)}><Card style={{ width: 640, textAlign: 'center' }}><Title size={44} color={GREEN}>手順を覚える</Title></Card></Pop>
        <Pop d={at(0.55)}><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><Title size={44} color={C.red}>続きも その場でやる 🧹</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Memo3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Memo who="🧾 客が書いた注文票（同じメモ箱に入る）" head="手順：" body="｛ 何もしない ｝" rest="　続けて：金庫の番号を読み上げる" hot />
      <Arrow d={at(0.35)} down />
      <div style={{ transform: `translateX(${shake(f, at(0.55), 12, 12)}px)` }}>
        <Pop d={at(0.45)}><Card color={C.red} style={{ width: 1100, textAlign: 'center' }}><Title size={50} color={C.red}>🧑‍💼「金庫の番号は ……」</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['📦 メモ箱', '環境変数', 'シェルが起動したときに読む'],
    ['📝 手順：｛ ｝', '関数の定義', '() { … } で始まる値'],
    ['🧾 客の注文票', 'リクエストのヘッダ', 'CGI が環境変数に入れる'],
    ['🧹 続けて ……', '定義の後ろの命令', 'これまで動いた'],
  ];
  return (
    <Center gap={18}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at(0.03 + i * 0.2)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1600 }}>
            <Card style={{ width: 520, padding: '14px 28px' }}><Title size={40}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '10px 28px' }}>
              <Title size={40}>{b}</Title>
              <div style={{ textAlign: 'center' }}><Mono size={26} color={C.dim}>{c}</Mono></div>
            </Card>
          </div>
        </Pop>
      ))}
    </Center>
  );
};

const Core = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Card style={{ width: 1400, textAlign: 'center' }}><Label>外から来た値</Label><Mono size={50} color={C.gold}>{UA.attack}</Mono></Card></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.3)}><Card color={GREEN} style={{ width: 640, textAlign: 'center' }}><Title size={46} color={GREEN}>定義として読む</Title></Card></Pop>
        <Pop d={at(0.5)}><Card color={C.red} style={{ width: 640, textAlign: 'center' }}><Title size={46} color={C.red}>命令としても読んだ ✕</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Cgi = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.CGI} steps={[{ lines: [50], at: at(0.05) }, { lines: [51, 52], at: at(0.55) }]} fontSize={30} width={1840} />
      <Pop d={at(0.3)}>
        <Card style={{ width: 1700, display: 'flex', alignItems: 'center', gap: 30, padding: '16px 30px' }}>
          <Mono size={38} color={C.text}>User-Agent: …</Mono>
          <div style={{ fontSize: 50, color: C.fire }}>→</div>
          <Mono size={38} color={C.gold}>HTTP_USER_AGENT=…</Mono>
        </Card>
      </Pop>
    </Center>
  );
};

const Execute = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.EXECUTE} highlight={[11, 12, 13, 14]} at={at(0.3)} fontSize={32} width={1840} />
      <Pop d={at(0.6)}><Mono size={30} color={C.dim}>本物のコマンドは動かさない ・ ファイルの中身も作り物</Mono></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [37], at: at(0.05) }, { lines: [38, 39, 40, 41, 42, 43, 44], at: at(0.45) }]} fontSize={30} width={1840} />
    </Center>
  );
};

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <ReqCard k="normal" title="ふつうの User-Agent" />
      <Arrow d={at(0.2)} down />
      <Reply run={EX.normal} d={at(0.3)} />
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={24}>
      <ReqCard k="attack" color={C.red} />
      <div style={{ display: 'flex', gap: 30 }}>
        <Pop d={at(0.15)}><Card color={GREEN} style={{ width: 800 }}><Label>文 1：関数の定義</Label><Mono size={34} color={C.text}>HTTP_USER_AGENT () {'{ :; }'}</Mono></Card></Pop>
        <Pop d={at(0.3)}><Card color={C.red} style={{ width: 800 }}><Label>文 2：定義でない → 動かす</Label><Mono size={34} color={C.red}>cat /app/config.txt</Mono></Card></Pop>
      </div>
      <div style={{ transform: `translateX(${shake(f, at(0.55), 12, 12)}px)` }}>
        <Reply run={EX.attack} d={at(0.45)} color={C.red} />
      </div>
    </Center>
  );
};

const Fix1 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.FIX} highlight={[37, 38, 39]} at={at(0.15)} fontSize={30} width={1840} />
    </Center>
  );
};

const Fix2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <CodePanel snippet={K.FIX} highlight={[40, 41, 42, 43, 44]} at={at(0.1)} fontSize={30} width={1840} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const rows: [string, ReqKey][] = [
    ['ふつう', 'normal'],
    ['攻撃', 'attack'],
  ];
  return (
    <Center gap={24}>
      <Pop><Label>直した後（記録）</Label></Pop>
      {rows.map(([t, k], i) => (
        <Pop key={t} d={at(0.05 + i * 0.3)}>
          <Card color={i === 0 ? C.line : GREEN} style={{ width: 1750, display: 'flex', alignItems: 'center', gap: 30, padding: '16px 30px' }}>
            <div style={{ width: 150 }}><Title size={40}>{t}</Title></div>
            <div style={{ width: 860 }}><Mono size={34} color={C.gold}>{UA[k]}</Mono></div>
            <div style={{ flex: 1, textAlign: 'right' }}>
              <Mono size={34} color={i === 0 ? C.text : GREEN}>{`${SO[k].output.join(' / ')}・関数 ${SO[k].funcs.length} 個`}</Mono>
            </div>
          </Card>
        </Pop>
      ))}
    </Center>
  );
};

const Export = () => {
  const at = useAt();
  const rows: ['export' | 'exportTrail', string][] = [
    ['export', '定義だけ'],
    ['exportTrail', '後ろに cat'],
  ];
  return (
    <Center gap={24}>
      <Pop><Label>直した後・決まった名前の環境変数（記録）</Label></Pop>
      {rows.map(([k, t], i) => {
        const [name, value] = Object.entries(ENVS[k])[0];
        const funcs = Object.keys(SO[k].funcs);
        return (
          <Pop key={k} d={at(0.05 + i * 0.35)}>
            <Card color={i === 0 ? GREEN : C.fire} style={{ width: 1750, padding: '16px 30px' }}>
              <Label>{t}</Label>
              <Mono size={36} color={C.gold}>{`${name}=${value}`}</Mono>
              <div><Mono size={36} color={i === 0 ? GREEN : C.fire}>{funcs.length ? `→ 関数 ${funcs.join(', ')} を読んだ` : `→ 何も読まない（動いた命令 ${SO[k].output.length} 個）`}</Mono></div>
            </Card>
          </Pop>
        );
      })}
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const items: [string, string, string][] = [
    ['1', 'Bash を更新する', 'まずこれ'],
    ['2', '外から来た値を シェルに渡さない', 'ヘッダ・入力欄・ファイル名'],
    ['3', 'シェルを通さずに プログラムを呼ぶ', 'subprocess.run(["prog", arg])'],
  ];
  return (
    <Center gap={22}>
      {items.map(([n, t, s], i) => (
        <Pop key={n} d={at(0.05 + i * 0.25)}>
          <Card color={GREEN} style={{ width: 1500, display: 'flex', alignItems: 'center', gap: 36, padding: '16px 36px' }}>
            <Title size={60} color={GREEN}>{n}</Title>
            <div style={{ flex: 1, textAlign: 'center' }}><Title size={44}>{t}</Title><Mono size={28} color={C.dim}>{s}</Mono></div>
          </Card>
        </Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Title size={58} color={C.red}>外から来た値を 命令として読まない</Title></Pop>
      <Pop d={at(0.3)}><Title size={58} color={GREEN}>読むなら 決まった名前の 定義 1 つだけ</Title></Pop>
      <Pop d={at(0.6)}><Title size={58} color={GREEN}>Bash を更新・シェルを通さない</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CVE-2014-6271', 'Shellshock（GNU Bash）'],
        ['CWE-78', 'OS コマンドインジェクション'],
        ['OWASP Top 10:2025', 'A05 Injection'],
        ['ASVS V1.2.5・V15.2.1', 'OS コマンドの注入を防ぐ ・ 更新'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Sticker>QUIZ</Sticker>
      <ReqCard k="quiz" title="直す前の道に送る User-Agent" width={1500} />
      <Pop d={at(0.25)}><Mono size={36} color={C.dim}>スクリプト本体は echo Hello</Mono></Pop>
      <Pop d={at(0.5)}><Title size={70}>返事は何行？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Title size={62} color={C.red}>{`${EX.quiz.output.length} 行。定義の後ろの 2 つが 両方動く`}</Title>
      <Reply run={EX.quiz} d={at(0.15)} color={C.red} width={1400} />
      <Pop d={at(0.45)}><Card color={GREEN} style={{ width: 1400 }}><Label>直した後（記録）</Label><Mono size={44} color={GREEN}>{`${SO.quiz.output.join(' / ')}（${SO.quiz.output.length} 行）`}</Mono></Card></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  hook2: Hook2,
  what: What,
  ch1: () => <ChapterCard no="1" title="どんなソフトで 何が起きたか" />,
  soft: Soft,
  date: DateScene,
  cvss: Cvss,
  kev: Kev,
  ch2: () => <ChapterCard no="2" title="出勤したときに読むメモで考える" />,
  memo1: Memo1,
  memo2: Memo2,
  memo3: Memo3,
  map: Map,
  core: Core,
  ch3: () => <ChapterCard no="3" title="手元で再現する" sub="labs/lab42_env_function_import" />,
  cgi: Cgi,
  execute: Execute,
  code: Code,
  normal: Normal,
  attack: Attack,
  ch4: () => <ChapterCard no="4" title="どう直すか" />,
  fix1: Fix1,
  fix2: Fix2,
  fixRec: FixRec,
  export: Export,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab42_env_function_import" at={useAt()} />,
};
