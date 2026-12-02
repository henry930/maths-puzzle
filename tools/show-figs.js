// node tools/show-figs.js <game> [out.html] — one sample of every entry (question + figure) to eyeball the pictures.
const fs=require('fs'),vm=require('vm'),path=require('path');
const g=process.argv[2],out=process.argv[3]||'/tmp/show.html',root=path.join(__dirname,'..');
const src=['tags.js','quiz.js','figs.js',g+'.js'].map(f=>fs.readFileSync(path.join(root,'src',f),'utf8')).join('\n');
const pre=`const window={};const REG=[];const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const pick=a=>a[R(0,a.length-1)];const shuffle=a=>a;const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);const esc=String;`;
const slot=Object.keys({precision:1,datadoubts:1,iterate:1,graphgal:1,fracwork:1,hist:1,sets:1,loci:1,funcs:1,vectors:1,simult:1,quadratics:1,shapes:1,reasons:1,solving:1,gaps:1,sequences:1,algebra:1,numbers:1}).includes(g)?'window.__'+({fracwork:'fw',graphgal:'gg',iterate:'it',datadoubts:'dd',precision:'pw',hist:'hs',sets:'st',loci:'lc',funcs:'fn',vectors:'vc',simult:'si',shapes:'sh',reasons:'rs',solving:'sv',gaps:'gp',sequences:'sq',algebra:'al',numbers:'nn',quadratics:'qd'})[g]:'null';
const m=vm.runInNewContext(pre+src+`;({REG,st:${slot}})`,{Math,String,Array,Object,Set,Map,Number,JSON});
const {QT,ENT}=m.st;let h='<body style="font-family:sans-serif;margin:0"><style>.c{display:inline-block;width:330px;vertical-align:top;border:1px solid #ccc;margin:4px;padding:4px;font-size:13px}.c svg{max-width:300px;width:100%}.c .ch-big{font-size:30px}</style>';
ENT.forEach(e=>{let r;try{r=QT[e.k]();}catch(x){r={vis:'ERR '+x,q:e.k}}h+=`<div class="c"><b>${e.k}</b> ${e.nm}<br>${r.vis}<div>${r.q}</div><i>ans ${r.ans}</i></div>`;});
fs.writeFileSync(out,h);console.log(ENT.length,'written');
