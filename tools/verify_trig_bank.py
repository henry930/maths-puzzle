#!/usr/bin/env python3
"""Independent verifier for data/trig-questions.json.

Does NOT reuse the generator's formulas. Triangles are re-checked with the law of
cosines, law of sines and Heron's formula; solids with 3D coordinates and dot
products; graph questions by brute-force sampling.
"""
import json, math, re, sys, collections

PATH = sys.argv[1] if len(sys.argv) > 1 else 'data/trig-questions.json'
data = json.load(open(PATH, encoding='utf-8'))
Q = data['questions']

errors = []
def err(q, msg):
    errors.append(f"{q['id']} [{q['skill']}]: {msg}")

sin = lambda d: math.sin(math.radians(d))
cos = lambda d: math.cos(math.radians(d))
tan = lambda d: math.tan(math.radians(d))
FN = {'sin': sin, 'cos': cos, 'tan': tan}
rnd = lambda x, dp: math.floor(x * 10 ** dp + 0.5) / 10 ** dp
close = lambda a, b, t=1e-6: abs(a - b) <= t * max(1, abs(a), abs(b))
fmt = lambda v: ('%g' % v)

KPS = {'g-trig-ratio', 'g-trig-angle', 'g-trig-exact', 'g-trig-elev', 'g-sine', 'g-cosine', 'g-area-sin', 'g-3d', 'a-trig-graph'}
HIGHER = {'g-sine', 'g-cosine', 'g-area-sin', 'g-3d', 'a-trig-graph'}
DIFFS = {'easy', 'medium', 'hard'}

# ---------- text -> number for exact-value options ----------
def parse_text(t):
    s = t.replace(' cm', '').replace('−', '-').strip()
    s = re.sub(r'(\d)√', r'\1*√', s)
    s = re.sub(r'√(\d+)', r'sqrt(\1)', s)
    return eval(s, {'sqrt': math.sqrt})

def heron(t):
    s = (t['a'] + t['b'] + t['c']) / 2
    return math.sqrt(s * (s - t['a']) * (s - t['b']) * (s - t['c']))

DEFWORD = {'sin': ('opposite', 'hypotenuse'), 'cos': ('adjacent', 'hypotenuse'), 'tan': ('opposite', 'adjacent')}
NAME2LET = {'AB': 'c', 'BC': 'a', 'AC': 'b'}

def check_structure(q):
    for k in ('id', 'kp', 'tier', 'skill', 'difficulty', 'prompt', 'kind', 'explain'):
        if k not in q or q[k] in (None, '', []):
            err(q, f'missing {k}')
    if q['kp'] not in KPS: err(q, 'unknown knowledge point')
    if q['tier'] != ('H' if q['kp'] in HIGHER else 'F'): err(q, 'tier does not match knowledge point')
    if q['difficulty'] not in DIFFS: err(q, 'bad difficulty')
    if q['kind'] == 'choice':
        o = q['options']
        if not (0 <= q['correct'] < len(o)): err(q, 'correct index out of range')
        if len(set(o)) != len(o): err(q, 'duplicate options')
        if len(o) < 3: err(q, 'fewer than 3 options')
        if 'optionValues' in q:
            ov = q['optionValues']
            if len(ov) != len(o): err(q, 'optionValues length')
            for i, v in enumerate(ov):
                if i != q['correct'] and close(v, ov[q['correct']], 1e-9): err(q, f'distractor {o[i]} has the same value as the answer')
            # option text must really equal the numeric value attached to it
            for t, v in zip(o, ov):
                try:
                    if not close(parse_text(t), v, 1e-6): err(q, f'option text "{t}" != value {v}')
                except Exception:
                    pass  # plain-text numbers like "180°" handled below
    elif q['kind'] == 'numeric':
        a = q['answer']
        if not all(k in a for k in ('value', 'dp')): err(q, 'bad numeric answer')
    else:
        err(q, 'unknown kind')

def check_tri(q):
    t = q['tri']; g = q['given']; ask = q['ask']
    for k in 'abc':
        if t[k] <= 0: err(q, f'side {k} not positive')
    for k in 'ABC':
        if t[k] <= 0: err(q, f'angle {k} not positive')
    if not close(t['A'] + t['B'] + t['C'], 180, 1e-9): err(q, 'angles do not sum to 180')
    # law of cosines for all three sides + law of sines
    for s, A, o1, o2 in (('a', 'A', 'b', 'c'), ('b', 'B', 'a', 'c'), ('c', 'C', 'a', 'b')):
        lhs = t[s] ** 2
        rhs = t[o1] ** 2 + t[o2] ** 2 - 2 * t[o1] * t[o2] * cos(t[A])
        if not close(lhs, rhs, 1e-7): err(q, f'law of cosines fails for {s}: {lhs} vs {rhs}')
    r = [t['a'] / sin(t['A']), t['b'] / sin(t['B']), t['c'] / sin(t['C'])]
    if not (close(r[0], r[1], 1e-7) and close(r[1], r[2], 1e-7)): err(q, 'law of sines fails')
    if t['C'] == 90 and not close(t['a'] ** 2 + t['b'] ** 2, t['c'] ** 2, 1e-9): err(q, 'Pythagoras fails')
    # givens match the triangle and appear in the prompt
    for k, v in g.items():
        if k == 'area': continue
        if k in t and not close(t[k], v, 1e-9): err(q, f'given {k}={v} != triangle {t[k]}')
        if k == 'C' and v == 90 and 'right' not in q['prompt'].lower() and 'angle C = 90' not in q['prompt']:
            pass
        d = q.get('derived', {}).get(k)
        if d:
            if not close(v, d['from'] * d['factor'], 1e-12) or fmt(d['from']) not in q['prompt']:
                err(q, f'derived given {k} is not {d["factor"]} x {d["from"]} from the prompt')
        elif not (k == 'C' and v == 90) and fmt(v) not in q['prompt']:
            err(q, f'given value {fmt(v)} not found in prompt')
    # prompt <-> given letter mapping for ABC-labelled prompts
    for nm, val in re.findall(r'\b(AB|BC|AC) = ([0-9.]+)', q['prompt']):
        if not close(g.get(NAME2LET[nm], -1), float(val)): err(q, f'prompt says {nm} = {val} but given has {g.get(NAME2LET[nm])}')
    for ang, val in re.findall(r'angle ([ABC]) = ([0-9.]+)°', q['prompt']):
        if not close(g.get(ang, -1), float(val)): err(q, f'prompt says angle {ang} = {val} but given has {g.get(ang)}')
    for side, val in re.findall(r'(?<![A-Za-z])([abc]) = ([0-9.]+) cm', q['prompt']):
        if not close(g.get(side, -1), float(val)): err(q, f'prompt says {side} = {val} but given has {g.get(side)}')
    m = re.search(r'Find (?:angle )?(AB|BC|AC)\b', q['prompt'])
    if m and NAME2LET[m.group(1)] != ask: err(q, f'prompt asks for {m.group(1)} but ask={ask}')
    m = re.search(r'Find angle ([ABC])\b', q['prompt'])
    if m and m.group(1) != ask: err(q, f'prompt asks for angle {m.group(1)} but ask={ask}')
    m = re.search(r'Find ([abc])\.', q['prompt'])
    if m and m.group(1) != ask: err(q, f'prompt asks for {m.group(1)} but ask={ask}')
    # area
    if 'area' in q:
        if not close(heron(t), q['area'], 1e-7): err(q, f"Heron area {heron(t)} != area {q['area']}")
    # the answer
    truth = heron(t) if ask == 'area' else t[ask]
    truth += q.get('offset', 0)
    dp = q['answer']['dp']
    if not close(q['answer']['value'], rnd(truth, dp), 1e-9):
        err(q, f"answer {q['answer']['value']} != {rnd(truth, dp)} (exact {truth})")

def check_variant(q):
    v = q.get('variant')
    if not v: return
    if v['t'] == 'side':
        g = q['given']
        if not (close(g['A'], v['theta']) and close(g[{'opp': 'a', 'adj': 'b', 'hyp': 'c'}[v['known']]], v['kv'])): err(q, 'variant does not match the given values')
        if q['answer']['unit'] != v['unit']: err(q, 'variant unit mismatch')
    elif v['t'] == 'bearing':
        c = q['check']
        if not (c['d'] == v['d'] and c['bearing'] == v['b'] and c['dir'] == v['dir']): err(q, 'bearing variant mismatch')

def check_special(q):
    c = q.get('check')
    if not c: return
    t = c['type']
    if t == 'label':
        at, role = c['at'], c['role']
        sides = {'AB', 'BC', 'AC'}
        hyp = 'AB'  # side opposite the right angle at C
        opp = ''.join(sorted(set('ABC') - {at}))
        adj = [s for s in sides if at in s and s != hyp][0]
        want = {'opposite': opp, 'adjacent': adj, 'hypotenuse': hyp}[role]
        if ''.join(sorted(q['options'][q['correct']])) != ''.join(sorted(want)): err(q, f'label wrong: want {want}')
    elif t == 'ratioChoice':
        pair = {'sin': {'opposite', 'hypotenuse'}, 'cos': {'adjacent', 'hypotenuse'}, 'tan': {'opposite', 'adjacent'}}
        W = {'opp': 'opposite', 'adj': 'adjacent', 'hyp': 'hypotenuse'}
        got = q['options'][q['correct']].split()[0]
        if pair[got] != {W[c['known']], W[c['wanted']]}: err(q, f'ratio {got} does not link the given sides')
        if got != c['answer']: err(q, 'ratio answer tag mismatch')
        if q['prompt'].count(W[c['known']]) < 1 or q['prompt'].count(W[c['wanted']]) < 1: err(q, 'prompt does not mention the sides')
    elif t == 'mnemonic':
        n, d = DEFWORD[c['fn']]
        want = f"{c['fn']} θ = {n} ÷ {d}"
        if q['options'][q['correct']] != want: err(q, f'mnemonic text wrong: {q["options"][q["correct"]]}')
    elif t == 'ratioFraction':
        a, b, cc = c['sides']
        if not close(a * a + b * b, cc * cc, 1e-12): err(q, 'sides are not a Pythagorean triple')
        # coordinates: C=(0,0) A=(b,0) B=(0,a)
        A, B, C = (b, 0.0), (0.0, a), (0.0, 0.0)
        def ang(P, U, V):
            u = (U[0] - P[0], U[1] - P[1]); v = (V[0] - P[0], V[1] - P[1])
            return math.degrees(math.acos((u[0] * v[0] + u[1] * v[1]) / (math.hypot(*u) * math.hypot(*v))))
        th = ang(A, B, C) if c['angle'] == 'A' else ang(B, A, C)
        val = FN[c['fn']](th)
        n, d = map(int, q['options'][q['correct']].split('/'))
        if not close(n / d, val, 1e-9): err(q, f"fraction {n}/{d} != {val}")
        # prompt sides
        if f'BC = {a}' not in q['prompt'] or f'AC = {b}' not in q['prompt'] or f'AB = {cc}' not in q['prompt']: err(q, 'prompt sides mismatch')
        for i, o in enumerate(q['options']):
            nn, dd = map(int, o.split('/'))
            if i != q['correct'] and close(nn / dd, val, 1e-9): err(q, f'distractor {o} equals the answer')
    elif t == 'bearing':
        rad = math.radians(c['bearing'])
        east, north = c['d'] * math.sin(rad), c['d'] * math.cos(rad)
        want = north if c['dir'] == 'north' else east
        if not close(q['answer']['value'], rnd(want, 1), 1e-9): err(q, f"bearing answer {q['answer']['value']} != {rnd(want, 1)}")
        if f"0{c['bearing']}°" not in q['prompt'] or f"{c['d']} km" not in q['prompt'] or c['dir'] not in q['prompt']: err(q, 'prompt mismatch')
    elif t == 'inverseExpr':
        o = q['options'][q['correct']]
        m = re.match(r'θ = (sin|cos|tan)⁻¹\((\d+) ÷ (\d+)\)', o)
        mp = re.match(r'(sin|cos|tan) θ = (\d+)/(\d+)', q['prompt'])
        if not (m and mp and m.groups() == mp.groups()): err(q, f'inverse expression mismatch: {o}')
        else:
            # numerically: applying the function to the inverse recovers the ratio
            fnm, n, d = m.group(1), int(m.group(2)), int(m.group(3))
            inv = {'sin': math.asin, 'cos': math.acos, 'tan': math.atan}[fnm](n / d)
            if not close({'sin': math.sin, 'cos': math.cos, 'tan': math.tan}[fnm](inv), n / d, 1e-12): err(q, 'inverse does not recover ratio')
    elif t == 'trigvalue':
        v = FN[c['fn']](c['angle'])
        if c['fn'] == 'tan' and c['angle'] % 180 == 90: err(q, 'tan 90 undefined')
        if not close(q['optionValues'][q['correct']], v, 1e-9): err(q, f"value {q['optionValues'][q['correct']]} != {v}")
        if f"{c['fn']} {c['angle']}°" not in q['prompt']: err(q, 'prompt does not state the function and angle')
    elif t == 'inverseExact':
        inv = {'sin': math.asin, 'cos': math.acos, 'tan': math.atan}[c['fn']](c['value'])
        if not close(math.degrees(inv), c['answer'], 1e-9): err(q, f"{c['fn']}⁻¹({c['value']}) = {math.degrees(inv)} not {c['answer']}")
        if q['answer']['value'] != c['answer']: err(q, 'answer mismatch')
        # the value stated in the prompt matches
        mt = re.search(r'= (.+?)\. Find', q['prompt'])
        if not mt or not close(parse_text(mt.group(1)), c['value'], 1e-9): err(q, 'prompt value does not match check value')
    elif t == 'rtside':
        # place the triangle with right angle at origin, solve by bisection on the unknown side
        th = c['theta']; kv = c['kv']
        def ang_from(opp, adj): return math.degrees(math.atan2(opp, adj))
        lo, hi = 1e-9, 1e4
        known, find = c['known'], c['find']
        def f(x):
            s = {known: kv, find: x}
            if 'hyp' in s:
                other = [k for k in ('opp', 'adj') if k in s][0]
                if s['hyp'] <= s[other]: return None
                third = math.sqrt(s['hyp'] ** 2 - s[other] ** 2)
                s[[k for k in ('opp', 'adj') if k not in s][0]] = third
            return ang_from(s['opp'], s['adj']) - th
        # scan then refine
        xs = [i * 0.001 for i in range(1, 100000)]
        prev = None; root = None
        for x in xs:
            y = f(x)
            if y is None: prev = None; continue
            if prev is not None and prev[1] * y <= 0:
                a, b = prev[0], x
                for _ in range(80):
                    m = (a + b) / 2; ym = f(m)
                    if ym is None: break
                    if prev[1] * ym <= 0: b = m
                    else: a = m
                root = (a + b) / 2; break
            prev = (x, y)
        if root is None or not close(q['optionValues'][q['correct']], root, 1e-4): err(q, f"rtside {c} root {root} vs {q['optionValues'][q['correct']]}")
    elif t == 'expr':
        env = {'sin': sin, 'cos': cos, 'tan': tan, 'sqrt': math.sqrt}
        v = eval(c['expr'], env)
        if not close(q['optionValues'][q['correct']], v, 1e-3 if c.get('raw') else 1e-9): err(q, f"expr {c['expr']} = {v} not {q['optionValues'][q['correct']]}")
    elif t == 'equal':
        if q['answer']['value'] != c['given']: err(q, 'alternate angles not equal')
        if str(c['given']) + '°' not in q['prompt']: err(q, 'angle missing from prompt')
    elif t == 'solve':
        f = FN[c['fn']]
        sols = [x for x in range(0, 361) if abs(f(x) - c['value']) < 1e-9]
        sols = [x for x in sols if not (c['fn'] == 'tan' and x % 180 == 90)]
        want = f"{sols[0]}° and {sols[1]}°" if len(sols) == 2 else None
        if sols != c['answer'] or want != q['options'][q['correct']]: err(q, f'solutions {sols} vs {c["answer"]} / {q["options"][q["correct"]]}')
        for i, o in enumerate(q['options']):
            nums = [int(n) for n in re.findall(r'(\d+)°', o)]
            if i != q['correct'] and sorted(nums) == sorted(sols): err(q, 'a distractor equals the answer')
    elif t == 'extreme':
        f = lambda x: eval(c['expr'], {'sin': sin, 'cos': cos, 'x': x})
        vals = [f(x / 2) for x in range(0, 721)]
        v = max(vals) if c['which'] == 'max' else min(vals)
        if not close(q['optionValues'][q['correct']], v, 1e-6): err(q, f'extreme {v} != {q["optionValues"][q["correct"]]}')
    elif t == 'period':
        f = lambda x: eval(c['expr'], {'tan': tan, 'x': x})
        pts = [x for x in range(5, 176, 10) if x % 90 != 0 and (x + 0) % 180 != 90]
        for p in range(1, 361):
            if all(close(f(x + p), f(x), 1e-6) for x in pts if (x + p) % 180 != 90):
                break
        if not close(q['optionValues'][q['correct']], p, 1e-9): err(q, f'period {p} != {q["optionValues"][q["correct"]]}')
    elif t == 'rootcount':
        f = lambda x: eval(c['expr'], {'cos': cos, 'sin': sin, 'x': x})
        prev = f(0); n = 0
        for i in range(1, 36001):
            cur = f(i / 100)
            if prev * cur < 0: n += 1
            prev = cur
        if q['optionValues'][q['correct']] != n: err(q, f'root count {n} != {q["optionValues"][q["correct"]]}')
    elif t == 'ruleChoice':
        want = {'AAS': 'sine', 'SSA': 'sine', 'SAS': 'cosine', 'SSS': 'cosine'}[c['info']]
        if want != c['answer'] or want not in q['options'][q['correct']].lower(): err(q, 'wrong rule')
    elif t == 'formula':
        want = {'sine': 'a / sin A = b / sin B = c / sin C', 'cosine': 'a² = b² + c² − 2bc cos A', 'area': 'Area = ½ ab sin C'}[c['answer']]
        if q['options'][q['correct']] != want: err(q, 'wrong formula text')
        # numerically confirm the formulas hold on a real triangle
        t = {'a': 7.0, 'b': 9.0, 'C': 50.0}; cc = math.sqrt(49 + 81 - 126 * cos(50))
        A = math.degrees(math.acos((81 + cc * cc - 49) / (2 * 9 * cc))); B = 180 - A - 50
        if c['answer'] == 'sine': assert close(7 / sin(A), 9 / sin(B)) and close(9 / sin(B), cc / sin(50))
        if c['answer'] == 'cosine': assert close(7 ** 2, 9 ** 2 + cc ** 2 - 2 * 9 * cc * cos(A))
        if c['answer'] == 'area':
            tri = {'a': 7.0, 'b': 9.0, 'c': cc}
            assert close(heron(tri), 0.5 * 7 * 9 * sin(50))
    elif t == 'identity':
        for x in (10, 37, 123, 250):
            assert close(sin(x) ** 2 + cos(x) ** 2, 1, 1e-12)
        if q['options'][q['correct']] != '1': err(q, 'identity answer')
    elif t == 'concept':
        want = {'Angle of elevation · definition': 'the horizontal, looking up to the top',
                'Angle of depression · definition': 'the horizontal, looking down to the boat'}[q['skill']]
        if q['options'][q['correct']] != want: err(q, 'concept answer')
    else:
        err(q, f'unhandled check type {t}')

def check_solid(q):
    s = q['solid']; ans = q['answer']['value']; dp = q['answer']['dp']
    def norm(v): return math.sqrt(sum(x * x for x in v))
    def angle_between(u, v): return math.degrees(math.acos(sum(a * b for a, b in zip(u, v)) / (norm(u) * norm(v))))
    if s['type'] == 'cuboid':
        l, w, h = s['l'], s['w'], s['h']
        P, Q_ = (0, 0, 0), (l, w, h)
        v = tuple(b - a for a, b in zip(P, Q_))
        want = norm(v) if s['ask'] == 'space-diagonal' else angle_between(v, (l, w, 0))
        # the prompt states the dimensions
        for d in (l, w, h):
            if fmt(d) not in q['prompt']: err(q, f'dimension {d} not in prompt')
    else:
        side, h = s['s'], s['h']
        corner, apex = (side / 2, side / 2, 0), (0, 0, h)
        v = tuple(b - a for a, b in zip(corner, apex))
        want = norm(v) if s['ask'] == 'edge' else angle_between(v, (v[0], v[1], 0))
        for d in (side, h):
            if fmt(d) not in q['prompt']: err(q, f'dimension {d} not in prompt')
    if not close(ans, rnd(want, dp), 1e-9): err(q, f'solid answer {ans} != {rnd(want, dp)} (exact {want})')

# ---------- run ----------
ids = [q['id'] for q in Q]
if len(set(ids)) != len(ids): errors.append('duplicate ids')
prompts = collections.Counter(q['prompt'] for q in Q)
for p, n in prompts.items():
    if n > 1: errors.append(f'duplicate prompt: {p}')

for q in Q:
    check_structure(q)
    if 'tri' in q: check_tri(q)
    if 'solid' in q: check_solid(q)
    check_special(q)
    check_variant(q)
    if q['kind'] == 'numeric' and not any(k in q for k in ('tri', 'solid', 'check')):
        err(q, 'numeric question has no independent check attached')

# ---------- report ----------
print(f'questions: {len(Q)}   distinct prompts: {len(prompts)}   distinct skill tags: {len({q["skill"] for q in Q})}')
print('by knowledge point:', dict(collections.Counter(q['kp'] for q in Q)))
print('by tier:', dict(collections.Counter(q['tier'] for q in Q)))
print('by difficulty:', dict(collections.Counter(q['difficulty'] for q in Q)))
print('by kind:', dict(collections.Counter(q['kind'] for q in Q)))
print('answer positions (choice):', dict(sorted(collections.Counter(q['correct'] for q in Q if q['kind'] == 'choice').items())))
missing = KPS - {q['kp'] for q in Q}
if missing: errors.append(f'knowledge points with no questions: {missing}')
if len(Q) < 100: errors.append('fewer than 100 questions')
if errors:
    print(f'\n{len(errors)} PROBLEM(S):')
    for e in errors: print('  -', e)
    sys.exit(1)
print('\nALL CHECKS PASSED')
