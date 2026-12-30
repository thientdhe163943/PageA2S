// Chạy: node serve.js  ->  http://localhost:8080
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, 'public'), port = process.env.PORT || 8080;
const types = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8',
  json: 'application/json; charset=utf-8', txt: 'text/plain; charset=utf-8', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp',
  ico: 'image/x-icon', woff2: 'font/woff2', mp4: 'video/mp4', mp3: 'audio/mpeg' };
const isFile = f => fs.existsSync(f) && fs.statSync(f).isFile();
http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(req.url.split('?')[0]); } catch { res.writeHead(400); return res.end(); }
  const base = path.join(root, p);
  if (base !== root && !base.startsWith(root + path.sep)) { res.writeHead(403); return res.end(); }
  // Trang gốc dùng đường dẫn không đuôi: /about -> about.html
  const file = [base, base.replace(/[\\/]+$/, '') + '.html', path.join(base, 'index.html')].find(isFile);
  if (!file) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('404'); }
  const size = fs.statSync(file).size;
  const head = { 'Content-Type': types[path.extname(file).slice(1)] || 'application/octet-stream', 'Accept-Ranges': 'bytes' };
  const r = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
  if (r && +r[1] < size) {
    const start = +r[1], end = r[2] ? Math.min(+r[2], size - 1) : size - 1;
    res.writeHead(206, { ...head, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': end - start + 1 });
    return fs.createReadStream(file, { start, end }).pipe(res);
  }
  res.writeHead(200, { ...head, 'Content-Length': size });
  fs.createReadStream(file).pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
