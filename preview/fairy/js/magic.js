// Canvas particles are tied to the SVG stroke timeline, including pause/reset.
window.createWritingMagic=function(lesson,svg){
 const canvas=document.createElement('canvas');canvas.className='writing-magic';canvas.setAttribute('aria-hidden','true');canvas.style.zIndex=2;lesson.append(canvas);   // (12/24: above the fairy, so the wand's light is not hidden behind her)
 // Keep stroke numbers above both the ink and the particle canvas.
 const markers=document.createElementNS('http://www.w3.org/2000/svg','svg');markers.classList.add('writing-markers');markers.setAttribute('viewBox','0 0 1280 800');markers.setAttribute('aria-hidden','true');lesson.append(markers);
 function refreshMarkers(){markers.replaceChildren();for(const text of svg.querySelectorAll('text.number')){const circle=text.previousElementSibling;if(circle?.tagName==='circle'){const copy=circle.cloneNode(true);if(!circle.classList.contains('num2'))copy.setAttribute('r','19');markers.append(copy);}markers.append(text.cloneNode(true));}
  for(const dot of svg.querySelectorAll('circle.start-dot'))markers.append(dot.cloneNode(true));}   // 12/21 chart look: start dots stay above the paint too
 new MutationObserver(refreshMarkers).observe(svg,{childList:true,subtree:true});
 const ctx=canvas.getContext('2d'),colors=['#ffffff','#e3f8ff','#fff2ba','#e9e1ff','#e9fdff','#fffbe9'];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let frame=0,run=null,grains=new Map(),finishAt=new Map();
 function resize(){const dpr=Math.min(devicePixelRatio||1,2);canvas.width=1280*dpr;canvas.height=800*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
 resize();
 const defs=svg.querySelector('defs');
 defs.insertAdjacentHTML('beforeend','<linearGradient id="magic-ink" gradientUnits="userSpaceOnUse" x1="120" y1="100" x2="1080" y2="620"><stop stop-color="#6cacf4"/><stop offset=".55" stop-color="#4e94eb"/><stop offset="1" stop-color="#377bd2"/></linearGradient><linearGradient id="magic-ink-deep" gradientUnits="userSpaceOnUse" x1="120" y1="100" x2="1080" y2="620"><stop stop-color="#3f86e3"/><stop offset=".55" stop-color="#2a6fd2"/><stop offset="1" stop-color="#1d58b0"/></linearGradient>');
 function random(seed){let n=seed;return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
 function texture(path){
  if(grains.has(path))return grains.get(path);
  const length=path.getTotalLength(),rand=random(Math.round(length*100)+17),count=Math.min(260,Math.max(14,Math.ceil(length*.2)));
  const points=Array.from({length:count},()=>{
   const t=rand(),p=path.getPointAtLength(t*length),q=path.getPointAtLength(Math.min(length,t*length+1));
   const a=Math.atan2(q.y-p.y,q.x-p.x)+Math.PI/2,offset=(rand()-.5)*(length<1?20:51);
   return {t,x:p.x+Math.cos(a)*offset,y:p.y+Math.sin(a)*offset,r:.45+rand()*.55,phase:rand()*6.28,color:colors[Math.floor(rand()*colors.length)]};
  });grains.set(path,points);return points;
 }
 function star(x,y,size,color,alpha=1){ctx.globalAlpha=alpha;ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x,y-size);ctx.quadraticCurveTo(x+size*.2,y-size*.15,x+size*.75,y);ctx.quadraticCurveTo(x+size*.15,y+size*.15,x,y+size);ctx.quadraticCurveTo(x-size*.15,y+size*.15,x-size*.75,y);ctx.quadraticCurveTo(x-size*.15,y-size*.15,x,y-size);ctx.fill();}
 function launchPoint(){
  // magic-wand tip of the casting fairy, screen point -> board (SVG) units (the board sits in a scaled stage, 12/22)
  const f=lesson.querySelector('.fairy-cast-pose').getBoundingClientRect();
  const p=new DOMPoint(f.left+f.width*.89,f.top+f.height*.18).matrixTransform(svg.getScreenCTM().inverse());
  return {x:p.x,y:p.y};
 }
 // 12/24: the fairy's magic in the demo - one big spell at the very beginning, only to the first start dot: the wand lights up,
 // a bright comet with a ribbon of stars flies over, and it bursts on the dot just as the pen starts. Nothing on the strokes.
 const GOLD='#ffb400',PINK='#ff5fa8',VIOLET='#9a6bff',SKY='#1fb4ff',VIVID=[GOLD,PINK,VIOLET,SKY];
 const CHARGE=350,FLY0=250,FLY1=900,BURST=900,SPELL_END=FLY1+BURST;
 const ease=u=>u<.5?2*u*u:1-2*(1-u)*(1-u),clamp=u=>Math.max(0,Math.min(1,u));
 // a four-point sparkle: vivid colour with a white heart, so it shows on the white page and on the blue paint
 function sparkle(x,y,size,color,alpha,rot=0){
  if(alpha<=0||size<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(rot);
  const shape=s=>{ctx.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,r=k%2?s*.34:s;ctx[k?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ctx.fill();};
  ctx.globalAlpha=alpha;ctx.fillStyle=color;shape(size);ctx.fillStyle='#fffdf0';shape(size*.45);ctx.restore();}
 function halo(x,y,r,rgb,alpha){if(alpha<=0||r<=0)return;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(255,255,240,${alpha})`);g.addColorStop(.28,`rgba(${rgb},${alpha*.85})`);g.addColorStop(1,`rgba(${rgb},0)`);ctx.globalAlpha=1;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
 function cast(target,t){
  const from=launchPoint(),dx=target.x-from.x,dy=target.y-from.y,len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len;
  const cx=(from.x+target.x)/2-dx*.12,cy=Math.max(40,Math.min(from.y,target.y)-70);
  const at=u=>{const v=1-u,w=Math.sin(u*Math.PI*3)*26*Math.sin(u*Math.PI);return {x:v*v*from.x+2*v*u*cx+u*u*target.x+nx*w,y:v*v*from.y+2*v*u*cy+u*u*target.y+ny*w};};
  // 1. the wand lights up
  const wand=t<CHARGE?clamp(t/CHARGE):1-clamp((t-FLY1)/400);
  if(wand>0){halo(from.x+10,from.y-8,74*wand,'255,190,40',.95*wand);
   for(let k=0;k<8;k++){const a=k*Math.PI/4+t*.004,r=(t<CHARGE?70*(1-wand)+30:34+6*Math.sin(t*.02+k));sparkle(from.x+Math.cos(a)*r,from.y+Math.sin(a)*r,9+3*(k%3),VIVID[k%4],wand,a);}
   sparkle(from.x,from.y,26*wand+4*Math.sin(t*.03),GOLD,wand,t*.003);}
  // 2. the comet: a ribbon that fades from gold to pink to violet, shedding stars that float away
  const u=ease(clamp((t-FLY0)/(FLY1-FLY0)));
  if(t>FLY0){const tail=1-clamp((t-FLY1)/300);
   if(tail>0)for(let i=30;i>=0;i--){const q=u-i*.013;if(q<=0)continue;const p=at(q),f=1-i/31;ctx.globalAlpha=.6*f*tail;ctx.fillStyle=i<8?'#ffd23f':i<18?'#ff8cc3':'#b79bff';ctx.beginPath();ctx.arc(p.x,p.y,3+15*f,0,Math.PI*2);ctx.fill();}
   for(let i=0;i<44;i++){const ui=(i+.5)/44;if(ui>u)continue;
    const born=FLY0+(FLY1-FLY0)*(ui<.5?Math.sqrt(ui/2):1-Math.sqrt((1-ui)/2)),age=(t-born)/800;if(age<0||age>=1)continue;
    const p=at(ui),a=i*2.4,d=12+(16+i%5*7)*Math.sqrt(age);sparkle(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d+22*age*age,(8+i%4*3)*(1-age*.5),VIVID[i%4],Math.min(1,(1-age)*1.6),a+age*2);}
   if(t<FLY1){const p=at(u);halo(p.x,p.y,62,'255,190,40',.95);sparkle(p.x,p.y,30+4*Math.sin(t*.04),GOLD,1,t*.008);}}
  // 3. it bursts on the start dot
  if(t>=FLY1){const b=clamp((t-FLY1)/BURST),out=1-(1-b)*(1-b),x=target.x,y=target.y;
   halo(x,y,60+80*out,'255,190,40',.95*(1-b));
   [[GOLD,105,9],[PINK,72,7]].forEach(([c,r,w])=>{ctx.globalAlpha=.9*(1-b);ctx.strokeStyle=c;ctx.lineWidth=w*(1-b)+.5;ctx.beginPath();ctx.arc(x,y,14+r*out,0,Math.PI*2);ctx.stroke();});
   for(let k=0;k<20;k++){const a=k*Math.PI/10+.2*(k%2),r=18+(k%2?125:82)*out;sparkle(x+Math.cos(a)*r,y+Math.sin(a)*r+18*b*b,(k%2?13:18)*(1-b*.6),VIVID[k%4],Math.min(1,(1-b)*1.8),a+b*3);}}
 }
 function paintCast(now){
  if(!run)return;ctx.clearRect(0,0,1280,800);const t=now-run.start;
  if(t>=SPELL_END){run=null;frame=0;return;}
  cast(run.paths[0].getPointAtLength(0),t);ctx.globalAlpha=1;frame=requestAnimationFrame(paintCast);
 }
 // sparkles over finished letters (teacher's tracing)
 function paint(now){
  if(!run)return;ctx.clearRect(0,0,1280,800);const elapsed=now-run.start;
  for(const path of run.paths){
   const animation=run.animations[run.paths.indexOf(path)],timing=animation.effect.getComputedTiming(),progress=animation.playState==='finished'?1:timing.progress;   // finished strokes keep their sparkles
   if(progress===null)continue;
   if(animation.playState==='finished'&&!finishAt.has(path))finishAt.set(path,now);
   for(const p of texture(path)){
    if(p.t>progress)continue;
    const fresh=Math.max(0,1-(progress-p.t)*8);
    const pulse=reduced.matches?.24:.16+.18*(.5+.5*Math.sin(now*.006+p.phase))+.12*fresh;
    ctx.globalAlpha=pulse;ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
    if(p.r>1.35&&pulse>.34)star(p.x,p.y,1.5,'#ffffff',pulse);
   }
   if(progress===1&&!reduced.matches){
    const finished=finishAt.get(path),age=finished==null?9999:now-finished;
    if(age<900){
     const tip=path.getPointAtLength(path.getTotalLength()),fade=1-age/900;
     for(let i=0;i<11;i++){const a=i*Math.PI*2/11+age*.004,r=10+age*.05+(i%2)*5;star(tip.x+Math.cos(a)*r,tip.y+Math.sin(a)*r,4.2+(i%3)*.65,['#fff5cf','#ffd86b','#ffc5dc','#bdeaff'][i%4],fade*.9);}
     if(age<260)star(tip.x,tip.y,10*(1-age/320),'#fffdf2',fade*.8);
    }
   }
  }
  const final=elapsed>=run.end+1500;   // last frame stays on the canvas while the letter stays painted
  // Leave a clear area around every stroke-order badge.
  ctx.globalAlpha=1;ctx.globalCompositeOperation='destination-out';ctx.fillStyle='#000';
  for(const circle of markers.querySelectorAll('circle')){ctx.beginPath();ctx.arc(+circle.getAttribute('cx'),+circle.getAttribute('cy'),Math.max(14,+circle.getAttribute('r')+4),0,Math.PI*2);ctx.fill();}
  ctx.globalCompositeOperation='source-over';
  if(!final)frame=requestAnimationFrame(paint);else{run=null;frame=0;}
 }
 return {
  LEAD:FLY1,END:SPELL_END,   // ms: the comet reaches the start dot (the pen starts), the last star is gone
  start(paths){this.stop();if(!paths.length||reduced.matches)return;run={paths,start:performance.now()};frame=requestAnimationFrame(paintCast);},
  // sparkles on finished strokes (teacher's tracing): a fine grain texture and a short burst, left on the canvas
  burst(list){this.stop();if(!list.length)return;list.forEach(texture);
   const done={playState:'finished',effect:{getComputedTiming:()=>({progress:1})}};
   finishAt.clear();run={paths:list,animations:list.map(()=>done),lead:-99999,start:performance.now(),end:0};frame=requestAnimationFrame(paint);},
  stop(){cancelAnimationFrame(frame);frame=0;run=null;grains.clear();finishAt.clear();ctx.clearRect(0,0,1280,800);},
  get active(){return !!run;}
 };
};
