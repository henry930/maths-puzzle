/* Shared sound effects for the games: tiny synthesised sounds (no audio files). SFX.play(name); SFX.toggle() mutes/unmutes (remembered). */
const SFX=(()=>{
  let ctx=null,on=true;try{on=localStorage.getItem('pz-sfx')!=='0'}catch(e){}
  const ac=()=>{if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{ctx=new C()}catch(e){return null}}if(ctx.state==='suspended')ctx.resume();return ctx};
  /* one note: frequency, start offset, length, wave, volume, optional slide to a second frequency */
  function note(a,f,t,d,type,v,f2){const o=a.createOscillator(),g=a.createGain(),s=a.currentTime+t;
    o.type=type||'sine';o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);
    g.gain.setValueAtTime(0.0001,s);g.gain.exponentialRampToValueAtTime(v||.2,s+.012);g.gain.exponentialRampToValueAtTime(0.0001,s+d);
    o.connect(g);g.connect(a.destination);o.start(s);o.stop(s+d+.02);}
  const S={
    tap:a=>note(a,520,0,.06,'triangle',.12),
    mark:a=>note(a,330,0,.07,'square',.06),
    unmark:a=>note(a,260,0,.07,'square',.05),
    cat:a=>{note(a,520,0,.09,'sine',.22,880);note(a,880,.07,.12,'sine',.18)},          /* a happy little "mew" pop */
    bad:a=>{note(a,190,0,.22,'sawtooth',.14,110);note(a,150,.09,.22,'sawtooth',.1,90)},
    hint:a=>{[660,880,1175].forEach((f,i)=>note(a,f,i*.07,.18,'sine',.15))},
    pour:a=>note(a,300,0,.28,'sine',.16,620),
    undo:a=>note(a,440,0,.1,'triangle',.1,300),
    win:a=>{[523,659,784,1047,1319].forEach((f,i)=>note(a,f,i*.1,.28,'triangle',.2))},
    lose:a=>{[392,330,262].forEach((f,i)=>note(a,f,i*.16,.3,'sawtooth',.1))}
  };
  return{play(n){if(!on||!S[n])return;const a=ac();if(!a)return;try{S[n](a)}catch(e){}},
    get on(){return on},toggle(){on=!on;try{localStorage.setItem('pz-sfx',on?'1':'0')}catch(e){}if(on)this.play('tap');return on}};
})();
