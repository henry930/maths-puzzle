/* One question = one entry. SKILLS = [[skill name, template key, n]]: n kinds of question are stored as key~0 … key~(n-1) (n = 0: the key itself).
   DF = difficulty 1-10 per key. The name is “skill · easy|medium|hard” (same bands as the player profile); questions are listed easy -> hard. */
function makeEntries(SKILLS,DF){const E=[];SKILLS.forEach(([nm,k,n])=>{const d=DF[k];for(let v=0;v<Math.max(n,1);v++)E.push({nm:nm+' · '+(d<=3?'easy':d<=6?'medium':'hard'),k:n?k+'~'+v:k,d,i:E.length});});return E.sort((a,b)=>a.d-b.d||a.i-b.i);}
// shared 5-question quiz engine (pass 4/5)
function mountQuiz(root,ctx,o){
  const RP=replayParam();ctx=replayCtx(ctx,root);
  if(bankMode(ctx,o.pool,o.QT,qBank(o),(k,cur)=>{const q=o.qq?o.qq(k,cur):(o.game?quizQ(o.game,k,cur):null);return q&&q.eq?q.eq:cur.q;}))return;
  let qs,qi,right,cur,buf,answered,res,padOpen=false,slips=0,pv=[],pi=0,cst=null,scrolled=false,tries=0;
  const isCalc=()=>!!o.calc&&!!cur&&!cur.nopad&&!cur.parts&&cur.calc!==false;   /* calc:true → the answer pad is the shared calculator keypad (calc.js) */
  const start=()=>{qs=RP?[RP.qt]:Array.from({length:o.single?1:5},()=>pick(o.pool));qi=0;right=0;res=[];next();};
  const next=()=>{cur=seedBlock(ctx,qs[qi],()=>o.QT[qs[qi]](),qBank(o),o.QT);if(!RP&&cur&&typeof kpSet==='function'){if(cur.sk)kpSet(ctx.id,cur.sk);else if(cur.tags&&cur.tags.length)kpTags(ctx,cur.tags);}buf='';cst=Calc.fresh();scrolled=false;tries=0;pv=[];pi=0;answered=false;padOpen=false;ctx.q=o.qq?o.qq(qs[qi],cur):(o.game?quizQ(o.game,qs[qi],cur):null);if(cur.optsText&&ctx.q&&typeof ctx.q==='object')ctx.q.opts=cur.optsText;draw();};
  /* after 3 wrong tries on a retry game: let the player see the answer and move on instead of being stuck */
  const skipBtn=()=>(o.retry&&o.single&&!answered&&!cur.parts&&tries>=3)?'<br><button class="btn alt skp" style="margin-top:6px">Show the answer · try another ▶</button>':'';
  const bindSkip=()=>{root.querySelectorAll('.skp').forEach(b=>b.onclick=()=>{answered=true;slips++;res.push({qt:cur.k||qs[qi],ok:false});ctx.log('wrong',{typed:'(gave up)',expect:cur.ans,err:'skipped'});draw('❌ Not this time. '+cur.ex,false);});};
  function draw(msg,ok){
    const pop=!!o.popup&&!answered&&!cur.nopad;   /* popup: the number pad only appears when the player taps to answer */
    root.innerHTML=`<div class="ch ${pop&&padOpen?'padopen':''} ${pop&&padOpen&&isCalc()?'cc':''}">${o.single?'':`<div class="statrow"><span>Question ${qi+1}/5</span><span>✅ ${right} correct (need 4)</span></div>`}
     <div class="ch-vis">${cur.visf?cur.visf(buf,answered,ok):(cur.vis||'')}</div><div class="ch-q">${cur.qf?cur.qf():cur.q}</div>
     <div class="ch-in ${ok===true?'good':ok===false?'bad':''} ${pop?'tap':''} ${isCalc()?'cx':''}" id="chin" ${cur.nopad?'hidden':''}>${cur.parts?pslots(ok):isCalc()?calcLine(pop):(buf||(pop?'<span class="ph">Tap here to type your answer ⌨</span>':'&nbsp;'))}</div>
     <div class="msg">${msg||(cur.parts&&!answered?'Type the '+cur.parts[pi].lab+', then press ✓':'&nbsp;')}${skipBtn()}</div><div id="chp"></div>
     <div class="toolrow">${answered?`<button class="btn" id="nx">${o.single?(ok?'Next ▶':'Try another ▶'):qi<4?'Next question ▶':'See result ▶'}</button>`:''}</div></div>`;
    if(!answered&&!cur.nopad&&(!pop||padOpen)){const pd=$('#chp');if(pop){pd.className='padsheet';pd.innerHTML='<div class="padbar"><span>'+(isCalc()?'🧮 Calculator · type a sum, press =':'Type your answer')+'</span>'+(o.retry&&o.single&&tries>=3&&!cur.parts?'<button class="padx skp">Show answer ▶</button>':'')+'<button class="padx" id="padx">✕ Close</button></div>';}if(pop&&isCalc()){const mr=el('div','ch-in cx cxs',calcLine(false));pd.appendChild(mr);}   /* the calculator line also sits just above the keys, so it is never hidden */
      pd.appendChild(numpad(press,{slash:!!o.slash,minus:!!o.minus,compact:!!o.compact,dot:!!o.dot,calc:isCalc()}));if(pop)$('#padx').onclick=()=>{padOpen=false;scrolled=false;draw(msg,ok);};
      if(pop&&isCalc()&&!scrolled){scrolled=true;const v=root.querySelector('.ch-vis');if(v&&v.scrollIntoView)v.scrollIntoView({block:'start'});
        /* short phones: the keypad sheet is tall, so make room for it and keep the question text above it (the figure may scroll off the top) */
        const ch=root.querySelector('.ch'),sh=root.querySelector('.padsheet'),qe=root.querySelector('.ch-q');
        if(ch&&sh&&qe){ch.style.paddingBottom=(sh.offsetHeight+12)+'px';const over=qe.getBoundingClientRect().bottom-(innerHeight-sh.offsetHeight-8);   /* offsetHeight, not the rect: the sheet is still sliding up */
          if(over>0)window.scrollBy(0,over);}}}
    if(pop&&$('#chin'))$('#chin').onclick=()=>{padOpen=!padOpen;draw(msg,ok);};
    {const fb=$('#ftg',root);if(fb)fb.onclick=()=>{cur.form=1-(cur.form||0);draw(msg,ok);};}   /* games can offer a second form of the same equation */
    if(cur.after)cur.after(root,{open:()=>{if(!answered&&!padOpen){padOpen=true;draw(msg,ok);}},set:s=>{if(!answered){buf=String(s);draw();}},submit,buf:()=>buf,log:(k,d)=>ctx.log(k,d),redraw:()=>draw(msg,ok)});   /* games with their own input (drag-and-drop) set the answer and submit through this */
    if($('#nx'))$('#nx').onclick=advance;
    bindSkip();
  }
  /* calculator mode: the answer box is the calculator line: the last sum (small) above what you are typing */
  function calcLine(pop){const h=cst.hist?`<span class="cx-h">${esc(cst.hist)} =</span>`:'',e=cst.err?`<span class="cx-e">${esc(cst.err)}</span>`:'';
    return h+(buf?`<span class="cx-b ${buf.length>14?'sm':''}">${esc(buf)}</span>`:(pop&&!e?'<span class="ph">Tap here to type or use the calculator 🧮</span>':'&nbsp;'))+e;}
  /* update just the calculator lines in place (redrawing the whole pad on every key made it flash) */
  function calcRefresh(msg){const c=$('#chin'),m=root.querySelector('.cxs');if(!c||!m){draw(msg);return;}c.innerHTML=calcLine(true);m.innerHTML=calcLine(false);const mm=root.querySelector('.msg');if(mm){mm.innerHTML=(msg||'&nbsp;')+skipBtn();bindSkip();}}
  /* multi-part answers (e.g. 6x⁵): one slot per part, ✓ moves to the next slot and submits after the last */
  function pslots(ok){return cur.pshow(cur.parts.map((p,i)=>{const t=answered?(pv[i]!=null?pv[i]:'?'):i<pi?pv[i]:i===pi?(buf||'?'):'?';return `<span class="ps${i===pi&&!answered?' on':''}">${t}</span>`;}));}
  function nextPart(){const p=o.parse(buf);if(!p){draw('Type the '+cur.parts[pi].lab+' first');return;}pv[pi]=p.v;if(pi<cur.parts.length-1){pi++;buf='';draw();return;}submit();}
  function press(k){
    if(answered||(cur.nopad&&k!=='ok'))return;
    if(isCalc()){cst.buf=buf;const r=Calc.key(cst,k);buf=cst.buf;if(r==='submit')return submit();calcRefresh(r==='eval'?'🧮 '+buf+' · round it if the question asks, then press ✓':'');return;}
    if(k==='del'){if(cur.parts&&buf===''&&pi>0){pi--;buf=String(pv[pi]);pv.length=pi;}else buf=buf.slice(0,-1);}else if(k==='ok')return cur.parts?nextPart():submit();else if(buf.length<12)buf+=k;
    draw();
  }
  const near=(a,b)=>Math.abs(a-b)<=Math.min(1e-6,Math.abs(b)*1e-6||1e-6);   /* tight enough for tiny answers like 0.0002 */
  function submit(){
    if(cur.nopad&&buf==='')buf=String(cur.start);
    if(isCalc())buf=Calc.canon(buf);
    const p=o.parse(buf);if(!p){draw(o.slash?'Type an answer first, e.g. 3/10':'Type an answer first');return;}
    answered=true;
    if(cur.parts)pv[pi]=p.v;let rnd=false;                                       /* calculator answers: a long decimal that rounds to the asked decimal places is right (cur.dp = decimal places asked) */
    if(isCalc()&&cur.dp!=null&&!cur.parts&&!near(p.v,cur.ans)){const f=Math.pow(10,cur.dp);rnd=Math.abs(Math.round(p.v*f+1e-9)/f-cur.ans)<1e-9;}
    const val=cur.parts?cur.parts.every((q,i)=>near(pv[i],q.ans)):(near(p.v,cur.ans)||rnd);let ok=val;
    if(ok&&cur.simplest&&p.n!=null&&gcd(p.n,p.d)!==1)ok=false,cur.ex='Right value, but the answer must be in its simplest form. '+cur.ex;
    if(!ok&&o.retry&&!cur.parts){                      /* retry:true → a wrong answer is not the end: the player keeps trying the same question */
      answered=false;slips++;tries++;ctx.log('wrong',{typed:(cur.optsText&&cur.optsText[+buf]!=null?cur.optsText[+buf]:buf),expect:(cur.optsText&&cur.optsText[+cur.ans]!=null?cur.optsText[+cur.ans]:cur.ans),err:val?'not_simplified':'wrong_value'});
      if(cur.nopad){(cur.tried=cur.tried||[]).push(+buf);cur.chosen=null;}
      const hint=tries>=3&&cur.ex?'<br><span class="tg-hint">💡 '+String(cur.ex).split('<br><b>Answer')[0]+'</span>':'';   /* after 3 tries, show the working (not the answer) */
      buf='';cst=Calc.fresh();draw('❌ Not quite — try again.'+hint);return;}
    if(ok)right++;else slips++;
    res.push({qt:cur.k||qs[qi],ok});ctx.log(ok?'right':'wrong',ok?{typed:cur.parts?pv.join(','):(cur.optsText&&cur.optsText[+buf]!=null?cur.optsText[+buf]:buf)}:{typed:cur.parts?pv.join(','):(cur.optsText&&cur.optsText[+buf]!=null?cur.optsText[+buf]:buf),expect:cur.parts?cur.parts.map(q=>q.ans).join(','):(cur.optsText&&cur.optsText[+cur.ans]!=null?cur.optsText[+cur.ans]:cur.ans),err:val?'not_simplified':'wrong_value'});
    draw((ok?'✅ Correct! '+(rnd?buf+' rounds to '+cur.ans+' to '+cur.dp+' d.p. ':''):'❌ Not quite. ')+cur.ex,ok);
  }
  function advance(){
    if(o.single){                                   /* one question = one level: solve it to clear the level, otherwise try another */
      if(res[res.length-1].ok){ctx.perf={hints:slips,undos:0,restarts:0};ctx.win(o.winTitle||'Well done!',((REG.find(x=>x.id===ctx.id)||{}).unit||'Question')+' cleared!',()=>{slips=0;start();},'Play again');}
      else start();
      return;}
    if(qi<4){qi++;next();return;}
    {ctx.q=levelQ(ctx.id,ctx.lv);ctx.perf={right,of:5,wrong:res.filter(r=>!r.ok).map(r=>r.qt)};}
    if(right>=4)ctx.win(o.winTitle||'Well done!',`You got ${right}/5 right.`,start,'Play again');
    else{ctx.log('fail',ctx.perf);root.innerHTML=`<div class="ch"><div class="big-emo" style="text-align:center">💪</div><div class="ch-q" style="text-align:center">You got ${right}/5. You need 4 to pass — have another go!</div><div class="toolrow"><button class="btn" id="rt">Try again</button></div></div>`;$('#rt').onclick=start;}
  }
  ctx.keys=e=>{if(isCalc()&&!answered){const k=Calc.fromKeyboard(e);if(k){e.preventDefault&&e.preventDefault();press(k);}return;}if(/^[0-9.]$/.test(e.key)||(o.slash&&e.key==='/')||(o.minus&&e.key==='-'))press(e.key);else if(e.key==='Backspace'){e.preventDefault();press('del');}else if(e.key==='Enter')press('ok');};
  start();
  return{QT:o.QT};
}
