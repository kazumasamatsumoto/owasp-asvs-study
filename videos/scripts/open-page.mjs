// 手元の HTML ファイルを、手元のブラウザ（Remotion に付いている chrome-headless-shell）で開き、見えている文を JSON で出す。
// 使い方: node scripts/open-page.mjs <作業用の空フォルダ> <html の絶対パス>...
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const [dir, ...files] = process.argv.slice(2);
const chrome = fileURLToPath(new URL('../node_modules/.remotion/chrome-headless-shell/mac-arm64/chrome-headless-shell-mac-arm64/chrome-headless-shell', import.meta.url));
const child = spawn(chrome, ['--remote-debugging-port=0', '--disable-gpu', '--use-mock-keychain', `--user-data-dir=${dir}`, 'about:blank'], { stdio: 'ignore' });
setTimeout(() => { child.kill(); console.error('30 秒で終わらなかった'); process.exit(1); }, 30000).unref();
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const portFile = `${dir}/DevToolsActivePort`;
while (!existsSync(portFile) || !readFileSync(portFile, 'utf8').includes('\n')) await wait(100);
const port = readFileSync(portFile, 'utf8').split('\n')[0];
const [page] = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).filter((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let id = 0;
const send = (method, params = {}) => new Promise((resolve) => {
  const me = ++id;
  ws.addEventListener('message', function on(m) { const d = JSON.parse(m.data); if (d.id === me) { ws.removeEventListener('message', on); resolve(d.result); } });
  ws.send(JSON.stringify({ id: me, method, params }));
});
const out = [];
for (const f of files) {
  await send('Page.navigate', { url: `file://${f}` });
  await wait(1500);
  const r = await send('Runtime.evaluate', { expression: 'JSON.stringify([location.pathname, document.body.innerText])', returnByValue: true });
  const [path, text] = JSON.parse(r.result.value);
  if (!f.endsWith(path) && !path.endsWith(f)) throw new Error(`開けなかった: ${path}`);
  out.push(text.split('\n').filter(Boolean));
}
console.log(JSON.stringify(out));
ws.close();
child.kill();
process.exit(0);
