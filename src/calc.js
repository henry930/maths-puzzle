/* Shared calculator library (used by every game that wants a calculator-style number pad).
   - Calc.evaluate(text,{deg,ans})  safe expression evaluator (no eval): + − × ÷ ^ x² √ ( ) π Ans sin cos tan sin⁻¹ cos⁻¹ tan⁻¹
   - Calc.key(state,k)              the pad's key logic: state={buf,hist,fresh,ans,err}; returns 'submit' when ✓ is pressed on a plain number
   - Calc.pad(onKey)                the keypad element (5 columns)
   - Calc.plain / Calc.canon / Calc.fmt   helpers
   Turn it on in a quiz with  mountQuiz(root,ctx,{…,calc:true})  or  numpad(onKey,{calc:true}). */
const Calc=(()=>{
  const FUNCS=[['sin⁻¹','asin'],['cos⁻¹','acos'],['tan⁻¹','atan'],['sin','sin'],['cos','cos'],['tan','tan'],['√','sqrt']];   /* a function takes the number that follows it: sin 35, or a bracket: sin(30+5) */
  const KEYFN={sin:'sin',cos:'cos',tan:'tan',asin:'sin⁻¹',acos:'cos⁻¹',atan:'tan⁻¹',sqrt:'√'};
  const OPS={'+':'+','-':'−','−':'−','*':'×','×':'×','/':'÷','÷':'÷','^':'^'};
  const RE_PLAIN=/^[−-]?(\d+\.?\d*|\.\d+)$/;
  const clean=v=>Math.abs(v)<1e-12?0:+v.toPrecision(12);
  const fail=m=>{const e=new Error(m);e.calc=true;throw e;};

  /* ---------- tokenizer + recursive-descent parser ---------- */
  function evaluate(src,o={}){
    const deg=o.deg!==false,ans=o.ans||0,s=String(src).replace(/\s+/g,'');
    const T=[];let i=0;
    while(i<s.length){
      const rest=s.slice(i);let m;
      if((m=/^(\d+\.?\d*|\.\d+)/.exec(rest))){T.push({t:'n',v:parseFloat(m[1])});i+=m[1].length;continue;}
      const f=FUNCS.find(x=>rest.startsWith(x[0]));
      if(f){T.push({t:'f',v:f[1]});i+=f[0].length;continue;}
      if(rest.startsWith('Ans')){T.push({t:'n',v:ans});i+=3;continue;}
      const c=rest[0];
      if(c==='π'){T.push({t:'n',v:Math.PI});i++;continue;}
      if(c==='(' || c===')'){T.push({t:c});i++;continue;}
      if(c==='²'){T.push({t:'sq'});i++;continue;}
      if(OPS[c]){T.push({t:'o',v:OPS[c]});i++;continue;}
      fail('Syntax error');
    }
    let p=0;const peek=()=>T[p],eat=()=>T[p++];
    const startsValue=t=>t&&(t.t==='n'||t.t==='('||t.t==='f');
    function expr(){let v=term();for(;;){const t=peek();if(t&&t.t==='o'&&(t.v==='+'||t.v==='−')){eat();const r=term();v=t.v==='+'?v+r:v-r;}else return v;}}
    function term(){let v=unary();for(;;){const t=peek();
      if(t&&t.t==='o'&&(t.v==='×'||t.v==='÷')){eat();const r=unary();if(t.v==='÷'){if(r===0)fail('Cannot divide by 0');v/=r;}else v*=r;}
      else if(startsValue(t)){v*=unary();}                 /* implicit multiplication: 2(3+4), 3sin(30), 2π */
      else return v;}}
    function unary(){const t=peek();if(t&&t.t==='o'&&t.v==='−'){eat();return -unary();}if(t&&t.t==='o'&&t.v==='+'){eat();return unary();}return power();}
    function power(){let b=postfix();const t=peek();if(t&&t.t==='o'&&t.v==='^'){eat();const e=unary();const r=Math.pow(b,e);if(!isFinite(r))fail('Math error');return r;}return b;}
    function postfix(){let v=primary();while(peek()&&peek().t==='sq'){eat();v=v*v;}return v;}
    function primary(){
      const t=eat();if(!t)fail('Syntax error');
      if(t.t==='n')return t.v;
      if(t.t==='('){const v=expr();if(peek()&&peek().t===')')eat();return v;}            /* a missing ) at the end is closed for you, like a real calculator */
      if(t.t==='f'){const n=peek();
        if(n&&n.t==='('){eat();const a=expr();if(peek()&&peek().t===')')eat();return fn(t.v,a);}   /* sin(30+5) */
        let neg=1;if(n&&n.t==='o'&&n.v==='−'){eat();neg=-1;}
        const a=neg*primary();return fn(t.v,a);}                                                    /* sin 35 : just the number */
      fail('Syntax error');
    }
    const R=Math.PI/180;
    function fn(name,a){
      let r;
      switch(name){
        case 'sin':r=Math.sin(deg?a*R:a);break;
        case 'cos':r=Math.cos(deg?a*R:a);break;
        case 'tan':{const x=deg?a*R:a;if(Math.abs(Math.cos(x))<1e-12)fail('Math error');r=Math.tan(x);break;}
        case 'asin':if(a<-1||a>1)fail('Math error');r=Math.asin(a);if(deg)r/=R;break;
        case 'acos':if(a<-1||a>1)fail('Math error');r=Math.acos(a);if(deg)r/=R;break;
        case 'atan':r=Math.atan(a);if(deg)r/=R;break;
        case 'sqrt':if(a<0)fail('Math error');r=Math.sqrt(a);break;
      }
      return clean(r);
    }
    const v=expr();
    if(p<T.length)fail('Syntax error');
    if(!isFinite(v))fail('Math error');
    return clean(v);
  }

  /* ---------- formatting ---------- */
  const fmt=v=>Math.abs(v)<1e-6?'0':String(+v.toPrecision(9));
  const plain=s=>RE_PLAIN.test(String(s).trim());
  const canon=s=>String(s).replace(/−/g,'-').trim();            /* '−' → '-' so parseFloat works */

  /* ---------- the pad's key logic ---------- */
  const lastNum=b=>{const m=/(\d*\.?\d*)$/.exec(b);return m?m[1]:'';};
  const open=b=>(b.match(/\(/g)||[]).length-(b.match(/\)/g)||[]).length;
  const endsOp=b=>/[+−×÷^]$/.test(b);
  const DEL=/(sin⁻¹|cos⁻¹|tan⁻¹|sin|cos|tan|√|Ans|[\s\S])$/;
  function key(st,k,o={}){
    st.err='';
    const fresh=st.fresh;
    const startNew=()=>{if(st.fresh){st.buf='';st.hist='';st.fresh=false;}};
    if(/^[0-9]$/.test(k)){startNew();st.buf+=k;return;}
    if(k==='.'){startNew();if(!lastNum(st.buf).includes('.')){st.buf+=(lastNum(st.buf)===''&&!/[)²πs]$/.test(st.buf)?'0.':'.');}return;}
    if(OPS[k]){                                                     /* operators carry on from the last answer */
      const op=OPS[k];
      if(fresh){st.fresh=false;st.hist='';}
      else if(st.buf===''&&op!=='−'){st.buf='Ans';}
      if(endsOp(st.buf)&&op!=='−')st.buf=st.buf.slice(0,-1);
      st.buf+=op;return;}
    if(KEYFN[k]){                                                   /* a number already on the screen (a result, or one you typed) becomes the function's input */
      if(st.fresh||plain(st.buf)){st.buf=KEYFN[k]+st.buf.replace(/^-/,'−');st.hist='';st.fresh=false;return;}
      st.buf+=KEYFN[k];return;}
    if(k==='('){startNew();st.buf+='(';return;}
    if(k===')'){if(open(st.buf)>0&&!/([(+−×÷^√]|sin|cos|tan|⁻¹)$/.test(st.buf))st.buf+=')';return;}
    if(k==='sq'){if(st.fresh){st.fresh=false;st.hist='';}if(/[\d)π²s]$/.test(st.buf))st.buf+='²';return;}
    if(k==='pi'){startNew();st.buf+='π';return;}
    if(k==='ans'){startNew();st.buf+='Ans';return;}
    if(k==='del'){if(st.fresh){st.buf='';st.hist='';st.fresh=false;return;}st.buf=st.buf.replace(DEL,'');return;}
    if(k==='clr'){st.buf='';st.hist='';st.fresh=false;return;}
    if(k==='=' || k==='ok'){
      if(k==='ok'&&plain(st.buf))return 'submit';                  /* ✓ on a plain number submits it */
      if(st.buf==='')return;
      try{const v=evaluate(st.buf,{deg:o.deg,ans:st.ans});st.hist=st.buf;st.buf=fmt(v);st.ans=v;st.fresh=true;return k==='ok'?'eval':undefined;}
      catch(e){st.err=e.calc?e.message:'Error';return 'err';}
    }
  }

  /* ---------- the keypad (5 columns) ---------- */
  const LAYOUT=[
    ['sin','sin','fn'],['cos','cos','fn'],['tan','tan','fn'],['(','(','fn'],[')',')','fn'],
    ['asin','sin⁻¹','fn'],['acos','cos⁻¹','fn'],['atan','tan⁻¹','fn'],['sq','x²','fn'],['sqrt','√','fn'],
    ['7','7'],['8','8'],['9','9'],['÷','÷','op'],['del','⌫','del'],
    ['4','4'],['5','5'],['6','6'],['×','×','op'],['clr','AC','del'],
    ['1','1'],['2','2'],['3','3'],['−','−','op'],['ans','Ans','fn'],
    ['0','0'],['.','.'],['pi','π','fn'],['^','xʸ','op'],['+','+','op'],
    ['=','=','eq w2'],['ok','✓ Submit','ok w3']];
  function pad(onKey){
    const p=document.createElement('div');p.className='npad cc';
    LAYOUT.forEach(([k,l,c])=>{const b=document.createElement('button');b.className='key '+(c||'');b.textContent=l;b.dataset.k=k;b.onclick=()=>onKey(k);p.appendChild(b);});
    return p;
  }
  /* keyboard → pad key (null = not a calculator key) */
  const fromKeyboard=e=>{const c=e.key;
    if(/^[0-9.]$/.test(c))return c;
    if(OPS[c])return OPS[c];
    if(c==='('||c===')')return c;
    if(c==='=')return '=';
    if(c==='Backspace')return 'del';
    if(c==='Enter')return 'ok';
    return null;};
  return{evaluate,fmt,plain,canon,key,pad,fromKeyboard,fresh:()=>({buf:'',hist:'',fresh:false,ans:0,err:''})};
})();
