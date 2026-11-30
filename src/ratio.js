/* ---------- Ratio Rally: GCSE ratio, proportion and rates of change ----------
   One question = one entry (see SK). Answers are numbers typed on the calculator pad; every question is built backwards from
   whole numbers so the answer is exact (at most 2 decimals). Every question carries tags (t) for the level header, the student profile and
   the GCSE map (tools/gcse-map-src.txt, game id: ratio). */
(function(){
const TAG={
 'rt-simplify':['simplify a ratio','化簡比'],'rt-unit':['ratio 1 : n','1 : n 形式'],'rt-compare':['compare ratios','比較比'],'rt-equiv':['equivalent ratios','等值比'],
 'rt-share':['share in a ratio','按比分配'],'rt-part':['one part known','已知一份'],'rt-diff':['using a difference','用差'],'rt-fraction':['ratio and fractions','比與分數'],'rt-three':['three-part ratio','三項比'],
 'rt-direct':['direct proportion','正比'],'rt-recipe':['recipes','食譜'],'rt-bestbuy':['best buy','最抵買'],'rt-inverse':['inverse proportion','反比'],
 'rt-direct-eq':['y = kx','y = kx'],'rt-inverse-eq':['y = k/x','y = k/x'],'rt-graph':['proportion graph','正比圖像'],
 'rt-metric':['metric units','公制單位'],'rt-time':['time','時間'],'rt-money':['currency','貨幣'],'rt-compound':['compound units','複合單位'],'rt-map':['map scale','地圖比例尺'],
 'rt-speed':['speed','速度'],'rt-density':['density','密度'],'rt-pressure':['pressure','壓強'],'rt-similar':['similar shapes','相似圖形'],'rt-sf-area':['area and volume scale factors','面積體積比例'],
 'rt-total':['find a total','求總數'],'rt-missing':['find a missing value','求缺失數值'],'rt-word':['real-life problem','生活應用'],'rt-unit-price':['unit price','單價'],'rt-decimals':['decimals','小數'],
 'rt-squared':['squared','平方'],'rt-cubed':['cubed','立方']
};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'ratio',en:TAG[k][0],zh:TAG[k][1]};});

/* ---------- helpers ---------- */
const r6=x=>Math.round(x*1e6)/1e6,r2=x=>Math.round(x*100+1e-9)/100,f=x=>String(r2(x));
const int=g=>{let r;for(let i=0;i<400;i++){r=g();if(r)return r;}return g()||{};};
const X=(steps,res)=>steps.join('<br>')+'<br><b>Answer: '+res+'</b>';
const O=(vis,q,ans,steps,res,t,extra)=>Object.assign({vis,q,ans:r6(ans),ex:X(steps,res),t},extra||{});
const g2=(a,b)=>b?g2(b,a%b):Math.abs(a);
const sum=a=>a.reduce((s,x)=>s+x,0);
const dec=x=>Math.abs(x*100-Math.round(x*100))<1e-9;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
const COL=['#74c0fc','#ffd43b','#8ce99a','#ffa8a8'];
const P_=x=>'£'+(+x).toFixed(2);
const rat=a=>a.join(' : ');
const NM=['Ali','Bea','Cai','Dev','Eve','Fay','Gus','Hal','Ina','Jo'];
const two=()=>{const a=shuf(NM);return[a[0],a[1],a[2]];};
const ITEMS=[['pens','pen',0.6],['apples','apple',0.4],['cakes','cake',1.5],['tickets','ticket',2.5],['notebooks','notebook',1.2],['oranges','orange',0.5]];
/* a bar cut into parts, one colour per part; labels optional */
const barV=(parts,labs)=>{const t=sum(parts),W=240;let x=10,g='';parts.forEach((p,i)=>{const w=W*p/t;g+=`<rect x="${x.toFixed(1)}" y="12" width="${w.toFixed(1)}" height="34" fill="${COL[i%4]}" class="rt-r"/><text x="${(x+w/2).toFixed(1)}" y="34" class="rt-t" text-anchor="middle">${labs?labs[i]:p}</text>`;x+=w;});
  return `<svg viewBox="0 0 260 58" class="an-svg rt-svg">${g}</svg>`;};
const tableV=(h,rows)=>`<table class="st-tbl"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const big=e=>`<div class="ch-big">${e}</div>`;

const QT={},VN={};const V=(id,arr)=>{VN[id]=arr.length;QT[id]=()=>{const i=R(0,arr.length-1),r=arr[i]();r.v=id+'.'+i;return r;};arr.forEach((g,i)=>{QT[id+'~'+i]=()=>{const r=g();r.v=id+'.'+i;return r;};});};
const mk=arr=>arr.map(g=>()=>int(g));
/* a random ratio in simplest form and a multiplier */
const SR=(n,lo,hi)=>{for(let k=0;k<200;k++){const a=Array.from({length:n},()=>R(lo,hi));if(a.reduce(g2)===1&&new Set(a).size>1)return a;}return n===2?[2,3]:[2,3,5];};

/* ===== simplifying ===== */
V('RS',mk([
 ()=>{const[a,b]=SR(2,1,9),k=R(2,9);return O(big('➗'),`Simplify <b>${a*k} : ${b*k}</b> by dividing both parts by the same number. Fill the gap: ${a*k} : ${b*k} = <b>?</b> : ${b}`,a,[`Divide both parts by ${k}`,`${a*k} ÷ ${k} = ${a}, ${b*k} ÷ ${k} = ${b}`],`${a} : ${b}`,['rt-simplify']);},
 ()=>{const[a,b]=SR(2,2,12),k=R(2,8);return O(big('➗'),`Simplify <b>${a*k} : ${b*k}</b> to its simplest form. Fill the gap: ${a*k} : ${b*k} = ${a} : <b>?</b>`,b,[`The highest common factor of ${a*k} and ${b*k} is ${k}`,`${b*k} ÷ ${k} = ${b}`],`${a} : ${b}`,['rt-simplify']);},
 ()=>{const[a,b,c]=SR(3,1,9),k=R(2,7);return O(big('➗'),`Simplify <b>${a*k} : ${b*k} : ${c*k}</b>. Fill the gap: ${a*k} : ${b*k} : ${c*k} = ${a} : ${b} : <b>?</b>`,c,[`Divide every part by ${k}`,`${c*k} ÷ ${k} = ${c}`],`${a} : ${b} : ${c}`,['rt-simplify','rt-three']);},
 ()=>{const[a,b]=SR(2,1,7),k=R(2,6),m=pick([[1,100,'m','cm'],[1,1000,'kg','g'],[1,1000,'km','m']]);return O(big('📏'),`Simplify the ratio <b>${a*k} ${m[2]} : ${b*k*m[1]} ${m[3]}</b>. First write both in ${m[3]}. Fill the gap: ${a*k*m[1]} : ${b*k*m[1]} = <b>?</b> : ${b}`,a,[`Change ${a*k} ${m[2]} into ${a*k*m[1]} ${m[3]}`,`Divide both by ${k*m[1]}`],`${a} : ${b}`,['rt-simplify']);},
 ()=>{const[a,b]=SR(2,1,5);if(a%2&&b%2&&false)return 0;return O(big('➗'),`Write the ratio <b>${a/2} : ${b/2}</b> using whole numbers. Fill the gap: ${a/2} : ${b/2} = ${a} : <b>?</b>`,b,[`Multiply both parts by 2`,`${b/2} × 2 = ${b}`],`${a} : ${b}`,['rt-simplify','rt-decimals']);}
]));
/* ===== 1 : n ===== */
V('RU',mk([
 ()=>{const a=pick([2,4,5,8]),n=pick([2,2.5,3,4,5,1.5]),b=a*n;if(b%1)return 0;return O(big('1️⃣'),`Write <b>${a} : ${b}</b> in the form <b>1 : n</b>. Find n.`,n,[`Divide both parts by ${a}`,`${b} ÷ ${a} = ${n}`],`1 : ${n}`,['rt-unit','rt-decimals']);},
 ()=>{const a=pick([4,5,8,10,20]),n=pick([2,3,4,5,6,1.5,2.5]),b=a*n;if(b%1)return 0;return O(big('1️⃣'),`Write <b>${a} : ${b}</b> in the form <b>1 : n</b>. Find n.`,n,[`Divide both parts by ${a}`,`${b} ÷ ${a} = ${n}`],`1 : ${n}`,['rt-unit']);},
 ()=>{const b=pick([2,4,5,8,10]),n=pick([2,3,4,5,1.5,2.5]),a=b*n;if(a%1)return 0;return O(big('1️⃣'),`Write <b>${a} : ${b}</b> in the form <b>n : 1</b>. Find n.`,n,[`Divide both parts by ${b}`,`${a} ÷ ${b} = ${n}`],`${n} : 1`,['rt-unit','rt-decimals']);},
 ()=>{const a=pick([2,4,5,10,20,25]),n=pick([2,3,4,5,8,10]),b=a*n;return O(big('🥛'),`A drink is made with ${a} ml of squash to ${b} ml of water. Write the ratio of squash to water as <b>1 : n</b>. Find n.`,n,[`Divide both parts by ${a}`,`${b} ÷ ${a} = ${n}`],`1 : ${n}`,['rt-unit','rt-word']);}
]));
/* ===== equivalent and comparing ===== */
V('RC',mk([
 ()=>{const[a,b]=SR(2,1,9),k=R(2,9),k2=R(2,9);return O(big('⚖️'),`Fill the gap in the equivalent ratios: <b>${a} : ${b} = ${a*k} : ?</b>`,b*k,[`Multiply by ${k}`,`${b} × ${k}`],String(b*k),['rt-equiv','rt-missing']);},
 ()=>{const[a,b]=SR(2,2,9),k=R(2,9);return O(big('⚖️'),`Fill the gap: <b>${a} : ${b} = ? : ${b*k}</b>`,a*k,[`${b} × ${k} = ${b*k}, so multiply the first part by ${k} too`,`${a} × ${k}`],String(a*k),['rt-equiv','rt-missing']);},
 ()=>{const a=R(2,9),b=R(a+1,12),c=R(2,9),d=R(c+1,12);const x=a/b,y=c/d;if(x===y)return 0;return O(big('⚖️'),`Which ratio is <b>bigger</b> as a fraction? Ratio 1 is <b>${a} : ${b}</b> and ratio 2 is <b>${c} : ${d}</b>. Type 1 or 2. (Compare ${a}/${b} and ${c}/${d}.)`,x>y?1:2,[`${a}/${b} = ${f(x*100)}%, ${c}/${d} = ${f(y*100)}%`],x>y?'Ratio 1':'Ratio 2',['rt-compare']);}
]));
/* ===== sharing ===== */
const MONEY=['£','£','£'];
V('RH',mk([
 ()=>{const[a,b]=SR(2,1,7),k=R(2,12),T=(a+b)*k;return O(barV([a,b],[a,b]),`Share <b>£${T}</b> in the ratio <b>${a} : ${b}</b>. How much is the <b>larger</b> share?`,Math.max(a,b)*k,[`${a} + ${b} = ${a+b} parts`,`1 part = ${T} ÷ ${a+b} = £${k}`,`Larger share: ${Math.max(a,b)} × ${k}`],`£${Math.max(a,b)*k}`,['rt-share']);},
 ()=>{const[a,b]=SR(2,1,7),k=R(2,12),T=(a+b)*k;return O(barV([a,b],[a,b]),`Share <b>£${T}</b> in the ratio <b>${a} : ${b}</b>. How much is the <b>smaller</b> share?`,Math.min(a,b)*k,[`${a} + ${b} = ${a+b} parts`,`1 part = ${T} ÷ ${a+b} = £${k}`,`Smaller share: ${Math.min(a,b)} × ${k}`],`£${Math.min(a,b)*k}`,['rt-share']);},
 ()=>{const[n1,n2]=two(),[a,b]=SR(2,2,8),k=R(2,10),T=(a+b)*k,i=R(0,1);const N=[n1,n2],A=[a,b];return O(barV([a,b],[N[0]+' '+a,N[1]+' '+b]),`${n1} and ${n2} share <b>${T} sweets</b> in the ratio <b>${a} : ${b}</b>. How many sweets does <b>${N[i]}</b> get?`,A[i]*k,[`${a} + ${b} = ${a+b} parts`,`1 part = ${T} ÷ ${a+b} = ${k}`,`${N[i]}: ${A[i]} × ${k}`],String(A[i]*k),['rt-share','rt-word']);},
 ()=>{const[a,b]=SR(2,1,8),k=R(2,15),T=(a+b)*k;return O(barV([a,b],[a,b]),`Share <b>£${T}</b> in the ratio <b>${a} : ${b}</b>. How much <b>more</b> is the larger share than the smaller share?`,Math.abs(a-b)*k,[`1 part = ${T} ÷ ${a+b} = £${k}`,`Shares: £${a*k} and £${b*k}`,`Difference = ${Math.abs(a-b)} × ${k}`],`£${Math.abs(a-b)*k}`,['rt-share','rt-diff']);},
 ()=>{const[a,b]=SR(2,2,9),k=R(2,9)*2.5,T=(a+b)*k;if(!dec(k)||!dec(T))return 0;return O(barV([a,b],[a,b]),`Share <b>${P_(T)}</b> in the ratio <b>${a} : ${b}</b>. How much is the larger share?`,Math.max(a,b)*k,[`1 part = ${P_(T)} ÷ ${a+b} = ${P_(k)}`,`${Math.max(a,b)} × ${P_(k)}`],`${P_(Math.max(a,b)*k)}`,['rt-share','rt-decimals']);},
 ()=>{const[a,b]=SR(2,1,6),m=R(2,6),T=(a+b)*m*10;return O(big('🧪'),`Concrete is made from cement and sand in the ratio <b>${a} : ${b}</b>. How many kg of cement are in <b>${T} kg</b> of concrete? (Cement is the first part.)`,a*m*10,[`${a} + ${b} = ${a+b} parts`,`1 part = ${T} ÷ ${a+b} = ${m*10} kg`,`Cement: ${a} × ${m*10}`],`${a*m*10} kg`,['rt-share','rt-word']);}
]));
/* ===== one part known ===== */
V('RF',mk([
 ()=>{const[a,b]=SR(2,2,8),k=R(2,9);return O(barV([a,b],['boys '+a,'girls '+b]),`The ratio of boys to girls is <b>${a} : ${b}</b>. There are <b>${a*k} boys</b>. How many <b>girls</b> are there?`,b*k,[`${a} parts = ${a*k}, so 1 part = ${k}`,`Girls: ${b} × ${k}`],String(b*k),['rt-part']);},
 ()=>{const[a,b]=SR(2,2,8),k=R(2,9);return O(barV([a,b],['cats '+a,'dogs '+b]),`The ratio of cats to dogs is <b>${a} : ${b}</b>. There are <b>${b*k} dogs</b>. How many <b>cats</b> are there?`,a*k,[`${b} parts = ${b*k}, so 1 part = ${k}`,`Cats: ${a} × ${k}`],String(a*k),['rt-part']);},
 ()=>{const[a,b]=SR(2,2,8),k=R(2,9);return O(barV([a,b],['red '+a,'blue '+b]),`Red and blue counters are in the ratio <b>${a} : ${b}</b>. There are <b>${a*k} red</b> counters. How many counters are there <b>altogether</b>?`,(a+b)*k,[`1 part = ${a*k} ÷ ${a} = ${k}`,`${a+b} parts altogether = ${a+b} × ${k}`],String((a+b)*k),['rt-part','rt-total']);},
 ()=>{const[a,b]=SR(2,3,9),k=R(2,8),n=pick(['Ali','Bea','Cai']),m=pick(['Dev','Eve','Fay']);return O(barV([a,b],[n+' '+a,m+' '+b]),`${n} and ${m} share money in the ratio <b>${a} : ${b}</b>. ${m} gets <b>£${b*k}</b>. How much <b>less</b> or more does ${n} get? (Give the difference.)`,Math.abs(a-b)*k,[`1 part = ${b*k} ÷ ${b} = £${k}`,`${n}: £${a*k}`,`Difference: £${Math.abs(a*k-b*k)}`],`£${Math.abs(a-b)*k}`,['rt-part','rt-diff']);}
]));
/* ===== using a difference ===== */
V('RD',mk([
 ()=>{const[a,b]=SR(2,1,9);if(a===b)return 0;const[s,l]=[Math.min(a,b),Math.max(a,b)],k=R(2,12);return O(barV([s,l],[s,l]),`Two amounts are in the ratio <b>${s} : ${l}</b>. The larger is <b>£${(l-s)*k} more</b> than the smaller. Find the <b>larger</b> amount.`,l*k,[`Difference in parts: ${l} − ${s} = ${l-s}`,`${l-s} parts = £${(l-s)*k}, so 1 part = £${k}`,`Larger: ${l} × ${k}`],`£${l*k}`,['rt-diff']);},
 ()=>{const[a,b]=SR(2,1,9);if(a===b)return 0;const[s,l]=[Math.min(a,b),Math.max(a,b)],k=R(2,12);return O(barV([s,l],[s,l]),`The ratio of two lengths is <b>${s} : ${l}</b>. They differ by <b>${(l-s)*k} cm</b>. Find the <b>smaller</b> length.`,s*k,[`${l} − ${s} = ${l-s} parts = ${(l-s)*k} cm`,`1 part = ${k} cm`,`Smaller: ${s} × ${k}`],`${s*k} cm`,['rt-diff']);},
 ()=>{const[a,b]=SR(2,2,9);if(a===b)return 0;const[s,l]=[Math.min(a,b),Math.max(a,b)],k=R(2,10);return O(barV([s,l],[s,l]),`Ali and Bea share sweets in the ratio <b>${s} : ${l}</b>. Bea has <b>${(l-s)*k} more</b> than Ali. How many sweets are there <b>altogether</b>?`,(l+s)*k,[`1 part = ${(l-s)*k} ÷ ${l-s} = ${k}`,`${s+l} parts = ${s+l} × ${k}`],String((s+l)*k),['rt-diff','rt-total']);}
]));
/* ===== ratio and fractions ===== */
V('RR',mk([
 ()=>{const[a,b]=SR(2,1,8),T=a+b;return O(barV([a,b],[a,b]),`Red and blue beads are in the ratio <b>${a} : ${b}</b>. What fraction are red? Type the <b>denominator</b> of the fraction (the fraction is <b>${a}/?</b>).`,T,[`${a} + ${b} = ${T} parts altogether`,`Red is ${a} out of ${T}`],`${a}/${T}`,['rt-fraction']);},
 ()=>{const T=pick([5,7,8,9,10,11,12]),a=R(1,T-1);if(g2(a,T)>1)return 0;return O(barV([a,T-a],[a+'/'+T,'?']),`<b>${a}/${T}</b> of a class are boys. The ratio of boys to girls is <b>${a} : ?</b>. Find the missing number.`,T-a,[`Girls are ${T-a}/${T}`,`${a} : ${T-a}`],`${a} : ${T-a}`,['rt-fraction','rt-missing']);},
 ()=>{const[a,b]=SR(2,1,8),T=a+b,k=R(2,9);return O(barV([a,b],[a,b]),`Ali and Bea share a prize in the ratio <b>${a} : ${b}</b>. Ali gets <b>${a}/${T}</b> of the prize. The prize is <b>£${T*k}</b>. How much does Ali get?`,a*k,[`${a}/${T} of £${T*k}`,`${T*k} ÷ ${T} × ${a}`],`£${a*k}`,['rt-fraction','rt-share']);}
]));
/* ===== three parts ===== */
V('RT',mk([
 ()=>{const[a,b,c]=SR(3,1,6),k=R(2,9),T=(a+b+c)*k;return O(barV([a,b,c],[a,b,c]),`Share <b>£${T}</b> in the ratio <b>${a} : ${b} : ${c}</b>. How much is the <b>largest</b> share?`,Math.max(a,b,c)*k,[`${a} + ${b} + ${c} = ${a+b+c} parts`,`1 part = ${T} ÷ ${a+b+c} = £${k}`,`Largest: ${Math.max(a,b,c)} × ${k}`],`£${Math.max(a,b,c)*k}`,['rt-three','rt-share']);},
 ()=>{const[a,b,c]=SR(3,1,6),k=R(2,9),T=(a+b+c)*k,j=R(0,2),A=[a,b,c];return O(barV([a,b,c],[a,b,c]),`Share <b>£${T}</b> in the ratio <b>${a} : ${b} : ${c}</b>. How much is the <b>${['first','second','third'][j]}</b> share?`,A[j]*k,[`${a+b+c} parts, 1 part = £${k}`,`${A[j]} × ${k}`],`£${A[j]*k}`,['rt-three','rt-share']);},
 ()=>{const[a,b,c]=SR(3,2,7),k=R(2,8),j=R(0,2),A=[a,b,c];return O(barV([a,b,c],['A '+a,'B '+b,'C '+c]),`The angles of a shape are in the ratio <b>${a} : ${b} : ${c}</b>. The part for <b>${'ABC'[j]}</b> is <b>${A[j]*k}</b>. Find the <b>total</b>.`,(a+b+c)*k,[`1 part = ${A[j]*k} ÷ ${A[j]} = ${k}`,`${a+b+c} parts = ${a+b+c} × ${k}`],String((a+b+c)*k),['rt-three','rt-part','rt-total']);},
 ()=>{const[a,b,c]=SR(3,1,6),k=R(2,9),T=(a+b+c)*k,k2=Math.floor(R(0,1));const A=[a,b,c];const mx=Math.max(...A),mn=Math.min(...A);if(mx===mn)return 0;return O(barV([a,b,c],[a,b,c]),`<b>${T}</b> people are in three groups in the ratio <b>${a} : ${b} : ${c}</b>. How many <b>more</b> people are in the largest group than the smallest group?`,(mx-mn)*k,[`1 part = ${T} ÷ ${a+b+c} = ${k}`,`${mx} − ${mn} = ${mx-mn} parts`,`${mx-mn} × ${k}`],String((mx-mn)*k),['rt-three','rt-diff']);}
]));
/* ===== direct proportion ===== */
V('PD',mk([
 ()=>{const[pl,sg,p]=pick(ITEMS),n=R(2,6),m=R(7,12),c=p*n;return O(big('🛒'),`<b>${n} ${pl}</b> cost <b>${P_(c)}</b>. How much do <b>${m} ${pl}</b> cost?`,p*m,[`1 ${sg} = ${P_(c)} ÷ ${n} = ${P_(p)}`,`${m} × ${P_(p)}`],`${P_(p*m)}`,['rt-direct','rt-word','rt-unit-price']);},
 ()=>{const[pl,sg,p]=pick(ITEMS),n=R(2,5),m=n*R(2,5),c=p*n;return O(big('🛒'),`<b>${n} ${pl}</b> cost <b>${P_(c)}</b>. How much do <b>${m} ${pl}</b> cost?`,p*m,[`${m} ÷ ${n} = ${m/n} times as many`,`${P_(c)} × ${m/n}`],`${P_(p*m)}`,['rt-direct','rt-word']);},
 ()=>{const sp=pick([12,15,20,30,40]),h=R(2,6),H=h+R(1,4);return O(big('⚙️'),`A machine makes <b>${sp*h} parts</b> in <b>${h} hours</b>. How many parts does it make in <b>${H} hours</b>? (Same rate.)`,sp*H,[`Per hour: ${sp*h} ÷ ${h} = ${sp}`,`${sp} × ${H}`],String(sp*H),['rt-direct','rt-word']);},
 ()=>{const e=pick([[ 'litres of paint','m²',1],['kg of flour','loaves',1]]),a=R(2,6),k=R(3,9),b=R(2,5)*a;return O(big('🎨'),`<b>${a} litres</b> of paint cover <b>${a*k} m²</b>. How many m² does <b>${b} litres</b> cover?`,b*k,[`1 litre covers ${k} m²`,`${b} × ${k}`],`${b*k} m²`,['rt-direct','rt-word']);},
 ()=>{const k=R(2,9),a=R(3,8),b=a+R(2,6),c=a*k;return O(big('⛽'),`A car uses <b>${a*k} litres</b> of petrol to drive <b>${a*10} miles</b>. How many litres does it use to drive <b>${b*10} miles</b>?`,b*k,[`${a*10} miles uses ${a*k} litres`,`10 miles uses ${k} litres`,`${b*10} miles: ${b} × ${k}`],`${b*k} litres`,['rt-direct','rt-word']);}
]));
/* ===== recipes ===== */
V('PR',mk([
 ()=>{const s=pick([4,6,8]),k=R(2,3),A=R(2,5)*s;return O(big('🍰'),`A recipe for <b>${s} people</b> uses <b>${A} g</b> of flour. How much flour is needed for <b>${s*k} people</b>?`,A*k,[`${s*k} ÷ ${s} = ${k} times as many people`,`${A} × ${k}`],`${A*k} g`,['rt-recipe','rt-direct']);},
 ()=>{const s=pick([2,4,6]),k=pick([3,5]),per=R(2,6)*5;return O(big('🍪'),`A recipe for <b>${s} people</b> uses <b>${per*s} g</b> of butter. How much butter is needed for <b>${s+k} people</b>?`,per*(s+k),[`1 person: ${per*s} ÷ ${s} = ${per} g`,`${s+k} × ${per}`],`${per*(s+k)} g`,['rt-recipe','rt-direct']);},
 ()=>{const s=pick([4,6,8]),per=R(2,6)*10,have=s*per*pick([2,3]);return O(big('🥣'),`A recipe for <b>${s}</b> uses <b>${s*per} ml</b> of milk. Dan has only <b>${have} ml</b> of milk. How many people can he make the recipe for?`,have/per,[`1 person needs ${s*per} ÷ ${s} = ${per} ml`,`${have} ÷ ${per}`],String(have/per),['rt-recipe','rt-direct','rt-missing']);},
 ()=>{const s=pick([4,6,8,10]),m=pick([2,3,5]),g=s/2*m,n=s*pick([2,3,5]);return O(big('🧁'),`A recipe for <b>${s} buns</b> needs <b>${g} eggs</b>. How many eggs are needed for <b>${n} buns</b>?`,g*n/s,[`${n} ÷ ${s} = ${n/s} times the recipe`,`${g} × ${n/s}`],String(g*n/s),['rt-recipe','rt-direct']);}
]));
/* ===== best buys ===== */
V('PB',mk([
 ()=>{const n=R(3,12),p=R(2,9)*5,u=p/n;const w=n*p;if(!dec(w/n))return 0;return O(big('🏷️'),`<b>${n} pencils</b> cost <b>${n*p} pence</b>. What is the price of <b>1 pencil</b> in pence?`,p,[`${n*p} ÷ ${n}`],`${p}p`,['rt-bestbuy','rt-unit-price']);},
 ()=>{const w1=pick([250,500]),p1=pick([90,120,140,160,180]),mult=pick([2,3]),w2=w1*mult,p2=Math.round(p1*mult*pick([.85,.9,.95,1.05,1.1])),c1=p1/w1,c2=p2/w2;if(Math.abs(c1-c2)<1e-6)return 0;return O(tableV(['Pack','Size','Price'],[['A',w1+' g',p1+'p'],['B',w2+' g',p2+'p']]),`Which pack is <b>better value</b>? Work out the price of <b>${w1*mult} g</b> for pack A, then compare. Type <b>1</b> if pack A is better value, <b>2</b> if pack B is.`,c1<c2?1:2,[`Pack A: ${p1}p for ${w1} g, so ${p1*mult}p for ${w2} g`,`Pack B: ${p2}p for ${w2} g`,c1<c2?'A is cheaper':'B is cheaper'],c1<c2?'Pack A':'Pack B',['rt-bestbuy','rt-unit-price']);},
 ()=>{const w=pick([200,250,400,500]),per100=R(8,30),P=per100*w/100;if(P%1)return 0;return O(big('🥫'),`A <b>${w} g</b> tin costs <b>${P} pence</b>. Work out the price per <b>100 g</b>, in pence.`,per100,[`${w} g = ${w/100} lots of 100 g`,`${P} ÷ ${w/100}`],`${per100}p`,['rt-bestbuy','rt-unit-price']);},
 ()=>{const k=R(3,9),n1=R(2,5),n2=n1+R(2,4),p1=k*n1,p2=Math.round(k*n2*pick([.9,1.1]));if(p2/n2===p1/n1)return 0;return O(tableV(['Offer','Items','Price'],[['A',n1,'£'+p1],['B',n2,'£'+p2]]),`Which offer is <b>cheaper per item</b>? Type <b>1</b> for offer A or <b>2</b> for offer B.`,p1/n1<p2/n2?1:2,[`A: £${p1} ÷ ${n1} = £${f(p1/n1)} each`,`B: £${p2} ÷ ${n2} = £${f(p2/n2)} each`],p1/n1<p2/n2?'Offer A':'Offer B',['rt-bestbuy','rt-unit-price']);},
 ()=>{const n=pick([3,4,5]),c=R(2,6)*n,m=n*2,pay=c*3;return O(big('💷'),`<b>${n} kg</b> of potatoes cost <b>£${c}</b>. How many kg can you buy for <b>£${pay}</b>?`,n*3,[`£${c} buys ${n} kg`,`£${pay} is ${3} times as much`,`${n} × 3`],`${n*3} kg`,['rt-bestbuy','rt-direct']);}
]));
/* ===== inverse proportion ===== */
V('PI',mk([
 ()=>{const w=R(2,6),d=R(6,12),m=w*R(2,3);const T=w*d;if(T%m)return 0;return O(big('👷'),`<b>${w} workers</b> build a wall in <b>${d} days</b>. How many days would <b>${m} workers</b> take? (All work at the same rate.)`,T/m,[`Total work = ${w} × ${d} = ${T} worker-days`,`${T} ÷ ${m}`],`${T/m} days`,['rt-inverse']);},
 ()=>{const w=pick([4,6,8,12]),d=R(3,9),m=pick([2,3,4,6]);const T=w*d;if(T%m||m===w)return 0;return O(big('🧑‍🌾'),`<b>${w} people</b> dig a field in <b>${d} hours</b>. How long would it take <b>${m} people</b>?`,T/m,[`${w} × ${d} = ${T} person-hours`,`${T} ÷ ${m}`],`${T/m} hours`,['rt-inverse']);},
 ()=>{const s=pick([20,30,40,60]),t=pick([2,3,4,6]),s2=pick([10,15,24,30,60,80,120]);const D=s*t;if(D%s2)return 0;return O(big('🚗'),`A journey takes <b>${t} hours</b> at <b>${s} mph</b>. How many hours does it take at <b>${s2} mph</b>?`,D/s2,[`Distance = ${s} × ${t} = ${D} miles`,`${D} ÷ ${s2}`],`${f(D/s2)} hours`,['rt-inverse','rt-speed']);},
 ()=>{const p=pick([3,4,6,8]),d=pick([5,6,8,9,10]),q=pick([2,3,4,6,9,12]);const T=p*d;if(T%q||q===p)return 0;return O(big('🍕'),`A bag of food feeds <b>${p} dogs</b> for <b>${d} days</b>. How many days will it feed <b>${q} dogs</b>?`,T/q,[`${p} × ${d} = ${T} dog-days`,`${T} ÷ ${q}`],`${T/q} days`,['rt-inverse','rt-word']);}
]));
/* ===== proportion equations ===== */
V('PE',mk([
 ()=>{const k=R(2,9),x=R(2,8);return O(big('📈'),`<b>y</b> is directly proportional to <b>x</b>. When x = ${x}, y = ${k*x}. Find the constant <b>k</b> in <b>y = kx</b>.`,k,[`k = y ÷ x`,`${k*x} ÷ ${x}`],`k = ${k}`,['rt-direct-eq']);},
 ()=>{const k=R(2,9),x=R(2,6),X2=R(7,12);return O(big('📈'),`<b>y</b> is directly proportional to <b>x</b>. When x = ${x}, y = ${k*x}. Find y when <b>x = ${X2}</b>.`,k*X2,[`k = ${k*x} ÷ ${x} = ${k}`,`y = ${k} × ${X2}`],String(k*X2),['rt-direct-eq']);},
 ()=>{const k=R(2,6),x=R(2,5),y=k*x*x,X2=R(6,9);return O(big('📈'),`<b>y</b> is proportional to <b>x²</b>. When x = ${x}, y = ${y}. Find y when <b>x = ${X2}</b>.`,k*X2*X2,[`y = kx², so k = ${y} ÷ ${x}² = ${k}`,`y = ${k} × ${X2}²`],String(k*X2*X2),['rt-direct-eq','rt-squared']);},
 ()=>{const k=R(2,4),x=R(2,4),y=k*x*x*x,X2=R(5,6);return O(big('📈'),`<b>y</b> is proportional to <b>x³</b>. When x = ${x}, y = ${y}. Find y when <b>x = ${X2}</b>.`,k*X2*X2*X2,[`k = ${y} ÷ ${x}³ = ${k}`,`y = ${k} × ${X2}³`],String(k*X2*X2*X2),['rt-direct-eq','rt-cubed']);},
 ()=>{const k=R(2,7),X2=R(3,9),y=k*X2*X2;return O(big('📈'),`<b>y = kx²</b>. When x = ${X2}, y = ${y}. Find <b>k</b>.`,k,[`k = y ÷ x²`,`${y} ÷ ${X2}² = ${y} ÷ ${X2*X2}`],`k = ${k}`,['rt-direct-eq','rt-squared','rt-missing']);}
]));
V('PQ',mk([
 ()=>{const k=pick([12,16,20,24,36,48]),x=pick([2,3,4,6,8]);if(k%x)return 0;return O(big('📉'),`<b>y</b> is inversely proportional to <b>x</b>. When x = ${x}, y = ${k/x}. Find the constant <b>k</b> in <b>y = k/x</b>.`,k,[`k = x × y`,`${x} × ${k/x}`],`k = ${k}`,['rt-inverse-eq']);},
 ()=>{const k=pick([24,36,48,60,72,120]),x=pick([2,3,4,6]),X2=pick([8,9,12,10,15,18]);if(k%x||k%X2)return 0;return O(big('📉'),`<b>y</b> is inversely proportional to <b>x</b>. When x = ${x}, y = ${k/x}. Find y when <b>x = ${X2}</b>.`,k/X2,[`k = ${x} × ${k/x} = ${k}`,`y = ${k} ÷ ${X2}`],String(k/X2),['rt-inverse-eq']);},
 ()=>{const k=pick([36,48,64,100,144,200]),x=pick([2,4]),y=k/(x*x),X2=pick([3,4,5,6,8,10]);if(k%(x*x)||k%(X2*X2)||Math.abs(y%1)>0)return 0;return O(big('📉'),`<b>y</b> is inversely proportional to <b>x²</b>. When x = ${x}, y = ${y}. Find y when <b>x = ${X2}</b>.`,k/(X2*X2),[`y = k/x², so k = ${y} × ${x}² = ${k}`,`y = ${k} ÷ ${X2}²`],String(k/(X2*X2)),['rt-inverse-eq','rt-squared']);},
 ()=>{const k=pick([12,18,24,30,36,60]),y=pick([2,3,4,6]);if(k%y)return 0;return O(big('📉'),`<b>y = k/x</b> with <b>k = ${k}</b>. Find <b>x</b> when <b>y = ${y}</b>.`,k/y,[`x = k ÷ y`,`${k} ÷ ${y}`],String(k/y),['rt-inverse-eq','rt-missing']);}
]));
/* proportion graphs */
const gV=(pts,line)=>{const x0=34,y0=118,W=190,H=96,mx=10,my=line*10;let g='';const Xv=v=>x0+v/mx*W;const top=Math.ceil(my/ (my>40?10:my>20?5:2))*(my>40?10:my>20?5:2);const Yv=v=>y0-v/top*H;
  for(let v=0;v<=mx;v+=2)g+=`<line x1="${Xv(v)}" y1="${y0}" x2="${Xv(v)}" y2="${y0-H}" class="st-l st-gr"/><text x="${Xv(v)}" y="${y0+13}" class="st-t st-sm" text-anchor="middle">${v}</text>`;
  const st=my>40?10:my>20?5:2;for(let v=0;v<=top;v+=st)g+=`<line x1="${x0}" y1="${Yv(v)}" x2="${x0+W}" y2="${Yv(v)}" class="st-l st-gr"/><text x="${x0-4}" y="${Yv(v)+4}" class="st-t st-sm" text-anchor="end">${v}</text>`;
  g+=`<line x1="${x0}" y1="${y0}" x2="${x0+W}" y2="${y0}" class="st-l st-ax"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0-H}" class="st-l st-ax"/><line x1="${Xv(0)}" y1="${Yv(0)}" x2="${Xv(Math.min(10,top/line))}" y2="${Yv(Math.min(line*10,top))}" class="st-l st-fit"/>`;
  pts.forEach(p=>{g+=`<circle cx="${Xv(p[0])}" cy="${Yv(p[1])}" r="4" class="st-dot"/>`;});return `<svg viewBox="0 0 260 142" class="an-svg st-svg">${g}</svg>`;};
V('PG',mk([
 ()=>{const k=pick([2,3,4,5]),x=pick([2,4,5]);return O(gV([[x,k*x]],k),`The graph shows <b>y</b> directly proportional to <b>x</b>. It passes through <b>(${x}, ${k*x})</b>. Find the <b>gradient</b> <b>k</b>.`,k,[`k = y ÷ x = ${k*x} ÷ ${x}`],`k = ${k}`,['rt-graph','rt-direct-eq']);},
 ()=>{const k=pick([2,3,4,5]),x=pick([2,4,5]),X2=pick([6,8,10]);return O(gV([[x,k*x]],k),`The graph shows <b>y</b> directly proportional to <b>x</b>. It passes through <b>(${x}, ${k*x})</b>. Use it to find <b>y</b> when <b>x = ${X2}</b>.`,k*X2,[`k = ${k*x} ÷ ${x} = ${k}`,`y = ${k} × ${X2}`],String(k*X2),['rt-graph','rt-direct-eq']);}
]));
/* ===== units ===== */
V('CM',mk([
 ()=>{const k=pick([[1000,'m','km'],[100,'cm','m'],[10,'mm','cm'],[1000,'g','kg'],[1000,'ml','litres']]),v=R(2,9),w=R(1,9);return O(big('📏'),`Convert <b>${v} ${k[2]}</b> to <b>${k[1]}</b>.`,v*k[0],[`1 ${k[2]} = ${k[0]} ${k[1]}`,`${v} × ${k[0]}`],`${v*k[0]} ${k[1]}`,['rt-metric']);},
 ()=>{const k=pick([[1000,'m','km'],[100,'cm','m'],[10,'mm','cm'],[1000,'g','kg'],[1000,'ml','litres']]),n=R(2,9)*k[0]+R(1,9)*k[0]/10;return O(big('📏'),`Convert <b>${n} ${k[1]}</b> to <b>${k[2]}</b>.`,n/k[0],[`${k[0]} ${k[1]} = 1 ${k[2]}`,`${n} ÷ ${k[0]}`],`${f(n/k[0])} ${k[2]}`,['rt-metric','rt-decimals']);},
 ()=>{const km=R(2,9),m=R(1,9)*100;return O(big('🏃'),`A race is <b>${km} km ${m} m</b> long. How many <b>metres</b> is that?`,km*1000+m,[`${km} km = ${km*1000} m`,`${km*1000} + ${m}`],`${km*1000+m} m`,['rt-metric']);},
 ()=>{const kg=R(2,6),g=R(1,9)*100,n=pick([2,3,4,5]);return O(big('⚖️'),`A bag weighs <b>${kg} kg ${g} g</b>. How many <b>grams</b> do <b>${n} bags</b> weigh altogether?`,(kg*1000+g)*n,[`One bag: ${kg*1000+g} g`,`× ${n}`],`${(kg*1000+g)*n} g`,['rt-metric']);},
 ()=>{const l=R(2,9)*50,n=pick([4,5,8,10]);return O(big('🥤'),`A bottle holds <b>${l*n} ml</b>. How many <b>litres</b> do <b>${n} bottles</b> hold?`,l*n*n/1000,[`${n} × ${l*n} ml = ${l*n*n} ml`,`÷ 1000`],`${f(l*n*n/1000)} litres`,['rt-metric','rt-decimals']);}
]));
V('CT',mk([
 ()=>{const h=R(8,11),m=R(0,5)*10,d=R(1,3)*60+R(1,5)*10;const t0=h*60+m,t1=t0+d;const p=n=>`${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;return O(big('🚌'),`A bus leaves at <b>${p(t0)}</b> and arrives at <b>${p(t1)}</b>. How many <b>minutes</b> does the journey take?`,d,[`From ${p(t0)} to ${p(t1)}`,`${Math.floor(d/60)} hour(s) ${d%60} min = ${d} min`],`${d} minutes`,['rt-time']);},
 ()=>{const h=R(1,11),m=pick([0,15,30,45]);return O(big('🕐'),`Write <b>${h}:${String(m).padStart(2,'0')} pm</b> as a <b>24-hour</b> time. Type it as a number with no colon (for example 1415).`,(h+12)*100+m,[`pm times: add 12 hours`,`${h} + 12 = ${h+12}`],`${h+12}:${String(m).padStart(2,'0')}`,['rt-time']);},
 ()=>{const h=R(13,23),m=pick([0,15,30,45]);return O(big('🕐'),`Write <b>${h}:${String(m).padStart(2,'0')}</b> as a 12-hour pm time. What is the <b>hour</b>?`,h-12,[`Subtract 12 from the hours`,`${h} − 12`],`${h-12}:${String(m).padStart(2,'0')} pm`,['rt-time']);},
 ()=>{const m=R(2,9)*15+R(0,1)*60;return O(big('⏱️'),`A film lasts <b>${m} minutes</b>. How many <b>hours</b> is that? (Give a decimal.)`,m/60,[`${m} ÷ 60`],`${f(m/60)} hours`,['rt-time','rt-decimals']);},
 ()=>{const h=R(1,5),m=pick([15,30,45]);return O(big('⏱️'),`A lesson lasts <b>${h} hours ${m} minutes</b>. How many <b>minutes</b> is that?`,h*60+m,[`${h} × 60 = ${h*60}`,`${h*60} + ${m}`],`${h*60+m} minutes`,['rt-time']);}
]));
V('CY',mk([
 ()=>{const r=pick([1.2,1.25,1.5,2,1.1]),a=R(2,9)*10;return O(big('💱'),`£1 = €${r}. How many euros is <b>£${a}</b>?`,a*r,[`${a} × ${r}`],`€${f(a*r)}`,['rt-money','rt-decimals']);},
 ()=>{const r=pick([1.25,1.5,2,1.2,1.6]),e=R(2,9)*r*10;if(!dec(e))return 0;return O(big('💱'),`£1 = $${r}. How many pounds is <b>$${f(e)}</b>?`,e/r,[`Divide by ${r}`,`${f(e)} ÷ ${r}`],`£${f(e/r)}`,['rt-money','rt-decimals']);},
 ()=>{const r=pick([1.2,1.25,1.5,1.4]),a=R(2,8)*20;return O(big('✈️'),`A hotel costs <b>€${f(a*r)}</b> a night. £1 = €${r}. How many <b>pounds</b> is that?`,a,[`Divide by ${r}`,`${f(a*r)} ÷ ${r}`],`£${a}`,['rt-money','rt-word']);},
 ()=>{const r=pick([5,8,10,100]),a=R(2,9)*r;return O(big('💱'),`£1 = ${r} units of a foreign currency (Moneyland). How many pounds is <b>${a} units</b>?`,a/r,[`${a} ÷ ${r}`],`£${f(a/r)}`,['rt-money']);}
]));
V('CU',mk([
 ()=>{const k=R(1,8)*10;return O(big('🚗'),`Convert <b>${k} m/s</b> to <b>km/h</b>.`,k*3.6,[`In 1 hour there are 3600 seconds`,`${k} m/s = ${k} × 3600 m/h = ${k*3600} m/h`,`÷ 1000 = ${f(k*3.6)} km/h`],`${f(k*3.6)} km/h`,['rt-compound','rt-speed']);},
 ()=>{const k=R(1,9)*18;return O(big('🚗'),`Convert <b>${k} km/h</b> to <b>m/s</b>.`,k/3.6,[`${k} km/h = ${k*1000} m/h`,`÷ 3600 = ${f(k/3.6)} m/s`],`${f(k/3.6)} m/s`,['rt-compound','rt-speed']);},
 ()=>{const d=R(2,9),u=pick([1000,100]);return O(big('🧪'),`A metal has density <b>${d} g/cm³</b>. Convert to <b>kg per m³</b>. (1 m³ = 1 000 000 cm³ and 1 kg = 1000 g.)`,d*1000,[`${d} g per cm³ = ${d*1000000} g per m³`,`÷ 1000 = ${d*1000} kg per m³`],`${d*1000} kg/m³`,['rt-compound','rt-density']);},
 ()=>{const s=pick([2,3,4,5,6,8]),h=pick([2,3,5]);return O(big('🚶'),`Convert <b>${s*60} km/h</b> to <b>km per minute</b>.`,s,[`1 hour = 60 minutes`,`${s*60} ÷ 60`],`${s} km/min`,['rt-compound','rt-speed']);}
]));
V('MP',mk([
 ()=>{const sc=pick([1000,2000,5000,10000,25000,50000]),cm=R(2,9);const r=cm*sc/100;return O(big('🗺️'),`A map has scale <b>1 : ${sc}</b>. Two towns are <b>${cm} cm</b> apart on the map. How many <b>metres</b> apart are they really?`,r,[`1 cm on the map = ${sc} cm real = ${sc/100} m`,`${cm} × ${sc/100}`],`${r} m`,['rt-map']);},
 ()=>{const sc=pick([25000,50000,100000]),cm=R(2,9);const r=cm*sc/100000;return O(big('🗺️'),`A map has scale <b>1 : ${sc}</b>. A path is <b>${cm} cm</b> long on the map. How many <b>kilometres</b> is it in real life?`,r,[`${cm} cm × ${sc} = ${cm*sc} cm`,`÷ 100 000 to change cm to km`],`${f(r)} km`,['rt-map','rt-decimals']);},
 ()=>{const sc=pick([1000,5000,10000,20000,50000]),km=R(1,5)*sc/10000;const cm=km*100000/sc;if(cm%1||!dec(km))return 0;return O(big('🗺️'),`A map has scale <b>1 : ${sc}</b>. A lake is <b>${f(km)} km</b> wide in real life. How many <b>cm</b> is that on the map?`,cm,[`${f(km)} km = ${f(km)*100000} cm`,`÷ ${sc}`],`${cm} cm`,['rt-map']);},
 ()=>{const sc=pick([1,2,5,10]),k=R(2,8);return O(big('🏠'),`On a plan, <b>1 cm</b> represents <b>${sc} m</b>. A room is <b>${k} cm</b> long on the plan. How long is the room in <b>metres</b>?`,sc*k,[`${k} × ${sc}`],`${sc*k} m`,['rt-map']);}
]));
/* ===== speed, density, pressure ===== */
V('SP',mk([
 ()=>{const s=R(3,12)*5,t=R(2,5);return O(big('🚗'),`A car travels at <b>${s} mph</b> for <b>${t} hours</b>. How many <b>miles</b> does it travel?`,s*t,[`Distance = speed × time`,`${s} × ${t}`],`${s*t} miles`,['rt-speed']);},
 ()=>{const s=R(3,12)*5,t=R(2,5);return O(big('🚗'),`A car travels <b>${s*t} miles</b> in <b>${t} hours</b>. What is its <b>speed</b> in mph?`,s,[`Speed = distance ÷ time`,`${s*t} ÷ ${t}`],`${s} mph`,['rt-speed']);},
 ()=>{const s=R(3,12)*5,t=R(2,5);return O(big('🚗'),`A car travels <b>${s*t} km</b> at <b>${s} km/h</b>. How many <b>hours</b> does it take?`,t,[`Time = distance ÷ speed`,`${s*t} ÷ ${s}`],`${t} hours`,['rt-speed']);},
 ()=>{const s=pick([40,60,80,100,120]),m=pick([15,30,45]);const d=s*m/60;if(!dec(d))return 0;return O(big('⏱️'),`A train travels at <b>${s} km/h</b> for <b>${m} minutes</b>. How many <b>km</b> does it travel?`,d,[`${m} minutes = ${m/60} hours`,`${s} × ${m/60}`],`${f(d)} km`,['rt-speed','rt-time']);},
 ()=>{const a=pick([40,60,80]),t1=R(1,3),b=pick([30,60,90]),t2=R(1,3),D=a*t1+b*t2,T=t1+t2;if(D%T||a===b)return 0;return O(big('🛣️'),`A journey has two parts: <b>${a*t1} km</b> in <b>${t1} hour(s)</b>, then <b>${b*t2} km</b> in <b>${t2} hour(s)</b>. What is the <b>average speed</b> for the whole journey in km/h?`,D/T,[`Total distance = ${a*t1} + ${b*t2} = ${D} km`,`Total time = ${t1} + ${t2} = ${T} hours`,`${D} ÷ ${T}`],`${D/T} km/h`,['rt-speed','rt-word']);}
]));
V('DN',mk([
 ()=>{const d=R(2,9),v=R(2,9)*5;return O(big('🧱'),`A block has a <b>mass of ${d*v} g</b> and a <b>volume of ${v} cm³</b>. Find its <b>density</b> in g/cm³.`,d,[`Density = mass ÷ volume`,`${d*v} ÷ ${v}`],`${d} g/cm³`,['rt-density']);},
 ()=>{const d=R(2,9),v=R(2,9)*5;return O(big('🧱'),`A metal has density <b>${d} g/cm³</b>. Find the <b>mass</b> of <b>${v} cm³</b> of it, in grams.`,d*v,[`Mass = density × volume`,`${d} × ${v}`],`${d*v} g`,['rt-density']);},
 ()=>{const d=R(2,9),v=R(2,9)*5;return O(big('🧱'),`A liquid has density <b>${d} g/cm³</b>. What <b>volume</b> has a <b>mass of ${d*v} g</b>?`,v,[`Volume = mass ÷ density`,`${d*v} ÷ ${d}`],`${v} cm³`,['rt-density']);},
 ()=>{const d=pick([0.5,0.8,2.5,1.5]),v=R(2,8)*20,m=d*v;return O(big('🧊'),`An object has volume <b>${v} cm³</b> and mass <b>${f(m)} g</b>. Find its <b>density</b> in g/cm³.`,d,[`${f(m)} ÷ ${v}`],`${d} g/cm³`,['rt-density','rt-decimals']);}
]));
V('PS',mk([
 ()=>{const p=R(2,9)*5,A=R(2,8)*2;return O(big('🔨'),`A force of <b>${p*A} N</b> acts on an area of <b>${A} m²</b>. Find the <b>pressure</b> in N/m².`,p,[`Pressure = force ÷ area`,`${p*A} ÷ ${A}`],`${p} N/m²`,['rt-pressure']);},
 ()=>{const p=R(2,9)*5,A=R(2,8)*2;return O(big('🔨'),`A pressure of <b>${p} N/m²</b> acts on an area of <b>${A} m²</b>. Find the <b>force</b> in N.`,p*A,[`Force = pressure × area`,`${p} × ${A}`],`${p*A} N`,['rt-pressure']);},
 ()=>{const p=R(2,9)*5,A=R(2,8)*2;return O(big('🔨'),`A force of <b>${p*A} N</b> creates a pressure of <b>${p} N/m²</b>. Find the <b>area</b> in m².`,A,[`Area = force ÷ pressure`,`${p*A} ÷ ${p}`],`${A} m²`,['rt-pressure']);}
]));
/* ===== similar shapes ===== */
const simV=(a,b,c,d,la,lb,lc,ld)=>{const s=(w,h,x,l1,l2)=>`<rect x="${x}" y="${96-h}" width="${w}" height="${h}" class="rt-poly"/><text x="${x+w/2}" y="109" class="rt-t" text-anchor="middle">${l1}</text><text x="${x+w+6}" y="${96-h/2+4}" class="rt-t">${l2}</text>`;
  return `<svg viewBox="0 0 270 114" class="an-svg rt-svg">${s(50,34,8,la,lb)}${s(110,60,100,lc,ld)}</svg>`;};
V('SF',mk([
 ()=>{const w=R(2,6),h=R(2,6),k=R(2,4);return O(simV(w,h,w*k,h*k,w+' cm',h+' cm',w*k+' cm','?'),`These two rectangles are <b>similar</b>. The small one is ${w} cm by ${h} cm. The large one has width <b>${w*k} cm</b>. Find the large rectangle's <b>height</b> (?).`,h*k,[`Scale factor = ${w*k} ÷ ${w} = ${k}`,`Height = ${h} × ${k}`],`${h*k} cm`,['rt-similar']);},
 ()=>{const a=R(3,8),k=R(2,4),b=a*k;return O(big('🔺'),`Two triangles are <b>similar</b>. A side of <b>${a} cm</b> on the small triangle matches a side of <b>${b} cm</b> on the large one. What is the <b>scale factor</b>?`,k,[`Scale factor = ${b} ÷ ${a}`],String(k),['rt-similar']);},
 ()=>{const a=R(3,8),k=R(2,4),b=a*k,c=R(2,6);return O(big('🔺'),`Two triangles are <b>similar</b>. A side of <b>${a} cm</b> on the small triangle matches a side of <b>${b} cm</b> on the large one. Another side of the small triangle is <b>${c} cm</b>. How long is the matching side on the large triangle?`,c*k,[`Scale factor = ${b} ÷ ${a} = ${k}`,`${c} × ${k}`],`${c*k} cm`,['rt-similar']);},
 ()=>{const a=R(3,8),k=pick([2,3,4]),b=a*k,c=R(2,6);return O(big('🔺'),`Two triangles are <b>similar</b>. A side of <b>${b} cm</b> on the large triangle matches a side of <b>${a} cm</b> on the small one. Another side of the large triangle is <b>${c*k} cm</b>. How long is the matching side on the small triangle?`,c,[`Scale factor large → small = ${a} ÷ ${b} = 1/${k}`,`${c*k} ÷ ${k}`],`${c} cm`,['rt-similar']);},
 ()=>{const w=R(2,5),k=R(2,5),h=R(2,6);return O(simV(w,h,w*k,h*k,w+' cm',h+' cm','?',h*k+' cm'),`These two rectangles are <b>similar</b>. The small one is ${w} cm by ${h} cm. The large one has height <b>${h*k} cm</b>. Find the large rectangle's <b>width</b> (?).`,w*k,[`Scale factor = ${h*k} ÷ ${h} = ${k}`,`Width = ${w} × ${k}`],`${w*k} cm`,['rt-similar']);}
]));
V('SA',mk([
 ()=>{const k=R(2,4),A=R(2,9)*2;return O(big('🔺'),`Two similar shapes have a length scale factor of <b>${k}</b>. The small shape has area <b>${A} cm²</b>. Find the area of the <b>large</b> shape.`,A*k*k,[`Area scale factor = ${k}² = ${k*k}`,`${A} × ${k*k}`],`${A*k*k} cm²`,['rt-sf-area','rt-squared']);},
 ()=>{const k=R(2,3),V_=R(2,9)*5;return O(big('🧊'),`Two similar solids have a length scale factor of <b>${k}</b>. The small solid has volume <b>${V_} cm³</b>. Find the volume of the <b>large</b> solid.`,V_*k*k*k,[`Volume scale factor = ${k}³ = ${k*k*k}`,`${V_} × ${k*k*k}`],`${V_*k*k*k} cm³`,['rt-sf-area','rt-cubed']);},
 ()=>{const k=R(2,5),A=R(2,9)*2;return O(big('🔺'),`Two similar shapes have areas of <b>${A} cm²</b> and <b>${A*k*k} cm²</b>. Find the <b>length scale factor</b>.`,k,[`Area scale factor = ${A*k*k} ÷ ${A} = ${k*k}`,`Length scale factor = √${k*k}`],String(k),['rt-sf-area','rt-squared']);},
 ()=>{const k=R(2,4),V_=R(2,9)*3;return O(big('🧊'),`Two similar solids have volumes of <b>${V_} cm³</b> and <b>${V_*k*k*k} cm³</b>. Find the <b>length scale factor</b>.`,k,[`Volume scale factor = ${V_*k*k*k} ÷ ${V_} = ${k*k*k}`,`Length scale factor = ∛${k*k*k}`],String(k),['rt-sf-area','rt-cubed']);}
]));
/* ===== boss mixes ===== */
const MIXES={B1:['RS','RU','RC','RH','RF','PD'],B2:['RT','RD','RR','PB','PI','CM','CT','CY'],B3:['PE','PQ','SP','DN','MP','CU','SF','SA']};
Object.keys(MIXES).forEach(k=>{QT[k]=()=>{const g=pick(MIXES[k]),r=QT[g]();r.k=g;return r;};});

/* ---------- entries ---------- */
const SK=[
 ['Simplifying ratios','RS',[1,1,2,2,3]],['Writing a ratio as 1 : n','RU',[2,2,3,3]],['Equivalent and comparing ratios','RC',[2,2,4]],
 ['Sharing in a ratio','RH',[2,3,3,3,4,4]],['Ratios with one part known','RF',[3,3,4,4]],['Ratios and differences','RD',[4,4,5]],['Ratios and fractions','RR',[4,4,5]],['Ratios with three parts','RT',[4,4,5,5]],
 ['Direct proportion','PD',[1,2,2,3,3]],['Recipes','PR',[2,2,3,3]],['Best buys','PB',[3,3,4,4,4]],['Inverse proportion','PI',[4,5,5,6]],
 ['Direct proportion equations','PE',[6,6,7,7,8]],['Inverse proportion equations','PQ',[6,7,7,8]],['Proportion graphs','PG',[5,6]],
 ['Metric units','CM',[1,1,2,2,3]],['Time','CT',[2,2,3,3,3]],['Money and currency','CY',[2,2,3,3]],['Compound unit conversion','CU',[6,6,7,7]],['Map scales','MP',[3,3,4,5]],
 ['Speed, distance and time','SP',[2,2,3,4,4]],['Density','DN',[3,3,4,4]],['Pressure','PS',[4,4,5]],
 ['Similar shapes','SF',[4,4,5,5,6]],['Area and volume scale factors','SA',[7,7,8,8]],
 ['Ratio boss mix','B1',null,5],['Proportion and units boss mix','B2',null,7],['Higher boss mix','B3',null,9]
];
const stage=d=>d<=3?'easy':d<=6?'medium':'hard';
const ENT=[];SK.forEach(([nm,k,ds,dd])=>{if(ds)ds.forEach((d,v)=>ENT.push({nm:nm+' · '+stage(d),k:k+'~'+v,d,i:ENT.length}));else ENT.push({nm:nm+' · '+stage(dd),k,d:dd,i:ENT.length});});
ENT.sort((a,b)=>a.d-b.d||a.i-b.i);
const POOL=ENT.map(e=>[e.k]);
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(s);return isNaN(v)?null:{v,n:null,d:1};};
const qq=(key,cur)=>{const E=ENT.find(e=>e.k===key)||{d:5};return{v:1,tags:(cur.t||[]).slice(),diff:E.d,score:E.d,qt:key,eq:plain(cur.q)};};
const qmeta=lv=>{const E=ENT[lv-1];return levelFromSamples(()=>({tags:QT[E.k]().t||[],diff:E.d,score:E.d}),24);};
window.__rt={QT,POOL,ENT,VN};

REG.push({id:'ratio',name:'Ratio Rally',emoji:'⚖️',color:'#0c8599',cat:'Number',qmeta,
 desc:'GCSE ratio, proportion and rates of change: simplifying and sharing ratios, direct and inverse proportion, best buys, unit conversions, time, currency, map scales, speed, density, pressure, similar shapes and area and volume scale factors. Every question is easy, medium or hard.',
 skills:['simplifying ratios','sharing in a ratio','direct proportion','inverse proportion','best buys','unit conversions','speed, density and pressure','similar shapes'],levels:ENT.map(e=>e.nm),unit:'Question',
 how:'Read the question and look at the picture. Tap the box, use the calculator pad to work it out, then press ✓. Wrong? Keep trying: after three tries you get a hint. For questions that ask "which one", type 1 or 2 as the question says.',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="18" width="30" height="20"/><rect x="40" y="18" width="50" height="20"/><rect x="10" y="48" width="20" height="20"/><rect x="30" y="48" width="60" height="20"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:POOL[lv-1],parse:num,slash:false,minus:false,dot:true,compact:true,calc:true,retry:true,winTitle:'Ratio champion!'});}});
})();
