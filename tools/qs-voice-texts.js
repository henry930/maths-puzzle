// Lists every recorded phrase Quick Sums can speak (hash -> text). The hash is the clip's file name in audio/quicksums/.
//   node tools/qs-voice-texts.js /tmp/qsv.json
const fs=require('fs'),vm=require('vm'),r=__dirname+'/../src/';
const src=['tags.js','quicksums.js'].map(f=>fs.readFileSync(r+f,'utf8')).join('\n');
const pre=`const window={};const REG=[];const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const pick=a=>a[R(0,a.length-1)];const clamp=x=>Math.max(1,Math.min(10,x));const esc=String;const el=()=>({});`;
const Q=vm.runInNewContext(pre+src+';window.__qs',{Math,String,Array,Object,Set,Error});
const T=new Set(['thousand','hundred','and']);
for(let n=0;n<100;n++)T.add(Q.nw(n));
Q.LV.forEach(L=>{for(let k=0;k<400;k++)Q.textsOf(L.mk()).forEach(t=>T.add(t));});
const out={};[...T].sort().forEach(t=>out[Q.fnv(t)]=t);
fs.writeFileSync(process.argv[2]||'/tmp/qsv.json',JSON.stringify(out,null,1));
console.log(Object.keys(out).length,'phrases');
