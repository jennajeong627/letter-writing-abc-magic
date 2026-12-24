// ABC Magic sounds (상세기획 updated #3·#4·#7·#8·#9·#10).
// - Letter sounds: ../../음원/A.mp3 ~ Z.mp3, except N uses N-1.mp3 (12/10 decision: M = M.mp3, N = N-1.mp3).
// - Pencil sound: ../../음원/효과음/writining sound effect.mp3 (file name kept as delivered).
// - "띵" / "둥" / button / complete sounds have no delivered files yet, so they are
//   synthesized here as placeholders. Swap in files later by replacing the tone() calls.
(function(){
  const LETTERS='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const letter={};
  const FILE={N:'N-1'};
  for(const L of LETTERS){const a=new Audio(encodeURI(`../../음원/${FILE[L]||L}.mp3`));a.preload='auto';letter[L]=a;}
  const pencil=new Audio(encodeURI('../../음원/효과음/writining sound effect.mp3'));
  pencil.loop=true;pencil.preload='auto';
  const bgm=new Audio(encodeURI('../../\uC74C\uC6D0/\uD6A8\uACFC\uC74C/bg music.mp3'));
  bgm.loop=true;bgm.preload='auto';bgm.volume=.22;
  let bgmStarted=false;
  let away=false;   // (12/24) true while the other tab of Letter Writing_ABC Magic_View.html is shown: this page stays silent

  let ctx=null;
  function ac(){
    if(!ctx){try{ctx=new (window.AudioContext||window.webkitAudioContext)();}catch(e){return null;}}
    if(ctx.state==='suspended')ctx.resume();
    return ctx;
  }
  // Sound on/off button (top bar): turns only the background music off (12/23). Letters, pencil and effects always play.
  let muted=false;
  try{muted=localStorage.getItem('abc-magic-muted')==='1';}catch(e){}
  function tone(freq,dur=.18,type='sine',vol=.25,when=0,slide=0){
    if(away)return;const a=ac();if(!a)return;const t=a.currentTime+when;
    const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);
    if(slide)o.frequency.exponentialRampToValueAtTime(freq*slide,t+dur);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur+.05);
  }
  function playOnce(a){if(away)return;try{a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(()=>{});}catch(e){}}
  function playBgm(){if(away||muted||!bgmStarted)return;const p=bgm.play();if(p&&p.catch)p.catch(()=>{});}

  window.SND={
    unlock:ac,
    startBgm(){bgmStarted=true;playBgm();},
    // Start button press (#4)
    button(){tone(660,.08,'square',.12);tone(990,.1,'sine',.15,.05);},
    // Start-point touch and stroke complete: short "띵" (#8)
    ding(){tone(1318,.22,'sine',.22);tone(2637,.18,'sine',.06);},
    // Wrong touch: low "둥" (#9)
    dung(){tone(150,.32,'triangle',.4,0,.7);},
    // Letter complete chime before the letter sound (#10)
    done(){[784,988,1175,1568].forEach((f,i)=>tone(f,.25,'sine',.18,i*.09));},
    // Star drop (#11) - for when the star button is connected
    star(){[1568,1318,1047,784].forEach((f,i)=>tone(f,.22,'triangle',.14,i*.07));tone(523,.4,'sine',.15,.3);},
    // Pencil sound. speed=null: demo (steady speed/volume, #7); speed>=0: tracing (faster = louder & higher, #8)
    pencil(on,speed=null){
      if(!on||away){pencil.pause();return;}
      if(speed==null){pencil.volume=.55;pencil.playbackRate=1;}
      else{pencil.volume=Math.min(1,.25+speed*.5);pencil.playbackRate=Math.min(1.6,.85+speed*.45);}
      if(pencil.paused){const p=pencil.play();if(p&&p.catch)p.catch(()=>{});}
    },
    // Letter sound once, e.g. A.mp3 "A" (#7, #10)
    letter(ch){const a=letter[String(ch).toUpperCase()];if(a)playOnce(a);},
    // Whole pair finished (12/23 feedback: a completion sound at the very end) - bright rising fanfare
    fanfare(){[523,659,784,1047].forEach((f,i)=>tone(f,.22,'triangle',.16,i*.11));[1319,1568].forEach((f,i)=>tone(f,.45,'sine',.12,.5+i*.12));},
    get muted(){return muted;},
    setMuted(v){muted=!!v;try{localStorage.setItem('abc-magic-muted',muted?'1':'0');}catch(e){}
      if(muted)bgm.pause();else playBgm();},
  };
  addEventListener('message',e=>{if(e.source!==parent||!e.data||typeof e.data.abcShow!=='boolean')return;
    away=!e.data.abcShow;if(away){bgm.pause();pencil.pause();for(const L in letter)letter[L].pause();}else playBgm();});
})();
