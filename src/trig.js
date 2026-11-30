/* ---------- Trig Trail: right-angled trigonometry (GCSE) ----------
   One question = one level. The questions live in src/trigdata.js (generated from data/trig-questions.json, which an
   independent script re-checks: tools/verify_trig_bank.py). The first time a level is played you get the checked question;
   "Try another" / "Play again" gives a fresh variant (new angle and length) for the "find a side" and bearing levels.
   The game grows one knowledge point at a time: see RELEASED in tools/make-trig-src.js. */
(function(){
const TAG={
 'tg-label':['label the sides','認邊'],'tg-opp':['opposite','對邊'],'tg-adj':['adjacent','鄰邊'],'tg-hyp':['hypotenuse','斜邊'],
 'tg-angle-a':['angle at A','A 角'],'tg-angle-b':['angle at B','B 角'],
 'tg-choose-ratio':['choose sin, cos or tan','揀 sin、cos 定 tan'],'tg-choose-for-side':['…to find a side','求邊'],'tg-choose-for-angle':['…to find an angle','求角'],
 'tg-sin':['sin','sin'],'tg-cos':['cos','cos'],'tg-tan':['tan','tan'],'tg-soh-cah-toa':['SOH CAH TOA','SOH CAH TOA'],
 'tg-fraction':['ratio as a fraction','比值寫成分數'],'tg-find-side':['find a side','求邊長'],
 'tg-find-opp':['find the opposite','求對邊'],'tg-find-adj':['find the adjacent','求鄰邊'],'tg-find-hyp':['find the hypotenuse','求斜邊'],
 'tg-unknown-top':['unknown on top','未知數喺上面'],'tg-unknown-bottom':['unknown underneath','未知數喺下面'],
 'tg-decimals':['decimal lengths','小數長度'],'tg-bearing':['bearings','方位角']
};
Object.keys(TAG).forEach(k=>{TAXO[k]={g:'shape',en:TAG[k][0],zh:TAG[k][1]};});

const rad=d=>d*Math.PI/180,sinD=d=>Math.sin(rad(d)),cosD=d=>Math.cos(rad(d)),tanD=d=>Math.tan(rad(d));
const NAME={opp:'BC',adj:'AC',hyp:'AB'},WORD={opp:'opposite',adj:'adjacent',hyp:'hypotenuse'},MNEM={sin:'SOH',cos:'CAH',tan:'TOA'};
const NUMER={sin:'opp',cos:'adj',tan:'opp'};                                   /* the side on top of each ratio */
const plain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const num=s=>{const v=parseFloat(s);return isNaN(v)?null:{v,n:null,d:1};};
const tie=x=>{const t=x*10,f=t-Math.floor(t);return Math.abs(f-.5)<.04;};      /* too close to a rounding boundary: choose other numbers */
const r1=x=>Math.round(x*10)/10;
const exH=lines=>lines.map(l=>esc(l)).join('<br>');
const optH=t=>/^\d+\/\d+$/.test(t)?t.replace(/^(\d+)\/(\d+)$/,'<span class="fr"><i>$1</i><i>$2</i></span>'):esc(t);

/* ---- right-angled triangle picture (angle at A, right angle at C, a = BC opposite, b = AC adjacent, c = AB hypotenuse) ---- */
function figSvg(f){
  if(!f||f.type!=='triangle')return '';
  const sh=f.show||{},U=f.unit?' '+f.unit:'';
  let asp=f.aspect;if(!asp)asp=typeof sh.A==='number'?tanD(sh.A):typeof sh.B==='number'?1/tanD(sh.B):.75;
  asp=Math.max(.4,Math.min(2.4,asp));
  let W=170,H=W*asp;if(H>112){H=112;W=H/asp;}
  const Ax=44,Ay=150,Cx=Ax+W,Cy=150,By=Cy-H,Bx=Cx;
  const al=Math.atan2(H,W)*180/Math.PI;                                          /* drawn angle at A */
  const P=(cx,cy,r,d)=>[cx+r*Math.cos(rad(d)),cy-r*Math.sin(rad(d))],q=n=>+n.toFixed(1);
  const arc=(cx,cy,r,a0,a1,cls)=>{const s=P(cx,cy,r,a0),e=P(cx,cy,r,a1);return`<path d="M${q(s[0])} ${q(s[1])}A${r} ${r} 0 0 0 ${q(e[0])} ${q(e[1])}" class="an-a${cls?' '+cls:''}"/>`;};
  const val=k=>sh[k]==null?null:sh[k]==='?'?'?':(typeof sh[k]==='number'?sh[k]:sh[k]);
  const txt=(x,y,t,anchor,unk)=>`<text x="${q(x)}" y="${q(y)}" class="an-t${unk?' unk':''}" text-anchor="${anchor||'middle'}">${t}</text>`;
  let s=`<polygon points="${Ax},${Ay} ${Cx},${Cy} ${Bx},${By}" class="an-poly"/><path d="M${Cx-12} ${Cy}V${Cy-12}H${Cx}" class="an-tick"/>`;
  s+=txt(Ax-14,Ay+5,'A','middle')+txt(Cx+12,Cy+16,'C','middle')+txt(Bx+12,By-2,'B','middle');
  /* sides */
  const sideT=(k,x,y,anchor)=>{const v=val(k);if(v==null)return '';return txt(x,y,v==='?'?'?':v+U,anchor,v==='?');};
  s+=sideT('b',(Ax+Cx)/2,Cy+20,'middle')+sideT('a',Cx+10,(By+Cy)/2+5,'start');
  {const L=Math.hypot(W,H),mx=(Ax+Bx)/2-12*H/L,my=(Ay+By)/2-12*W/L;s+=sideT('c',mx,my,'end');}
  /* angles: a number, a '?', or a marked θ */
  const angT=(at,a0,a1,cx,cy)=>{const v=val(at),mk=f.markAngle===at;if(v==null&&!mk)return '';
    const m=(a0+a1)/2,p=P(cx,cy,at==='A'?50:38,m);
    return arc(cx,cy,at==='A'?28:22,a0,a1,mk?'mk':'')+txt(p[0],p[1]+5,mk&&v==null?'θ':v==='?'?'?':v+'°','middle',mk||v==='?');};
  s+=angT('A',0,al,Ax,Ay)+angT('B',180+al,270,Bx,By);
  return`<svg viewBox="0 0 280 185" class="an-svg tg-svg">${s}</svg>`;
}

/* ---- fresh numbers for the replayable levels ---- */
function solveSide(known,find,th,kv){
  let a,b,c;
  if(known==='hyp'){c=kv;a=c*sinD(th);b=c*cosD(th);}else if(known==='opp'){a=kv;c=a/sinD(th);b=a/tanD(th);}else{b=kv;a=b*tanD(th);c=b/cosD(th);}
  return{opp:a,adj:b,hyp:c}[find];
}
function sideText(v,th,kv,val){
  const name=NAME[v.find],top=NUMER[v.fn]===v.find;
  const eq=top?[`${v.fn} ${th}° = ${name} / ${kv}`,`${name} = ${kv} × ${v.fn} ${th}°`]:[`${v.fn} ${th}° = ${kv} / ${name}`,`${name} = ${kv} ÷ ${v.fn} ${th}°`];
  return{
    prompt:`In triangle ABC, angle C = 90°, angle A = ${th}° and ${NAME[v.known]} = ${kv} ${v.unit}. Find ${name}. Give your answer to 1 decimal place.`,
    explain:[`From angle A: ${NAME[v.known]} is the ${WORD[v.known]}, ${name} is the ${WORD[v.find]}.`,`You know the ${WORD[v.known]} and want the ${WORD[v.find]} → ${v.fn} (${MNEM[v.fn]}).`,...eq],
    figure:{type:'triangle',rightAngleAt:'C',unit:v.unit,show:{C:90,A:th,[{opp:'a',adj:'b',hyp:'c'}[v.known]]:kv,[{opp:'a',adj:'b',hyp:'c'}[v.find]]:'?'}}};
}
function variantOf(q){
  const v=q.variant;if(!v)return null;
  if(v.t==='side'){
    const dec=(String(v.kv).split('.')[1]||'').length;
    for(let i=0;i<80;i++){
      const th=Math.max(12,Math.min(78,v.theta+pick([-4,-3,-2,-1,1,2,3,4])));
      let kv=+(v.kv*(.8+Math.random()*.5)).toFixed(dec);if(dec===0)kv=Math.max(2,Math.round(kv));if(!(kv>0)||(th===v.theta&&kv===v.kv))continue;
      const val=solveSide(v.known,v.find,th,kv);if(tie(val))continue;
      const t=sideText(v,th,kv,val);t.ans=r1(val);return t;
    }
    return null;
  }
  if(v.t==='bearing'){
    for(let i=0;i<80;i++){
      const d=R(10,40),b=R(15,85),val=v.dir==='north'?d*cosD(b):d*sinD(b);if(tie(val)||(d===v.d&&b===v.b))continue;
      return{ans:r1(val),prompt:`A ship sails ${d} km on a bearing of ${String(b).padStart(3,'0')}°. How far ${v.dir} of its starting point is it? Give your answer to 1 decimal place.`,
        explain:['Draw a north line and the bearing angle measured clockwise from north.','Make a right-angled triangle with the sailed distance as the hypotenuse.',v.dir==='north'?`North = ${d} × cos ${b}°`:`East = ${d} × sin ${b}°`],figure:null};
    }
  }
  return null;
}

/* ---- one question object for mountQuiz ---- */
function build(q,v){
  const prompt=v?v.prompt:q.prompt,fig=v&&v.figure!==undefined?v.figure:q.figure,lines=(v?v.explain:q.explain).slice();
  const meta={v:1,tags:q.tags.slice(),diff:q.diff,score:q.diff,qt:q.id,eq:plain(prompt)};
  const base={k:q.id,vis:fig?figSvg(fig):'<div class="ch-big">🧭</div>',q:esc(prompt),meta};
  if(q.kind==='numeric'){
    const ans=v?v.ans:q.answer.value,u=q.answer.unit;
    const dm=/(\d+) decimal place/.exec(prompt);   /* "to 1 decimal place" → a long calculator answer that rounds to it is accepted */
    return Object.assign(base,{ans,dp:dm?+dm[1]:null,ex:exH(lines)+`<br><b>Answer: ${ans}${u?' '+u:''}</b>`});
  }
  const opts=q.options;meta.opts=opts;meta.correct=q.correct;
  const cur=Object.assign(base,{ans:q.correct,start:-1,nopad:true,chosen:null,ex:exH(lines)+`<br><b>Answer: ${esc(opts[q.correct])}</b>`,
    after(root,api){
      const box=root.querySelector('#chp');if(!box)return;const done=cur.chosen!=null;
      box.className='tg-opts';
      box.innerHTML=opts.map((o,i)=>`<button class="tg-opt${done?(i===q.correct?' good':i===cur.chosen?' bad':' dim'):''}" data-i="${i}"${i===q.correct?' data-ok="1"':''}${done?' disabled':''}>${optH(o)}</button>`).join('');
      if(!done)box.querySelectorAll('.tg-opt').forEach(b=>{b.onclick=()=>{cur.chosen=+b.dataset.i;api.set(cur.chosen);api.submit();};});
    }});
  return cur;
}
const plays={};
const QT={};
TRIGQ.forEach((q,i)=>{QT['L'+(i+1)]=()=>{const n=plays[i]=(plays[i]||0)+1;return build(q,n>1?variantOf(q):null);};});
const LV=TRIGQ.map(q=>q.skill+' · '+q.difficulty);
const qmeta=lv=>{const q=TRIGQ[lv-1];return{tags:q.tags.slice(),sometimes:[],types:[q.id],diff:q.diff,score:q.diff};};
const qq=(key,cur)=>cur.meta;
window.__trig={QT,TRIGQ,variantOf,figSvg,solveSide,build};

REG.push({id:'trig',name:'Trig Trail',emoji:'🧭',color:'#1864ab',cat:'Geometry',qmeta,
 desc:'Right-angled trigonometry from the ground up: name the sides, learn SOH CAH TOA, then use sin, cos and tan to find lengths. Every level is one question, from easy to hard.',
 skills:['naming the sides','SOH CAH TOA','sin, cos, tan as fractions','finding a side','bearings'],levels:LV,unit:'Question',
 how:'Read the question and look at the triangle. Some questions ask you to tap an answer; others ask for a number (tap the box, use the calculator or type it, then press ✓). Lengths and angles are rounded to 1 decimal place.',
 art:'<svg viewBox="0 0 120 80" width="130" height="90" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 68H104V14Z"/><path d="M92 68V56H104"/><path d="M30 68A18 18 0 0 0 26 59"/></svg>',
 mount(root,lv,ctx){mountQuiz(root,ctx,{single:true,popup:true,game:null,qq,QT,pool:['L'+lv],parse:num,slash:false,minus:true,dot:true,compact:true,calc:true,winTitle:'Trig tracker!'});}});
})();
