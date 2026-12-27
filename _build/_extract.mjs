// 从内联成品 index.html 抽回“可编辑源”：把第一段 <script>（three.js）替换成 <script src="three.min.js"></script>
// 用法: node _extract.mjs [成品 index.html 路径]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const base = join(here, '..');
const target = process.argv[2] || join(base, 'index.html');
const s = readFileSync(target, 'utf8');
const i1 = s.indexOf('<script>');
const j1 = s.indexOf('</script>', i1);
const i2 = s.indexOf('<script>', j1 + 9);
const j2 = s.indexOf('</script>', i2);
if (i1 < 0 || j1 < 0 || i2 < 0 || j2 < 0) { console.error('script blocks not found'); process.exit(1); }
const before = s.slice(0, i1);
const mid = s.slice(j1 + 9, i2);
const main = s.slice(i2 + 8, j2);
const after = s.slice(j2 + 9);
const src = before + '<script src="three.min.js"></script>' + mid + '<script>' + main + '</script>' + after;
mkdirSync(join(here, 'src'), { recursive: true });
writeFileSync(join(here, 'src', 'index.html'), src);
writeFileSync(join(here, '_check.js'), main);
console.log('extracted main script bytes', Buffer.byteLength(main), '| src/index.html bytes', Buffer.byteLength(src), '| has </script in main:', main.indexOf('</script>') >= 0);