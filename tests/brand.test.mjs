import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
function luminance(hex) {
  const c = hex.replace('#','').match(/../g).map(n => parseInt(n,16)/255).map(n => n<=0.04045 ? n/12.92 : ((n+0.055)/1.055)**2.4);
  return c[0]*0.2126+c[1]*0.7152+c[2]*0.0722;
}
test('brand text pairs meet WCAG AA normal-text contrast', async () => {
  const css = await readFile('brand/tokens.css','utf8');
  const tokens = Object.fromEntries([...css.matchAll(/--([a-z-]+):\s*(#[a-f0-9]{6})/g)].map(m=>[m[1],m[2]]));
  for (const [fg,bg] of [['ink','paper'],['paper','ink'],['link','paper'],['muted','paper'],['on-dark','ink'],['sky','ink']]) {
    const a=luminance(tokens[fg]),b=luminance(tokens[bg]);
    assert((Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)>=4.5,`${fg}/${bg} contrast`);
  }
});
