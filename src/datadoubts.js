/* ---------- Data Doubts: types of data, misleading graphs, conditional probability, fair or biased ----------
   Answers are numbers typed on the calculator pad. Game id: datadoubts. */
(function(){
const TAG={'dd-types':['types of data','數據類型'],'dd-mislead':['misleading graphs and statistics','誤導性圖表'],'dd-cond':['conditional probability','條件概率'],'dd-fair':['fair or biased','公平與偏差']};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'statistics',en:TAG[k][0],zh:TAG[k][1]};});
const r6=x=>Math.round(x*1e6)/1e6;
const int=g=>{let r;for(let i=0;i<400;i++){r=g();if(r)return r;}return g()||{};};
const X=(steps,res)=>steps.join('<br>')+'<br><b>Answer: '+res+'</b>';
const O=(vis,q,ans,steps,res,t,dp)=>{const r={vis,q,ans:r6(ans),ex:X(steps,res),t};if(dp!=null){r.dp=dp;r.ans=+(+ans).toFixed(dp);}return r;};
const sg=n=>n<0?'−'+(-n):String(n);
const SIGN='<br><small>(it may be negative: use the − key)</small>';
const ex=s=>`<div class="ch-big nn-ex">${s}</div>`;
const C=FG.C;
const TRI=[[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[4,3,5],[12,5,13],[7,24,25]];
const trip=()=>TRI[R(0,TRI.length-1)];
const rp=R;
const QT={},VN={},DS={};
const att=(r)=>r;
const defV=(id,arr)=>{DS[id]=arr.map(a=>a[0]);const g=arr.map(a=>()=>int(a[1]));VN[id]=g.length;QT[id]=()=>{const i=R(0,g.length-1),r=g[i]();r.v=id+'.'+i;return att(r,id,i);};g.forEach((f,i)=>{QT[id+'~'+i]=()=>{const r=f();r.v=id+'.'+i;return att(r,id,i);};});};

const rd=(x,k)=>Math.round(x*Math.pow(10,k))/Math.pow(10,k);
const bars=(vals,labs,o)=>{o=o||{};const st=o.start||0,top=o.top,step=o.step,f=FG.free(300,200),y0=38,H=135,n=vals.length,w=Math.min(46,200/n),gap=(240-w*n)/(n+1);
 f.seg(46,y0,46,y0+H+8,'#343a40',false,2);f.seg(46,y0,290,y0,'#343a40',false,2);
 for(let t=st;t<=top+1e-9;t+=step){const y=y0+(t-st)/(top-st)*H;f.seg(42,y,46,y,'#343a40');f.seg(46,y,290,y,'#e9ecef');f.text(38,y-4,String(rd(t,2)),'#495057','end',11);}
 vals.forEach((v,i)=>{const x=46+gap+i*(w+gap),h=(v-st)/(top-st)*H;f.poly([[x,y0],[x+w,y0],[x+w,y0+h],[x,y0+h]],'#74c0fc','#1971c2');f.text(x+w/2,y0-17,labs[i],'#495057','middle',11);});
 if(o.title)f.text(170,y0+H+20,o.title,'#343a40','middle',12);return f.svg();};
const tb=(head,rows)=>`<table style="margin:4px auto;border-collapse:collapse;font-size:14px"><tr>${head.map(h=>`<th style="border:1px solid #adb5bd;padding:3px 9px;background:#f1f3f5">${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((c,i)=>`<td style="border:1px solid #adb5bd;padding:3px 9px${i?'':';font-weight:700'}">${c}</td>`).join('')}</tr>`).join('')}</table>`;
const CAT=['eye colour','favourite sport','type of pet','make of car','hair colour','favourite food','colour of a T-shirt','country of birth','favourite subject','type of bus route'];
const DIS=['shoe size','number of goals in a match','number of brothers and sisters','number of students in a class','number of cars in a street','number of coins in a purse','score on a dice','number of pages in a book','number of eggs in a box','number of text messages sent'];
const CON=['height of a plant','mass of a bag of flour','time to run 100 m','length of a leaf','temperature of a room','volume of water in a jug','distance of a journey','exact age of a person','area of a field','speed of a car'];
const TY=[];
const T1=['it-x'].length&&['dd-types'];
const pools=[[CAT,1,'qualitative'],[DIS,2,'discrete'],[CON,3,'continuous']];
pools.forEach(([P,code,nm],pi)=>{
 TY.push([1+pi,()=>{const it=pick(P);return O('',`Is the data <b>${it}</b> qualitative, discrete or continuous? Type 1 for qualitative, 2 for discrete, 3 for continuous.`,code,[`${it} is ${nm} data`],`${code}`,T1);}]);
 TY.push([2+pi,()=>{const it=pick(P);return O('',`Is <b>${it}</b> numerical (type 1) or in categories (type 2)?`,pi===0?2:1,[pi===0?`It is put into categories`:`It is a number`],`${pi===0?2:1}`,T1);}]);
});
[[DIS,1,'discrete'],[CON,2,'continuous']].forEach(([P,code,nm],pi)=>TY.push([3+pi,()=>{const it=pick(P);return O('',`Numerical data can be discrete (counted, whole values) or continuous (measured). Is <b>${it}</b> discrete (type 1) or continuous (type 2)?`,code,[`${it} is ${nm}`],`${code}`,T1);}]));
const SC=[['you measure the heights of everyone in your class',1],['you read the population figures on a government website',2],['you ask every student in your year what bus they take',1],['you use rainfall figures published by the Met Office',2],['you time your friends running a race',1],['you copy exam results from a newspaper table',2]];
[0,1,2].forEach(i=>TY.push([2+i,()=>{const s=SC[R(0,SC.length-1)];return O('',`<b>Primary data</b> is collected yourself; <b>secondary data</b> comes from somewhere else. Here ${s[0]}. Type 1 for primary, 2 for secondary.`,s[1],[s[1]===1?'You collect it yourself':'Someone else collected it'],`${s[1]}`,T1);}]));
[[10,'150 ≤ h < 160','160 ≤ h < 170'],[5,'20 ≤ m < 25','25 ≤ m < 30'],[2,'10 ≤ t < 12','12 ≤ t < 14']].forEach(([w,a,b],i)=>TY.push([3+i,()=>{const lo=+a.split(' ')[0],v=lo+w*R(0,1)*0+ (R(0,1)?w:0);const x=v;return O('',`Continuous data is grouped into classes. Which class does the value <b>${x}</b> go in: <b>${a}</b> (type 1) or <b>${b}</b> (type 2)?`,x===lo?1:2,[`${a} includes ${lo} but not ${lo+w}`],`${x===lo?1:2}`,T1);}]));
const FT=()=>{const vals=[1,2,3,4,5].slice(0,R(4,5)),fr=vals.map(()=>R(2,12));return[vals,fr];};
[['How many people were asked in total?',(v,f)=>f.reduce((a,b)=>a+b,0),'Add the frequencies'],['What is the <b>mode</b> (the value with the highest frequency)?',(v,f)=>v[f.indexOf(Math.max(...f))],'The tallest frequency'],['How many people scored <b>more than 2</b>?',(v,f)=>v.reduce((s,x,i)=>x>2?s+f[i]:s,0),'Add the frequencies for values above 2'],['What is the <b>range</b> of the values?',(v,f)=>v[v.length-1]-v[0],'Biggest value minus smallest'],['How many <b>more</b> people chose the most common value than the least common?',(v,f)=>Math.max(...f)-Math.min(...f),'Biggest frequency minus smallest'],['What is the total of <b>value × frequency</b> (the sum of all the scores)?',(v,f)=>v.reduce((s,x,i)=>s+x*f[i],0),'Multiply each pair, then add']].forEach(([q,fn,h],i)=>TY.push([2+(i>2?1:0)+(i>4?1:0),()=>{const[v,f]=FT();if(i===1&&f.filter(x=>x===Math.max(...f)).length>1)return null;if(i===4&&Math.max(...f)===Math.min(...f))return null;return O(tb(['Score','Frequency'],v.map((x,j)=>[x,f[j]])),q,fn(v,f),[h],`${fn(v,f)}`,T1);}]));
const MG=[];const TM=['dd-mislead'];
[[40,3],[50,5],[100,4],[20,2]].forEach(([S0,k],i)=>{
 MG.push([3+(i>1?1:0),()=>{const S=R(1,3)*S0/2*2,A=S+R(1,3)*10,B=A+R(2,4)*10,top=B+20,step=10;const lab=['A','B'];return O(bars([A,B],lab,{start:S,top:Math.ceil(top/10)*10,step:10}),`The vertical axis starts at <b>${S}</b>, not 0. Bar A is ${A} and bar B is ${B}. How many times taller does bar B <b>look</b> than bar A? Give your answer to 1 d.p.`,rd((B-S)/(A-S),1),[`Heights drawn: ${A-S} and ${B-S}`,`${B-S} ÷ ${A-S}`],`${rd((B-S)/(A-S),1)}`,TM,1);}]);
 MG.push([2+(i>1?1:0),()=>{const S=R(2,4)*10,A=S+R(1,3)*10,B=A+R(2,4)*10;return O(bars([A,B],['A','B'],{start:S,top:Math.ceil((B+20)/10)*10,step:10}),`The axis starts at ${S}. Bar A is ${A} and bar B is ${B}. How many times <b>bigger</b> is B than A really? Give your answer to 2 d.p.`,rd(B/A,2),[`${B} ÷ ${A}`],`${rd(B/A,2)}`,TM,2);}]);
});
[0,1,2].forEach(i=>MG.push([1+i,()=>{const S=R(2,6)*10;return O(bars([S+10,S+25,S+15],['A','B','C'],{start:S,top:S+30,step:10}),`This bar chart's axis starts at <b>${S}</b>. To show the bars fairly, what value should the axis start at?`,0,[`A fair bar chart starts at 0`],`0`,TM);}]));
[2,3,1.5].forEach((k,i)=>MG.push([4+(i>1?1:0),()=>{return O('',`A pictogram shows a value that has doubled by making the picture ${k} times as tall and ${k} times as wide. By what factor has the <b>area</b> of the picture grown?`,k*k,[`Area scales with ${k} × ${k}`],`${k*k}`,TM);}]));
[0,1,2].forEach(i=>MG.push([3+i,()=>{const a=R(3,5)*10,b=R(2,4)*10,c=R(2,4)*10+5;const tot=a+b+c;return O('',`A pie chart gives the percentages <b>${a}%, ${b}%</b> and <b>${c}%</b> for three groups. By how many percentage points do they go over 100%? (Type 0 if they are exactly 100%.)`,tot-100,[`${a} + ${b} + ${c} = ${tot}`],`${tot-100}`,TM);}]));
[0,1,2].forEach(i=>MG.push([4+(i>1?1:0),()=>{const a=R(10,20)*10,inc=R(2,9);const b=a+inc;return O('',`A line graph with a squashed axis makes a rise look huge. Sales went from ${a} to ${b}. What is the real percentage increase to 1 d.p.?`,rd(inc/a*100,1),[`Increase ${inc}`,`${inc} ÷ ${a} × 100`],`${rd(inc/a*100,1)}`,TM,1);}]));
[0,1,2,3].forEach(i=>MG.push([3+(i>1?1:0),()=>{const w=R(15,25)*100,boss=w*R(6,10),n=R(4,6);const tot=w*n+boss,mean=rd(tot/(n+1),0);return O('',`${n} workers earn £${w} each and their boss earns £${boss}. A advert claims "average pay: £${mean}". Work out the <b>median</b> pay in £. (It shows why the mean can mislead.)`,w,[`The middle value of the ${n+1} salaries is £${w}`,`The mean (£${mean}) is pulled up by the boss`],`${w}`,TM);}]));
const SB=[['asking 50 people leaving a gym whether they exercise',1],['asking 100 people at a football match if they like football',1],['asking only your friends which band is best',1],['choosing 50 names at random from the whole school register',2],['picking 100 voters at random from the electoral roll',2],['asking every 10th person on a full list of customers',2]];
[0,1,2].forEach(i=>MG.push([2+i,()=>{const s=SB[R(0,3)];return O('',`A survey is run by ${s[0]}. Is the sample likely to be biased? Type 1 for yes, 2 for no.`,s[1],[s[1]===1?`The people asked are not a fair cross-section`:`A random sample is fair`],`${s[1]}`,TM);}]));
MG.push([4,()=>{const a=R(2,5),n=R(6,9);return O('',`"${a} out of ${a+1}" people prefer a brand, but only ${a+1} people were asked. What is the percentage preferring the brand to the nearest whole number?`,rd(a/(a+1)*100,0),[`${a} ÷ ${a+1} × 100`],`${rd(a/(a+1)*100,0)}`,TM,0);}]);
MG.push([5,()=>{const A=R(3,6)*10,B=A+R(1,3)*5;return O(bars([A,B],['2023','2024'],{start:A-5,top:B+5,step:5}),`Sales were ${A} in 2023 and ${B} in 2024 but the axis starts at ${A-5}. What is the real percentage increase to 1 d.p.?`,rd((B-A)/A*100,1),[`${B-A} ÷ ${A} × 100`],`${rd((B-A)/A*100,1)}`,TM,1);}]);
const CPC=[['A club has members who play football or hockey.',['Boys','Girls'],['Football','Hockey']],['Students go to school by bus or on foot.',['Year 10','Year 11'],['Bus','Walk']],['People choose tea or coffee.',['Adults','Children'],['Tea','Coffee']],['Pupils study French or Spanish.',['Girls','Boys'],['French','Spanish']],['Fans of two bands were surveyed.',['Under 30','30 or over'],['Band X','Band Y']]];
const CP=[];const TC=['dd-cond'];
const mkT=()=>{const a=R(8,30),b=R(8,30),c=R(8,30),d=R(8,30);return{a,b,c,d,r1:a+b,r2:c+d,c1:a+c,c2:b+d,n:a+b+c+d};};
CPC.forEach((C,ci)=>{
 const tbl=t=>tb(['',C[2][0],C[2][1],'Total'],[[C[1][0],t.a,t.b,t.r1],[C[1][1],t.c,t.d,t.r2],['Total',t.c1,t.c2,t.n]]);
 CP.push([2,()=>{const t=mkT();return O(tbl(t),`${C[0]} How many of the <b>${C[1][0]}</b> chose <b>${C[2][0]}</b>?`,t.a,[`Read the ${C[1][0]} row and ${C[2][0]} column`],`${t.a}`,TC);}]);
 CP.push([3,()=>{const t=mkT();return O(tbl(t),`One person is picked at random. What is the probability they chose <b>${C[2][0]}</b>? Give a decimal to 2 d.p.`,rd(t.c1/t.n,2),[`${t.c1} ÷ ${t.n}`],`${rd(t.c1/t.n,2)}`,TC,2);}]);
 CP.push([5,()=>{const t=mkT();return O(tbl(t),`One of the <b>${C[1][0]}</b> is picked at random. What is the probability they chose <b>${C[2][0]}</b>? Give a decimal to 2 d.p.`,rd(t.a/t.r1,2),[`Only look at the ${C[1][0]} row: ${t.r1} people`,`${t.a} ÷ ${t.r1}`],`${rd(t.a/t.r1,2)}`,TC,2);}]);
 CP.push([6,()=>{const t=mkT();return O(tbl(t),`One person who chose <b>${C[2][0]}</b> is picked at random. What is the probability they are one of the <b>${C[1][0]}</b>? Give a decimal to 2 d.p.`,rd(t.a/t.c1,2),[`Only look at the ${C[2][0]} column: ${t.c1} people`,`${t.a} ÷ ${t.c1}`],`${rd(t.a/t.c1,2)}`,TC,2);}]);
 CP.push([6,()=>{const t=mkT();return O(tbl(t),`One of the <b>${C[1][1]}</b> is picked at random. What is the probability they did <b>not</b> choose <b>${C[2][0]}</b>? Give a decimal to 2 d.p.`,rd(t.d/t.r2,2),[`${t.d} chose ${C[2][1]} out of ${t.r2}`],`${rd(t.d/t.r2,2)}`,TC,2);}]);
});
[[5,3],[6,4],[7,3],[4,5],[8,2],[6,6]].forEach(([r,b],i)=>CP.push([5+(i>2?1:0),()=>{const rr=r+R(0,2);return O('',`A bag has ${rr} red and ${b} blue counters. One red counter is taken out and <b>not</b> replaced. What is the probability that the next counter is red? Give a decimal to 2 d.p.`,rd((rr-1)/(rr+b-1),2),[`${rr-1} red left out of ${rr+b-1}`],`${rd((rr-1)/(rr+b-1),2)}`,TC,2);}]));
[[5,3],[6,4],[7,3],[4,5],[8,2],[6,6]].forEach(([r,b],i)=>CP.push([6+(i>2?1:0)*0,()=>{const rr=r+R(0,2);return O('',`A bag has ${rr} red and ${b} blue counters. A counter is taken out and not replaced, then another. The first is blue. Find the probability that the second is red to 2 d.p.`,rd(rr/(rr+b-1),2),[`${rr} red left out of ${rr+b-1}`],`${rd(rr/(rr+b-1),2)}`,TC,2);}]));
[0,1,2,3].forEach(i=>CP.push([6+(i>1?1:0),()=>{const only=R(3,8),both=R(2,8),other=R(3,8),outside=R(2,6);const A=only+both,B=other+both;return O(tb(['','In A','Not in A'],[['In B',both,other],['Not in B',only,outside]]),`${both+other+only+outside} people: ${A} like A and ${B} like B. Find P(A | B): the probability that someone who likes B also likes A. Give a decimal to 2 d.p.`,rd(both/B,2),[`${both} like both, ${B} like B`],`${rd(both/B,2)}`,TC,2);}]));
const FB=[];const TF2=['dd-fair'];
[['spinner','lands on red',()=>R(3,8)*10,n=>R(4,Math.floor(n/2))],['dice','lands on six',()=>R(2,6)*30,n=>R(Math.floor(n/8),Math.floor(n/3))],['coin','lands on heads',()=>R(2,6)*20,n=>R(Math.floor(n*.4),Math.floor(n*.65))]].forEach(([nm,ev,N,F],i)=>{
 FB.push([1+i,()=>{const n=N(),f=F(n);return O('',`A ${nm} is used ${n} times and ${ev} ${f} times. What is the relative frequency (experimental probability) that it ${ev.replace('lands on','lands on')}? Give a decimal to 2 d.p.`,rd(f/n,2),[`${f} ÷ ${n}`],`${rd(f/n,2)}`,TF2,2);}]);
 const p=[1/4,1/6,1/2][i],den=[4,6,2][i];
 FB.push([2+i,()=>{const n=den*R(5,20);return O('',`A fair ${nm==='spinner'?'4-sided spinner':nm==='dice'?'dice':'coin'} is used ${n} times. How many times would you <b>expect</b> one particular outcome?`,n/den,[`${n} ÷ ${den}`],`${n/den}`,TF2);}]);
 FB.push([3+i,()=>{const n=den*R(5,20),e=n/den,f=e+R(-4,6);return O('',`A ${nm==='spinner'?'4-sided spinner':nm==='dice'?'dice':'coin'} is used ${n} times. One outcome came up ${f} times. A fair one would give ${e} times. How many <b>more</b> times than expected is this? (Use the − key if fewer.)`+SIGN,f-e,[`${f} − ${e}`],`${f-e}`,TF2);}]);
});
[[20,200],[10,100],[50,500]].forEach(([a,b],i)=>FB.push([2+i,()=>{return O('',`Experiment A uses ${a} trials and experiment B uses ${b} trials. Which gives the <b>more reliable</b> estimate of a probability? Type 1 for A, 2 for B.`,2,[`More trials give a better estimate`],`2`,TF2);}]));
const DC=[120,180,240];
const dice=(n)=>{const f=[0,0,0,0,0,0];let r=n;for(let i=0;i<5;i++){const m=Math.round(n/6)+R(-5,5);f[i]=m;r-=m;}f[5]=r;return f;};
[0,1,2].forEach(di=>{const n=DC[di];
 const mk=(fn,q,h)=>()=>{const f=dice(n),k=R(1,6);const res=fn(f,k);if(res===null)return null;const[a,dp]=Array.isArray(res)?res:[res,0];return O(bars(f,['1','2','3','4','5','6'],{start:0,top:Math.ceil(Math.max(...f)/10)*10+10,step:10,title:`${n} rolls`}),q(k,n),a,[h(k,n)],`${a}`,TF2,dp||undefined);};
 FB.push([2+di,mk((f,k)=>f[k-1],(k)=>`The chart shows ${n} rolls of a dice. How many times did <b>${k}</b> come up?`,(k)=>`Read the bar for ${k}`)]);
 FB.push([3+di,mk((f,k)=>[rd(f[k-1]/n,2),2],(k,n)=>`The dice was rolled ${n} times. Find the relative frequency of <b>${k}</b> to 2 d.p.`,(k,n)=>`Frequency of ${k} ÷ ${n}`)]);
 FB.push([3+di,mk((f,k)=>n/6,(k,n)=>`If the dice is fair, how many times would you expect each number in ${n} rolls?`,(k,n)=>`${n} ÷ 6`)]);
 FB.push([4+di,mk((f,k)=>f[k-1]-n/6,(k,n)=>`If the dice is fair, each number is expected ${n/6} times. How many <b>more</b> than expected was <b>${k}</b>? (Use − if fewer.)`+SIGN,(k,n)=>`Frequency of ${k} − ${n/6}`)]);
 FB.push([2+di,mk((f,k)=>{const m=Math.max(...f);return f.filter(x=>x===m).length>1?null:f.indexOf(m)+1;},(k,n)=>`Which number came up <b>most</b> often? Type the number.`,(k,n)=>`The tallest bar`)]);
});
[[200,.25],[300,.2],[500,.3]].forEach(([N,p],i)=>FB.push([3+i,()=>{const n=R(2,5)*100,pp=pick([.2,.25,.3,.4]);return O('',`The relative frequency of a spinner landing on red was ${pp}. Estimate how many times it lands on red in ${n} spins.`,rd(n*pp,0),[`${n} × ${pp}`],`${rd(n*pp,0)}`,TF2,0);}]));
[0,1,2].forEach(i=>FB.push([3+i,()=>{const a=R(1,4)*0.1+0.1,b=R(1,3)*0.1+0.1,c=R(1,3)*0.1;const d=1-a-b-c;if(d<=0.05)return null;return O('',`A biased 4-sided spinner lands on 1, 2 and 3 with probabilities ${rd(a,1)}, ${rd(b,1)} and ${rd(c,1)}. What is the probability of landing on 4? Give a decimal.`,rd(d,1),[`1 − (${rd(a,1)} + ${rd(b,1)} + ${rd(c,1)})`],`${rd(d,1)}`,TF2,1);}]));
[[.6,50],[.7,40],[.55,200]].forEach(([p,n],i)=>FB.push([4+i,()=>{return O('',`A biased coin lands on heads with probability ${p}. How many heads would you expect in ${n} flips?`,p*n,[`${n} × ${p}`],`${rd(p*n,2)}`,TF2,2);}]));
defV('TY',TY);defV('MG',MG);defV('CP',CP);defV('FB',FB);
const MIXES={B1:['TY','MG'],B2:['CP','FB'],B3:['TY','MG','CP','FB']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;r.sk=(SK.find(s=>s[1]===g)||[])[0];return r;};});
const SK=[['Types of data','TY',DS.TY],['Misleading graphs','MG',DS.MG],['Conditional probability','CP',DS.CP],['Fair or biased','FB',DS.FB],
 ['Data and graphs boss mix','B1',null,6],['Probability boss mix','B2',null,6],['All data doubts boss mix','B3',null,7]];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds){if(ds.length!==VN[k])throw new Error('difficulty count mismatch for '+k);ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__dd={QT,POOL,ENT,VN};
REG.push({id:'datadoubts',name:'Data Doubts',emoji:'🕵️',color:'#0ca678',cat:'Probability / Statistics',qmeta,
 desc:'Question the data: classify types of data, spot misleading graphs and averages, work out conditional probability from tables and bags, and decide whether a dice, spinner or coin is fair or biased.',
 skills:['types of data','misleading graphs','conditional probability','fair or biased'],levels:ENT.map(e=>e.nm),unit:'Question',how:'',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><rect x="20" y="40" width="16" height="30" fill="#fff"/><rect x="48" y="25" width="16" height="45" fill="#fff"/><circle cx="92" cy="30" r="14"/><path d="M102 40l10 10"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:false,retry:true,winTitle:'Sharp eyes!'});}});
})();
