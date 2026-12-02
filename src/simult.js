/* ---------- Simultaneous Showdown: simultaneous equations ----------
   Graphs, elimination, substitution, word problems, number of solutions and linear-with-quadratic systems.
   One question = one entry (see SK). Answers are numbers typed on the calculator pad. Game id: simult. */
(function(){
const TAG={'si-elim':['elimination','消元法'],'si-sub':['substitution','代入法'],'si-graph':['solving from graphs','圖像解聯立'],'si-word':['simultaneous equations in words','聯立方程應用題'],'si-check':['checking and unknown coefficients','驗證與待定係數'],'si-nature':['how many solutions','解的個數'],'si-quad':['linear and quadratic systems','線性與二次聯立']};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'algebra',en:TAG[k][0],zh:TAG[k][1]};});
const r6=x=>Math.round(x*1e6)/1e6,r2=x=>Math.round(x*100+1e-9)/100,f=x=>String(r2(x));
const int=g=>{let r;for(let i=0;i<400;i++){r=g();if(r)return r;}return g()||{};};
const X=(steps,res)=>steps.join('<br>')+'<br><b>Answer: '+res+'</b>';
const O=(vis,q,ans,steps,res,t,extra)=>Object.assign({vis,q,ans:r6(ans),ex:X(steps,res),t},extra||{});
const g2=(a,b)=>b?g2(b,a%b):Math.abs(a);
const l2=(a,b)=>a/g2(a,b)*b;
const big=e=>`<div class="ch-big">${e}</div>`;
const ex=s=>`<div class="ch-big nn-ex">${s}</div>`;
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
const sg=n=>n<0?'−'+Math.abs(n):String(n);          /* shown with a proper minus sign */
const par=n=>n<0?'('+sg(n)+')':String(n);
const PR=[2,3,5,7,11,13];
const fac=(n)=>{const o={};for(let p=2;n>1;p++)while(n%p===0){o[p]=(o[p]||0)+1;n/=p;}return o;};
const facS=n=>{const o=fac(n);return Object.keys(o).map(p=>o[p]>1?p+'<sup>'+o[p]+'</sup>':p).join(' × ');};
const isP=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;};



const T_=(c,v)=>c===0?'':(c>0?' + ':' − ')+(Math.abs(c)===1?'':Math.abs(c))+v;const lin=(a,b,v='x')=>{let t=(a===1?'':a===-1?'−':sg(a))+v;return b?t+(b>0?' + ':' − ')+Math.abs(b):t;};
const pr=(f,n)=>Array.from({length:n},(_,i)=>f(i+1));




const QT={},VN={};const att=(r,id,i)=>{const k=typeof TM_SI!=='undefined'&&typeof tutBtn!=='undefined'&&TM_SI[id+'~'+i];if(k&&r.vis!=null)r.vis+=tutBtn(k);return r;};const V=(id,arr)=>{VN[id]=arr.length;QT[id]=()=>{const i=R(0,arr.length-1),r=arr[i]();r.v=id+'.'+i;return att(r,id,i);};arr.forEach((g,i)=>{QT[id+'~'+i]=()=>{const r=g();r.v=id+'.'+i;return att(r,id,i);};});};
const mk=arr=>arr.map(g=>()=>int(g));
const FGc=FG.C;const {lns,para}=FG;
const nz=(lo,hi)=>{let v=0;while(v===0)v=R(lo,hi);return v;};
const cf=(a,v)=>a===1?v:a===-1?'−'+v:(a<0?'−'+Math.abs(a):a)+v;
const eq=(a,b,c)=>{let t=cf(a,'x');t+=(b<0?' − ':' + ')+(Math.abs(b)===1?'':Math.abs(b))+'y';return t+' = '+sg(c);};
const pair=(a1,b1,c1,a2,b2,c2)=>`${eq(a1,b1,c1)}<br>${eq(a2,b2,c2)}`;
const pairL=(a1,b1,c1,a2,b2,c2)=>`<b>${eq(a1,b1,c1)}</b> and <b>${eq(a2,b2,c2)}</b>`;
const G2=(a1,b1,a2,b2,x,y)=>lns([[a1,b1,a1*x+b1*y],[a2,b2,a2*x+b2*y]],x,y);
/* elimination / general system: coefficients fixed, x and y random */
const P=(a1,b1,a2,b2,ask,xr,yr,how)=>()=>{const x=nz(xr[0],xr[1]),y=nz(yr[0],yr[1]);if(a1*b2-a2*b1===0)return 0;const c1=a1*x+b1*y,c2=a2*x+b2*y;const v=ask==='x'?x:y;return O(ex(pair(a1,b1,c1,a2,b2,c2)),`Solve ${pairL(a1,b1,c1,a2,b2,c2)}. Find <b>${ask}</b>.`,v,[how||'Eliminate one letter, then substitute back',`x = ${sg(x)}, y = ${sg(y)}`],sg(v),['si-elim']);};
const pos=[1,8],neg=[-6,6];
V('EL',mk([
 P(1,1,1,-1,'x',pos,pos,'Add the equations'),P(1,1,1,-1,'y',pos,pos,'Subtract the equations'),
 P(2,1,1,1,'x',pos,pos,'Subtract the equations'),P(1,2,1,1,'y',pos,pos,'Subtract the equations'),
 P(3,2,1,2,'x',pos,pos,'Subtract: the y terms match'),P(2,3,2,1,'y',pos,pos,'Subtract: the x terms match'),
 P(2,1,3,-1,'x',pos,pos,'Add: the y terms cancel'),P(5,2,3,-2,'y',pos,pos,'Add: the y terms cancel'),
 P(2,1,1,2,'x',pos,pos,'Multiply to match a letter'),P(3,2,2,5,'y',pos,pos,'Multiply both equations'),
 P(1,1,1,-1,'x',neg,neg,'Add the equations'),P(2,3,4,1,'x',neg,neg,'Multiply the second by 3 or the first by 2'),
 P(3,-2,2,3,'y',neg,neg,'Multiply to match a letter'),P(4,3,3,2,'x',neg,neg,'Multiply both equations'),
 P(2,-1,1,1,'x',pos,pos,'Add the equations'),P(3,1,1,1,'y',pos,pos,'Subtract: the y terms match'),P(4,1,2,1,'x',pos,pos,'Subtract the equations'),P(1,3,1,1,'x',pos,pos,'Subtract the equations'),
 P(2,5,3,2,'x',pos,pos,'Multiply both equations'),P(3,4,5,2,'y',pos,pos,'Multiply both equations'),P(7,2,3,-2,'x',pos,pos,'Add: the y terms cancel'),P(4,-3,2,5,'x',neg,neg,'Multiply to match a letter')
]));
/* substitution */
V('SB',mk([
 ()=>{const x=R(2,6),k=R(2,4),y=k*x;return O(ex(`y = ${k}x<br>x + y = ${x+y}`),`<b>y = ${k}x</b> and <b>x + y = ${x+y}</b>. Find <b>x</b>.`,x,[`x + ${k}x = ${x+y}`,`${k+1}x = ${x+y}`],String(x),['si-sub']);},
 ()=>{const x=R(2,6),k=R(2,4),y=k*x;return O(ex(`y = ${k}x<br>x + y = ${x+y}`),`<b>y = ${k}x</b> and <b>x + y = ${x+y}</b>. Find <b>y</b>.`,y,[`x = ${x}`,`y = ${k} × ${x}`],String(y),['si-sub']);},
 ()=>{const x=R(2,7),a=R(2,4),b=R(1,5),y=a*x+b;return O(ex(`y = ${a}x + ${b}<br>x + y = ${x+y}`),`<b>y = ${a}x + ${b}</b> and <b>x + y = ${x+y}</b>. Find <b>x</b>.`,x,[`x + ${a}x + ${b} = ${x+y}`,`${a+1}x = ${x+y-b}`],String(x),['si-sub']);},
 ()=>{const x=R(2,7),a=R(2,4),b=R(1,5),y=a*x+b;return O(ex(`y = ${a}x + ${b}<br>x + y = ${x+y}`),`<b>y = ${a}x + ${b}</b> and <b>x + y = ${x+y}</b>. Find <b>y</b>.`,y,[`x = ${x}`,`y = ${a} × ${x} + ${b}`],String(y),['si-sub']);},
 ()=>{const y=R(2,6),x=2*y+R(1,3),c=R(1,3);const k=x-2*y;return O(ex(`x = 2y + ${k}<br>x + y = ${x+y}`),`<b>x = 2y + ${k}</b> and <b>x + y = ${x+y}</b>. Find <b>y</b>.`,y,[`2y + ${k} + y = ${x+y}`,`3y = ${x+y-k}`],String(y),['si-sub']);},
 ()=>{const x=nz(-5,5),a=R(2,3),b=nz(-4,4),y=a*x+b;return O(ex(`y = ${a}x ${b<0?'−':'+'} ${Math.abs(b)}<br>${eq(1,1,x+y)}`),`<b>y = ${a}x ${b<0?'−':'+'} ${Math.abs(b)}</b> and <b>${eq(1,1,x+y)}</b>. Find <b>x</b>.`,x,[`x + ${a}x ${b<0?'−':'+'} ${Math.abs(b)} = ${sg(x+y)}`],sg(x),['si-sub']);},
 ()=>{const x=R(2,6),y=R(2,6);return O(ex(`y = ${y}<br>x + 2y = ${x+2*y}`),`<b>y = ${y}</b> and <b>x + 2y = ${x+2*y}</b>. Find <b>x</b>.`,x,[`x + 2 × ${y} = ${x+2*y}`],String(x),['si-sub']);},
 ()=>{const x=R(2,6),a=R(1,4);return O(ex(`y = x + ${a}<br>2x + y = ${3*x+a}`),`<b>y = x + ${a}</b> and <b>2x + y = ${3*x+a}</b>. Find <b>x</b>.`,x,[`2x + x + ${a} = ${3*x+a}`,`3x = ${3*x}`],String(x),['si-sub']);},
 ()=>{const y=R(2,6),a=R(1,4);return O(ex(`x = y + ${a}<br>x + 2y = ${3*y+a}`),`<b>x = y + ${a}</b> and <b>x + 2y = ${3*y+a}</b>. Find <b>y</b>.`,y,[`y + ${a} + 2y = ${3*y+a}`,`3y = ${3*y}`],String(y),['si-sub']);},
 ()=>{const x=R(2,6),b=R(1,5);return O(ex(`y = 3x − ${b}<br>2x + y = ${5*x-b}`),`<b>y = 3x − ${b}</b> and <b>2x + y = ${5*x-b}</b>. Find <b>x</b>.`,x,[`2x + 3x − ${b} = ${5*x-b}`,`5x = ${5*x}`],String(x),['si-sub']);},
 ()=>{const x=R(2,6),k=R(2,4);return O(ex(`y = ${k}x<br>y − x = ${(k-1)*x}`),`<b>y = ${k}x</b> and <b>y − x = ${(k-1)*x}</b>. Find <b>x</b>.`,x,[`${k}x − x = ${(k-1)*x}`,`${k-1}x = ${(k-1)*x}`],String(x),['si-sub']);}
]));

V('GR',mk([
 ()=>{const x=R(1,5),y=R(1,5);return O(G2(1,1,1,-1,x,y),`The lines <b>${eq(1,1,x+y)}</b> and <b>${eq(1,-1,x-y)}</b> are drawn. Read off the <b>x-coordinate</b> of where they cross.`,x,['Where the lines cross is the solution'],String(x),['si-graph']);},
 ()=>{const x=R(1,5),y=R(1,5);return O(G2(1,1,1,-1,x,y),`The lines <b>${eq(1,1,x+y)}</b> and <b>${eq(1,-1,x-y)}</b> are drawn. Read off the <b>y-coordinate</b> of where they cross.`,y,['Where the lines cross is the solution'],String(y),['si-graph']);},
 ()=>{const x=R(1,5),y=R(1,5);return O(G2(2,1,1,1,x,y),`The lines <b>${eq(2,1,2*x+y)}</b> and <b>${eq(1,1,x+y)}</b> are drawn. What is <b>x + y</b> at the crossing point?`,x+y,['Read the crossing point'],String(x+y),['si-graph']);},
 ()=>{const m=R(2,3),c=R(1,3),x=R(1,4),n=m*x+c-x;const ct=` + ${c}`;return O(FG.plane({x0:-1,x1:x+4,y0:-1,y1:m*x+c+4}).line(m,c,FGc.a).line(1,n,FGc.b).pt(x,m*x+c,'',FGc.r).svg(),`The lines <b>y = ${m}x${ct}</b> and <b>y = x ${n<0?'−':'+'} ${Math.abs(n)}</b> are drawn. What is the <b>x-coordinate</b> where they cross?`,x,[`${m}x + ${c} = x ${n<0?'−':'+'} ${Math.abs(n)}`],String(x),['si-graph']);},
 ()=>{const k=R(1,5),m=R(1,3),c=R(0,3);return O(FG.plane({x0:-1,x1:k+3,y0:-1,y1:m*k+c+3}).line(m,c,FGc.a).vline(k,FGc.b).svg(),`The lines <b>y = ${m}x + ${c}</b> and <b>x = ${k}</b> cross. What is the <b>y-coordinate</b> of the crossing point?`,m*k+c,[`y = ${m} × ${k} + ${c}`],String(m*k+c),['si-graph']);},
 ()=>{const m=R(2,3),c=R(1,3),d=R(c+2,c+5);return O(FG.plane({x0:-1,x1:5,y0:-1,y1:m*4+d+1}).line(m,c,FGc.a).line(m,d,FGc.b).svg(),`The lines <b>y = ${m}x + ${c}</b> and <b>y = ${m}x + ${d}</b> are drawn. How many <b>solutions</b> do the two equations have together?`,0,['The lines are parallel: they never cross'],'0',['si-graph','si-nature']);},
 ()=>{const x=R(1,4),y=R(1,5);return O(G2(1,1,1,-1,x,y),`The lines <b>${eq(1,1,x+y)}</b> and <b>${eq(1,-1,x-y)}</b> cross at the solution. What is <b>x − y</b> there?`,x-y,['Read the crossing point'],sg(x-y),['si-graph']);},
 ()=>{const x=R(1,4),y=R(2,6);return O(FG.plane({x0:-1,x1:x+4,y0:-1,y1:y+4}).vline(x,FGc.a).hline(y,FGc.b).svg(),`The lines <b>x = ${x}</b> and <b>y = ${y}</b> cross. What is <b>x × y</b> at the crossing point?`,x*y,[`(${x}, ${y})`],String(x*y),['si-graph']);},
 ()=>{const x=R(1,4),y=R(2,6);return O(FG.plane({x0:-1,x1:x+4,y0:-1,y1:y+4}).vline(x,FGc.a).hline(y,FGc.b).svg(),`The lines <b>x = ${x}</b> and <b>y = ${y}</b> cross. What is <b>x + y</b> at the crossing point?`,x+y,[`(${x}, ${y})`],String(x+y),['si-graph']);},
 ()=>{const x=R(1,5),y=R(1,5);return O(G2(2,1,1,1,x,y),`The lines <b>${eq(2,1,2*x+y)}</b> and <b>${eq(1,1,x+y)}</b> are drawn. Read off the <b>x-coordinate</b> of the crossing point.`,x,['Where the lines cross is the solution'],String(x),['si-graph']);},
 ()=>{const x=R(1,5),y=R(1,5);return O(G2(1,2,1,-1,x,y),`The lines <b>${eq(1,2,x+2*y)}</b> and <b>${eq(1,-1,x-y)}</b> are drawn. Read off the <b>y-coordinate</b> of the crossing point.`,y,['Where the lines cross is the solution'],String(y),['si-graph']);}
]));
V('CK',mk([
 ()=>{const x=R(1,6),y=R(1,6);return O(ex(pair(1,1,x+y,1,-1,x-y)),`Is <b>x = ${x}</b>, <b>y = ${y}</b> a solution of <b>${eq(1,1,x+y)}</b> and <b>${eq(1,-1,x-y)}</b>? Type 1 for yes, 0 for no.`,1,[`${x} + ${y} = ${x+y}`,`${x} − ${y} = ${x-y}`],'yes (1)',['si-check']);},
 ()=>{const x=R(2,6),y=R(2,6);return O(ex(pair(2,1,2*x+y,1,1,x+y)),`Is <b>x = ${x+1}</b>, <b>y = ${y}</b> a solution of <b>${eq(2,1,2*x+y)}</b> and <b>${eq(1,1,x+y)}</b>? Type 1 for yes, 0 for no.`,0,[`2 × ${x+1} + ${y} = ${2*x+2+y}, not ${2*x+y}`],'no (0)',['si-check']);},
 ()=>{const x=R(2,6),y=R(2,6);const s=R(0,1);return O(ex(pair(2,1,2*x+y,3,2,3*x+2*y)),`Is <b>x = ${x}</b>, <b>y = ${y+s}</b> a solution of <b>${eq(2,1,2*x+y)}</b> and <b>${eq(3,2,3*x+2*y)}</b>? Type 1 for yes, 0 for no.`,s?0:1,[`First: 2 × ${x} + ${y+s} = ${2*x+y+s}`],s?'no (0)':'yes (1)',['si-check']);},
 ()=>{const x=R(2,6),y=R(2,6);return O(ex(pair(1,1,x+y,1,-1,x-y)),`<b>x = ${x}</b>, <b>y = ${y}</b> solves <b>x + y = k</b> and <b>x − y = m</b>. Find <b>k + m</b>.`,2*x,[`k = ${x+y}`,`m = ${x-y}`],String(2*x),['si-check']);},
 ()=>{const x=R(2,5),y=R(2,5),a=R(2,4);return O(ex(`${a}x + y = k`),`<b>x = ${x}</b> and <b>y = ${y}</b> is a solution of <b>${a}x + y = k</b>. Find <b>k</b>.`,a*x+y,[`${a} × ${x} + ${y}`],String(a*x+y),['si-check']);},
 ()=>{const x=R(2,5),y=R(2,5);return O(ex(pair(3,1,3*x+y,1,-1,x-y)),`Is <b>x = ${x}</b>, <b>y = ${y}</b> a solution of <b>${eq(3,1,3*x+y)}</b> and <b>${eq(1,-1,x-y)}</b>? Type 1 for yes, 0 for no.`,1,[`3 × ${x} + ${y} = ${3*x+y}`,`${x} − ${y} = ${x-y}`],'yes (1)',['si-check']);},
 ()=>{const x=R(2,5),y=R(2,5);return O(ex(pair(1,1,x+y,2,1,2*x+y)),`<b>x = ${x}</b> and <b>y = ${y}</b>. Does this satisfy <b>${eq(1,1,x+y)}</b> but not <b>${eq(2,1,2*x+y+1)}</b>? Type 1 for yes, 0 for no.`,1,[`2 × ${x} + ${y} = ${2*x+y}, not ${2*x+y+1}`],'yes (1)',['si-check']);}
]));
V('NS',mk([
 ()=>{const m=R(2,3);return O(FG.plane({x0:-1,x1:5,y0:-1,y1:m*4+8}).line(m,1,FGc.a).line(m,5,FGc.b).svg(),`How many solutions do <b>y = ${m}x + 1</b> and <b>y = ${m}x + 5</b> have? Type 0, 1 or 2 (2 = more than one).`,0,['Parallel lines never meet'],'0',['si-nature']);},
 ()=>{const m=R(2,3);return O(FG.plane({x0:-1,x1:5,y0:-1,y1:9}).line(m,1,FGc.a).line(1,3,FGc.b).svg(),`How many solutions do <b>y = ${m}x + 1</b> and <b>y = x + 3</b> have? Type 0, 1 or 2 (2 = more than one).`,1,['Different gradients: they cross once'],'1',['si-nature']);},
 ()=>{const m=R(2,3),c=R(1,4);return O(ex(`y = ${m}x + ${c}<br>${2*m}x − 2y = −${2*c}`),`How many solutions do <b>y = ${m}x + ${c}</b> and <b>${2*m}x − 2y = −${2*c}</b> have? Type 0, 1 or 2 (2 = infinitely many).`,2,['Divide the second by −2: y = '+m+'x + '+c,'They are the same line'],'2',['si-nature']);},
 ()=>{const k=R(1,4);return O(ex(`x + y = ${k}<br>2x + 2y = ${2*k+1}`),`How many solutions do <b>x + y = ${k}</b> and <b>2x + 2y = ${2*k+1}</b> have? Type 0, 1 or 2 (2 = more than one).`,0,[`Doubling the first gives 2x + 2y = ${2*k}, not ${2*k+1}`,'So they are parallel'],'0',['si-nature']);},
 ()=>{const m=R(2,5);return O(ex(`gradient ${m} and ${m}`),`Two lines both have gradient <b>${m}</b> and different y-intercepts. How many solutions do their equations have together?`,0,['Parallel'],'0',['si-nature']);},
 ()=>{const m=R(2,4),c=R(1,4);return O(FG.plane({x0:-1,x1:5,y0:-1,y1:m*4+c+4}).line(m,c,FGc.a).line(-m,c+m*4,FGc.b).svg(),`How many solutions do <b>y = ${m}x + ${c}</b> and <b>y = −${m}x + ${c+4*m}</b> have? Type 0, 1 or 2 (2 = more than one).`,1,['Different gradients: they cross once'],'1',['si-nature']);}
]));
V('WD',mk([
 ()=>{const a=R(2,5),c=R(2,6),x=R(2,6),y=R(2,6);return O(big('🛒'),`<b>${a}</b> apples and <b>${c}</b> pears cost <b>£${a*x+c*y}</b>. <b>${a}</b> apples and <b>${c+1}</b> pears cost <b>£${a*x+(c+1)*y}</b>. How much is one pear (in £)?`,y,['Subtract the two bills'],'£'+y,['si-word']);},
 ()=>{const x=R(3,9),y=R(2,6);return O(big('🎟️'),`Adult ticket <b>a</b> and child ticket <b>c</b>: <b>a + c = ${x+y}</b> and <b>a − c = ${x-y}</b>. Find the adult ticket price <b>a</b> (in £).`,x,['Add the equations'],'£'+x,['si-word']);},
 ()=>{const x=R(2,6),y=R(2,6);return O(big('✏️'),`<b>2</b> pens and <b>1</b> pencil cost <b>£${2*x+y}</b>. <b>1</b> pen and <b>1</b> pencil cost <b>£${x+y}</b>. How much is one pen (in £)?`,x,['Subtract the two bills'],'£'+x,['si-word']);},
 ()=>{const x=R(3,9),y=R(1,5);return O(big('🔢'),`Two numbers add up to <b>${x+y}</b> and differ by <b>${x-y}</b>. What is the <b>larger</b> number?`,x,[`(${x+y} + ${x-y}) ÷ 2`],String(x),['si-word']);},
 ()=>{const x=R(2,5),y=R(2,5);return O(big('🪙'),`<b>${x}</b> 50p coins and <b>${y}</b> 20p coins are worth <b>${50*x+20*y}p</b>. There are <b>${x+y}</b> coins in total. How many 50p coins are there?`,x,[`x + y = ${x+y}`,`50x + 20y = ${50*x+20*y}`,'Multiply the first by 20 and subtract'],String(x),['si-word','si-elim']);},
 ()=>{const c=R(5,10),d=R(2,4);return O(big('👩‍👧'),`The ages of a mother and her daughter add to <b>${5*c+d}</b>. The mother is <b>${3*c+d}</b> years older than the daughter. How old is the <b>daughter</b>?`,c,[`m + d = ${5*c+d}`,`m − d = ${3*c+d}`,`d = (${5*c+d} − ${3*c+d}) ÷ 2`],String(c),['si-word']);},
 ()=>{const w=R(3,8),l=R(w+1,12);return O(FG.free(240,130).poly([[30,30],[200,30],[200,100],[30,100]]).text(115,12,'l',FGc.k,'middle',14).text(214,66,'w',FGc.k,'start',14).svg(),`A rectangle has perimeter <b>${2*(l+w)} cm</b>. Its length is <b>${l-w} cm</b> more than its width. Find the <b>length</b> (cm).`,l,[`2l + 2w = ${2*(l+w)}`,`l − w = ${l-w}`,`l + w = ${l+w}`],String(l),['si-word']);},
 ()=>{const a=R(2,5),b=R(3,8),x=R(2,6),y=R(2,6);return O(big('🚌'),`<b>${a}</b> adults and <b>${b}</b> children pay <b>£${a*x+b*y}</b>. <b>${a}</b> adults and <b>${b+2}</b> children pay <b>£${a*x+(b+2)*y}</b>. How much is a child ticket (£)?`,y,['Subtract: 2 children cost the difference'],'£'+y,['si-word']);},
 ()=>{const x=R(3,8),y=R(2,6);return O(big('📏'),`Two rods: the longer is <b>${x-y}</b> cm longer than the shorter. Together they measure <b>${x+y}</b> cm. How long is the <b>shorter</b> rod (cm)?`,y,[`(${x+y} − ${x-y}) ÷ 2`],String(y),['si-word']);},
 ()=>{const x=R(2,6),y=R(2,6);return O(big('🛒'),`<b>3</b> notebooks and <b>2</b> pens cost <b>£${3*x+2*y}</b>. <b>2</b> notebooks and <b>3</b> pens cost <b>£${2*x+3*y}</b>. How much do <b>1 notebook and 1 pen</b> cost together (£)?`,x+y,['Add the bills: 5 of each cost £'+(5*x+5*y)],'£'+(x+y),['si-word']);},
 ()=>{const y=R(3,9);return O(big('🔢'),`Two numbers add up to <b>${3*y}</b>. One is <b>double</b> the other. What is the <b>smaller</b> number?`,y,[`y + 2y = ${3*y}`],String(y),['si-word','si-sub']);},
 ()=>{const x=R(3,8),y=R(2,6);return O(big('🎬'),`<b>2</b> adults and <b>3</b> children cost <b>£${2*x+3*y}</b>. <b>1</b> adult and <b>3</b> children cost <b>£${x+3*y}</b>. How much is one <b>adult</b> ticket (£)?`,x,['Subtract the two bills'],'£'+x,['si-word','si-elim']);},
 ()=>{const d=R(1,6)*10;return O(FG.rays([0,70,180],['x','y',null]),`Two angles on a straight line differ by <b>${d}°</b>: <b>x + y = 180</b> and <b>x − y = ${d}</b>. Find the larger angle <b>x</b> (°).`,(180+d)/2,[`2x = ${180+d}`],String((180+d)/2),['si-word','si-elim']);},
 ()=>{const p=R(2,6),q=R(2,6);return O(big('🛒'),`<b>4</b> pencils and <b>3</b> pens cost <b>£${4*p+3*q}</b>. <b>4</b> pencils and <b>1</b> pen cost <b>£${4*p+q}</b>. How much is one <b>pen</b> (£)?`,q,['Subtract: 2 pens cost the difference'],'£'+q,['si-word','si-elim']);}
]));
V('QL',mk([
 ()=>{const p=R(1,3),q=R(p+1,5);return O((()=>{const f=FG.plane({x0:-1,x1:q+2,y0:-2,y1:q*q+2});f.curve(x=>x*x).line(p+q,-p*q,FGc.b);return f.svg();})(),`The line <b>y = ${p+q}x − ${p*q}</b> meets <b>y = x<sup>2</sup></b>. What is the <b>larger x</b>?`,q,[`x² = ${p+q}x − ${p*q}`,`x² − ${p+q}x + ${p*q} = 0`,`(x − ${p})(x − ${q}) = 0`],String(q),['si-quad']);},
 ()=>{const p=R(1,3),q=R(p+1,5);return O((()=>{const f=FG.plane({x0:-1,x1:q+2,y0:-2,y1:q*q+2});f.curve(x=>x*x).line(p+q,-p*q,FGc.b);return f.svg();})(),`The line <b>y = ${p+q}x − ${p*q}</b> meets <b>y = x<sup>2</sup></b> at two points. Find the <b>larger y</b>.`,q*q,[`The larger x is ${q}`,`y = ${q}²`],String(q*q),['si-quad']);},
 ()=>{const k=R(2,5);return O((()=>{const f=FG.plane({x0:-k-1,x1:k+1,y0:-1,y1:k*k+2});f.curve(x=>x*x).hline(k*k,FGc.b);return f.svg();})(),`<b>y = x<sup>2</sup></b> and <b>y = ${k*k}</b>. What is the <b>positive</b> x at the crossing?`,k,[`x² = ${k*k}`],String(k),['si-quad']);},
 ()=>{const r=R(2,5);return O((()=>{const f=FG.plane({x0:-r*2,x1:r*2,y0:-r*2,y1:r*2,tick:2});f.curve(x=>x*x/r).line(1,0,FGc.b);return f.svg();})(),`<b>y = x<sup>2</sup> ÷ ${r}</b> and <b>y = x</b> cross at the origin and at one other point. What is the <b>other x</b>?`,r,[`x² ÷ ${r} = x`,`x = ${r}`],String(r),['si-quad']);},
 ()=>{const t=pick([[3,4,5],[6,8,10],[5,12,13]]);return O((()=>{const f=FG.plane({x0:-t[2]-1,x1:t[2]+1,y0:-t[2]-1,y1:t[2]+1,tick:Math.ceil(t[2]/6)});f.circle(0,0,t[2],FGc.a).vline(t[0],FGc.b);return f.svg();})(),`The line <b>x = ${t[0]}</b> meets the circle <b>x<sup>2</sup> + y<sup>2</sup> = ${t[2]**2}</b>. What is the <b>positive y</b>?`,t[1],[`${t[0]}² + y² = ${t[2]**2}`,`y² = ${t[1]**2}`],String(t[1]),['si-quad']);},
 ()=>{const t=pick([[3,4,5],[6,8,10]]);return O((()=>{const f=FG.plane({x0:-t[2]-1,x1:t[2]+1,y0:-t[2]-1,y1:t[2]+1,tick:Math.ceil(t[2]/6)});f.circle(0,0,t[2],FGc.a).hline(t[1],FGc.b);return f.svg();})(),`The line <b>y = ${t[1]}</b> meets the circle <b>x<sup>2</sup> + y<sup>2</sup> = ${t[2]**2}</b>. How <b>far apart</b> are the two crossing points?`,2*t[0],[`x² = ${t[2]**2} − ${t[1]**2} = ${t[0]**2}`,`x = ±${t[0]}`],String(2*t[0]),['si-quad']);},
 ()=>{const x=R(1,4);return O(ex(`y = x²<br>y = ${2*x}x − ${x*x}`),`<b>y = x<sup>2</sup></b> and <b>y = ${2*x}x − ${x*x}</b> touch at <b>one</b> point. Find its <b>x</b>.`,x,[`x² − ${2*x}x + ${x*x} = 0`,`(x − ${x})² = 0`],String(x),['si-quad']);},
 ()=>{const p=R(1,3),q=R(p+1,5);return O(ex(`y = x²<br>y = ${p+q}x − ${p*q}`),`<b>y = x<sup>2</sup></b> and <b>y = ${p+q}x − ${p*q}</b>. Find the <b>sum</b> of the two x-values where they cross.`,p+q,['The solutions are '+p+' and '+q],String(p+q),['si-quad']);},
 ()=>{const k=R(1,4);return O((()=>{const f=FG.plane({x0:-k-3,x1:k+3,y0:-2,y1:(k+3)*(k+3)+1});f.curve(x=>x*x).line(0,k*k,FGc.b);return f.svg();})(),`<b>y = x<sup>2</sup></b> and <b>y = ${k*k}</b> cross at two points. What is the <b>negative</b> x?`,-k,[`x² = ${k*k}`],sg(-k),['si-quad']);},
 ()=>{const p=R(1,3),q=R(p+1,4);return O(ex(`y = x²<br>y = ${p+q}x − ${p*q}`),`<b>y = x<sup>2</sup></b> and <b>y = ${p+q}x − ${p*q}</b>. Find the <b>product</b> of the two x-values where they cross.`,p*q,[`The solutions are ${p} and ${q}`],String(p*q),['si-quad']);}
]));
V('PT',mk([
 ()=>{const t=R(3,8);return O(FG.plane({x0:-1,x1:t+2,y0:-1,y1:t+2}).region([[1,1,t],[-1,0,0],[0,-1,0]],'#74c0fc').line(-1,t,FGc.a).svg(),`The line <b>x + y = ${t}</b> and the two axes make a right-angled triangle. What is its <b>area</b>?`,t*t/2,[`Base ${t}, height ${t}`,`½ × ${t} × ${t}`],String(t*t/2),['si-graph']);},
 ()=>{const a=R(1,4),b=R(1,4);return O(FG.plane({x0:-1,x1:a+4,y0:-1,y1:b+4}).vline(a,FGc.a).hline(b,FGc.b).svg(),`The lines <b>x = ${a}</b> and <b>y = ${b}</b> and the axes make a rectangle. What is its <b>area</b>?`,a*b,[`${a} × ${b}`],String(a*b),['si-graph']);},
 ()=>{const b=R(2,4),c=b*R(2,5);return O(FG.plane({x0:-1,x1:c/1+1,y0:-1,y1:c/b+2}).line(-1/b,c/b,FGc.a).pt(0,c/b,'',FGc.r).svg(),`The line <b>x + ${b}y = ${c}</b> crosses the <b>y-axis</b>. What is the y-value there?`,c/b,['Put x = 0',`${b}y = ${c}`],String(c/b),['si-graph']);},
 ()=>{const x=R(1,4),y=R(1,4);return O(G2(1,1,1,-1,x,y),`The lines <b>${eq(1,1,x+y)}</b> and <b>${eq(1,-1,x-y)}</b> cross. What is <b>x + y</b> + <b>x − y</b>?`,2*x,[`${x+y} + ${x-y}`],String(2*x),['si-graph','si-elim']);},
 ()=>{const a=R(2,5),b=R(2,5);return O(FG.plane({x0:-1,x1:a+3,y0:-1,y1:b+3}).vline(a,FGc.a).hline(b,FGc.b).svg(),`The lines <b>x = ${a}</b>, <b>y = ${b}</b> and the two axes make a rectangle. What is its <b>perimeter</b>?`,2*(a+b),[`2 × (${a} + ${b})`],String(2*(a+b)),['si-graph']);},
 ()=>{const t=R(3,8);return O(FG.plane({x0:-1,x1:t+2,y0:-1,y1:t+2}).line(-1,t,FGc.a).pt(t,0,'',FGc.r).pt(0,t,'',FGc.r).svg(),`The line <b>x + y = ${t}</b> crosses the x-axis and the y-axis. How <b>far apart</b> are the two crossing points if each is ${t} from the origin? Give the answer as the sum of the two distances from the origin.`,2*t,[`${t} + ${t}`],String(2*t),['si-graph']);}
]));
V('IV',mk([
 ()=>{const x=R(2,6),y=R(2,6);return O(ex(`x + y = c<br>x − y = d`),`<b>x = ${x}</b> and <b>y = ${y}</b> solve <b>x + y = c</b> and <b>x − y = d</b>. Find <b>c + d</b>.`,2*x,[`c = ${x+y}`,`d = ${x-y}`],String(2*x),['si-check']);},
 ()=>{const x=R(2,6),y=R(2,6),a=R(2,4);return O(ex(`${a}x + y = c`),`<b>x = ${x}</b>, <b>y = ${y}</b> solves <b>${a}x + y = c</b>. Find <b>c</b>.`,a*x+y,[`${a} × ${x} + ${y}`],String(a*x+y),['si-check']);},
 ()=>{const x=R(2,5),y=R(2,5),k=R(2,4);return O(ex(`x + ky = ${x+k*y}`),`<b>x = ${x}</b>, <b>y = ${y}</b> solves <b>x + ky = ${x+k*y}</b>. Find <b>k</b>.`,k,[`${x} + ${y}k = ${x+k*y}`],String(k),['si-check']);},
 ()=>{const x=R(2,5),y=R(1,5),k=R(2,4);return O(ex(`${k}x − y = ${k*x-y}`),`<b>x = ${x}</b>, <b>y = ${y}</b> solves <b>kx − y = ${k*x-y}</b>. Find <b>k</b>.`,k,[`${x}k − ${y} = ${k*x-y}`,`${x}k = ${k*x}`],String(k),['si-check']);},
 ()=>{const x=R(2,5),y=R(2,5),k=R(2,4);return O(ex(`x + ${k}y = c`),`<b>x = ${x}</b> and <b>y = ${y}</b> solves <b>x + ${k}y = c</b>. Find <b>c</b>.`,x+k*y,[`${x} + ${k} × ${y}`],String(x+k*y),['si-check']);}
]));
V('SY',mk([
 ()=>{const x=R(3,9),y=R(1,x-1);return O(ex(`x + y = ${x+y}<br>x − y = ${x-y}`),`<b>x + y = ${x+y}</b> and <b>x − y = ${x-y}</b>. Find <b>xy</b>.`,x*y,[`x = ${x}, y = ${y}`],String(x*y),['si-elim']);},
 ()=>{const x=R(3,9),y=R(1,x-1);return O(ex(`x + y = ${x+y}<br>x − y = ${x-y}`),`<b>x + y = ${x+y}</b> and <b>x − y = ${x-y}</b>. Find <b>x<sup>2</sup> − y<sup>2</sup></b> without finding x and y first.`,(x+y)*(x-y),['Difference of two squares',`(x + y)(x − y) = ${x+y} × ${x-y}`],String((x+y)*(x-y)),['si-elim']);},
 ()=>{const x=R(3,9),y=R(1,x-1);return O(ex(`x + y = ${x+y}<br>x − y = ${x-y}`),`<b>x + y = ${x+y}</b> and <b>x − y = ${x-y}</b>. Find <b>2x</b>.`,2*x,['Add the equations'],String(2*x),['si-elim']);}
]));
V('CN',mk([
 ()=>{const m=R(2,4),c=R(1,5);return O(ex(`y = ${m}x + ${c}<br>y = kx + ${c+3}`),`<b>y = ${m}x + ${c}</b> and <b>y = kx + ${c+3}</b> have <b>no</b> solutions. Find <b>k</b>.`,m,['Parallel lines have the same gradient'],String(m),['si-nature']);},
 ()=>{const a=R(2,4);return O(ex(`x + y = 5<br>${a}x + ky = 12`),`<b>x + y = 5</b> and <b>${a}x + ky = 12</b> have no solution. Find <b>k</b>. (Hint: make them parallel: k = ${a}.)`,a,['Parallel means the same ratio of coefficients'],String(a),['si-nature']);},
 ()=>{const m=R(2,5);return O(ex(`y = ${m}x + 1<br>y = kx + 1`),`<b>y = ${m}x + 1</b> and <b>y = kx + 1</b> are the same line. Find <b>k</b>.`,m,['Same gradient and intercept'],String(m),['si-nature']);},
 ()=>{const m=R(2,5);return O(ex(`y = ${m}x − 1<br>y = kx + 4`),`<b>y = ${m}x − 1</b> and <b>y = kx + 4</b> never meet. Find <b>k</b>.`,m,['Parallel: same gradient'],String(m),['si-nature']);}
]));
const MIXES={S1:['EL','SB','CK','SY'],S2:['GR','NS','WD','IV','CN'],S3:['QL','WD','EL','PT','SB']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});

const SK=[
 ['Solving from graphs','GR',[2,2,3,3,2,4,3,2,2,2,3]],['Checking solutions','CK',[2,3,3,3,2,2,3]],['Elimination: adding and subtracting','EL',[3,3,4,4,5,5,5,5,5,6,5,6,6,6,3,3,4,4,6,6,5,6]],
 ['Substitution','SB',[3,3,4,4,4,4,3,4,4,4,4]],['Forming from words','WD',[4,3,3,4,5,5,5,5,4,5,4,4,4,4]],['Finding unknown coefficients','IV',[3,3,4,5,3]],
 ['Symmetric tricks','SY',[4,5,3]],['How many solutions?','NS',[4,4,5,4,3,4]],['Lines and shapes on a graph','PT',[4,3,4,4,4,4]],
 ['Parallel and identical lines','CN',[6,7,6,6]],['Linear and quadratic or circle','QL',[7,7,6,8,8,8,7,7,6,7]],
 ['Basic systems boss mix','S1',null,5],['Graphs and words boss mix','S2',null,6],['Higher simultaneous boss mix','S3',null,8]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds.length+' vs '+VN[k]);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__si={QT,POOL,ENT,VN};

REG.push({id:'simult',name:'Simultaneous Showdown',emoji:'⚔️',color:'#0b7285',cat:'Algebra',qmeta,
 desc:'GCSE simultaneous equations: read solutions from graphs, eliminate, substitute, form equations from words, spot parallel lines and identical lines, and solve a line with a curve or a circle. Many questions show the graph. Every question is easy, medium or hard.',
 skills:['solving from graphs','elimination','substitution','word problems','number of solutions','linear and quadratic systems'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'Read the question, tap the box and use the calculator pad to work it out, then press ✓. Use the − key for negative answers. Wrong? Keep trying: after three tries you get a hint.',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M15 65L105 15M15 20L105 62"/><circle cx="60" cy="40" r="6" fill="#fff"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Showdown won!'});}});
})();
