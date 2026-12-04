/* Menu card pictures: one hand-drawn SVG scene per game, shown on a tall card with the title top-left.
   CARDART[id] = {bg: CSS background, ink: title colour, svg: picture (viewBox 0 0 200 150)} */
const CARDART=(()=>{
const S=s=>'<svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true">'+s+'</svg>';
const T=(x,y,t,sz,f,w)=>`<text x="${x}" y="${y}" font-size="${sz||20}" font-weight="${w||900}" fill="${f||'#fff'}" text-anchor="middle" font-family="Nunito,system-ui,sans-serif">${t}</text>`;
const R=(x,y,w,h,f,r,e)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r==null?8:r}" fill="${f}" ${e||''}/>`;
const C=(x,y,r,f,e)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e||''}/>`;
const grid=(n,x0,y0,s,g,fn)=>{let o='';for(let i=0;i<n;i++)for(let j=0;j<n;j++)o+=fn(i,j,x0+j*(s+g),y0+i*(s+g),s);return o};
const A={};
A.watersort={bg:'linear-gradient(160deg,#5e4577,#43315c)',ink:'#d9c2ff',svg:S(
 [[30,['#2b8af0','#f5b21b','#e5484d']],[78,['#2eaa5e','#e5484d','#f5b21b']],[126,['#8b5cf6','#2b8af0','#2eaa5e']]].map(([x,c])=>
 `<path d="M${x} 28h34v70q0 22-17 22t-17-22z" fill="#ffffff22" stroke="#e8def8" stroke-width="4"/>`+c.map((f,i)=>`<rect x="${x+3}" y="${60+i*19-(i==0?0:0)}" width="28" height="19" fill="${f}"/>`).join('')+`<path d="M${x+3} 98q14 22 28 0v-0z" fill="${c[2]}"/>`).join('')+
 `<g transform="rotate(-38 168 40)"><path d="M158 18h28v50q0 14-14 14t-14-14z" fill="#ffffff22" stroke="#e8def8" stroke-width="4"/><rect x="161" y="44" width="22" height="30" fill="#f5b21b"/></g>`+C(196,12,4,'#f5b21b')+C(184,4,3,'#f5b21b'))};
A.balance={bg:'linear-gradient(160deg,#ffe8cc,#ffc078)',ink:'#c2410c',svg:S(
 `<path d="M100 60l-20 70h40z" fill="#c2410c"/><g transform="rotate(-8 100 60)">${R(24,54,152,10,'#7c2d12',5)}${R(30,64,3,26,'#7c2d12',1)}${R(167,64,3,26,'#7c2d12',1)}<path d="M14 90h40q-4 20-20 20t-20-20z" fill="#fff"/>${R(30,70,20,18,'#e8590c',4)}${T(40,84,'x',14)}<path d="M146 90h40q-4 20-20 20t-20-20z" fill="#fff"/>${R(158,74,20,14,'#2b8a3e',4)}${T(168,86,'5',13)}</g>`+C(100,60,9,'#7c2d12'))};
A.digits={bg:'linear-gradient(160deg,#ffd6e7,#f783ac)',ink:'#a61e4d',svg:S(
 R(12,52,52,52,'#fff',12)+T(38,90,'4?',30,'#d6336c')+T(78,90,'÷',32,'#fff')+R(96,52,44,52,'#fff',12)+T(118,90,'7',32,'#d6336c')+T(154,90,'=',30,'#fff')+R(164,52,30,52,'#fff',10)+T(179,90,'?',30,'#d6336c')+
 C(60,40,22,'none','stroke="#a61e4d" stroke-width="6"')+`<path d="M76 56l22 22" stroke="#a61e4d" stroke-width="8" stroke-linecap="round"/>`)};
A.expand={bg:'linear-gradient(160deg,#ffe3c2,#ff922b)',ink:'#9c3d00',svg:S(
 T(100,60,'3(x+2)',38,'#fff')+`<path d="M70 72q-14 20 6 36M130 72q14 20-6 36" stroke="#9c3d00" stroke-width="5" fill="none" stroke-linecap="round"/>`+
 `<path d="M76 108l-3-12M76 108l12-3M124 108l3-12M124 108l-12-3" stroke="#9c3d00" stroke-width="5" stroke-linecap="round"/>`+T(100,136,'3x + 6',30,'#7c2d12'))};
A.factors={bg:'linear-gradient(160deg,#c5f6fa,#3bc9db)',ink:'#0b7285',svg:S(
 grid(3,40,18,28,6,(i,j,x,y,s)=>C(x+14,y+14,14,['#e5484d','#f5b21b','#2b8af0'][i]+'','')+T(x+14,y+20,(i*3+j+1)*(j+1)%9+2,15)).replace(/fill="#e5484d"/g,'fill="#0b7285"')+
 R(150,30,36,70,'#fff',10)+T(168,72,'12',22,'#0b7285')+`<path d="M60 124h80" stroke="#0b7285" stroke-width="6" stroke-linecap="round"/>`+T(100,146,'3 × 4',18,'#0b7285'))};
A.angles={bg:'linear-gradient(160deg,#c3fae8,#38d9a9)',ink:'#087f5b',svg:S(
 `<path d="M20 120h160" stroke="#087f5b" stroke-width="7" stroke-linecap="round"/><path d="M40 120L140 40" stroke="#087f5b" stroke-width="7" stroke-linecap="round"/><path d="M40 120h2a100 100 0 0 0 0 0" stroke="none"/><path d="M92 120a52 52 0 0 0-14-34" stroke="#e8590c" stroke-width="7" fill="none" stroke-linecap="round"/>`+T(112,104,'64°',26,'#fff')+
 `<path d="M24 120a96 96 0 0 1 152 0" stroke="#ffffff88" stroke-width="3" fill="none" stroke-dasharray="3 6"/>`)};
A.chance={bg:'linear-gradient(160deg,#ffdeeb,#e64980)',ink:'#a61e4d',svg:S(
 `<g transform="rotate(-14 62 85)">${R(24,48,64,64,'#fff',14)}${[[44,68],[68,68],[44,92],[68,92]].map(p=>C(p[0],p[1],6,'#e64980')).join('')}</g><g transform="rotate(12 138 78)">${R(106,42,64,64,'#fff',14)}${[[122,58],[138,74],[154,90]].map(p=>C(p[0],p[1],6,'#e64980')).join('')}</g>`+T(100,142,'P = 1/6',20,'#fff'))};
A.fraction={bg:'linear-gradient(160deg,#ffe8cc,#fd7e14)',ink:'#9c3d00',svg:S(
 C(86,78,52,'#ffd43b')+C(86,78,44,'#ffa94d')+[0,1,2,3,4,5,6,7].map(i=>`<path d="M86 78L${86+52*Math.cos(i*Math.PI/4)} ${78+52*Math.sin(i*Math.PI/4)}" stroke="#fff" stroke-width="3"/>`).join('')+
 `<path d="M86 78L138 78A52 52 0 0 0 123 41z" fill="#e8590c" transform="translate(16 -8)"/>`+T(166,126,'3/8',26,'#fff')+[[70,60],[100,100],[60,96]].map(p=>C(p[0],p[1],5,'#e03131')).join(''))};
A.euler={bg:'linear-gradient(160deg,#ffe0cc,#f76707)',ink:'#9c3d00',svg:S(
 `<path d="M40 110L40 40L100 20L160 40L160 110L100 130zM40 40L160 110M160 40L40 110" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M40 110L40 40L100 20L160 40" fill="none" stroke="#9c3d00" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`+[[40,110],[40,40],[100,20],[160,40],[160,110],[100,130]].map(p=>C(p[0],p[1],9,'#fff','stroke="#9c3d00" stroke-width="4"')).join(''))};
A.grid={bg:'linear-gradient(160deg,#e5dbff,#9775fa)',ink:'#5f3dc4',svg:S(
 grid(3,44,12,34,6,(i,j,x,y,s)=>R(x,y,s,s,[i==1&&j==1?'#ffd43b':'#fff'][0],9)+T(x+17,y+25,[4,'+',2,'+',6,'=',8,'=','?'][i*3+j],20,'#5f3dc4')))};
A.factorise={bg:'linear-gradient(160deg,#d0bfff,#7048e8)',ink:'#3b1f8f',svg:S(
 T(100,66,'6x + 9',34,'#fff')+`<path d="M100 76v16" stroke="#ffd43b" stroke-width="6" stroke-linecap="round"/><path d="M92 86l8 10 8-10" stroke="#ffd43b" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`+T(100,132,'3(2x + 3)',36,'#ffd43b'))};
A.g24={bg:'linear-gradient(160deg,#ffd8a8,#ff7a45)',ink:'#8a2e00',svg:S(
 `<g transform="rotate(-10 60 80)">${R(22,40,64,86,'#fff',10)}${T(54,98,'3',44,'#e8590c')}</g><g transform="rotate(8 140 80)">${R(104,38,64,86,'#fff',10)}${T(136,96,'8',44,'#e8590c')}</g>`+R(66,118,72,28,'#8a2e00',14)+T(102,139,'= 24',22))};
A.klotski={bg:'linear-gradient(160deg,#a9715a,#6f3e2e)',ink:'#ffb4a2',svg:S(
 R(40,14,120,124,'#f3d9b8',12,'opacity=".2"')+R(70,20,52,52,'#e5484d',8)+T(96,56,'曹操',22)+R(40,20,26,52,'#f1c27d',8)+R(126,20,26,52,'#f1c27d',8)+R(40,76,52,26,'#f1c27d',8)+R(96,76,26,26,'#d9a066',8)+R(126,76,26,26,'#d9a066',8)+R(40,106,26,26,'#d9a066',8)+R(70,106,26,26,'#d9a066',8)+R(100,106,52,26,'#f1c27d',8))};
A.match={bg:'linear-gradient(160deg,#a5d8ff,#339af0)',ink:'#0b4f8a',svg:S(
 grid(4,36,8,30,4,(i,j,x,y,s)=>R(x,y,s,s,(i==0&&j==1)||(i==2&&j==3)?'#ffd43b':'#fff',7)+T(x+15,y+22,[2,7,4,9,4,1,2,6,5,3,7,3,8,9,1,2][i*4+j],18,'#0b4f8a'))+`<path d="M81 23L153 83" stroke="#e8590c" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/>`)};
A.indices={bg:'linear-gradient(160deg,#99e9f2,#15aabf)',ink:'#0b6a78',svg:S(
 T(80,100,'2',84,'#fff')+T(128,60,'5',46,'#ffd43b')+R(150,100,34,22,'#fff',5)+R(184,106,5,10,'#fff',2)+R(153,103,22,16,'#2eaa5e',3)+T(100,142,'= 32',24,'#0b6a78'))};
A.p2048={bg:'linear-gradient(160deg,#ffd8a8,#e8590c)',ink:'#7c2d12',svg:S(
 grid(3,30,10,38,6,(i,j,x,y,s)=>{const v=[2,4,8,4,16,0,2,8,32][i*3+j];const cl={2:'#ffe8cc',4:'#ffd8a8',8:'#ffa94d',16:'#ff922b',32:'#fa5252',0:'#ffffff33'}[v];return R(x,y,s,s,cl,9)+(v?T(x+19,y+26,v,v>9?20:24,v>4?'#fff':'#7c2d12'):'')})+R(150,50,30,30,'#fa5252',9)+T(165,72,'↗',24))};
A.lines={bg:'linear-gradient(160deg,#c5f6fa,#22b8cf)',ink:'#0b6a78',svg:S(
 `<path d="M30 10v118h150M30 128" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`+`<path d="M30 115L172 25" stroke="#0b6a78" stroke-width="7" stroke-linecap="round"/>`+[[60,96],[100,70],[140,45]].map(p=>C(p[0],p[1],7,'#ffd43b','stroke="#0b6a78" stroke-width="3"')).join('')+T(150,100,'y = mx + c',17,'#0b6a78'))};
A.nim={bg:'linear-gradient(160deg,#d0bfff,#5f3dc4)',ink:'#e5dbff',svg:S(
 [[3,30],[5,60],[7,90]].map(([n,y],r)=>Array.from({length:n},(_,i)=>R(100-n*11+i*22+2,y-6+8*r*0,16,34,r==1?'#ffd43b':'#fff',6)).join('')).join('').replace(/y="(\d+)"/g,(m,a)=>`y="${a}"`)+`<path d="M158 20l26 26M184 20l-26 26" stroke="#ff6b6b" stroke-width="6" stroke-linecap="round"/>`)};
A.quicksums={bg:'linear-gradient(160deg,#ffd8a8,#ff922b)',ink:'#8a3b00',svg:S(
 R(52,8,96,128,'#fff',14)+R(62,18,76,26,'#d3f9d8',6)+T(130,38,'42',20,'#2b8a3e')+['＋','−','×','÷'].map((t,i)=>R(62+(i%2)*40,54+Math.floor(i/2)*38,34,30,'#fff4e6',8,'stroke="#ff922b" stroke-width="3"')+T(79+(i%2)*40,77+Math.floor(i/2)*38,t,22,'#e8590c')).join('')+R(62,130,76,0,'#fff'))};
A.daily5={bg:'linear-gradient(160deg,#ffe066,#f08c00)',ink:'#7a3d00',svg:S(
 R(88,6,24,12,'#7a3d00',4)+C(100,80,58,'#fff')+C(100,80,58,'none','stroke="#e8590c" stroke-width="10" stroke-dasharray="270 95" stroke-linecap="round" transform="rotate(-90 100 80)"')+
 T(100,98,'5',56,'#e8590c')+`<path d="M148 34l8-8" stroke="#7a3d00" stroke-width="6" stroke-linecap="round"/>`+
 [['+',34,46],['×',168,92],['−',30,112],['÷',172,140]].map(([t,x,y])=>T(x,y,t,24,'#fff')).join('')+
 [[168,40],[32,70]].map(([x,y])=>`<path d="M${x} ${y-9}l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#fff"/>`).join(''))};
A.percent={bg:'linear-gradient(160deg,#b2f2bb,#2f9e44)',ink:'#1b5e2c',svg:S(
 `<path d="M40 70l50-50h60v60l-50 50z" fill="#fff" transform="rotate(8 100 80)"/>`+C(124,52,7,'#2f9e44')+T(92,88,'%',54,'#2f9e44')+T(100,146,'20% off',22,'#fff')+`<path d="M122 52L168 14" stroke="#1b5e2c" stroke-width="4" fill="none" stroke-dasharray="3 6"/>`)};
A.river={bg:'linear-gradient(180deg,#a5d8ff 0,#a5d8ff 52%,#339af0 52%)',ink:'#0b4f8a',svg:S(
 `<path d="M0 84q25-10 50 0t50 0 50 0 50 0v70H0z" fill="#1c7ed6"/>`+`<path d="M40 86h96l-16 22H58z" fill="#a9715a"/><path d="M88 86V40l36 26z" fill="#fff"/>`+T(26,70,'🐺',34)+T(166,70,'🥬',30)+T(70,68,'🐐',30)+`<path d="M0 118q25-10 50 0t50 0 50 0 50 0" stroke="#ffffff66" stroke-width="4" fill="none"/>`)};
A.quad={bg:'linear-gradient(160deg,#ffc9de,#d6336c)',ink:'#8a1448',svg:S(
 `<path d="M10 100h180" stroke="#fff" stroke-width="4"/><path d="M24 10Q100 210 176 10" fill="none" stroke="#8a1448" stroke-width="7" stroke-linecap="round"/>`+[[58,100],[142,100]].map(p=>C(p[0],p[1],8,'#ffd43b','stroke="#8a1448" stroke-width="3"')).join('')+T(100,138,'(x+3)(x−3)',22,'#fff'))};
A.times={bg:'linear-gradient(160deg,#ffc9de,#f06595)',ink:'#8a1448',svg:S(
 grid(5,42,4,22,3,(i,j,x,y,s)=>R(x,y,s,s,(i==3&&j==3)?'#ffd43b':'#fff',5)+T(x+11,y+15,(i+4)*(j+4),10,'#a61e4d','800'))+T(100,144,'7 × 8 = 56',18,'#fff'))};
A.sudoku={bg:'linear-gradient(160deg,#a5d8ff,#4c6ef5)',ink:'#1c3d99',svg:S(
 grid(4,40,6,30,4,(i,j,x,y,s)=>R(x,y,s,s,'#fff',6,((i+j)%2?'':'opacity=".85"'))+((i*4+j)%3==0?T(x+15,y+23,[1,3,2,4,3,1,4,2][(i*4+j)%8],20,'#1c3d99'):'')).replace('<rect','<rect')+`<path d="M105 5v130M40 70h130" stroke="#1c3d99" stroke-width="3" opacity=".6"/>`)};
A.transform={bg:'linear-gradient(160deg,#c3fae8,#20c997)',ink:'#087f5b',svg:S(
 `<path d="M100 8v120" stroke="#087f5b" stroke-width="4" stroke-dasharray="7 6"/><path d="M30 110l22-72 30 72z" fill="#fff"/><path d="M170 110l-22-72-30 72z" fill="#ffd43b" opacity=".95"/><path d="M82 120h36" stroke="#087f5b" stroke-width="4" stroke-linecap="round" fill="none"/>`+`<path d="M92 122l-10-3 10-4M108 122l10-3-10-4" stroke="#087f5b" stroke-width="3" fill="none"/>`)};
A.trig={bg:'linear-gradient(160deg,#c5f6fa,#1098ad)',ink:'#0b5d6b',svg:S(
 `<path d="M24 118h112V34z" fill="#fff" stroke="#0b5d6b" stroke-width="6" stroke-linejoin="round"/><path d="M110 118v-14h14" fill="none" stroke="#0b5d6b" stroke-width="4"/><path d="M52 118a28 28 0 0 0-8-20" stroke="#e8590c" stroke-width="5" fill="none" stroke-linecap="round"/>`+T(62,112,'θ',20,'#e8590c')+
 T(158,88,'opp',14,'#0b5d6b')+T(80,138,'adj',14,'#0b5d6b')+T(60,64,'hyp',14,'#0b5d6b')+R(138,18,56,40,'#ffd43b',10)+T(166,36,'sin θ',16,'#0b5d6b')+T(166,52,'= O/H',14,'#0b5d6b'))};
A.measure={bg:'linear-gradient(160deg,#d3f9d8,#2f9e44)',ink:'#1b5e20',svg:S(
 `<path d="M22 118l34-22h56l-34 22z" fill="#fff" stroke="#1b5e20" stroke-width="5" stroke-linejoin="round"/><path d="M22 118v-40l34-22v40M56 96V56h56v40" fill="#fff" stroke="#1b5e20" stroke-width="5" stroke-linejoin="round"/><path d="M22 78l34-22h56l-34 22z" fill="#c0eb75" stroke="#1b5e20" stroke-width="5" stroke-linejoin="round"/>`+
 `<circle cx="150" cy="86" r="30" fill="#ffd43b" stroke="#1b5e20" stroke-width="5"/><path d="M150 86h30" stroke="#1b5e20" stroke-width="4" stroke-linecap="round"/>`+T(150,92,'r',16,'#1b5e20')+T(100,142,'V = l × w × h',16,'#fff'))};
A.stats={bg:'linear-gradient(160deg,#e5dbff,#7048e8)',ink:'#3b1f9e',svg:S(
 `<path d="M24 120V30M24 120h124" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>`+R(36,76,20,44,'#ffd43b',4)+R(64,52,20,68,'#8ce99a',4)+R(92,88,20,32,'#74c0fc',4)+
 `<circle cx="132" cy="48" r="22" fill="#fff" stroke="#3b1f9e" stroke-width="5"/><path d="M132 48V26M132 48l18 12" stroke="#3b1f9e" stroke-width="4" fill="none"/>`+T(80,142,'mean · median',14,'#fff'))};
A.ratio={bg:'linear-gradient(160deg,#c5f6fa,#0c8599)',ink:'#064e5a',svg:S(
 R(20,30,50,26,'#ffd43b',6)+R(70,30,80,26,'#fff',6)+R(20,66,30,26,'#ffd43b',6)+R(50,66,100,26,'#fff',6)+T(45,48,'2',18,'#064e5a')+T(110,48,'3',18,'#064e5a')+T(116,128,'2 : 3',20,'#fff'))};
A.numbers={bg:'linear-gradient(160deg,#ffe8cc,#e8590c)',ink:'#7a2e00',svg:S(
 T(40,64,'−7',34,'#fff')+T(112,64,'√2',34,'#7a2e00')+T(76,112,'0.5',26,'#fff')+T(120,128,'π',22,'#fff'))};
A.sequences={bg:'linear-gradient(160deg,#e5dbff,#7048e8)',ink:'#3b1f8f',svg:S(
 T(30,70,'3',30,'#fff')+T(75,70,'7',30,'#fff')+T(120,70,'11',30,'#fff')+T(170,70,'…',30,'#fff')+T(100,125,'4n − 1',26,'#3b1f8f'))};
A.algebra={bg:'linear-gradient(160deg,#d0ebff,#1971c2)',ink:'#0b3d6e',svg:S(
 T(60,70,'3x',34,'#fff')+T(110,70,'+',30,'#0b3d6e')+T(150,70,'2',34,'#fff')+T(100,122,'x &lt; 5',26,'#0b3d6e'))};
A.quadratics={bg:'linear-gradient(160deg,#e5dbff,#5f3dc4)',ink:'#2b1a6b',svg:S(
 T(100,60,'y = x² − 4',24,'#fff')+T(100,110,'x = ±2',28,'#2b1a6b'))};
A.logs={bg:'linear-gradient(160deg,#eebefa,#862e9c)',ink:'#3b0d4a',svg:S(
 T(100,60,'log₂ 8',26,'#fff')+T(100,115,'= 3',34,'#3b0d4a'))};
A.glossary={bg:'linear-gradient(160deg,#e5dbff,#6741d9)',ink:'#2b1a66',svg:S(
 T(100,60,'hypotenuse',26,'#fff')+T(100,110,'= longest side',20,'#fff')+T(100,160,'📚',34,'#2b1a66'))};
A.sizeup={bg:'linear-gradient(160deg,#d0ebff,#1c7ed6)',ink:'#0b3d6b',svg:S(
 T(100,60,'1 l = 1000 ml',24,'#fff')+T(100,115,'7 &lt; 12',30,'#0b3d6b')+T(100,165,'prime · even',22,'#fff'))};
A.standform={bg:'linear-gradient(160deg,#ffd8a8,#e8590c)',ink:'#6b2200',svg:S(
 T(100,60,'4.5 × 10⁶',26,'#fff')+T(100,115,'4 500 000',24,'#6b2200'))};
A.simult={bg:'linear-gradient(160deg,#c5f6fa,#0b7285)',ink:'#053b46',svg:S(
 T(100,60,'x + y = 7',24,'#fff')+T(100,110,'x − y = 1',24,'#fff')+T(100,160,'(4, 3)',28,'#053b46'))};
A.solving={bg:'linear-gradient(160deg,#ffdeeb,#c2255c)',ink:'#6b0f2f',svg:S(
 T(55,66,'x² = 9',26,'#fff')+T(145,66,'f(x)',26,'#6b0f2f')+T(100,118,'x = ±3',28,'#fff'))};
A.surds={bg:'linear-gradient(160deg,#dbe4ff,#364fc7)',ink:'#1b2a6b',svg:S(
 T(100,70,'3√2',34,'#fff')+T(100,125,'√18',28,'#1b2a6b'))};
A.loci={bg:'linear-gradient(160deg,#c5f6fa,#0b7285)',ink:'#053b46',svg:S(
 T(100,70,'⊙',54,'#fff')+T(100,128,'locus',26,'#053b46'))};
A.sets={bg:'linear-gradient(160deg,#f3d9fa,#862e9c)',ink:'#3b0d4a',svg:S(
 T(100,70,'A ∩ B',34,'#fff')+T(100,125,'A′',32,'#3b0d4a'))};
A.precision={bg:'linear-gradient(160deg,#e5dbff,#7048e8)',ink:'#2b0f6b',svg:S('<path d="M40 140A65 65 0 0 1 170 140Z" fill="#fff" stroke="#2b0f6b" stroke-width="5"/><path d="M105 140L150 90" stroke="#e03131" stroke-width="7" stroke-linecap="round"/>')};
A.datadoubts={bg:'linear-gradient(160deg,#c3fae8,#0ca678)',ink:'#05402e',svg:S('<rect x="45" y="95" width="24" height="40" fill="#05402e"/><rect x="80" y="70" width="24" height="65" fill="#05402e"/><circle cx="140" cy="70" r="20" stroke="#05402e" stroke-width="7" fill="none"/><path d="M154 85l16 16" stroke="#05402e" stroke-width="7" stroke-linecap="round"/>')};
A.iterate={bg:'linear-gradient(160deg,#fff3bf,#f08c00)',ink:'#5c3a00',svg:S('<path d="M50 120Q50 50 100 50T150 85" stroke="#5c3a00" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M138 68l14 18-22 6" stroke="#5c3a00" stroke-width="7" fill="none" stroke-linecap="round"/>')};
A.graphgal={bg:'linear-gradient(160deg,#d0ebff,#1c7ed6)',ink:'#0b3d6b',svg:S('<path d="M30 160h140M100 30v140" stroke="#0b3d6b" stroke-width="3"/><path d="M40 150C70 150 80 50 165 45" stroke="#fff" stroke-width="6" fill="none"/>')};
A.fracwork={bg:'linear-gradient(160deg,#ffe8cc,#e8590c)',ink:'#6b2a02',svg:S('<circle cx="100" cy="90" r="42" fill="#fff"/><path d="M100 48v84M58 90h84" stroke="#6b2a02" stroke-width="4"/><path d="M100 90V48a42 42 0 0 1 42 42z" fill="#6b2a02"/>')};
A.hist={bg:'linear-gradient(160deg,#ffdeeb,#c2255c)',ink:'#5c0a28',svg:S(
 '<rect x="45" y="85" width="28" height="50" fill="#fff"/><rect x="75" y="55" width="28" height="80" fill="#fff"/><rect x="105" y="75" width="50" height="60" fill="#5c0a28"/>')};
A.funcs={bg:'linear-gradient(160deg,#ffe8cc,#e8590c)',ink:'#6b2a02',svg:S(
 T(100,70,'f(x)',34,'#fff')+T(100,125,'f⁻¹ · fg',26,'#6b2a02'))};
A.algfrac={bg:'linear-gradient(160deg,#f3d9fa,#9c36b5)',ink:'#4a1560',svg:S(
 T(100,70,'x + 2',30,'#fff')+T(100,125,'x² − 4',26,'#4a1560'))};
A.vectors={bg:'linear-gradient(160deg,#d0ebff,#1971c2)',ink:'#0b3a6b',svg:S(
 T(100,70,'a + b',30,'#fff')+T(100,125,'(3, 4)',28,'#0b3a6b'))};
A.shapes={bg:'linear-gradient(160deg,#d3f9d8,#2b8a3e)',ink:'#0b4a1c',svg:S(
 '<path d="M40 120h90V45z" fill="#fff" stroke="#0b4a1c" stroke-width="5"/>'+T(85,142,'a',20,'#0b4a1c')+T(145,88,'b',20,'#0b4a1c')+T(78,76,'c',20,'#0b4a1c'))};
A.gaps={bg:'linear-gradient(160deg,#e5dbff,#5f3dc4)',ink:'#2b1a73',svg:S(
 '<rect x="30" y="40" width="50" height="50" rx="8" fill="#fff"/><rect x="90" y="40" width="50" height="50" rx="8" fill="#fff"/><rect x="60" y="85" width="50" height="50" rx="8" fill="#ffd43b"/>'+T(55,75,'½',28,'#2b1a73')+T(115,75,'π',28,'#2b1a73')+T(85,120,'?',30,'#2b1a73'))};
A.reasons={bg:'linear-gradient(160deg,#f3d9fa,#862e9c)',ink:'#4a0f5c',svg:S(
 '<path d="M40 120h110L95 40z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M70 120a28 28 0 0 1 8-20" fill="none" stroke="#4a0f5c" stroke-width="4"/>'+T(100,28,'∴',30,'#4a0f5c')+T(160,70,'?',30,'#fff'))};
return A;
})();
