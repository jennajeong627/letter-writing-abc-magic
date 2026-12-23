// 12/11: gentle idle float for the fairy on the learning screen (not too dynamic).
// Uses the separate `translate` / `rotate` properties through the Web Animations API, so it does not
// fight the existing CSS transform animations (fairy-cast, gentle-lift) used while the demo plays.
(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  document.querySelectorAll('#lesson .fairy').forEach((el,i)=>{
    el.style.transformOrigin=el.style.transformOrigin||'50% 70%';
    el.animate([
      {translate:'0 0',rotate:'-1.2deg'},
      {translate:'0 -6px',rotate:'0.8deg'},
      {translate:'0 -2px',rotate:'1.4deg'},
      {translate:'0 0',rotate:'-1.2deg'}
    ],{duration:4200,iterations:Infinity,easing:'ease-in-out',delay:i*120});
  });
})();

// 12/11: soft twinkling sparkles around the fairy (small, slow, not distracting).
(function(){
  const fairy=document.querySelector('#lesson .fairy:not(.fairy-cast-pose)')||document.querySelector('#lesson .fairy');
  if(!fairy)return;
  document.head.insertAdjacentHTML('beforeend',`<style>
    .fairy-sparkles{position:absolute;pointer-events:none;z-index:3}
    .fairy-sparkles i{position:absolute;display:block;opacity:0;
      background:radial-gradient(circle,#ffffff 0 12%,#fff3a3 30%,#ffd23f 70%);
      clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%);
      filter:drop-shadow(0 0 4px #fff7c2) drop-shadow(0 0 9px #ffd23f);
      animation:fairy-twinkle var(--d) ease-in-out infinite;animation-delay:var(--w)}
    .fairy-sparkles i.pink{background:radial-gradient(circle,#ffffff 0 12%,#ffd6ea 32%,#ff8fc4 72%);filter:drop-shadow(0 0 4px #ffe3f1) drop-shadow(0 0 9px #ff8fc4)}
    @keyframes fairy-twinkle{0%,100%{opacity:0;transform:scale(.3) rotate(0deg)}45%{opacity:.95;transform:scale(1) rotate(25deg)}70%{opacity:.5;transform:scale(.7) rotate(40deg)}}
    @media(prefers-reduced-motion:reduce){.fairy-sparkles i{animation:none;opacity:.6}}
  </style>`);
  const box=document.createElement('div');box.className='fairy-sparkles';
  // positions in % of the fairy image box: around the head, wings and wand tip
  const SPOTS=[[6,10,15,2.8,0],[86,6,13,3.4,.9],[94,36,11,3,1.7],[-4,44,12,3.6,.5],[24,-2,10,3.1,2.2],[80,60,10,3.3,1.3],[-6,20,9,2.9,2.8],[62,-6,10,3.5,.3]];
  SPOTS.forEach(([x,y,size,d,w],i)=>{const s=document.createElement('i');if(i%3===1)s.className='pink';
    s.dataset.size=size;s.style.cssText=`left:${x}%;top:${y}%;--d:${d}s;--w:${w}s`;box.append(s);});
  fairy.parentNode.insertBefore(box,fairy.nextSibling);
  function place(){box.style.left=fairy.offsetLeft+'px';box.style.top=fairy.offsetTop+'px';box.style.width=fairy.offsetWidth+'px';box.style.height=fairy.offsetHeight+'px';
    box.querySelectorAll('i').forEach(s=>{s.style.width=s.style.height=(s.dataset.size*fairy.offsetWidth/100)+'px';});}
  if(fairy.complete)place();fairy.addEventListener('load',place);addEventListener('resize',place);
  new MutationObserver(()=>{if(!document.querySelector('#lesson').hidden)requestAnimationFrame(place);}).observe(document.querySelector('#lesson'),{attributes:true,attributeFilter:['hidden']});
})();


// 12/11: the same soft sparkles on the Magic star-drop object (pencil sparkles removed on request).
(function(){
  const lesson=document.querySelector('#lesson');
  function sparkle(target,spots){
    if(!target)return;
    const box=document.createElement('div');box.className='fairy-sparkles';
    spots.forEach(([x,y,size,d,w],i)=>{const s=document.createElement('i');if(i%2)s.className='pink';
      s.dataset.size=size;s.style.cssText=`left:${x}%;top:${y}%;--d:${d}s;--w:${w}s`;box.append(s);});
    target.parentNode.insertBefore(box,target.nextSibling);
    function place(){box.style.left=target.offsetLeft+'px';box.style.top=target.offsetTop+'px';box.style.width=target.offsetWidth+'px';box.style.height=target.offsetHeight+'px';
      box.querySelectorAll('i').forEach(s=>{s.style.width=s.style.height=(s.dataset.size*target.offsetWidth/100)+'px';});}
    place();addEventListener('resize',place);
    new MutationObserver(()=>{if(!lesson.hidden)requestAnimationFrame(place);}).observe(lesson,{attributes:true,attributeFilter:['hidden']});
  }
  // % of the object box: [left, top, size, duration s, delay s]
  // pencil sparkles removed (12/11 request)
  sparkle(document.querySelector('#lesson .tool.star'),[[-30,-10,40,3.3,.8],[86,-20,34,2.9,2.0],[98,52,28,3.5,.2],[-24,60,26,3.0,1.5]]);
})();
