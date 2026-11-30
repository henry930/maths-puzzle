// node tools/make-trig-src.js
// Turns data/trig-questions.json (built by tools/build-trig-bank.js, checked by tools/verify_trig_bank.py) into src/trigdata.js,
// the question list the "Trig Trail" game loads. Only knowledge points listed in RELEASED are included.
// It also prepares everything the game needs for "Try another" (fresh numbers): the numbers that can change (given), which
// kind of solver to use (vt), and an explanation that only mentions numbers the game can regenerate (vexplain).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const RELEASED = ['g-trig-ratio', 'g-trig-angle', 'g-trig-exact', 'g-trig-elev', 'g-sine', 'g-cosine', 'g-area-sin', 'g-3d', 'a-trig-graph'];

const bank = JSON.parse(fs.readFileSync(path.join(root, 'data', 'trig-questions.json'), 'utf8')).questions;
const DIFF = { easy: 2, medium: 5, hard: 8 };
const FN = (s) => (/(sin|cos|tan)/.exec(s) || [])[1];

/* which ratio a right-angled question uses, from the two things it knows/asks (sides a opp A, b adj A, c hyp) */
function rtFn(q) {
  const g = q.given || {}, side = (k) => ['a', 'b', 'c'].includes(k);
  const set = new Set([...Object.keys(g).filter(side), ...(side(q.ask) ? [q.ask] : [])]);
  if (set.has('c') && set.has('a')) return 'sin';
  if (set.has('c') && set.has('b')) return 'cos';
  if (set.has('a') && set.has('b')) return 'tan';
  return null;
}
const hasDec = (q) => Object.values(q.given || {}).some((v) => String(v).includes('.'));

/* tag ids are stored online with every answer: never rename one, only its label in src/trig.js */
function tagsOf(q) {
  const t = [];
  const c = q.check || {}, sk = q.skill;
  switch (q.kp) {
    case 'g-trig-ratio':
      if (c.type === 'label') t.push('tg-label', 'tg-' + { opposite: 'opp', adjacent: 'adj', hypotenuse: 'hyp' }[c.role], c.at === 'B' ? 'tg-angle-b' : 'tg-angle-a');
      else if (c.type === 'ratioChoice') t.push('tg-choose-ratio', 'tg-' + c.answer, /find the angle θ/.test(q.prompt) ? 'tg-choose-for-angle' : 'tg-choose-for-side');
      else if (c.type === 'mnemonic') t.push('tg-soh-cah-toa', 'tg-' + c.fn);
      else if (c.type === 'ratioFraction') t.push('tg-fraction', 'tg-' + c.fn, c.angle === 'B' ? 'tg-angle-b' : 'tg-angle-a');
      else if (c.type === 'bearing') t.push('tg-bearing', 'tg-find-side', c.dir === 'north' ? 'tg-cos' : 'tg-sin');
      else if (q.variant && q.variant.t === 'side') {
        const v = q.variant, num = { sin: 'opp', cos: 'adj', tan: 'opp' }[v.fn];
        t.push('tg-find-side', 'tg-' + v.fn, 'tg-find-' + v.find, v.find === num ? 'tg-unknown-top' : 'tg-unknown-bottom');
        if (String(v.kv).includes('.')) t.push('tg-decimals');
      } else throw new Error('untagged question ' + q.id + ' ' + q.skill);
      break;
    case 'g-trig-angle':
      t.push('tg-find-angle');
      if (/^(sin|cos|tan)⁻¹ · find/.test(sk)) t.push('tg-inverse', 'tg-' + FN(sk));
      else if (/^Use the inverse button/.test(sk)) t.push('tg-inverse-button', 'tg-' + FN(sk));
      else {
        t.push('tg-context', 'tg-' + rtFn(q));
        if (/isosceles/i.test(sk)) t.push('tg-isosceles'); else if (/rectangle/i.test(sk)) t.push('tg-rectangle');
        else if (/ramp/i.test(sk)) t.push('tg-ramp'); else if (/ladder/i.test(sk)) t.push('tg-ladder'); else throw new Error('untagged ' + q.id + ' ' + sk);
      }
      if (hasDec(q)) t.push('tg-decimals');
      break;
    case 'g-trig-exact': {
      t.push('tg-exact');
      if (/^Exact value · (sin|cos|tan) (\d+)°$/.test(sk)) { const m = /(sin|cos|tan) (\d+)°/.exec(sk); t.push('tg-exact-value', 'tg-' + m[1], 'tg-deg-' + m[2]); }
      else if (/find the angle/.test(sk)) t.push('tg-exact-angle', 'tg-' + FN(sk));
      else if (/^Exact length/.test(sk)) t.push('tg-exact-length', 'tg-' + FN(sk));
      else if (/sum|product/.test(sk)) t.push('tg-exact-combine');
      else throw new Error('untagged ' + q.id + ' ' + sk);
      break; }
    case 'g-trig-elev':
      if (/definition/.test(sk)) t.push('tg-concept', /elevation/.test(sk) ? 'tg-elevation' : 'tg-depression');
      else if (/equal/.test(sk)) t.push('tg-concept', 'tg-alternate', 'tg-elevation', 'tg-depression');
      else if (/^Angle of elevation · find the height/.test(sk)) { t.push('tg-elevation', 'tg-find-height', 'tg-tan'); if (/eye level/.test(sk)) t.push('tg-eye-level'); }
      else if (/^Angle of elevation · find the angle/.test(sk)) t.push('tg-elevation', 'tg-find-angle', 'tg-tan');
      else if (/^Angle of depression · find the angle/.test(sk)) t.push('tg-depression', 'tg-find-angle', 'tg-tan');
      else if (/^Angle of depression · find the distance/.test(sk)) t.push('tg-depression', 'tg-find-distance', 'tg-tan');
      else if (/^sin in context/.test(sk)) t.push('tg-context', 'tg-' + rtFn(q), 'tg-find-' + (q.ask === 'A' ? 'angle' : 'side'));
      else if (/^Ladder/.test(sk)) t.push('tg-context', 'tg-ladder', 'tg-find-angle', 'tg-' + rtFn(q));
      else throw new Error('untagged ' + q.id + ' ' + sk);
      if (hasDec(q)) t.push('tg-decimals');
      break;
    case 'g-sine': case 'g-cosine': case 'g-area-sin': {
      const rule = { 'g-sine': 'tg-sine-rule', 'g-cosine': 'tg-cosine-rule', 'g-area-sin': 'tg-area-sin' }[q.kp];
      t.push(rule);
      if (/recall/.test(sk)) t.push('tg-recall-formula');
      else if (/choose the rule/.test(sk)) t.push('tg-choose-rule', 'tg-' + /\((\w+)\)/.exec(sk)[1].toLowerCase());
      else if (q.kp === 'g-area-sin') t.push(q.ask === 'area' ? 'tg-find-area' : q.ask === 'C' ? 'tg-find-angle' : 'tg-find-side');
      else t.push(/find an angle/.test(sk) ? 'tg-find-angle' : 'tg-find-side');
      if (/obtuse/.test(sk)) t.push('tg-obtuse');
      if (q.kp === 'g-sine' && q.given && /find (a side|an angle)/.test(sk)) t.push(q.given && Object.keys(q.given).filter((k) => /[ABC]/.test(k)).length === 2 ? 'tg-aas' : 'tg-ssa');
      if (q.kp === 'g-cosine' && /find (a side|an angle)/.test(sk)) t.push(/find a side/.test(sk) ? 'tg-sas' : 'tg-sss');
      if (hasDec(q)) t.push('tg-decimals');
      break; }
    case 'g-3d': {
      const s = q.solid;
      t.push('tg-3d', 'tg-' + s.type, { 'space-diagonal': 'tg-space-diagonal', 'diagonal-base-angle': 'tg-angle-base', edge: 'tg-sloping-edge', 'edge-angle': 'tg-angle-base' }[s.ask]);
      break; }
    case 'a-trig-graph':
      if (/^Values from the graph/.test(sk)) t.push('tg-graph-value', 'tg-' + FN(sk));
      else if (/^Solve/.test(sk)) t.push('tg-graph-solve', 'tg-' + FN(sk));
      else if (/maximum/.test(sk)) t.push('tg-graph-feature', 'tg-graph-max');
      else if (/minimum/.test(sk)) t.push('tg-graph-feature', 'tg-graph-min');
      else if (/period/.test(sk)) t.push('tg-graph-feature', 'tg-graph-period', 'tg-tan');
      else if (/number of solutions/.test(sk)) t.push('tg-graph-feature', 'tg-graph-count');
      else if (/^Identity/.test(sk)) t.push('tg-identity');
      else throw new Error('untagged ' + q.id + ' ' + sk);
      break;
    default: throw new Error('add tag rules for ' + q.kp + ' before releasing it');
  }
  return [...new Set(t)].sort();
}
function diffOf(q, tags) {
  let d = DIFF[q.difficulty];
  if (q.kind === 'choice') d -= 1;
  for (const [tg, add] of [['tg-unknown-bottom', 1], ['tg-bearing', 1], ['tg-obtuse', 1], ['tg-eye-level', 1]]) if (tags.includes(tg)) d += add;
  return Math.max(1, Math.min(10, d));
}

/* ---------- figure and variant preparation ---------- */
const unitOf = (q) => { const m = /\d\s?(km|cm|m)\b/.exec(q.prompt); return m ? m[1] : ''; };
const r4 = (x) => +(+x).toFixed(4);
function graphFig(q) {
  const c = q.check || {};
  if (c.type === 'trigvalue') return { type: 'graph', fn: c.fn, pt: c.angle };
  if (c.type === 'solve') return { type: 'graph', fn: c.fn, k: c.value };
  if (c.type === 'extreme') { const m = /^(\d+(?:\.\d+)?)\*(sin|cos)\(x\)(?:\+(\d+))?$/.exec(c.expr); if (!m) throw new Error('graph expr ' + c.expr); return { type: 'graph', fn: m[2], amp: +m[1], off: +(m[3] || 0) }; }
  if (c.type === 'period') return { type: 'graph', fn: 'tan' };
  if (c.type === 'rootcount') { const m = /^(sin|cos)\(x\)-([\d.]+)$/.exec(c.expr); if (!m) throw new Error('graph expr ' + c.expr); return { type: 'graph', fn: m[1], k: +m[2] }; }
  return null;
}
const numRe = (v) => new RegExp('(?<![\\d.])' + String(v).replace('.', '\\.') + '(?![\\d]|\\.\\d)', 'g');
const CONST = new Set(['1', '2', '90', '180', '360', '0.5']);
const vtOf = (q) => {
  if (q.kind !== 'numeric' || q.kp === 'g-trig-ratio') return null;
  if (q.kp === 'g-3d') return '3d';
  if (q.kp === 'g-sine' || q.kp === 'g-cosine') return 'tri';
  if (q.kp === 'g-area-sin') return 'area';
  if (q.given && q.given.C === 90 && ['a', 'b', 'c', 'A', 'B'].includes(q.ask) && Object.keys(q.given).length === 3) return 'rt';
  if (q.skill === 'Elevation and depression are equal (alternate angles)') return 'eq';
  return null;
};
const freeKeys = (q, vt) => vt === 'rt' ? Object.keys(q.given).filter((k) => k !== 'C') : vt === '3d' ? Object.keys(q.solid).filter((k) => !['type', 'ask'].includes(k)) : vt === 'eq' ? ['ang'] : Object.keys(q.given);
const valOf = (q, vt, k) => vt === '3d' ? q.solid[k] : vt === 'eq' ? +(/(\d+)°/.exec(q.prompt) || [])[1] : q.given[k];

const stats = {}; let noVar = [];
const out = bank.filter((q) => RELEASED.includes(q.kp)).map((q) => {
  const tags = tagsOf(q), diff = diffOf(q, tags);
  const o = { id: q.id, kp: q.kp, tier: q.tier, skill: q.skill, difficulty: q.difficulty, prompt: q.prompt, kind: q.kind, tags, diff, explain: q.explain, calc: q.calculator !== false };
  if (q.kind === 'numeric') o.answer = q.answer; else { o.options = q.options; o.correct = q.correct; }
  let fig = q.figure ? JSON.parse(JSON.stringify(q.figure)) : null;
  if (q.kp === 'a-trig-graph') fig = graphFig(q);
  if (fig) {
    if (['triangle', 'scene'].includes(fig.type)) { fig.unit = fig.unit || unitOf(q); if (q.tri) fig.tri = { a: r4(q.tri.a), b: r4(q.tri.b), c: r4(q.tri.c), A: r4(q.tri.A), B: r4(q.tri.B), C: r4(q.tri.C) }; }
    if (['cuboid', 'pyramid'].includes(fig.type)) { fig.ask = q.solid.ask; fig.unit = unitOf(q); }
    o.figure = fig;
  }
  if (q.variant) o.variant = q.variant;
  if (q.check && q.check.type === 'label') o.label = { at: q.check.at, role: q.check.role };
  /* ---- fresh-number support ---- */
  const vt = vtOf(q);
  if (vt) {
    const keys = freeKeys(q, vt), vals = {};
    let ok = keys.every((k) => { const v = valOf(q, vt, k); vals[k] = v; return Number.isFinite(v) && !CONST.has(String(v)) && (q.prompt.match(numRe(v)) || []).length === 1; });
    if (new Set(Object.values(vals)).size !== keys.length) ok = false;
    const extraM = /eyes are ([\d.]+) m/.exec(q.prompt);
    const allowed = new Set([...CONST, ...Object.values(vals).map(String), ...(extraM ? [extraM[1]] : [])]);
    const lines = q.explain.filter((l) => (l.match(/(?<![\d.])\d+(?:\.\d+)?(?![\d])/g) || []).every((n) => allowed.has(n)));
    if (ok) { o.vt = vt; o.vals = vals; o.ask = q.ask || (q.solid && q.solid.ask); o.vexplain = lines; if (q.given) o.given = q.given; if (q.solid) o.solid = q.solid; if (extraM) o.extra = +extraM[1]; stats[vt] = (stats[vt] || 0) + 1; }
    else noVar.push(q.id + ' (' + q.skill + ')');
  }
  return o;
});

const js = `/* GENERATED by tools/make-trig-src.js from data/trig-questions.json — do not edit by hand.
   Released knowledge points: ${RELEASED.join(', ')}  (${out.length} questions) */
const TRIGQ=${JSON.stringify(out)};
`;
fs.writeFileSync(path.join(root, 'src', 'trigdata.js'), js);
console.log(`src/trigdata.js: ${out.length} questions, ${js.length} bytes; released: ${RELEASED.join(', ')}`);
console.log('replayable with fresh numbers:', JSON.stringify(stats), ' · numeric without fresh numbers:', noVar.join('; ') || 'none');
const allTags = new Set(out.flatMap((q) => q.tags)); console.log('tags used:', allTags.size);
