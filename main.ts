import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';

let input = '';
try { input = readFileSync(0, 'utf8'); } catch {}
let outPath = null;
if (!input) {
  try {
    const f = readdirSync('/input').find((n) => n.endsWith('.in'));
    if (f) {
      input = readFileSync('/input/' + f, 'utf8');
      mkdirSync('/output', { recursive: true });
      outPath = '/output/' + f.slice(0, -3) + '.out';
    }
  } catch {}
}

const lines = input.split('\n');
if (lines.length && lines[lines.length - 1] === '') lines.pop();

const out = new Array(lines.length);
for (let i = 0; i < lines.length; i++) {
  const s = lines[i].replace(/[ \t]/g, '').toUpperCase();
  const a = s.charCodeAt(0), b = s.charCodeAt(1);
  const ccOk = a >= 65 && a <= 90 && b >= 65 && b <= 90;
  const cc = ccOk ? s[0] + s[1] : 'XX';
  let valid = false;
  const len = s.length;
  if (ccOk && len >= 15 && len <= 34) {
    const c2 = s.charCodeAt(2), c3 = s.charCodeAt(3);
    if (c2 >= 48 && c2 <= 57 && c3 >= 48 && c3 <= 57) {
      valid = true;
      // mod-97 over rearranged string s[4..] + s[0..3], letters -> 10..35
      let rem = 0;
      for (let pass = 0; pass < 2 && valid; pass++) {
        const from = pass === 0 ? 4 : 0;
        const to = pass === 0 ? len : 4;
        for (let j = from; j < to; j++) {
          const c = s.charCodeAt(j);
          if (c >= 48 && c <= 57) rem = (rem * 10 + (c - 48)) % 97;
          else if (c >= 65 && c <= 90) rem = (rem * 100 + (c - 55)) % 97;
          else { valid = false; break; }
        }
      }
      if (valid) valid = rem === 1;
    }
  }
  out[i] = cc + (valid ? ' VALID' : ' INVALID');
}

const text = out.length ? out.join('\n') + '\n' : '';
if (outPath) writeFileSync(outPath, text, 'utf8');
else process.stdout.write(text, 'utf8');
