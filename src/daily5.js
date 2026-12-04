(function(){
/* Daily Five — five minutes a day of mental-maths fluency (modelled on Times Tables Rock Stars / Numbots).
   The engine (daily5eng.js) decides every question; this file is only the screen.
   One "step" (level) = a small set of facts, e.g. "×3 table · first four". The player's state lives in stOf('daily5').m */
const D=D5,SEC=300,IDLE=20000;
const KEY=D.STR;
REG.push({id:'daily5',name:'Daily Five',emoji:'⏱️',color:'#f08c00',cat:'Arithmetic',unit:'Step',
 desc:'Five minutes a day to get quick at the basics: number bonds, times tables, mental add and subtract, × and ÷ by 10, squares, negatives and fractions of amounts. The game picks every question for you and never leaves you stuck.',
 skills:['number bonds','times tables','mental arithmetic','speed and accuracy'],
 levels:D.STEPS.map(s=>s.name),
 how:'Press Start. Answer as fast as you can — the answer appears by itself when it is right. New facts are shown to you first, then you type them. Wrong answers are never a problem: you copy the right one and the game gives you an easy win next.',
 art:'<div class="minibal sm">⏱️<br>5:00</div>',
 mount(root,lv,ctx){
  const G=stOf('daily5');if(!G){root.innerHTML='<p class="msg">Please sign in first.</p>';return;}
  if(!G.m||!G.m.it)G.m=D.fresh();
  const S=G.m,pct=x=>Math.round(100*x);
  const mm=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  const mi=t=>String(t).replace(/-/g,'−');
  let k0=0,se=null,qd=null,buf='',t0=0,left=SEC,locked=false,sel=null,padNeed='';
  const log=[];                                                        /* answers of this session: for the summary */

  /* ---------------- start screen ---------------- */
  function home(){
    const P=D.progress(S),R=D.rank(P.core),today=S.ls===D.dayOf(Date.now());
    const nx=R.next?`${pct(P.core)}% of the way · next: <b>${R.next}</b> at ${pct(R.need)}%`:'You did it!';
    const bars=D.SO.map(k=>{const b=P.by[k];return `<div class="d5-bar"><span>${KEY[k].e} ${KEY[k].n}</span><i><b style="width:${pct(b.p)}%"></b></i><em>${pct(b.p)}%</em></div>`;}).join('');
    const st=D.STEPS[lv-1],learned=Math.max(S.kmax||0,P.known),H=S.hist||[],now=D.dayOf(Date.now()),old=[...H].reverse().find(x=>x.d<=now-7),wk=learned-(old?old.k:0),mon=H.filter(x=>x.d>now-30).length;
    root.innerHTML=`<div class="d5"><div class="d5-top"><div class="d5-rank">${R.e}<b>${R.n}</b></div><div class="d5-streak">🔥 ${S.sk||0} day${S.sk===1?'':'s'}</div></div>
     <div class="d5-prog"><i><b style="width:${Math.min(100,pct(P.core))}%"></b></i><small>${nx}</small></div>
     <div class="d5-learned"><b>⭐ ${learned}</b> facts learned<small>${wk>0?`+${wk} in the last 7 days`:'Play today to add more!'} · ${mon} day${mon===1?'':'s'} played in the last 30</small></div>
     <div class="d5-bars">${bars}</div>
     <p class="d5-msg">${today?'✅ You have done your Daily Five today. Play more if you like!':'Five minutes is all it takes. Try to play every day.'}</p>
     <div class="toolrow"><button class="btn go" id="d5go">▶ Start Daily Five</button></div>
     <div class="toolrow"><button class="btn alt" id="d5foc">🎯 Practise only: ${esc(st.name)}</button></div>
     <p class="d5-note">“Fluent” means right <i>and</i> quick. The bars show how many facts you can already answer at speed.</p></div>`;
    $('#d5go').onclick=()=>begin(null);$('#d5foc').onclick=()=>begin(lv-1);
  }

  /* ---------------- a session ---------------- */
  function begin(focus){
    se=D.sess(S,Date.now(),{focus});k0=Math.max(S.kmax||0,D.progress(S).known);left=SEC;log.length=0;locked=false;
    root.innerHTML=`<div class="d5"><div class="d5-hud"><span id="d5t">5:00</span><i class="d5-tb"><b id="d5tb" style="width:100%"></b></i><span id="d5n">0</span></div>
     <div class="d5-card" id="d5c"><div class="d5-q" id="d5q"></div><div class="d5-sub" id="d5s">&nbsp;</div><div class="d5-opts" id="d5o"></div></div>
     <div class="d5-fb" id="d5f">&nbsp;</div><div id="d5pad"></div></div>`;
    ctx.interval(()=>{if(!se||document.hidden)return;if(qd&&Date.now()-t0>IDLE)return;left--;paint();if(left<=0&&!locked)finishNow();},1000);
    ctx.keys=e=>{if(!qd||qd.mode==='choice')return;if(/^[0-9]$/.test(e.key))key(e.key);else if(e.key==='-')key('-');else if(e.key==='.')key('.');else if(e.key==='Backspace')key('del');else if(e.key==='Enter')key('ok');};
    ask();
  }
  function paint(){const a=$('#d5t');if(!a)return;a.textContent=mm(Math.max(0,left));$('#d5tb').style.width=Math.max(0,100*left/SEC)+'%';$('#d5n').textContent=se.cor+' ✓';}
  function setPad(need){
    if(need===padNeed&&$('#d5pad').firstChild)return;padNeed=need;
    $('#d5pad').innerHTML='';$('#d5pad').appendChild(numpad(key,{compact:true,minus:need.includes('-'),dot:need.includes('.')}));
  }
  function qHtml(q,inner){return q.includes('?')?esc(q).replace('?',inner):esc(q)+' '+inner;}
  function ask(){
    if(left<=0){finishNow();return;}
    qd=D.next(se);buf='';locked=false;t0=Date.now();
    const it=qd.item,tipOn=qd.kind==='L'||qd.mode==='show';
    $('#d5f').innerHTML='&nbsp;';$('#d5c').className='d5-card';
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
    const m0=se.mast.length,d0=se.dm.length;
    const r=D.answer(se,qd,true,ms);dmToast(d0);
    logEvent('daily5',qd.item.sid+1,'right',{q:qrec(),ms,mode:qd.mode,kind:qd.kind,fast:r.fast});
    if(qd.mode!=='show')log.push({id:qd.item.id,ok:1,ms});
    const c=$('#d5c');c.classList.add(r.fast?'zip':'good');
    $('#d5f').innerHTML=r.fast?'⚡ Fast!':'✅';
    afterAnswer(m0);
    ctx.timeout(ask,r.fast?380:560);
  }
  function wrong(typed,fromChoice){
    const ms=Math.min(Date.now()-t0,20000),it=qd.item;locked=true;
    const d0=se.dm.length,ans=qd.ans,txt=qd.txt;
    D.answer(se,qd,false,ms);dmToast(d0);
    logEvent('daily5',it.sid+1,'wrong',{q:qrec(),typed:String(typed),expect:ans,ms,mode:qd.mode,kind:qd.kind});
    recWrong('daily5',it.sid+1,qrec(),{err:'wrong'});
    log.push({id:it.id,ok:0,ms});
    shake($('#d5c'));
    $('#d5f').innerHTML=`No problem — it is <b>${esc(mi(ans))}</b>.${qd.tip?' 💡 '+esc(qd.tip):''}`;
    persist();
    /* the player copies the right answer, so it sticks; then an easy question follows (the engine arranges that) */
    ctx.timeout(()=>{qd={item:it,mode:'show',kind:'W',tip:qd.tip,txt,ans};buf='';locked=false;t0=Date.now();
      $('#d5o').innerHTML='';setPad((ans.includes('-')||/[−]/.test(txt)?'-':'')+(ans.includes('.')?'.':''));
      $('#d5q').innerHTML=qHtml(txt,'<span class="d5-in" id="d5in">?</span>');$('#d5s').innerHTML=`✍️ Type <b>${esc(mi(ans))}</b> to carry on`;},fromChoice?500:700);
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
     ${r.dm.length?`<p class="d5-msg">🔧 We will revisit: ${r.dm.map(i=>esc(D.STEPS[i].name)).join(', ')} — then move on again.</p>`:''}
     <p class="d5-msg">${R.e} <b>${R.n}</b> · ${pct(r.P.core)}% of the basics</p>
     ${hard.length?`<div class="d5-hard"><b>Keep an eye on:</b> ${hard.map(it=>`<span>${esc(it.q.replace('?',mi(it.a)))}</span>`).join('')}</div>`:''}
     <div class="toolrow"><button class="btn go" id="d5again">▶ Another 5 minutes</button><button class="btn alt" id="d5home">Done for today</button></div></div></div>`;
    $('#d5again').onclick=()=>begin(null);$('#d5home').onclick=home;se=null;qd=null;ctx.keys=null;
  }
  home();
 }});
})();
