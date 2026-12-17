import { useCurrentFrame } from 'remotion';
import { C, sans } from '../../theme';
import { ChapterCard } from '../../parts/ChapterCard';
import { CodePanel } from '../../parts/CodePanel';
import { Sticker } from '../../parts/Sticker';
import { pop } from '../../parts/motion';
import { useAt } from '../../parts/sceneLength';
import { Actor, Arrow, Card, Center, CvssCard, GREEN, Label, Mono, OutroCard, Pop, RefList, Title } from '../../parts/common';
import * as K from './code';
import REC from '../../../recorded/lab48.json';

type Review = Record<string, string | number>;
const EX = REC.exercise.reviews as Review[];
const SHOWN = REC.solution.fields;
/** 画面に出さないのに届いた、人の情報 */
const PRIVATE = REC.exercise.fields.filter((k) => !SHOWN.includes(k) && !k.endsWith('_id'));
const JA: Record<string, string> = { nickname: 'ニックネーム', full_name: '本名', email: 'メール', phone: '電話番号', password_hash: 'パスワードのハッシュ' };
const FIELD_ORDER = ['nickname', 'stars', 'comment', ...PRIVATE, 'review_id', 'item_id', 'user_id'];

/** 商品ページの画面。API の返事のうち 3 項目だけを使う */
const Page: React.FC<{ reviews: Review[]; width?: number }> = ({ reviews, width = 700 }) => (
  <div style={{ width, background: '#f8fafc', borderRadius: 20, overflow: 'hidden', boxShadow: '0 24px 60px #0008' }}>
    <div style={{ background: '#cbd5e1', padding: '12px 24px', fontFamily: sans, fontWeight: 900, fontSize: 30, color: '#334155' }}>🛒 商品 42 のレビュー</div>
    {reviews.map((r) => (
      <div key={r.nickname} style={{ padding: '18px 28px', borderTop: '2px solid #e2e8f0', fontFamily: sans, color: '#0f172a' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: 36 }}>
          <span>{r.nickname}</span>
          <span style={{ color: '#d97706' }}>{'★'.repeat(Number(r.stars)) + '☆'.repeat(5 - Number(r.stars))}</span>
        </div>
        <div style={{ fontWeight: 500, fontSize: 34 }}>{r.comment}</div>
      </div>
    ))}
  </div>
);

/** 返事の 1 件分。画面に出す項目は緑、出さない人の情報は赤 */
const Body: React.FC<{ review: Review; fields: string[]; width?: number; size?: number; from?: number; step?: number }> = ({ review, fields, width = 900, size = 34, from = 0, step = 0 }) => (
  <Card style={{ width, padding: '22px 34px' }}>
    <Mono size={size} color={C.dim}>{'{'}</Mono>
    {fields.map((k, i) => (
      <Pop key={k} d={from + i * step} style={{ transformOrigin: 'left' }}>
        <div style={{ paddingLeft: 36, lineHeight: 1.45 }}>
          <Mono size={size} color={SHOWN.includes(k) ? GREEN : PRIVATE.includes(k) || k === 'address' ? C.red : C.dim}>{`${JSON.stringify(k)}: ${JSON.stringify(review[k])}`}</Mono>
        </div>
      </Pop>
    ))}
    <Mono size={size} color={C.dim}>{'}'}</Mono>
  </Card>
);

const Hook = () => {
  const at = useAt();
  return (
    <Center row gap={50}>
      <Pop><div><Label>画面</Label><Page reviews={EX} width={660} /></div></Pop>
      <Pop d={at(0.42)}><div><Label>裏で届いた返事（1 件分・記録）</Label><Body review={EX[0]} fields={['nickname', 'stars', 'comment', ...PRIVATE]} width={980} from={at(0.45)} step={at(0.04)} /></div></Pop>
    </Center>
  );
};

const What = () => {
  const at = useAt();
  return (
    <Center gap={36}>
      <Title size={130}>機密情報の露出</Title>
      <Pop d={at(0.25)}><Title size={52} color={C.dim}>見せてはいけない相手に 渡してしまう</Title></Pop>
      <Pop d={at(0.6)}><Title size={64} color={C.gold}>API の「返しすぎ」</Title></Pop>
      <Pop d={at(0.75)}><Sticker>CWE-200</Sticker></Pop>
    </Center>
  );
};

const ROWS: [string, string][] = ['nickname', 'full_name', 'email', 'phone'].map((k) => [JA[k], String(EX[0][k])]);

/** 名簿のコピー。ニックネーム以外に付せん。peel のフレームから順にはがれる */
const Roster: React.FC<{ cover?: number; peel?: number; step?: number }> = ({ cover = 0, peel, step = 10 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 860, background: '#fffbeb', borderRadius: 14, padding: '28px 40px', boxShadow: '0 24px 60px #0008', fontFamily: sans, color: '#1c1917' }}>
      <div style={{ fontWeight: 900, fontSize: 42, marginBottom: 12 }}>📋 名簿のコピー</div>
      {ROWS.map(([k, v], i) => {
        const gone = peel === undefined ? 0 : pop(f, peel + i * step);
        return (
          <div key={k} style={{ position: 'relative', display: 'flex', alignItems: 'center', borderTop: '3px solid #d6d3d1', height: 92, fontSize: 40 }}>
            <div style={{ width: 290, fontWeight: 500, color: '#57534e' }}>{k}</div>
            <div style={{ fontWeight: 900 }}>{v}</div>
            {i > 0 && (
              <div style={{ position: 'absolute', left: 276, top: 8, opacity: 1 - Math.min(1, gone), transform: `translate(${gone * 180}px, ${-gone * 60}px) rotate(${gone * 25}deg)` }}>
                <Pop d={cover + i * 4}><div style={{ width: 490, height: 74, background: '#fde047', boxShadow: '4px 6px 10px #0004' }} /></Pop>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

const St1 = () => {
  const at = useAt();
  return (
    <Center row gap={70}>
      <Actor icon="🙋" name="たずねる人" />
      <Pop d={at(0.25)}><Card color={C.gold} style={{ width: 760, textAlign: 'center' }}><Title size={50}>感想を書いた人の</Title><Title size={64} color={C.gold}>ニックネームは？</Title></Card></Pop>
      <Actor icon="🧑‍💼" name="受付の係" d={at(0.08)} />
    </Center>
  );
};
const St2 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Actor icon="🧑‍💼" name="受付の係" />
      <Arrow d={at(0.15)} />
      <Pop d={at(0.2)}><Roster cover={at(0.6)} /></Pop>
    </Center>
  );
};
const St3 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop><Roster cover={-60} peel={at(0.06)} step={at(0.09)} /></Pop>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, width: 600 }}>
        <Actor icon="🙋" name="たずねた人" />
        <Pop d={at(0.3)}><Title size={50} color={C.gold}>紙は もう手の中</Title></Pop>
        <Pop d={at(0.62)}><Title size={60} color={C.red}>ぜんぶ 読み放題</Title></Pop>
      </div>
    </Center>
  );
};

const Map = () => {
  const at = useAt();
  const rows: [string, string, string][] = [
    ['🧑‍💼 受付の係', 'API', 'サーバーの側のプログラム'],
    ['📋 名簿のコピー', 'API の返事', 'JSON'],
    ['🟨 付せん', '画面で表示しないこと', 'JavaScript や CSS'],
  ];
  return (
    <Center gap={30}>
      {rows.map(([a, b, c], i) => (
        <Pop key={a} d={at([0.02, 0.22, 0.52][i])}>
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
      <CodePanel snippet={K.BEFORE} steps={[{ lines: [], at: 0 }, { lines: [8], at: at(0.3) }, { lines: [13], at: at(0.66) }]} fontSize={34} width={1720} maxLines={9} />
    </Center>
  );
};

const Screen = () => {
  const at = useAt();
  return (
    <Center row gap={70}>
      <Pop d={at(0.15)}><Page reviews={EX} width={860} /></Pop>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center' }}>
        <Pop><Title size={46} color={C.dim}>👤 ログインしていない</Title></Pop>
        <Pop d={at(0.62)}><Title size={46}>画面で使う項目</Title></Pop>
        <Pop d={at(0.72)}><Title size={150} color={GREEN}>{SHOWN.length}</Title></Pop>
        <Pop d={at(0.78)}><Title size={40} color={C.dim}>ニックネーム・星・感想</Title></Pop>
      </div>
    </Center>
  );
};

const Attack = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <Pop><div><Label>届いた返事の 1 件目（記録）</Label><Body review={EX[0]} fields={FIELD_ORDER} width={1060} size={35} from={at(0.06)} step={at(0.03)} /></div></Pop>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center', width: 560 }}>
        <Pop d={at(0.28)}><Title size={130} color={C.red}>{`${REC.exercise.fields.length} 項目`}</Title></Pop>
        {PRIVATE.map((k, i) => (
          <Pop key={k} d={at(0.44 + i * 0.1)}><Title size={50} color={C.red}>{JA[k]}</Title></Pop>
        ))}
      </div>
    </Center>
  );
};

const Dev = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Pop><Title size={54}>🔧 特別な道具は いらない</Title></Pop>
      <Pop d={at(0.35)}>
        <div style={{ width: 1560, background: C.panel, border: `3px solid ${C.line}`, borderRadius: 20, overflow: 'hidden' }}>
          <div style={{ display: 'flex', gap: 50, padding: '18px 34px', background: '#20202c' }}>
            {['要素', 'コンソール', '通信'].map((t) => <Title key={t} size={38} color={t === '通信' ? C.gold : C.dim}>{t}</Title>)}
          </div>
          <div style={{ padding: '24px 34px', lineHeight: 1.6 }}>
            {PRIVATE.slice(0, 3).map((k, i) => (
              <Pop key={k} d={at(0.6 + i * 0.06)} style={{ transformOrigin: 'left' }}><Mono size={42} color={C.red}>{`${JSON.stringify(k)}: ${JSON.stringify(EX[0][k])}`}</Mono></Pop>
            ))}
          </div>
        </div>
      </Pop>
      <Pop d={at(0.35)}><Label>ブラウザの開発者ツール（イメージ。中身は記録）</Label></Pop>
    </Center>
  );
};

const Scale = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 50 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {['商品 42', '商品 43', '商品 44', '…'].map((t, i) => (
            <Pop key={t} d={at(0.05 + i * 0.06)}><Card style={{ width: 420, textAlign: 'center', padding: '14px 24px' }}><Title size={46}>{t}</Title></Card></Pop>
          ))}
        </div>
        <Arrow d={at(0.32)} />
        <Pop d={at(0.38)}>
          <Card color={C.red} style={{ width: 1000 }}>
            <Title size={46} color={C.red}>📋 集まった名簿</Title>
            {EX.map((r) => <div key={r.email} style={{ textAlign: 'center', marginTop: 16 }}><Mono size={36}>{`${r.full_name}  ${r.phone}`}</Mono></div>)}
          </Card>
        </Pop>
      </div>
      <Pop d={at(0.68)}><Title size={50} color={C.gold}>画面は正しい → 気づきにくい</Title></Pop>
    </Center>
  );
};

const Cve = () => {
  const at = useAt();
  return (
    <Center gap={30}>
      <Pop><Mono size={64} color={C.gold}>CVE-2017-5487</Mono></Pop>
      <Pop d={at(0.25)}><Title size={130}>WordPress 4.7</Title></Pop>
      <Pop d={at(0.6)}><Title size={44} color={C.dim}>ブログやサイトを作るソフト ・ 2017 年 1 月公表</Title></Pop>
    </Center>
  );
};
const Cve2 = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 50 }}>
        <Actor icon="👤" name="ログインなし" />
        <Arrow d={at(0.25)} />
        <Pop d={at(0.28)}><Card style={{ width: 560, textAlign: 'center' }}><Title size={54}>REST API</Title><Mono size={32} color={C.gold}>wp-json/wp/v2/users</Mono></Card></Pop>
        <Arrow d={at(0.5)} />
        <Pop d={at(0.54)}><Card color={C.red} style={{ width: 540, textAlign: 'center' }}><Title size={48} color={C.red}>公開の記事を書いた<br />利用者の一覧</Title></Card></Pop>
      </div>
      <Pop d={at(0.76)}><Card color={GREEN} style={{ width: 1100, textAlign: 'center' }}><Title size={48} color={GREEN}>4.7.1 で 返す範囲を絞った → 更新する</Title></Card></Pop>
    </Center>
  );
};
const Cvss = () => {
  const at = useAt();
  return <CvssCard score="5.3" sev="Medium" at={at} source="NVD CVSS 3.0" chips={[['AV:N', 'ネットワーク越し'], ['PR:N', 'ログイン不要'], ['C:L', '情報の一部が漏れる']]} />;
};

const St4 = () => {
  const at = useAt();
  return (
    <Center row gap={60}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <Actor icon="🧑‍💼" name="受付の係" />
        <Pop d={at(0.04)}><Title size={44} color={C.dim}>📋 名簿は 渡さない</Title></Pop>
      </div>
      <Arrow d={at(0.3)} />
      <Pop d={at(0.35)}>
        <div style={{ width: 760, background: '#fffbeb', borderRadius: 14, padding: '40px', boxShadow: '0 24px 60px #0008', textAlign: 'center' }}>
          <Title size={44} color="#57534e">📝 新しいメモ</Title>
          <div style={{ marginTop: 20 }}><Title size={80} color="#1c1917">{EX[0].nickname}</Title></div>
        </div>
      </Pop>
      <Pop d={at(0.72)}><Title size={50} color={GREEN}>はがす物が<br />ない</Title></Pop>
    </Center>
  );
};

const Fix = () => {
  const at = useAt();
  return (
    <Center>
      <CodePanel snippet={K.FIX} steps={[{ lines: [], at: 0 }, { lines: [9], at: at(0.15) }]} fontSize={33} width={1760} maxLines={9} />
    </Center>
  );
};

const FixRec = () => {
  const at = useAt();
  const r = REC.solution.reviews as Review[];
  return (
    <Center row gap={60}>
      <Pop d={at(0.05)}>
        <div>
          <Label color={GREEN}>直した後に届いた返事の 1 件目（記録）</Label>
          <Body review={r[0]} fields={REC.solution.fields} width={900} size={38} />
          <div style={{ marginTop: 30 }}><Title size={60} color={GREEN}>{`${REC.exercise.fields.length} 項目 → ${REC.solution.fields.length} 項目`}</Title></div>
        </div>
      </Pop>
      <Pop d={at(0.6)}><div><Label>画面は 同じ</Label><Page reviews={r} width={720} /></div></Pop>
    </Center>
  );
};

const Deny = () => {
  const at = useAt();
  const leak = String((REC.denylist_after.reviews as Review[])[0].address);
  return (
    <Center gap={30}>
      <Pop d={at(0.3)}><Label color={C.gold}>利用者の表に「住所」の列が増えた後（記録）</Label></Pop>
      <div style={{ display: 'flex', gap: 50 }}>
        <Pop><Card color={C.red} style={{ width: 820, height: 430, textAlign: 'center' }}>
          <Title size={52} color={C.red}>❌ 消す項目を並べる</Title>
          <div style={{ margin: '24px 0' }}><Title size={36} color={C.dim}>本名・メール・電話・ハッシュを消す</Title></div>
          <Pop d={at(0.48)}><Mono size={40} color={C.red}>{`"address":\n"${leak}"`}</Mono><div style={{ marginTop: 20 }}><Title size={46} color={C.red}>住所が 外へ出た</Title></div></Pop>
        </Card></Pop>
        <Pop d={at(0.72)}><Card color={GREEN} style={{ width: 820, height: 430, textAlign: 'center' }}>
          <Title size={52} color={GREEN}>✅ 返す項目を並べる</Title>
          <div style={{ margin: '24px 0' }}><Title size={36} color={C.dim}>ニックネーム・星・感想を返す</Title></div>
          <Mono size={40} color={GREEN}>{REC.solution_after.fields.join('\n')}</Mono>
          <div style={{ marginTop: 16 }}><Title size={46} color={GREEN}>3 項目のまま</Title></div>
        </Card></Pop>
      </div>
    </Center>
  );
};

const Recap = () => {
  const at = useAt();
  return (
    <Center gap={44}>
      <Pop d={at(0.08)}><Title size={72} color={C.gold}>画面で隠しても 届いていれば読める</Title></Pop>
      <Pop d={at(0.5)}><Title size={72} color={GREEN}>返す項目を サーバーの側で選ぶ</Title></Pop>
    </Center>
  );
};

const Refs = () => {
  const at = useAt();
  return (
    <RefList
      at={at}
      refs={[
        ['CWE-200', '権限のない者への機密情報の露出'],
        ['OWASP A01:2025', 'アクセス制御の不備'],
        ['ASVS V15.3.1', '必要な項目だけを返す'],
        ['ASVS V14.2.6', '最小限の機微データだけを返す'],
      ]}
    />
  );
};

const Quiz = () => {
  const at = useAt();
  return (
    <Center gap={34}>
      <Sticker>QUIZ</Sticker>
      <Pop d={at(0.1)}><Title size={60}>🔒 HTTPS で 暗号化している</Title></Pop>
      <Pop d={at(0.34)}><Title size={50} color={C.dim}>直す前のコードでも 電話番号は読まれない？</Title></Pop>
      <div style={{ display: 'flex', gap: 40 }}>
        <Pop d={at(0.6)}><Card style={{ width: 560, textAlign: 'center' }}><Label>A</Label><Title size={52}>読まれない</Title></Card></Pop>
        <Pop d={at(0.7)}><Card style={{ width: 560, textAlign: 'center' }}><Label>B</Label><Title size={52}>読まれる</Title></Card></Pop>
      </div>
    </Center>
  );
};
const Answer = () => {
  const at = useAt();
  return (
    <Center gap={50}>
      <Title size={100} color={C.red}>B　読まれる</Title>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <Actor icon="🖥️" name="サーバー" d={at(0.12)} />
        <Pop d={at(0.22)}><Card color={GREEN} style={{ width: 560, textAlign: 'center' }}><Title size={46} color={GREEN}>🔒 通信の途中</Title><Title size={38} color={C.dim}>HTTPS が守る</Title></Card></Pop>
        <Arrow d={at(0.5)} />
        <Pop d={at(0.55)}><Card color={C.red} style={{ width: 640, textAlign: 'center' }}><Title size={40} color={C.red}>🌐 受け取った人のブラウザ</Title><Mono size={36}>{`"phone": "${EX[0].phone}"`}</Mono></Card></Pop>
      </div>
    </Center>
  );
};

export const SCENES: Record<string, React.FC> = {
  hook: Hook,
  what: What,
  ch1: () => <ChapterCard no="1" title="付せんで隠した名簿" />,
  st1: St1,
  st2: St2,
  st3: St3,
  map: Map,
  ch2: () => <ChapterCard no="2" title="実際に動かしてみる" sub="labs/lab48_excess_data" />,
  code: Code,
  screen: Screen,
  attack: Attack,
  dev: Dev,
  scale: Scale,
  ch3: () => <ChapterCard no="3" title="実際の脆弱性" />,
  cve: Cve,
  cve2: Cve2,
  cvss: Cvss,
  ch4: () => <ChapterCard no="4" title="防ぐには" />,
  st4: St4,
  fix: Fix,
  fixRec: FixRec,
  deny: Deny,
  recap: Recap,
  refs: Refs,
  quiz: Quiz,
  answer: Answer,
  outro: () => <OutroCard lab="lab48_excess_data" at={useAt()} />,
};
