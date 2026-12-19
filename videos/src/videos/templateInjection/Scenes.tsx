import { C, mono, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab52.json';

const EX = REC.exercise;
const SO = REC.solution;
type Rec = { message: string; card: string };

/** お客さんが書いた文。{{ … }} のところだけ赤くする */
const Msg: React.FC<{ text: string; size?: number; width?: number; label?: string }> = ({ text, size = 40, width, label = '✍️ お客さんが書いた文' }) => {
  const parts = text.split(/(\{\{[^}]*\}\})/);
  return (
    <div>
      <Label>{label}</Label>
      <Card style={{ padding: '20px 32px', width }}>
        {parts.map((p, i) => (
          <Mono key={i} size={size} color={p.startsWith('{{') ? C.red : GREEN}>{p}</Mono>
        ))}
      </Card>
    </div>
  );
};

/** 刷られたカード（記録）。bad の行は赤くする */
const GiftCard: React.FC<{ r: Rec; width?: number; size?: number; bad?: string; title?: string }> = ({ r, width = 900, size = 44, bad, title = '🎁 カードの見本（記録）' }) => {
  const [to, ...rest] = r.card.split('\n');
  const body = rest.join('\n');
  return (
    <div>
      <Label>{title}</Label>
      <div style={{ background: '#fffbeb', borderRadius: 18, padding: '30px 44px', width, boxShadow: '0 24px 60px #0008', borderLeft: `14px solid ${bad ? C.red : GREEN}` }}>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: size * 0.8, color: '#78716c' }}>{to}</div>
        <div style={{ fontFamily: body.includes('{{') ? mono : sans, fontWeight: 900, fontSize: size, color: bad ? '#b91c1c' : '#1c1917', marginTop: 12, wordBreak: 'break-all' }}>{body}</div>
        {bad && <div style={{ fontFamily: sans, fontWeight: 900, fontSize: size * 0.6, color: '#b91c1c', marginTop: 8 }}>{bad}</div>}
      </div>
    </div>
  );
};

const Hook = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Msg text={EX.secret.message} size={42} label="✍️ カードに書いた文（手元のテスト用アプリ）" /></Pop>
      <Arrow down d={at(0.3)} />
      <Pop d={at(0.35)}><GiftCard r={EX.secret} bad="↑ データベースのパスワード（架空の値）" width={1100} size={56} /></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Title size={76}>サーバーサイド テンプレートインジェクション</Title>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Pop d={at(0.3)}><Card color={C.red} style={{ width: 600, textAlign: 'center' }}><Mono size={52} color={C.red}>{'{{ … }}'}</Mono><Title size={36} color={C.dim}>お客さんの文</Title></Card></Pop>
        <Arrow d={at(0.45)} />
        <Pop d={at(0.5)}><Card color={C.red} style={{ width: 760, textAlign: 'center' }}><Title size={50}>テンプレート として読む</Title><Title size={36} color={C.dim}>「ここに差し込め」という命令</Title></Card></Pop>
      </div>
      <Pop d={at(0.75)}><Sticker>CWE-1336</Sticker></Pop>
    </Center>
  );
};

const paper: React.CSSProperties = { background: '#fffbeb', borderRadius: 14, padding: '30px 44px', boxShadow: '0 24px 60px #0008', fontFamily: sans, color: '#1c1917', fontWeight: 900 };
const row: React.CSSProperties = { fontSize: 44, borderTop: '3px solid #d6d3d1', padding: '16px 0', display: 'flex', gap: 20 };
const slot: React.CSSProperties = { background: '#fde68a', borderRadius: 8, padding: '0 10px' };

const St1 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><div style={{ ...paper, width: 640 }}>
        <div style={{ fontSize: 40, marginBottom: 10 }}>📄 ひな形</div>
        <div style={row}><span style={slot}>［宛名］</span><span>さまへ</span></div>
      </div></Pop>
      <Arrow d={at(0.3)} />
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: 380 }}>
        <Actor icon="🖨️" name="差し込みの機械" d={at(0.32)} />
        <Pop d={at(0.5)}><Title size={40}>📒 台帳から 名前を差し込む</Title></Pop>
      </div>
      <Arrow d={at(0.6)} />
      <Pop d={at(0.65)}><div style={{ ...paper, width: 520 }}>
        <div style={{ fontSize: 40, marginBottom: 10 }}>🎁 カード</div>
        <div style={row}><span>山田 花子 さまへ</span></div>
      </div></Pop>
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Actor icon="🕵️" name="ある人" />
      <Pop d={at(0.12)}><div style={{ ...paper, width: 1000 }}>
        <div style={{ fontSize: 40, marginBottom: 10 }}>📄 ひな形 ＋ 書き足した文</div>
        <div style={row}><span style={slot}>［宛名］</span><span>さまへ</span></div>
        <Pop d={at(0.55)} style={{ transformOrigin: 'left' }}><div style={{ ...row, color: '#b91c1c' }}><span style={{ ...slot, background: '#fecaca' }}>［金庫の番号］</span></div></Pop>
      </div></Pop>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <Actor icon="🖨️" name="差し込みの機械" />
        <Pop d={at(0.15)}><Card color={C.red}><Title size={42} color={C.red}>店の文か お客さんの文か 区別しない</Title></Card></Pop>
      </div>
      <Arrow d={at(0.45)} />
      <Pop d={at(0.5)}><div style={{ ...paper, width: 640 }}>
        <div style={{ fontSize: 40, marginBottom: 10 }}>🎁 刷られたカード</div>
        <div style={row}><span>山田 花子 さまへ</span></div>
        <div style={{ ...row, color: '#b91c1c' }}><span>金庫の番号 4 7 1 9</span></div>
      </div></Pop>
    </Center>
  );
};

const MapScene = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🖨️ 差し込みの機械', 'テンプレートエンジン', 'Jinja・Velocity・FreeMarker など'],
    ['［ ］ かっこ', '{{ … }}', '名前をたどって 値を入れる'],
    ['📒 台帳', 'サーバーの中のデータ', '設定・鍵・パスワードまで'],
    ['📄 ひな形に書き足す', '文を テンプレートにつなぐ', '文が 差し込みの命令になる'],
  ];
  return (
    <Center gap={24}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.15, 0.4, 0.65][i])}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1640 }}>
            <Card style={{ width: 560, padding: '24px 28px' }}><Title size={44}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '12px 28px', textAlign: 'center' }}>
              {b.startsWith('{') ? <Mono size={46} color={C.red}>{b}</Mono> : <Title size={46}>{b}</Title>}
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
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.25) }, { lines: [9], at: at(0.65) }]} fontSize={34} width={1780} maxLines={5} />
    </Center>
  );
};

const Normal = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Pop><Msg text={EX.normal.message} /></Pop>
      <Arrow down d={at(0.3)} />
      <Pop d={at(0.35)}><GiftCard r={EX.normal} /></Pop>
    </Center>
  );
};

const Probe = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><Msg text={EX.probe.message} size={44} /></Pop>
      <Arrow d={at(0.35)} />
      <Pop d={at(0.4)}><GiftCard r={EX.probe} bad="↑ 注文の合計が 差し込まれた" width={700} size={56} /></Pop>
    </Center>
  );
};

const Secret = () => {
  const at = useAt();
  const hops: [string, string][] = [
    ['order', '注文'],
    ['.__init__', '注文を作る関数'],
    ['.__globals__', 'そのファイルの 変数の一覧'],
    ['.DB_PASSWORD', 'データベースのパスワード'],
  ];
  return (
    <Center gap={30}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        {hops.map(([k, v], i) => (
          <Pop key={k} d={at(0.04 + 0.12 * i)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              {i > 0 && <div style={{ fontSize: 44, color: C.fire }}>→</div>}
              <Card color={i === 3 ? C.red : C.gold} style={{ padding: '16px 22px', textAlign: 'center' }}>
                <Mono size={34} color={i === 3 ? C.red : C.gold}>{k}</Mono>
                <Title size={26} color={C.dim}>{v}</Title>
              </Card>
            </div>
          </Pop>
        ))}
      </div>
      <Arrow down d={at(0.55)} />
      <Pop d={at(0.6)}><GiftCard r={EX.secret} bad="↑ 画面に出すつもりのない値（架空）" width={1100} size={56} /></Pop>
    </Center>
  );
};

const Why = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Pop><Card style={{ width: 460, textAlign: 'center' }}><Title size={44}>値を読む</Title><Title size={32} color={C.dim}>合計・設定・鍵</Title></Card></Pop>
        <Arrow d={at(0.2)} />
        <Pop d={at(0.25)}><Card color={C.gold} style={{ width: 460, textAlign: 'center' }}><Title size={44}>関数を たどる</Title><Title size={32} color={C.dim}>__globals__ など</Title></Card></Pop>
        <Arrow d={at(0.45)} />
        <Pop d={at(0.5)}><Card color={C.red} style={{ width: 480, textAlign: 'center' }}><Title size={44} color={C.red}>コマンドを動かす</Title><Title size={32} color={C.dim}>本物のエンジンでは</Title></Card></Pop>
      </div>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2022-22954</Mono></Pop>
      <Pop d={at(0.15)}><Title size={110}>VMware Workspace ONE Access</Title></Pop>
      <Pop d={at(0.35)}><Title size={50} color={C.fn}>会社のログイン基盤（Identity Manager も）</Title></Pop>
      <Pop d={at(0.55)}><Title size={42} color={C.dim}>サーバーサイド テンプレートインジェクション → コードが実行される（NVD）</Title></Pop>
    </Center>
  );
};
const Cvss = () => {
  const at = useAt();
  return (
    <>
      <CvssCard score="9.8" sev="Critical" source="NVD CVSS 3.1" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログイン不要'], ['UI:N', '相手の操作不要']]} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 250, textAlign: 'center' }}>
        <Pop d={at(0.6)}><Title size={42} color={C.red}>CISA の「悪用を確認した一覧」（KEV）に 2022-04-14 に追加</Title></Pop>
      </div>
    </>
  );
};

const St4 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Actor icon="🧑‍💼" name="店員" />
      <Pop d={at(0.12)}><div style={{ ...paper, width: 1100 }}>
        <div style={{ fontSize: 40, marginBottom: 10 }}>📄 ひな形（書き足さない）</div>
        <div style={row}><span style={slot}>［宛名］</span><span>さまへ</span></div>
        <div style={row}><span style={slot}>［メッセージ］</span></div>
        <Pop d={at(0.5)} style={{ transformOrigin: 'left' }}><div style={{ ...row, color: '#15803d' }}>← ［金庫の番号］も ただの文字として入る</div></Pop>
      </div></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.15) }, { lines: [9], at: at(0.5) }]} fontSize={34} width={1780} maxLines={5} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const box = (r: Rec, d: number) => (
    <Pop d={d}><div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      <Card style={{ width: 760, padding: '16px 24px' }}><Mono size={28} color={C.red}>{r.message}</Mono></Card>
      <Arrow />
      <div style={{ background: '#fffbeb', borderRadius: 14, padding: '14px 24px', width: 860, borderLeft: `12px solid ${GREEN}` }}>
        <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 28, color: '#15803d', wordBreak: 'break-all' }}>{r.card.split('\n')[1]}</div>
      </div>
    </div></Pop>
  );
  return (
    <Center gap={28}>
      <Pop><Label color={GREEN}>直した後（記録）　書いた文 → カードに刷られた文</Label></Pop>
      {box(SO.probe, at(0.05))}
      {box(SO.secret, at(0.25))}
      <Pop d={at(0.55)}><Title size={50} color={GREEN}>{'{{ }} は 文字のまま。合計も パスワードも 出ない'}</Title></Pop>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const rows: [string, string, number][] = [
    ['📁 テンプレートは ファイルの決まったものだけ', '届いた文から テンプレートを作らない', 0.06],
    ['🧱 サンドボックスで _ で始まる名前を たどらせない', 'Jinja2 の SandboxedEnvironment など', 0.3],
    ['🔐 秘密は 差し込みから届く所に置かない', '鍵は 環境変数や 秘密の保管庫へ', 0.6],
  ];
  return (
    <Center gap={30}>
      {rows.map(([a, b, d]) => (
        <Pop key={a} d={at(d)}><Card color={GREEN} style={{ width: 1600, textAlign: 'center' }}><Title size={50}>{a}</Title><Title size={34} color={C.dim}>{b}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={68} color={C.red}>文を テンプレートにつなぐと 命令になる</Title></Pop>
      <Pop d={at(0.45)}><Title size={68} color={GREEN}>文は テンプレートの「値」として渡す</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-1336', 'テンプレートエンジンで使う 特別な記号を 無害にしない'],
        ['OWASP A05:2025', 'インジェクション'],
        ['ASVS V1.3.7', '届いた値から テンプレートを作らない'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Sticker>QUIZ</Sticker>
      <Pop d={at(0.1)}><Title size={56}>直した後のコードに こう書いたら？</Title></Pop>
      <Pop d={at(0.25)}><Msg text={SO.quiz.message} size={48} /></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.5)}><Card style={{ width: 760, height: 200, textAlign: 'center' }}><Label>A</Label><Title size={48}>山田 花子 より</Title></Card></Pop>
        <Pop d={at(0.62)}><Card style={{ width: 760, height: 200, textAlign: 'center' }}><Label>B</Label><Mono size={44}>{'{{ order.to }} より'}</Mono></Card></Pop>
      </div>
    </Center>
  );
};
const Answer = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Title size={84} color={GREEN}>B　文字のまま</Title>
      <Pop d={at(0.1)}><GiftCard r={SO.quiz} title="🎁 カードの見本（直した後・記録）" width={1100} size={52} /></Pop>
      <Pop d={at(0.45)}><Title size={50} color={C.gold}>お客さんの文は「値」。名前が入るのは ひな形の 1 行目だけ</Title></Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="名入れカードの印刷屋" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: MapScene,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab52_template_injection" />,
  code: Code,
  normal: Normal,
  probe: Probe,
  secret: Secret,
  why: Why,
  ch3: () => <ChapterCard no="3" title="実際の事件" />,
  cve: Cve,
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
  outro: () => <OutroCard lab="lab52_template_injection" at={useAt()} />,
};
