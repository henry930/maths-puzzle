// Lists every sentence the Power Balance tutorials can speak, keyed by a short hash (used for the pre-recorded voice).
const fs=require('fs'),vm=require('vm'),r=__dirname+'/../src/';
const src=['tags.js','tutor.js','indices.js'].map(f=>fs.readFileSync(r+f,'utf8')).join('\n');
const pre=`const window={};const REG=[];const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const pick=a=>a[R(0,a.length-1)];const shuffle=a=>a;const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);const esc=String;`;
const {ix}=vm.runInNewContext(pre+src+';({ix:window.__ix})',{Math,String,Array,Object,Set,Map,Number});
const fnv=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return h.toString(16).padStart(8,'0');};
const out={};
ix.TUTS.forEach(T=>{for(let k=0;k<4000;k++){const t=T.make();[...t.frames,...(t.ifr||[])].forEach(f=>{const s=ix.spokenT(f.cap);out[fnv(s)]=s;});}});
fs.writeFileSync(process.argv[2]||'/tmp/ixv.json',JSON.stringify(out,null,0));
console.log(Object.keys(out).length,'sentences');
