/* ---------- lesson factory: one animated lesson per knowledge point ----------
   LES(point,id,name,gen,steps)  steps(p) -> [[caption, rows[], eq?, svgFigure?], ...]
   Registers TUTREG[id] and links it to the knowledge point in KPL. */
const LH=(s,col)=>`<span style="color:${col||'#e03131'};font-weight:900">${s}</span>`;
const LG=(s)=>LH(s,'#2f9e44');
const LF=(n,d)=>`<span class="fr"><i>${n}</i><i>${d}</i></span>`;
const lgcd=(a,b)=>b?lgcd(b,a%b):Math.abs(a);const llcm=(a,b)=>a/lgcd(a,b)*b;
const LES=(point,id,name,gen,steps)=>{TUTREG[id]={name,tags:[],gen,frames:p=>{const S=steps(p);
  return{title:name,frames:S.map(s=>{
    if(s[3]){const fg=String(s[3]).replace(/<svg /,'<svg style="max-height:168px;width:auto;max-width:96%" ');
      return TF(s[0],s[2]||s[1].join('  ·  '),[ctr(tt('fg',fg,0,-4))]);}
    const sp=(s[1].some(r=>/class="fr"/.test(r))?50:38);
    return TF(s[0],s[2]||'',s[1].map((r,i)=>ctr(tt('l'+i,r,0,2+i*sp,{sz:21}))));})};}};
  (KPL[point]=KPL[point]||[]).push(id);};
