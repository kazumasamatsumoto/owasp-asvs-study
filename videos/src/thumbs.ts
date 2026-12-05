import type { Thumb } from './parts/Thumbnail';

/** 動画名 → サムネイル。画像の中には < > を書いてよい（使えないのはタイトルと説明だけ） */
export const THUMBS: Record<string, Thumb> = {
  sqlInjection: { cwe: 'CWE-89', title: 'SQL\nインジェクション', hook: '1行で管理者が返ってくる', glyph: "' OR '1'='1", tags: ['SELECT', 'WHERE', 'プレースホルダ'] },
  xss: { cwe: 'CWE-79', title: 'XSS', hook: 'コメント欄でコードが動く', glyph: '<script>', tags: ['コメント欄', 'エスケープ', 'CSP'] },
  idor: { cwe: 'CWE-639', title: 'IDOR', hook: '他人の請求書が見える', glyph: '/invoices/200', tags: ['請求書', '番号', '持ち主'] },
  fileUpload: { cwe: 'CWE-434', title: '危険な\nアップロード', hook: '画像のはずがプログラム', glyph: 'shell.php', tags: ['拡張子', '先頭のバイト', '保存名'] },
  passwordStorage: { cwe: 'CWE-916', title: 'パスワード\nの保存', hook: '28回の試しで割れる', glyph: 'hashlib.md5', tags: ['MD5', 'ソルト', 'scrypt'] },
  sessionFixation: { cwe: 'CWE-384', title: 'セッション\n固定', hook: '攻撃者もログイン状態に', glyph: 'token=831877', tags: ['トークン', 'ログイン', '作り直し'] },
  jwtVerification: { cwe: 'CWE-347', title: 'JWT\n署名検証', hook: 'aliceがadminになる', glyph: 'alice→admin', tags: ['JWT', 'payload', '署名'] },
  securityHeaders: { cwe: 'CWE-693', title: 'セキュリティ\nヘッダ', hook: '知らないサイトが読み出す', glyph: 'evil.example', tags: ['Origin', 'CORS', 'Cookie'] },
  csrf: { cwe: 'CWE-352', title: 'CSRF', hook: '開いただけで50万円送金', glyph: 'to=mallory', tags: ['隠しフォーム', 'Cookie', 'Origin'] },
  pathTraversal: { cwe: 'CWE-22', title: 'パス\nトラバーサル', hook: '置き場所の外が読める', glyph: '../../', tags: ['ファイル名', '../', '置き場所'] },
  commandInjection: { cwe: 'CWE-78', title: 'コマンド\nインジェクション', hook: '秘密のファイルが出る', glyph: '; cat', tags: ['ファイル名', 'secret.env', '引数リスト'] },
  ssrf: { cwe: 'CWE-918', title: 'SSRF', hook: 'クラウドの鍵を取ってくる', glyph: '169.254', tags: ['画像のURL', 'メタデータ', '許可リスト'] },
  deserialization: { cwe: 'CWE-502', title: 'デシリアライズ', hook: 'Cookieでコードが動く', glyph: 'pickle', tags: ['Cookie', 'pickle', 'JSON'] },
  missingAuthorization: { cwe: 'CWE-862', title: '認可チェック\nの欠如', hook: '会員が管理APIを呼べる', glyph: 'call_admin', tags: ['管理画面', 'bob', 'admin'] },
  codeInjection: { cwe: 'CWE-94', title: 'コード\nインジェクション', hook: '電卓でファイルが読める', glyph: 'eval()', tags: ['電卓', 'eval', 'Python'] },
  missingAuthentication: { cwe: 'CWE-306', title: '認証が\nない画面', hook: 'ログインせずに鍵が見える', glyph: '/internal', tags: ['APIキー', 'パスワード', 'ログイン'] },
  rateLimit: { cwe: 'CWE-307', title: '回数制限\nがない', hook: '29回目で入れた', glyph: 'try #29', tags: ['総当たり', 'ロック', '失敗回数'] },
  errorDisclosure: { cwe: 'CWE-209', title: 'エラーで\n情報が漏れる', hook: 'SQL文とサーバー名が出る', glyph: "1001'", tags: ['SQL文', 'サーバー名', '問い合わせ番号'] },
  openRedirect: { cwe: 'CWE-601', title: 'オープン\nリダイレクト', hook: 'ログイン後よそのサイトへ', glyph: '?next=', tags: ['戻り先', 'ログイン', 'サイトの中だけ'] },
  hardcodedCredentials: { cwe: 'CWE-798', title: 'パスワードを\nコードに書く', hook: 'どの店にも管理者で入れる', glyph: 'ADMIN_PASSWORD', tags: ['ソースコード', '環境変数', 'ハッシュ'] },
  xxe: { cwe: 'CWE-611', title: 'XXE', hook: 'ファイルが返ってくる', glyph: '<!ENTITY', tags: ['DOCTYPE', 'SYSTEM', 'file://'] },
  massAssignment: { cwe: 'CWE-915', title: 'マス\nアサインメント', hook: '名前を直して管理者に', glyph: 'role=admin', tags: ['role', 'points', '許可リスト'] },
  predictableRandom: { cwe: 'CWE-330', title: '予測できる\n乱数', hook: 'リセット用URLが当たる', glyph: 'seed(time)', tags: ['random', 'time()', 'secrets'] },
  log4shell: { cwe: 'CVE-2021-44228', title: 'Log4\nShell', hook: 'ログの1行で乗っ取り', glyph: '${jndi:', tags: ['事件編', 'Log4j', 'CVSS 10.0'] },
};
