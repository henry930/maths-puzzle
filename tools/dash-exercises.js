/* ================= Exercises (teacher builds a set of numbered questions, students play it from a link / QR code) ================= */
ST.tab='act';ST.ex={view:'list',list:null,msg:'',B:null,R:null,code:'',cell:null};
const exUrl=c=>new URL('../exercise/?c='+c,location.href).href;
const game_id=(g,it)=>qidTxt(g,it.qk,it.no,ST.ex.B?ST.ex.B.lv:1,it.qid);
const exKey=q=>q.qid!=null?q.g+'|'+q.qid:q.g+'|'+(q.qk||'')+'|L'+(q.l||'')+'|'+q.no;
function tabsBar(){const t=(k,l)=>h('button',{class:ST.tab===k?'on':'','aria-pressed':String(ST.tab===k),onclick:()=>{ST.tab=k;if(k==='ex'){ST.ex.view='list';exLoadList();}render();}},l);
  return h('div',{class:'bar',style:'margin:0 0 8px'},h('div',{class:'seg',role:'group','aria-label':'Dashboard section'},t('act','Activity'),t('ex','Exercises')));}
async function exLoadList(){const r=await rpc('pz_ex_list',{p_key:ST.key});ST.ex.list=r&&r.ok?r.exercises:[];ST.ex.msg=r&&r.ok?'':'Could not load your Exercises.';if(ST.tab==='ex')render();}
function exRender(app){const E=ST.ex;app.append(tabsBar());
  if(E.view==='build')return exBuild(app);if(E.view==='link')return exLink(app,E.code);if(E.view==='res')return exResults(app);
  app.append(h('div',{class:'card'},h('h2',{},'Exercises'),h('p',{class:'sub'},'Pack numbered questions into an Exercise, give students the link or QR code, then review the results here. Students must be logged in as players.'),
    h('button',{class:'on',onclick:()=>{E.B={title:'',mins:'',game:'',lv:1,items:null,loading:false,err:'',sel:[],prev:{}};E.view='build';render();}},'+ New Exercise')));
  if(E.list==null){app.append(h('p',{class:'msg'},'Loading…'));return;}
  if(E.msg)app.append(h('p',{class:'msg err'},E.msg));
  if(!E.list.length)app.append(h('p',{class:'msg'},'No Exercises yet.'));
  E.list.forEach(x=>app.append(h('div',{class:'card'},h('h2',{},x.title+(x.closed?' (closed)':'')),
    h('p',{class:'sub',style:'margin:0 0 8px'},x.n+' question'+(x.n>1?'s':'')+(x.mins?' · ⏱ '+x.mins+' min':' · no time limit')+' · '+x.done+' submitted'+(x.going?' · '+x.going+' working':'')+' · '+fmtDT(new Date(x.created_at).getTime())+' · code '+x.code),
    h('div',{class:'bar',style:'margin:0'},h('button',{class:'on',onclick:()=>{E.code=x.code;E.view='link';render();}},'Link & QR code'),h('button',{onclick:()=>exOpenRes(x.code)},'Results'),
      h('button',{onclick:async()=>{await rpc('pz_ex_close',{p_key:ST.key,p_code:x.code,p_closed:!x.closed});exLoadList();}},x.closed?'Reopen':'Close'),
      h('button',{style:'color:#dc3c3d;border-color:#dc3c3d',onclick:async()=>{if(!confirm('Delete "'+x.title+'"?\n\nThis also deletes all '+(x.done+x.going)+' student result'+((x.done+x.going)===1?'':'s')+' for it. This cannot be undone.'))return;const r=await rpc('pz_ex_delete',{p_key:ST.key,p_code:x.code});if(!(r&&r.ok)){E.msg='Could not delete it.';}exLoadList();}},'Delete')))));
  exTeachers(app);}
/* ---------- teacher keys (master key only) ---------- */
async function exTeachLoad(){const r=await rpc('pz_tk_list',{p_key:ST.key});ST.ex.T=r&&r.ok?r.teachers:false;if(ST.tab==='ex')render();}
function exTeachers(app){const E=ST.ex;if(E.T===undefined){E.T=null;exTeachLoad();}if(!E.T&&E.T!==null)return;if(E.T===null)return;
  const c=h('div',{class:'card'},h('h2',{},'Other teachers'),h('p',{class:'sub'},'Each teacher has their own key. Each teacher only sees, changes and deletes the Exercises they created. Give a teacher their key privately; only the main key can add teachers.'));
  (E.T||[]).forEach(t=>c.append(h('p',{style:'margin:4px 0'},'👤 '+t.label+' · '+t.exercises+' Exercise'+(t.exercises===1?'':'s'))));
  const nm=h('input',{placeholder:'Teacher name',style:'margin:4px 6px 4px 0'}),ky=h('input',{placeholder:'New key (6+ characters)',style:'margin:4px 6px 4px 0'}),ms=h('p',{class:'msg'});
  c.append(nm,ky,h('button',{class:'on',onclick:async()=>{const r=await rpc('pz_tk_add',{p_key:ST.key,p_label:nm.value,p_newkey:ky.value});if(r&&r.ok){E.T=undefined;render();}else ms.textContent=r&&r.error==='key_taken'?'That key is already used.':r&&r.error==='too_short'?'Give a name and a key of 6+ characters.':'Could not add the teacher.';}},'Add teacher'),ms);
  app.append(c);}
/* ---------- link + QR ---------- */
function exLink(app,code){const url=exUrl(code);let img=null;try{const q=qrcode(0,'M');q.addData(url);q.make();img=q.createDataURL(8,3);}catch(e){}
  const ex=(ST.ex.list||[]).find(x=>x.code===code);
  app.append(h('div',{class:'bar',style:'margin:0 0 8px'},h('button',{class:'link',onclick:()=>{ST.ex.view='list';exLoadList();render();}},'← All Exercises')),
    h('div',{class:'card'},h('h2',{},ex?ex.title:'Exercise'),h('p',{class:'sub'},'Students scan the QR code or open the link, log in with their player name and PIN, and answer in order. They see their score at the end.'),
      h('div',{style:'text-align:center;margin:8px 0'},img?h('img',{src:img,alt:'QR code for the Exercise',style:'width:min(260px,70vw);height:auto;image-rendering:pixelated;background:#fff;padding:6px;border-radius:8px'}):h('p',{class:'msg err'},'Could not draw the QR code.')),
      h('p',{style:'overflow-wrap:anywhere;font-family:ui-monospace,Menlo,monospace;font-size:13px;margin:6px 0'},url),
      h('div',{class:'bar',style:'margin:8px 0 0'},h('button',{class:'on',onclick:ev=>{try{navigator.clipboard.writeText(url);ev.target.textContent='Copied ✓';}catch(e){ev.target.textContent='Press and hold the link to copy';}}},'Copy link'),
        img?h('a',{href:img,download:'exercise-'+code+'.gif',style:'text-decoration:none'},h('button',{},'Download QR')):null,
        h('button',{onclick:()=>window.print()},'Print'),h('button',{onclick:()=>exOpenRes(code)},'Results'))));}
/* ---------- builder ---------- */
function exBuild(app){const B=ST.ex.B;
  app.append(h('div',{class:'bar',style:'margin:0 0 8px'},h('button',{class:'link',onclick:()=>{ST.ex.view='list';render();}},'← Cancel')));
  app.append(h('div',{class:'card'},h('h2',{},'Exercise settings'),
    h('input',{placeholder:'Exercise title (e.g. Indices starter)',value:B.title,maxlength:'80',style:'width:100%;margin:0 0 10px',oninput:e=>{B.title=e.target.value;}}),
    h('label',{style:'display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-weight:600'},'⏱ Time limit',h('input',{type:'number',inputmode:'numeric',min:'0',max:'600',placeholder:'none',value:B.mins,style:'width:80px;margin:0','aria-label':'Time limit in minutes',oninput:e=>{B.mins=e.target.value;}}),'minutes'),
    h('p',{class:'sub',style:'margin:6px 0 0'},'Leave the time limit empty for no limit. When time runs out the students\' work is submitted automatically.')));
  const ids=Object.keys(GAMES).filter(id=>GLEV[id]).sort((a,b)=>gname(a).localeCompare(gname(b)));
  const gsel=h('select',{'aria-label':'Game',onchange:e=>{B.game=e.target.value;B.lv=1;B.items=null;B.err='';if(B.game)exLoadBank();else render();}},h('option',{value:''},'Choose a game…'),ids.map(id=>h('option',{value:id,selected:id===B.game},gname(id))));
  const lvs=B.game?GLEV[B.game]:[];
  const lsel=h('select',{'aria-label':'Level',onchange:e=>{B.lv=+e.target.value;B.items=null;B.err='';exLoadBank();}},lvs.map((n,i)=>h('option',{value:i+1,selected:i+1===B.lv},(i+1)+'. '+n)));
  app.append(h('div',{class:'card'},h('h2',{},'1. Choose questions'),h('p',{class:'sub'},'Pick a game and level, then tick the numbered questions to add. Each number is the same question for every student.'),h('div',{class:'bar',style:'margin:0'},gsel,B.game?lsel:null)));
  if(B.loading)app.append(h('p',{class:'msg'},'Loading the questions…'));
  if(B.err)app.append(h('p',{class:'msg err'},B.err));
  if(B.items){
    const groups={};B.items.forEach(it=>{(groups[it.qk]=groups[it.qk]||[]).push(it);});
    const add=it=>{if(B.sel.length>=100)return;if(!B.sel.some(s=>exKey(s)===exKey(it)))B.sel.push({g:B.game,l:B.lv,qk:it.qk,no:it.no,qid:it.qid,eq:it.eq,opts:it.opts||null});};
    const rm=it=>{B.sel=B.sel.filter(s=>exKey(s)!==exKey(Object.assign({g:B.game},it)));};
    const has=it=>B.sel.some(s=>exKey(s)===exKey(Object.assign({g:B.game},it)));
    const box=h('div',{class:'card'},h('div',{class:'bar',style:'margin:0 0 6px'},h('b',{},B.items.length+' questions in this level'),
      h('button',{onclick:()=>{const pool=B.items.filter(it=>!has(it));for(let i=0;i<5&&pool.length;i++){add(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);}render();}},'Add 5 random'),
      h('button',{onclick:()=>{B.items.forEach(add);render();}},'Add all')));
    Object.keys(groups).forEach(k=>{box.append(h('div',{class:'sub',style:'margin:10px 0 2px;font-weight:600'},(k?'Knowledge point '+k:'Level questions')+' · '+groups[k].length+' question'+(groups[k].length>1?'s':'')));
      groups[k].forEach(it=>{const pk=exKey(Object.assign({g:B.game},it));
        box.append(h('div',{style:'padding:6px 0;border-top:1px solid var(--grid)'},
          h('label',{style:'display:flex;gap:8px;align-items:flex-start;cursor:pointer'},h('input',{type:'checkbox',checked:has(it),style:'width:auto;margin-top:3px',onchange:e=>{if(e.target.checked)add(it);else rm(it);render();}}),
            h('span',{style:'overflow-wrap:anywhere'},h('b',{},game_id(B.game,it)+'  '),it.eq||'(see preview)',it.opts?h('span',{class:'sub',style:'display:block;margin:2px 0 0'},'Options: '+it.opts.join(' · ')):null)),
          h('button',{class:'link',style:'margin:2px 0 0 26px',onclick:()=>{B.prev[pk]=!B.prev[pk];render();}},B.prev[pk]?'Hide preview':'Preview'),
          B.prev[pk]?h('iframe',{src:'../'+B.game+'/?r='+encodeURIComponent(it.qk)+'.'+it.no+'&preview=all#'+B.lv,style:'width:100%;height:460px;border:1px solid var(--grid);border-radius:8px;margin-top:6px;background:#fff'}):null));});});
    app.append(box);}
  /* selected */
  const sc=h('div',{class:'card'},h('h2',{},'2. Your Exercise ('+B.sel.length+' question'+(B.sel.length===1?'':'s')+')'));
  if(!B.sel.length)sc.append(h('p',{class:'sub'},'Nothing added yet.'));
  B.sel.forEach((s,i)=>sc.append(h('div',{style:'display:flex;gap:6px;align-items:flex-start;padding:6px 0;border-top:1px solid var(--grid)'},
    h('span',{style:'flex:1;overflow-wrap:anywhere'},h('b',{},(i+1)+'. '),h('span',{class:'sub',style:'margin:0'},gname(s.g)+' · level '+s.l+' · ID '+qidTxt(s.g,s.qk,s.no,s.l,s.qid)+' — '),s.eq||''),
    h('button',{'aria-label':'Move up',disabled:i===0,onclick:()=>{[B.sel[i-1],B.sel[i]]=[B.sel[i],B.sel[i-1]];render();}},'↑'),
    h('button',{'aria-label':'Move down',disabled:i===B.sel.length-1,onclick:()=>{[B.sel[i+1],B.sel[i]]=[B.sel[i],B.sel[i+1]];render();}},'↓'),
    h('button',{'aria-label':'Remove',onclick:()=>{B.sel.splice(i,1);render();}},'✕'))));
  const msg=h('p',{class:'msg err',style:'margin:6px 0 0'});
  sc.append(h('div',{class:'bar',style:'margin:8px 0 0'},h('button',{class:'on',onclick:async ev=>{if(!B.sel.length){msg.textContent='Add at least one question.';return;}ev.target.disabled=true;msg.textContent='';
    const r=await rpc('pz_ex_save',{p_key:ST.key,p_title:B.title||'Exercise',p_qs:B.sel,p_mins:(+B.mins>0?Math.round(+B.mins):null)});if(r&&r.ok){ST.ex.code=r.code;ST.ex.list=null;ST.ex.view='link';await exLoadList();ST.ex.view='link';render();}else{ev.target.disabled=false;msg.textContent=r&&r.error==='bad_key'?'The teacher key was not accepted.':'Could not save. Try again.';}}},'Create Exercise, link and QR code')),msg);
  app.append(sc);}
function exLoadBank(){const B=ST.ex.B;B.loading=true;B.items=null;B.err='';render();const g=B.game,lv=B.lv;
  const f=h('iframe',{src:'../'+g+'/?bank=1&preview=all#'+lv,style:'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none','aria-hidden':'true',tabindex:'-1'});
  let done=false;const fin=(items,err)=>{if(done)return;done=true;removeEventListener('message',on);f.remove();if(B.game!==g||B.lv!==lv)return;B.loading=false;B.items=items;B.err=err||'';render();};
  const on=e=>{const d=e.data;if(d&&d.pz==='bank'&&d.game===g&&d.lv===lv)fin(d.items&&d.items.length?d.items:null,d.items&&d.items.length?'':'No numbered questions in this level (it may be a puzzle level). Try another level or game.');};
  addEventListener('message',on);document.body.append(f);setTimeout(()=>fin(null,'This game cannot be added to Exercises yet. Try another game.'),9000);}
/* ---------- results ---------- */
async function exOpenRes(code){const E=ST.ex;E.view='res';E.R=null;E.code=code;E.cell=null;render();const r=await rpc('pz_ex_results',{p_key:ST.key,p_code:code});E.R=r&&r.ok?r:{error:true};render();}
function exResults(app){const E=ST.ex,R=E.R;
  if(!(R&&E.cell))app.append(h('div',{class:'bar',style:'margin:0 0 8px'},h('button',{class:'link',onclick:()=>{E.view='list';exLoadList();render();}},'← All Exercises')));
  if(!R){app.append(h('p',{class:'msg'},'Loading…'));return;}
  if(R.error){app.append(h('p',{class:'msg err'},'Could not load the results.'));return;}
  const ex=R.exercise,all=R.attempts,at=all.filter(a=>a.finished!==false),n=ex.qs.length;
  if(E.cell){exAnsPage(app,ex);return;}
  const avg=at.length?at.reduce((s,a)=>s+a.score/Math.max(1,a.total),0)/at.length:0;
  app.append(h('div',{class:'card'},h('h2',{},ex.title),h('p',{class:'sub',style:'margin:0 0 8px'},n+' questions · '+(ex.mins?'⏱ '+ex.mins+' min · ':'no time limit · ')+'code '+ex.code+(ex.closed?' · closed':'')),
    h('div',{class:'tiles',style:'margin:0'},h('div',{class:'tile'},h('div',{class:'l'},'Finished'),h('div',{class:'v'},String(at.length))),h('div',{class:'tile'},h('div',{class:'l'},'Class average'),h('div',{class:'v'},at.length?Math.round(avg*100)+'%':'–')),
      h('div',{class:'tile'},h('div',{class:'l'},'Average time'),h('div',{class:'v'},at.length?fmtT(at.reduce((s,a)=>s+a.secs,0)/at.length/60):'–'))),
    h('div',{class:'bar',style:'margin:10px 0 0'},h('button',{class:'on',onclick:()=>{E.view='link';render();}},'Link & QR code'),h('button',{onclick:()=>{E.R=null;exOpenRes(ex.code);}},'Refresh'),h('button',{onclick:async()=>{const v=prompt('Time limit in minutes (leave empty for no limit):',ex.mins||'');if(v===null)return;const m=parseInt(v,10);const r=await rpc('pz_ex_set_mins',{p_key:ST.key,p_code:ex.code,p_mins:m>0?m:null});if(r&&r.ok){E.R=null;exOpenRes(ex.code);}else alert('Could not change the time limit.');}},'⏱ '+(ex.mins?ex.mins+' min (change)':'Set time limit')),at.length?h('button',{onclick:()=>exCsv(R)},'Download CSV'):null)));
  if(!all.length){app.append(h('p',{class:'msg'},'No one has started yet.'));return;}
  /* student x question grid */
  const head=['Student','Score','Time'].concat(ex.qs.map((q,i)=>'Q'+(i+1)));
  const rows=all.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(a=>{const by={};(a.answers||[]).forEach(x=>by[x.i]=x);const fin=a.finished!==false;
    return[fin?a.name:a.name+' (in progress)',a.score+'/'+(fin?a.total:(a.answers||[]).length+' so far'),fmtT(a.secs/60)].concat(ex.qs.map((q,i)=>{const x=by[i];if(!x)return'–';return h('button',{class:'link',style:'text-decoration:none;font-weight:700;color:'+(x.ok?'#1a9a52':'#dc3c3d'),'aria-label':(x.ok?'Correct':'Wrong')+', show answer',onclick:()=>{E.cell={name:a.name,q:i,x};window.scrollTo(0,0);render();}},x.ok?'✓':'✗');}));});
  const pct=['Correct','',''].concat(ex.qs.map((q,i)=>{const tot=all.filter(a=>(a.answers||[]).some(x=>x.i===i)).length;const c=all.filter(a=>(a.answers||[]).some(x=>x.i===i&&x.ok)).length;return tot?Math.round(c/tot*100)+'%':'–';}));
  rows.push(pct.map((c,i)=>i===0?h('b',{},'% correct'):c));
  app.append(h('div',{class:'card'},h('h2',{},'Results by student'),h('p',{class:'sub'},'Tap ✓ or ✗ to see what the student answered.'),tbl(head,rows,[0])));
  /* per question: wrong answers */
  const qc=h('div',{class:'card'},h('h2',{},'Questions that caused trouble'),h('p',{class:'sub'},'Most common wrong answers for each question.'));
  ex.qs.forEach((q,i)=>{const wr=all.map(a=>(a.answers||[]).find(x=>x.i===i)).filter(x=>x&&!x.ok);if(!wr.length)return;const cnt={};wr.forEach(x=>{const k=x.typed||'(nothing)';cnt[k]=(cnt[k]||0)+1;});
    qc.append(h('div',{style:'padding:8px 0;border-top:1px solid var(--grid);overflow-wrap:anywhere'},h('b',{},'Q'+(i+1)+' · '+wr.length+' of '+all.filter(a=>(a.answers||[]).some(x=>x.i===i)).length+' wrong'),h('div',{class:'sub',style:'margin:2px 0'},q.eq||''),
      h('div',{},Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k,v])=>h('span',{style:'display:inline-block;margin:2px 8px 2px 0;padding:2px 8px;border:1px solid var(--grid);border-radius:8px'},k+' ×'+v)))));});
  if(qc.children.length>2)app.append(qc);
  /* not finished */
  const done=new Set(at.map(a=>a.name.toLowerCase()));const miss=ST.players.filter(p=>!done.has(p.name.toLowerCase())).map(p=>p.name);
  if(miss.length)app.append(h('div',{class:'card'},h('h2',{},'Not finished yet ('+miss.length+')'),h('p',{class:'sub',style:'margin:0;overflow-wrap:anywhere'},miss.join(', '))));}
function exAnsPage(app,ex){const E=ST.ex,c=E.cell,q=ex.qs[c.q],x=c.x;
  const link='../'+q.g+'/?r='+encodeURIComponent(q.qk||'')+'.'+q.no+(x.typed?'&a='+encodeURIComponent(x.typed)+'&ok='+(x.ok?1:0)+(x.expect&&!x.ok?'&e='+encodeURIComponent(x.expect):''):'')+(x.work&&x.work.length?'&w='+x.work.map(encodeURIComponent).join('~'):'')+'&preview=all#'+(q.l||1);
  const norm=t=>String(t==null?'':t).trim().toLowerCase();
  app.append(h('div',{class:'bar',style:'margin:0 0 8px'},h('button',{class:'link',onclick:()=>{E.cell=null;render();}},'← Back to results')));
  const card=h('div',{class:'card'},h('h2',{style:'margin:0'},c.name+' · Question '+(c.q+1)),
    h('p',{class:'sub'},gname(q.g)+' · level '+(q.l||1)+' · Question ID '+qidTxt(q.g,q.qk,q.no,q.l,q.qid)),
    h('div',{class:'qbox'},q.eq||'(see the game)'));
  if(q.opts&&q.opts.length){const o=h('div',{style:'margin:10px 0'});q.opts.forEach(t=>{const chosen=norm(t)===norm(x.typed),right=x.ok?chosen:(x.expect&&norm(t)===norm(x.expect));
    o.append(h('div',{style:'padding:8px 10px;margin:4px 0;border-radius:10px;overflow-wrap:anywhere;border:2px solid '+(chosen?(x.ok?'#1a9a52':'#dc3c3d'):right?'#1a9a52':'var(--grid)')+';background:'+(chosen?(x.ok?'#e6f6ec':'#fdeaea'):right?'#e6f6ec':'transparent')},String(t),chosen?h('b',{},'  ← '+c.name+' chose this'+(x.ok?' ✓':' ✗')):(right?h('b',{},'  ← correct answer'):null)));});card.append(o);}
  card.append(h('div',{style:'margin:10px 0;padding:10px 12px;border-radius:10px;overflow-wrap:anywhere;background:'+(x.ok?'#e6f6ec':'#fdeaea')},
    h('div',{class:'sub',style:'margin:0'},x.ok?'Correct':'Wrong'),h('div',{style:'font-size:18px'},(q.g==='balance'?'Result: ':'Answered: '),h('b',{},x.typed||'(nothing)')),
    x.ok||!x.expect?null:h('div',{style:'margin-top:4px'},'Correct answer: ',h('b',{},x.expect)),
    x.perf&&(x.perf.hints||x.perf.undos||x.perf.restarts)?h('div',{class:'sub',style:'margin:6px 0 0'},[x.perf.hints?x.perf.hints+' hint'+(x.perf.hints>1?'s':''):null,x.perf.undos?x.perf.undos+' undo'+(x.perf.undos>1?'s':''):null,x.perf.restarts?x.perf.restarts+' restart'+(x.perf.restarts>1?'s':''):null].filter(Boolean).join(' · ')):null,
    x.ev&&x.ev.length>1?h('div',{style:'margin-top:8px'},h('div',{class:'sub',style:'margin:0 0 4px'},'Everything the student did:'),x.ev.map(v=>h('div',{style:'padding:3px 0;border-top:1px solid var(--grid);font-size:13px;overflow-wrap:anywhere'},v.t+' s · '+v.k+(v.d?': '+v.d:'')))):null,
    x.work&&x.work.length?h('div',{style:'margin-top:8px'},h('div',{class:'sub',style:'margin:0 0 4px'},'The student\'s steps, in order:'),x.work.map((w,k)=>h('div',{style:'padding:4px 0;border-top:1px solid var(--grid)'},(k+1)+'. '+w))):null,h('div',{class:'sub',style:'margin:4px 0 0'},'Time: '+x.secs+' s'+(x.changed?' · changed this answer '+x.changed+' time'+(x.changed>1?'s':''):''))));
  card.append(h('a',{class:'btn',href:link,target:'_blank',rel:'noopener',style:'text-decoration:none;display:inline-block'},'Open this exact question in the game ▶'));
  app.append(card);}
function exCsv(R){const cc=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';const ex=R.exercise;
  const head=['Student','Score','Total','Seconds','Submitted'].concat(ex.qs.map((q,i)=>'Q'+(i+1)+' '+qidTxt(q.g,q.qk,q.no,q.l,q.qid)));
  const lines=[head.map(cc).join(',')].concat(R.attempts.map(a=>{const by={};(a.answers||[]).forEach(x=>by[x.i]=x);return[a.name,a.score,a.total,a.secs,a.submitted_at].concat(ex.qs.map((q,i)=>by[i]?(by[i].ok?'correct: ':'wrong: ')+by[i].typed:'')).map(cc).join(',');}));
  const b=new Blob([lines.join('\n')],{type:'text/csv'});const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download='exercise-'+ex.code+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);}
