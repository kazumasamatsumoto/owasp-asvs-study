import { useCurrentFrame } from 'remotion';
import { C } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { shake } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab20.json';

type Side = { found: { line: number; text: string }[]; leaked: string | null; tried: string; attacker: Record<'A' | 'B', boolean>; owner: Record<'A' | 'B', boolean>; quiz_empty_env: boolean };
const EX = REC.exercise as Side;
const SO = REC.solution as Side;

/** お店 1 つぶんの結果 */
const ShopResult: React.FC<{ shop: string; who: string; pw: string; ok: boolean; d?: number; good?: boolean }> = ({ shop, who, pw, ok, d = 0, good }) => {
  const color = good ? (ok ? GREEN : C.red) : ok ? C.red : GREEN;
  return (
    <Pop d={d}>
      <Card color={color} style={{ width: 760, textAlign: 'center' }}>
        <Title size={56}>{`🏪 ${shop} 店`}</Title>
        <Label>{who}</Label>
        <Mono size={34} color={C.dim}>{`admin / ${pw}`}</Mono>
        <Title size={56} color={color}>{ok ? '入れた' : '入れない'}</Title>
      </Card>
    </Pop>
  );
};

const Safe: React.FC<{ label: string; open?: boolean; color?: string }> = ({ label, open, color = C.line }) => (
  <Card color={color} style={{ width: 300, textAlign: 'center', padding: '18px 20px' }}>
    <div style={{ fontSize: 90 }}>{open ? '🔓' : '🔒'}</div>
    <Title size={36}>{label}</Title>
  </Card>
);

const Manual: React.FC<{ text: string; color?: string }> = ({ text, color = C.line }) => (
  <Card color={color} style={{ width: 560, textAlign: 'center', background: '#fdf6e3' }}>
    <div style={{ fontSize: 28, color: '#555', fontWeight: 700 }}>📘 全店マニュアル</div>
    <div style={{ fontSize: 44, color: '#111', fontWeight: 900 }}>{text}</div>
  </Card>
);

const Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={30}>
      <Pop><Title size={60}>コードを読んだだけで</Title></Pop>
      <div style={{ display: 'flex', gap: 40, transform: `translateX(${shake(f, at(0.5), 14, 14)}px)` }}>
        <ShopResult shop="A" who="攻撃者（記録）" pw={EX.tried} ok={EX.attacker.A} d={at(0.2)} />
        <ShopResult shop="B" who="攻撃者（記録）" pw={EX.tried} ok={EX.attacker.B} d={at(0.35)} />
      </div>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={100}>パスワードをコードに書く</Title>
      <Pop d={at(0.2)}><Title size={52} color={C.dim}>コードを読める人なら 誰でも入れる</Title></Pop>
      <Pop d={at(0.5)}><Sticker>CWE-798</Sticker></Pop>
    </Center>
  );
};

const Shop1 = () => {
  const at = useAt();
  return (
    <Center row gap={30}>
      {['渋谷店', '新宿店', '池袋店', '横浜店'].map((s, i) => (
        <Pop key={s} d={at(0.1 + i * 0.12)}><Safe label={s} /></Pop>
      ))}
    </Center>
  );
};

const Shop2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Manual text="金庫の番号：4 8 1 5" /></Pop>
      <Pop d={at(0.4)}><Title size={46} color={C.dim}>全店に配っている</Title></Pop>
    </Center>
  );
};

const Shop3 = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Center gap={36}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
        <Actor icon="🦹" name="1 冊 手に入れた" size={120} />
        <Arrow d={at(0.15)} />
        <Pop d={at(0.2)}><Manual text="4 8 1 5" color={C.red} /></Pop>
      </div>
      <div style={{ display: 'flex', gap: 30, transform: `translateX(${shake(f, at(0.6), 12, 12)}px)` }}>
        {['渋谷店', '新宿店', '池袋店', '横浜店'].map((s, i) => (
          <Pop key={s} d={at(0.45 + i * 0.08)}><Safe label={s} open color={C.red} /></Pop>
        ))}
      </div>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['📘 マニュアル', 'プログラムのコード', 'exercise.py'],
    ['🔢 金庫の番号', '管理者のパスワード', 'ADMIN_PASSWORD'],
    ['🏪 お店', 'プログラムを置いたサーバー', 'A 店・B 店'],
  ];
  return (
    <Center gap={22}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at(0.05 + i * 0.25)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 36, width: 1600 }}>
            <Card style={{ width: 500, padding: '16px 28px' }}><Title size={42}>{a}</Title></Card>
            <div style={{ fontSize: 56, color: C.fire }}>＝</div>
            <Card color={C.fire} style={{ flex: 1, padding: '12px 28px' }}>
              <Title size={42}>{b}</Title>
              <div style={{ textAlign: 'center' }}><Mono size={28} color={C.dim}>{c}</Mono></div>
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
    <Center row gap={40}>
      <Pop><Card style={{ width: 440, textAlign: 'center' }}><Title size={46}>秘密を</Title></Card></Pop>
      <Arrow d={at(0.2)} />
      <Pop d={at(0.25)}><Card style={{ width: 440, textAlign: 'center' }}><Title size={46}>配るものに書く</Title></Card></Pop>
      <Arrow d={at(0.45)} />
      <Pop d={at(0.5)}><Card color={C.red} style={{ width: 440, textAlign: 'center' }}><Title size={46} color={C.red}>一緒に漏れる</Title></Card></Pop>
    </Center>
  );
};

const Code = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.BEFORE} highlight={[7]} at={at(0.3)} fontSize={36} width={1780} />
    </Center>
  );
};

const Code2 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.LOGIN} highlight={[17]} at={at(0.2)} fontSize={30} width={1820} />
    </Center>
  );
};

const Step1 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={50} color={C.dim}>① コードから PASSWORD = の行を探す（記録）</Title></Pop>
      {EX.found.map((r, i) => (
        <Pop key={r.line} d={at(0.25 + i * 0.1)}>
          <Card color={C.red} style={{ width: 1500 }}>
            <Label>{`exercise.py の ${r.line} 行目`}</Label>
            <Mono size={48} color={C.red}>{r.text}</Mono>
          </Card>
        </Pop>
      ))}
      <Pop d={at(0.6)}><Title size={46}>{`見つかったのは ${EX.found.length} 行`}</Title></Pop>
    </Center>
  );
};

const Step2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={50} color={C.dim}>② 見つけたパスワードで 管理者に（直す前・記録）</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <ShopResult shop="A" who="攻撃者" pw={EX.tried} ok={EX.attacker.A} d={at(0.2)} />
        <ShopResult shop="B" who="攻撃者" pw={EX.tried} ok={EX.attacker.B} d={at(0.45)} />
      </div>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2022-26138</Mono></Pop>
      <Pop d={at(0.12)}><Title size={96}>Questions For Confluence</Title></Pop>
      <Pop d={at(0.3)}><Title size={44} color={C.dim}>Atlassian Confluence に入れるアプリ（2.7.34・2.7.35・3.0.2）</Title></Pop>
    </Center>
  );
};

const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={28}>
      <Pop>
        <Card color={C.red} style={{ width: 1400 }}>
          <Label>アプリを入れると 作られる利用者</Label>
          <Mono size={56}>disabledsystemuser</Mono>
          <Title size={44} color={C.red}>パスワードは コードに書かれた決まったもの</Title>
        </Card>
      </Pop>
      <Pop d={at(0.5)}><Sticker color={C.red}>知っていれば 誰でもログインできた</Sticker></Pop>
    </Center>
  );
};

const Cvss = () => {
  const at = useAt();
  return <CvssCard score="9.8" sev="Critical" at={at} chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログイン不要'], ['KEV', 'CISA が悪用を確認']]} />;
};

const Shop4 = () => {
  const at = useAt();
  return (
    <Center row gap={40}>
      <Pop><Manual text="番号は 封筒を見る" color={GREEN} /></Pop>
      <Arrow d={at(0.3)} />
      <Pop d={at(0.35)}><Card color={GREEN} style={{ width: 420, textAlign: 'center' }}><div style={{ fontSize: 100 }}>✉️</div><Title size={40}>店長だけが持つ</Title></Card></Pop>
    </Center>
  );
};

const Shop5 = () => {
  const at = useAt();
  const codes = ['2 9 0 7', '6 1 3 8', '5 5 2 0', '9 0 4 6'];
  return (
    <Center gap={30}>
      <div style={{ display: 'flex', gap: 30 }}>
        {['渋谷店', '新宿店', '池袋店', '横浜店'].map((s, i) => (
          <Pop key={s} d={at(0.05 + i * 0.1)}>
            <div style={{ textAlign: 'center' }}><Safe label={s} color={GREEN} /><Mono size={30} color={C.dim}>{codes[i]}</Mono></div>
          </Pop>
        ))}
      </div>
      <Pop d={at(0.6)}><Sticker color={GREEN}>マニュアルが漏れても 開かない</Sticker></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} highlight={[15, 16]} at={at(0.2)} fontSize={32} width={1800} />
    </Center>
  );
};

const Fix2 = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [17, 18], at: at(0.05) }, { lines: [19, 20, 21], at: at(0.45) }]} fontSize={32} width={1800} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  return (
    <Center gap={24}>
      <Pop>
        <Card color={GREEN} style={{ width: 1500, textAlign: 'center' }}>
          <Label>直した後：solution.py で PASSWORD = の行を探す（記録）</Label>
          <Title size={50} color={GREEN}>{`見つかったのは ${SO.found.length} 行`}</Title>
        </Card>
      </Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <ShopResult shop="A" who="攻撃者（前の版のパスワード）" pw={SO.tried} ok={SO.attacker.A} d={at(0.35)} />
        <ShopResult shop="B" who="攻撃者（前の版のパスワード）" pw={SO.tried} ok={SO.attacker.B} d={at(0.5)} />
      </div>
    </Center>
  );
};

const FixRec2 = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Title size={50} color={C.dim}>各店の管理者が 自分の店のパスワードで（直した後・記録）</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <ShopResult shop="A" who="A 店の管理者" pw="（A 店だけの秘密）" ok={SO.owner.A} d={at(0.2)} good />
        <ShopResult shop="B" who="B 店の管理者" pw="（B 店だけの秘密）" ok={SO.owner.B} d={at(0.4)} good />
      </div>
    </Center>
  );
};

const Layers = () => {
  const at = useAt();
  const items = ['鍵の保管庫（シークレットマネージャー）', '定期的に入れ替える', 'コードに秘密が混ざっていないか検査'];
  return (
    <Center gap={22}>
      <Pop><Label>本番では</Label></Pop>
      {items.map((t, i) => (
        <Pop key={t} d={at(0.15 + i * 0.2)}><Card color={C.gold} style={{ width: 1300, textAlign: 'center', padding: '18px 30px' }}><Title size={50}>{t}</Title></Card></Pop>
      ))}
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={40}>
      <Pop><Title size={66} color={C.red}>コードに書いた秘密 → コードと一緒に漏れる</Title></Pop>
      <Pop d={at(0.45)}><Title size={66} color={GREEN}>秘密はコードの外に 場所ごとに置く</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-798', 'ハードコードされた認証情報'],
        ['OWASP Top 10:2025 A07', 'Authentication Failures'],
        ['ASVS V13.3.1', '秘密は秘密を管理する仕組みに置く'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Sticker>QUIZ</Sticker>
      <Card style={{ width: 1400 }}>
        <Label>直した後のプログラム・設定を置き忘れたお店</Label>
        <Mono size={56}>{`admin / ${SO.tried}`}</Mono>
      </Card>
      <Pop d={at(0.5)}><Title size={70}>入れる？</Title></Pop>
    </Center>
  );
};

const Answer = () => {
  const at = useAt();
  return (
    <Center gap={26}>
      <Title size={70} color={GREEN}>入れない</Title>
      <Pop d={at(0.15)}>
        <Card style={{ width: 1400 }}>
          <Label>設定が空のお店（記録）</Label>
          <Title size={46} color={GREEN}>{`直した後：${SO.quiz_empty_env ? '入れた' : '入れない'}`}</Title>
          <Title size={46} color={C.red}>{`直す前：${EX.quiz_empty_env ? '入れた' : '入れない'}`}</Title>
        </Card>
      </Pop>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="チェーン店の金庫で考える" />,
  shop1: Shop1,
  shop2: Shop2,
  shop3: Shop3,
  map: Map,
  core: Core,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab20_hardcoded_credentials" />,
  code: Code,
  code2: Code2,
  step1: Step1,
  step2: Step2,
  ch3: () => <ChapterCard no="3" title="実際に起きた事件" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  shop4: Shop4,
  shop5: Shop5,
  fix: Fix,
  fix2: Fix2,
  fixRec: FixRec,
  fixRec2: FixRec2,
  layers: Layers,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab20_hardcoded_credentials" at={useAt()} />,
};
