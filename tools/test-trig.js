// node tools/test-trig.js — checks the Trig Trail game logic with the same src files the site uses.
//  1. every level builds, its tags exist, choice questions have exactly one correct option
//  2. every numeric answer is re-derived by a DIFFERENT method (law of sines / compass vectors), including
//     thousands of random replay variants, and the prompt shown to the student really contains the numbers used
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const src = ['tags.js', 'trigdata.js', 'trig.js'].map(f => fs.readFileSync(path.join(root, 'src', f), 'utf8')).join('\n');
const pre = `const window={};const REG=[];const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const pick=a=>a[R(0,a.length-1)];
const shuffle=a=>a;const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));`;
const { REG, TAXO, TRIGQ, T } = vm.runInNewContext(pre + src + ';({REG,TAXO,TRIGQ,T:window.__trig})', { Math, String, Array, Object, Set, Map, Number, JSON });
const G = REG.find(g => g.id === 'trig');
let bad = 0, n = 0;
const fail = m => { bad++; if (bad < 25) console.log('BAD', m); };
const rad = d => d * Math.PI / 180, S = d => Math.sin(rad(d));

/* independent right-triangle solver: law of sines, sides a (opp A), b (opp B=90-A), c (opp C=90) */
function lawOfSines(theta, knownLetter, kv) {
  const oppAngle = { a: theta, b: 90 - theta, c: 90 };
  const k = kv / S(oppAngle[knownLetter]);
  return { a: k * S(oppAngle.a), b: k * S(oppAngle.b), c: k * S(oppAngle.c) };
}
const LET = { opp: 'a', adj: 'b', hyp: 'c' };
const NAME2 = { AB: 'c', BC: 'a', AC: 'b' };
const round1 = x => Math.floor(x * 10 + 0.5) / 10;
const tieClose = x => Math.abs(((x * 10) - Math.floor(x * 10)) - 0.5) < 0.04;

/* 1. structure */
if (G.levels.length !== TRIGQ.length) fail('level count mismatch');
for (let lv = 1; lv <= G.levels.length; lv++) {
  const q = TRIGQ[lv - 1], m = G.qmeta(lv);
  if (m.tags.some(t => !TAXO[t])) fail(`level ${lv}: unknown tag`);
  if (!(m.diff >= 1 && m.diff <= 10)) fail(`level ${lv}: bad difficulty`);
  const c = T.QT['L' + lv]();
  n++;
  if (!c.q || c.ex == null || c.ans == null) fail(`level ${lv}: incomplete question`);
  if (q.kind === 'choice') {
    if (!c.after || !c.nopad) fail(`level ${lv}: choice question needs after()/nopad`);
    if (!(q.correct >= 0 && q.correct < q.options.length) || new Set(q.options).size !== q.options.length) fail(`level ${lv}: options`);
    if (c.ans !== q.correct) fail(`level ${lv}: answer index`);
  } else {
    if (c.ans !== q.answer.value) fail(`level ${lv}: first play must be the checked bank answer`);
  }
  if (!c.meta || !c.meta.tags.length || c.meta.qt !== q.id) fail(`level ${lv}: question meta`);
}

/* 2. numeric answers re-derived independently — canonical question, then many random variants */
let variants = 0;
function checkSidePrompt(prompt, ans, lv, tag) {
  const m = /angle A = ([\d.]+)° and (AB|BC|AC) = ([\d.]+) (cm|m)\. Find (AB|BC|AC)\./.exec(prompt);
  if (!m) return fail(`${tag} level ${lv}: cannot parse prompt: ${prompt}`);
  const th = +m[1], kn = NAME2[m[2]], kv = +m[3], fd = NAME2[m[5]];
  const sides = lawOfSines(th, kn, kv);
  if (!(Math.abs(sides.a ** 2 + sides.b ** 2 - sides.c ** 2) < 1e-9 * sides.c ** 2)) fail(`${tag} level ${lv}: pythagoras`);
  const want = round1(sides[fd]);
  if (Math.abs(want - ans) > 1e-9) fail(`${tag} level ${lv}: ${prompt} → game says ${ans}, law of sines says ${want}`);
  if (tieClose(sides[fd])) fail(`${tag} level ${lv}: answer on a rounding boundary`);
}
function checkBearingPrompt(prompt, ans, lv, tag) {
  const m = /sails ([\d]+) km on a bearing of (\d{3})°\. How far (north|east)/.exec(prompt);
  if (!m) return fail(`${tag} level ${lv}: cannot parse prompt: ${prompt}`);
  const d = +m[1], b = +m[2], theta = rad(90 - b);                      /* compass bearing → ordinary angle from the east axis */
  const east = d * Math.cos(theta), north = d * Math.sin(theta);
  const want = round1(m[3] === 'north' ? north : east);
  if (Math.abs(want - ans) > 1e-9) fail(`${tag} level ${lv}: ${prompt} → game says ${ans}, vectors say ${want}`);
}
for (let lv = 1; lv <= TRIGQ.length; lv++) {
  const q = TRIGQ[lv - 1];
  if (q.kind !== 'numeric') continue;
  const first = (() => { const c = T.TRIGQ && null; return null; })();
  // canonical (bank) question
  if (q.variant && q.variant.t === 'side') checkSidePrompt(q.prompt, q.answer.value, lv, 'canonical');
  if (q.variant && q.variant.t === 'bearing') checkBearingPrompt(q.prompt, q.answer.value, lv, 'canonical');
  // variants
  if (q.variant) for (let i = 0; i < 400; i++) {
    const v = T.variantOf(q);
    if (!v) { fail(`level ${lv}: no variant produced`); break; }
    variants++;
    if (q.variant.t === 'side') {
      checkSidePrompt(v.prompt, v.ans, lv, 'variant');
      const mm = /angle A = ([\d.]+)° and (AB|BC|AC) = ([\d.]+)/.exec(v.prompt);
      if (!v.explain.join(' ').includes(`${mm[1]}°`) || !v.explain.join(' ').includes(mm[3])) fail(`level ${lv}: explanation does not use the numbers in the prompt`);
      if (!v.explain.join(' ').includes(q.variant.fn)) fail(`level ${lv}: explanation uses the wrong ratio`);
      if (!v.figure || v.figure.show.A !== +mm[1]) fail(`level ${lv}: figure does not match the prompt`);
    } else checkBearingPrompt(v.prompt, v.ans, lv, 'variant');
  }
}
/* 3. a replay really goes through build(): second call of a replayable level differs from the checked question */
{
  const lv = TRIGQ.findIndex(q => q.variant && q.variant.t === 'side') + 1, a = T.QT['L' + lv](), b = T.QT['L' + lv]();
  if (a.q === b.q && a.ans === b.ans) fail('replay produced the identical question twice');
}
/* 4. the picture function draws something sensible for every figure */
for (const q of TRIGQ) if (q.figure) { const s = T.figSvg(q.figure); if (!/<svg/.test(s) || /NaN|undefined/.test(s)) fail(`${q.id}: bad svg`); }

console.log(`levels: ${G.levels.length} · canonical questions built: ${n} · random variants checked: ${variants} · problems: ${bad}`);
process.exit(bad ? 1 : 0);
