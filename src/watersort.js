(function(){
/* Water Sort: pour coloured water between tubes until every tube holds one colour.
   Levels are generated from a fixed seed and checked with the solver, so every level is solvable. */
const COLS=['#e5484d','#2b8af0','#2eaa5e','#f5b21b','#8b5cf6','#f97316','#14b8a6','#ec4899','#64748b','#84cc16'];
const SYM=['●','▲','■','★','◆','♥','✚','⬟','☾','✿'];
const CAP=4;
const LEVELS=[[3,2],[4,2],[5,2],[6,2],[7,2],[8,2],[9,2],[10,2],[5,1],[6,1],[8,1],[10,2]]; /* [colours, empty tubes] */
function rng(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const top=t=>t.length?t[t.length-1]:-1;
function run(t){let n=0;const c=top(t);while(n<t.length&&t[t.length-1-n]===c)n++;return n}
function canPour(a,b){if(!a.length||a===b)return false;const room=CAP-b.length;if(room<=0)return false;if(b.length&&top(b)!==top(a))return false;
  /* pouring a whole single-colour tube into an empty tube is pointless */
  if(!b.length&&run(a)===a.length)return false;return true}
function pour(a,b){const n=Math.min(run(a),CAP-b.length),c=top(a);for(let i=0;i<n;i++){a.pop();b.push(c)}return n}
function solved(ts){return ts.every(t=>!t.length||(t.length===CAP&&t.every(x=>x===t[0])))}
const key=ts=>ts.map(t=>t.join('')).sort().join('|');
/* depth-first solver with a visited set; returns a list of [from,to] or null */
function solve(ts0,limit){
  const seen=new Set(),path=[];let nodes=0;
  function go(ts){
    if(solved(ts))return true;
    const k=key(ts);if(seen.has(k))return false;seen.add(k);if(++nodes>(limit||60000))return false;
    const mv=[];
    for(let i=0;i<ts.length;i++)for(let j=0;j<ts.length;j++)if(canPour(ts[i],ts[j])){
      /* prefer moves that build a longer run, then ones onto a non-empty tube */
      mv.push([i,j,(ts[j].length?2:0)+(ts[i].length>run(ts[i])?1:0)]);}
    mv.sort((x,y)=>y[2]-x[2]);
    for(const[i,j]of mv){const n=ts.map(t=>t.slice());pour(n[i],n[j]);path.push([i,j]);if(go(n))return true;path.pop();}
    return false;}
  return go(ts0.map(t=>t.slice()))?path.slice():null;
}
function gen(lv){
  const[n,e]=LEVELS[lv-1];
  for(let tries=0;tries<200;tries++){
    const r=rng(lv*7919+tries*104729+13),pool=[];
    for(let c=0;c<n;c++)for(let k=0;k<CAP;k++)pool.push(c);
    for(let i=pool.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
    const ts=[];for(let i=0;i<n;i++)ts.push(pool.slice(i*CAP,i*CAP+CAP));for(let i=0;i<e;i++)ts.push([]);
    if(ts.some(t=>t.length===CAP&&t.every(x=>x===t[0])))continue; /* nothing starts already sorted */
    const s=solve(ts,40000);if(s)return{ts,par:s.length};
  }
  return null;
}
window.__ws={LEVELS,CAP,gen,solve,canPour,pour,solved};
REG.push({id:'watersort',name:'Water Sort',emoji:'🧪',color:'#2b8af0',cat:'Logic',
 desc:'Pour the coloured water between tubes until every tube holds just one colour. Plan your pours — you can only pour onto the same colour or into an empty tube!',
 skills:['planning ahead','spotting patterns','patience'],
 levels:LEVELS.map(([n,e],i)=>n+' colours · '+e+' empty tube'+(e>1?'s':'')),
 how:'Tap a tube to pick it up, then tap another tube to pour. Water only goes onto the same colour (or into an empty tube) and each tube holds 4. Fill every tube with a single colour. Stuck? Use Undo or the 💡 Hint.',
 art:'<div class="wsart"><i style="--w:#e5484d"></i><i style="--w:#2b8af0"></i><i style="--w:#f5b21b"></i></div>',
 mount(root,lv,ctx){
  const L=gen(lv);let ts,sel=null,moves,hist,over,pending=false;
  const diff=lv<=4?'EASY':lv<=8?'MEDIUM':'HARD';let spare=1;
  root.innerHTML=`<div class="ws"><div class="ws-top"><span class="ws-diff">${diff}</span><b class="ws-lv">Level ${lv}</b><button class="ws-ic" id="wr" aria-label="Restart">⟲</button></div>
   <div class="ws-info"><span>Moves <b id="wm">0</b></span><span>Solvable in about <b>${L.par}</b></span></div>
   <div class="ws-board" id="wb"></div><div class="msg ws-msg" id="wmsg">Tap a tube, then tap where to pour.</div>
   <div class="ws-bar"><button class="ws-rb" id="wu"><i>↶</i>Undo</button><button class="ws-rb" id="wa"><i>＋</i>Tube</button><button class="ws-rb gold" id="wh"><i>💡</i>Hint</button></div></div>`;
  const B=$('#wb');
  const msg=t=>{$('#wmsg').textContent=t};
  function reset(){ts=L.ts.map(t=>t.slice());spare=1;sel=null;moves=0;hist=[];over=false;draw();msg('Tap a tube, then tap where to pour.');}
  function draw(hint){
    B.innerHTML='';
    ts.forEach((t,i)=>{
      const d=el('div','ws-tube'+(sel===i?' sel':'')+(hint&&(hint[0]===i||hint[1]===i)?' hint':''));
      d.style.setProperty('--n',CAP);
      for(let k=0;k<CAP;k++){const c=t[k];d.appendChild(el('div','ws-seg'+(c===undefined?' ws-e':''),c===undefined?'':'<u>'+SYM[c]+'</u>'));if(c!==undefined){const s=d.lastChild;s.style.background=COLS[c];}}
      /* segments are listed bottom-first, so reverse the display */
      [...d.children].reverse().forEach(x=>d.appendChild(x));
      d.setAttribute('role','button');d.setAttribute('aria-label','Tube '+(i+1));
      d.onclick=()=>tap(i);B.appendChild(d);});
    const ab=$('#wa');if(ab)ab.style.visibility=spare>0&&!over?'visible':'hidden';
    $('#wm').textContent=moves;
  }
  function tap(i){
    if(over)return;
    if(sel===null){if(!ts[i].length)return;sel=i;draw();SFX.play('tap');return;}
    if(sel===i){sel=null;draw();return;}
    if(!canPour(ts[sel],ts[i])){if(ts[i].length){sel=i;draw();}else{sel=null;draw();}msg('Water only goes onto the same colour, or into an empty tube with room.');SFX.play('bad');return;}
    hist.push(ts.map(t=>t.slice()));pour(ts[sel],ts[i]);moves++;SFX.play('pour');sel=null;draw();msg('');
    if(solved(ts)){over=true;SFX.play('win');setTimeout(()=>ctx.win('All sorted! 🧪',moves+' moves'+(moves<=L.par?' — brilliant!':' (a solver did it in '+L.par+')'),reset,'Play again'),450);}
    else if(!ts.some((a,x)=>ts.some((b,y)=>x!==y&&canPour(a,b))))msg('No pours left — press Undo or Restart.');
  }
  $('#wu').onclick=()=>{if(over||!hist.length)return;const h=hist.pop();if(h===null){ts.pop();spare=1;sel=null;draw();msg('');return;}ts=h;SFX.play('undo');moves=Math.max(0,moves-1);sel=null;draw();msg('');};
  $('#wa').onclick=()=>{if(over||spare<1)return;spare--;ts.push([]);hist.push(null);sel=null;draw();msg('Extra tube added.');};
  $('#wr').onclick=reset;
  $('#wh').onclick=()=>{if(over)return;const s=solve(ts,40000);if(!s||!s.length){msg('No hint found from here — try Undo.');return;}SFX.play('hint');draw(s[0]);msg('Try pouring from the first highlighted tube into the other.');};
  reset();
 }});
})();
