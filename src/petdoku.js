(function(){
/* Petdoku: an N×N board split into N coloured regions. Put one cat in every row, every column and every colour,
   and no two cats may touch (even diagonally). Boards are generated from a fixed seed and checked to have exactly one solution. */
const PAL=['#56b0dc','#f0a068','#5cb56b','#d4b22e','#e27a72','#e28bb0','#7a8fd6','#9a7bd0','#5cc2b4','#b9a07a'];
/* an original tuxedo-cat face, drawn in SVG */
const CAT=PET_CAT; /* the cat face lives in cardart.js so the menu card can use it too */
const SIZES=[5,5,6,6,7,7,8,8,9,9,10,10];
function rng(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function adj(r1,c1,r2,c2){return Math.abs(r1-r2)<=1&&Math.abs(c1-c2)<=1}
/* number of solutions (stops counting at `cap`) */
function count(N,reg,cap){
  const cols=new Array(N).fill(-1),usedC=new Array(N).fill(false),usedR=new Array(N).fill(false);let n=0;
  (function go(r){
    if(n>=cap)return;
    if(r===N){n++;return}
    for(let c=0;c<N;c++){
      if(usedC[c]||usedR[reg[r][c]])continue;
      if(r>0&&Math.abs(cols[r-1]-c)<=1)continue;
      usedC[c]=usedR[reg[r][c]]=true;cols[r]=c;go(r+1);usedC[c]=usedR[reg[r][c]]=false;
    }
  })(0);
  return n;
}
function solution(N,reg){
  const cols=new Array(N).fill(-1),usedC=new Array(N).fill(false),usedR=new Array(N).fill(false);let res=null;
  (function go(r){
    if(res)return;if(r===N){res=cols.slice();return}
    for(let c=0;c<N;c++){
      if(usedC[c]||usedR[reg[r][c]])continue;if(r>0&&Math.abs(cols[r-1]-c)<=1)continue;
      usedC[c]=usedR[reg[r][c]]=true;cols[r]=c;go(r+1);usedC[c]=usedR[reg[r][c]]=false;
    }
  })(0);
  return res;
}
function connected(N,reg,k){
  let start=null,total=0;for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(reg[y][x]===k){total++;if(!start)start=[y,x]}
  if(!total)return false;const seen=new Set([start[0]*N+start[1]]),st=[start];
  while(st.length){const[y,x]=st.pop();[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dy,dx])=>{const a=y+dy,b=x+dx;if(a>=0&&b>=0&&a<N&&b<N&&reg[a][b]===k&&!seen.has(a*N+b)){seen.add(a*N+b);st.push([a,b])}})}
  return seen.size===total;
}
function gen(lv){
  const N=SIZES[lv-1];
  for(let tries=0;tries<60;tries++){
    const r=rng(lv*7919+tries*104729+17);
    /* a random legal placement of N cats */
    const cols=[];const used=new Set();
    (function place(row){
      if(row===N)return true;
      const opts=[...Array(N).keys()].filter(c=>!used.has(c)&&(row===0||Math.abs(cols[row-1]-c)>1)).sort(()=>r()-.5);
      for(const c of opts){used.add(c);cols[row]=c;if(place(row+1))return true;used.delete(c);}
      return false;
    })(0);
    if(cols.length!==N)continue;
    /* grow N connected regions from those cells */
    const reg=Array.from({length:N},()=>new Array(N).fill(-1));
    cols.forEach((c,row)=>{reg[row][c]=row});
    let left=N*N-N;const front=[];
    for(let k=0;k<N;k++)front.push([[k,cols[k]]]);
    let guard=0;
    while(left>0&&guard++<20000){
      const k=Math.floor(r()*N),cells=front[k];const cand=[];
      cells.forEach(([y,x])=>[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dy,dx])=>{const a=y+dy,b=x+dx;if(a>=0&&b>=0&&a<N&&b<N&&reg[a][b]<0)cand.push([a,b])}));
      if(!cand.length)continue;
      const [a,b]=cand[Math.floor(r()*cand.length)];reg[a][b]=k;cells.push([a,b]);left--;
    }
    if(left>0)continue;
    /* random regions usually leave several solutions, so nudge region borders (keeping every region in one piece and the planted cats in place) until only one is left */
    const keep=new Set(cols.map((c,row)=>row*N+c));let cur=count(N,reg,300);
    for(let step=0;step<4000&&cur>1;step++){
      const y=Math.floor(r()*N),x=Math.floor(r()*N);if(keep.has(y*N+x))continue;
      const nb=[[1,0],[-1,0],[0,1],[0,-1]].map(([dy,dx])=>[y+dy,x+dx]).filter(([a,b])=>a>=0&&b>=0&&a<N&&b<N&&reg[a][b]!==reg[y][x]);
      if(!nb.length)continue;
      const [a,b]=nb[Math.floor(r()*nb.length)],old=reg[y][x];reg[y][x]=reg[a][b];
      if(!connected(N,reg,old)){reg[y][x]=old;continue;}
      const c2=count(N,reg,300);if(c2<=cur)cur=c2;else reg[y][x]=old;
    }
    if(cur===1)return{N,reg,sol:solution(N,reg)};
  }
  return null;
}
window.__pd={SIZES,gen,count,adj,CAT};
REG.push({id:'petdoku',name:'Petdoku',emoji:'🐱',color:'#e27a72',cat:'Logic',
 desc:'Put one cat in every row, every column and every colour — but no two cats may touch, not even diagonally. A logic puzzle like Sudoku, with cats!',
 skills:['logical deduction','spotting patterns','careful elimination'],
 levels:SIZES.map(n=>n+' × '+n+' board'),
 how:'Each colour needs exactly one cat, and so does each row and each column. Cats cannot touch, even diagonally. Tap a square once for a ✕ (a note that no cat goes here), tap again for a cat. Drag your finger across squares to fill in or rub out lots of ✕ at once. Three mistakes and the board resets.',
 art:'<div class="pdart">'+CAT+'</div>',
 mount(root,lv,ctx){
  const P=gen(lv),N=P.N,reg=P.reg;let g,hist,hearts,hints,over;
  const diff=lv<=4?'EASY':lv<=8?'MEDIUM':'HARD';
  root.innerHTML=`<div class="pd"><div class="pd-top"><span class="pd-diff">${diff}</span><b class="pd-lv">Level ${lv}</b><button class="pd-ic pd-snd" id="ps" aria-label="Sound on or off">🔊</button><button class="pd-ic" id="pr" aria-label="Restart">⟲</button></div>
   <div class="pd-pills"><span class="pd-pill"><em>${CAT}</em><b id="pc">0/${N}</b></span><span class="pd-pill" id="ph"></span></div>
   <div class="pd-rules"><span>1 cat per colour</span><span>1 cat per row and column</span><span>Cats cannot touch</span></div>
   <div class="pd-board" id="pb" style="grid-template-columns:repeat(${N},1fr)"></div><div class="msg pd-msg" id="pm">Tap once for ✕, twice for a cat.</div>
   <div class="ws-bar pd-bar"><button class="ws-rb" id="pu"><i>↶</i>Undo</button><button class="ws-rb gold" id="pn"><i>💡</i>Hint <u id="pnn"></u></button></div></div>`;
  const B=$('#pb'),msg=t=>{$('#pm').textContent=t};
  let lastPtr=0,drag=null;
  const cellAt=e=>{const r=B.getBoundingClientRect();const x=Math.floor((e.clientX-r.left)/r.width*N),y=Math.floor((e.clientY-r.top)/r.height*N);return x<0||y<0||x>=N||y>=N?null:[y,x]};
  /* drag across squares: starting on an empty square paints ✕ on empty squares, starting on a ✕ rubs ✕ out (cats are never touched) */
  function paint(y,x){const v=g[y][x];if(drag.mode==='mark'&&v===0){g[y][x]=1;drag.n++}else if(drag.mode==='clear'&&v===1){g[y][x]=0;drag.n++}}
  B.addEventListener('pointerdown',e=>{if(over||e.button>0)return;const c=cellAt(e);if(!c)return;
    drag={start:c,last:c,mode:g[c[0]][c[1]]===1?'clear':'mark',moved:false,n:0,snap:g.map(r=>r.slice())};
    try{B.setPointerCapture(e.pointerId)}catch(_){}});
  B.addEventListener('pointermove',e=>{if(!drag)return;const c=cellAt(e);if(!c||(c[0]===drag.last[0]&&c[1]===drag.last[1]))return;
    if(!drag.moved){drag.moved=true;if(g[drag.start[0]][drag.start[1]]!==2)paint(drag.start[0],drag.start[1]);}
    drag.last=c;if(g[c[0]][c[1]]!==2)paint(c[0],c[1]);draw();if(drag.n)SFX.play(drag.mode==='mark'?'mark':'unmark');e.preventDefault();});
  const endDrag=e=>{if(!drag)return;const d=drag;drag=null;lastPtr=Date.now();
    if(d.moved){if(d.n)hist.push(d.snap);draw();}else{const c=cellAt(e);if(c&&c[0]===d.start[0]&&c[1]===d.start[1])tap(c[0],c[1]);}};
  B.addEventListener('pointerup',endDrag);B.addEventListener('pointercancel',()=>{if(drag){g=drag.snap;drag=null;draw();}});
  const snd=$('#ps');snd.textContent=SFX.on?'🔊':'🔇';snd.onclick=()=>{snd.textContent=SFX.toggle()?'🔊':'🔇'};
  function reset(){g=Array.from({length:N},()=>new Array(N).fill(0));hist=[];hearts=3;hints=2;over=false;draw();msg('Tap once for ✕, twice for a cat.');}
  const cats=()=>{const o=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(g[y][x]===2)o.push([y,x]);return o};
  /* which rule does a cat at (y,x) break, given the other cats? */
  function clash(y,x){
    for(const[a,b]of cats()){if(a===y&&b===x)continue;
      if(a===y)return'There is already a cat in this row.';
      if(b===x)return'There is already a cat in this column.';
      if(reg[a][b]===reg[y][x])return'This colour already has a cat.';
      if(adj(a,b,y,x))return'Cats cannot touch, even diagonally.';}
    return '';
  }
  function draw(){
    B.innerHTML='';
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){
      const d=el('button','pd-c'+(g[y][x]===2?' cat':''));d.style.background=PAL[reg[y][x]];
      if(g[y][x]===2)d.innerHTML=CAT;else d.textContent=g[y][x]===1?'✕':'';
      d.setAttribute('aria-label','Row '+(y+1)+' column '+(x+1));
      /* a real tap is handled by the pointer code below; click only fires this for keyboards and scripts */
      d.onclick=()=>{if(Date.now()-lastPtr>500)tap(y,x)};B.appendChild(d);}
    $('#pc').textContent=cats().length+'/'+N;$('#ph').innerHTML=Array.from({length:3},(_,i)=>`<em class="${i<hearts?'':'lost'}">❤️</em>`).join('');$('#pnn').textContent=hints;
  }
  function tap(y,x){
    if(over)return;
    const v=g[y][x];
    if(v===0){hist.push(g.map(r=>r.slice()));g[y][x]=1;draw();SFX.play('mark');return;}
    if(v===2){hist.push(g.map(r=>r.slice()));g[y][x]=0;draw();SFX.play('unmark');return;}
    /* second tap: try to put a cat here */
    const why=clash(y,x);
    if(why){hearts--;g[y][x]=0;draw();SFX.play('bad');
      const cell=B.children[y*N+x];cell.classList.add('bad');setTimeout(()=>cell.classList.remove('bad'),500);
      if(hearts<=0){over=true;SFX.play('lose');msg('Out of hearts — starting this board again…');setTimeout(reset,1400);}else msg(why+' (−1 ❤️)');return;}
    hist.push(g.map(r=>r.slice()));g[y][x]=2;draw();msg('');SFX.play('cat');
    if(cats().length===N){over=true;SFX.play('win');setTimeout(()=>ctx.win('Purr-fect! 🐱',hearts+' ❤️ left',reset,'Play again'),450);}
  }
  $('#pu').onclick=()=>{if(over||!hist.length)return;g=hist.pop();draw();msg('');SFX.play('undo');};
  $('#pr').onclick=reset;
  $('#pn').onclick=()=>{
    SFX.play('hint');if(over)return;if(hints<1){msg('No hints left on this board.');return;}
    /* place a cat from the solution into the first row that has none */
    const have=new Set(cats().map(c=>c[0]));
    /* if a placed cat is wrong, remove it first */
    for(const[y,x]of cats())if(P.sol[y]!==x){hist.push(g.map(r=>r.slice()));g[y][x]=0;hints--;draw();msg('That cat was in the wrong place — I took it off.');return;}
    for(let y=0;y<N;y++)if(!have.has(y)){hist.push(g.map(r=>r.slice()));g[y][P.sol[y]]=2;hints--;draw();
      B.children[y*N+P.sol[y]].classList.add('hint');msg('Here is one cat for you.');
      if(cats().length===N){over=true;SFX.play('win');setTimeout(()=>ctx.win('Purr-fect! 🐱',hearts+' ❤️ left',reset,'Play again'),450);}return;}
  };
  reset();
 }});
})();
