/* Maths Word Bank: the GCSE glossary. One term per line:  topic id | term | tier | meaning | example (optional)
   tier 1 = everyday words, 2 = standard GCSE words, 3 = Higher / harder words.
   The topic ids match data/gcse-spec.json. Meanings never contain the term itself. Shapes get exclusive meanings (a rhombus is "not a square") so only one answer fits. */
const GLOSS_RAW=`
N-place|digit|1|one of the symbols 0 to 9 used to write a number|The number 305 has three of these: 3, 0 and 5
N-place|place value|1|the value of a digit, which depends on its position in the number|In 4 502, the 5 stands for 500
N-place|decimal point|1|the dot that separates the whole-number part from the part smaller than 1|The dot in 3.75
N-place|integer|1|a whole number, which may be positive, negative or zero|−4, 0 and 17
N-place|decimal place|2|the position of a digit after the decimal point|In 6.382, the 8 is in the second one
N-place|ascending order|1|arranged from the smallest to the largest|2, 5, 9, 14
N-place|descending order|1|arranged from the largest to the smallest|14, 9, 5, 2
N-mental|sum|1|the result of adding numbers together|The answer to 8 + 5
N-mental|difference|1|the result of subtracting one number from another|The answer to 12 − 7
N-mental|product|1|the result of multiplying numbers together|The answer to 6 × 7
N-mental|quotient|2|the result of dividing one number by another|The answer to 48 ÷ 6
N-mental|remainder|1|the amount left over when a division does not come out exactly|17 ÷ 5 = 3 with 2 left over
N-mental|inverse operation|2|a calculation that undoes another calculation|Subtracting 4 undoes adding 4
N-neg|negative number|1|a number that is less than zero|−7
N-neg|directed number|2|a number with a positive or negative sign that shows which way it points|+3 or −8
N-neg|modulus|3|the size of a number with its sign ignored|For −9 it is 9
N-neg|additive inverse|3|the number you add to a given number to get zero|For 5 it is −5
N-bidmas|BIDMAS|1|the memory aid for the order in which to work out a calculation
N-bidmas|bracket|1|a pair of symbols that mark which part to work out first|(3 + 4)
N-bidmas|operation|1|a calculation process such as adding, subtracting, multiplying or dividing
N-bidmas|evaluate|2|to work out the value of something|Find the value of 3x + 2 when x = 4
N-pow|square number|1|the result of multiplying a whole number by itself|25, because 5 × 5 = 25
N-pow|cube number|1|the result of multiplying a whole number by itself and then by itself again|27, because 3 × 3 × 3 = 27
N-pow|square root|1|a number which, multiplied by itself, gives the original number|For 49 it is 7
N-pow|cube root|2|a number which, used as a factor three times, gives the original number|For 64 it is 4
N-pow|index|2|the small raised number that says how many times to multiply|The 4 in 2⁴
N-pow|base|2|the number that is being multiplied by itself in a power|The 2 in 2⁴
N-fm|factor|1|a whole number that divides exactly into another number|1, 2, 3, 4, 6 and 12 for 12
N-fm|multiple|1|a number in the times table of a given number|12, 18, 24 for 6
N-fm|prime number|1|a number with exactly two factors, 1 and itself|2, 3, 5, 7, 11
N-fm|composite number|2|a whole number above 1 that has more than two factors|12, because it has six factors
N-fm|divisible|1|able to be divided exactly, with no remainder|24 can be shared into groups of 8 with none left over
N-pf|prime factor|2|a factor of a number that is also a prime number|2 and 3 for 12
N-pf|prime factorisation|3|writing a number as a product made only of primes|12 = 2 × 2 × 3
N-pf|factor tree|2|a diagram that breaks a number into smaller and smaller factors until only primes remain
N-pf|highest common factor|2|the largest number that divides exactly into two or more numbers|For 12 and 18 it is 6
N-pf|lowest common multiple|2|the smallest number that is in the times tables of two or more numbers|For 4 and 6 it is 12
N-frac-basic|numerator|1|the top number of a fraction|The 3 in ¾
N-frac-basic|denominator|1|the bottom number of a fraction|The 4 in ¾
N-frac-basic|equivalent fraction|1|a fraction that looks different but has the same value as another|½ and 2⁄4
N-frac-basic|proper fraction|1|a fraction whose top number is smaller than its bottom number|⅗
N-frac-basic|improper fraction|1|a fraction whose top number is bigger than its bottom number|7⁄4
N-frac-basic|mixed number|1|a number made of a whole number and a fraction together|2½
N-frac-basic|cancel|2|to divide the top and bottom of a fraction by the same number|Dividing 6 and 8 by 2 turns 6⁄8 into ¾
N-frac-basic|fraction|1|a part of a whole, written as one number over another
N-frac-addsub|common denominator|2|a bottom number that two or more fractions can all be rewritten with|12 for ⅓ and ¼
N-frac-muldiv|reciprocal|2|the number that gives 1 when multiplied by the original|For 4 it is ¼
N-frac-of|unit fraction|2|a fraction with 1 on the top|⅕
N-frd|decimal|1|a number written with a point separating the whole part from the part smaller than 1|0.75
N-frd|terminating decimal|2|a decimal that stops after a fixed number of digits|0.125
N-frd|recurring decimal|2|a decimal in which a digit or a group of digits repeats for ever|0.333…
N-pct-basic|percentage|1|a fraction out of 100, written with the % sign|45% means 45 out of 100
N-pct-basic|discount|1|an amount taken off the normal price|20% off in a sale
N-pct-basic|VAT|2|a tax added to the price of many goods and services in the UK
N-pct-change|percentage change|2|the change in a value written as a percentage of the original value|A rise from 50 to 60 is 20%
N-pct-change|multiplier|2|the number you multiply by to increase or decrease an amount by a percentage|1.2 increases by 20%
N-pct-change|profit|1|the money you gain when you sell something for more than it cost
N-pct-change|loss|1|the money you lose when you sell something for less than it cost
N-pct-change|depreciation|2|the fall in the value of something over time|A car losing value each year
N-pct-change|reverse percentage|3|working backwards from a changed amount to find the original amount|After a 20% rise the price is £60: find the old price
N-pct-interest|principal|2|the amount of money first invested or borrowed
N-pct-interest|simple interest|2|interest worked out on the original amount only, the same each year
N-pct-interest|compound interest|3|interest added to the original amount and to the interest already earned
N-pct-interest|appreciation|2|the rise in the value of something over time|A house worth more each year
N-std|standard form|2|a way of writing a number as a number from 1 up to (but not including) 10 times a power of 10|3.2 × 10⁴
N-std|order of magnitude|3|the size of a number shown by its nearest power of 10
N-idx|index laws|3|the rules for multiplying, dividing and raising powers|aᵐ × aⁿ = aᵐ⁺ⁿ
N-idx|negative index|3|a power below zero, which means take the reciprocal|2⁻³ = ⅛
N-idx|fractional index|3|a power written as a fraction, which means take a root|9^½ = 3
N-surd|surd|3|a root that cannot be written exactly as a fraction or a whole number|√2
N-surd|rationalise|3|to remove a surd from the bottom of a fraction|Turning 1/√2 into √2/2
N-surd|rational number|3|a number that can be written as one integer over another|0.75 = ¾
N-surd|irrational number|3|a number that cannot be written as a fraction, whose decimal never ends or repeats|π
N-surd|conjugate|3|an expression with the sign between its two terms changed|For 3 + √2 it is 3 − √2
N-round|rounding|1|replacing a number with a nearby simpler number|37 becomes 40
N-round|estimate|1|an approximate answer found by rounding the numbers first|19.8 × 5.1 is about 20 × 5
N-round|significant figure|2|a digit that counts towards the accuracy of a number, starting at the first non-zero digit|0.0472 has three
N-round|truncation|3|cutting off the digits after a chosen place without rounding|3.789 cut to 1 d.p. is 3.7
N-bounds|upper bound|3|the largest value a rounded number could have been|For 5 to the nearest whole number it is 5.5
N-bounds|lower bound|3|the smallest value a rounded number could have been|For 5 to the nearest whole number it is 4.5
N-bounds|error interval|3|the range of values that a rounded number could have come from|4.5 ≤ x < 5.5
A-notation|variable|2|a letter that stands for a number that can change|The x in y = 2x + 1
A-notation|expression|1|a collection of letters and numbers with no equals sign|3x + 5
A-notation|term|1|one part of an expression, separated from the others by + or − signs|The 3x in 3x + 5
A-notation|coefficient|2|the number multiplying a letter in a term|The 7 in 7y
A-notation|constant|2|a term that is only a number, with no letter|The 5 in 3x + 5
A-notation|substitute|1|to replace letters with numbers|Put x = 4 into 3x + 1
A-collect|like terms|1|terms that have exactly the same letters raised to the same powers|3x and 5x
A-collect|simplify|1|to write in a shorter, neater form|Turn 3x + 2x into 5x
A-expand|expand|1|to multiply out the brackets|3(x + 2) becomes 3x + 6
A-expand|binomial|3|an expression with exactly two terms|x + 4
A-factor|factorise|1|to write an expression as a product by taking a factor outside brackets|6x + 9 becomes 3(2x + 3)
A-factor|common factor|2|a factor that divides into every term of an expression|3 in 6x + 9
A-quadfact|quadratic|2|an expression or equation whose highest power is 2|x² + 5x + 6
A-quadfact|difference of two squares|3|an expression of the form a² − b², which factorises to (a + b)(a − b)|x² − 25
A-quadfact|completing the square|3|writing a quadratic as a squared bracket plus or minus a number|x² + 6x + 1 = (x + 3)² − 8
A-algfrac|algebraic fraction|2|a fraction that has letters in the numerator or the denominator|(x + 1)/(x − 2)
A-formula|formula|2|a rule written with letters that links quantities|A = l × w
A-formula|subject|2|the letter on its own on one side of a formula|The y in y = 3x + 2
A-formula|changing the subject|2|rearranging a formula so that a different letter stands on its own|Turn y = 3x + 2 into x = (y − 2)/3
A-formula|identity|3|an equation that is true for every value of the letters, written with ≡|2(x + 3) ≡ 2x + 6
A-formula|proof|3|a logical argument that shows a statement is always true
A-formula|counterexample|3|a single example that shows a statement is false|The number 2 shows that "all prime numbers are odd" is false
A-formula|conjecture|3|a statement thought to be true but not yet proved
A-formula|consecutive|2|following one after another in order|7, 8 and 9
A-eq-lin|equation|1|a statement that two expressions are equal, with an unknown to find|3x + 1 = 10
A-eq-lin|unknown|1|a letter standing for a number we have to find
A-eq-lin|solve|1|to find the value of the unknown that makes an equation true|Find x when 2x = 10
A-eq-lin|solution|1|a value that makes an equation true|x = 5 for 2x = 10
A-eq-lin|linear equation|2|an equation in which the highest power of the unknown is 1|4x − 3 = 9
A-eq-form|trial and improvement|2|finding a solution by trying a value, checking it and then refining it
A-eq-form|iteration|3|repeating a process, using each answer as the next input, to get closer to a solution
A-sim|simultaneous equations|2|two or more equations with the same unknowns that are solved together|x + y = 7 and x − y = 1
A-sim|elimination|2|a method that removes one unknown by adding or subtracting equations
A-sim|substitution method|3|a method that replaces one unknown by an expression taken from another equation
A-sim|point of intersection|2|the point where two lines or curves cross
A-quadeq|root of an equation|3|a solution of the equation, where its graph crosses the x-axis|x = 2 and x = 3 for x² − 5x + 6 = 0
A-quadeq|quadratic formula|3|the formula that gives the solutions of ax² + bx + c = 0
A-quadeq|discriminant|3|the part b² − 4ac of the quadratic formula, which tells you how many solutions there are
A-quadeq|parabola|2|the U-shaped curve that is the graph of a quadratic
A-ineq|inequality|2|a statement that compares values using <, >, ≤ or ≥|x + 2 > 5
A-ineq|region|3|the area of a graph where an inequality is true
A-seq|sequence|1|a list of numbers that follow a rule|2, 5, 8, 11, …
A-seq|term-to-term rule|2|a rule that tells you how to get from one term to the next|Add 3 each time
A-seq|arithmetic sequence|2|a sequence in which the same amount is added each time|3, 7, 11, 15
A-seq|common difference|2|the amount added each time in an arithmetic sequence|The 4 in 3, 7, 11, 15
A-seq|geometric sequence|3|a sequence in which each term is multiplied by the same number to get the next|2, 6, 18, 54
A-seq|common ratio|3|the number you multiply by each time in a geometric sequence|The 3 in 2, 6, 18, 54
A-seq|Fibonacci sequence|3|a sequence in which each term is the sum of the two terms before it|1, 1, 2, 3, 5, 8
A-nth|nth term|2|a formula that gives any term of a sequence from its position|3n + 1
A-nth|quadratic sequence|3|a sequence whose second differences are constant|2, 5, 10, 17, 26
A-nth|second difference|3|the difference between the differences of the terms in a sequence
A-coord|coordinates|1|a pair of numbers that gives a position on a grid|(3, 5)
A-coord|axis|1|one of the number lines used to draw a graph, horizontal or vertical
A-coord|origin|1|the point (0, 0) where the axes cross
A-coord|quadrant|1|one of the four regions the axes divide a graph into
A-coord|gradient|2|a measure of how steep a line is|Up 2 for every 1 across gives 2
A-coord|y-intercept|2|the point where a line crosses the y-axis|The c in y = mx + c
A-lines|midpoint|2|the point exactly halfway along a line|Halfway between (2, 4) and (6, 8) is (4, 6)
A-lines|line segment|2|the part of a line between two points
A-lines|perpendicular|2|at right angles to a line|A line with gradient 2 and one with gradient −½
A-lines|negative reciprocal|3|the number found by flipping a fraction and changing its sign|For 2 it is −½
A-graphs|cubic|3|an expression or graph whose highest power is 3|y = x³
A-graphs|reciprocal graph|3|the graph of y = 1/x, which has two separate curves
A-graphs|asymptote|3|a line that a curve gets closer and closer to but never touches
A-graphs|turning point|2|a point where a curve changes from going down to going up, or the other way round|The lowest point of y = x² − 4
A-graphs|exponential graph|3|a curve in which y grows or shrinks by a constant multiple, like y = 2ˣ
A-gtrans|stretch|3|a transformation that makes a graph wider or taller by a scale factor
A-real|rate of change|2|how quickly one quantity changes compared with another|Metres travelled per second
A-real|distance-time graph|2|a graph that shows how far something has travelled as time passes
A-real|velocity-time graph|3|a graph of speed in a given direction against time
A-real|acceleration|3|the rate at which velocity changes
A-real|conversion graph|1|a straight-line graph used to change from one unit to another|Pounds to euros
A-func|function|2|a rule that gives exactly one output for each input|f(x) = 2x + 3
A-func|input|1|the number that goes into a function machine
A-func|output|1|the number that comes out of a function machine
A-func|inverse function|3|a function that reverses the effect of another function|For f(x) = x + 5 it is x − 5
A-func|composite function|3|a function made by doing one function after another|fg(x)
A-func|domain of a function|3|the set of input values a function can take
A-func|range of a function|3|the set of output values a function gives
X-log|logarithm|3|the power that a base must be raised to in order to give a number|log₂ 8 = 3
R-ratio|ratio|1|a comparison of two or more quantities|2 : 3
R-ratio|simplest form|1|a ratio or fraction written with the smallest possible whole numbers|4 : 6 becomes 2 : 3
R-ratio|equivalent ratio|2|a ratio that has the same value as another|1 : 2 and 3 : 6
R-share|unitary method|2|finding the value of one unit first, then scaling up
R-direct|direct proportion|2|two quantities that rise together at the same rate, so their ratio stays the same|Twice as many apples cost twice as much
R-direct|best buy|1|the option that gives the most for the money
R-direct|unit price|1|the cost of one item or of one unit of measure
R-inverse|inverse proportion|3|when one quantity goes up as the other goes down so that their product stays the same|More workers means fewer days
R-inverse|constant of proportionality|3|the fixed number k in a relationship such as y = kx
R-units|conversion factor|2|the number you multiply or divide by to change from one unit to another|1000 for metres to kilometres
R-units|exchange rate|2|the amount of one currency you get for one unit of another currency
R-units|scale|2|the ratio between a distance on a drawing and the real distance|1 : 50 000 on a map
R-compound|speed|1|how far something travels in a given time|60 miles every hour
R-compound|density|2|the mass of a substance in each unit of its volume|Grams per cm³
R-compound|pressure|3|the force acting on each unit of area|Newtons per m²
R-compound|compound measure|2|a measure made by combining two units|Metres per second
R-compound|average speed|2|total distance divided by total time
R-sim|scale factor|2|the number that all lengths are multiplied by in an enlargement or in a similar shape
G-vocab|angle|1|the amount of turn between two lines that meet at a point
G-vocab|acute angle|1|an angle that is less than 90°|45°
G-vocab|right angle|1|an angle of exactly 90°|The corner of a sheet of paper
G-vocab|obtuse angle|1|an angle that is more than 90° but less than 180°|120°
G-vocab|reflex angle|1|an angle that is more than 180° but less than 360°|270°
G-vocab|degree|1|the unit used to measure angles
G-vocab|protractor|1|a tool for measuring angles
G-vocab|bearing|2|an angle measured clockwise from north, written with three figures|045°
G-vocab|vertex|2|a point where two or more lines meet, a corner of a shape
G-vocab|parallel|1|lines that stay the same distance apart and never meet|The two rails of a train track
G-ang-basic|complementary angles|2|two angles that add up to 90°|30° and 60°
G-ang-basic|supplementary angles|2|two angles that add up to 180°|110° and 70°
G-ang-basic|vertically opposite angles|2|equal angles that face each other where two straight lines cross
G-ang-par|alternate angles|2|equal angles on opposite sides of a line that cuts parallel lines, forming a Z shape
G-ang-par|corresponding angles|2|equal angles in matching positions where a line cuts parallel lines, forming an F shape
G-ang-par|co-interior angles|2|angles between parallel lines on the same side of the line cutting them, adding up to 180°
G-ang-par|transversal|3|a line that crosses two or more other lines
G-ang-par|interior angle|2|an angle inside a shape, at one of its corners
G-ang-par|exterior angle|2|the angle between one side of a shape and the next side extended outwards
G-ang-par|polygon|1|a closed flat shape with straight sides|Triangle, pentagon, hexagon
G-ang-par|regular polygon|2|a polygon with all its sides equal and all its angles equal|A square
G-shapes|equilateral triangle|1|a triangle with three equal sides and three equal angles
G-shapes|isosceles triangle|1|a triangle with exactly two equal sides and two equal angles
G-shapes|scalene triangle|1|a triangle with no equal sides and no equal angles
G-shapes|quadrilateral|1|a flat shape with four straight sides
G-shapes|square|1|a quadrilateral with four equal sides and four right angles
G-shapes|rectangle|1|a quadrilateral with four right angles and sides that are not all equal
G-shapes|rhombus|2|a quadrilateral with four equal sides and no right angles
G-shapes|parallelogram|2|a quadrilateral with two pairs of parallel sides, no right angles, and sides that are not all equal
G-shapes|trapezium|2|a quadrilateral with exactly one pair of parallel sides
G-shapes|kite|2|a quadrilateral with two pairs of equal sides next to each other, and not all four sides equal
G-shapes|pentagon|1|a polygon with five sides
G-shapes|hexagon|1|a polygon with six sides
G-shapes|octagon|1|a polygon with eight sides
G-shapes|diagonal|1|a line joining two corners of a shape that are not next to each other
G-shapes|line of symmetry|1|a line that divides a shape into two mirror-image halves
G-shapes|rotational symmetry|2|when a shape fits onto itself more than once during a full turn
G-shapes|order of rotational symmetry|3|the number of times a shape fits onto itself during a full turn
G-3d|face|1|a flat surface of a 3D shape
G-3d|edge|1|a line where two faces of a 3D shape meet
G-3d|cuboid|1|a 3D shape with six rectangular faces
G-3d|cylinder|1|a 3D shape with two parallel circular ends and one curved surface
G-3d|cone|1|a 3D shape with a circular base and a curved surface that rises to a point
G-3d|sphere|1|a perfectly round 3D shape, with every point the same distance from its centre|A football
G-3d|prism|2|a 3D shape that has the same cross-section all along its length|A triangular tent shape
G-3d|pyramid|2|a 3D shape with a polygon for a base and triangular faces that meet at a point
G-3d|net|2|a flat pattern that folds up to make a 3D shape
G-3d|plan|2|the view of a 3D shape looked at from directly above
G-3d|elevation|2|the view of a 3D shape looked at from the front or the side
G-3d|cross-section|2|the shape you see when you slice straight through a solid
G-congr|congruent|2|exactly the same shape and exactly the same size|Two triangles that fit exactly on top of each other
G-congr|similar|2|the same shape but a different size, with equal angles
G-congr|corresponding sides|2|sides in matching positions in two similar or congruent shapes
G-constr|locus|3|the set of all the points that follow a given rule|All points 3 cm from a fixed point
G-constr|bisector|2|a line that cuts something exactly in half
G-constr|perpendicular bisector|3|a line that cuts a line segment in half at right angles
G-constr|angle bisector|2|a line that cuts an angle into two equal angles
G-constr|compasses|1|a tool used to draw circles and arcs
G-constr|construction|2|an accurate drawing made using only a ruler and compasses
G-area|perimeter|1|the total distance around the outside of a shape|Add up all the sides
G-area|area|1|the amount of flat space inside a shape|Measured in cm²
G-area|perpendicular height|2|the height of a shape measured at right angles to its base
G-area|compound shape|2|a shape made by joining simpler shapes together|An L shape
G-circle|radius|1|the distance from the centre of a circle to its edge
G-circle|diameter|1|a straight line across a circle that passes through its centre
G-circle|circumference|1|the distance around the outside of a circle
G-circle|semicircle|1|half of a circle
G-circle|chord|2|a straight line joining two points on the edge of a circle
G-circle|tangent|2|a straight line that touches a circle at exactly one point
G-circle|arc|2|part of the circumference of a circle
G-circle|sector|2|a slice of a circle between two radii and an arc|A slice of pizza
G-circle|segment|3|the region of a circle cut off by a chord
G-circle|pi|1|the number, about 3.14, you get when you divide a circle's circumference by its diameter
G-circle|concentric circles|3|circles that have the same centre but different radii
G-vol|volume|1|the amount of space inside a 3D shape|Measured in cm³
G-vol|surface area|2|the total area of all the faces of a 3D shape
G-vol|capacity|2|the amount a container can hold, usually measured in litres or millilitres
G-solids|hemisphere|2|half of a sphere
G-solids|frustum|3|the part of a cone or pyramid that is left when the top is cut off parallel to the base
G-solids|slant height|3|the length measured along the sloping surface of a cone or pyramid
G-solids|apex|3|the pointed top of a cone or pyramid
G-trans-a|transformation|1|a change in the position or the size of a shape
G-trans-a|translation|1|sliding a shape without turning or flipping it
G-trans-a|reflection|1|flipping a shape over a mirror line
G-trans-a|mirror line|1|the line that a shape is flipped over in a reflection
G-trans-a|image|2|the shape that results after a transformation
G-trans-a|object|2|the original shape before a transformation
G-trans-a|invariant point|3|a point that stays in the same place after a transformation
G-trans-b|rotation|1|turning a shape through an angle about a fixed point
G-trans-b|centre of rotation|2|the fixed point that a shape turns about
G-trans-b|enlargement|2|a transformation that changes the size of a shape by a scale factor
G-trans-b|centre of enlargement|2|the fixed point that an enlargement is measured from
G-trans-b|clockwise|1|turning in the same direction as the hands of a clock
G-trans-b|anticlockwise|1|turning in the opposite direction to the hands of a clock
G-vec|vector|2|a quantity that has both a size and a direction
G-vec|column vector|2|a vector written as two numbers in a column, showing the movement across and up or down
G-vec|scalar|2|a quantity that has size only, with no direction|A mass of 5 kg
G-vec|magnitude|3|the size or length of a vector
G-vec|resultant|3|the single vector that has the same effect as two or more vectors added together
G-vec|position vector|3|a vector that gives the position of a point relative to the origin
G-pyth|hypotenuse|2|the longest side of a right-angled triangle, opposite the right angle
G-pyth|Pythagoras' theorem|2|the rule that the squares of the two shorter sides add up to the square of the longest side in a right-angled triangle
G-pyth|Pythagorean triple|3|three whole numbers that fit the rule a² + b² = c²|3, 4, 5
G-trig|SOH CAH TOA|2|the memory aid for the three trigonometric ratios
G-trig|sine|2|the ratio of the side opposite an angle to the hypotenuse
G-trig|cosine|2|the ratio of the side next to an angle to the hypotenuse
G-trig|tangent ratio|3|the ratio of the side opposite an angle to the side next to it
G-trig|opposite side|2|the side across from the angle you are using
G-trig|adjacent side|2|the side next to the angle you are using that is not the hypotenuse
G-trig|angle of elevation|2|the angle measured upwards from the horizontal|Looking up at the top of a tower
G-trig|angle of depression|2|the angle measured downwards from the horizontal|Looking down from a cliff at a boat
G-trig2|sine rule|3|a rule that links the sides of any triangle to the sines of the angles opposite them
G-trig2|cosine rule|3|a rule that links all three sides of any triangle to one of its angles
G-trig2|included angle|3|the angle between two given sides
G-circ|cyclic quadrilateral|3|a four-sided shape with all four corners on a circle
G-circ|alternate segment theorem|3|the circle theorem linking a tangent and chord angle to the angle in the opposite segment
G-circ|subtend|3|to make an angle at a point from the two ends of a line or arc
P-basic|probability|1|a number from 0 to 1 that measures how likely something is to happen|½ for a fair coin landing heads
P-basic|outcome|1|one possible result of an experiment|Rolling a 4
P-basic|event|1|one outcome or a set of outcomes that we are interested in|Rolling an even number
P-basic|certain|1|an event that will definitely happen, with probability 1|The sun rising tomorrow
P-basic|impossible|1|an event that cannot happen, with probability 0|Rolling a 7 on an ordinary dice
P-basic|equally likely|1|outcomes that each have the same chance of happening|Heads and tails on a fair coin
P-basic|fair|1|not biased, so that every outcome has the same chance
P-basic|biased|2|unfairly favouring some outcomes over others
P-basic|random|2|chosen so that each outcome has an equal chance and cannot be predicted
P-exp|relative frequency|2|the number of times an event happens divided by the number of trials|12 heads in 30 flips is 12⁄30
P-exp|trial|2|one go at an experiment|One flip of a coin
P-exp|theoretical probability|2|probability worked out from equally likely outcomes rather than from experiments
P-list|sample space|2|the list or diagram of all the possible outcomes of an experiment
P-list|factorial|3|the product of all the whole numbers from 1 up to a given number, written n!|5! = 120
P-list|permutation|3|an arrangement of items in which the order matters
P-tables|two-way table|2|a table that shows two types of information at the same time
P-tables|Venn diagram|2|a diagram that uses overlapping circles to show sets
P-tables|frequency tree|2|a diagram that shows how a group splits into categories, with the number in each
P-tables|set|2|a collection of items or numbers|{2, 4, 6, 8}
P-tables|union|3|all the items that are in set A, in set B, or in both, written A ∪ B
P-tables|intersection|3|the items that are in both set A and set B, written A ∩ B
P-comb|mutually exclusive|3|events that cannot happen at the same time|Rolling a 2 and rolling a 5 on one throw
P-comb|independent events|3|events where the result of one does not change the probability of the other|Two separate coin flips
P-tree|tree diagram|2|a diagram with branches that shows every outcome together with its probability
P-tree|conditional probability|3|the probability of an event given that another event has already happened
P-tree|dependent events|3|events where the result of the first changes the probability of the second|Taking two sweets from a bag without putting the first back
S-data|data|1|facts or numbers collected so they can be studied
S-data|frequency|1|the number of times a value occurs
S-data|tally chart|1|a table that counts data using marks in groups of five
S-data|qualitative data|2|data that is described in words rather than numbers|Favourite colour
S-data|quantitative data|2|data that is given as numbers|Height in centimetres
S-data|discrete data|2|data that can only take separate values, usually found by counting|Number of pets
S-data|continuous data|2|data that can take any value in a range, usually found by measuring|Height or time
S-data|questionnaire|2|a set of questions used to collect data
S-data|primary data|3|data that you collect yourself
S-data|secondary data|3|data that someone else has already collected
S-sample|population|2|the whole group that is being studied
S-sample|sample|2|a smaller group chosen from the whole group to represent it
S-sample|random sample|2|a sample in which every member has an equal chance of being chosen
S-sample|bias|2|an unfair influence that makes results unrepresentative
S-sample|stratified sample|3|a sample in which each subgroup is represented in proportion to its size
S-sample|census|3|a survey of every member of a population
S-sample|capture-recapture|3|a method of estimating a population by marking some members and sampling again
S-charts|pictogram|1|a chart that uses pictures or symbols to show data
S-charts|bar chart|1|a chart in which the heights of bars of equal width show frequency
S-charts|pie chart|1|a circular chart divided into sectors that show proportions
S-charts|key|1|the part of a chart that explains what a symbol stands for
S-charts|dual bar chart|2|a bar chart that places two sets of bars side by side for comparison
S-line|line graph|1|a graph that joins points with straight lines to show how something changes
S-line|time series|2|data recorded at regular intervals of time
S-line|stem-and-leaf diagram|2|a display that splits each value into a stem and a leaf
S-line|trend|2|the general direction that data is moving in over time
S-line|moving average|3|an average taken over a sliding group of values to smooth out changes
S-scatter|scatter graph|2|a graph of paired data plotted as points to show whether there is a relationship
S-scatter|correlation|2|the type of relationship between two variables
S-scatter|positive correlation|2|when one variable increases as the other variable increases|Taller people tend to have bigger feet
S-scatter|negative correlation|2|when one variable decreases as the other variable increases|Older cars tend to be worth less
S-scatter|line of best fit|2|a straight line drawn through a scatter graph to show the trend
S-scatter|outlier|2|a value that is much larger or smaller than the rest of the data
S-scatter|interpolation|3|estimating a value that lies inside the range of the data
S-scatter|extrapolation|3|estimating a value that lies outside the range of the data
S-avg|mean|1|the total of all the values divided by how many values there are|For 2, 4, 9 it is 5
S-avg|median|1|the middle value when the data is in order|For 2, 4, 9 it is 4
S-avg|mode|1|the value that occurs most often|For 3, 5, 5, 8 it is 5
S-avg|range|1|the difference between the largest and the smallest value|For 2, 4, 9 it is 7
S-avg|spread|2|how far apart the data values are
S-avg|class interval|2|a range of values used to group data|10 < x ≤ 20
S-avg|modal class|2|the class interval with the highest frequency
S-avg|estimated mean|3|a mean worked out from grouped data by using the midpoint of each class
S-hist|frequency polygon|2|a graph made by joining the midpoints of the tops of the bars with straight lines
S-hist|histogram|3|a chart with bars of different widths in which the area shows the frequency
S-hist|frequency density|3|the frequency divided by the class width
S-hist|class width|3|the size of a class interval
S-cf|cumulative frequency|3|a running total of the frequencies
S-cf|quartile|3|one of the three values that split ordered data into four equal parts
S-cf|lower quartile|3|the value a quarter of the way through ordered data
S-cf|upper quartile|3|the value three quarters of the way through ordered data
S-cf|interquartile range|3|the difference between the upper quartile and the lower quartile
S-cf|box plot|3|a diagram that shows the median, the quartiles and the smallest and largest values
`;
const GLOSS_TOPICS={"N-place": "Place value and decimals", "N-mental": "Mental arithmetic and times tables", "N-neg": "Negative numbers", "N-bidmas": "Order of operations and calculator skills", "N-pow": "Powers and roots", "N-fm": "Factors, multiples and primes", "N-pf": "Prime factors, HCF and LCM", "N-frac-basic": "Fraction basics: naming, equivalent, simplifying, ordering", "N-frac-addsub": "Adding and subtracting fractions", "N-frac-muldiv": "Multiplying and dividing fractions", "N-frac-of": "Fractions of amounts and worded fraction problems", "N-frd": "Fractions, decimals and recurring decimals", "N-pct-basic": "Percentages of amounts", "N-pct-change": "Percentage change and reverse percentages", "N-pct-interest": "Interest, growth and decay", "N-std": "Standard form", "N-idx": "Indices", "N-surd": "Surds and exact values", "N-round": "Rounding and estimating", "N-bounds": "Error intervals and bounds", "A-notation": "Algebraic notation and substitution", "A-collect": "Simplifying expressions", "A-expand": "Expanding brackets", "A-factor": "Factorising: common factors", "A-quadfact": "Factorising quadratics", "A-algfrac": "Algebraic fractions", "A-formula": "Formulae, changing the subject, identities and proof", "A-eq-lin": "Solving linear equations", "A-eq-form": "Forming equations, trial and improvement, iteration", "A-sim": "Simultaneous equations", "A-quadeq": "Solving quadratic equations", "A-ineq": "Inequalities", "A-seq": "Sequences: patterns and rules", "A-nth": "nth term of a sequence", "A-coord": "Coordinates and straight-line graphs", "A-lines": "Equations of lines, midpoints and lengths", "A-graphs": "Quadratic, cubic, reciprocal and other graphs", "A-gtrans": "Transforming graphs and circle equations", "A-real": "Real-life graphs and rates of change", "A-func": "Functions", "X-log": "Logarithms (extension beyond GCSE)", "R-ratio": "Simplifying and comparing ratios", "R-share": "Sharing in a ratio and ratio problems", "R-direct": "Direct proportion, recipes and best buys", "R-inverse": "Inverse proportion and proportion equations", "R-units": "Converting units, time, money and map scales", "R-compound": "Speed, density and pressure", "R-sim": "Scale factors and similar shapes", "G-vocab": "Geometry vocabulary, measuring angles, turns and bearings", "G-ang-basic": "Basic angle facts", "G-ang-par": "Parallel lines and polygon angles", "G-ang-alg": "Angle problems: algebra, ratios and reasoning", "G-shapes": "Properties of 2D shapes and symmetry", "G-3d": "3D shapes, plans and nets", "G-congr": "Congruence and similarity", "G-constr": "Constructions and loci", "G-area": "Perimeter and area of 2D shapes", "G-circle": "Circles: circumference, area, arcs and sectors", "G-vol": "Volume and surface area of prisms and cylinders", "G-solids": "Pyramids, cones, spheres and composite solids", "G-trans-a": "Translations and reflections", "G-trans-b": "Rotations and enlargements", "G-trans-c": "Describing and combining transformations", "G-vec": "Vectors", "G-pyth": "Pythagoras' theorem", "G-trig": "Right-angled trigonometry", "G-trig2": "Sine rule, cosine rule and 3D trigonometry", "G-circ": "Circle theorems", "P-basic": "Probability basics", "P-exp": "Relative frequency and expected outcomes", "P-list": "Listing outcomes, sample spaces and counting", "P-tables": "Two-way tables, Venn diagrams and frequency trees", "P-comb": "Combined events: and, or, at least one", "P-tree": "Tree diagrams and conditional probability", "S-data": "Types of data and collecting it", "S-sample": "Sampling", "S-charts": "Pictograms, bar charts, pie charts and misleading graphs", "S-line": "Line graphs, time series and stem-and-leaf diagrams", "S-scatter": "Scatter graphs and lines of best fit", "S-avg": "Averages and spread", "S-hist": "Frequency polygons and histograms", "S-cf": "Cumulative frequency, quartiles and box plots"};
