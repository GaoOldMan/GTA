// 把 _build/src/index.html 里 <script src="three.min.js"></script> 换成内联 three.js，输出单文件成品
// 格式与历史成品逐字节一致：<script>\n + three.min.js + \n</script>
// 用法: node inline.mjs [输出路径，默认 ../index.html]
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const base = join(here, '..');
const src = readFileSync(join(here, 'src', 'index.html'), 'utf8');
const three = readFileSync(join(here, 'src', 'three.min.js'), 'utf8');
const TAG = '<script src="three.min.js"></script>';
const k = src.indexOf(TAG);
if (k < 0) { console.error('three placeholder not found'); process.exit(1); }
const out = src.slice(0, k) + '<script>\n' + three + '\n</script>' + src.slice(k + TAG.length);
const outPath = process.argv[2] || join(base, 'index.html');
writeFileSync(outPath, out);
console.log('has </script in three:', three.indexOf('</script>') >= 0, '| new index.html bytes', Buffer.byteLength(out), '→', outPath);