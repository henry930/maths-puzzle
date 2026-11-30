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
/* 2b. every other numeric question (angles, elevation, sine/cosine rule, area, 3D): canonical AND random variants are re-derived by a
   DIFFERENT method: the triangle is rebuilt from coordinates and the unknown values are found by numeric least squares (angles from dot
   products, areas from cross products), never from sin/cos formulas. */
const dist = (P, Q) => Math.hypot(...P.map((v, i) => v - Q[i]));
const angAt = (V, P, Q) => { const v1 = P.map((x, i) => x - V[i]), v2 = Q.map((x, i) => x - V[i]); const d = v1.reduce((s, x, i) => s + x * v2[i], 0) / (Math.hypot(...v1) * Math.hypot(...v2)); return Math.acos(Math.max(-1, Math.min(1, d))) * 180 / Math.PI; };
function geom(u) { const [c, x, y] = u, A = [0, 0], B = [c, 0], C = [x, y];
  return { a: dist(B, C), b: dist(A, C), c: c, A: angAt(A, B, C), B: angAt(B, A, C), C: angAt(C, A, B), area: Math.abs(c * y) / 2 }; }
function solve3(M, r) {                                   /* 3x3 Gaussian elimination */
  const a = M.map((row, i) => [...row, r[i]]);
  for (let i = 0; i < 3; i++) { let p = i; for (let j = i + 1; j < 3; j++) if (Math.abs(a[j][i]) > Math.abs(a[p][i])) p = j; [a[i], a[p]] = [a[p], a[i]];
    if (Math.abs(a[i][i]) < 1e-14) return null; for (let j = i + 1; j < 3; j++) { const f = a[j][i] / a[i][i]; for (let k = i; k < 4; k++) a[j][k] -= f * a[i][k]; } }
  const x = [0, 0, 0]; for (let i = 2; i >= 0; i--) { x[i] = (a[i][3] - [0, 1, 2].slice(i + 1).reduce((s, k) => s + a[i][k] * x[k], 0)) / a[i][i]; } return x; }
function triByVectors(given) {                            /* all triangles (3 unknowns: base c and apex x,y) matching the given values */
  const keys = Object.keys(given), res = u => { const g = geom(u); return keys.map(k => g[k] - given[k]); }, sols = [];
  for (let st = 0; st < 60 && sols.length < 3; st++) {
    let u = [3 + Math.random() * 17, -5 + Math.random() * 20, 1 + Math.random() * 15], lam = 1e-3, ok = false;
    for (let it = 0; it < 300; it++) {
      const r = res(u), e = Math.max(...r.map(Math.abs)); if (e < 1e-9) { ok = true; break; }
      const J = u.map((_, j) => { const v = [...u]; v[j] += 1e-6; return res(v).map((x, i) => (x - r[i]) / 1e-6); });   /* J[j][i] */
      const M = [0, 1, 2].map(a => [0, 1, 2].map(b => J[a].reduce((s, x, i) => s + x * J[b][i], 0) + (a === b ? lam : 0))), g = [0, 1, 2].map(a => -J[a].reduce((s, x, i) => s + x * r[i], 0));
      const d = solve3(M, g); if (!d) break; const nu = u.map((x, i) => x + d[i]); if (!(nu[2] > 0.05) || !(nu[0] > 0.05) || !nu.every(isFinite)) { lam *= 10; if (lam > 1e8) break; continue; }
      const ne = Math.max(...res(nu).map(Math.abs)); if (ne < e) { u = nu; lam = Math.max(1e-9, lam / 3); } else lam *= 4;
    }
    if (ok && u[2] > 0 && u[0] > 0 && !sols.some(s => Math.abs(s[0] - u[0]) < 1e-5 && Math.abs(s[1] - u[1]) < 1e-5 && Math.abs(s[2] - u[2]) < 1e-5)) sols.push(u);
  }
  return sols.map(geom);
}
const numTok = t => (t.match(/(?<![\d.])\d+(?:\.\d+)?(?![\d]|\.\d)/g) || []);
function newVals(q, prompt) {                              /* read the new numbers back out of the prompt text shown to the student */
  const o = numTok(q.prompt), n = numTok(prompt), out = {};
  if (o.length !== n.length) return null;
  for (const k of Object.keys(q.vals)) { const i = o.indexOf(String(q.vals[k])); out[k] = +n[i]; }
  return out;
}
function solid3d(q, nv, ask) {
  const sd = q.solid;
  if (sd.type === 'cuboid') { const P = [nv.l, nv.w, nv.h], Bd = [nv.l, nv.w, 0], O = [0, 0, 0]; return ask === 'space-diagonal' ? dist(O, P) : angAt(O, Bd, P); }
  const s = nv.s, apex = [s / 2, s / 2, nv.h], cen = [s / 2, s / 2, 0], O = [0, 0, 0]; return ask === 'edge' ? dist(O, apex) : angAt(O, cen, apex);
}
const CONSTS = new Set(['1', '2', '90', '180', '360', '0.5']);
let vtChecked = 0, vtVariants = 0;
function checkVt(q, prompt, ans, lv, tag, expl, fig) {
  const nv = newVals(q, prompt); if (!nv) return fail(`${tag} ${q.id}: numbers cannot be read back from the prompt`);
  const dp = +((/(\d+) decimal place/.exec(prompt) || [])[1] || 1), rd = x => Math.floor(x * Math.pow(10, dp) + 0.5) / Math.pow(10, dp);
  let want = null, tri = null;
  if (q.vt === 'eq') want = nv.ang;
  else if (q.vt === '3d') want = solid3d(q, nv, q.ask);
  else {
    const given = Object.assign({}, nv); if (q.vt === 'rt') given.C = 90;
    const sols = triByVectors(given); if (!sols.length) return fail(`${tag} ${q.id}: no triangle fits ${JSON.stringify(given)} (${prompt})`);
    const key = q.ask, vals = sols.map(g => rd(g[key] + (q.extra || 0)));
    if (!vals.includes(ans)) return fail(`${tag} ${q.id}: ${prompt} → game says ${ans}, independent solver says ${vals.join(' or ')}`);
    tri = sols[vals.indexOf(ans)];
    if (tieClose2(tri[key] + (q.extra || 0), dp)) fail(`${tag} ${q.id}: answer on a rounding boundary`);
  }
  if (want != null) { if (Math.abs(rd(want) - ans) > 1e-9) return fail(`${tag} ${q.id}: ${prompt} → game says ${ans}, independent solver says ${rd(want)}`); }
  vtChecked++;
  if (tag === 'variant') {
    const allowed = new Set([...CONSTS, ...Object.values(nv).map(String), ...(q.extra ? [String(q.extra)] : [])]);
    expl.forEach(l => numTok(l).forEach(t => { if (!allowed.has(t)) fail(`variant ${q.id}: explanation mentions ${t} which is not in the question: ${l}`); }));
    if (fig && fig.show) for (const k in fig.show) if (typeof fig.show[k] === 'number' && nv[k] != null && fig.show[k] !== nv[k]) fail(`variant ${q.id}: figure shows ${k}=${fig.show[k]} but the question says ${nv[k]}`);
    if (fig && fig.tri && tri) for (const k of ['a', 'b', 'c', 'A', 'B', 'C']) if (Math.abs(fig.tri[k] - tri[k]) > 0.02) fail(`variant ${q.id}: figure triangle ${k}=${fig.tri[k]} but the triangle really has ${tri[k].toFixed(3)}`);
    if (fig && (fig.type === 'cuboid' || fig.type === 'pyramid')) for (const k of ['l', 'w', 'h', 's']) if (nv[k] != null && fig[k] !== nv[k]) fail(`variant ${q.id}: solid ${k} differs from the question`);
    if (fig) { const sv = T.figSvg(fig); if (!/<svg/.test(sv) || /NaN|undefined|Infinity/.test(sv)) fail(`variant ${q.id}: bad svg`); }
    if (prompt === q.prompt) fail(`variant ${q.id}: identical prompt`);
  }
}
const tieClose2 = (x, dp) => { const t = x * Math.pow(10, dp), f = t - Math.floor(t); return Math.abs(f - .5) < .04; };
let vtQs = 0;
for (const q of TRIGQ) {
  if (!q.vt) continue; vtQs++;
  checkVt(q, q.prompt, q.answer.value, 0, 'canonical', q.vexplain, q.figure);
  for (let i = 0; i < 25; i++) { const v = T.variantOf(q); if (!v) { fail(`${q.id}: no variant produced`); break; } vtVariants++; checkVt(q, v.prompt, v.ans, 0, 'variant', v.explain, v.figure); }
}
console.log(`  fresh-number questions: ${vtQs} · independent re-derivations: ${vtChecked} (variants: ${vtVariants})`);

/* 3. a replay really goes through build(): second call of a replayable level differs from the checked question */
{
  const lv = TRIGQ.findIndex(q => q.variant && q.variant.t === 'side') + 1, a = T.QT['L' + lv](), b = T.QT['L' + lv]();
  if (a.q === b.q && a.ans === b.ans) fail('replay produced the identical question twice');
}
/* 4. the picture function draws something sensible for every figure */
for (const q of TRIGQ) if (q.figure) { const s = T.figSvg(q.figure); if (!/<svg/.test(s) || /NaN|undefined|Infinity/.test(s)) fail(`${q.id}: bad svg`); }
for (const q of TRIGQ) { if (q.kind === 'choice' && q.options.some(o => !o || /undefined|NaN/.test(o))) fail(`${q.id}: bad option`); }

console.log(`levels: ${G.levels.length} · canonical questions built: ${n} · random variants checked: ${variants} · problems: ${bad}`);
process.exit(bad ? 1 : 0);
