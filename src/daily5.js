(function(){
/* Daily Five — five minutes a day of mental-maths fluency (modelled on Times Tables Rock Stars / Numbots).
   The engine (daily5eng.js) decides every question; this file is only the screen.
   One "step" (level) = a small set of facts, e.g. "×3 table · first four". The player's state lives in stOf('daily5').m */
const D=D5,SEC=300,IDLE=20000;
const KEY=D.STR;
REG.push({id:'daily5',name:'Daily Five',emoji:'⏱️',color:'#f08c00',cat:'Arithmetic',unit:'Step',
 desc:'Five minutes a day, one step at a time: 1+1 up to 9+9, then carrying, subtraction (with negatives), times tables, division, order of operations, brackets, decimals, fractions, powers, percentages and ratio. The game picks every question for you and never leaves you stuck.',
 skills:['number bonds','times tables','mental arithmetic','speed and accuracy'],
 levels:D.STEPS.map(s=>s.name),
 how:'Press Start. Answer as fast as you can — the answer appears by itself when it is right. New facts are shown to you first, then you type them. Wrong answers are never a problem: you copy the right one and the game gives you an easy win next.',
 art:'<div class="minibal sm">⏱️<br>5:00</div>',
 mount(root,lv,ctx){
  const G=stOf('daily5');if(!G){root.innerHTML='<p class="msg">Please sign in first.</p>';return;}
  if(!G.m||!G.m.it||G.m.lv!==D.LADDER){G.m=D.fresh();persist();}
  const S=G.m,pct=x=>Math.round(100*x);
  const mm=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  const mi=t=>String(t).replace(/-/g,'−');
  let tick=0,col=null,k0=0,se=null,qd=null,buf='',t0=0,left=SEC,locked=false,sel=null,padNeed='';
  const log=[];                                                        /* answers of this session: for the summary */

  /* ---------------- start screen ---------------- */
  function home(){
    const P=D.progress(S),R=D.rank(P.core),today=S.ls===D.dayOf(Date.now());
    const nx=R.next?`${pct(P.core)}% of the way · next: <b>${R.next}</b> at ${pct(R.need)}%`:'You did it!';
    const bars=P.stg.map((g,i)=>{const lock=i>P.cur;return `<div class="d5-bar${lock?' lock':''}${i===P.cur?' cur':''}"><span>${lock?'🔒':g.e} ${i+1}. ${esc(g.n)}</span><i><b style="width:${pct(g.p)}%"></b></i><em>${lock?'':pct(g.p)+'%'}</em></div>`;}).join('');
    const fr=D.frontier(S,D.STAGES[P.cur].s[0]),st=lv>1?D.STEPS[lv-1]:(fr||D.STEPS[0]),learned=Math.max(S.kmax||0,P.known),H=S.hist||[],now=D.dayOf(Date.now()),old=[...H].reverse().find(x=>x.d<=now-7),wk=learned-(old?old.k:0),mon=H.filter(x=>x.d>now-30).length;
    root.innerHTML=`<div class="d5"><div class="d5-top"><div class="d5-rank">${R.e}<b>${R.n}</b></div><div class="d5-streak">🔥 ${S.sk||0} day${S.sk===1?'':'s'}</div></div>
     <div class="d5-prog"><i><b style="width:${Math.min(100,pct(P.core))}%"></b></i><small>${nx}</small></div>
     <div class="d5-learned"><b>⭐ ${learned}</b> facts learned<small>${wk>0?`+${wk} in the last 7 days`:'Play today to add more!'} · ${mon} day${mon===1?'':'s'} played in the last 30</small></div>
     <div class="d5-stage">Stage ${P.cur+1} of ${P.stg.length}: <b>${esc(P.stg[P.cur].n)}</b></div>
     <div class="d5-bars">${bars}</div>
     <p class="d5-msg">${today?'✅ You have done your Daily Five today. Play more if you like!':'Five minutes is all it takes. Try to play every day.'}</p>
     <div class="toolrow"><button class="btn go" id="d5go">▶ Start Daily Five</button></div>
     <div class="toolrow"><button class="btn alt" id="d5foc">🎯 Practise only: ${esc(st.name)}</button></div>
     <p class="d5-note">“Fluent” means right <i>and</i> quick. The bars show how many facts you can already answer at speed.</p></div>`;
    $('#d5go').onclick=()=>begin(null);$('#d5foc').onclick=()=>begin(st.i);
  }

  /* ---------------- a session ---------------- */
  function begin(focus){
    se=D.sess(S,Date.now(),{focus});k0=Math.max(S.kmax||0,D.progress(S).known);left=SEC;log.length=0;locked=false;
    root.innerHTML=`<div class="d5"><div class="d5-hud"><span id="d5t">5:00</span><i class="d5-tb"><b id="d5tb" style="width:100%"></b></i><span id="d5n">0</span></div>
     <div class="d5-card" id="d5c"><div class="d5-q" id="d5q"></div><div class="d5-sub" id="d5s">&nbsp;</div><div class="d5-opts" id="d5o"></div></div>
     <div class="d5-fb" id="d5f">&nbsp;</div><div id="d5pad"></div></div>`;
    clearInterval(tick);tick=ctx.interval(()=>{if(!se||document.hidden||pop)return;if(qd&&Date.now()-t0>IDLE)return;left--;paint();if(left<=0&&!locked)finishNow();},1000);
    ctx.keys=e=>{if(pop){if(e.key==='Enter'||e.key===' ')$('#d5pop')&&$('#d5pop')._go();return;}if(!qd||qd.mode==='choice')return;if(/^[0-9]$/.test(e.key))key(e.key);else if(e.key==='-')key('-');else if(e.key==='.')key('.');else if(e.key==='Backspace')key('del');else if(e.key==='Enter')key('ok');};
    ask();
  }
  function paint(){const a=$('#d5t');if(!a)return;a.textContent=mm(Math.max(0,left));$('#d5tb').style.width=Math.max(0,100*left/SEC)+'%';$('#d5n').textContent=se.cor+' ✓';}
  function setPad(need){
    if(need===padNeed&&$('#d5pad').firstChild)return;padNeed=need;
    $('#d5pad').innerHTML='';$('#d5pad').appendChild(numpad(key,{compact:true,minus:need.includes('-'),dot:need.includes('.')}));
  }
  function qHtml(q,inner){return q.includes('?')?esc(q).replace('?',inner):esc(q)+' '+inner;}

  /* ---------------- column method (直式): the sum is split into one-digit steps, one column at a time ---------------- */
  const NM=['ones','tens','hundreds','thousands'];
  function colPlan(txt,ans){
    let m=/^(\d+) ([+−\-×÷]) (\d+) = \?$/.exec(txt),rq=false;
    if(!m){const r=/^Remainder when (\d+) is divided by (\d+) = \?$/.exec(txt);if(!r)return null;m=[0,r[1],'÷',r[2]];rq=true;}
    let X=m[1],Y=m[3];const op=m[2]==='-'?'−':m[2];
    if(op==='×'&&Y.length>1&&X.length===1){const t=X;X=Y;Y=t;}                 /* 6 × 47 is worked as 47 × 6 */
    if(op==='×'&&Y.length>1)return null;                                       /* × needs a one-digit multiplier */
    if(op==='−'&&+X<+Y)return null;
    if(+Y===0)return null;
    if(op!=='÷'&&(/^10+$/.test(Y)||/^10+$/.test(X)))return null;               /* × 10 and × 100 are place value, not column work */
    if(op==='÷'&&/^10+$/.test(Y))return null;                                  /* ÷ 10 and ÷ 100 are place value too */
    if(op==='÷'?X.length<2:(String(ans).length<2||Math.max(X.length,Y.length)<2))return null;   /* one-digit facts stay quick typed answers */
    const y=+Y,st=[];let n=String(ans).length;
    const dg=(S_,i)=>i<S_.length?+S_[S_.length-1-i]:0;
    let pre=[],p0=0;
    if(op==='÷'){let rem=0,go=false;for(let i=0;i<X.length;i++){const pr=rem,cur=rem*10+(+X[i]),q=Math.floor(cur/y);rem=cur%y;
        if(!go&&q===0){if(i<X.length-1&&rem)pre.push({at:i+1,v:rem});continue;}
        go=true;
        st.push({pos:i,d:q,cin:pr?{k:'÷',v:pr,t:cur}:0,rm:i<X.length-1&&rem?{at:i+1,v:rem}:null,
          h:(pr?pr+' carried + '+X[i]+' → '+cur+'. ':'')+cur+' ÷ '+y+' = '+q+(rem?' remainder '+rem+(i<X.length-1?' — carry '+rem+' to the next digit':''):'')});}
      if(rq)String(rem).split('').forEach((ch,j)=>st.push({pos:'r'+j,d:+ch,h:'What is left over at the end is the remainder'}));
      p0=rem;}
    else{let c=0;const off=Math.max(X.length,Y.length,n)-n;for(let i=0;i<n;i++){const a=dg(X,i),b=dg(Y,i),pos=off+n-1-i,nmI=NM[i]||'next',cp=c;let t,d,h;
      if(op==='+'){if(i>=Math.max(X.length,Y.length)){d=c;h='the carry '+c+' comes down';c=0;}else{t=a+b+c;d=t%10;h=nmI+': '+a+' + '+b+(c?' + '+c:'')+' = '+t+(t>9?' → write '+d+', carry 1':'');c=t>9?1:0;}}
      else if(op==='−'){t=a-c-b;let nb=0;if(t<0){t+=10;nb=1;}d=t;h=nmI+': '+(nb?a+(c?' (1 was borrowed)':'')+' is too small → borrow: '+(a+10-c)+' − '+b+' = '+d:(a-c)+' − '+b+' = '+d);c=nb;}
      else{if(i>=X.length){d=c;h='the carry '+c+' comes down';c=0;}else{t=a*y+c;d=t%10;h=nmI+': '+a+' × '+y+(c?' + '+c:'')+' = '+t+(t>9?' → write '+d+', carry '+Math.floor(t/10):'');c=Math.floor(t/10);}}
      st.push({pos,d,h,cin:cp?{k:op,v:cp}:0,c:c&&(op!=='−'?c:0)?{at:pos-1,v:c}:null,b:op==='−'&&c?{at:pos-1}:null});}}
    const got=op==='÷'?(rq?String(p0):st.map(z=>z.d).join('')):st.slice().reverse().map(z=>z.d).join('');
    if(got!==String(ans))return null;
    return{op,X,Y,st,pre,rq:rq?String(p0).length:0,W:op==='÷'?X.length:Math.max(X.length,Y.length,n),ans:String(ans)};}
  function colDraw(p){
    const W=p.W,cells=(cls,f)=>Array.from({length:W},(_,i)=>`<span class="${cls}" id="${f}${i}">${f==='x'?'':''}</span>`).join('');
    const num=(S_)=>Array.from({length:W},(_,i)=>{const j=i-(W-S_.length);return `<span class="cx">${j>=0?S_[j]:''}</span>`;}).join('');
    let h;
    if(p.op==='÷')h=`<div class="cg"><i></i>${Array.from({length:W},(_,i)=>`<span class="cq" id="q${i}"></span>`).join('')}</div><div class="cg cdv"><i>${esc(p.Y)}<u>)</u></i>${p.X.split('').map((c,i)=>{const pc=p.pre.find(z=>z.at===i);return `<span class="cx" id="dx${i}">${pc?`<sup class="cc">${pc.v}</sup>`:''}${c}</span>`;}).join('')}</div>${p.rq?`<div class="crm">remainder ${Array.from({length:p.rq},(_,i)=>`<span class="cq" id="qr${i}"></span>`).join('')}</div>`:''}`;
    else h=`<div class="cg"><i></i>${Array.from({length:W},(_,i)=>`<span class="cr" id="r${i}"></span>`).join('')}</div><div class="cg"><i></i>${num(p.X)}</div><div class="cg"><i>${p.op}</i>${num(p.Y)}</div><div class="cg cln"><i></i>${Array.from({length:W},(_,i)=>`<span class="cq" id="q${i}"></span>`).join('')}</div>`;
    return `<div class="d5-col" style="--w:${W}">${h}</div>`;}
  function colAct(){const s=col.p.st[col.i];document.querySelectorAll('.d5-col .on').forEach(e=>e.classList.remove('on'));if(!s)return;const c=$('#q'+s.pos);if(c)c.classList.add('on');
    const r=$('#r'+s.pos);if(r&&r.textContent)r.classList.add('on');
    const ci=s.cin,cm=!ci?'Work one column at a time':ci.k==='−'?'↪ 1 was borrowed from this column — take it off first':ci.k==='÷'?'↪ Carry '+ci.v+' + next digit '+(ci.t-ci.v*10)+' → '+ci.t+' to divide':'➕ Add the carry: '+ci.v;
    $('#d5s').innerHTML=col.hint||col.err?'💡 '+esc(s.h):cm;}
  function startCol(p){
    col={p,i:0,err:0,hint:qd.mode==='show'||qd.kind==='L'||qd.kind==='E'};padNeed='';
    $('#d5o').innerHTML='';setPad('');
    $('#d5q').innerHTML=colDraw(p);colAct();}
  function colKey(k){
    if(locked||!col||!/^\d$/.test(k))return;const s=col.p.st[col.i];
    if(k===String(s.d)){
      const c=$('#q'+s.pos);c.textContent=k;c.classList.remove('on');c.classList.add('done');
      if(s.rm){const e=$('#dx'+s.rm.at);if(e)e.innerHTML='<sup class="cc">'+s.rm.v+'</sup>'+col.p.X[s.rm.at];}if(s.c){const r=$('#r'+s.c.at);if(r)r.textContent=s.c.v;}if(s.b){const r=$('#r'+s.b.at);if(r)r.textContent='−1';}
      col.i++;if(col.i>=col.p.st.length){colDone();return;}colAct();
    }else{
      if(!col.err){col.err=1;colMiss(k);}
      shake($('#d5c'));colAct();$('#d5f').innerHTML='Not quite — look at this column';if(col.err===1){col.err=2;const q=qd;popup(q.txt,q.ans,D.STEPS[q.item.sid]);}}
  }

  /* ---------------- wrong-answer pop-up: a short English hint that fits the question ---------------- */
  let pop=0;
  function tableHtml(n){let r='';for(let i=1;i<=12;i++)r+=`<span>${n} × ${i} = <b>${n*i}</b></span>`;return `<div class="d5-tab">${r}</div>`;}
  function hintFor(txt,ans,st){
    const t=txt.replace(/\s+/g,' ').trim(),M='−',neg=new RegExp('(^|[ (])'+M+'\\d'),hasNeg=neg.test(t);
    let m;
    if(hasNeg&&/[×÷]/.test(t))return `<p><b>Negative × or ÷:</b></p><p>same signs → <b>positive</b><br>different signs → <b>negative</b></p><p>e.g. ${M}3 × ${M}4 = 12 &nbsp; ${M}3 × 4 = ${M}12</p>`;
    if(hasNeg&&/ − \(?/.test(t)&&new RegExp(' − \\(?'+M+'\\d').test(t))return `<p><b>Minus a negative = plus.</b></p><p>5 − (${M}3) = 5 + 3 = 8</p><p>Two minus signs next to each other turn into a plus.</p>`;
    if(hasNeg&&/ \+ \(?−\d/.test(t))return `<p><b>Plus a negative = minus.</b></p><p>5 + (${M}3) = 5 − 3 = 2</p>`;
    if(hasNeg)return `<p><b>Negative numbers:</b></p><p>Start on a number line. Adding moves right, subtracting moves left.</p><p>If you cross zero, count the steps you have left on the other side.</p>`;
    if((m=t.match(/^(\d+) − (\d+) = \?$/))&&+m[2]>+m[1])return `<p><b>${m[2]} is bigger than ${m[1]}</b>, so the answer is below zero.</p><p>Work out ${m[2]} − ${m[1]} = ${+m[2]-+m[1]}, then put a minus sign in front: <b>${M}${+m[2]-+m[1]}</b>.</p>`;
    if(/^Remainder when/.test(t))return `<p><b>Short division, digit by digit:</b></p><p>Divide the first digit. If it does not fit, carry it to the next digit.<br>Write each answer digit on top, carry what is left over to the next digit.</p><p>What is left over at the very end is the <b>remainder</b>.</p>`;
    if((m=t.match(/^(\d{2,}) ÷ (\d+) = \?$/))&&!/^10+$/.test(m[2])){const n=+m[2];return `<p><b>Short division:</b> divide one digit at a time, left to right.</p><p>The leftover is carried to the next digit (small number in front).</p>${n>=2&&n<=12?`<p><b>The ${n} times table:</b></p>${tableHtml(n)}`:''}`;}
    if(/× (10|100)\b|÷ (10|100)\b/.test(t))return `<p><b>× 10 / × 100:</b> each digit moves 1 / 2 places to the left.<br><b>÷ 10 / ÷ 100:</b> each digit moves 1 / 2 places to the right.</p><p>Fill the empty places with 0.</p>`;
    if(m=t.match(/^(\d+) × (\d+) = \?$/)){const n=Math.min(+m[1],+m[2]);if(n<=12)return `<p><b>The ${n} times table:</b></p>${tableHtml(n)}`;}
    if(m=t.match(/^(\d+) ÷ (\d+) = \?$/)){const n=+m[2];if(n>=2&&n<=12)return `<p><b>Use the ${n} times table</b> (÷ is × backwards):</p>${tableHtml(n)}`;}
    if(m=t.match(/^\? × (\d+) = \d+$/)||t.match(/^(\d+) × \? = \d+$/)){const n=+m[1];if(n>=2&&n<=12)return `<p><b>Look for the answer in the ${n} times table:</b></p>${tableHtml(n)}`;}
    if(m=t.match(/^(\d+)² = \?$/)||t.match(/^(\d+) squared/))return `<p><b>${m[1]}² means ${m[1]} × ${m[1]}.</b></p><p>Squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144</p>`;
    if(/^√/.test(t))return `<p><b>√ asks: which number times itself gives this?</b></p><p>Squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144</p>`;
    if(/%/.test(t))return `<p><b>Percent tricks:</b></p><p>50% = half &nbsp; 25% = a quarter<br>10% = ÷ 10 &nbsp; 1% = ÷ 100<br>20% = 10% × 2 &nbsp; 5% = half of 10%</p>`;
    if(/[½¼¾⅓⅔⅕]|\d+\/\d+ of/.test(t))return `<p><b>Fraction of an amount:</b></p><p>÷ the bottom number, then × the top number.</p><p>e.g. 3/4 of 20 → 20 ÷ 4 = 5, then 5 × 3 = 15</p>`;
    if(/\(/.test(t))return `<p><b>Brackets first!</b></p><p>Work out the inside of the brackets, then × ÷, then + −. Go left to right.</p>`;
    if(/[+−×÷].*[+−×÷]/.test(t)&&!/[a-z]/i.test(t)&&!/^\?/.test(t)&&!/\? [+−×÷] /.test(t)&&/=/.test(t))return `<p><b>Order of operations:</b></p><p>1. Brackets<br>2. × and ÷ (left to right)<br>3. + and − (left to right)</p>`;
    if(m=t.match(/^(\d+) \+ (\d+) = \?$/)){const a=+m[1],b=+m[2];
      if(a<10&&b<10&&a+b>10)return `<p><b>Make 10 first.</b></p><p>${a} + ${b}: ${a} + ${10-a} = 10, then add the other ${b-(10-a)} → <b>${a+b}</b></p>`;
      if(a>=10||b>=10){const u=a%10+b%10;if(u>=10)return `<p><b>Carry!</b></p><p>Units: ${a%10} + ${b%10} = ${u} → write ${u%10}, carry 1 ten.</p><p>Then add the tens, plus the 1 you carried.</p>`;}}
    if(m=t.match(/^(\d+) − (\d+) = \?$/)){const a=+m[1],b=+m[2];
      if(a>10&&a<=20&&b<10)return `<p><b>Go back to 10 first.</b></p><p>${a} − ${b}: ${a} − ${a-10} = 10, then take away ${b-(a-10)} more → <b>${a-b}</b></p>`;
      if(a>=10&&a%10<b%10)return `<p><b>Borrow!</b></p><p>The units: ${a%10} is smaller than ${b%10}, so borrow 1 ten → ${a%10+10} − ${b%10} = ${a%10+10-b%10}.</p><p>Then take 1 away from the tens.</p>`;}
    return st&&st.tip?`<p>${esc(st.tip)}</p>`:'';
  }
  function popup(txt,ans,st,after){
    const old=$('#d5pop');if(old)old.remove();
    const b=hintFor(txt,ans,st),box=el('div','d5-pop');box.id='d5pop';
    box.innerHTML=`<div class="d5-popc"><h3>Wrong answer</h3><p class="d5-popa">${esc(txt.replace('?',mi(ans)))}</p><div class="d5-poph">${b}</div><button class="d5-popb">Got it</button></div>`;
    const root0=$('.d5');(root0||root).appendChild(box);pop=1;
    const go=()=>{if(!pop)return;pop=0;box.remove();if(after)after();};
    box.querySelector('button').onclick=go;box._go=go;
  }
  function colMiss(k){   /* the first wrong digit counts once as a miss; the player still finishes the sum */
    const ms=Math.min(Date.now()-t0,20000),it=qd.item,d0=se.dm.length,a0=(se.adv||[]).length;
    D.answer(se,qd,false,ms);dmToast(d0);advToast(a0);
    logEvent('daily5',it.sid+1,'wrong',{q:qrec(),typed:k,expect:qd.ans,ms,mode:qd.mode,kind:qd.kind});
    recWrong('daily5',it.sid+1,qrec(),{err:'wrong'});log.push({id:it.id,ok:0,ms});persist();}
  function colDone(){
    const bad=col.err;const col0=col;col=null;
    if(!bad){const ms=Date.now()-t0,cells=col0.p.st.length;right(D.STEPS[qd.item.sid].col?ms:ms/(.5+.75*cells));return;}
    locked=true;$('#d5c').classList.add('good');$('#d5f').innerHTML='👍';ctx.timeout(ask,600);}
  function advToast(a0){if((se.adv||[]).length>a0)toast('🚀 You are quick at this — moving on!');}
  function ask(){
    if(left<=0){finishNow();return;}
    qd=D.next(se);buf='';locked=false;t0=Date.now();col=null;
    const it=qd.item,tipOn=qd.kind==='L'||qd.mode==='show';
    $('#d5f').innerHTML='&nbsp;';$('#d5c').className='d5-card';
    if(qd.mode!=='choice'||D.STEPS[it.sid].col||true){const p=colPlan(qd.txt,qd.ans);if(p){startCol(p);paint();return;}}
    const o=$('#d5o');o.innerHTML='';
    if(qd.mode==='choice'){
      $('#d5pad').innerHTML='';padNeed='';
      $('#d5q').innerHTML=qHtml(qd.txt,'<span class="d5-in">?</span>');
      $('#d5s').innerHTML=tipOn?'💡 '+esc(qd.tip):'Pick the right answer';
      qd.opts.forEach(v=>{const b=el('button','d5-opt',esc(mi(v)));b.onclick=()=>pickOpt(b,v);o.appendChild(b);});
    }else{
      setPad((qd.ans.includes('-')||/[−]/.test(qd.txt)?'-':'')+(qd.ans.includes('.')||/\./.test(qd.txt)?'.':''));
      $('#d5q').innerHTML=qHtml(qd.txt,'<span class="d5-in" id="d5in">?</span>');
      $('#d5s').innerHTML=qd.mode==='show'?`👀 The answer is <b>${esc(mi(qd.ans))}</b> — type it in`:(tipOn?'💡 '+esc(qd.tip):'&nbsp;');
    }
    paint();
  }
  function draw(){const e=$('#d5in');if(e)e.textContent=buf?mi(buf):'?';}
  function key(k){
    if(col){colKey(k);return;}
    if(locked||!qd||qd.mode==='choice')return;const a=qd.ans;
    if(k==='del'){buf=buf.slice(0,-1);draw();return;}
    if(k==='ok'){if(buf)check();return;}
    if(k==='-'){if(buf===''&&a[0]==='-')buf='-';draw();return;}
    if(k==='.'){if(a.includes('.')&&!buf.includes('.')&&buf!==''&&buf!=='-')buf+='.';draw();return;}
    if(buf.length<a.length)buf+=k;draw();
    if(buf.length>=a.length)check();
  }
  function check(){
    const a=qd.ans;if(buf===a)right(Date.now()-t0);else if(qd.kind==='W'){buf='';shake($('#d5c'));draw();}else wrong(buf);
  }
  function pickOpt(b,v){
    if(locked)return;if(v===qd.ans){b.classList.add('ok');right(Date.now()-t0);}
    else{b.classList.add('bad');b.disabled=true;wrong(v,true);}
  }
  function qrec(){const it=qd.item;return{eq:qd.txt,qk:qd.inst?D.STEPS[it.sid].id+'.'+qd.inst.n:it.id+(qd.fk?'#'+qd.fk:''),no:qd.inst?qd.inst.n:it.n,qid:(it.sid+1)*100000+(qd.fk||0)*1000+(qd.inst?qd.inst.n:it.n),tags:[D.STEPS[it.sid].kp],diff:qd.ft?1+qd.ft:1};}
  function right(ms){
    if(qd.kind==='W'){locked=true;$('#d5c').classList.add('good');$('#d5f').innerHTML='👍';ctx.timeout(ask,350);return;}   /* copying the right answer after a miss is not scored */
    ms=Math.min(ms,20000);locked=true;
    const m0=se.mast.length,d0=se.dm.length,a0=(se.adv||[]).length;
    const r=D.answer(se,qd,true,ms);dmToast(d0);advToast(a0);
    logEvent('daily5',qd.item.sid+1,'right',{q:qrec(),ms,mode:qd.mode,kind:qd.kind,fast:r.fast});
    if(qd.mode!=='show')log.push({id:qd.item.id,ok:1,ms});
    const c=$('#d5c');c.classList.add(r.fast?'zip':'good');
    $('#d5f').innerHTML=r.fast?'⚡ Fast!':'✅';
    afterAnswer(m0);
    ctx.timeout(ask,r.fast?380:560);
  }
  function wrong(typed,fromChoice){
    const ms=Math.min(Date.now()-t0,20000),it=qd.item;locked=true;
    const d0=se.dm.length,a0=(se.adv||[]).length,ans=qd.ans,txt=qd.txt;
    D.answer(se,qd,false,ms);dmToast(d0);advToast(a0);
    logEvent('daily5',it.sid+1,'wrong',{q:qrec(),typed:String(typed),expect:ans,ms,mode:qd.mode,kind:qd.kind});
    recWrong('daily5',it.sid+1,qrec(),{err:'wrong'});
    log.push({id:it.id,ok:0,ms});
    shake($('#d5c'));
    $('#d5f').innerHTML=`No problem — it is <b>${esc(mi(ans))}</b>.`;
    persist();
    /* pop-up with a hint; then the player copies the right answer, so it sticks; then an easy question follows (the engine arranges that) */
    const st=D.STEPS[it.sid],tp=qd.tip;
    ctx.timeout(()=>popup(txt,ans,st,()=>{qd={item:it,mode:'show',kind:'W',tip:tp,txt,ans};buf='';locked=false;t0=Date.now();
      $('#d5o').innerHTML='';setPad((ans.includes('-')||/[−]/.test(txt)?'-':'')+(ans.includes('.')?'.':''));
      $('#d5q').innerHTML=qHtml(txt,'<span class="d5-in" id="d5in">?</span>');$('#d5s').innerHTML=`✍️ Type <b>${esc(mi(ans))}</b> to carry on`;}),fromChoice?300:400);
  }
  function dmToast(d0){if(se.dm.length>d0){const i=se.dm[se.dm.length-1];toast('🔧 Let us go back a little: '+D.STEPS[i].name);}}
  function afterAnswer(m0){
    persist();
    if(se.mast.length>m0){const sid=se.mast[se.mast.length-1];if(!isDone('daily5',sid+1))markDone('daily5',sid+1);toast('⭐ Step mastered: '+D.STEPS[sid].name);}
  }

  /* ---------------- summary ---------------- */
  function finishNow(){
    locked=true;const r=D.finish(se);persist();
    logEvent('daily5',0,'session',{n:r.n,cor:r.cor,acc:Math.round(100*r.acc),gain:r.gain,mast:r.mast.length,sk:r.sk});
    const R=D.rank(r.P.core),bad={};log.filter(x=>!x.ok).forEach(x=>{bad[x.id]=(bad[x.id]||0)+1;});
    const hard=Object.keys(bad).sort((a,b)=>bad[b]-bad[a]).slice(0,3).map(id=>D.ITEM[id]);
    const kn=Math.max(S.kmax||0,r.P.known),newK=kn-k0;
    const msg=newK>0?`⭐ ${newK} new fact${newK===1?'':'s'} learned today — ${kn} in total`:(r.gain>0?`⚡ ${r.gain} more fact${r.gain===1?'':'s'} you can now do quickly`:`🔁 You know ${kn} facts. Practice makes them stick — come back tomorrow`);
    root.innerHTML=`<div class="d5"><div class="d5-sum"><h2>⏱️ Time's up!</h2>
     <div class="d5-stats"><div><b>${r.cor}</b><small>correct</small></div><div><b>${pct(r.acc)}%</b><small>accuracy</small></div><div><b>🔥 ${r.sk}</b><small>day streak</small></div></div>
     <p class="d5-msg">${msg}</p>
     ${r.mast.length?`<p class="d5-msg">⭐ Mastered: ${r.mast.map(i=>esc(D.STEPS[i].name)).join(', ')}</p>`:''}
     ${r.adv.length?`<p class="d5-msg">🚀 Moved on quickly: ${r.adv.map(i=>esc(D.STEPS[i].name)).join(', ')}</p>`:''}
     ${r.dm.length?`<p class="d5-msg">🔧 We will revisit: ${r.dm.map(i=>esc(D.STEPS[i].name)).join(', ')} — then move on again.</p>`:''}
     <p class="d5-msg">${R.e} <b>${R.n}</b> · ${pct(r.P.core)}% of the basics</p>
     ${hard.length?`<div class="d5-hard"><b>Keep an eye on:</b> ${hard.map(it=>`<span>${esc(it.q.replace('?',mi(it.a)))}</span>`).join('')}</div>`:''}
     <div class="toolrow"><button class="btn go" id="d5again">▶ Another 5 minutes</button><button class="btn alt" id="d5home">Done for today</button></div></div></div>`;
    $('#d5again').onclick=()=>begin(null);$('#d5home').onclick=home;se=null;qd=null;ctx.keys=null;
  }
  home();
 }});
})();
