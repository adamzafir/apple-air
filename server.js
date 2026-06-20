// Zero-dependency static server for the "Air" parody site.
// Serves /, /1 … /5 (each its own index.html) plus shared assets.
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, 'public');
const PORT = process.env.PORT || 4123;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
  '.map': 'application/json',
};

const server = http.createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split('?')[0]);
  if (urlPath === '/') urlPath = '/index.html';

  let filePath = path.join(ROOT, urlPath);

  // Directory-style routes like /1, /2 -> /1/index.html
  if (!path.extname(filePath)) filePath = path.join(filePath, 'index.html');

  // Keep everything inside ROOT.
  if (!path.resolve(filePath).startsWith(ROOT)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(
        '<!doctype html><meta charset="utf-8"><title>404</title>' +
        '<body style="font:600 21px -apple-system,BlinkMacSystemFont,sans-serif;color:#1d1d1f;display:grid;place-items:center;height:100vh;margin:0;background:#f5f5f7">' +
        '<div style="text-align:center"><svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke="#1d1d1f" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h9a3 3 0 1 0-3-3"/><path d="M3 12h13.5a3 3 0 1 1-3 3"/><path d="M3 16h7a2.4 2.4 0 1 1-2.4 2.4"/></svg>' +
        '<p>This page took a deep breath and left.</p>' +
        '<a href="/" style="color:#06c;text-decoration:none">Back to Air ›</a></div>'
      );
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`\n  Air is live → http://localhost:${PORT}`);
  console.log(`  Variations → /1  /2  /3  /4  /5\n`);
});
