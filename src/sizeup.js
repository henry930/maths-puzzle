/* ---------- Size It Up: convert units, compare numbers, name number types ----------
   Basic Skills Practice. One question = one entry (see SK). Number answers use the shared calculator pad;
   "tap the answer" questions are multiple choice (same mechanism as Trig Trail). Game id: sizeup.
   Independent checker: tools/test-sizeup.js. Linked to the GCSE map in tools/gcse-map-src.txt. */
(function(){
const TG={
 'su-vol':['litres and millilitres','公升與毫升'],'su-mass':['grams and kilograms','克與公斤'],'su-tonne':['tonnes','公噸'],'su-len':['length units','長度單位'],
 'su-up':['big unit to small unit (×)','大單位換小單位（×）'],'su-down':['small unit to big unit (÷)','小單位換大單位（÷）'],'su-decimal':['decimal amounts','小數數量'],
 'su-compare-u':['compare amounts in different units','比較不同單位'],'su-mixed-u':['mixed units','複合單位'],'su-choose-u':['choose a sensible unit','選合適的單位'],
 'su-cm3':['cm³ and millilitres','立方厘米與毫升'],'su-word-u':['units in real life','單位生活應用'],
 'su-map':['map scale','地圖比例尺'],'su-map-real':['map to real distance','地圖換實際距離'],'su-map-draw':['real distance to map','實際距離換地圖'],'su-map-find':['find the scale','求比例尺'],
 'su-plan':['plans and models','平面圖與模型'],'su-map-word':['map problems','地圖應用題'],
 'su-cmp-int':['compare whole numbers','比較整數'],'su-cmp-dec':['compare decimals','比較小數'],'su-cmp-neg':['compare negative numbers','比較負數'],'su-cmp-frac':['compare fractions','比較分數'],
 'su-cmp-sym':['choose < > =','選 < > ='],'su-order':['put numbers in order','排序'],'su-between':['numbers in between','之間的數'],'su-nline':['read a number line','讀數線'],'su-count-int':['count the integers','數整數'],
 'su-evenodd':['even and odd numbers','單數與雙數'],'su-posneg':['positive and negative numbers','正數與負數'],'su-intdec':['integers and decimals','整數與小數'],
 'su-prime':['prime numbers','質數'],'su-composite':['composite numbers','合數'],'su-square':['square numbers','平方數'],'su-cube':['cube numbers','立方數'],'su-tri':['triangular numbers','三角形數'],
 'su-factor':['factors','因數'],'su-multiple':['multiples','倍數'],'su-type':['name the type of number','說出數的類型'],'su-rep':['fraction, decimal or percentage','分數、小數或百分數'],'su-irrational':['rational and irrational','有理數與無理數'],
 'su-count':['count the numbers that fit','數出符合的數']
};
Object.keys(TG).forEach(k=>{TAXO[k]={g:'num',en:TG[k][0],zh:TG[k][1]};});

/* ---------- helpers ---------- */
const r12=x=>Math.round(x*1e12)/1e12;
const int=g=>{let r;for(let i=0;i<400;i++){r=g();if(r)return r;}return g()||{};};
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
const sg=x=>String(r12(x)).replace('-','−');                                              /* a number as text, with a real minus sign */
const grp=n=>{const s=sg(n);return /^−?\d{5,}$/.test(s)?s.replace(/\B(?=(\d{3})+(?!\d))/g,' '):s;};
const X=(steps,res)=>steps.join('<br>')+'<br><b>Answer: '+res+'</b>';
const big=e=>`<div class="ch-big">${e}</div>`;
const ex=s=>`<div class="ch-big nn-ex">${s}</div>`;
const N=(vis,q,ans,steps,res,t)=>({vis,q,ans:r12(ans),ex:X(steps,res),t});
const optH=t=>/^−?\d+\/\d+$/.test(t)?t.replace(/^(−?)(\d+)\/(\d+)$/,'$1<span class="fr"><i>$2</i><i>$3</i></span>'):esc(t);
const rng=(a,b)=>{const r=[];for(let i=a;i<=b;i++)r.push(i);return r;};
const pickN=(arr,k)=>sh(arr).slice(0,k);
/* multiple choice: the player taps an option (nopad). good = the right option text, bad = the wrong ones. fixed:true keeps the order given. */
const MC=(vis,q,good,bad,steps,res,t,fixed)=>{
  const all=[good].concat(bad);if(new Set(all).size!==all.length)return null;
  const opts=fixed?all.slice().sort((a,b)=>fixed.indexOf(a)-fixed.indexOf(b)):sh(all),ci=opts.indexOf(good);
  const cur={vis,q,ans:ci,start:-1,nopad:true,chosen:null,ex:X(steps,res||good),t,opts};
  cur.optsText=opts.map(o=>String(o&&o.t!=null?o.t:o).replace(/<[^>]+>/g,''));
  cur.after=(root,api)=>{
    const box=root.querySelector('#chp');if(!box)return;const done=cur.chosen!=null;
    box.className='tg-opts';
    const tried=cur.tried||[];
    box.innerHTML=opts.map((o,i)=>{const wt=tried.includes(i)&&i!==ci;return`<button class="tg-opt${done?(i===ci?' good':wt?' bad':i===cur.chosen?' bad':' dim'):wt?' bad':''}" data-i="${i}"${i===ci?' data-ok="1"':''}${done||wt?' disabled':''}>${optH(o)}</button>`;}).join('');
    if(!done)box.querySelectorAll('.tg-opt').forEach(b=>{b.onclick=()=>{cur.chosen=+b.dataset.i;api.set(cur.chosen);api.submit();};});
  };
  return cur;
};
const QT={},VN={};
const V=(id,arr)=>{VN[id]=arr.length;QT[id]=()=>{const i=R(0,arr.length-1),r=arr[i]();r.v=id+'.'+i;return r;};arr.forEach((g,i)=>{QT[id+'~'+i]=()=>{const r=g();r.v=id+'.'+i;return r;};});};
const mk=arr=>arr.map(g=>()=>int(g));
const askBig=()=>R(0,1)===1;

/* ======================== UNITS ======================== */
const UNM={l:'litres',ml:'ml',kg:'kg',g:'g',t:'tonnes',km:'km',m:'m',cm:'cm',mm:'mm'};
const ONE={l:'litre',t:'tonne'};
const qty=(v,u)=>`${grp(v)} ${v===1&&ONE[u]?ONE[u]:UNM[u]}`;
const FAM={l:'su-vol',ml:'su-vol',kg:'su-mass',g:'su-mass',t:'su-tonne',km:'su-len',m:'su-len',cm:'su-len',mm:'su-len'};
const EMO={l:'🥤',ml:'🥤',g:'⚖️',kg:'⚖️',t:'🚛',mm:'📏',cm:'📏',m:'📏',km:'🛣️'};
/* B = the big unit, S = the small unit, k = how many S in one B. dir 'up': B → S (×k). dir 'down': S → B (÷k): v is the answer, so the amount given is v×k */
const cv=(B,S,k,dir,vals)=>()=>{
  const v=pick(vals),a=dir==='up'?v:r12(v*k),b=dir==='up'?r12(v*k):v,from=dir==='up'?B:S,to=dir==='up'?S:B;
  const dp=x=>!Number.isInteger(x);
  return N(ex(`${EMO[from]} ${qty(a,from)}`),`Convert <b>${qty(a,from)}</b> to <b>${UNM[to]}</b>.`,b,
   [`1 ${ONE[B]||UNM[B]} = ${grp(k)} ${UNM[S]}`,dir==='up'?`${grp(a)} × ${grp(k)} = ${grp(b)}`:`${grp(a)} ÷ ${grp(k)} = ${grp(b)}`],qty(b,to),
   [FAM[B],dir==='up'?'su-up':'su-down'].concat(dp(v)||dp(a)?['su-decimal']:[]));};
const W1=[2,3,4,5,6,7,8,9],W2=[12,15,20,25,30,45],HF=[0.5,1.5,2.5,3.5,4.5],QU=[0.25,0.75,1.25,1.75,2.25],SM=[0.04,0.06,0.125,0.35,0.005];
V('LM',mk([cv('l','ml',1000,'up',W1),cv('l','ml',1000,'up',W2),cv('l','ml',1000,'up',HF),cv('l','ml',1000,'up',QU),cv('l','ml',1000,'up',SM)]));
V('ML',mk([cv('l','ml',1000,'down',W1),cv('l','ml',1000,'down',HF),cv('l','ml',1000,'down',QU),cv('l','ml',1000,'down',[0.06,0.35,0.45,0.08,0.125]),cv('l','ml',1000,'down',[0.005,0.007,0.002,0.015,0.025])]));
V('KG',mk([cv('kg','g',1000,'up',W1),cv('kg','g',1000,'up',W2),cv('kg','g',1000,'up',HF),cv('kg','g',1000,'up',QU),cv('kg','g',1000,'up',SM)]));
V('GK',mk([cv('kg','g',1000,'down',W1),cv('kg','g',1000,'down',HF),cv('kg','g',1000,'down',QU),cv('kg','g',1000,'down',[0.06,0.35,0.45,0.08,0.125]),cv('kg','g',1000,'down',[0.005,0.007,0.002,0.015,0.025])]));
V('TN',mk([cv('t','kg',1000,'up',[2,3,4,5,6,8]),cv('t','kg',1000,'up',[2.5,3.5,0.5,1.5,0.75]),cv('t','kg',1000,'down',[2,3,4,5,6,8]),cv('t','kg',1000,'down',[2.5,3.5,0.5,1.5,0.75])]));
V('MT',mk([cv('m','cm',100,'up',W1),cv('m','cm',100,'up',HF),cv('m','cm',100,'down',W1),cv('m','cm',100,'down',[0.5,0.25,0.75,1.5,2.5]),cv('m','cm',100,'down',[0.07,0.05,0.35,0.08,1.05])]));
V('CX',mk([cv('cm','mm',10,'up',W1),cv('cm','mm',10,'up',[1.5,2.5,3.5,4.2,6.8]),cv('cm','mm',10,'down',W1),cv('cm','mm',10,'down',[0.5,1.5,2.5,3.7,4.2])]));
V('KM',mk([cv('km','m',1000,'up',W1),cv('km','m',1000,'up',HF),cv('km','m',1000,'down',W1),cv('km','m',1000,'down',HF),cv('km','m',1000,'down',[0.05,0.75,0.125,0.4,0.06])]));

/* which is bigger / smaller, once both are in the same unit */
const bg=(B,S,k)=>()=>{
  const a=pick([1.2,1.5,1.8,2,2.4,2.5,3,3.5,4.2,0.6,0.8,0.75]),eq=R(1,5)===1,stp={1000:50,100:5,10:1}[k],aS=r12(a*k);
  const b=eq?aS:r12(aS+pick([-1,1])*stp*R(1,6));if(b<=0)return null;
  const A=qty(a,B),Bt=qty(b,S),ask=askBig()?'bigger':'smaller',gt=aS>b;
  const good=eq?'They are equal':(ask==='bigger'?(gt?A:Bt):(gt?Bt:A));
  return MC(big(EMO[B]),`Which is <b>${ask}</b>?`,good,[A,Bt,'They are equal'].filter(x=>x!==good),
   [`Change ${A} into ${UNM[S]}: ${grp(a)} × ${grp(k)} = ${grp(aS)} ${UNM[S]}`,`Now compare ${grp(aS)} ${UNM[S]} with ${grp(b)} ${UNM[S]}`],good,[FAM[B],'su-compare-u']);};
V('BG',mk([bg('l','ml',1000),bg('kg','g',1000),bg('m','cm',100),bg('km','m',1000),bg('cm','mm',10)]));

/* put three amounts (mixed units) in order */
const uo=(B,S,k,small)=>()=>{
  const st=k===1000?50:5,ss=pickN(rng(2,60).map(i=>i*st),3),sorted=ss.slice().sort((a,b)=>a-b);
  const rep=s=>R(0,1)?qty(s,S):qty(r12(s/k),B),txt=ss.map(rep);if(new Set(txt).size<3)return null;
  const tgt=small?sorted[0]:sorted[2],good=txt[ss.indexOf(tgt)];
  return MC(big(EMO[B]),`Which is the <b>${small?'smallest':'largest'}</b> amount?`,good,txt.filter(x=>x!==good),
   [`Write them all in ${UNM[S]}:`].concat(ss.map((s,i)=>`${txt[i]} = ${grp(s)} ${UNM[S]}`)),good,[FAM[B],'su-compare-u']);};
V('UO',mk([uo('l','ml',1000,true),uo('kg','g',1000,false),uo('m','cm',100,true)]));

/* mixed units */
V('MX',mk([
 ()=>{const a=R(1,5),b=R(1,9)*50;return N(ex(`🥤 ${a} litres ${b} ml`),`How many <b>ml</b> is <b>${a} litres ${b} ml</b>?`,a*1000+b,[`${a} litres = ${grp(a*1000)} ml`,`${grp(a*1000)} + ${b} = ${grp(a*1000+b)}`],`${grp(a*1000+b)} ml`,['su-vol','su-mixed-u']);},
 ()=>{const a=R(1,6),b=R(1,9)*50;return N(ex(`⚖️ ${a} kg ${b} g`),`How many <b>grams</b> is <b>${a} kg ${b} g</b>?`,a*1000+b,[`${a} kg = ${grp(a*1000)} g`,`${grp(a*1000)} + ${b} = ${grp(a*1000+b)}`],`${grp(a*1000+b)} g`,['su-mass','su-mixed-u']);},
 ()=>{const a=R(1,9),b=R(1,9)*5;return N(ex(`📏 ${a} m ${b} cm`),`How many <b>cm</b> is <b>${a} m ${b} cm</b>?`,a*100+b,[`${a} m = ${a*100} cm`,`${a*100} + ${b} = ${a*100+b}`],`${a*100+b} cm`,['su-len','su-mixed-u']);},
 ()=>{const V_=pick([2,3,4,5]),p=R(1,9)*50;return N(ex(`🥤 ${V_} litres, pour out ${p} ml`),`A jug holds <b>${V_} litres</b>. <b>${p} ml</b> is poured out. How many <b>ml</b> are left?`,V_*1000-p,[`${V_} litres = ${grp(V_*1000)} ml`,`${grp(V_*1000)} − ${p} = ${grp(V_*1000-p)}`],`${grp(V_*1000-p)} ml`,['su-vol','su-mixed-u','su-word-u']);},
 ()=>{const a=pick([1.5,2.5,3.5,2,3]),u=R(1,9)*50;return N(ex(`⚖️ ${a} kg bag, use ${u} g`),`A bag holds <b>${a} kg</b> of rice. <b>${u} g</b> is used. How many <b>grams</b> are left?`,a*1000-u,[`${a} kg = ${grp(a*1000)} g`,`${grp(a*1000)} − ${u} = ${grp(a*1000-u)}`],`${grp(a*1000-u)} g`,['su-mass','su-mixed-u','su-word-u','su-decimal']);}
]));

/* pick a sensible unit */
const UL={mass:['grams','kilograms','tonnes'],cap:['millilitres','litres'],len:['millimetres','centimetres','metres','kilometres']};
const UI={
 mass:[['An apple weighs about 150 ___.','grams',1],['A bag of sugar weighs 2 ___.','kilograms',1],['A paperclip weighs about 1 ___.','grams',1],['A child weighs about 30 ___.','kilograms',2],['A lorry can carry 20 ___.','tonnes',3],['A whale weighs about 100 ___.','tonnes',3]],
 cap:[['A mug holds about 250 ___.','millilitres',1],['A bath holds about 150 ___.','litres',1],['A teaspoon holds about 5 ___.','millilitres',2],['A fish tank holds about 60 ___.','litres',2],['A bottle of water holds 500 ___.','millilitres',2],['A petrol tank holds about 45 ___.','litres',2]],
 len:[['A pencil is about 18 ___ long.','centimetres',1],['A classroom is about 8 ___ long.','metres',1],['A train journey is 150 ___ long.','kilometres',1],['A coin is about 2 ___ thick.','millimetres',2],['An ant is about 4 ___ long.','millimetres',2],['A marathon is about 42 ___ long.','kilometres',3]]
};
const cu=(fam,lvl)=>()=>{const it=pick(UI[fam].filter(x=>x[2]<=lvl)),good=it[1];
  return MC(big(fam==='mass'?'⚖️':fam==='cap'?'🥤':'📏'),`Which unit fits best?<br><b>${it[0]}</b>`,good,UL[fam].filter(x=>x!==good),[`Think how big or heavy it really is`,`${good} is the sensible unit here`],good,[fam==='mass'?'su-mass':fam==='cap'?'su-vol':'su-len','su-choose-u']);};
V('CU',mk([cu('mass',1),cu('cap',1),cu('len',1),cu('mass',3),cu('len',3)]));

/* units in real life */
V('RL',mk([
 ()=>{const v=pick([250,330,500,750]),n=pick([4,6,8,12]);if((v*n)%250)return null;return N(ex(`🥤 ${n} bottles of ${v} ml`),`A bottle holds <b>${v} ml</b>. How many <b>litres</b> do <b>${n} bottles</b> hold in total?`,v*n/1000,[`${n} × ${v} = ${grp(v*n)} ml`,`${grp(v*n)} ÷ 1000 = ${grp(v*n/1000)} litres`],`${grp(v*n/1000)} litres`,['su-vol','su-word-u','su-down']);},
 ()=>{const g=pick([150,200,250,300,400]),n=pick([6,8,10,12,15]);if((g*n)%10)return null;return N(ex(`⚖️ ${n} cakes × ${g} g flour`),`Each cake needs <b>${g} g</b> of flour. How many <b>kg</b> of flour are needed for <b>${n} cakes</b>?`,g*n/1000,[`${n} × ${g} = ${grp(g*n)} g`,`${grp(g*n)} ÷ 1000 = ${grp(g*n/1000)} kg`],`${grp(g*n/1000)} kg`,['su-mass','su-word-u','su-down']);},
 ()=>{const L=pick([1.5,2,2.5,3,4]),G=pick([150,200,250,300,500]);if((L*1000)%G)return null;return N(ex(`🥤 a ${L} litre jug, ${G} ml glasses`),`A jug holds <b>${L} litres</b>. A glass holds <b>${G} ml</b>. How many glasses can be filled from the jug?`,L*1000/G,[`${L} litres = ${grp(L*1000)} ml`,`${grp(L*1000)} ÷ ${G} = ${grp(L*1000/G)}`],`${grp(L*1000/G)}`,['su-vol','su-word-u','su-up']);},
 ()=>{const Rm=pick([3,4,5,6]),c=pick([20,25,30,40,50]);if((Rm*100)%c)return null;return N(ex(`🎀 ${Rm} m of ribbon, ${c} cm pieces`),`A ribbon is <b>${Rm} m</b> long. It is cut into pieces of <b>${c} cm</b>. How many pieces are there?`,Rm*100/c,[`${Rm} m = ${Rm*100} cm`,`${Rm*100} ÷ ${c} = ${Rm*100/c}`],`${Rm*100/c}`,['su-len','su-word-u','su-up']);},
 ()=>{const T=pick([2,2.5,3,3.5,4]),b=pick([25,50,100,125,250]);if((T*1000)%b)return null;return N(ex(`🚛 ${T} tonnes, boxes of ${b} kg`),`A lorry carries <b>${T} tonnes</b>. Each box weighs <b>${b} kg</b>. How many boxes can it carry?`,T*1000/b,[`${T} tonnes = ${grp(T*1000)} kg`,`${grp(T*1000)} ÷ ${b} = ${grp(T*1000/b)}`],`${grp(T*1000/b)}`,['su-tonne','su-word-u','su-up']);},
 ()=>{const L=pick([250,400,500]),n=pick([4,6,8,10,12]);if((L*n)%10)return null;return N(ex(`🏃 ${n} laps of ${L} m`),`A running track is <b>${L} m</b> round. Mo runs <b>${n} laps</b>. How many <b>km</b> does he run?`,L*n/1000,[`${n} × ${L} = ${grp(L*n)} m`,`${grp(L*n)} ÷ 1000 = ${grp(L*n/1000)} km`],`${grp(L*n/1000)} km`,['su-len','su-word-u','su-down','su-decimal']);}
]));

/* cm³ and millilitres */
V('CC',mk([
 ()=>{const l=pick([2,3,4,5,6,8]);return N(ex(`🥤 ${grp(l*1000)} cm³`),`A tank holds <b>${grp(l*1000)} cm³</b> of water. How many <b>litres</b> is that? (1 cm³ = 1 ml)`,l,[`1 cm³ = 1 ml, so ${grp(l*1000)} cm³ = ${grp(l*1000)} ml`,`${grp(l*1000)} ÷ 1000 = ${l} litres`],`${l} litres`,['su-cm3','su-vol','su-down']);},
 ()=>{const l=pick([0.5,0.75,1.5,2.5,0.25]);return N(ex(`🥤 ${l} litres`),`A bottle holds <b>${l} litres</b>. How many <b>cm³</b> is that? (1 cm³ = 1 ml)`,l*1000,[`${l} litres = ${grp(l*1000)} ml`,`1 ml = 1 cm³, so ${grp(l*1000)} cm³`],`${grp(l*1000)} cm³`,['su-cm3','su-vol','su-up','su-decimal']);},
 ()=>{const d=pick([[10,10,10],[20,10,5],[20,20,5],[25,20,10],[10,10,20],[50,10,10]]),vol=d[0]*d[1]*d[2];return N(ex(`📦 ${d[0]} × ${d[1]} × ${d[2]} cm`),`A tank is a cuboid <b>${d[0]} cm × ${d[1]} cm × ${d[2]} cm</b>. How many <b>litres</b> of water does it hold when full?`,vol/1000,[`Volume = ${d[0]} × ${d[1]} × ${d[2]} = ${grp(vol)} cm³`,`${grp(vol)} cm³ = ${grp(vol)} ml = ${grp(vol/1000)} litres`],`${grp(vol/1000)} litres`,['su-cm3','su-vol','su-down']);},
 ()=>{const l=pick([12,18,24,30,45]);return N(ex(`🐟 ${l} litres`),`A fish tank holds <b>${l} litres</b>. What is its volume in <b>cm³</b>?`,l*1000,[`${l} litres = ${grp(l*1000)} ml`,`1 ml = 1 cm³, so ${grp(l*1000)} cm³`],`${grp(l*1000)} cm³`,['su-cm3','su-vol','su-up']);}
]));

/* ======================== MAPS AND SCALES ======================== */
const sc=n=>`1 : ${grp(n)}`;
const mapV=(a,b,n)=>`<svg viewBox="0 0 340 92" class="ch-svg" aria-hidden="true"><rect x="2" y="2" width="336" height="88" rx="14" fill="#e7f5ff" stroke="#74c0fc" stroke-width="3"/><circle cx="52" cy="46" r="9" fill="#e5484d"/><circle cx="288" cy="46" r="9" fill="#2eaa5e"/><line x1="64" y1="46" x2="276" y2="46" stroke="#364fc7" stroke-width="4" stroke-dasharray="9 7"/><text x="170" y="34" text-anchor="middle" font-size="19" font-weight="900" fill="#364fc7" font-family="Nunito,system-ui,sans-serif">${a}</text><text x="170" y="74" text-anchor="middle" font-size="17" font-weight="800" fill="#1864ab" font-family="Nunito,system-ui,sans-serif">${b}</text></svg>`;
const realText=cm=>cm>=100000?`${grp(r12(cm/100000))} km`:cm>=100?`${grp(r12(cm/100))} m`:`${grp(cm)} cm`;
const ma=(scales,cms)=>()=>{const n=pick(scales),cm=pick(cms),m=r12(cm*n/100);
  return N(mapV(`${grp(cm)} cm on the map`,`scale ${sc(n)}`),`A map has scale <b>${sc(n)}</b>. Two places are <b>${grp(cm)} cm</b> apart on the map. How many <b>metres</b> apart are they in real life?`,m,
   [`1 cm on the map = ${grp(n)} cm in real life`,`${grp(cm)} × ${grp(n)} = ${grp(cm*n)} cm`,`${grp(cm*n)} cm ÷ 100 = ${grp(m)} m`],`${grp(m)} m`,['su-map','su-map-real']);};
V('MA',mk([ma([100,200,500],[2,3,4,5,6,8]),ma([1000,2000],[2,3,4,5,6,8,10]),ma([5000,10000],[2,3,4,5,6,8]),ma([500,1000,2500],[2.5,3.5,4.5,7.5,12.5])]));
const mb=(scales,cms)=>()=>{const n=pick(scales),cm=pick(cms),km=r12(cm*n/100000);
  return N(mapV(`${grp(cm)} cm on the map`,`scale ${sc(n)}`),`A map has scale <b>${sc(n)}</b>. A path is <b>${grp(cm)} cm</b> long on the map. How many <b>kilometres</b> is it in real life?`,km,
   [`${grp(cm)} × ${grp(n)} = ${grp(cm*n)} cm`,`${grp(cm*n)} cm ÷ 100 000 = ${grp(km)} km`],`${grp(km)} km`,['su-map','su-map-real']);};
V('MB',mk([mb([100000],[2,3,4,5,6,8]),mb([50000,25000],[2,4,6,8,10]),mb([20000,10000],[5,10,15,20]),mb([25000,50000],[3,5,7,9,11,13])]));
/* real distance → length on the map (built backwards from a whole number of cm) */
const mr=(scales,unit,cms)=>()=>{const n=pick(scales),cm=pick(cms),real=r12(cm*n/(unit==='km'?100000:100));
  return N(mapV(`${grp(real)} ${unit} in real life`,`scale ${sc(n)}`),`A map has scale <b>${sc(n)}</b>. A ${unit==='km'?'road':'field'} is <b>${grp(real)} ${unit}</b> long in real life. How long is it on the map, in <b>cm</b>?`,cm,
   [`${grp(real)} ${unit} = ${grp(unit==='km'?real*100000:real*100)} cm`,`${grp(unit==='km'?real*100000:real*100)} ÷ ${grp(n)} = ${grp(cm)} cm`],`${grp(cm)} cm`,['su-map','su-map-draw']);};
V('MR',mk([mr([100000],'km',[2,3,4,5,6,8]),mr([50000,25000],'km',[2,4,6,8,10,12]),mr([500,1000,2000],'m',[2,3,4,5,6,8]),mr([20000,25000],'km',[4,5,10,15,20]),mr([5000,10000],'m',[3,4,5,6,8,12])]));
/* find the scale */
V('MS',mk([
 ()=>{const n=pick([25000,50000,100000,20000]),cm=pick([2,4,5,10]),km=r12(cm*n/100000);return N(mapV(`${grp(cm)} cm on the map = ${grp(km)} km`,`scale 1 : ?`),`On a map, <b>${grp(cm)} cm</b> shows <b>${grp(km)} km</b> in real life. The scale is 1 : n. Find <b>n</b>.`,n,[`${grp(km)} km = ${grp(km*100000)} cm`,`${grp(km*100000)} ÷ ${grp(cm)} = ${grp(n)}`],`1 : ${grp(n)}`,['su-map','su-map-find']);},
 ()=>{const n=pick([500,1000,2000,5000]),cm=pick([2,3,4,5]),m=r12(cm*n/100);return N(mapV(`${grp(cm)} cm on the plan = ${grp(m)} m`,`scale 1 : ?`),`On a plan, <b>${grp(cm)} cm</b> shows <b>${grp(m)} m</b> in real life. The scale is 1 : n. Find <b>n</b>.`,n,[`${grp(m)} m = ${grp(m*100)} cm`,`${grp(m*100)} ÷ ${grp(cm)} = ${grp(n)}`],`1 : ${grp(n)}`,['su-map','su-map-find']);},
 ()=>{const n=pick([10000,20000,25000,50000]),m=n/100;return N(mapV(`1 cm = ${grp(m)} m`,`scale 1 : ?`),`On a map, <b>1 cm</b> shows <b>${grp(m)} m</b> in real life. The scale is 1 : n. Find <b>n</b>.`,n,[`${grp(m)} m = ${grp(m*100)} cm`,`So 1 cm on the map is ${grp(n)} cm in real life`],`1 : ${grp(n)}`,['su-map','su-map-find']);},
 ()=>{const km=pick([1,2,5]),n=km*100000;return N(mapV(`1 cm = ${km} km`,`scale 1 : ?`),`On a map, <b>1 cm</b> shows <b>${km} km</b> in real life. The scale is 1 : n. Find <b>n</b>.`,n,[`${km} km = ${grp(n)} cm`,`So 1 cm on the map is ${grp(n)} cm in real life`],`1 : ${grp(n)}`,['su-map','su-map-find']);},
 ()=>{const n=pick([25000,50000,100000]),cm=pick([3,6]),km=r12(cm*n/100000);return N(mapV(`${grp(km)} km shown as ${cm} cm`,`scale 1 : ?`),`A distance of <b>${grp(km)} km</b> is drawn as <b>${cm} cm</b> on a map. The scale is 1 : n. Find <b>n</b>.`,n,[`${grp(km)} km = ${grp(km*100000)} cm`,`${grp(km*100000)} ÷ ${cm} = ${grp(n)}`],`1 : ${grp(n)}`,['su-map','su-map-find','su-decimal']);}
]));
/* plans: 1 cm represents … m */
V('PL',mk([
 ()=>{const p=pick([2,3,4,5]),cm=R(3,9);return N(mapV(`1 cm = ${p} m`,`${cm} cm on the plan`),`On a plan, <b>1 cm</b> shows <b>${p} m</b>. A room is <b>${cm} cm</b> long on the plan. How long is the real room in <b>metres</b>?`,cm*p,[`1 cm = ${p} m`,`${cm} × ${p} = ${cm*p}`],`${cm*p} m`,['su-map','su-plan']);},
 ()=>{const p=pick([2,4,5,10]),cm=R(3,9);return N(mapV(`1 cm = ${p} m`,`${cm*p} m in real life`),`On a plan, <b>1 cm</b> shows <b>${p} m</b>. A hall is <b>${cm*p} m</b> long in real life. How long is it on the plan, in <b>cm</b>?`,cm,[`${cm*p} ÷ ${p} = ${cm}`],`${cm} cm`,['su-map','su-plan']);},
 ()=>{const n=pick([100,200,500,1000,2000]);return N(mapV(`scale ${sc(n)}`,`1 cm = ? m`),`A plan has scale <b>${sc(n)}</b>. How many <b>metres</b> in real life does <b>1 cm</b> on the plan show?`,n/100,[`1 cm on the plan = ${grp(n)} cm in real life`,`${grp(n)} cm ÷ 100 = ${grp(n/100)} m`],`${grp(n/100)} m`,['su-map','su-plan']);},
 ()=>{const n=pick([20,25,50,100,200]),cm=pick([2,3,4,5,6,8]),m=r12(cm*n/100);return N(mapV(`scale ${sc(n)}`,`${grp(m)} m in real life`),`A plan has scale <b>${sc(n)}</b>. A table is <b>${grp(m)} m</b> long in real life. How long is it on the plan, in <b>cm</b>?`,cm,[`${grp(m)} m = ${grp(m*100)} cm`,`${grp(m*100)} ÷ ${n} = ${cm}`],`${cm} cm`,['su-map','su-plan']);},
 ()=>{const n=pick([20,25,50,200]),cm=pick([8,12,15,16,20]),m=r12(cm*n/100);return N(mapV(`scale ${sc(n)}`,`${grp(cm)} cm on the plan`),`A plan has scale <b>${sc(n)}</b>. A wall is <b>${grp(cm)} cm</b> long on the plan. How long is the real wall in <b>metres</b>?`,m,[`${grp(cm)} × ${n} = ${grp(cm*n)} cm`,`${grp(cm*n)} ÷ 100 = ${grp(m)} m`],`${grp(m)} m`,['su-map','su-plan']);}
]));
/* scale models */
V('MD',mk([
 ()=>{const n=pick([10,20,24,25,50]),cm=pick([15,18,20,25,30]),m=r12(cm*n/100);return N(ex(`🚗 model 1 : ${n}`),`A model car is made to scale <b>1 : ${n}</b>. The real car is <b>${grp(m)} m</b> long. How long is the model, in <b>cm</b>?`,cm,[`${grp(m)} m = ${grp(m*100)} cm`,`${grp(m*100)} ÷ ${n} = ${cm}`],`${cm} cm`,['su-map','su-plan']);},
 ()=>{const n=pick([24,48,72,100]),cm=pick([10,15,20,25]),m=r12(cm*n/100);return N(ex(`✈️ model 1 : ${n}`),`A model plane is made to scale <b>1 : ${n}</b>. The model is <b>${cm} cm</b> long. How long is the real plane, in <b>metres</b>?`,m,[`${cm} × ${n} = ${grp(cm*n)} cm`,`${grp(cm*n)} ÷ 100 = ${grp(m)} m`],`${grp(m)} m`,['su-map','su-plan']);},
 ()=>{const n=pick([12,20,25,40,50]),cm=pick([2.5,4,5,7.5,10,12.5]),m=r12(cm*n/100);if(!(m>0))return null;return N(ex(`🏠 model 1 : ${n}`),`A model house is made to scale <b>1 : ${n}</b>. The real house is <b>${grp(m)} m</b> high. How high is the model, in <b>cm</b>?`,cm,[`${grp(m)} m = ${grp(m*100)} cm`,`${grp(m*100)} ÷ ${n} = ${grp(cm)}`],`${grp(cm)} cm`,['su-map','su-plan','su-decimal']);},
 ()=>{const n=pick([100,200,250,500]),cm=pick([8,12,16,24,30]),m=r12(cm*n/100);return N(ex(`🏢 model 1 : ${n}`),`An architect makes a model at scale <b>1 : ${n}</b>. The model tower is <b>${cm} cm</b> tall. How tall is the real tower, in <b>metres</b>?`,m,[`${cm} × ${n} = ${grp(cm*n)} cm`,`${grp(cm*n)} ÷ 100 = ${grp(m)} m`],`${grp(m)} m`,['su-map','su-plan']);}
]));
/* what does 1 cm stand for? */
const mf=scales=>()=>{const n=pick(scales),real=n,txt=realText(real);
  const opts=[real/10,real,real*10,real*100].map(realText);if(new Set(opts).size<4)return null;
  return MC(mapV(`scale ${sc(n)}`,`1 cm stands for …?`),`A map has scale <b>${sc(n)}</b>. What does <b>1 cm</b> on the map show in real life?`,txt,opts.filter(x=>x!==txt),[`1 cm on the map = ${grp(n)} cm in real life`,`${grp(n)} cm = ${txt}`],txt,['su-map']);};
V('MF',mk([mf([1000,2000,500]),mf([10000,25000,50000]),mf([100000,200000,20000])]));
/* map problems */
V('MW',mk([
 ()=>{const km=pick([2,3,4,5,6]),n=pick([25000,50000,100000]),cm=r12(km*100000/n),v=pick([4,5,6,10,12,15,20,30]);if((km*60)%v||cm%1)return null;return N(mapV(`${grp(cm)} cm on the map`,`scale ${sc(n)} · ${v} km/h`),`Two towns are <b>${grp(cm)} cm</b> apart on a map with scale <b>${sc(n)}</b>. A cyclist rides at <b>${v} km/h</b>. How many <b>minutes</b> does the journey take?`,km*60/v,[`${grp(cm)} × ${grp(n)} = ${grp(cm*n)} cm = ${km} km`,`${km} ÷ ${v} = ${r12(km/v)} hours`,`${r12(km/v)} × 60 = ${km*60/v} minutes`],`${km*60/v} minutes`,['su-map','su-map-word']);},
 ()=>{const n=pick([25000,50000,100000]),cm=pick([2,4,6,8]),km=r12(cm*n/100000),two=pick([2,3]);return N(mapV(`${cm} cm on the map`,`scale ${sc(n)}`),`A walk is <b>${cm} cm</b> long on a map with scale <b>${sc(n)}</b>. Jo does the walk <b>${two} times</b> this week. How many <b>km</b> does she walk altogether?`,km*two,[`${cm} × ${grp(n)} = ${grp(cm*n)} cm = ${grp(km)} km`,`${grp(km)} × ${two} = ${grp(km*two)}`],`${grp(km*two)} km`,['su-map','su-map-word']);},
 ()=>{const n=pick([20000,50000,100000]),a=pick([2,3]),b=pick([2,3,4]),A=r12(a*n/100000),B=r12(b*n/100000);return N(mapV(`${a} cm by ${b} cm on the map`,`scale ${sc(n)}`),`A lake is a rectangle <b>${a} cm</b> by <b>${b} cm</b> on a map with scale <b>${sc(n)}</b>. What is its real area in <b>km²</b>?`,r12(A*B),[`Real sides: ${a} cm → ${grp(A)} km and ${b} cm → ${grp(B)} km`,`${grp(A)} × ${grp(B)} = ${grp(r12(A*B))} km²`],`${grp(r12(A*B))} km²`,['su-map','su-map-word']);},
 ()=>{const p=pick([[100000,50000,2],[50000,25000,2],[100000,25000,4],[50000,100000,0.5]]),cm=pick([2,4,6,8]),ans=r12(cm*p[0]/p[1]);return N(mapV(`${cm} cm on map A (${sc(p[0])})`,`how long on map B (${sc(p[1])})?`),`A path is <b>${cm} cm</b> long on map A (scale <b>${sc(p[0])}</b>). How long is the same path on map B (scale <b>${sc(p[1])}</b>), in <b>cm</b>?`,ans,[`Real length = ${cm} × ${grp(p[0])} = ${grp(cm*p[0])} cm`,`On map B: ${grp(cm*p[0])} ÷ ${grp(p[1])} = ${grp(ans)} cm`],`${grp(ans)} cm`,['su-map','su-map-word']);}
]));

/* ======================== COMPARING NUMBERS ======================== */
const word=(a,b,big_)=>big_?(a>b?a:b):(a<b?a:b);
/* two numbers, which is bigger / smaller */
const cmp2=(gen,tag,why)=>()=>{const p=gen();if(!p)return null;const [a,b]=p;if(a.v===b.v)return null;const ask=askBig()?'bigger':'smaller',good=((a.v>b.v)===(ask==='bigger'))?a.t:b.t;
  return MC(big('🤔'),`Which is <b>${ask}</b>?`,good,[a.t===good?b.t:a.t],[why(a,b)],good,tag);};
const nv=(v,t)=>({v,t:t||sg(v)});
const td=(w,k)=>nv(r12(w+k/10)),dd=(x,dp)=>nv(r12(x),x.toFixed(dp));
V('CA',mk([
 cmp2(()=>{const a=R(11,89);let b=a+pick([-1,1])*R(3,20);return b>9&&b<100?[nv(a),nv(b)]:null;},['su-cmp-int'],(a,b)=>`Compare the tens first: ${Math.floor(a.v/10)} and ${Math.floor(b.v/10)}, then the ones`),
 cmp2(()=>{const x=R(2,8)*1000+R(1,8)*100,c=R(1,9),d=R(0,9);return c===d?null:[nv(x+c*10+d,grp(x+c*10+d)),nv(x+d*10+c,grp(x+d*10+c))];},['su-cmp-int'],(a,b)=>`Same thousands and hundreds, so compare the tens: ${Math.floor(a.v/10)%10} and ${Math.floor(b.v/10)%10}`),
 cmp2(()=>{const a=R(1000,9999),b=R(10000,12000);return[nv(a,grp(a)),nv(b,grp(b))];},['su-cmp-int'],(a,b)=>`More digits means a bigger whole number: ${grp(a.v)} has ${String(a.v).length} digits, ${grp(b.v)} has ${String(b.v).length}`)
]));
const padd=(a,b)=>{const dp=Math.max((String(a).split('.')[1]||'').length,(String(b).split('.')[1]||'').length);return`${a.toFixed(dp)} and ${b.toFixed(dp)}`;};
const many=(gen,tag,why,ask2)=>()=>{const L=gen();if(!L||new Set(L.map(x=>x.v)).size<L.length||new Set(L.map(x=>x.t)).size<L.length)return null;
  const mx=askBig(),srt=L.slice().sort((a,b)=>a.v-b.v),good=(mx?srt[srt.length-1]:srt[0]).t;
  return MC(big('🤔'),`Which is the <b>${mx?'largest':'smallest'}</b> of these?`,good,L.map(x=>x.t).filter(t=>t!==good),[why(srt),`${mx?'Largest':'Smallest'}: ${good}`],good,tag);};
V('CB',mk([
 cmp2(()=>{const a=R(2,9)/10;return[dd(a,1),dd(a/10,2)];},['su-cmp-dec'],(a,b)=>`Compare place values: ${a.t} has ${a.v>b.v?'a bigger':'a smaller'} first digit position than ${b.t}. Write ${padd(a.v,b.v)}`),
 cmp2(()=>{const t=R(3,8),a=t/10,b=R(0,1)?(t-1)/10+R(1,9)/100:t/10+R(1,9)/100;return[dd(a,1),dd(b,2)];},['su-cmp-dec'],(a,b)=>`A longer decimal is not always bigger. Write ${padd(a.v,b.v)}`),
 cmp2(()=>{const W=R(1,9),t=R(2,8),a=W+t/10,b=R(0,1)?W+(t-1)/10+R(6,9)/100:W+t/10+R(1,4)/100;return[dd(a,1),dd(b,2)];},['su-cmp-dec'],(a,b)=>`Same whole number, so compare the decimal parts. Write ${padd(a.v,b.v)}`),
 cmp2(()=>{const t=R(2,9)/10,b=t+R(1,9)/100;return[dd(t,1),dd(b,2)];},['su-cmp-dec'],(a,b)=>`Write ${padd(a.v,b.v)}`),
 many(()=>{const x=R(2,8)/10,c=pickN([x,x+0.05,x+0.005,x-0.05,x-0.005],3);return c.map(v=>nv(r12(v),r12(v).toFixed(3).replace(/0+$/,'').replace(/\.$/,'')));},['su-cmp-dec','su-order'],L=>`Write them with 3 decimal places: ${L.map(x=>x.v.toFixed(3)).join(', ')}`),
 many(()=>{const W=R(2,20),c=pickN([0.5,0.45,0.405,0.54,0.504],3);return c.map(v=>nv(r12(W+v)));},['su-cmp-dec','su-order'],L=>`Write them with 3 decimal places: ${L.map(x=>x.v.toFixed(3)).join(', ')}`)
]));
V('CN',mk([
 cmp2(()=>{const a=-R(2,15),b=-R(2,15);return[nv(a),nv(b)];},['su-cmp-neg'],(a,b)=>`On a number line, the number further right is bigger: ${sg(Math.max(a.v,b.v))} is to the right of ${sg(Math.min(a.v,b.v))}`),
 cmp2(()=>{const a=R(1,9),b=-R(1,12);return R(0,1)?[nv(a),nv(b)]:[nv(b),nv(a)];},['su-cmp-neg'],(a,b)=>`A negative number is always smaller than a positive number`),
 ()=>{const ts=pickN([-12,-8,-5,-3,-1,0,2,4,7],3).sort((a,b)=>a-b),cold=R(0,1)===0,good=sg(cold?ts[0]:ts[2])+'°C';
   return MC(big('🌡️'),`Three towns have these temperatures. Which is the <b>${cold?'coldest':'warmest'}</b>?`,good,ts.map(x=>sg(x)+'°C').filter(x=>x!==good),[`The ${cold?'lower':'higher'} the number on the number line, the ${cold?'colder':'warmer'}`],good,['su-cmp-neg','su-order']);},
 many(()=>pickN(rng(-15,-2),3).map(v=>nv(v)),['su-cmp-neg','su-order'],L=>`From smallest to largest: ${L.map(x=>sg(x.v)).join(', ')}`),
 cmp2(()=>{const p=pick([[-0.4,-0.04],[-2.5,-2.25],[-0.7,-0.07],[-1.3,-1.03],[-0.5,-0.45]]);return R(0,1)?[nv(p[0]),nv(p[1])]:[nv(p[1]),nv(p[0])];},['su-cmp-neg','su-cmp-dec'],(a,b)=>`Think of the number line: ${sg(Math.max(a.v,b.v))} is closer to zero, so it is bigger`)
]));
/* choose <, > or = */
const SYM=(a,b)=>Math.abs(a-b)<1e-9?'=':a<b?'<':'>';
const symQ=(l,r,why,tag)=>MC(big('🤔'),`Which symbol goes in the box?<br><b>${l.t} &nbsp;□&nbsp; ${r.t}</b>`,SYM(l.v,r.v),['<','>','='].filter(s=>s!==SYM(l.v,r.v)),[why],SYM(l.v,r.v),tag,['<','>','=']);
const FRD=[['1/2',0.5],['1/4',0.25],['3/4',0.75],['1/5',0.2],['2/5',0.4],['3/5',0.6],['1/8',0.125],['7/10',0.7],['3/10',0.3]];
V('CS',mk([
 ()=>{const a=R(10,99),b=R(0,3)?R(10,99):a;return symQ({v:a,t:String(a)},{v:b,t:String(b)},`Compare ${a} and ${b}`,['su-cmp-int','su-cmp-sym']);},
 ()=>{const x=R(2,9)/10,a={v:x,t:String(x)},pr=pick([[x/10,String(r12(x/10))],[x,x.toFixed(2)],[r12(x+0.05),String(r12(x+0.05))],[r12(x-0.05),String(r12(x-0.05))]]);if(pr[0]<=0)return null;const b={v:pr[0],t:pr[1]};return R(0,1)?symQ(a,b,`Write ${padd(a.v,b.v)}`,['su-cmp-dec','su-cmp-sym']):symQ(b,a,`Write ${padd(a.v,b.v)}`,['su-cmp-dec','su-cmp-sym']);},
 ()=>{const a=-R(2,15),b=R(0,4)?-R(2,15):a;return symQ({v:a,t:sg(a)},{v:b,t:sg(b)},`On a number line, further right means bigger`,['su-cmp-neg','su-cmp-sym']);},
 ()=>{const f=pick(FRD),d=R(0,1)?f[1]:r12(f[1]+pick([-0.05,0.05,0.1])),a={v:f[1],t:f[0]},b={v:d,t:String(d)};return d<=0?null:R(0,1)?symQ(a,b,`${f[0]} = ${f[1]} as a decimal`,['su-cmp-frac','su-cmp-sym']):symQ(b,a,`${f[0]} = ${f[1]} as a decimal`,['su-cmp-frac','su-cmp-sym']);},
 ()=>{const p=pick([10,20,25,30,35,40,45,50,60,75,80]),d=R(0,1)?p/100:r12(p/100+pick([-0.05,0.05,0.1])),a={v:p/100,t:p+'%'},b={v:d,t:String(d)};return d<=0?null:R(0,1)?symQ(a,b,`${p}% = ${p/100} as a decimal`,['su-cmp-dec','su-cmp-sym']):symQ(b,a,`${p}% = ${p/100} as a decimal`,['su-cmp-dec','su-cmp-sym']);},
 ()=>{const d1=pick([2,3,4,5,6,8,10]),d2=pick([2,3,4,5,6,8,10]),n1=R(1,d1-1),n2=R(1,d2-1);if(d1===d2)return null;const a={v:n1/d1,t:n1+'/'+d1},b={v:n2/d2,t:n2+'/'+d2};return symQ(a,b,`Use a common denominator: ${n1*d2}/${d1*d2} and ${n2*d1}/${d1*d2}`,['su-cmp-frac','su-cmp-sym']);}
]));
/* ordering */
const fracPool=(()=>{const a=[];[2,4,5,8,10,20].forEach(d=>{for(let n=1;n<d;n++)a.push({v:n/d,t:n+'/'+d});});for(let i=5;i<=95;i+=5){a.push({v:i/100,t:String(i/100)});a.push({v:i/100,t:i+'%'});}return a;})();
V('CO',mk([
 many(()=>pickN(rng(100,999),4).map(v=>nv(v)),['su-cmp-int','su-order'],L=>`From smallest to largest: ${L.map(x=>x.t).join(', ')}`),
 many(()=>pickN([0.3,0.35,0.4,0.45,0.5,0.55,0.6,0.65,0.7,0.8,0.08,0.38],4).map(v=>nv(v)),['su-cmp-dec','su-order'],L=>`From smallest to largest: ${L.map(x=>x.t).join(', ')}`),
 many(()=>pickN(rng(-12,12),4).map(v=>nv(v)),['su-cmp-neg','su-order'],L=>`From smallest to largest: ${L.map(x=>x.t).join(', ')}`),
 many(()=>pickN([-2.5,-0.5,-0.25,-1.5,0.5,1.25,2.5,-3.2,0.05,-0.05,1.5],4).map(v=>nv(v)),['su-cmp-neg','su-cmp-dec','su-order'],L=>`From smallest to largest: ${L.map(x=>x.t).join(', ')}`),
 ()=>{const base=pickN([0.3,0.35,0.5,0.55,0.8,0.85,1.2,1.25,2.4,2.45],3).sort((a,b)=>a-b),txt=a=>a.map(sg).join(', ');const good=txt(base),bad=[txt(base.slice().reverse()),txt([base[1],base[0],base[2]]),txt([base[0],base[2],base[1]])];
   return MC(big('📈'),`Which list is in order, <b>smallest first</b>?`,good,bad,[`Compare place by place: ${base.map(x=>x.toFixed(2)).join(' < ')}`],good,['su-order','su-cmp-dec']);},
 many(()=>pickN(fracPool,4),['su-cmp-frac','su-order'],L=>`Change them all to decimals: ${L.map(x=>x.t+' = '+r12(x.v)).join(', ')}`),
 ()=>{const L=pickN([-3.5,-0.5,0.25,1.5,2.5,-1.25,0.75,-2],3).sort((a,b)=>a-b),good=sg(L[1]),sorted=L.map(sg).join(', ');
   return MC(big('🤔'),`Which of these numbers is in the <b>middle</b> when they are put in order?`,good,[L[0],L[2]].map(sg).concat([]),[`In order: ${sorted}`,`The middle one is ${good}`],good,['su-order','su-cmp-neg','su-cmp-dec']);}
]));
/* comparing fractions */
const fr=(n,d)=>({v:n/d,t:n+'/'+d,n,d});
V('CF',mk([
 cmp2(()=>{const d=pick([5,8,10,12]),a=R(1,d-1),b=R(1,d-1);return a===b?null:[fr(a,d),fr(b,d)];},['su-cmp-frac'],(a,b)=>`Same denominator, so compare the numerators: ${a.n} and ${b.n}`),
 cmp2(()=>{const n=pick([1,2,3]),a=R(n+1,9),b=R(n+1,9);return a===b?null:[fr(n,a),fr(n,b)];},['su-cmp-frac'],(a,b)=>`Same numerator: the smaller the denominator, the bigger the fraction`),
 cmp2(()=>{const p=pick([[3,4,5,8],[2,3,3,5],[3,5,5,8],[5,6,7,9],[2,5,3,8],[4,5,7,10],[3,4,7,10]]);return[fr(p[0],p[1]),fr(p[2],p[3])];},['su-cmp-frac'],(a,b)=>`Common denominator ${a.d*b.d}: ${a.n*b.d}/${a.d*b.d} and ${b.n*a.d}/${a.d*b.d}`),
 ()=>{const yes=pickN([[3,5],[5,8],[2,3],[7,10],[3,4],[5,6],[4,7]],1)[0],no=pickN([[1,4],[1,3],[3,8],[2,5],[1,5],[3,10],[2,7]],3);
   return MC(big('🤔'),`Which fraction is <b>bigger than ½</b>?`,yes[0]+'/'+yes[1],no.map(x=>x[0]+'/'+x[1]),[`Half of ${yes[1]} is ${yes[1]/2}`,`${yes[0]} is more than half of ${yes[1]}`],yes[0]+'/'+yes[1],['su-cmp-frac']);},
 many(()=>pickN([[2,3],[3,5],[7,10],[5,8],[3,4],[4,5],[5,6],[7,12]],3).map(x=>fr(x[0],x[1])),['su-cmp-frac','su-order'],L=>`As decimals: ${L.map(x=>x.t+' ≈ '+(Math.round(x.v*100)/100)).join(', ')}`)
]));
/* numbers in between */
V('CT',mk([
 ()=>{const lo=R(1,8)/10,hi=r12(lo+0.1),good=r12(lo+R(1,9)/100),bad=pickN([r12(lo-0.05),r12(hi+0.05),lo,hi,r12(hi+0.01),r12(lo-0.01)].filter(x=>!(x>lo&&x<hi)),3);
   return MC(big('🤔'),`Which number is <b>between ${lo} and ${hi}</b>?`,sg(good),bad.map(sg),[`Write ${lo} as ${lo.toFixed(2)} and ${hi} as ${hi.toFixed(2)}`,`${sg(good)} is bigger than ${lo.toFixed(2)} and smaller than ${hi.toFixed(2)}`],sg(good),['su-between','su-cmp-dec']);},
 ()=>{const lo=-R(5,12),hi=lo+R(3,5),good=lo+R(1,hi-lo-1),bad=pickN([lo-1,hi+1,lo,hi,lo-2,hi+2],3);
   return MC(big('🤔'),`Which number is <b>between ${sg(lo)} and ${sg(hi)}</b>?`,sg(good),bad.map(sg),[`Between means bigger than ${sg(lo)} and smaller than ${sg(hi)}`,`${sg(good)} fits`],sg(good),['su-between','su-cmp-neg']);},
 ()=>{const yes=pick([[3,5],[5,8],[2,3],[7,10]]),no=pickN([[1,4],[1,3],[3,8],[4,5],[5,6],[1,2],[3,4]],3);
   return MC(big('🤔'),`Which fraction is <b>between ½ and ¾</b>?`,yes[0]+'/'+yes[1],no.map(x=>x[0]+'/'+x[1]),[`½ = 0.5 and ¾ = 0.75`,`${yes[0]}/${yes[1]} = ${r12(yes[0]/yes[1])}, which is between them`],yes[0]+'/'+yes[1],['su-between','su-cmp-frac']);}
]));
/* read a number line */
const nline=(lo,hi,minor,mark,labs)=>{const x0=24,x1=316,sx=v=>x0+(v-lo)/(hi-lo)*(x1-x0),n=Math.round((hi-lo)/minor);
  let s=`<svg viewBox="0 0 340 100" class="ch-svg" aria-hidden="true"><line x1="${x0-8}" y1="60" x2="${x1+8}" y2="60" stroke="#364fc7" stroke-width="3" stroke-linecap="round"/>`;
  for(let i=0;i<=n;i++){const v=r12(lo+i*minor),x=sx(v),lab=labs.some(l=>Math.abs(l-v)<1e-9);
    s+=`<line x1="${x}" y1="${lab?48:53}" x2="${x}" y2="${lab?72:67}" stroke="#364fc7" stroke-width="${lab?3:2}"/>`;
    if(lab)s+=`<text x="${x}" y="92" text-anchor="middle" font-size="17" font-weight="800" fill="#364fc7" font-family="Nunito,system-ui,sans-serif">${sg(v)}</text>`;}
  const mx=sx(mark);return s+`<path d="M${mx} 56 l-9 -20 h18 z" fill="#e5484d"/><text x="${mx}" y="24" text-anchor="middle" font-size="20" font-weight="900" fill="#e5484d" font-family="Nunito,system-ui,sans-serif">?</text></svg>`;};
const nlq=(lo,hi,minor,mark,labs,distract,tag,why)=>{const good=sg(mark),bad=pickN(distract.filter(x=>Math.abs(x-mark)>1e-9).map(sg).filter((x,i,a)=>a.indexOf(x)===i&&x!==good),3);if(bad.length<3)return null;
  return MC(nline(lo,hi,minor,mark,labs),`What number is the arrow pointing at?`,good,bad,[why],good,tag);};
V('NL',mk([
 ()=>{const lo=R(0,4)*10,mark=lo+R(1,9);return nlq(lo,lo+10,1,mark,[lo,lo+10],[mark-2,mark-1,mark+1,mark+2],['su-nline','su-cmp-int'],`Count the steps of 1 from ${lo}: the arrow is ${mark-lo} steps along`);},
 ()=>{const k=R(1,9),mark=k/10;return nlq(0,1,0.1,mark,[0,1],[(k-1)/10,(k+1)/10,k/100,(k+2)/10,(k-2)/10].filter(x=>x>=0&&x<=1),['su-nline','su-cmp-dec'],`There are 10 steps from 0 to 1, so each step is 0.1. The arrow is ${k} steps along`);},
 ()=>{const m=pick([-4,-3,-2,-1,1,2,3,4]);return nlq(-5,5,1,m,[-5,0,5],[-m,m-1,m+1,m-2,m+2],['su-nline','su-cmp-neg'],`Zero is in the middle. The arrow is ${Math.abs(m)} steps ${m<0?'left':'right'} of zero`);},
 ()=>{const W=R(1,9),k=R(1,9),mark=r12(W+k/10);return nlq(W,W+1,0.1,mark,[W,W+1],[(W*10+k-1)/10,(W*10+k+1)/10,W+k/100,(W*10+k+2)/10],['su-nline','su-cmp-dec'],`Each step is 0.1. The arrow is ${k} steps along from ${W}`);}
]));
/* how many whole numbers */
V('IB',mk([
 ()=>{const lo=R(-6,3),hi=lo+R(4,9);return N(big('🔢'),`How many <b>whole numbers</b> are between <b>${sg(lo)}</b> and <b>${sg(hi)}</b>? (Do not count ${sg(lo)} or ${sg(hi)}.)`,hi-lo-1,[`List them: ${rng(lo+1,Math.min(hi-1,lo+6)).map(sg).join(', ')}${hi-1>lo+6?', …':''}`,`${hi-lo-1} numbers`],`${hi-lo-1}`,['su-count-int','su-between']);},
 ()=>{const lo=R(1,8)+R(1,9)/10,hi=lo+R(3,7)+R(1,9)/10;let c=0;for(let n=-50;n<=50;n++)if(n>lo&&n<hi)c++;const L=rng(-50,50).filter(n=>n>lo&&n<hi);return N(big('🔢'),`How many <b>whole numbers</b> are between <b>${sg(r12(lo))}</b> and <b>${sg(r12(hi))}</b>?`,c,[`The whole numbers are ${L.map(sg).join(', ')}`],`${c}`,['su-count-int','su-between','su-cmp-dec']);},
 ()=>{const lo=R(-6,2),hi=lo+R(3,7),a=pick(['<','≤']),b=pick(['<','≤']);const L=rng(-30,30).filter(n=>(a==='<'?lo<n:lo<=n)&&(b==='<'?n<hi:n<=hi));return N(big('🔢'),`How many <b>integers</b> <b>x</b> satisfy <b>${sg(lo)} ${a} x ${b} ${sg(hi)}</b>?`,L.length,[`The integers are ${L.map(sg).join(', ')}`],`${L.length}`,['su-count-int','su-between','su-cmp-neg']);}
]));

/* ======================== NAMING NUMBER TYPES ======================== */
const isP=n=>{if(!Number.isInteger(n)||n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;};
const sqr=n=>Number.isInteger(n)&&n>0&&Math.round(Math.sqrt(n))**2===n;
const cub=n=>Number.isInteger(n)&&n>0&&Math.round(Math.cbrt(n))**3===n;
const tri=n=>{for(let k=1;k*(k+1)/2<=n;k++)if(k*(k+1)/2===n)return true;return false;};
const sf=n=>{for(let i=2;i*i<=n;i++)if(n%i===0)return i;return n;};
const PROP={
 even:{lab:'an even number',pl:'even numbers',ok:n=>Number.isInteger(n)&&n%2===0,why:n=>`${sg(n)} ÷ 2 = ${sg(n/2)} exactly, so it is even`,no:n=>`${sg(n)} ends in ${Math.abs(n)%10}, so it is not even`,t:'su-evenodd',e:'🎲'},
 odd:{lab:'an odd number',pl:'odd numbers',ok:n=>Number.isInteger(n)&&Math.abs(n)%2===1,why:n=>`${sg(n)} ends in ${Math.abs(n)%10}, so it is odd`,no:n=>`${sg(n)} is not odd`,t:'su-evenodd',e:'🎲'},
 prime:{lab:'a prime number',pl:'prime numbers',ok:isP,why:n=>`${n} has no factors except 1 and ${n}`,no:n=>n<2?`${n} is not prime`:`${n} = ${sf(n)} × ${n/sf(n)}, so it has other factors`,t:'su-prime',e:'🔍'},
 composite:{lab:'a composite number',pl:'composite numbers',ok:n=>Number.isInteger(n)&&n>=4&&!isP(n),why:n=>`${n} = ${sf(n)} × ${n/sf(n)}`,no:n=>`${n} is not composite`,t:'su-composite',e:'🧩'},
 square:{lab:'a square number',pl:'square numbers',ok:sqr,why:n=>`${Math.sqrt(n)} × ${Math.sqrt(n)} = ${n}`,no:n=>`${n} is not a whole number times itself`,t:'su-square',e:'🟦'},
 cube:{lab:'a cube number',pl:'cube numbers',ok:cub,why:n=>{const c=Math.round(Math.cbrt(n));return`${c} × ${c} × ${c} = ${n}`;},no:n=>`${n} is not a whole number multiplied by itself 3 times`,t:'su-cube',e:'🧊'},
 triangular:{lab:'a triangular number',pl:'triangular numbers',ok:tri,why:n=>{let k=1;while(k*(k+1)/2<n)k++;return`1 + 2 + … + ${k} = ${n}`;},no:n=>`${n} is not 1 + 2 + 3 + … for any run`,t:'su-tri',e:'🔺'},
 negative:{lab:'a negative number',pl:'negative numbers',ok:n=>n<0,why:n=>`${sg(n)} is less than 0`,no:n=>`${sg(n)} is not below 0`,t:'su-posneg',e:'🌡️'},
 positive:{lab:'a positive number',pl:'positive numbers',ok:n=>n>0,why:n=>`${sg(n)} is more than 0`,no:n=>`${sg(n)} is not above 0`,t:'su-posneg',e:'➕'},
 integer:{lab:'a whole number (an integer)',pl:'whole numbers (integers)',ok:n=>Number.isInteger(n),why:n=>`${sg(n)} has no decimal part`,no:n=>`${sg(n)} has a decimal part`,t:'su-intdec',e:'🔢'},
 decimal:{lab:'a decimal (not a whole number)',pl:'decimals (not whole numbers)',ok:n=>!Number.isInteger(n),why:n=>`${sg(n)} has a decimal part`,no:n=>`${sg(n)} is a whole number`,t:'su-intdec',e:'🔢'}
};
const MIXV=(()=>{const a=[];rng(-20,40).forEach(i=>{if(i)a.push(i);});for(let i=-150;i<=300;i++)if(i%10)a.push(i/10);return a;})();
const WH=(key,cands,not,more)=>()=>{const P=PROP[key],yes=cands.filter(P.ok),no=cands.filter(n=>!P.ok(n));if(yes.length<3||no.length<3)return null;
  const good=not?pick(no):pick(yes),oth=pickN(not?yes:no,3);
  return MC(big(P.e),`Which of these is ${not?'<b>NOT</b> ':''}<b>${P.lab}</b>?`,sg(good),oth.map(sg),[not?P.no(good):P.why(good)].concat(more?[more(good)]:[]),sg(good),[P.t].concat(more?[]:[]));};
const HM=(key,cands,total,extra)=>()=>{const P=PROP[key],yes=cands.filter(P.ok),no=cands.filter(n=>!P.ok(n)),k=R(1,Math.min(4,total-2));if(yes.length<k||no.length<total-k)return null;
  const L=sh(pickN(yes,k).concat(pickN(no,total-k))),ys=L.filter(P.ok);
  return N(ex(L.map(sg).join(' &nbsp; ')),`How many of these numbers are <b>${P.pl}</b>?`,k,[`The ${P.pl} are ${ys.map(sg).join(', ')}`],`${k}`,[P.t,'su-count'].concat(extra||[]));};
const pickKind=(n)=>`${n<0?'negative':'positive'} ${Number.isInteger(n)?'integer':'decimal'}`;
V('EO',mk([
 WH('even',rng(2,40)),WH('odd',rng(1,39)),
 ()=>{const n=R(10001,99999),good=n%2?'odd':'even';return MC(big('🎲'),`Is <b>${grp(n)}</b> even or odd?`,good,['even','odd'].filter(x=>x!==good),[`Look at the last digit: ${n%10}`,`${n%10} is ${good}, so ${grp(n)} is ${good}`],good,['su-evenodd']);},
 WH('even',rng(-30,30).filter(n=>n!==0),true),
 HM('even',rng(11,99),7),
 ()=>{const a=R(11,49),b=R(11,49),s=a+b,good=s%2?'odd':'even';return MC(big('🎲'),`Is <b>${a} + ${b}</b> even or odd?`,good,['even','odd'].filter(x=>x!==good),[`${a} + ${b} = ${s}`,`${s} is ${good}`],good,['su-evenodd']);},
 ()=>{const a=R(11,29),b=R(11,29),p=a*b,good=p%2?'odd':'even';return MC(big('🎲'),`Is <b>${a} × ${b}</b> even or odd?`,good,['even','odd'].filter(x=>x!==good),[`${a} is ${a%2?'odd':'even'} and ${b} is ${b%2?'odd':'even'}`,`odd × odd = odd, otherwise even`,`${a} × ${b} = ${p}`],good,['su-evenodd']);},
 WH('even',rng(-30,30).filter(n=>n!==0))
]));
V('PN',mk([
 WH('negative',rng(-12,12)),
 WH('positive',rng(-9,9).concat([0,0,0])),
 ()=>{const ts=pickN([-8,-5,-3,-1,0,2,4,7,9],4),good=ts.filter(t=>t<0);if(good.length!==1)return null;const g=sg(good[0])+'°C';return MC(big('🌡️'),`Which temperature is <b>below zero</b>?`,g,ts.filter(t=>t>=0).map(t=>sg(t)+'°C'),[`Below zero means a negative number`,`${g} is below 0`],g,['su-posneg']);},
 HM('negative',rng(-15,15).filter(n=>n!==0),7),
 ()=>{const good='neither positive nor negative';return MC(big('0️⃣'),`Is <b>0</b> positive, negative or neither?`,good,['positive','negative'],[`0 is not above 0 and not below 0`],good,['su-posneg']);}
]));
const INTS=rng(-20,60).filter(n=>n!==0),DECS=MIXV.filter(n=>!Number.isInteger(n)),FRS=['3/4','1/2','2/3','5/8','7/10','1/3'];
V('ID',mk([
 WH('integer',MIXV.filter(n=>Math.abs(n)<30)),
 WH('decimal',MIXV.filter(n=>Math.abs(n)<30)),
 ()=>{const good=pick(['3/4','1/2','2/3','5/8','7/10']),bad=pickN(rng(-12,25).filter(n=>n!==0),3).map(sg);return MC(big('🔢'),`Which of these is <b>NOT</b> a whole number?`,good,bad,[`${good} is a fraction between whole numbers`,`The other numbers are whole numbers`],good,['su-intdec','su-cmp-frac']);},
 HM('integer',MIXV.filter(n=>Math.abs(n)<30),7),
 ()=>{const good=sg(pick(DECS.filter(n=>n<0&&n>-20))),bad=pickN(MIXV.filter(n=>n>0||Number.isInteger(n)).filter(n=>Math.abs(n)<30),3).map(sg);return MC(big('🔢'),`Which of these is a <b>negative decimal</b>?`,good,bad,[`Negative: less than 0, and decimal: it has a decimal part`,`${good} is both`],good,['su-intdec','su-posneg']);},
 ()=>{const good=sg(pick(INTS.filter(n=>n<0))),bad=pickN(MIXV.filter(n=>n>0||!Number.isInteger(n)).filter(n=>Math.abs(n)<30),3).map(sg);return MC(big('🔢'),`Which of these is a <b>negative integer</b>?`,good,bad,[`Negative: less than 0, and integer: a whole number`,`${good} is both`],good,['su-intdec','su-posneg']);}
]));
/* primes */
const PRIMES100=rng(2,100).filter(isP);
V('PR',mk([
 WH('prime',rng(2,30)),
 WH('prime',rng(2,60),true),
 ()=>{const good=pick(PRIMES100.filter(p=>p>40)),tricky=pickN([49,51,57,77,87,91,119,133,143,119].filter(n=>n<=100||true),3);return MC(big('🔍'),`Which of these is a <b>prime number</b>?`,String(good),tricky.map(String),[`Check ${good}: no factors except 1 and ${good}`,`The others have factors: ${tricky.map(n=>`${n} = ${sf(n)} × ${n/sf(n)}`).join(', ')}`],String(good),['su-prime']);},
 WH('composite',rng(2,50)),
 HM('prime',rng(2,60),6),
 ()=>{const bad=pickN(rng(2,40).filter(n=>n!==1),3);return MC(big('🧩'),`Which number is <b>neither prime nor composite</b>?`,'1',bad.map(String),[`1 has only one factor, itself`,`Prime numbers have exactly two factors; composite numbers have more than two`],'1',['su-prime','su-composite']);},
 ()=>N(big('2️⃣'),`What is the <b>only even prime number</b>?`,2,[`Every other even number can be divided by 2, so it has more than two factors`],`2`,['su-prime','su-evenodd']),
 ()=>{const n=R(20,90);let p=n+1;while(!isP(p))p++;return N(big('🔍'),`What is the <b>smallest prime number bigger than ${n}</b>?`,p,[`Check ${n+1}, ${n+2}, … until one has no factors except 1 and itself`,`${p} is prime`],`${p}`,['su-prime']);},
 ()=>{const n=pick([51,57,87,91,119,133,143,161,187,53,59,61,67,71,73,79,83,89,97,101]),good=isP(n)?'prime':'composite';return MC(big('🔍'),`Is <b>${n}</b> prime or composite?`,good,['prime','composite'].filter(x=>x!==good),isP(n)?[`${n} has no factors except 1 and ${n}`]:[`${n} = ${sf(n)} × ${n/sf(n)}`],good,['su-prime','su-composite']);}
]));
/* squares and cubes */
V('SC',mk([
 WH('square',rng(2,100)),WH('cube',rng(2,130)),WH('square',rng(2,150),true),HM('square',rng(2,150),6),
 ()=>{const n=R(20,140),r=Math.floor(Math.sqrt(n))+1;return N(big('🟦'),`What is the <b>next square number after ${n}</b>?`,r*r,[`${r-1} × ${r-1} = ${(r-1)**2}, which is not bigger than ${n}${(r-1)**2>n?'':''}`,`${r} × ${r} = ${r*r}`],`${r*r}`,['su-square']);},
 WH('cube',rng(2,130),true),
 ()=>{const good=pick([64,729]),bad=pickN([16,25,36,49,81,100,125,216,343,512],3);return MC(big('🧊'),`Which number is <b>both</b> a square number <b>and</b> a cube number?`,String(good),bad.map(String),[good===64?`64 = 8 × 8 = 4 × 4 × 4`:`729 = 27 × 27 = 9 × 9 × 9`],String(good),['su-square','su-cube']);}
]));
/* factors and multiples */
const dv=(n,d)=>n%d===0;
V('FM',mk([
 ()=>{const n=pick([12,18,20,24,30,36,40,42,48,60]),good=pick(rng(2,n-1).filter(d=>dv(n,d))),bad=pickN(rng(2,n-1).filter(d=>!dv(n,d)),3);return MC(big('🔍'),`Which of these is a <b>factor of ${n}</b>?`,String(good),bad.map(String),[`${good} × ${n/good} = ${n}`],String(good),['su-factor']);},
 ()=>{const k=pick([3,4,6,7,8,9,12]),m=R(3,12),good=k*m,bad=pickN([good+1,good-1,good+2,good-2,good+k+1,good-k+1].filter(x=>x>0&&!dv(x,k)),3);return MC(big('✖️'),`Which of these is a <b>multiple of ${k}</b>?`,String(good),bad.map(String),[`${k} × ${m} = ${good}`],String(good),['su-multiple']);},
 ()=>{const n=pick([12,18,20,24,30,36,40,42,48,60]),good=pick(rng(2,n-1).filter(d=>!dv(n,d))),bad=pickN(rng(2,n-1).filter(d=>dv(n,d)),3);return MC(big('🔍'),`Which of these is <b>NOT</b> a factor of ${n}?`,String(good),bad.map(String),[`${n} ÷ ${good} = ${r12(n/good)}, not a whole number`],String(good),['su-factor']);},
 ()=>{const p=pick([[3,4],[2,5],[4,6],[3,5],[2,7],[6,9]]),l=p[0]*p[1]/(function g(a,b){return b?g(b,a%b):a;})(p[0],p[1]),good=l*R(1,Math.max(1,Math.floor(100/l))),bad=pickN(rng(10,120).filter(x=>(dv(x,p[0])!==dv(x,p[1]))),3);if(good>120)return null;return MC(big('✖️'),`Which of these is a multiple of <b>both ${p[0]} and ${p[1]}</b>?`,String(good),bad.map(String),[`${good} ÷ ${p[0]} = ${good/p[0]} and ${good} ÷ ${p[1]} = ${good/p[1]}`],String(good),['su-multiple']);},
 ()=>{const n=pick([12,16,18,20,24,28,30,36,40,45,48]);const f=rng(1,n).filter(d=>dv(n,d));return N(big('🔍'),`How many <b>factors</b> does <b>${n}</b> have?`,f.length,[`The factors of ${n} are ${f.join(', ')}`],`${f.length}`,['su-factor','su-count']);},
 ()=>{const good=pick([108,117,126,135,144,153,162,171,198,225,234,261,315,342]),bad=pickN([105,111,123,130,141,150,156,165,174,201,222,243].filter(x=>!dv(x,9)),3);const ds=String(good).split('').map(Number).reduce((a,b)=>a+b,0);return MC(big('✖️'),`Which of these is a <b>multiple of 9</b>?`,String(good),bad.map(String),[`Add the digits: ${String(good).split('').join(' + ')} = ${ds}`,`${ds} is in the 9 times table, so ${good} is a multiple of 9`],String(good),['su-multiple']);},
 ()=>{const a=pick([4,6,8,9,10,12,14,15,16,18]),b=a*R(3,8),good=`${a} is a factor of ${b}`;return MC(big('🔍'),`Which sentence is <b>true</b>?`,good,[`${a} is a multiple of ${b}`,`${b} is a factor of ${a}`,`${a} is a prime number`],[`${b} ÷ ${a} = ${b/a}, so ${a} divides into ${b}`],good,['su-factor','su-multiple']);},
 ()=>{const p=pick([[12,18],[8,12],[12,16],[18,24],[20,30],[24,36],[15,20],[16,24]]),hcf=R(0,1)===0,g=function f(a,b){return b?f(b,a%b):a;}(p[0],p[1]);const ans=hcf?g:p[0]*p[1]/g;return N(big('🧮'),hcf?`What is the <b>largest number that is a factor of both ${p[0]} and ${p[1]}</b>?`:`What is the <b>smallest number that is a multiple of both ${p[0]} and ${p[1]}</b>?`,ans,hcf?[`Factors of ${p[0]}: ${rng(1,p[0]).filter(d=>dv(p[0],d)).join(', ')}`,`Factors of ${p[1]}: ${rng(1,p[1]).filter(d=>dv(p[1],d)).join(', ')}`,`The biggest one they share is ${ans}`]:[`Multiples of ${p[0]}: ${rng(1,6).map(k=>k*p[0]).join(', ')}, …`,`Multiples of ${p[1]}: ${rng(1,6).map(k=>k*p[1]).join(', ')}, …`,`The first one they share is ${ans}`],`${ans}`,[hcf?'su-factor':'su-multiple']);}
]));
V('TR',mk([
 ()=>{const T=[6,10,15,21,28,36,45,55,66],good=pick(T),bad=pickN(rng(5,70).filter(n=>!tri(n)),3);return MC(big('🔺'),`Which of these is a <b>triangular number</b>?`,String(good),bad.map(String),[PROP.triangular.why(good)],String(good),['su-tri']);},
 ()=>{const k=R(3,9),t=k*(k+1)/2,nx=(k+1)*(k+2)/2;return N(big('🔺'),`The first triangular numbers are 1, 3, 6, 10, 15, … What is the <b>next triangular number after ${t}</b>?`,nx,[`The gaps grow by 1 each time: …, +${k}, +${k+1}`,`${t} + ${k+1} = ${nx}`],`${nx}`,['su-tri']);}
]));
const KINDS=['positive integer','negative integer','positive decimal','negative decimal'];
const ty=(cands,diffs)=>()=>{const n=pick(cands),good=pickKind(n);return MC(big('🔢'),`What type of number is <b>${sg(n)}</b>?`,good,KINDS.filter(k=>k!==good),[`${sg(n)} is ${n<0?'below 0, so it is negative':'above 0, so it is positive'}`,`It ${Number.isInteger(n)?'has no decimal part, so it is an integer':'has a decimal part, so it is a decimal'}`],good,['su-type','su-intdec','su-posneg']);};
V('TY',mk([ty(rng(-30,30).filter(n=>n),0),ty(DECS.filter(n=>Math.abs(n)<20),0),ty(MIXV.filter(n=>Math.abs(n)<30),0),ty([-0.05,-0.8,-0.25,0.04,0.007,-0.6,-12.5,0.3,-7,9,-0.35],0)]));
V('RP',mk([
 ()=>{const k=pick(['whole number','decimal','fraction','percentage']),txt={'whole number':String(R(2,60)),decimal:String(R(1,99)/10+R(0,1)/100||0.25),fraction:pick(['3/4','2/5','7/10','5/8','1/3']),percentage:pick([15,25,35,40,60,75,90])+'%'}[k],lab={'whole number':'a whole number',decimal:'a decimal',fraction:'a fraction',percentage:'a percentage'};
   return MC(big('🔢'),`How is <b>${txt}</b> written?`,lab[k],Object.keys(lab).filter(x=>x!==k).map(x=>lab[x]),[`${txt} ${k==='whole number'?'has no point, bar or % sign':k==='decimal'?'has a decimal point':k==='fraction'?'has a fraction bar':'has a % sign'}`],lab[k],['su-rep']);},
 ()=>{const good=pick(['3/4','2/5','7/10','5/8','1/3']),bad=pickN(['0.75','0.4','0.7','12','0.05','1.5','2.25'],3);return MC(big('🔢'),`Which of these is <b>NOT</b> written as a decimal?`,good,bad,[`${good} is written as a fraction`],good,['su-rep']);}
]));
V('IR',mk([
 ()=>{const good=pick(['√2','√3','√5','√7','√10','π']),bad=pickN(['√4','√9','√16','√25','0.5','3/4','0.25'],3);return MC(big('♾️'),`Which of these is an <b>irrational number</b>?`,good,bad,[`${good==='π'?'π':good} cannot be written as a fraction: its decimal never ends or repeats`],good,['su-irrational']);},
 ()=>{const good=pick(['√4','√9','√16','√25','√49','3/4','0.25']),bad=pickN(['√2','√3','√5','√7','√10','π'],3);return MC(big('♾️'),`Which of these is a <b>rational number</b>?`,good,bad,[/√/.test(good)?`${good} = ${Math.round(Math.sqrt(+good.slice(1)))}, a whole number`:`${good} is a fraction or a decimal that ends`],good,['su-irrational']);}
]));
/* "Which word describes N?" */
const WORDS=['even','odd','prime','composite','square','cube','triangular'];
const WP={even:PROP.even.ok,odd:PROP.odd.ok,prime:isP,composite:PROP.composite.ok,square:sqr,cube:cub,triangular:tri};
const ds=(lo,hi,only,mode)=>()=>{const n=mode==='special'?pick([4,9,16,25,36,49,64,81,100,121,144,8,27,125,216,6,10,15,21,28,45,55,2,3,5,7,11,13,17,19,23]):R(lo,hi);
  const yes=WORDS.filter(w=>WP[w](n)),no=WORDS.filter(w=>!WP[w](n));
  if(mode==='not'){if(yes.length<3||!no.length)return null;const good=pick(no);return MC(big('🔤'),`Which word does <b>NOT</b> describe <b>${n}</b>?`,good,pickN(yes,3),[`${n}: ${yes.join(', ')}`,`${n} is not ${good}`],good,['su-type'].concat(WORDS.includes(good)?[PROP[good].t]:[]));}
  const pool=only?yes.filter(w=>only.includes(w)):yes;if(!pool.length||no.length<3)return null;const good=pick(pool);
  return MC(big('🔤'),`Which word describes <b>${n}</b>?`,good,pickN(no,3),[PROP[good].why(n)],good,['su-type',PROP[good].t]);};
V('DS',mk([ds(2,30,null),ds(0,0,['prime','square','cube','triangular'],'special'),ds(0,0,null,'not-pre')]));
/* the last variant uses a fixed set of numbers with at least three true words */
VN.DS=3;
QT['DS~2']=()=>{const r=int(()=>{const n=pick([4,16,36,64,100,144]),yes=WORDS.filter(w=>WP[w](n)),no=WORDS.filter(w=>!WP[w](n));if(yes.length<3||!no.length)return null;const good=pick(no);return MC(big('🔤'),`Which word does <b>NOT</b> describe <b>${n}</b>?`,good,pickN(yes,3),[`${n} is ${yes.join(', ')}`,`${n} is not ${good}`],good,['su-type',PROP[good].t]);});r.v='DS.2';return r;};

/* boss mixes */
const MIXES={M1:['LM','ML','KG','GK','TN','MT','CX','KM','BG','MX','RL','MA','MB','MR','MS','PL'],M2:['CA','CB','CN','CS','CO','CF','CT','NL','IB','EO','PN','ID','PR','SC','FM','TY'],M3:['LM','ML','BG','MX','MA','MB','MR','MS','CB','CN','CO','CF','NL','PR','SC','FM','DS','CC','MW']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});

const SK=[
 ['Litres to millilitres','LM',[1,2,2,3,4]],['Millilitres to litres','ML',[2,3,3,4,5]],['Kilograms to grams','KG',[1,2,2,3,4]],['Grams to kilograms','GK',[2,3,3,4,5]],
 ['Tonnes and kilograms','TN',[3,4,5,5]],['Metres and centimetres','MT',[1,2,2,3,3]],['Centimetres and millimetres','CX',[1,2,2,3]],['Kilometres and metres','KM',[2,2,3,3,4]],
 ['Which amount is bigger?','BG',[3,4,4,5,5]],['Putting amounts in order','UO',[5,5,6]],['Mixed units','MX',[4,4,5,5,6]],['Choosing the best unit','CU',[1,1,2,2,3]],
 ['Units in real life','RL',[3,3,4,4,5,5]],['Cubic centimetres and litres','CC',[6,6,7,7]],
 ['Map distance to real metres','MA',[3,3,4,4]],['Map distance to real kilometres','MB',[4,5,5,6]],['Real distance to map length','MR',[5,5,6,6,7]],['Finding the map scale','MS',[6,6,7,7,8]],
 ['Plans and scales','PL',[2,2,3,3,4]],['Scale models','MD',[5,6,6,7]],['What does 1 cm stand for?','MF',[3,4,4]],['Map problems','MW',[6,7,7,8]],
 ['Comparing whole numbers','CA',[1,2,2]],['Comparing decimals','CB',[3,3,4,4,5,5]],['Comparing negative numbers','CN',[3,3,4,4,5]],['Choosing < > or =','CS',[2,3,3,4,4,5]],
 ['Putting numbers in order','CO',[3,4,4,5,5,6,5]],['Comparing fractions','CF',[3,4,5,4,6]],['Numbers in between','CT',[4,5,6]],['Reading a number line','NL',[3,3,4,5]],['Counting whole numbers','IB',[4,5,6]],
 ['Even and odd numbers','EO',[1,1,2,2,3,3,4,4]],['Positive and negative numbers','PN',[1,2,2,3,4]],['Integers and decimals','ID',[2,2,4,3,4,4]],
 ['Prime numbers','PR',[3,4,5,4,5,6,5,6,7]],['Square and cube numbers','SC',[3,4,4,5,5,5,7]],['Factors and multiples','FM',[3,3,4,5,5,4,5,6]],['Triangular numbers','TR',[6,7]],
 ['Name the type of number','TY',[3,3,4,4]],['Fraction, decimal or percentage','RP',[2,3]],['Rational and irrational','IR',[8,8]],['Which word describes it?','DS',[3,5,4]],
 ['Units boss mix','M1',null,6],['Compare and name boss mix','M2',null,6],['Size It Up boss mix','M3',null,8]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds_,dd])=>{if(ds_){if(ds_.length!==VN[k])throw new Error('difficulty count mismatch for '+k+': '+ds_.length+' vs '+VN[k]);ds_.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));}else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(String(s).replace('−','-'));return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__su={QT,POOL,ENT,VN,PROP};

REG.push({id:'sizeup',name:'Size It Up',emoji:'📏',color:'#1c7ed6',cat:'Basic Skills Practice',qmeta,
 desc:'Basic skills practice: change units (litres and ml, kg and g, metres, map scales), compare numbers (whole numbers, decimals, negatives, fractions), put them in order, and name what kind of number it is: prime, even, square, negative, decimal, integer and more. Every question is easy, medium or hard.',
 skills:['converting units','map scales','comparing numbers','ordering numbers','prime, even, square and cube numbers','factors and multiples','integers and decimals'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'Read the question. Some ask you to tap an answer. Others ask for a number: tap the box, use the calculator pad to work it out, then press ✓. Wrong? Keep trying: after three tries you get a hint.',
 art:'<div class="minibal" style="font-size:30px;color:#fff;font-weight:800">1 l = 1000 ml</div>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,retry:true,winTitle:'Size-it-up star!'});}});
})();
