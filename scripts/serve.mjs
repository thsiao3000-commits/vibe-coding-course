// 本機預覽：把 site/ 放在 /vibe-coding-course/ 子路徑，和 GitHub Pages 上一樣
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'site'), base = '/vibe-coding-course/', port = Number(process.env.PORT || 4174);
const type = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.txt': 'text/plain; charset=utf-8' };
http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/' || u === base.slice(0, -1)) { r.writeHead(302, { location: base }); return r.end(); }
  const f = path.join(root, u.startsWith(base) ? u.slice(base.length) || 'index.html' : 'none');
  if (!u.startsWith(base) || !f.startsWith(root + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); return r.end('not found'); }
  r.writeHead(200, { 'content-type': type[path.extname(f)] || 'application/octet-stream', 'content-length': fs.statSync(f).size }); fs.createReadStream(f).pipe(r);
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}${base}`));
