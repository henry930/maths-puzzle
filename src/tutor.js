/* ---------- shared animated lessons (“🎓 Show me how”) ----------
   A lesson is {name,tags,make(){return{title,frames:[{cap,eq,items}],ifr?}}}.  Items are blocks / text / bars / boxes that slide between frames.
   Games call openTut(lesson) from a button.  The caption of each frame is read aloud (recorded clip if one exists, else the browser voice). */
const TOPY=40,tb=(id,t,c,x,y,o)=>Object.assign({id,k:'b',t,c,x,y},o||{}),tt=(id,h,x,y,o)=>Object.assign({id,k:'t',h,x,y},o||{}),
  tbar=(id,x,y,w,o)=>Object.assign({id,k:'bar',x,y,w},o||{}),tbox=(id,x,y,w,h,o)=>Object.assign({id,k:'box',x,y,w,h},o||{});
const TF=(cap,eq,items)=>({cap,eq,items}),ctr=it=>Object.assign(it,{ctr:1});
const SPK=typeof speechSynthesis!=='undefined'&&typeof SpeechSynthesisUtterance!=='undefined';
const ixh=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return h.toString(16).padStart(8,'0');};
const spokenT=h=>String(h).replace(/<span class="xf"><b>(.*?)<\/b><b>(.*?)<\/b><\/span>/g,' $1 over $2 ').replace(/<span class="fr"><i>(.*?)<\/i><i>(.*?)<\/i><\/span>/g,' $1 over $2 ').replace(/<sup[^>]*>(.*?)<\/sup>/g,' to the power $1 ').replace(/<sub>(.*?)<\/sub>/g,' base $1 ').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/−/g,' minus ').replace(/⇄/g,' is the same as ').replace(/=/g,' equals ').replace(/\+/g,' plus ').replace(/(\d)\/(\d)/g,'$1 over $2').replace(/\s+/g,' ').trim();
function openTut(T,ctx){document.querySelectorAll('.tutpop').forEach(o=>o.remove());
  const ov=document.createElement('div');ov.className='overlay tutpop';ov.innerHTML='<div class="tutcard"><button class="tutx" aria-label="Close">✕</button><div class="tutbody"></div></div>';document.body.appendChild(ov);
  let h=null;const close=()=>{try{h&&h.stop();}catch(e){}ov.remove();};ov.querySelector('.tutx').onclick=close;ov.addEventListener('click',e=>{if(e.target===ov)close();});
  if(ctx&&ctx.cleanups)ctx.cleanups.push(()=>{try{h&&h.stop();}catch(e){}});
  h=tutMount(ov.querySelector('.tutbody'),T,{win:close,q:null,log(){}});}
function tutMount(root,T,ctx){
  let tut=T.make(),fi=0,playing=true,sp=1,timer=null,fb=null,els={},voiceOn=SPK||typeof IXA!=='undefined',tok=0,mode='b',AUD=null;
  const FR=()=>mode==='i'&&tut.ifr?tut.ifr:tut.frames;
  const stopT=()=>{clearTimeout(timer);clearTimeout(fb);timer=fb=null;};
  const hush=()=>{tok++;if(AUD){try{AUD.onended=AUD.onerror=null;AUD.pause();}catch(e){}}if(SPK)try{speechSynthesis.cancel();}catch(e){}};
  const stop=()=>{stopT();hush();clearInterval(wd);};const wd=setInterval(()=>{if(!root.isConnected)stop();},500);
  const voice=()=>{if(!SPK)return null;const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));if(!vs.length)return null;
    const sc=v=>(/en-GB/i.test(v.lang)?4:/en-US|en-AU|en-IE|en-IN/i.test(v.lang)?2:0)+(/natural|neural|online|premium|enhanced|siri/i.test(v.name)?6:0)+(/google|samantha|serena|daniel|karen|libby|sonia|aria|jenny|ava|allison|moira|tessa|kate|stephanie/i.test(v.name)?3:0)-(/espeak|compact|novelty|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|pipe organ|trinoids|whisper|zarvox|albert|fred|junior|kathy|ralph/i.test(v.name)?8:0)+(v.localService===false?1:0);
    return vs.slice().sort((a,b)=>sc(b)-sc(a))[0];};
  /* the same recorded 'Heart' voice as every game intro; browser voice only if a clip is missing */
  const clip=(text,my,done)=>{if(typeof IXA==='undefined'||typeof ROOT==='undefined')return false;const h=ixh(text);if(!IXA.has(h))return false;
    try{if(!AUD)AUD=new Audio();AUD.onended=()=>done();AUD.onerror=()=>{if(my===tok)tts(text,my,done);};AUD.src=ROOT+'audio/indices/'+h+'.mp3';AUD.playbackRate=sp;AUD.preservesPitch=true;
      const pr=AUD.play();if(pr&&pr.catch)pr.catch(()=>{if(my===tok)tts(text,my,done);});return true;}catch(e){return false;}};
  const draw=()=>{stop();els={};root.innerHTML=`<div class="ch tutc"><div class="tut-title">${tut.title}</div>${tut.ifr?`<div class="tut-tabs"><button id="tmb" class="${mode==='b'?'on':''}">🧱 Blocks</button><button id="tmi" class="${mode==='i'?'on':''}">🔢 Index operations</button></div>`:''}<div class="tstage" id="tst"><div class="tut-eq" id="teq"></div></div><div class="tut-cap" id="tcap"></div><div class="tut-dots" id="tdots"></div>
    <div class="tut-ctl"><button id="tprev">◀</button><button id="tplay">⏸</button><button id="tnext">▶</button><button id="tspd" class="sm">1×</button>${(SPK||typeof IXA!=='undefined')?'<button id="tvox" class="sm">🔊</button>':''}</div>
    <div class="toolrow"><button class="btn" id="tdone" style="visibility:hidden">✅ I understand</button><button class="btn" id="tagain" style="background:#868e96">🔄 Another example</button></div></div>`;
    const sw=m=>()=>{mode=m;fi=0;playing=true;draw();};const tb1=root.querySelector('#tmb'),ti1=root.querySelector('#tmi');if(tb1){tb1.onclick=sw('b');ti1.onclick=sw('i');}
    root.querySelector('#tprev').onclick=()=>{playing=false;show(fi-1);};root.querySelector('#tnext').onclick=()=>{playing=false;show(fi+1);};
    root.querySelector('#tplay').onclick=()=>{if(playing){playing=false;stop();upd();}else{playing=true;if(fi>=FR().length-1)show(0);else show(fi);upd();}};
    root.querySelector('#tspd').onclick=e=>{sp=sp===1?.75:sp===.75?1.4:1;e.target.textContent=({1:'1×',.75:'¾×',1.4:'1.4×'})[sp];};
    const vx=root.querySelector('#tvox');if(vx)vx.onclick=()=>{voiceOn=!voiceOn;vx.textContent=voiceOn?'🔊':'🔇';if(voiceOn)show(fi);else{hush();stopT();sched(0);}};
    root.querySelector('#tagain').onclick=()=>{tut=T.make();fi=0;playing=true;draw();};
    root.querySelector('#tdone').onclick=()=>{stop();ctx.win('Lesson complete!',T.name,()=>{},'');};
    root.querySelector('#tdots').innerHTML=FR().map((_,i)=>`<i data-i="${i}"></i>`).join('');root.querySelectorAll('#tdots i').forEach(d=>d.onclick=()=>{playing=false;show(+d.dataset.i);});
    show(0);};
  const upd=()=>{const pb=root.querySelector('#tplay');if(pb)pb.textContent=playing?'⏸':'▶';};
  /* move on after the voice finishes (or after a fixed time when the voice is off / unavailable) */
  const next=()=>{if(!root.isConnected||!playing)return;if(fi<FR().length-1)show(fi+1);else if(mode==='b'&&tut.ifr){mode='i';fi=0;draw();}};
  const sched=(speechMs)=>{stopT();if(!playing||(fi>=FR().length-1&&!(mode==='b'&&tut.ifr)))return;timer=setTimeout(next,(speechMs?speechMs*2+3000:3200)/sp);};
  function tts(text,my,done){if(!SPK)return false;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);const v=voice();if(v){u.voice=v;u.lang=v.lang;}else u.lang='en-GB';u.rate=.95*sp;u.onend=done;u.onerror=done;speechSynthesis.speak(u);return true;}catch(e){return false;}}
  function speak(text,my){if(!voiceOn)return false;const done=()=>{if(my!==tok||!root.isConnected)return;clearTimeout(fb);if(playing){clearTimeout(timer);timer=setTimeout(next,900/sp);}};
    return clip(text,my,done)||tts(text,my,done);}
  function show(i){if(i<0||i>=FR().length){return;}fi=i;const f=FR()[i],st=root.querySelector('#tst');if(!st)return;const seen={};
    f.items.forEach(it=>{seen[it.id]=1;let el=els[it.id],fresh=false;if(!el){el=document.createElement('div');els[it.id]=el;st.appendChild(el);el.style.opacity='0';fresh=true;}
      el.className=`ti ti-${it.k}${it.c?' c'+it.c:''}${it.cx?' cx':''}${it.hi?' hi':''}`;if(it.k==='b'||it.k==='t')el.innerHTML=it.k==='b'?it.t:it.h;
      if(it.ctr){el.style.left='0px';el.style.width='100%';el.style.textAlign='center';}else{el.style.left=it.x+'px';el.style.textAlign='';if(it.w==null)el.style.width='';}el.style.top=(it.y+TOPY)+'px';if(it.w!=null)el.style.width=it.w+'px';if(it.h!=null&&it.k==='box')el.style.height=it.h+'px';if(it.sz)el.style.fontSize=it.sz+'px';
      const o=it.o==null?1:it.o;el._want=o;if(fresh)setTimeout(()=>{el.style.opacity=el._want;},30);else el.style.opacity=o;});
    Object.keys(els).forEach(id=>{if(!seen[id]){els[id]._want=0;els[id].style.opacity='0';}});
    const eq=root.querySelector('#teq');if(eq.innerHTML!==f.eq){eq.innerHTML=f.eq;eq.classList.remove('flash');void eq.offsetWidth;eq.classList.add('flash');}root.querySelector('#tcap').innerHTML=f.cap;
    root.querySelectorAll('#tdots i').forEach((d,k)=>d.className=k===i?'on':k<i?'dn':'');
    const last=i>=FR().length-1&&!(mode==='b'&&tut.ifr),dn=root.querySelector('#tdone');if(dn)dn.style.visibility=last?'visible':'hidden';
    upd();stopT();hush();const my=tok;const text=spokenT(f.cap);
    if(speak(text,my)){fb=setTimeout(()=>{if(my===tok&&playing)next();},Math.max(4000,text.length*130)/sp+2500);}else sched(0);
    if(last){ctx.q={v:1,tags:T.tags,diff:1,score:1,qt:'T',eq:T.name};}}
  draw();
  return{stop};
}

/* lessons that live outside a game's own list: registered by id, opened from any “Show me how” button
   TUTREG[id]={name,tags,gen(),frames(params)}  — gen() picks random example numbers; frames(params) builds the animation. */
const TUTREG={};
const tutBtn=id=>`<button class="tutb" type="button" data-tut="${id}">🎓 Show me how</button>`;
if(typeof document!=='undefined')document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tut]');if(!b)return;const Rg=TUTREG[b.dataset.tut];if(!Rg)return;
  openTut({name:Rg.name,tags:Rg.tags||[],make(){return Rg.frames(Rg.gen());}});});
