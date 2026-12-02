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
