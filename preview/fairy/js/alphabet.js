// The supplied stroke-order chart is the source of truth for this preview.
const cover=document.querySelector('#cover'),lesson=document.querySelector('#lesson');
const svg=lesson.querySelector('svg'),pencil=document.querySelector('.pencil');
const next=document.querySelector('.play'),previous=document.querySelector('.prev');
const ns='http://www.w3.org/2000/svg', alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const strokes=window.STROKES;
// The chart uses one continuous stroke for a/d/g/q and the b/p bowls.
for(const c of ['a','d','q']) strokes[c]=[{d:strokes[c].map(s=>s.d).join(' ').replace(/ M/g,' L')}];
// Reference feedback: j has a rounded hook like J, and its dot sits lower.
// Keep g's original two strokes: round bowl first, descending hook second.
strokes.j=[{d:'M145 -385 V105 C145 200 95 249 25 249 C-40 249 -95 218 -105 168'}, {dot:[145,-550]}];
// Oval letters start at the upper right and turn counterclockwise.
for(const c of ['O','Q','o']){
 const cx=c==='o'?257: c==='Q'?466:467, cy=c==='o'?-222:-440;
 const rx=c==='o'?170:403,ry=c==='o'?171:393;
 const points=Array.from({length:97},(_,i)=>{const a=(45+i*360/96)*Math.PI/180;return `${i?'L':'M'}${cx+rx*Math.cos(a)} ${cy-ry*Math.sin(a)}`});
 strokes[c][0]={d:points.join(' ')};
}
let nextU=0,nextL=0;   // 12/22: next stroke of each case - upper and lower can be traced in either order
let index=0,mode='demo',paths=[],upperCount=0,current=0,drag=null,animations=[],timer,sndTimers=[];
const dashAnims=new Map();   // path -> its demo fill animation (kept after the demo so the letter stays painted, 12/21)
// Wrong-touch shake (#9): 0.2s left-right
document.head.insertAdjacentHTML('beforeend','<style>#lesson svg,#lesson .writing-markers{user-select:none;-webkit-user-select:none}</style>');
// 12/21 feedback 2 (fixed 12/24): paint stays see-through (the dashes show) until the whole letter is done, also between strokes,
// then solid and a deeper blue - and its numbers, arrows and start dots go away.
const INK_DRAWING=.6;   // see-through paint: while writing and after each stroke, until the letter is complete
document.head.insertAdjacentHTML('beforeend','<style>#lesson .ink.ink-complete{stroke:url(#magic-ink-deep)}#lesson .case-done{visibility:hidden!important}</style>');
function caseOf(p){return paths.indexOf(p)<upperCount?'u':'l';}
// 12/23: when a letter is finished (demo or teacher's tracing) it sparkles like the demo; when both letters are done a
// short finishing fanfare plays after the letter sound
const doneCase={u:false,l:false};
function setComplete(cs,on){
 doneCase[cs]=on;
 if(on&&typeof writingMagic!=='undefined'&&mode==='trace')writingMagic.burst(paths.filter((p,k)=>doneCase[k<upperCount?'u':'l']));
 if(on&&doneCase.u&&doneCase.l)sndTimers.push(setTimeout(()=>SND.fanfare&&SND.fanfare(),1500));
 paths.forEach((p,k)=>{if((k<upperCount?'u':'l')===cs){p.classList.toggle('ink-complete',on);if(on)p.style.opacity=1;}});   // complete: solid and deeper
 document.querySelectorAll(`#lesson [data-case="${cs}"]:is(.arrow,.arrow2,.guide2,.num2,.number,.start-dot,circle)`).forEach(e=>{if(!e.classList.contains('ink')&&!e.classList.contains('track'))e.classList.toggle('case-done',on);});
}
document.head.insertAdjacentHTML('beforeend','<style>@keyframes abc-shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-10px)}40%{transform:translateX(10px)}60%{transform:translateX(-7px)}80%{transform:translateX(7px)}}.abc-shake{animation:abc-shake .2s linear}</style>');
const group=document.createElementNS(ns,'g');svg.querySelector('g[transform]').replaceWith(group);
const writingMagic=createWritingMagic(lesson,svg);
function add(tag,attrs,parent=group){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);parent.append(e);return e;}
// 12/21: a stroke's yellow start dot goes away once the stroke is written (a dot shared by two strokes - A 1, 2 - once both are)
function markDone(p,on){if(on)p.dataset.done='1';else delete p.dataset.done;updateDots();}
function updateDots(){document.querySelectorAll('#lesson circle.start-dot').forEach(d=>{
 const all=(d.dataset.strokes||'').split(' ').filter(Boolean).map(Number);
 d.style.visibility=all.length&&all.every(k=>paths[k]&&paths[k].dataset.done)?'hidden':'';});}
function stop(){paths.forEach(p=>delete p.dataset.done);if(typeof setComplete==='function'){setComplete('u',false);setComplete('l',false);}if(typeof updateDots==='function')updateDots();dashAnims.clear();clearTimeout(timer);writingMagic.stop();sndTimers.forEach(clearTimeout);sndTimers=[];SND.pencil(false);animations.forEach(a=>a.cancel());animations=[];drag=null;current=0;nextU=0;nextL=upperCount;paths.forEach(p=>{p.style.opacity=0;p.style.strokeDashoffset=1});lesson.classList.remove('casting');}
function setMode(m){stop();mode=m;lesson.classList.toggle('trace',m==='trace');pencil.setAttribute('aria-pressed',m==='trace');}
function mapY(y,lower){
 // Track centrelines account for the 63px stroke around the three lines.
 const cap=146.5,xHeight=346.5,baseline=483.5,descender=663.5;
 if(!lower)return cap+(y+820)*(baseline-cap)/760;
 if(y<=-393)return cap+(y+820)*(xHeight-cap)/427;
 if(y<=-60)return xHeight+(y+393)*(baseline-xHeight)/333;
 return baseline+(y+60)*(descender-baseline)/309;
}
// 12/11: the upper/lower pair is laid out together and centred between ◀ and ▶ (x640):
// fixed 140 SVG px gap between the two letters; a wide pair (Mm, Ww) is narrowed so it never reaches the buttons.
function xExtent(ch){
 const xs=strokes[ch].flatMap(s=>{const p=add('path',{d:s.d||`M${s.dot[0]} ${s.dot[1]}v.1`,visibility:'hidden'});const len=p.getTotalLength(),n=Math.max(2,Math.ceil(len/4));const a=Array.from({length:n},(_,i)=>p.getPointAtLength(len*i/(n-1)).x);p.remove();return a;});
 return Math.max(1,Math.max(...xs)-Math.min(...xs));
}
function pairLayout(ch){
 const eu=xExtent(ch.toUpperCase()),el=xExtent(ch.toLowerCase());
 // Keep a consistent gap and centre the full pair on the fixed writing lines.
 let su=Math.min(.57,(ch.toUpperCase()==='O'?400:340)/eu)*.932,sl=Math.min(.57,305/el)*.932;
 let wu=eu*su,wl=el*sl;
 const gap=140,available=796;
 if(wu+gap+wl>available){const k=(available-gap)/(wu+wl);su*=k;sl*=k;wu*=k;wl*=k;}
 const left=640-(wu+gap+wl)/2;
 return {su,sl,cu:left+wu/2,cl:left+wu+gap+wl/2};
}
function drawLetter(char,lower){
 const raw=strokes[char].map(s=>{const p=add('path',{d:s.d||`M${s.dot[0]} ${s.dot[1]}v.1`,visibility:'hidden'});const len=p.getTotalLength(),count=Math.max(2,Math.ceil(len/4));const pts=Array.from({length:count},(_,i)=>p.getPointAtLength(len*i/(count-1)));p.remove();return {pts,dot:!!s.dot};});
 const xs=raw.flatMap(s=>s.pts.map(p=>p.x)),min=Math.min(...xs),max=Math.max(...xs);
 const PL=pairLayout(char),scale=lower?PL.sl:PL.su,center=lower?PL.cl:PL.cu;
 // Keep the full, thick track within the relevant writing lines. Descenders
 // have their own lower limit below the baseline, as their shape requires.
 const all=raw.flatMap(s=>s.pts),originalTop=Math.min(...all.map(p=>p.y));
 const topLine=lower&&originalTop>-500?315:115;
 const bottomLine=lower&&'gjpqy'.includes(char)?700:515;
 const ys=all.map(p=>mapY(p.y,lower)),lo=Math.min(...ys),hi=Math.max(...ys);
 const first=topLine+31.5,last=bottomLine-31.5,span=hi-lo;
 const sy=span>0?Math.min(1,(last-first)/span):1;
 const shift=Math.max(first,Math.min(lo,last-span*sy));
 const adjustedY=y=>shift+(mapY(y,lower)-lo)*sy;
 const data=raw.map(s=>({dot:s.dot,d:s.pts.map((p,i)=>`${i?'L':'M'}${center+(p.x-(min+max)/2)*scale} ${adjustedY(p.y)}`).join(' ')}));
 data.forEach(s=>add('path',{class:'track',d:s.d,...(s.dot?{'stroke-width':27}:{})}));
 data.filter(s=>!s.dot).forEach(s=>add('path',{class:'guide',d:s.d}));
 const badges=[];
 data.forEach((s,i)=>{
  const ink=add('path',{class:'ink',d:s.d,pathLength:1,...(s.dot?{'stroke-width':27}:{})});paths.push(ink);
  const len=ink.getTotalLength(),start=ink.getPointAtLength(0);
  if(!s.dot){
   // A direction arrow near the end plus intermediate arrows on long strokes.
   for(const t of len>750?[.32,.62,.97]:[.94]){const a=ink.getPointAtLength(Math.max(0,t*len-27)),b=ink.getPointAtLength(t*len);if(b.y>=a.y)add('path',{class:'arrow',d:`M${a.x} ${a.y}L${b.x} ${b.y}`});}
  }
  let x=start.x,y=start.y,offset=0;
  while(badges.some(p=>Math.hypot(p.x-x,p.y-y)<38)&&offset<len){offset+=40;const at=ink.getPointAtLength(Math.min(offset,len));x=at.x;y=at.y;}
  // 12/11: the i/j dot number badge sits in the centre of the dot (the dot is drawn larger than the badge).
  badges.push({x,y});add('circle',{cx:x,cy:y,r:17,fill:'#ffe277',stroke:'#b78b38','stroke-width':2});
  add('text',{x,y:y+6,class:'number'}).textContent=i+1;
 });
}
function render(n){
 setMode('demo');index=n;if(window.ABC_ERRORS)ABC_ERRORS.upper=ABC_ERRORS.lower=0;group.replaceChildren();paths=[];
 const c=alphabet[n];drawLetter(c,false);upperCount=paths.length;drawLetter(c.toLowerCase(),true);
 lesson.setAttribute('aria-label',`ABC Magic, ${c}${c.toLowerCase()}`);
 // demo hotspots follow the drawn letters (12/11)
 {const tr=[...group.querySelectorAll('.track')],nu=strokes[c].length;
  [[tr.slice(0,nu),'.upper'],[tr.slice(nu),'.lower']].forEach(([ts,sel])=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
   ts.forEach(t=>{const r=t.getBBox();x0=Math.min(x0,r.x);y0=Math.min(y0,r.y);x1=Math.max(x1,r.x+r.width);y1=Math.max(y1,r.y+r.height);});
   const pad=40;Object.assign(document.querySelector(sel).style,{left:(x0-pad)/12.8+'%',top:(y0-pad)/8+'%',width:(x1-x0+2*pad)/12.8+'%',height:(y1-y0+2*pad)/8+'%',margin:'0'});});}
 for(const [selector,char] of [['.upper',c],['.lower',c.toLowerCase()]]){const b=document.querySelector(selector);b.textContent=char;b.setAttribute('aria-label',`Watch ${selector==='.upper'?'uppercase':'lowercase'} ${char} being written`);}
 previous.disabled=n===0;next.disabled=n===25;
 document.querySelectorAll('#alphabet-panel button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
}
// 12/21 feedback: every stroke is drawn at the same speed (long strokes, W and the small letters were too fast with a fixed
// 1.2 s per stroke) and the letter stays painted after its sound (it used to go back to gray). The paint is cleared only by
// reset, another letter, the pencil, or playing the demo of that letter again.
const DEMO_SPEED=200;   // board px per second; one slower pace across every stroke
const DEMO_GAP=400;     // pause between strokes (ms)
const DEMO_DOT=350;     // a dot (i, j)
function demonstrate(lower){
 const selected=lower===undefined?paths:lower?paths.slice(upperCount):paths.slice(0,upperCount);
 if(mode!=='demo')setMode('demo');
 else{   // keep the other letter of the pair painted; restart only the one asked for
  clearTimeout(timer);writingMagic.stop();sndTimers.forEach(clearTimeout);sndTimers=[];SND.pencil(false);
  animations=animations.filter(a=>{if(selected.includes(a.effect.target)){a.cancel();return false;}return true;});
  selected.forEach(p=>dashAnims.delete(p));
  selected.forEach(p=>{p.style.opacity=0;p.style.strokeDashoffset=1;delete p.dataset.done;});updateDots();
  [...new Set(selected.map(caseOf))].forEach(cs=>setComplete(cs,false));
 }
 lesson.classList.add('casting');
 const lead=matchMedia('(prefers-reduced-motion: reduce)').matches?0:writingMagic.LEAD;   // the pen starts the moment the fairy's spell lands on the first start dot (12/24)
 let t=lead;const plan=selected.map(p=>{const len=p.getTotalLength(),dur=len<1?DEMO_DOT:Math.round(len/DEMO_SPEED*1000),at=t;t+=dur+DEMO_GAP;return {p,at,dur,dot:len<1};});
 const end=plan.length?plan[plan.length-1].at+plan[plan.length-1].dur:lead;
  plan.forEach(({p,at,dur})=>{const a=p.animate([{strokeDashoffset:1,opacity:INK_DRAWING},{strokeDashoffset:0,opacity:INK_DRAWING}],{duration:dur,delay:at});animations.push(a);dashAnims.set(p,a);a.finished.then(()=>{if(dashAnims.get(p)===a){p.style.strokeDashoffset=0;p.style.opacity=INK_DRAWING;markDone(p,true);}},()=>{});});
 // 12/24: the magic only at the very beginning, on the first start dot; the fairy then goes back to her standing pose
 writingMagic.start(selected);
 timer=setTimeout(()=>lesson.classList.remove('casting'),lead?writingMagic.END:0);
 // Sounds (#7): steady pencil sound while each stroke is drawn, letter sound once at the end.
 plan.forEach(({at,dur,dot})=>{if(dot)return;sndTimers.push(setTimeout(()=>SND.pencil(true),at),setTimeout(()=>SND.pencil(false),at+dur));});
 // #3/#10: when the demo finishes the letter blinks with its sound - and now stays painted.
 if(plan.length)sndTimers.push(setTimeout(()=>{[...new Set(selected.map(caseOf))].forEach(cs=>setComplete(cs,true));SND.letter(alphabet[index]);blink(selected);},end+100));
}
// Completion blink (#3, #10): 3 quick fades on the filled strokes.
const BLINK_MS=1500;
function blink(list){list.forEach(p=>animations.push(p.animate([{opacity:1},{opacity:.15},{opacity:1}],{duration:BLINK_MS/3,iterations:3,easing:'ease-in-out'})));}
next.setAttribute('aria-label','Next alphabet');previous.setAttribute('aria-label','Previous alphabet');
next.onclick=()=>render(Math.min(25,index+1));previous.onclick=()=>render(Math.max(0,index-1));
document.querySelector('.reset').onclick=()=>setMode(mode);
pencil.onclick=()=>setMode(mode==='trace'?'demo':'trace');
document.querySelector('.upper').onclick=()=>demonstrate(false);document.querySelector('.lower').onclick=()=>demonstrate(true);
function point(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function finishStroke(p){hideCursor();p.style.opacity=INK_DRAWING;p.style.strokeDashoffset=0;markDone(p,true);current++;drag=null;
 const isU=paths.indexOf(p)<upperCount;if(isU)nextU++;else nextL++;
 // Sounds (#8, #10): stroke done "띵"; uppercase or lowercase finished -> complete chime + letter sound.
 SND.pencil(false);SND.ding();
 // #10: uppercase done -> it stays filled; lowercase done too -> the whole pair (Aa) blinks.
 if((isU&&nextU===upperCount)||(!isU&&nextL===paths.length)){setComplete(isU?'u':'l',true);const all=current===paths.length;sndTimers.push(setTimeout(()=>{SND.done();blink(paths.filter((p,k)=>(k<upperCount)===isU));sndTimers.push(setTimeout(()=>SND.letter(alphabet[index]),450));},250));}
}
// #8 round cursor at the finger / pen while tracing (kept outside the letter group so render() does not remove it).
const cursor=document.createElementNS(ns,'circle');
Object.entries({r:22,fill:'rgba(255,255,255,.35)',stroke:'#3a8fd6','stroke-width':5,'pointer-events':'none',visibility:'hidden'}).forEach(([k,v])=>cursor.setAttribute(k,v));
svg.append(cursor);
function showCursor(e){const at=point(e);cursor.setAttribute('cx',at.x);cursor.setAttribute('cy',at.y);svg.append(cursor);cursor.setAttribute('visibility','visible');}
function hideCursor(){cursor.setAttribute('visibility','hidden');}
// #12 error count per case (upper/lower): a stroke reset below 90% counts as one error.
window.ABC_ERRORS={upper:0,lower:0};
function wrongTouch(){SND.dung();svg.classList.remove('abc-shake');void svg.getBoundingClientRect();svg.classList.add('abc-shake');}
// Places where a stroke turns sharply, as sample indexes. back: it turns back over itself (the foot of p, h, b, m, n, r ...); the others are corners (V, W, Z ...).
const TURN_EARLY=leg=>Math.max(70,Math.min(90,leg*.3));   // turning back up to this many board px before such a place still counts
const TURN_FILL=leg=>Math.max(36,Math.min(45,leg*.2));               // this close to it, the stem is painted whole down to its round foot
const TURN_EASE=40;     // past a corner the paint moves on slowly over this many px, so the finished leg keeps a clean round end
const BRUSH=30;        // half the stroke width: while tracing the paint is a round brush centred on the finger, so its tip is this far ahead
const TURN_BACK=12;    // the finger has really come back this far (not just trembling)
function turnsOf(samples,length,count){
 const k=Math.max(1,Math.round(12*count/length)),out=[];let low=null;
 for(let i=k;i<=count-k;i++){
  const a=samples[i-k],b=samples[i],c=samples[i+k],l=distance(a,b)*distance(b,c)||1,cs=((b.x-a.x)*(c.x-b.x)+(b.y-a.y)*(c.y-b.y))/l;
  if(cs<.3){if(!low||cs<low.cs)low={i,cs};}else if(low){out.push(low);low=null;}
 }
 if(low)out.push(low);return out.map(t=>({i:t.i,back:t.cs<-.8}));
}
svg.addEventListener('pointerdown',e=>{
 if(mode!=='trace'||drag||current>=paths.length||e.button!==0)return;
 e.preventDefault();   // 12/21: no text selection / native drag of the badge numbers - it cancelled the next stroke (pointercancel)
 showCursor(e);
 if(current===0){nextU=0;nextL=upperCount;}
 const near=q=>{const s0=+(q.dataset.start||0),dt=q.dataset.sx?{x:+q.dataset.sx,y:+q.dataset.sy}:null,at=point(e);
  return distance(at,q.getPointAtLength(s0))<=32||distance(at,q.getPointAtLength(0))<=32||(dt&&distance(at,dt)<=32);};
 const cands=[nextU<upperCount?paths[nextU]:null,nextL<paths.length?paths[nextL]:null].filter(Boolean);
 const p=cands.find(near);if(!p){wrongTouch();return;}
 const st0=+(p.dataset.start||0);
 if(p.getTotalLength()<1){finishStroke(p);return;}
 SND.ding();
 const length=p.getTotalLength(),count=Math.max(500,Math.ceil(length));
 const samples=Array.from({length:count+1},(_,i)=>p.getPointAtLength(length*i/count));
 drag={id:e.pointerId,p,length,progress:st0/length,samples,count,turns:turnsOf(samples,length,count),last:point(e),t:performance.now()};svg.setPointerCapture(e.pointerId);
});
svg.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return;
 showCursor(e);
 const {p,length,samples,count}=drag,at=point(e);let gap=Infinity,best=drag.progress;
 // Fine sampling also follows the retraced stems in b/h/m/n/p/r/u.
 const travel=distance(at,drag.last);drag.last=at;
 const now=performance.now(),speed=travel/Math.max(1,now-drag.t);drag.t=now;
 const from=Math.round(drag.progress*count),to=Math.min(count,from+Math.ceil(Math.max(6,travel*1.8+3)*count/length));
 for(let i=from;i<=to;i++){const d=distance(at,samples[i]);if(d<gap){gap=d;best=i/count;}}
 // Turned a little before such a place: go on from the same place on the way back (it used to stay stuck there).
 const leg=t=>{const k=drag.turns.indexOf(t);return (t.i-(k>0?drag.turns[k-1].i:0))*length/count;};   // the part of the stroke that ends at this turn
 const turn=drag.turns.find(t=>t.i>=from&&(t.i-from)*length/count<=TURN_EARLY(leg(t)));
 if(turn!==undefined&&distance(at,samples[from])>=TURN_BACK){
  const end=Math.min(count,turn.i+(turn.i-from)+Math.ceil((TURN_BACK+travel*1.8+3)*count/length));let g=Infinity,b=best;
  for(let i=turn.i;i<=end;i++){const d=distance(at,samples[i]);if(d<g){g=d;b=i/count;}}
  if(g<gap-TURN_BACK/2){gap=g;best=b;}
 }
 // #9 off the track: stop filling (and the pencil sound) but keep the progress; the reset happens only when the finger is lifted below 90%.
 if(gap>33){SND.pencil(false);return;}
 SND.pencil(true,speed);
 drag.progress=best;p.style.opacity=INK_DRAWING;
 // The brush reaches BRUSH past the finger, and near a turn or corner (p h b foot, V W Z tip) that end is shown whole at once.
 // Only the paint goes ahead - the progress stays where the finger is. The stroke's own round end waits until it is complete.
 let shown=best+BRUSH/length;for(const t of drag.turns){const u=t.i/count,x=(best-u)*length;if(x<0&&x>=-TURN_FILL(leg(t)))shown=Math.max(shown,u+BRUSH/length);else if(x>=0&&x<TURN_EASE)shown=u+(BRUSH+x*x/TURN_EASE)/length;}
 shown=Math.min(.999,shown);if(p._brush){p._shown=p._brush(best,drag.turns.map(t=>({f:t.i/count,near:TURN_FILL(leg(t))/length})));shown=best;}   // (ver2: the letter works its own brush out)
 p.style.strokeDashoffset=1-shown;
 // 12/21 feedback: 90% of the stroke path followed -> the stroke completes itself (no need to reach the exact end point)
 if(best>=.9)finishStroke(p);
});
function release(e){hideCursor();if(drag&&drag.id===e.pointerId){SND.pencil(false);
 ABC_ERRORS[paths.indexOf(drag.p)<upperCount?'upper':'lower']++;
 drag.p.style.opacity=0;drag.p.style.strokeDashoffset=1;drag=null;}}
svg.addEventListener('pointerup',release);svg.addEventListener('pointercancel',release);
const lessonsTab=document.querySelector('#lessons-tab'),lessonsPanel=document.querySelector('#lessons-panel'),abcTab=document.querySelector('#abc-tab');
const abcPanel=document.createElement('aside');abcPanel.id='alphabet-panel';abcPanel.hidden=true;abcPanel.setAttribute('aria-label','Alphabet');lesson.append(abcPanel);
alphabet.split('').forEach((c,i)=>{const b=document.createElement('button');b.textContent=c+c.toLowerCase();b.onclick=()=>{render(i);closeMenus()};abcPanel.append(b);});
abcTab.setAttribute('aria-controls','alphabet-panel');abcTab.setAttribute('aria-expanded','false');
function closeMenus(){lessonsPanel.hidden=abcPanel.hidden=true;lessonsTab.setAttribute('aria-expanded','false');abcTab.setAttribute('aria-expanded','false');}
lessonsTab.onclick=()=>{const show=lessonsPanel.hidden;closeMenus();lessonsPanel.hidden=!show;lessonsTab.setAttribute('aria-expanded',show);};
abcTab.onclick=()=>{const show=abcPanel.hidden;closeMenus();abcPanel.hidden=!show;abcTab.setAttribute('aria-expanded',show);};
lesson.addEventListener('click',e=>{if(!e.target.closest('.tabs,#lessons-panel,#alphabet-panel'))closeMenus()});
lesson.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()});
function showLesson(){cover.hidden=true;lesson.hidden=false;render(0);lesson.focus();}
document.querySelector('#start').onclick=()=>{SND.unlock();SND.button();showLesson();};
document.addEventListener('pointerdown',()=>SND.unlock(),{capture:true});
render(0);if(location.hash==='#lesson'||location.hash==='#trace')showLesson();if(location.hash==='#trace')setMode('trace');
