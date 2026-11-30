#!/usr/bin/env node
'use strict';
// Builds the GCSE Trigonometry question bank -> data/trig-questions.json
// One question = one level. Every question is tagged with a GCSE knowledge point
// (ids from gcse-spec.json), a tier, a fine-grained skill tag and a difficulty.
const fs = require('fs');
const path = require('path');

const Q = [];
const TIES = [];
let seq = 0;
const rad = d => d * Math.PI / 180;
const deg = r => r * 180 / Math.PI;
const sinD = d => Math.sin(rad(d)), cosD = d => Math.cos(rad(d)), tanD = d => Math.tan(rad(d));
const asinD = x => deg(Math.asin(x)), acosD = x => deg(Math.acos(x)), atanD = x => deg(Math.atan(x));

// Refuse answers that sit almost exactly on a rounding boundary (they would mark
// students wrong if they round an intermediate step).
function robust(x, dp, label) {
  const f = 10 ** dp, t = x * f, frac = t - Math.floor(t);
  if (Math.abs(frac - 0.5) < 0.04) TIES.push(`${label}: ${x}`);
  return Math.round(t) / f;
}

const KP = {
  ratio: 'g-trig-ratio', angle: 'g-trig-angle', exact: 'g-trig-exact', elev: 'g-trig-elev',
  sine: 'g-sine', cosine: 'g-cosine', area: 'g-area-sin', d3: 'g-3d', graph: 'a-trig-graph',
};
const TIER = { [KP.sine]: 'H', [KP.cosine]: 'H', [KP.area]: 'H', [KP.d3]: 'H', [KP.graph]: 'H' };
const M = (kp, skill, difficulty, prompt) => ({ kp, tier: TIER[kp] || 'F', skill, difficulty, prompt });

function add(q) {
  q.id = 'trig-' + String(++seq).padStart(3, '0');
  q.calculator = q.calculator !== false;
  Q.push(q);
}
function num(meta, value, dp, unit, extra) {
  add({ ...meta, kind: 'numeric', answer: { value: robust(value, dp, meta.skill), dp, unit }, ...extra });
}
// plain-text options
function choice(meta, correct, wrongs, slot, extra) {
  const all = wrongs.slice();
  const idx = slot % (wrongs.length + 1);
  all.splice(idx, 0, correct);
  if (new Set(all).size !== all.length) throw new Error('duplicate options: ' + meta.skill);
  add({ ...meta, kind: 'choice', options: all, correct: idx, ...extra });
}
// options that carry a numeric value (checked independently by the verifier)
function choiceV(meta, correct, wrongs, slot, extra) {
  const all = wrongs.slice();
  const idx = slot % (wrongs.length + 1);
  all.splice(idx, 0, correct);
  const texts = all.map(o => o.t);
  if (new Set(texts).size !== texts.length) throw new Error('duplicate options: ' + meta.skill);
  add({ ...meta, kind: 'choice', options: texts, optionValues: all.map(o => o.v), correct: idx, ...extra });
}

// ---------- right-angled triangle helpers (angle theta at A, right angle at C) ----------
// a = BC = opposite, b = AC = adjacent, c = AB = hypotenuse
const LET = { opp: 'a', adj: 'b', hyp: 'c' };
const NAME = { opp: 'BC', adj: 'AC', hyp: 'AB' };
const WORD = { opp: 'opposite', adj: 'adjacent', hyp: 'hypotenuse' };
const MNEM = { sin: 'SOH', cos: 'CAH', tan: 'TOA' };
const DEF = { sin: ['opp', 'hyp'], cos: ['adj', 'hyp'], tan: ['opp', 'adj'] };

function rt(theta, known, kv) {
  let a, b, c;
  if (known === 'hyp') { c = kv; a = c * sinD(theta); b = c * cosD(theta); }
  else if (known === 'opp') { a = kv; c = a / sinD(theta); b = a / tanD(theta); }
  else { b = kv; a = b * tanD(theta); c = b / cosD(theta); }
  return { a, b, c, A: theta, B: 90 - theta, C: 90 };
}
function rt2(k1, v1, k2, v2) {
  const s = {}; s[k1] = v1; s[k2] = v2;
  if (s.hyp === undefined) s.hyp = Math.hypot(s.opp, s.adj);
  else if (s.opp === undefined) s.opp = Math.sqrt(s.hyp ** 2 - s.adj ** 2);
  else s.adj = Math.sqrt(s.hyp ** 2 - s.opp ** 2);
  const A = atanD(s.opp / s.adj);
  return { a: s.opp, b: s.adj, c: s.hyp, A, B: 90 - A, C: 90 };
}
// ---------- general triangle helpers ----------
function triFromAngles(A, B, C, knownLetter, knownVal) {
  const ang = { A, B, C };
  const k = ang[knownLetter.toUpperCase()];
  const side = L => knownVal * sinD(ang[L.toUpperCase()]) / sinD(k);
  return { a: side('a'), b: side('b'), c: side('c'), A, B, C };
}
function triSAS(a, b, C) {
  const c = Math.sqrt(a * a + b * b - 2 * a * b * cosD(C));
  const A = acosD((b * b + c * c - a * a) / (2 * b * c));
  return { a, b, c, A, B: 180 - A - C, C };
}
function triSSS(a, b, c) {
  const A = acosD((b * b + c * c - a * a) / (2 * b * c));
  const B = acosD((a * a + c * c - b * b) / (2 * a * c));
  return { a, b, c, A, B, C: 180 - A - B };
}
function triSSA(a, b, A) {
  const B = asinD(b * sinD(A) / a);
  const C = 180 - A - B;
  return { a, b, c: a * sinD(C) / sinD(A), A, B, C };
}
const figTri = (tri, given, ask, unit) => ({
  type: 'triangle', rightAngleAt: tri.C === 90 ? 'C' : null,
  show: { ...given, [ask]: '?' }, unit: unit || undefined,
  aspect: tri.C === 90 ? Math.round(tri.a / tri.b * 100) / 100 : undefined,
});
const U = u => (u ? ' ' + u : '');

// =====================================================================
// 1. g-trig-ratio  (Foundation)  — SOH CAH TOA, finding a side
// =====================================================================
// 1a. label the sides
[['A', 'opposite', 'BC'], ['A', 'adjacent', 'AC'], ['A', 'hypotenuse', 'AB'],
 ['B', 'opposite', 'AC'], ['B', 'adjacent', 'BC'], ['B', 'hypotenuse', 'AB']].forEach(([at, role, ans], i) => {
  choice(M(KP.ratio, `Label the sides · ${role} (angle at ${at})`, role === 'hypotenuse' ? 'easy' : at === 'A' ? 'easy' : 'medium',
    `Triangle ABC has a right angle at C. Looking from angle ${at}, which side is the ${role}?`),
    ans, ['AB', 'BC', 'AC'].filter(s => s !== ans), i, {
      check: { type: 'label', at, role, answer: ans },
      figure: { type: 'triangle', rightAngleAt: 'C', markAngle: at },
      explain: [role === 'hypotenuse' ? 'The hypotenuse is always opposite the right angle (the longest side).'
        : role === 'opposite' ? `The opposite side is across the triangle from angle ${at}; it does not touch it.`
        : `The adjacent side touches angle ${at} and is not the hypotenuse.`, `Answer: ${ans}.`],
    });
});
// 1b. which ratio links the sides
[['hyp', 'opp', 'sin'], ['opp', 'hyp', 'sin'], ['hyp', 'adj', 'cos'], ['adj', 'hyp', 'cos'], ['opp', 'adj', 'tan'], ['adj', 'opp', 'tan']]
  .forEach(([known, wanted, ans], i) => {
    const wrong = ['sin', 'cos', 'tan'].filter(r => r !== ans).map(r => `${r} θ`);
    choice(M(KP.ratio, `Choose the ratio · know ${known === 'hyp' ? 'hypotenuse' : WORD[known]}, want ${WORD[wanted]}`, i < 2 ? 'easy' : 'medium',
      `A right-angled triangle has an angle θ. You know the ${WORD[known]} and want to find the ${WORD[wanted]}. Which ratio should you use?`),
      `${ans} θ`, wrong, i + 1, {
        check: { type: 'ratioChoice', known, wanted, answer: ans },
        explain: [`${ans} θ links the ${WORD[DEF[ans][0]]} and the ${WORD[DEF[ans][1]]} (${MNEM[ans]}).`],
      });
  });
[['opp', 'hyp', 'sin'], ['adj', 'hyp', 'cos'], ['opp', 'adj', 'tan']].forEach(([k1, k2, ans], i) => {
  const wrong = ['sin', 'cos', 'tan'].filter(r => r !== ans).map(r => `${r} θ`);
  choice(M(KP.ratio, `Choose the ratio · know two sides, want the angle (${k1}, ${k2})`, 'medium',
    `You know the ${WORD[k1]} and the ${WORD[k2]} of a right-angled triangle and want to find the angle θ. Which ratio gives you θ?`),
    `${ans} θ`, wrong, i + 2, {
      check: { type: 'ratioChoice', known: k1, wanted: k2, answer: ans },
      explain: [`The ${WORD[k1]} and ${WORD[k2]} are linked by ${ans} (${MNEM[ans]}).`, `Then use ${ans}⁻¹ to get the angle.`],
    });
});
// 1c. SOH CAH TOA
[['SOH', 'sin θ = opposite ÷ hypotenuse', ['sin θ = adjacent ÷ hypotenuse', 'sin θ = opposite ÷ adjacent', 'sin θ = hypotenuse ÷ opposite'], 'sin'],
 ['CAH', 'cos θ = adjacent ÷ hypotenuse', ['cos θ = opposite ÷ hypotenuse', 'cos θ = adjacent ÷ opposite', 'cos θ = hypotenuse ÷ adjacent'], 'cos'],
 ['TOA', 'tan θ = opposite ÷ adjacent', ['tan θ = adjacent ÷ opposite', 'tan θ = opposite ÷ hypotenuse', 'tan θ = hypotenuse ÷ opposite'], 'tan']]
  .forEach(([w, c, wr, fn], i) => choice(M(KP.ratio, `SOH CAH TOA · ${w}`, 'easy', `In SOH CAH TOA, what does ${w} stand for?`), c, wr, i + 1,
    { check: { type: 'mnemonic', fn, text: c }, explain: [`${w}: ${c}.`] }));
// 1d. write a ratio as a fraction
[[3, 4, 5, 'A', 'sin'], [5, 12, 13, 'A', 'cos'], [8, 15, 17, 'A', 'tan'], [7, 24, 25, 'B', 'sin'], [20, 21, 29, 'B', 'cos'], [9, 40, 41, 'B', 'tan']]
  .forEach(([a, b, c, ang, fn], i) => {
    const val = { A: { sin: [a, c], cos: [b, c], tan: [a, b] }, B: { sin: [b, c], cos: [a, c], tan: [b, a] } }[ang][fn];
    const t = ([n, d]) => `${n}/${d}`;
    const pool = [[a, b], [b, a], [a, c], [b, c], [c, a], [c, b]].filter(p => t(p) !== t(val));
    const wrongs = [pool[(i + 1) % pool.length], pool[(i + 3) % pool.length], pool[(i + 4) % pool.length]].map(t);
    choice(M(KP.ratio, `Write ${fn} as a fraction`, i < 3 ? 'easy' : 'medium',
      `Triangle ABC has a right angle at C, BC = ${a}, AC = ${b} and AB = ${c}. What is ${fn} ${ang}?`),
      t(val), [...new Set(wrongs)], i, {
        check: { type: 'ratioFraction', sides: [a, b, c], angle: ang, fn, answer: val },
        figure: { type: 'triangle', rightAngleAt: 'C', show: { a, b, c }, markAngle: ang, aspect: Math.round(a / b * 100) / 100 },
        explain: [`From angle ${ang}: label opposite, adjacent and hypotenuse.`, `${fn} ${ang} = ${MNEM[fn]} → ${t(val)}.`],
      });
  });
// 1e. find a side (24 questions)
const SIDE_TYPES = [
  ['sin', 'hyp', 'opp', [[32, 12, 'cm'], [25, 9.5, 'm'], [48, 15.5, 'cm'], [63, 7.6, 'm']]],
  ['sin', 'opp', 'hyp', [[35, 8.5, 'cm'], [28, 6.5, 'm'], [54, 11.2, 'cm'], [41, 14.5, 'm']]],
  ['cos', 'hyp', 'adj', [[40, 10, 'cm'], [56, 13.2, 'm'], [22, 7.2, 'cm'], [67, 18, 'm']]],
  ['cos', 'adj', 'hyp', [[30, 9, 'cm'], [52, 6.4, 'm'], [36, 12.8, 'cm'], [71, 5.3, 'm']]],
  ['tan', 'adj', 'opp', [[34, 10, 'cm'], [58, 7.5, 'm'], [25, 16, 'cm'], [72, 4.2, 'm']]],
  ['tan', 'opp', 'adj', [[38, 9, 'cm'], [21, 5.5, 'm'], [63, 13, 'cm'], [47, 8.4, 'm']]],
];
const DIFF4 = ['easy', 'medium', 'medium', 'hard'];
SIDE_TYPES.forEach(([fn, known, find, sets]) => sets.forEach(([theta, kv, unit], i) => {
  const tri = rt(theta, known, kv);
  const numer = DEF[fn][0] === find || (DEF[fn][0] === 'opp' && find === 'opp');
  const findIsNumerator = DEF[fn][0] === find;
  const name = NAME[find];
  const eq = findIsNumerator
    ? [`${fn} ${theta}° = ${name} / ${kv}`, `${name} = ${kv} × ${fn} ${theta}°`]
    : [`${fn} ${theta}° = ${kv} / ${name}`, `${name} = ${kv} ÷ ${fn} ${theta}°`];
  const given = { C: 90, A: theta, [LET[known]]: kv };
  num(M(KP.ratio, `${fn} · find the ${WORD[find]}${findIsNumerator ? '' : ' (unknown underneath)'}`, DIFF4[i],
    `In triangle ABC, angle C = 90°, angle A = ${theta}° and ${NAME[known]} = ${kv}${U(unit)}. Find ${name}. Give your answer to 1 decimal place.`),
    tri[LET[find]], 1, unit, {
      tri, given, ask: LET[find], figure: figTri(tri, given, LET[find], unit),
      variant: { t: 'side', fn, known, find, unit, theta, kv },
      explain: [`From angle A: ${NAME[known]} is the ${WORD[known]}, ${name} is the ${WORD[find]}.`,
        `You know the ${WORD[known]} and want the ${WORD[find]} → ${fn} (${MNEM[fn]}).`, ...eq],
    });
}));
// 1f. bearings and trigonometry
[[30, 40, 'north'], [18, 65, 'east'], [25, 25, 'east'], [12, 72, 'north']].forEach(([d, b, dir], i) => {
  const val = dir === 'north' ? d * cosD(b) : d * sinD(b);
  num(M(KP.ratio, `Bearings · distance ${dir}`, i < 2 ? 'medium' : 'hard',
    `A ship sails ${d} km on a bearing of 0${b}°. How far ${dir} of its starting point is it? Give your answer to 1 decimal place.`),
    val, 1, 'km', {
      check: { type: 'bearing', d, bearing: b, dir }, variant: { t: 'bearing', d, b, dir },
      explain: ['Draw a north line and the bearing angle measured clockwise from north.', 'Make a right-angled triangle with the sailed distance as the hypotenuse.',
        dir === 'north' ? `North = ${d} × cos ${b}°` : `East = ${d} × sin ${b}°`],
    });
});

// =====================================================================
// 2. g-trig-angle (Foundation) — finding an angle
// =====================================================================
const ANGLE_TYPES = [
  ['sin', 'opp', 'hyp', [[4, 9], [7.5, 13], [12, 15], [6.4, 10.2]]],
  ['cos', 'adj', 'hyp', [[5, 8], [9.2, 14], [6, 7.5], [11, 12.5]]],
  ['tan', 'opp', 'adj', [[5, 8], [3.6, 9], [12, 5], [7.2, 6.1]]],
];
ANGLE_TYPES.forEach(([fn, k1, k2, sets]) => sets.forEach(([v1, v2], i) => {
  const tri = rt2(k1, v1, k2, v2);
  const given = { C: 90, [LET[k1]]: v1, [LET[k2]]: v2 };
  num(M(KP.angle, `${fn}⁻¹ · find the angle (${k1} and ${k2})`, DIFF4[i],
    `In triangle ABC, angle C = 90°, ${NAME[k1]} = ${v1} cm and ${NAME[k2]} = ${v2} cm. Find angle A. Give your answer to 1 decimal place.`),
    tri.A, 1, '°', {
      tri, given, ask: 'A', figure: figTri(tri, given, 'A'),
      explain: [`From angle A: ${NAME[k1]} is the ${WORD[k1]}, ${NAME[k2]} is the ${WORD[k2]}.`,
        `${fn} A = ${v1} / ${v2} (${MNEM[fn]})`, `A = ${fn}⁻¹(${v1} / ${v2})`],
    });
}));
// which inverse expression
[['sin', 7, 12], ['cos', 5, 9], ['tan', 3, 8]].forEach(([fn, n, d], i) => {
  const others = ['sin', 'cos', 'tan'].filter(r => r !== fn);
  choice(M(KP.angle, `Use the inverse button · ${fn}⁻¹`, 'easy',
    `${fn} θ = ${n}/${d}. Which expression gives the angle θ?`),
    `θ = ${fn}⁻¹(${n} ÷ ${d})`,
    [`θ = ${fn}(${n} ÷ ${d})`, `θ = ${fn}⁻¹(${d} ÷ ${n})`, `θ = ${others[i % 2]}⁻¹(${n} ÷ ${d})`], i + 1, {
      check: { type: 'inverseExpr', fn, n, d },
      explain: [`To undo ${fn}, use ${fn}⁻¹ on the ratio.`, `θ = ${fn}⁻¹(${n} ÷ ${d})`],
    });
});
// angle in context
(() => {
  let tri = rt2('adj', 5, 'hyp', 13); // isosceles 13,13,10 split in half: base angle
  num(M(KP.angle, 'Angle in an isosceles triangle (split in half)', 'hard',
    'An isosceles triangle has two equal sides of 13 cm and a base of 10 cm. Find one of the base angles. Give your answer to 1 decimal place.'),
    tri.A, 1, '°', { tri, given: { C: 90, b: 5, c: 13 }, derived: { b: { from: 10, factor: 0.5 } }, ask: 'A', explain: ['Split the triangle down the middle to make two right-angled triangles.', 'Half the base = 5 cm (adjacent), equal side = 13 cm (hypotenuse).', 'cos A = 5/13 → A = cos⁻¹(5/13)'] });
  tri = rt2('opp', 6, 'adj', 8);
  num(M(KP.angle, 'Angle between the diagonal and a side of a rectangle', 'medium',
    'A rectangle is 8 cm long and 6 cm wide. Find the angle between a diagonal and the longer side. Give your answer to 1 decimal place.'),
    tri.A, 1, '°', { tri, given: { C: 90, a: 6, b: 8 }, ask: 'A', explain: ['The diagonal and two sides make a right-angled triangle.', 'Opposite = 6, adjacent = 8 → tan A = 6/8', 'A = tan⁻¹(6/8)'] });
  tri = rt2('opp', 1.5, 'adj', 12);
  num(M(KP.angle, 'Angle of a ramp', 'medium',
    'A ramp rises 1.5 m over a horizontal distance of 12 m. Find the angle the ramp makes with the horizontal. Give your answer to 1 decimal place.'),
    tri.A, 1, '°', { tri, given: { C: 90, a: 1.5, b: 12 }, ask: 'A', explain: ['Rise = opposite = 1.5, horizontal = adjacent = 12.', 'tan A = 1.5/12', 'A = tan⁻¹(1.5/12)'] });
  tri = rt2('opp', 4.5, 'hyp', 5);
  num(M(KP.angle, 'Angle of a ladder with the ground', 'hard',
    'A 5 m ladder reaches 4.5 m up a vertical wall. Find the angle the ladder makes with the ground. Give your answer to 1 decimal place.'),
    tri.A, 1, '°', { tri, given: { C: 90, a: 4.5, c: 5 }, ask: 'A', explain: ['Height up the wall = opposite = 4.5, ladder = hypotenuse = 5.', 'sin A = 4.5/5', 'A = sin⁻¹(4.5/5)'] });
})();

// =====================================================================
// 3. g-trig-exact (Foundation)
// =====================================================================
const EX = {
  sin: { 0: ['0', 0], 30: ['1/2', 0.5], 45: ['√2/2', Math.SQRT2 / 2], 60: ['√3/2', Math.sqrt(3) / 2], 90: ['1', 1] },
  cos: { 0: ['1', 1], 30: ['√3/2', Math.sqrt(3) / 2], 45: ['√2/2', Math.SQRT2 / 2], 60: ['1/2', 0.5], 90: ['0', 0] },
  tan: { 0: ['0', 0], 30: ['1/√3', 1 / Math.sqrt(3)], 45: ['1', 1], 60: ['√3', Math.sqrt(3)] },
};
const EXPOOL = [['0', 0], ['1/2', 0.5], ['√2/2', Math.SQRT2 / 2], ['√3/2', Math.sqrt(3) / 2], ['1', 1], ['√3', Math.sqrt(3)], ['1/√3', 1 / Math.sqrt(3)]];
const exOrder = [['sin', 30], ['cos', 60], ['tan', 45], ['sin', 60], ['cos', 30], ['sin', 45], ['cos', 45], ['tan', 60], ['tan', 30], ['sin', 0], ['cos', 0], ['sin', 90], ['cos', 90], ['tan', 0]];
exOrder.forEach(([fn, ang], i) => {
  const [t, v] = EX[fn][ang];
  const wrong = EXPOOL.filter(([wt, wv]) => Math.abs(wv - v) > 1e-9).filter((_, k) => (k + i) % 2 === 0).slice(0, 3);
  const diff = ['sin30', 'cos60', 'tan45', 'sin0', 'cos0', 'sin90', 'cos90', 'tan0'].includes(fn + ang) ? 'easy' : (ang === 45 ? 'medium' : 'medium');
  choiceV(M(KP.exact, `Exact value · ${fn} ${ang}°`, diff, `Write down the exact value of ${fn} ${ang}°.`),
    { t, v }, wrong.map(([wt, wv]) => ({ t: wt, v: wv })), i, {
      calculator: false, check: { type: 'trigvalue', fn, angle: ang },
      explain: [`Use the exact-values table (or the 30-60-90 and 45-45-90 triangles).`, `${fn} ${ang}° = ${t}`],
    });
});
// find the angle from an exact value
[['sin', '1/2', 0.5, 30], ['cos', '1/2', 0.5, 60], ['tan', '1', 1, 45], ['sin', '√3/2', Math.sqrt(3) / 2, 60]].forEach(([fn, t, v, ans], i) => {
  num(M(KP.exact, `Exact value · find the angle from ${fn} θ = ${t}`, i < 2 ? 'medium' : 'hard',
    `θ is an acute angle and ${fn} θ = ${t}. Find θ without a calculator.`), ans, 0, '°', {
    calculator: false, check: { type: 'inverseExact', fn, value: v, answer: ans },
    explain: [`Look for ${t} in the ${fn} column of the exact-values table.`, `θ = ${ans}°`],
  });
});
// exact lengths
(() => {
  const mk = (skill, diff, prompt, correct, wrongs, slot, check, expl) =>
    choiceV(M(KP.exact, skill, diff, prompt), correct, wrongs, slot, { calculator: false, check, explain: expl });
  mk('Exact length · sin 30°', 'medium', 'A right-angled triangle has a 30° angle and a hypotenuse of 10 cm. What is the exact length of the side opposite the 30° angle?',
    { t: '5 cm', v: 5 }, [{ t: '5√3 cm', v: 5 * Math.sqrt(3) }, { t: '10√3 cm', v: 10 * Math.sqrt(3) }, { t: '5√2 cm', v: 5 * Math.SQRT2 }], 1,
    { type: 'rtside', theta: 30, known: 'hyp', kv: 10, find: 'opp' }, ['opp = hyp × sin 30°', '= 10 × 1/2 = 5']);
  mk('Exact length · cos 60°', 'medium', 'In a right-angled triangle the hypotenuse is 8 cm and one angle is 60°. What is the exact length of the side adjacent to the 60° angle?',
    { t: '4 cm', v: 4 }, [{ t: '4√3 cm', v: 4 * Math.sqrt(3) }, { t: '8√3 cm', v: 8 * Math.sqrt(3) }, { t: '4√2 cm', v: 4 * Math.SQRT2 }], 2,
    { type: 'rtside', theta: 60, known: 'hyp', kv: 8, find: 'adj' }, ['adj = hyp × cos 60°', '= 8 × 1/2 = 4']);
  mk('Exact length · sin 45°', 'hard', 'A right-angled triangle has a 45° angle and a hypotenuse of 6 cm. What is the exact length of the side opposite the 45° angle?',
    { t: '3√2 cm', v: 3 * Math.SQRT2 }, [{ t: '3√3 cm', v: 3 * Math.sqrt(3) }, { t: '6√2 cm', v: 6 * Math.SQRT2 }, { t: '3 cm', v: 3 }], 3,
    { type: 'rtside', theta: 45, known: 'hyp', kv: 6, find: 'opp' }, ['opp = 6 × sin 45° = 6 × √2/2', '= 3√2']);
  mk('Exact length · tan 60°', 'hard', 'A right-angled triangle has a 60° angle. The side adjacent to the 60° angle is 5 cm. What is the exact length of the opposite side?',
    { t: '5√3 cm', v: 5 * Math.sqrt(3) }, [{ t: '5/√3 cm', v: 5 / Math.sqrt(3) }, { t: '5√2 cm', v: 5 * Math.SQRT2 }, { t: '10 cm', v: 10 }], 0,
    { type: 'rtside', theta: 60, known: 'adj', kv: 5, find: 'opp' }, ['opp = adj × tan 60°', '= 5 × √3 = 5√3']);
})();
// exact arithmetic
choiceV(M(KP.exact, 'Exact value · sum of two values', 'medium', 'Work out the exact value of sin 30° + cos 60°.'),
  { t: '1', v: 1 }, [{ t: '1/2', v: 0.5 }, { t: '√3/2', v: Math.sqrt(3) / 2 }, { t: '√3', v: Math.sqrt(3) }], 1,
  { calculator: false, check: { type: 'expr', expr: 'sin(30)+cos(60)' }, explain: ['sin 30° = 1/2 and cos 60° = 1/2', '1/2 + 1/2 = 1'] });
choiceV(M(KP.exact, 'Exact value · product of two values', 'hard', 'Work out the exact value of sin 60° × cos 30°.'),
  { t: '3/4', v: 0.75 }, [{ t: '√3/2', v: Math.sqrt(3) / 2 }, { t: '1/4', v: 0.25 }, { t: '3/2', v: 1.5 }], 0,
  { calculator: false, check: { type: 'expr', expr: 'sin(60)*cos(30)' }, explain: ['sin 60° = √3/2 and cos 30° = √3/2', '(√3/2) × (√3/2) = 3/4'] });

// =====================================================================
// 4. g-trig-elev (Foundation) — elevation and depression
// =====================================================================
choice(M(KP.elev, 'Angle of elevation · definition', 'easy', 'The angle of elevation of the top of a tower is measured from…'),
  'the horizontal, looking up to the top', ['the vertical, looking up to the top', 'the ground, looking down', 'the top of the tower, looking down'], 2,
  { check: { type: 'concept' }, explain: ['An angle of elevation is the angle above the horizontal when you look up at something.'] });
choice(M(KP.elev, 'Angle of depression · definition', 'easy', 'The angle of depression from the top of a cliff to a boat is measured from…'),
  'the horizontal, looking down to the boat', ['the vertical, looking down to the boat', 'the sea, looking up to the cliff', 'the boat, looking up to the cliff'], 0,
  { check: { type: 'concept' }, explain: ['An angle of depression is the angle below the horizontal when you look down at something.'] });
[[25, 'a boat', 'a cliff'], [38, 'a swimmer', 'a lighthouse']].forEach(([ang, low, high], i) => {
  num(M(KP.elev, 'Elevation and depression are equal (alternate angles)', 'medium',
    `From ${low}, the angle of elevation of the top of ${high} is ${ang}°. What is the angle of depression of ${low} from the top of ${high}?`),
    ang, 0, '°', { check: { type: 'equal', given: ang, answer: ang }, calculator: false, explain: ['The two horizontals are parallel, so the angles of elevation and depression are alternate angles.', `They are equal: ${ang}°.`] });
});
// height from elevation
[[30, 40, 0, 'A surveyor stands 30 m from the base of a tower. The angle of elevation of the top of the tower is 40°. Find the height of the tower.', 'easy'],
 [50, 32, 1.6, 'Sam stands 50 m from a building. Her eyes are 1.6 m above the ground and the angle of elevation of the top of the building is 32°. Find the height of the building.', 'hard'],
 [12, 55, 0, 'A tree casts a shadow 12 m long when the angle of elevation of the sun is 55°. Find the height of the tree.', 'medium'],
 [85, 18, 0, 'From a point 85 m from the foot of a hill-top mast, the angle of elevation of the top of the mast is 18°. Find the height of the mast above the ground.', 'medium']]
  .forEach(([d, ang, eye, text, diff]) => {
    const tri = rt(ang, 'adj', d);
    const given = { C: 90, A: ang, b: d };
    num(M(KP.elev, eye ? 'Angle of elevation · find the height (add eye level)' : 'Angle of elevation · find the height', diff, text + ' Give your answer to 1 decimal place.'),
      tri.a + eye, 1, 'm', {
        tri, given, ask: 'a', offset: eye, figure: { type: 'scene', kind: 'elevation', show: { ...given, a: '?' } },
        explain: ['Sketch a right-angled triangle: horizontal distance = adjacent, height = opposite.', `tan ${ang}° = height ÷ ${d}`, `height = ${d} × tan ${ang}°` + (eye ? ` then add ${eye} m for eye level` : '')],
      });
  });
// angle of elevation from sides
[[5, 8, 'A vertical pole 5 m tall casts a shadow 8 m long on level ground. Find the angle of elevation of the sun.', 'easy'],
 [45, 60, 'A man stands 60 m from the base of a building 45 m high. Find the angle of elevation of the top of the building from his feet.', 'medium'],
 [12, 7, 'A flagpole 12 m tall stands on level ground. A girl stands 7 m from its base. Find the angle of elevation of the top of the pole from her feet.', 'hard']]
  .forEach(([h, d, text, diff]) => {
    const tri = rt2('opp', h, 'adj', d);
    const given = { C: 90, a: h, b: d };
    num(M(KP.elev, 'Angle of elevation · find the angle', diff, text + ' Give your answer to 1 decimal place.'), tri.A, 1, '°', {
      tri, given, ask: 'A', figure: { type: 'scene', kind: 'elevation', show: { ...given, A: '?' } },
      explain: [`Height = opposite = ${h}, distance = adjacent = ${d}.`, `tan A = ${h} ÷ ${d}`, `A = tan⁻¹(${h} ÷ ${d})`],
    });
  });
// depression
[['a', 60, 150, 'From the top of a 60 m cliff, a boat is 150 m from the base of the cliff. Find the angle of depression of the boat from the top of the cliff.', 'medium'],
 ['a', 85, 120, 'A lighthouse is 85 m tall. A ship is 120 m from its base. Find the angle of depression of the ship from the top of the lighthouse.', 'hard']]
  .forEach(([, h, d, text, diff]) => {
    const tri = rt2('opp', h, 'adj', d);
    const given = { C: 90, a: h, b: d };
    num(M(KP.elev, 'Angle of depression · find the angle', diff, text + ' Give your answer to 1 decimal place.'), tri.A, 1, '°', {
      tri, given, ask: 'A', figure: { type: 'scene', kind: 'depression', show: { ...given, A: '?' } },
      explain: ['The angle of depression equals the angle of elevation from the boat (alternate angles).', `tan A = ${h} ÷ ${d}`, `A = tan⁻¹(${h} ÷ ${d})`],
    });
  });
[[15, 60, 'From the top of a 60 m cliff the angle of depression of a boat is 15°. Find the horizontal distance from the boat to the foot of the cliff.', 'hard'],
 [34, 45, 'A woman on a 45 m tower sees a car on the ground at an angle of depression of 34°. Find the horizontal distance from the car to the foot of the tower.', 'hard']]
  .forEach(([ang, h, text, diff]) => {
    const tri = rt(ang, 'opp', h);
    const given = { C: 90, A: ang, a: h };
    num(M(KP.elev, 'Angle of depression · find the distance', diff, text + ' Give your answer to 1 decimal place.'), tri.b, 1, 'm', {
      tri, given, ask: 'b', figure: { type: 'scene', kind: 'depression', show: { ...given, b: '?' } },
      explain: ['The angle at the boat equals the angle of depression (alternate angles).', `tan ${ang}° = ${h} ÷ distance`, `distance = ${h} ÷ tan ${ang}°`],
    });
  });
// ladders, kites, planes
[['A 6 m ladder leans against a vertical wall and makes an angle of 70° with the horizontal ground. How high up the wall does it reach?', 70, 'hyp', 6, 'opp', 1, 'm', 'easy'],
 ['A kite is held on a 40 m string. The string makes an angle of 55° with the horizontal ground. How high above the ground is the kite?', 55, 'hyp', 40, 'opp', 1, 'm', 'medium'],
 ['An aeroplane climbs at a constant angle of 12° to the horizontal. How far does it fly along its path to climb 3 km?', 12, 'opp', 3, 'hyp', 1, 'km', 'hard']]
  .forEach(([text, ang, known, kv, find, dp, unit, diff]) => {
    const tri = rt(ang, known, kv);
    const given = { C: 90, A: ang, [LET[known]]: kv };
    const fn = known === 'hyp' ? 'sin' : 'sin';
    num(M(KP.elev, `${fn} in context (ladder, kite, plane)`, diff, text + ' Give your answer to 1 decimal place.'), tri[LET[find]], dp, unit, {
      tri, given, ask: LET[find], figure: { type: 'scene', kind: 'slope', show: { ...given, [LET[find]]: '?' } },
      explain: [`Sketch the right-angled triangle and label ${WORD[known]} and ${WORD[find]}.`, `sin ${ang}° = opposite ÷ hypotenuse`, find === 'opp' ? `opposite = ${kv} × sin ${ang}°` : `hypotenuse = ${kv} ÷ sin ${ang}°`],
    });
  });
(() => {
  const tri = rt2('adj', 2, 'hyp', 5);
  const given = { C: 90, b: 2, c: 5 };
  num(M(KP.elev, 'Ladder · find the angle with the ground', 'hard',
    'The foot of a 5 m ladder is 2 m from a vertical wall. Find the angle between the ladder and the ground. Give your answer to 1 decimal place.'),
    tri.A, 1, '°', {
      tri, given, ask: 'A', figure: { type: 'scene', kind: 'slope', show: { ...given, A: '?' } },
      explain: ['Distance from the wall = adjacent = 2, ladder = hypotenuse = 5.', 'cos A = 2 ÷ 5', 'A = cos⁻¹(2 ÷ 5)'],
    });
})();

// =====================================================================
// 5. g-sine (Higher)
// =====================================================================
// find a side
[[{ A: 40, B: 65 }, 'a', 8, 'b', 'easy'], [{ A: 52, C: 71 }, 'c', 12.5, 'a', 'medium'], [{ B: 28, C: 105 }, 'b', 6.4, 'c', 'medium'], [{ A: 110, B: 25 }, 'a', 14.2, 'b', 'hard']]
  .forEach(([angs, ks, kv, find, diff]) => {
    const all = { A: undefined, B: undefined, C: undefined, ...angs };
    const third = Object.keys(all).find(k => all[k] === undefined);
    all[third] = 180 - Object.values(angs).reduce((s, v) => s + v, 0);
    const tri = triFromAngles(all.A, all.B, all.C, ks, kv);
    const given = { ...angs, [ks]: kv };
    const ka = ks.toUpperCase(), fa = find.toUpperCase();
    const angText = Object.entries(angs).map(([k, v]) => `angle ${k} = ${v}°`).join(' and ');
    num(M(KP.sine, `Sine rule · find a side (${diff === 'hard' ? 'obtuse angle' : 'two angles and a side'})`, diff,
      `In triangle ABC, ${angText} and ${ks} = ${kv} cm. Find ${find}. Give your answer to 1 decimal place.`), tri[find], 1, 'cm', {
      tri, given, ask: find, figure: figTri(tri, given, find),
      explain: [`You know angle ${ka} and its opposite side ${ks}, so use the sine rule.`, `${find} / sin ${fa} = ${ks} / sin ${ka}`, `${find} = ${ks === 'a' ? '' : ''}${kv} × sin ${fa} ÷ sin ${ka}`.replace('  ', ' ')],
    });
  });
// find an angle (a > b so the angle is acute)
[[9.2, 6.5, 70], [14, 10, 58], [7.5, 5.2, 84], [20.4, 15.8, 47]].forEach(([a, b, A], i) => {
  const tri = triSSA(a, b, A);
  const given = { a, b, A };
  num(M(KP.sine, 'Sine rule · find an angle', i < 2 ? 'medium' : 'hard',
    `In triangle ABC, a = ${a} cm, b = ${b} cm and angle A = ${A}°. Find angle B. Give your answer to 1 decimal place.`), tri.B, 1, '°', {
    tri, given, ask: 'B', figure: figTri(tri, given, 'B'),
    explain: ['You know a side and its opposite angle (a and A), so use the sine rule with the angle on top.', 'sin B / b = sin A / a', `sin B = ${b} × sin ${A}° ÷ ${a}`, 'B = sin⁻¹(…)'],
  });
});
// which rule?
choice(M(KP.sine, 'Sine rule · choose the rule (AAS)', 'easy', 'In a triangle (not right-angled) you know two angles and one side. Which rule do you use to find another side?'),
  'The sine rule', ['The cosine rule', 'SOH CAH TOA', "Pythagoras' theorem"], 0,
  { check: { type: 'ruleChoice', info: 'AAS', answer: 'sine' }, explain: ['Two angles and a side (AAS) gives a pair of side and opposite angle: use the sine rule.'] });
choice(M(KP.sine, 'Sine rule · choose the rule (SSA)', 'medium', 'You know two sides of a triangle and an angle opposite one of them. Which rule helps you find the angle opposite the other side?'),
  'The sine rule', ['The cosine rule', 'The area formula ½ab sin C', "Pythagoras' theorem"], 1,
  { check: { type: 'ruleChoice', info: 'SSA', answer: 'sine' }, explain: ['A side with its opposite angle is a matching pair, so the sine rule works.'] });
choice(M(KP.sine, 'Sine rule · recall the formula', 'easy', 'Which of these is the sine rule?'),
  'a / sin A = b / sin B = c / sin C', ['a² = b² + c² − 2bc cos A', 'a / cos A = b / cos B = c / cos C', 'sin A / sin B = a × b'], 2,
  { check: { type: 'formula', answer: 'sine' }, explain: ['Sides over the sine of the opposite angle are all equal.'] });

// =====================================================================
// 6. g-cosine (Higher)
// =====================================================================
[[8, 11, 62, 'c'], [6.5, 9.4, 38, 'a'], [5.2, 7.4, 125, 'c'], [13.5, 9.8, 84, 'c']].forEach(([x, y, ang, find], i) => {
  const sides = find === 'c' ? [x, y] : [y, x];
  // build with included angle between the two known sides
  let tri, given;
  if (find === 'c') { tri = triSAS(x, y, ang); given = { a: x, b: y, C: ang }; }
  else { const t = triSAS(x, y, ang); /* angle ang is between sides x and y: call them b and c */ tri = { a: t.c, b: x, c: y, A: ang, B: t.A, C: t.B }; given = { b: x, c: y, A: ang }; }
  const [p, q] = find === 'c' ? ['a', 'b'] : ['b', 'c'];
  const incl = find === 'c' ? 'C' : 'A';
  num(M(KP.cosine, `Cosine rule · find a side${ang > 90 ? ' (obtuse angle)' : ''}`, ang > 90 || i === 3 ? 'hard' : 'medium',
    `In triangle ABC, ${p} = ${given[p]} cm, ${q} = ${given[q]} cm and angle ${incl} = ${ang}°. Find ${find}. Give your answer to 1 decimal place.`), tri[find], 1, 'cm', {
    tri, given, ask: find, figure: figTri(tri, given, find),
    explain: ['You know two sides and the angle between them (SAS), so use the cosine rule.', `${find}² = ${p}² + ${q}² − 2 × ${p} × ${q} × cos ${incl}`, `${find}² = ${given[p]}² + ${given[q]}² − 2 × ${given[p]} × ${given[q]} × cos ${ang}°`, `${find} = √(…)`],
  });
});
[[7, 8, 10, 'C', 'medium'], [5, 6, 9, 'C', 'hard'], [12, 15, 20, 'A', 'medium'], [6.5, 8.2, 10.4, 'B', 'hard']].forEach(([a, b, c, find, diff]) => {
  const tri = triSSS(a, b, c);
  const given = { a, b, c };
  num(M(KP.cosine, `Cosine rule · find an angle${tri[find] > 90 ? ' (obtuse)' : ''}`, diff,
    `In triangle ABC, a = ${a} cm, b = ${b} cm and c = ${c} cm. Find angle ${find}. Give your answer to 1 decimal place.`), tri[find], 1, '°', {
    tri, given, ask: find, figure: figTri(tri, given, find),
    explain: ['You know all three sides (SSS), so use the cosine rule rearranged for the angle.', `cos ${find} = (${[...'abc'].filter(s => s !== find.toLowerCase()).join('² + ')}² − ${find.toLowerCase()}²) ÷ (2 × …)`, `${find} = cos⁻¹(…)`],
  });
});
choice(M(KP.cosine, 'Cosine rule · choose the rule (SAS)', 'easy', 'You know two sides of a triangle and the angle between them. Which rule do you use to find the third side?'),
  'The cosine rule', ['The sine rule', 'SOH CAH TOA', 'The area formula ½ab sin C'], 1,
  { check: { type: 'ruleChoice', info: 'SAS', answer: 'cosine' }, explain: ['Two sides and the angle between them (SAS) has no matching side–angle pair: use the cosine rule.'] });
choice(M(KP.cosine, 'Cosine rule · choose the rule (SSS)', 'medium', 'You know all three sides of a triangle and need an angle. Which rule do you use?'),
  'The cosine rule', ['The sine rule', "Pythagoras' theorem", 'SOH CAH TOA'], 2,
  { check: { type: 'ruleChoice', info: 'SSS', answer: 'cosine' }, explain: ['With three sides and no angle, there is no matching pair for the sine rule. Use the cosine rule.'] });
choice(M(KP.cosine, 'Cosine rule · recall the formula', 'easy', 'Which of these is the cosine rule?'),
  'a² = b² + c² − 2bc cos A', ['a² = b² + c² + 2bc cos A', 'a² = b² + c² − 2bc sin A', 'a / sin A = b / sin B'], 3,
  { check: { type: 'formula', answer: 'cosine' }, explain: ['Remember the minus sign and cos of the angle opposite side a.'] });

// =====================================================================
// 7. g-area-sin (Higher)
// =====================================================================
const heron = t => { const s = (t.a + t.b + t.c) / 2; return Math.sqrt(s * (s - t.a) * (s - t.b) * (s - t.c)); };
[[6, 9, 40, 'easy'], [12.5, 8, 65, 'medium'], [7.2, 5.5, 130, 'hard'], [10, 10, 25, 'medium']].forEach(([a, b, C, diff]) => {
  const tri = triSAS(a, b, C);
  const given = { a, b, C };
  num(M(KP.area, `Area = ½ab sin C${C > 90 ? ' (obtuse angle)' : ''}`, diff,
    `Triangle ABC has a = ${a} cm, b = ${b} cm and angle C = ${C}°. Find the area of the triangle. Give your answer to 1 decimal place.`), 0.5 * a * b * sinD(C), 1, 'cm²', {
    tri, given, ask: 'area', figure: figTri(tri, given, 'c'),
    explain: ['The angle C is between sides a and b, so use area = ½ab sin C.', `area = ½ × ${a} × ${b} × sin ${C}°`],
  });
});
[[24, 8, 7], [35, 10, 9]].forEach(([area, a, b], i) => {
  const C = asinD(2 * area / (a * b));
  const tri = triSAS(a, b, C);
  const given = { a, b, area };
  num(M(KP.area, 'Area = ½ab sin C · find the angle', i ? 'hard' : 'medium',
    `A triangle has sides a = ${a} cm and b = ${b} cm with an acute angle C between them. Its area is ${area} cm². Find angle C. Give your answer to 1 decimal place.`), C, 1, '°', {
    tri, given, ask: 'C', area, figure: { type: 'triangle', show: { a, b, C: '?' } },
    explain: [`area = ½ab sin C → ${area} = ½ × ${a} × ${b} × sin C`, `sin C = ${2 * area} ÷ ${a * b}`, 'C = sin⁻¹(…)'],
  });
});
[[30, 9, 48], [52, 11, 70]].forEach(([area, a, C], i) => {
  const b = 2 * area / (a * sinD(C));
  const tri = triSAS(a, b, C);
  const given = { a, C, area };
  num(M(KP.area, 'Area = ½ab sin C · find a side', i ? 'hard' : 'medium',
    `A triangle has area ${area} cm². Two of its sides are a = ${a} cm and b, and the angle between them is C = ${C}°. Find b. Give your answer to 1 decimal place.`), b, 1, 'cm', {
    tri, given, ask: 'b', area, figure: { type: 'triangle', show: { a, b: '?', C } },
    explain: [`area = ½ab sin C → ${area} = ½ × ${a} × b × sin ${C}°`, `b = ${2 * area} ÷ (${a} × sin ${C}°)`],
  });
});
choice(M(KP.area, 'Area formula · recall', 'easy', 'Triangle ABC has sides a and b with the angle C between them. Which formula gives its area?'),
  'Area = ½ ab sin C', ['Area = ½ ab cos C', 'Area = ab sin C', 'Area = ½ ab'], 0,
  { check: { type: 'formula', answer: 'area' }, explain: ['Area = ½ × side × side × sine of the angle between them.'] });

// =====================================================================
// 8. g-3d (Higher)
// =====================================================================
[[3, 4, 12, 'easy'], [4, 6, 12, 'medium'], [8, 6, 5, 'medium'], [9, 6, 7, 'hard']].forEach(([l, w, h, diff]) => {
  num(M(KP.d3, '3D Pythagoras · space diagonal of a cuboid', diff,
    `A cuboid measures ${l} cm by ${w} cm by ${h} cm. Find the length of a space diagonal (corner to opposite corner). Give your answer to 1 decimal place.`),
    Math.sqrt(l * l + w * w + h * h), 1, 'cm', {
      solid: { type: 'cuboid', l, w, h, ask: 'space-diagonal' }, figure: { type: 'cuboid', l, w, h },
      explain: ['Find the diagonal of the base: √(l² + w²).', 'Then use Pythagoras again with the height: √(base diagonal² + h²).', `= √(${l}² + ${w}² + ${h}²)`],
    });
});
[[8, 6, 5, 'medium'], [12, 5, 9, 'hard'], [7, 4, 10, 'hard']].forEach(([l, w, h, diff]) => {
  const bd = Math.hypot(l, w);
  num(M(KP.d3, '3D trig · angle between a space diagonal and the base', diff,
    `A cuboid measures ${l} cm by ${w} cm by ${h} cm. Find the angle between a space diagonal and the base. Give your answer to 1 decimal place.`),
    atanD(h / bd), 1, '°', {
      solid: { type: 'cuboid', l, w, h, ask: 'diagonal-base-angle' }, figure: { type: 'cuboid', l, w, h },
      explain: ['Find the diagonal of the base first: √(l² + w²).', 'The angle is in a right-angled triangle: opposite = h, adjacent = base diagonal.', 'θ = tan⁻¹(h ÷ base diagonal)'],
    });
});
[[10, 12, 'edge', 'medium'], [8, 10, 'edge', 'hard']].forEach(([s, h, , diff]) => {
  num(M(KP.d3, '3D Pythagoras · length of a sloping edge of a pyramid', diff,
    `A pyramid has a square base of side ${s} cm. Its apex is ${h} cm vertically above the centre of the base. Find the length of a sloping edge. Give your answer to 1 decimal place.`),
    Math.sqrt(h * h + (s * Math.SQRT2 / 2) ** 2), 1, 'cm', {
      solid: { type: 'pyramid', s, h, ask: 'edge' }, figure: { type: 'pyramid', s, h },
      explain: ['The centre of the base is half a diagonal from each corner: ½ × s√2.', 'Use Pythagoras with the vertical height.', `edge = √(${h}² + (½ × ${s}√2)²)`],
    });
});
[[10, 12, 'medium'], [8, 10, 'hard']].forEach(([s, h, diff]) => {
  num(M(KP.d3, '3D trig · angle between a sloping edge and the base of a pyramid', diff,
    `A pyramid has a square base of side ${s} cm. Its apex is ${h} cm vertically above the centre of the base. Find the angle between a sloping edge and the base. Give your answer to 1 decimal place.`),
    atanD(h / (s * Math.SQRT2 / 2)), 1, '°', {
      solid: { type: 'pyramid', s, h, ask: 'edge-angle' }, figure: { type: 'pyramid', s, h },
      explain: ['Half the base diagonal = ½ × s√2 (adjacent).', 'Vertical height = h (opposite).', 'θ = tan⁻¹(h ÷ half diagonal)'],
    });
});

// =====================================================================
// 9. a-trig-graph (Higher) — graphs, any-angle values, identities
// =====================================================================
const GV = [['sin', 270, -1], ['cos', 180, -1], ['tan', 180, 0], ['cos', 270, 0], ['sin', 180, 0], ['cos', 360, 1]];
const GPOOL = [[-1, '−1'], [0, '0'], [1, '1'], [0.5, '1/2'], [-0.5, '−1/2']];
GV.forEach(([fn, ang, v], i) => {
  const t = GPOOL.find(p => p[0] === v)[1];
  const wrong = GPOOL.filter(p => p[0] !== v).filter((_, k) => (k + i) % 2 === 0).slice(0, 3);
  choiceV(M(KP.graph, `Values from the graph · ${fn} ${ang}°`, i < 3 ? 'medium' : 'hard', `Write down the value of ${fn} ${ang}°.`),
    { t, v }, wrong.map(([wv, wt]) => ({ t: wt, v: wv })), i + 1, {
      calculator: false, check: { type: 'trigvalue', fn, angle: ang },
      explain: [`Picture the graph of y = ${fn} x at x = ${ang}°.`, `${fn} ${ang}° = ${t}`],
    });
});
[['sin', 0.5, [30, 150], ['30° and 150°', '30° and 330°', '60° and 120°', '150° and 210°']],
 ['cos', 0.5, [60, 300], ['60° and 300°', '60° and 120°', '30° and 330°', '120° and 240°']],
 ['tan', 1, [45, 225], ['45° and 225°', '45° and 135°', '45° and 315°', '135° and 315°']],
 ['sin', -0.5, [210, 330], ['210° and 330°', '30° and 150°', '150° and 210°', '240° and 300°']],
 ['cos', -0.5, [120, 240], ['120° and 240°', '60° and 300°', '30° and 150°', '150° and 210°']]]
  .forEach(([fn, v, sols, opts], i) => {
    choice(M(KP.graph, `Solve ${fn} x = ${v} for 0° ≤ x ≤ 360°`, i < 2 ? 'medium' : 'hard',
      `Solve ${fn} x = ${v < 0 ? '−' + Math.abs(v) : v} for 0° ≤ x ≤ 360°.`),
      opts[0], opts.slice(1), i + 1, {
        calculator: true, check: { type: 'solve', fn, value: v, answer: sols },
        explain: [`First find the acute/principal angle: ${fn}⁻¹(${Math.abs(v)}).`, 'Use the symmetry of the graph (or a CAST diagram) to find the second solution.', `Solutions: ${opts[0]}.`],
      });
  });
choiceV(M(KP.graph, 'Graph features · maximum value', 'medium', 'What is the maximum value of y = 3 sin x?'),
  { t: '3', v: 3 }, [{ t: '1', v: 1 }, { t: '6', v: 6 }, { t: '−3', v: -3 }], 2,
  { calculator: false, check: { type: 'extreme', expr: '3*sin(x)', which: 'max' }, explain: ['sin x has a maximum of 1.', 'Multiplying by 3 stretches the graph: maximum 3.'] });
choiceV(M(KP.graph, 'Graph features · minimum value', 'hard', 'What is the minimum value of y = 2 cos x + 1?'),
  { t: '−1', v: -1 }, [{ t: '−2', v: -2 }, { t: '1', v: 1 }, { t: '3', v: 3 }], 0,
  { calculator: false, check: { type: 'extreme', expr: '2*cos(x)+1', which: 'min' }, explain: ['cos x has a minimum of −1.', '2 × (−1) + 1 = −1'] });
choiceV(M(KP.graph, 'Graph features · period of tan', 'medium', 'What is the period of y = tan x (the angle after which the graph repeats)?'),
  { t: '180°', v: 180 }, [{ t: '90°', v: 90 }, { t: '360°', v: 360 }, { t: '270°', v: 270 }], 3,
  { calculator: false, check: { type: 'period', expr: 'tan(x)' }, explain: ['The tan graph repeats every 180°.'] });
choiceV(M(KP.graph, 'Graph features · number of solutions', 'hard', 'How many solutions does cos x = 0.3 have for 0° ≤ x ≤ 360°?'),
  { t: '2', v: 2 }, [{ t: '1', v: 1 }, { t: '3', v: 3 }, { t: '4', v: 4 }], 1,
  { calculator: false, check: { type: 'rootcount', expr: 'cos(x)-0.3' }, explain: ['The line y = 0.3 crosses one full cosine cycle twice.'] });
// identities
choiceV(M(KP.graph, 'Identity · tan θ = sin θ ÷ cos θ', 'medium', 'sin θ = 0.6 and cos θ = 0.8. Work out tan θ.'),
  { t: '0.75', v: 0.75 }, [{ t: '1.33', v: 1.33 }, { t: '0.48', v: 0.48 }, { t: '1.4', v: 1.4 }], 0,
  { calculator: true, check: { type: 'expr', expr: '0.6/0.8', raw: true }, explain: ['tan θ = sin θ ÷ cos θ', '= 0.6 ÷ 0.8 = 0.75'] });
choiceV(M(KP.graph, 'Identity · sin²θ + cos²θ = 1', 'hard', 'θ is acute and sin θ = 3/5. Use sin²θ + cos²θ = 1 to find cos θ.'),
  { t: '4/5', v: 0.8 }, [{ t: '3/5', v: 0.6 }, { t: '2/5', v: 0.4 }, { t: '5/4', v: 1.25 }], 2,
  { calculator: false, check: { type: 'expr', expr: 'sqrt(1-(3/5)**2)', raw: true }, explain: ['cos²θ = 1 − (3/5)² = 16/25', 'cos θ = 4/5 (positive, as θ is acute)'] });
choice(M(KP.graph, 'Identity · sin²θ + cos²θ', 'medium', 'Which expression is always equal to sin²θ + cos²θ?'),
  '1', ['0', 'sin θ cos θ', 'tan θ'], 1,
  { check: { type: 'identity' }, explain: ['sin²θ + cos²θ = 1 for every angle θ.'] });

// ---------- output ----------
const out = path.join(__dirname, '..', 'data', 'trig-questions.json');
fs.writeFileSync(out, JSON.stringify({ version: 1, topic: 'trigonometry', questions: Q }, null, 1));
const by = {}; Q.forEach(q => { by[q.kp] = (by[q.kp] || 0) + 1; });
console.log(`wrote ${Q.length} questions -> ${out}`);
console.log(by);
if (TIES.length) { console.log('NEAR-TIES:'); TIES.forEach(t => console.log('  ' + t)); process.exitCode = 1; }
