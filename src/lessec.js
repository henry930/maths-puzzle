/* ---------- short "just the part you need" lessons: for each level type, pick the steps of a full lesson that it uses ----------
   KSL.<game> = [[regex on skill name, button label, [[lessonId,[step numbers]],...]], ...]   (first match wins) */
(function(){
const P='l-pow-full',L='l-idx-laws-full',Z='l-idx-zeroneg-full',Fr='l-idx-frac-full',E='l-idx-eq';
KSL.indices=[
 [/^(Repeated multiplication|Build a power)/,'what a power means',[[P,[0,1]]]],
 [/^(Evaluate powers|Squares and cubes)/,'working out a power',[[P,[0,1]]]],
 [/^Powers in calculations/,'a power inside a calculation',[[P,[3]]]],
 [/^Powers of 10$/,'powers of 10',[[P,[5]]]],
 [/^Negative bases/,'powers of negative numbers',[[P,[2]]]],
 [/^Find the missing base/,'finding the missing index',[[P,[6]]]],
 [/^Compare powers/,'comparing powers',[[P,[4]]]],
 [/^Prime factors as powers/,'prime factors as powers',[[P,[7]]]],
 [/^(Index law: multiply|Build multiplying powers|Index laws with letters)/,'multiplying powers',[[L,[0,1]]]],
 [/^(Index law: divide|Build dividing powers)/,'dividing powers',[[L,[2]]]],
 [/^(Index law: power of a power|Build power of a power)/,'a power of a power',[[L,[3]]]],
 [/^Index laws with negative indices/,'index laws with negative indices',[[L,[2]],[Z,[4]]]],
 [/^(Index laws with a missing index|Three-term index laws|Operate: index laws, in a chain)/,'a chain of index laws',[[L,[4]]]],
 [/^Operate: index laws, choose/,'which index law to use',[[L,[1,2,3]]]],
 [/^Simplify: multiply terms/,'multiplying terms with numbers',[[L,[5]]]],
 [/^Simplify: divide terms/,'dividing terms with numbers',[[L,[6]]]],
 [/^Simplify: power of a product/,'a power of a product',[[L,[6]]]],
 [/^(Review algebraic indices|Mixed algebraic indices)/,'algebraic index laws',[[L,[5,6]]]],
 [/^Missing index in brackets/,'a missing index in brackets',[[L,[7]]]],
 [/^Zero index in expressions/,'the zero index in a sum',[[Z,[1]]]],
 [/^(Zero index|Build zero index)/,'the zero index',[[Z,[0,1]]]],
 [/^Negative indices with letters/,'negative indices with letters',[[Z,[4]]]],
 [/^Negative index of a fraction/,'a fraction to a negative index',[[Z,[3]]]],
 [/^(Negative index|Build negative index|Build change the power)/,'negative indices',[[Z,[0,2]]]],
 [/^Powers of ten as decimals/,'powers of ten as decimals',[[Z,[5]]]],
 [/^Review zero and negative/,'zero, negative and fraction indices',[[Z,[1,2,3]]]],
 [/^Roots written as indices/,'roots written as indices',[[Fr,[5]]]],
 [/^Fractional index of a fraction/,'a fraction to a fractional index',[[Fr,[3]]]],
 [/^(Fractional index and powers|Review fractional)/,'fractional indices with a numerator',[[Fr,[2,6]]]],
 [/^(Fractional index|Build roots|Build fractional index|Operate: roots)/,'fractional indices are roots',[[Fr,[0,1]]]],
 [/^Index equations: find x/,'same base, find x',[[E,[0,1]]]],
 [/^Index equations: x \+ k/,'an equation with x + a number',[[E,[2]]]],
 [/^Index equations: 2x and 3x/,'an equation with 3x − 2',[[E,[3]]]],
 [/^Index equations: different bases/,'different bases',[[E,[4]]]],
 [/^Index equations: negative answers/,'a negative answer',[[E,[5]]]],
 [/^(Review index equations|Mixed index equations)/,'solving an index equation',[[E,[0,2,4]]]],
 [/^Operate: same base/,'writing as the same base',[[E,[6]]]],
 [/^Operate: different bases/,'different bases, then the laws',[[E,[4,6]]]]
];
})();
(function(){
const B='l-frb-full',A='l-fras-full',M='l-frmd-full',Q='l-fram-full',D='l-frd-full',P1='l-pcb-full',P2='l-pcc-full',P3='l-pcr-full',P4='l-pci-full';
KSL.fraction=[
 [/^(Name the fraction|Unit fractions)/,'naming a fraction',[[B,[0]]]],
 [/^Equivalent fractions/,'equivalent fractions',[[B,[1]]]],
 [/^(Simplify|Simplify & HCF)/,'simplifying a fraction',[[B,[2]]]],
 [/^Mixed → improper/,'mixed to improper',[[B,[3]]]],
 [/^Mixed & improper/,'mixed and improper',[[B,[3,4]]]],
 [/^Compare & order/,'comparing fractions',[[B,[1,5]]]],
 [/^Add · same/,'adding with the same bottom',[[A,[0,2]]]],
 [/^(Add|Subtract) · different/,'different bottoms',[[A,[1,2,3]]]],
 [/^(Add mixed|Mixed numbers \+)/,'adding and subtracting mixed numbers',[[A,[4,5]]]],
 [/^Multiply fractions/,'multiplying fractions',[[M,[0,1]]]],
 [/^Reciprocals/,'reciprocals',[[M,[2]]]],
 [/^Divide fractions/,'dividing fractions',[[M,[2,3,4]]]],
 [/^Fractions of fractions/,'a fraction of a fraction',[[M,[5]]]],
 [/^Fraction of an amount/,'a fraction of an amount',[[Q,[0]]]],
 [/^Express as a fraction/,'one amount as a fraction',[[Q,[1]]]],
 [/^(Reverse fractions|Reverse problems)/,'finding the whole',[[Q,[2]]]],
 [/^(Word problems)/,'a fraction word problem',[[Q,[0,3]]]],
 [/^Ratio & fractions/,'ratio and fractions',[[Q,[4]]]],
 [/^Fractions & decimals/,'fraction to decimal',[[D,[0]]]],
 [/^Fractions & percentages/,'fraction to percentage',[[D,[1]]]],
 [/^Terminating (and recurring decimals|or recurring)/,'terminating or recurring',[[D,[2,3]]]],
 [/^Recurring decimals/,'recurring decimal to fraction',[[D,[3,4]]]],
 [/^(Brackets|Fractions in algebra)/,'fraction arithmetic',[[A,[1,2]],[M,[0]]]]
];
KSL.fracwork=[
 [/^Comparing and ordering/,'comparing fractions',[[B,[1,5]]]],
 [/^One quantity/,'one quantity as a fraction',[[Q,[1]]]],
 [/^Worded fraction/,'a fraction word problem',[[Q,[0,2,3]]]],
 [/^Adding and subtracting mixed/,'mixed numbers',[[A,[1,4,5]]]],
 [/^Percentage multipliers/,'percentage multipliers',[[P2,[0,1]]]],
 [/^Multiplying and dividing mixed/,'mixed numbers ×÷',[[M,[1,3,4]]]]
];
KSL.percent=[
 [/^Percent of a grid/,'what percent means',[[P1,[0]]]],
 [/^(10%|Mental)/,'easy percentages',[[P1,[2,3]]]],
 [/^(Convert fractions|Awkward conversions)/,'converting to percentages',[[P1,[1]]]],
 [/^(Any percentage|Sale prices)/,'a percentage of an amount',[[P1,[4]]]],
 [/^(Test scores|Express as a percentage)/,'one amount as a percentage',[[P1,[5]]]],
 [/^(Parts of a total|Pie charts)/,'parts of a total',[[P1,[6]]]],
 [/^Increase \(/,'a percentage increase',[[P2,[0,4]]]],
 [/^Increase with/,'increase with a multiplier',[[P2,[0]]]],
 [/^Decrease with/,'decrease with a multiplier',[[P2,[1]]]],
 [/^Multipliers/,'multipliers',[[P2,[0,1]]]],
 [/^Percentage points/,'percentage points',[[P2,[6]]]],
 [/^Percentage change/,'percentage change',[[P2,[2]]]],
 [/^Profit & loss/,'profit and loss',[[P2,[3]]]],
 [/^(Tax, tips|Comparing offers)/,'tax, tips and offers',[[P2,[4,5]]]],
 [/^(Find the whole|Reverse percentages|Reverse with)/,'reverse percentages',[[P3,[0,2,3,4]]]],
 [/^Reverse · sales/,'reverse sale',[[P3,[0,1]]]],
 [/^Simple interest/,'simple interest',[[P4,[0]]]],
 [/^Interest/,'interest',[[P4,[0,1]]]],
 [/^Successive/,'successive changes',[[P4,[2]]]],
 [/^(Compound growth|Depreciation)/,'growth and decay',[[P4,[1,3]]]],
 [/^Ratio & percentage/,'ratio and percentage',[[P1,[5]],[Q,[4]]]]
];
})();
(function(){
const E='l-eqn-full',X='l-exp-full',C='l-fac-full',Q='l-qf-full',A='l-alg-full';
KSL.balance=[
 [/^(Boss|Fraction answers: ax \+ b)/,'solving any equation',[[E,[0,3,6,9]]]],
 [/^Fraction answers/,'an answer that is a fraction',[[E,[9]]]],
 [/^Fractions: \(p\/q\)x|^Flipped: \(p\/q\)x/,'an equation with a fraction of x',[[E,[7]]]],
 [/^(x\/a \+ b|x\/a − b|Fractions on both)/,'dividing then adding',[[E,[2,3,7]]]],
 [/^(x\/a|Flipped: x\/a)/,'x divided by a number',[[E,[2]]]],
 [/^(Flipped: x on both|x on both|Flipped: .*x on both)/,'x on both sides',[[E,[6]]]],
 [/^Negative answers/,'a negative answer',[[E,[5]]]],
 [/^Flipped/,'an equation written backwards',[[E,[8]]]],
 [/^Negatives/,'a minus sign in the equation',[[E,[4]]]],
 [/^(Two-step)/,'a two-step equation',[[E,[3]]]],
 [/^(x \+ a|Multiples)/,'a one-step equation',[[E,[1]]]],
 [/./,'solving the equation',[[E,[0,1,3]]]]
];
KSL.expand=[
 [/^(Boss|Mega)/,'expanding a bracket',[[X,[0,1,3,4,6,7]]]],
 [/^[^(]*\(−|^−a\(−|negative outside|Negative|^−/,'a negative outside',[[X,[3]]]],
 [/xyz|Three letters/,'three letters',[[X,[6]]]],
 [/y/,'two letters',[[X,[6,7]]]],
 [/x[²³⁴]|Cubes|powers|Five terms|Four terms: x\(x|Four terms: ax/,'powers of x',[[X,[4,5,7]]]],
 [/^(Four terms|Three terms)/,'a longer bracket',[[X,[5]]]],
 [/^(x\(|ax\(|Variable outside|Letter outside)/,'a letter outside',[[X,[4]]]],
 [/./,'a simple bracket',[[X,[0,1,2]]]]
];
KSL.factorise=[
 [/^(Boss|Challenge: three letters with|Squares and products)/,'any factorising',[[C,[1,3,4,5,6]]]],
 [/Four terms|Five terms|grouping/,'grouping',[[C,[6]]]],
 [/Three letters|three letters/,'three letters',[[C,[5]]]],
 [/two letters|Two letters|Two-letter|Take out xy|Either letter/,'two letters',[[C,[5]]]],
 [/Number AND letter|Number and letter|Cubes|Squared/,'number and letter',[[C,[3]]]],
 [/Take out the letter|A squared letter|letter factor/,'a common letter',[[C,[2]]]],
 [/Three terms|Mostly minus/,'three terms',[[C,[1,4]]]],
 [/./,'a common number factor',[[C,[1]]]]
];
KSL.quad=[
 [/^Boss/,'factorising and solving',[[Q,[0,1,2,3,5]]]],
 [/^Solve/,'solving a quadratic',[[Q,[8]],[Q,[1]]]],
 [/Take out a factor first|Common factor/,'a common factor first',[[Q,[6]]]],
 [/Perfect squares/,'a perfect square',[[Q,[7]]]],
 [/Number in front|4x² − 9/,'a number in front of x²',[[Q,[5]]]],
 [/Difference of two squares/,'difference of two squares',[[Q,[4]]]],
 [/Minus in the middle/,'minus in the middle',[[Q,[2]]]],
 [/Minus at the end/,'minus at the end',[[Q,[3]]]],
 [/Mixed|Larger/,'finding the two numbers',[[Q,[0,2,3]]]],
 [/./,'two positive numbers',[[Q,[0,1]]]]
];
KSL.algebra=[
 [/boss mix/,'algebra skills',[[A,[1,4,7,13]]]],
 [/^Substituting negative/,'negative numbers',[[A,[2]]]],
 [/^(Substituting two|Mixed substitution)/,'two letters',[[A,[3]]]],
 [/^Substituting/,'substituting',[[A,[1,2]]]],
 [/^Collecting/,'like terms',[[A,[4]]]],
 [/^Using formulae/,'a formula',[[A,[5]]]],
 [/^Writing formulae/,'writing a formula',[[A,[6]]]],
 [/^Rearranging formulae: simple/,'changing the subject',[[A,[7]]]],
 [/^Rearranging formulae: harder/,'subject appearing twice',[[A,[7,8]]]],
 [/^Equations with brackets/,'brackets in an equation',[[A,[13]]]],
 [/^Unknown on both sides/,'x on both sides',[['l-eqn-full',[6]]]],
 [/^Forming equations/,'forming an equation',[[A,[14]]]],
 [/^Algebraic proof/,'algebraic proof',[[A,[10]]]],
 [/^Identities/,'identities',[[A,[9]]]],
 [/^Inequalit|^Solving inequalities/,'inequalities',[[A,[11,12]]]]
];
})();
(function(){
const Q='l-qe-full',S='l-sim-full',F='l-af-full',N='l-sq-full',U='l-fn-full',L='l-ln-full',QF='l-qf-full',X='l-exp-full';
KSL.quadratics=[
 [/boss mix/,'quadratics',[[Q,[0,3,4,7]],[QF,[1]]]],
 [/^Expanding/,'expanding brackets',[[X,[0,1,4]]]],
 [/^Factorising quadratics/,'factorising a quadratic',[[QF,[0,1,2,3,4,5]]]],
 [/^Solving by factorising/,'solving by factorising',[[QF,[8]],[QF,[1]]]],
 [/^Equations from roots/,'equations from roots',[[Q,[1]]]],
 [/^Square roots/,'a simple quadratic',[[Q,[0]]]],
 [/^(Roots from|Quadratic graphs|Turning)/,'quadratic graphs',[[Q,[7]]]],
 [/^Function values/,'function values',[[U,[1]]]],
 [/^Transforming/,'transforming graphs',[[Q,[8]]]],
 [/^Lines meeting/,'a line meeting a curve',[[Q,[9]]]],
 [/^Completing/,'completing the square',[[Q,[2]]]],
 [/^The discriminant/,'the discriminant',[[Q,[4]]]],
 [/^The quadratic formula/,'the quadratic formula',[[Q,[3]]]],
 [/^Quadratic word/,'a quadratic word problem',[[Q,[5]]]],
 [/^Quadratic inequalities/,'a quadratic inequality',[[Q,[6]]]]
];
KSL.simult=[
 [/boss mix/,'simultaneous equations',[[S,[2,3,4,5]]]],
 [/^Solving from graphs|^Lines and shapes/,'a crossing point',[[S,[8,9]]]],
 [/^Checking/,'checking a solution',[[S,[1]]]],
 [/^Elimination/,'elimination',[[S,[2,3,4]]]],
 [/^Substitution/,'substitution',[[S,[5]]]],
 [/^Forming/,'forming from words',[[S,[6]]]],
 [/^(Finding unknown|Symmetric)/,'a trickier system',[[S,[4,5]]]],
 [/^(How many|Parallel)/,'how many solutions',[[S,[7]]]],
 [/^Linear and quadratic/,'linear and quadratic',[[S,[9]]]]
];
KSL.algfrac=[
 [/boss mix/,'algebraic fractions',[[F,[1,2,3,5]]]],
 [/^Simplifying/,'simplifying',[[F,[1]]]],
 [/^Adding/,'adding and subtracting',[[F,[2]]]],
 [/^Multiplying/,'multiplying and dividing',[[F,[3,4]]]],
 [/^(Solving|Fractions in context)/,'solving with fractions',[[F,[5]]]],
 [/^Values not/,'values not allowed',[[F,[6]]]],
 [/^Substituting/,'substituting',[[F,[7]]]]
];
KSL.sequences=[
 [/boss mix/,'sequences',[[N,[0,4,6]]]],
 [/^(Second differences|Quadratic sequences|Using a quadratic|Higher)/,'a quadratic sequence',[[N,[8,9]]]],
 [/^(Special|Fibonacci)/,'special sequences',[[N,[2]]]],
 [/Geometric/,'a geometric sequence',[[N,[3]]]],
 [/^(Is it in)/,'is it in the sequence?',[[N,[6]]]],
 [/^(Using the nth|Terms of an nth)/,'using the nth term',[[N,[5]]]],
 [/^(Finding the nth|Simple nth|Arithmetic sequences from|Nth terms with minus)/,'the nth term',[[N,[4,7]]]],
 [/^(Term-to-term|Missing)/,'a term-to-term rule',[[N,[0,1]]]],
 [/^Sums/,'sums of terms',[[N,[0,4]]]],
 [/./,'continuing a sequence',[[N,[0,1]]]]
];
KSL.funcs=[
 [/boss mix/,'functions',[[U,[1,4,5]]]],
 [/^(Function values|Functions in context)/,'function values',[[U,[0,1]]]],
 [/^Reading graphs/,'reading f(x)',[[U,[0]]]],
 [/^Function machines/,'function machines',[[U,[3]]]],
 [/^(Solving f|Equations with)/,'solving f(x) = k',[[U,[2]]]],
 [/^Inverse/,'inverse functions',[[U,[5]]]],
 [/^Composite/,'composite functions',[[U,[4]]]],
 [/^Domain/,'domain and range',[[U,[6]]]],
 [/^Transforming/,'transforming graphs',[[U,[7]]]]
];
KSL.lines=[
 [/^(Boss|Final)/,'straight lines',[[L,[0,1,2,3]]]],
 [/Horizontal/,'a horizontal line',[[L,[6]]]],
 [/^(Parallel)/,'parallel lines',[[L,[4]]]],
 [/Perpendicular/,'perpendicular lines',[[L,[5]]]],
 [/^Rearrange/,'rearranging',[[L,[3]]]],
 [/^(Gradient only|Negative gradients|Fractional)/,'the gradient',[[L,[1]]]],
 [/^Intercept/,'the intercept',[[L,[2]]]],
 [/./,'reading m and c',[[L,[0,1,2]]]]
];
KSL.solving=[
 [/boss mix/,'algebra',[[Q,[3]],[S,[2,5]],[U,[4,5]]]],
 [/^(Quadratic graphs)/,'quadratic graphs',[[Q,[7]]]],
 [/^Function notation/,'function notation',[[U,[1]]]],
 [/^Tables for/,'a table of values',[[L,[0]]]],
 [/^Simultaneous equations in/,'simultaneous in context',[[S,[6]]]],
 [/^Simultaneous/,'simultaneous equations',[[S,[2,3,5]]]],
 [/^Solving quadratics by/,'solving by factorising',[[QF,[8]],[QF,[1]]]],
 [/^Lines/,'lines',[[L,[1,7,8]]]],
 [/^Algebraic/,'algebraic fractions',[[F,[1,2,5]]]],
 [/^Quadratic formula/,'the quadratic formula',[[Q,[3,4]]]],
 [/^Forming quad/,'forming a quadratic',[[Q,[5]]]],
 [/^Inverse/,'inverse functions',[[U,[5]]]],
 [/^Completing/,'completing the square',[[Q,[2]]]],
 [/^Composite/,'composite functions',[[U,[4]]]],
 [/^Quadratic inequalities/,'a quadratic inequality',[[Q,[6]]]],
 [/^Transforming/,'transforming graphs',[[Q,[8]]]]
];
})();
(function(){
const D='l-nd-full',N='l-nn-full',FC='l-nf-full',RD='l-nr-full',S='l-ns-full',SU='l-nsu-full';
KSL.numbers=[
 [/Number basics boss/,'number skills',[[D,[2,3]],[N,[1,3]],[FC,[2,5,6]]]],
 [/Rounding, factors and primes boss/,'rounding and factors',[[RD,[0,1]],[FC,[3,4,5,6]]]],
 [/Higher number boss/,'higher number',[[SU,[1,3,4]],[RD,[4,5,6]]]],
 [/^Place value/,'place value',[[D,[0,1]]]],
 [/^Adding and subtracting decimals/,'adding decimals',[[D,[2]]]],
 [/^Ordering negative/,'ordering negatives',[[N,[0]]]],
 [/^Order of operations/,'BIDMAS',[[N,[3]]]],
 [/^Rounding/,'rounding',[[RD,[0,1]]]],
 [/^Multiples/,'multiples',[[FC,[0]]]],
 [/^Multiplying decimals/,'multiplying decimals',[[D,[3]]]],
 [/^Adding and subtracting negatives/,'adding negatives',[[N,[1]]]],
 [/^Inverse/,'inverse operations',[[N,[4]]]],
 [/^Reciprocals/,'reciprocals',[[N,[5]]]],
 [/^Dividing by decimals/,'dividing by a decimal',[[D,[4]]]],
 [/^Multiplying and dividing negatives/,'× ÷ negatives',[[N,[2]]]],
 [/^Significant/,'significant figures',[[RD,[1]]]],
 [/^Estimating/,'estimating',[[RD,[2]]]],
 [/^Truncation/,'truncation',[[RD,[3]]]],
 [/^Tests of/,'divisibility tests',[[FC,[1]]]],
 [/^Prime factors/,'prime factors',[[FC,[4]]]],
 [/^Highest common/,'highest common factor',[[FC,[5]]]],
 [/^Lowest common/,'lowest common multiple',[[FC,[6]]]],
 [/^HCF and LCM/,'HCF and LCM problems',[[FC,[5,6,8]]]],
 [/^Error intervals/,'error intervals',[[RD,[4]]]],
 [/^Upper and lower/,'bounds',[[RD,[5]]]],
 [/^Calculating with bounds/,'calculating with bounds',[[RD,[5,6]]]],
 [/^Simplifying surds/,'simplifying a surd',[[SU,[1]]]],
 [/^Multiplying surds/,'multiplying surds',[[SU,[3]]]],
 [/^Adding and subtracting surds/,'adding surds',[[SU,[2]]]],
 [/^Rationalising/,'rationalising',[[SU,[4]]]]
];
KSL.standform=[
 [/boss mix/,'standard form',[[S,[0,1,2,4,5]]]],
 [/^Standard form to/,'standard form to ordinary',[[S,[3]]]],
 [/^Is it/,'is it standard form?',[[S,[0]]]],
 [/^Into standard/,'into standard form',[[S,[1,2]]]],
 [/^Comparing/,'comparing',[[S,[7]]]],
 [/^Multiplying/,'multiplying',[[S,[4]]]],
 [/^Dividing/,'dividing',[[S,[5]]]],
 [/^Adding/,'adding and subtracting',[[S,[6]]]],
 [/^Significant/,'significant figures',[[RD,[1]]]],
 [/^(Powers|Missing|Calculator|In real)/,'calculating in standard form',[[S,[4,5]]]]
];
KSL.surds=[
 [/boss mix/,'surds',[[SU,[1,2,3,4]]]],
 [/^Square roots/,'square roots',[[N,[6]]]],
 [/^Simplifying/,'simplifying',[[SU,[1]]]],
 [/^Adding/,'adding and subtracting',[[SU,[2]]]],
 [/^(Multiplying|Writing as|Expanding|Solving)/,'multiplying surds',[[SU,[3]]]],
 [/^Rational/,'rational or irrational?',[[SU,[0]]]],
 [/^(Dividing|Rationalising)/,'dividing and rationalising',[[SU,[4]]]],
 [/^(Exact|Perimeter)/,'exact lengths and areas',[[SU,[2,3,5]]]]
];
})();
(function(){
const A='l-ra-full',P='l-rp-full',U='l-ru-full';
KSL.ratio=[
 [/^Ratio boss/,'ratio',[[A,[0,3,4]]]],
 [/^Proportion and units boss/,'proportion and units',[[P,[0,3]],[U,[0,6]]]],
 [/^Higher boss/,'higher ratio and proportion',[[P,[4,5]],[U,[9]]]],
 [/^Simplifying/,'simplifying a ratio',[[A,[0]]]],
 [/^Writing a ratio/,'the form 1 : n',[[A,[1]]]],
 [/^Equivalent and comparing/,'comparing ratios',[[A,[0,2]]]],
 [/^Sharing/,'sharing in a ratio',[[A,[3]]]],
 [/^Ratios with one part/,'one part known',[[A,[4]]]],
 [/^Ratios and differences/,'a difference given',[[A,[5]]]],
 [/^Ratios and fractions/,'ratios and fractions',[[A,[6]]]],
 [/^Ratios with three/,'three-part ratios',[[A,[7]]]],
 [/^Direct proportion equations/,'direct proportion equations',[[P,[4,5]]]],
 [/^Direct proportion/,'direct proportion',[[P,[0]]]],
 [/^Recipes/,'scaling a recipe',[[P,[1]]]],
 [/^Best buys/,'best buys',[[P,[2]]]],
 [/^Inverse proportion equations/,'inverse proportion equations',[[P,[6]]]],
 [/^Inverse proportion/,'inverse proportion',[[P,[3]]]],
 [/^Proportion graphs/,'proportion graphs',[[P,[4,6]]]],
 [/^Metric/,'metric units',[[U,[0]]]],
 [/^Time/,'time',[[U,[1]]]],
 [/^Money/,'currency',[[U,[2]]]],
 [/^Compound unit/,'compound units',[[U,[4]]]],
 [/^Area and volume scale/,'area and volume scale factors',[[U,[9]]]],
 [/^Similar shapes/,'scale factors',[[U,[9]]]],
 [/^Map scales/,'map scales',[[U,[5]]]],
 [/^Speed/,'speed',[[U,[6]]]],
 [/^Density/,'density',[[U,[7]]]],
 [/^Pressure/,'pressure',[[U,[8]]]]
];
})();
(function(){
const M='l-gm-full',V='l-g3-full',P='l-gp-full',T='l-gt-full',TF='l-gtf-full',VC='l-gv-full',A='l-ga-full',C='l-gc-full',S='l-gs-full';
KSL.measure=[
 [/^Area boss/,'area',[[M,[1,2,3,7]]]],
 [/^Volume boss/,'volume',[[V,[0,1,4,5,6]]]],
 [/^Surface area and circles boss/,'surface area and circles',[[V,[2,3]],[M,[6,7]]]],
 [/^Perimeter with algebra|^Perimeter/,'perimeter',[[M,[0]]]],
 [/^Area of a (rectangle|triangle|parallelogram)/,'area',[[M,[1]]]],
 [/^Area of a trapezium/,'a trapezium',[[M,[2]]]],
 [/^(Area of L|Area of compound|Shaded)/,'compound shapes',[[M,[3]]]],
 [/^Area units/,'area units',[[M,[4]]]],
 [/^Parts of a circle/,'parts of a circle',[[M,[5]]]],
 [/^Circumference/,'circumference',[[M,[6]]]],
 [/^Area of a circle/,'area of a circle',[[M,[7]]]],
 [/^Arc/,'arc length',[[M,[8]]]],
 [/^Area of a sector/,'a sector',[[M,[9]]]],
 [/^Volume of a (cuboid|prism)/,'volume of a prism',[[V,[0]]]],
 [/^Volume and capacity/,'volume units',[[V,[8]]]],
 [/^Volume of a cylinder/,'volume of a cylinder',[[V,[1]]]],
 [/^Surface area of a cuboid/,'surface area',[[V,[2]]]],
 [/^Surface area of a (prism|cylinder)/,'surface area',[[V,[3]]]],
 [/^Volume of a pyramid/,'a pyramid',[[V,[4]]]],
 [/^Cones/,'a cone',[[V,[5]]]],
 [/^Spheres/,'a sphere',[[V,[6]]]],
 [/^(Composite|Frustums)/,'composite solids and frustums',[[V,[7]]]]
];
KSL.shapes=[
 [/^Pythagoras boss/,'Pythagoras',[[P,[1,2,4,5]]]],
 [/^Pythagoras: the hypotenuse/,'the hypotenuse',[[P,[0,1]]]],
 [/^Pythagoras: a shorter/,'a shorter side',[[P,[2]]]],
 [/^Pythagorean triples/,'Pythagorean triples',[[P,[3]]]],
 [/^(Pythagoras: problems|Pythagoras and area|Rhombus)/,'Pythagoras in a problem',[[P,[4,5]]]],
 [/^Congruence/,'congruence',[[S,[0,1]]]],
 [/^Similar shapes/,'similar shapes',[[S,[2,3,4]]]],
 [/^Fractional and negative/,'fractional and negative enlargements',[[TF,[6,7]]]],
 [/^Vectors/,'vectors',[[VC,[0,2,3]]]],
 [/^Circle theorems/,'circle theorems',[[C,[0,1,2,3,4]]]],
 [/^Shapes and similarity boss/,'shapes and similarity',[[S,[2,3,4]],[P,[1,2]]]],
 [/^Higher geometry boss/,'higher geometry',[[C,[0,3]],[P,[3]],[T,[9]]]]
];
KSL.angles=[
 [/^Boss/,'angles',[[A,[0,1,3,4]]]],
 [/^(Straight line|Complementary|Turns|Angle facts|Lines, points)/,'angles on a line and around a point',[[A,[0]]]],
 [/^(Triangles II|Isosceles|Angles in a triangle)/,'triangles',[[A,[1]]]],
 [/^Triangles with algebra/,'triangles with algebra',[[A,[1,5]]]],
 [/^Quadrilaterals/,'quadrilaterals',[[A,[2]]]],
 [/^Crossing/,'crossing lines and exterior angles',[[A,[0,4]]]],
 [/^Parallel lines with algebra/,'parallel lines with algebra',[[A,[3,5]]]],
 [/^Parallel lines &/,'parallel lines and triangles',[[A,[1,3]]]],
 [/^Parallel/,'parallel lines',[[A,[3]]]],
 [/^(Polygons|How many)/,'polygons',[[A,[4]]]],
 [/^Mixed angle/,'choosing the angle rule',[[A,[0,1,2,3,4]]]],
 [/^Angles with algebra/,'angles with algebra',[[A,[5]]]],
 [/^Angles in ratios/,'angles in a ratio',[[A,[6]]]],
 [/^Circle theorems 1/,'circle theorems',[[C,[0,1,2]]]],
 [/^(Circle theorems 2|Cyclic)/,'cyclic quadrilaterals and tangents',[[C,[3,4,5]]]],
 [/^Bearings/,'bearings',[[A,[7]]]]
];
KSL.reasons=[
 [/boss mix/,'reasons',[[A,[0,1,3,8]]]],
 [/^(Angle facts|Name the angle|True or false)/,'giving reasons',[[A,[0,8]]]],
 [/^Parallel lines with reasons/,'reasons for parallel lines',[[A,[3,8]]]],
 [/^Angles and algebra/,'angles and algebra',[[A,[5]]]],
 [/^Polygons and angles/,'polygons',[[A,[4]]]],
 [/^Circle theorem reasons/,'circle theorem reasons',[[C,[0,1,2,3,4,5]]]],
 [/^Circle proofs/,'proving a circle theorem',[[C,[7]]]]
];
KSL.transform=[
 [/^Boss/,'transformations',[[TF,[8,9]]]],
 [/^Translations/,'translations',[[TF,[0]]]],
 [/^Reflect in (the x|the y|either)/,'reflecting in an axis',[[TF,[1]]]],
 [/^(Reflect in x = k|Reflect in y = k|Reflect in any|Reflect ·|Reflect$|Reflections in x|Reflections in y = k)/,'reflecting in x = k or y = k',[[TF,[2]]]],
 [/^(Reflect in y = x|Reflections in y = ±x)/,'reflecting in y = x',[[TF,[3]]]],
 [/^Rotate 90° about the origin|^Rotate 90° or 180°|^Rotate 270° about the origin|^Rotations about the origin/,'rotating about the origin',[[TF,[4]]]],
 [/^(Rotate|Rotations)/,'rotating about any point',[[TF,[4,5]]]],
 [/^(Enlargements|Enlarge) ?·? ?(negative|fractional|Negative)|^Negative and fractional/,'negative and fractional enlargement',[[TF,[7]]]],
 [/^Enlarg/,'enlargement',[[TF,[6]]]],
 [/^Describe/,'describing a transformation',[[TF,[8]]]],
 [/^(Two steps|Undo|Combining)/,'combining transformations',[[TF,[9]]]]
];
KSL.vectors=[
 [/boss mix/,'vectors',[[VC,[1,2,6]]]],
 [/^(Reading|Translations)/,'column vectors',[[VC,[0]]]],
 [/^Vectors from coordinates/,'vectors from coordinates',[[VC,[1]]]],
 [/^Adding/,'adding and subtracting vectors',[[VC,[2]]]],
 [/^Multiplying/,'multiplying a vector',[[VC,[3]]]],
 [/^Magnitude/,'magnitude',[[VC,[4]]]],
 [/^Parallel/,'parallel vectors',[[VC,[5]]]],
 [/^Midpoints/,'midpoints and ratios',[[VC,[7]]]],
 [/^Collinear/,'collinear points',[[VC,[8]]]],
 [/^(Vectors in|Vector )/,'vector geometry',[[VC,[6]]]]
];
KSL.trig=[
 [/^Label the sides/,'labelling the sides',[[T,[0]]]],
 [/^(Choose the ratio|SOH CAH TOA|Write (sin|cos|tan))/,'choosing the ratio',[[T,[1,2]]]],
 [/^(sin⁻¹|cos⁻¹|tan⁻¹|Use the inverse|Angle (in|between|of a))/,'finding an angle',[[T,[5]]]],
 [/^(sin|cos|tan)($| )/,'finding a side',[[T,[2,3,4]]]],
 [/^(Exact)/,'exact values',[[T,[6]]]],
 [/^(Angle of|Elevation and|Ladder|sin in context)/,'elevation and depression',[[T,[7]]]],
 [/^Sine rule/,'the sine rule',[[T,[8]]]],
 [/^Cosine rule/,'the cosine rule',[[T,[9]]]],
 [/^Area/,'area with sin C',[[T,[10]]]],
 [/^3D/,'3D Pythagoras and trig',[[P,[6]],[T,[2,3]]]]
];
})();
(function(){
const A='l-ga-full',SH='l-gsh-full',K='l-gk-full',TG='l-gtg-full',T='l-gt-full';
KSL.angles.unshift([/^Angles on a straight|^Estimate/,'angles on a line',[[A,[0]]]]);
KSL.shapes.push([/^(Shapes, symmetry|Geometry words|3D shapes)/,'shapes and solids',[[SH,[0,2,3,4,5]]]],[/^(Loci|Scale drawings)/,'loci and scale drawings',[[K,[4,5]]]]);
KSL.reasons.push([/^(Perpendiculars|Bisectors|Constructing|Mixed constructions|Loci)/,'constructions',[[K,[0,1,2,3]]]]);
KSL.trig.push([/^Bearings/,'bearings with trigonometry',[[TG,[4]]]],[/^(Values from the graph|Graph features)/,'reading a trig graph',[[TG,[0,1]]]],[/^Solve (sin|cos|tan)/,'solving a trig equation',[[TG,[2,3]]]],[/^Identity/,'trig identities',[[TG,[5]]]]);
KSL.loci=[
 [/boss mix/,'loci and constructions',[[K,[0,1,2,4]]]],
 [/^(Construction facts|Mixed loci)/,'constructions',[[K,[0,1,2,3]]]],
 [/^(Perpendicular bisectors)/,'a perpendicular bisector',[[K,[1]]]],
 [/^Angle bisectors/,'an angle bisector',[[K,[2]]]],
 [/^Scale drawings/,'scale drawings',[[K,[5]]]],
 [/./,'loci',[[K,[4]]]]
];
})();
(function(){
const PB='l-pb-full',PC='l-pc2-full',ST='l-st-full';
KSL.chance=[
 [/boss mix/,'probability',[[PB,[0,1,2,5]],[PC,[4,6]]]],
 [/^Bag · .not|^Certain/,'probability of "not" and certain events',[[PB,[0,2]]]],
 [/^(Bag · one|One dice|Spinner|Playing cards|Letters|Number cards)/,'single-event probability',[[PB,[0,1]]]],
 [/^Fractions, decimals/,'probability as a fraction, decimal or percentage',[[PB,[4]]]],
 [/^Bag · .or/,'"or" events',[[PB,[5]]]],
 [/^(Relative frequency|Frequency tables)/,'relative frequency',[[PB,[6]]]],
 [/^(Expected number|Estimates and expected)/,'expected number',[[PB,[6,7]]]],
 [/^(Probability arithmetic|Missing probabilities|Probability rules)/,'probability rules',[[PB,[2,3,5]]]],
 [/^(Listing outcomes|Counting · menus|Counting extras|Counting · codes)/,'counting outcomes',[[PC,[0,2]]]],
 [/^Counting · arrangements|^Pairs and handshakes/,'arrangements',[[PC,[0,3]]]],
 [/^(Two dice|Two spinners)/,'two-event sample spaces',[[PC,[1,4]]]],
 [/^Two-way tables/,'two-way tables',[[PC,[9]]]],
 [/^(Venn|Overlapping)/,'Venn diagrams',[[PC,[10]]]],
 [/without replacement|^Dependent trees/,'trees without replacement',[[PC,[7]]]],
 [/^Tree diagrams · with/,'trees with replacement',[[PC,[6]]]],
 [/^Two picks · without/,'picks without replacement',[[PC,[7]]]],
 [/^(Two picks|Combined events)/,'combined events',[[PC,[4,6]]]],
 [/^Frequency trees/,'frequency trees',[[PC,[12]]]],
 [/^Conditional/,'conditional probability',[[PC,[8]]]],
 [/./,'probability',[[PB,[0,1,2]]]]
];
KSL.stats=[
 [/Foundation boss/,'foundation statistics',[[ST,[0,1,5,10]]]],
 [/Averages and spread boss/,'averages and spread',[[ST,[10,11,12,13]]]],
 [/Higher boss/,'higher statistics',[[ST,[15,16,17,18,19]]]],
 [/^Tally/,'tally charts and frequency tables',[[ST,[0,1]]]],
 [/^(Pictograms|Bar charts|Pie charts)/,'drawing and reading charts',[[ST,[5]]]],
 [/^Line graphs/,'line graphs',[[ST,[7]]]],
 [/^Mean, median/,'mean, median, mode and range',[[ST,[10]]]],
 [/^Stem/,'stem-and-leaf diagrams',[[ST,[8]]]],
 [/^Frequency tables: averages/,'averages from a frequency table',[[ST,[11]]]],
 [/^Grouped/,'grouped data',[[ST,[12]]]],
 [/^Scatter/,'scatter graphs',[[ST,[9]]]],
 [/^Frequency polygons/,'frequency polygons',[[ST,[14]]]],
 [/^(Quartiles)/,'quartiles and IQR',[[ST,[18]]]],
 [/^Box plots/,'box plots',[[ST,[18,19]]]],
 [/^Comparing/,'comparing distributions',[[ST,[13]]]],
 [/^Cumulative/,'cumulative frequency',[[ST,[17]]]],
 [/^Sampling/,'sampling',[[ST,[2,3,4]]]],
 [/^Histograms/,'histograms',[[ST,[15,16]]]],
 [/./,'statistics',[[ST,[10]]]]
];
KSL.sets=[
 [/boss mix/,'sets and Venn diagrams',[[PC,[10,11]]]],
 [/^Probability from/,'probability from a Venn diagram',[[PC,[10,11]],[PB,[1]]]],
 [/./,'sets and Venn diagrams',[[PC,[10,11]]]]
];
KSL.hist=[
 [/boss mix/,'histograms and frequency polygons',[[ST,[14,15,16,17]]]],
 [/^(Frequency polygons|Plotting frequency)/,'frequency polygons',[[ST,[14]]]],
 [/^(Reading histograms|More histogram)/,'reading histograms',[[ST,[15]]]],
 [/^(Frequency density|Unequal)/,'frequency density',[[ST,[16]]]],
 [/^Cumulative/,'cumulative frequency',[[ST,[17]]]],
 [/^Estimates/,'estimates from grouped data',[[ST,[12]]]],
 [/./,'histograms',[[ST,[15,16]]]]
];
KSL.datadoubts=[
 [/^Types of data/,'types of data',[[ST,[0]]]],
 [/^Misleading/,'misleading graphs',[[ST,[6]]]],
 [/^Fair or biased/,'fair or biased',[[PB,[8]]]],
 [/^Conditional/,'conditional probability',[[PC,[8]]]],
 [/Probability boss/,'probability',[[PB,[1,2,8]],[PC,[8]]]],
 [/./,'data and graphs',[[ST,[0,6]],[PB,[8]]]]
];
KSL.gaps=(typeof KSL.gaps!=='undefined'?KSL.gaps:[]).concat([
 [/^Types of data/,'types of data',[[ST,[0]]]],
 [/^Misleading graphs/,'misleading graphs',[[ST,[6]]]],
 [/^Relative frequency/,'relative frequency',[[PB,[6]]]],
 [/^Set notation/,'set notation',[[PC,[10,11]]]],
 [/^Conditional probability/,'conditional probability',[[PC,[8]]]]
]);
})();
(function(){
const L='l-lg-full',I='l-it-full',E3='l-expand-three';
KSL.logs=[
 [/^Operate: log/,'index form and log form',[[L,[1]]]],
 [/^Index form/,'log form',[[L,[0,1]]]],
 [/^Special/,'special logs',[[L,[3]]]],
 [/^Negative and fractional|^Fractional log/,'negative and fractional logs',[[L,[4]]]],
 [/^Find the base/,'finding the base',[[L,[5]]]],
 [/^Solve index equations/,'index equations with logs',[[L,[12]]]],
 [/^Change of base/,'change of base',[[L,[13]]]],
 [/^Log laws? ?:? ?(add)/,'the add law',[[L,[7]]]],
 [/^Log laws? ?:? ?subtract/,'the subtract law',[[L,[8]]]],
 [/^Log laws? ?:? ?(powers|with a coeff)/,'the power law',[[L,[9]]]],
 [/^Log laws combined|^Log laws with numbers/,'combining log laws',[[L,[7,8,9,10]]]],
 [/^(Log equations with laws|Hard log)/,'log equations with laws',[[L,[10,11]]]],
 [/^(Solve log equations|Log equations)/,'a log equation',[[L,[6]]]],
 [/^Log values/,'log values',[[L,[0,2]]]],
 [/^(Review|Mixed|Final)/,'logs',[[L,[2,6,7,8,9]]]],
 [/./,'logarithms',[[L,[0,2]]]]
];
KSL.iterate=[
 [/^Trial and improvement/,'trial and improvement',[[I,[1,2]]]],
 [/^Calculator skills/,'calculator brackets and powers',[[I,[0]]]],
 [/^Expand three/,'three brackets',[[E3,[0]]]],
 [/^Iteration/,'iteration',[[I,[3,4,5]]]],
 [/^Trial and iteration boss/,'trial and iteration',[[I,[1,2,3,4,6]]]],
 [/^Calculator and brackets boss/,'calculator and brackets',[[I,[0]],[E3,[0]]]],
 [/./,'iteration',[[I,[0,1,3,5]]]]
];
})();
(function(){
const CU='l-cubic-shape',RE='l-recip-shape',EX='l-exp-shape',FQ='l-four-quad',RG='l-region',TG='l-tangent-eq',QE='l-qe-full';
KSL.graphgal=[
 [/^Cubic/,'cubic graphs',[[CU,[0,1,2,3]]]],
 [/^Reciprocal/,'reciprocal graphs',[[RE,[0,1,2,3]]]],
 [/^Exponential/,'exponential graphs',[[EX,[0,1,2,3]]]],
 [/^Coordinates in four/,'coordinates in four quadrants',[[FQ,[0,1,2,3]]]],
 [/^Inequality regions/,'inequality regions',[[RG,[0,1,2,3]]]],
 [/^Quadratics from/,'quadratics from a graph',[[QE,[1,7]]]],
 [/^Tangent/,'a tangent to a circle',[[TG,[0,1,2,3]]]],
 [/^Curve shapes/,'curve shapes',[[CU,[0,1]],[RE,[0,1]],[EX,[0,1]]]],
 [/^Coordinates and regions/,'coordinates and regions',[[FQ,[0,1]],[RG,[0,1,2]]]],
 [/./,'graphs',[[CU,[0,1]],[RE,[0,1]],[EX,[0,1]],[RG,[0,1]]]]
];
})();
(function(){
const NF='l-nf-full',ND='l-nd-full',NN='l-nn-full',NSU='l-nsu-full',RU='l-ru-full',SQ='l-sq-full',FRB='l-frb-full',PCB='l-pcb-full',PCC='l-pcc-full';
const QS='l-qs-full',TT='l-tt-full',NB='l-nb-full',GL='l-gl-full',IT='l-it-full',ST='l-st-full',GM='l-gm-full',GTF='l-gtf-full';
const FQ='l-four-quad',RG='l-region',TG='l-tangent-eq',CU='l-cubic-shape',RE='l-recip-shape',EX='l-exp-shape',QE='l-qe-full',SIM='l-sim-full',AF='l-af-full',X='l-exp-full',FRAM='l-fram-full2',FRAMW='l-fram-full4',PRO='l-protractor-use';
KSL.solving=(KSL.solving||[]).concat([
 [/^Real-life graphs/,'real-life graphs',[['l-real-graphs',[0,1,2]]]],
 [/^Circle equations/,'the equation of a circle',[['l-circle-eq',[0,1,2]]]]
]);
KSL.reasons=(KSL.reasons||[]).concat([[/^Questionnaires/,'questionnaires and bias',[[ST,[2]]]]]);
KSL.precision=[
 [/^Using a protractor/,'using a protractor',[[PRO,[0,1,2,3]]]],
 [/^Answers in terms of/,'answers in terms of π',[[GM,[10]]]],
 [/^Combining transformations/,'combining transformations',[[GTF,[9]]]],
 [/^Angles and moves/,'angles and moves',[[PRO,[0,1,2]],[GTF,[9]]]],
 [/^Moves and/,'moves and π',[[GTF,[9]],[GM,[10]]]],
 [/./,'precision',[[PRO,[0,1,2]],[GTF,[9]],[GM,[10]]]]
];
KSL.gaps=(KSL.gaps||[]).concat([
 [/^Calculator skills/,'calculator brackets and powers',[[IT,[0]]]],
 [/^Comparing fractions/,'comparing fractions',[[FRB,[5]]]],
 [/^Percentage multipliers/,'percentage multipliers',[[PCC,[0,1]]]],
 [/^Coordinates in four/,'coordinates in four quadrants',[[FQ,[0,1,2,3]]]],
 [/^Using a protractor/,'using a protractor',[[PRO,[0,1,2,3]]]],
 [/^Mixed numbers/,'mixed numbers',[[FRB,[3,4]]]],
 [/^One quantity as a fraction/,'one quantity as a fraction',[[FRAM,[1]]]],
 [/^Answers in terms of/,'answers in terms of π',[[GM,[10]]]],
 [/^Trial and improvement/,'trial and improvement',[[IT,[1,2]]]],
 [/^Simultaneous equations from graphs/,'simultaneous equations from graphs',[[SIM,[8]]]],
 [/^Solving quadratics from graphs/,'quadratics from a graph',[[QE,[1,7]]]],
 [/^Inequality regions/,'inequality regions',[[RG,[0,1,2,3]]]],
 [/^Cubic, reciprocal/,'cubic, reciprocal and exponential graphs',[[CU,[0,1]],[RE,[0,1]],[EX,[0,1]]]],
 [/^Fraction problems/,'fraction problems',[[FRAMW,[3]]]],
 [/^Expanding brackets/,'expanding brackets',[[X,[0,1]]]],
 [/^HCF and LCM/,'HCF and LCM from prime factors',[[NF,[4,5,6,7]]]],
 [/^Algebraic fractions/,'algebraic fractions',[[AF,[1,2,3]]]],
 [/^Combining transformations/,'combining transformations',[[GTF,[9]]]],
 [/^Iteration/,'iteration',[[IT,[3,4,5]]]],
 [/^Tangents to a circle/,'tangents to a circle',[[TG,[0,1,2,3]]]],
 [/^Linear and quadratic simultaneous/,'linear and quadratic simultaneous equations',[[SIM,[9]]]],
 [/^Number gaps/,'number gaps',[[FRB,[5]],[PCC,[0,1]],[NF,[4,5,6]]]],
 [/^Algebra gaps/,'algebra gaps',[[X,[0,1]],[AF,[1,2,3]],[IT,[1,3]]]],
 [/^Geometry and data/,'geometry and data gaps',[[PRO,[0,1]],[GTF,[9]],[ST,[0,6]]]]
]);
KSL.sizeup=[
 [/^Units boss/,'units',[[RU,[0,3,5]]]],
 [/^Compare and name boss/,'comparing and naming numbers',[[ND,[1]],[NN,[0]],[NSU,[0]]]],
 [/^Size It Up boss/,'size and units',[[ND,[1]],[NN,[0]],[RU,[0]]]],
 [/^Cubic centimetres/,'cubic centimetres and litres',[[RU,[0,3]]]],
 [/^(Litres to|Kilograms to|Metres and|Centimetres and|Millilitres to|Grams to|Kilometres and|Tonnes and|Choosing the best unit|Units in real|Mixed units)/,'converting units',[[RU,[0]]]],
 [/^(Plans and|Map|What does 1|Real distance|Scale models|Finding the map)/,'map scales',[[RU,[5]]]],
 [/^(Positive and negative|Comparing negative)/,'negative numbers',[[NN,[0]]]],
 [/^Comparing fractions/,'comparing fractions',[[FRB,[5]]]],
 [/^Fraction, decimal/,'fractions, decimals and percentages',[[PCB,[1]]]],
 [/^Prime numbers/,'prime numbers',[[NF,[3]]]],
 [/^Square and cube/,'square and cube numbers',[[NN,[6]]]],
 [/^Factors and multiples/,'factors and multiples',[[NF,[0,2]]]],
 [/^Even and odd/,'even and odd numbers',[[NF,[1]]]],
 [/^(Name the type|Which word|Rational and irrational)/,'types of number',[[NSU,[0]]]],
 [/^Triangular/,'triangular numbers',[[SQ,[2]]]],
 [/./,'comparing and ordering numbers',[[ND,[0,1]]]]
];
KSL.quicksums=[
 [/^Add: .*no carry/,'adding without a carry',[[QS,[0]]]],
 [/^Add/,'adding with a carry',[[QS,[1]]]],
 [/^Subtract: .*no borrow/,'subtracting without a borrow',[[QS,[2]]]],
 [/^Subtract/,'subtracting with a borrow',[[QS,[3]]]],
 [/^Multiply: .*1-digit/,'multiplying by one digit',[[QS,[4]]]],
 [/^Multiply/,'multiplying by two digits',[[QS,[4,5]]]],
 [/^Divide/,'dividing',[[QS,[6,7]]]],
 [/^Missing digits/,'missing digits',[[QS,[8]]]],
 [/^Fill the gaps · Add/,'filling the gaps in an addition',[[QS,[0,1,8]]]],
 [/^Fill the gaps · Subtract/,'filling the gaps in a subtraction',[[QS,[2,3,8]]]],
 [/^Fill the gaps · Multiply/,'filling the gaps in a multiplication',[[QS,[4,5,8]]]],
 [/^Fill the gaps · Divide/,'filling the gaps in a division',[[QS,[6,7,8]]]],
 [/./,'written arithmetic',[[QS,[8,9]]]]
];
KSL.times=[
 [/^1×/,'the 1× table',[[TT,[0]]]],[/^2×/,'the 2× table',[[TT,[1]]]],[/^4×/,'the 4× table',[[TT,[2]]]],
 [/^6×/,'the 6× table',[[TT,[3]]]],[/^8×/,'the 8× table',[[TT,[4]]]],[/^5×/,'the 5× table',[[TT,[5]]]],
 [/^3×/,'the 3× table',[[TT,[6]]]],[/^9×/,'the 9× table',[[TT,[7]]]],[/^7×/,'the 7× table',[[TT,[8]]]],
 [/./,'times tables',[[TT,[1,5,7]]]]
];
KSL.match=[
 [/^Pairs of 10|^Sums only . target 10/,'pairs of 10',[[NB,[0,3]]]],
 [/^Target 20/,'targets of 20',[[NB,[1,3]]]],
 [/^Boss/,'pairs of 100',[[NB,[2,3,4]]]],
 [/./,'making a target',[[NB,[3,4]]]]
];
KSL.factors=[[/./,'factors and primes',[[NF,[2,3]]]]];
KSL.glossary=[
 [/^Every GCSE/,'every strand of maths words',[[GL,[0,1,2,3,4,5]]]],
 [/^(Number words|Place value|Mental arithmetic|Order of operations|Factors, multiples|Fraction basics|Percentages of|Powers and roots|Prime factors|Fractions, decimals|Percentage change|Rounding|Negative numbers|Interest|Indices|Surds|Error intervals)/,'number words',[[GL,[0]]]],
 [/^(Algebra words|Solving linear|Coordinates and straight|Algebraic notation|Real-life graphs|Factorising|Formulae|Simultaneous|Solving quadratic|Sequences|nth term|Equations of lines|Quadratic, cubic|Functions)/,'algebra words',[[GL,[1]]]],
 [/^(Ratio words|Simplifying and comparing ratios|Direct proportion|Converting units|Speed)/,'ratio words',[[GL,[2]]]],
 [/^(Geometry words|Geometry vocabulary|Basic angle|Parallel lines|Properties of 2D|3D shapes|Congruence|Constructions|Perimeter|Circles|Volume|Translations|Rotations|Right-angled|Pyramids|Vectors|Pythagoras|Sine rule|Circle theorems)/,'geometry words',[[GL,[3]]]],
 [/^(Probability|Relative frequency|Listing outcomes|Two-way|Tree diagrams)/,'probability words',[[GL,[4]]]],
 [/./,'statistics words',[[GL,[5]]]]
];
})();
(function(){
KSL.indices.push(
 [/^Square and cube roots/,'square and cube roots',[['l-nn-full',[6]]]],
 [/^(Review powers|Mixed indices|Challenge: indices)/,'indices',[['l-pow-full',[0,3]],['l-idx-laws-full',[0,1,2,3]]]],
 [/^(Operate: . . . . on both|Operate: two-step|Solve with operations)/,'solving index equations',[['l-idx-eq',[0,1]]]]
);
KSL.fracwork.push(
 [/^Comparing and mixed numbers boss/,'comparing and mixed numbers',[['l-frb-full',[3,4,5]]]],
 [/^Amounts and multipliers boss/,'amounts and multipliers',[['l-fram-full',[0]],['l-pcc-full',[0,1]]]],
 [/^All fractions boss/,'fractions',[['l-frb-full',[5]],['l-fram-full',[0]],['l-fras-full',[0,1]]]]
);
})();
