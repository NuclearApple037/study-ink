// 웹 앱 빌드: src/app.html(본문) → dist/index.html(완성된 문서) + PWA 파일
// 사용: node scripts/build.mjs   (BUILD_ID 환경 변수가 있으면 버전 표시에 사용)
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';
import { execSync } from 'node:child_process';

const root = new URL('..', import.meta.url).pathname;
const out = root + 'dist/';
let build = process.env.BUILD_ID || '';
if (!build) { try { build = execSync('git rev-parse --short HEAD', { cwd: root }).toString().trim(); } catch { build = 'dev'; } }
build = build.slice(0, 12) + '-' + Date.now().toString(36);

let app = readFileSync(root + 'src/app.html', 'utf8');
// 앱 맨 앞의 <title>, <link> 들은 <head>로 옮긴다
const headBits = [];
app = app.replace(/^\s*((?:<title>[\s\S]*?<\/title>|<link\b[^>]*>)\s*)+/, m => { headBits.push(m.trim()); return ''; });

const html = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="theme-color" content="#2346c4">
<meta name="mobile-web-app-capable" content="yes">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/icon-192.png">
${headBits.join('\n')}
<style>html{color-scheme:light}body{margin:0;font-family:system-ui,sans-serif;font-size:14px}img{max-width:100%}[hidden]{display:none!important}</style>
</head>
<body>
${app}
<script>
window.STUDY_INK_BUILD = ${JSON.stringify(build)};
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
</script>
</body>
</html>
`;

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
writeFileSync(out + 'index.html', html);
cpSync(root + 'web/', out, { recursive: true });
writeFileSync(out + 'sw.js', readFileSync(root + 'web/sw.js', 'utf8').replace('__BUILD__', build));
writeFileSync(out + 'version.txt', build + '\n');
console.log('built', build, '→ dist/');
