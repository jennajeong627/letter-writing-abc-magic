// 12/15: A안 letters use the Poly Alphabet 3-line ExtraBold shapes (02_Report_3Line_Alphabet_SVG/ExtraBold) and the
// Sadlier stroke order that comes with that set (js/poly-letters.js). Teacher and student screens share this drawing.
// Loaded right after alphabet.js: it replaces drawLetter / pairLayout there; demo, tracing, sounds and results stay as they are.
(function(){
 const P=window.POLY_LETTERS;if(!P||typeof drawLetter!=='function')return;
 // Writing lines of the A안 board (see #fairy-writing-lines): top 164, middle 349, baseline 534 (12/18, user-picked sample: g j y clear the book's bottom edge).
 const TOP=164,BASE=534,K=(BASE-TOP)/880;   // 12/18: three lines centred in the book page (centre 373); span 370 so g j p q y stay inside the page;   // 12/15: writing area 25px lower (clear of the tabs)           // font units -> board px (cap line -880, middle -440, baseline 0)
 const LEFT=205,RIGHT=1075,GAP=110,MIN_GAP=60;        // pair stays between the dotted lines' ends
 // Stroke counts follow the new order (render() slices the drawn letters by strokes[c].length).
 // 12/21 chart: a and d start on the stem, at the middle of the bowl, go up to the bowl's top right and round
 // (the stem is gone over again later, so its dashes show once and the start dot sits on the stem)
 const START_FIX={a:'426,-240 424,-275 414,-302 ',d:'427,-307 ',g:'426,-250 424,-280 414,-305 ',q:'426,-250 424,-280 414,-305 '};   // d: starts on the stem at the bowl's top-right height (user mark)
 // 12/21 d like the Airwriting reference: 1 = the bowl (ends at the bottom right, before the stem), 2 = the stem from the top down
 // 12/22 f hook: the chart data is a few straight chords; it is smoothed into a curve (Catmull-Rom through the same points)
 function smoothPts(str){const P=str.trim().split(/\s+/).map(q=>q.split(',').map(Number)),o=[];
  for(let k=0;k<P.length-1;k++){const p0=P[Math.max(0,k-1)],p1=P[k],p2=P[k+1],p3=P[Math.min(P.length-1,k+2)];
   const L=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]),n=Math.max(1,Math.round(L/12));
   for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t;o.push([0,1].map(d=>.5*((2*p1[d])+(-p0[d]+p2[d])*t+(2*p0[d]-5*p1[d]+4*p2[d]-p3[d])*t2+(-p0[d]+3*p1[d]-3*p2[d]+p3[d])*t3)));}}
  o.push(P[P.length-1]);return o.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ');}
 // s: the chart line has a little step in the middle (240,-234 -> 240,-213) - replaced by one straight join
 if(P.s&&/240,-234 240,-213/.test(P.s.st[0].p)){const q=P.s.st[0].p.trim().split(/\s+/).filter(v=>v!=='240,-234'&&v!=='240,-213').map(v=>v.split(',').map(Number));const o=q.map((v,k)=>k<2||k>q.length-3?v:[0,1].map(d=>(q[k-2][d]+2*q[k-1][d]+3*v[d]+2*q[k+1][d]+q[k+2][d])/9));P.s.st[0].p=o.map(v=>v[0].toFixed(1)+','+v[1].toFixed(1)).join(' ');}   // the middle step removed and the spine evened out
 // 12/23 f (user picture): the cross bar reaches out about one stem width on each side of the stem (was ~0.55), so the
 // dot, badge 2, the crossing and the arrow all fit on it; outline points of the bar ends move out 63 units, bar line with them
 if(P.f&&!P.f.wide){const tk=P.f.d.match(/[MLHVZ]|-?\d*\.?\d+/g),o=[];let cmd='M',cx=0,cy=0,k=0;
  const mv=(x,y)=>(y>-496&&y<-381&&x<72.8)?x-63:(y>-496&&y<-381&&x>217.7)?x+63:x;
  while(k<tk.length){const t=tk[k];if(/[A-Z]/.test(t)){cmd=t;k++;if(t==='Z'){o.push('Z');cmd='M';}continue;}
   if(cmd==='H'){cx=+t;k++;}else if(cmd==='V'){cy=+t;k++;}else{cx=+t;cy=+tk[k+1];k+=2;}
   o.push((o.length&&o[o.length-1]!=='Z'?'L':'M')+mv(cx,cy).toFixed(1)+' '+cy.toFixed(1));}
  P.f.d=o.join('');P.f.st[1].p='-31,-440 325,-440';P.f.wide=1;}
 // 12/24 (user pictures): A's bar on the middle writing line; E's foot as long as its top bar. The middle bars of E and F: about 2/3 of the top bar, both alike (12/24, user's chart picture).
 // The outline points of each bar go with it (they are what the badges and the stroke ends are measured on)
 if(P.A&&!P.A.v2){P.A.st[2].p='241,-440 587,-440';P.A.v2=1;
  for(const [a,b] of [['567.6 -314','537.4 -379'],['258.4 -314','288.6 -379'],['315.8 -438','345.7 -503'],['510.5 -438','480.7 -503']])P.A.d=P.A.d.replace(a,b);}
 function widenBar(c,dx){const tk=P[c].d.match(/[MLHVZ]|-?\d*\.?\d+/g),o=[];let cmd='M',cx=0,cy=0,k=0,x1=c==='E'?400:300;
  while(k<tk.length){const t=tk[k];if(/[A-Z]/.test(t)){cmd=t;k++;if(t==='Z'){o.push('Z');cmd='M';}continue;}
   if(cmd==='H'){cx=+t;k++;}else if(cmd==='V'){cy=+t;k++;}else{cx=+t;cy=+tk[k+1];k+=2;}
   const nx=cx>x1&&cy>-513&&cy<-366?cx+dx:cx;o.push((o.length&&o[o.length-1]!=='Z'?'L':'M')+nx.toFixed(1)+' '+cy.toFixed(1));}
  P[c].d=o.join('');P[c].v2=1;}
 if(P.F&&!P.F.v2){widenBar('F',16);P.F.st[2].p='89,-439 372,-439';}
 if(P.E&&!P.E.v2){widenBar('E',-44);P.E.st[2].p='89,-439 372,-439';P.E.st[3].p='89,-68 510,-68';}
 // 12/24 P (user picture): the loop as two straight bars and one true round - the chart's points had a small step where the
 // bar turns into the round, which showed as a dent on the thick stroke
 if(P.P&&!P.P.v2){const o=[];for(let x=89;x<325;x+=30)o.push(`${x},-810`);for(let k=0;k<=24;k++){const t=-Math.PI/2+Math.PI*k/24;o.push(`${(330+192*Math.cos(t)).toFixed(1)},${(-625+185*Math.sin(t)).toFixed(1)}`);}for(let x=300;x>95;x-=30)o.push(`${x},-440`);o.push('89,-440');P.P.st[1].p=o.join(' ');P.P.v2=1;}
 // 12/24 D (user picture): two straight bars and one true half circle - the chart's points stepped a little where the bar turns
 // into the round, which showed as a wavy bar
 if(P.D&&!P.D.v2){const o=[];for(let x=86;x<320;x+=30)o.push(`${x},-808`);for(let k=0;k<=40;k++){const t=-Math.PI/2+Math.PI*k/40;o.push(`${(330+368*Math.cos(t)).toFixed(1)},${(-440+368*Math.sin(t)).toFixed(1)}`);}for(let x=300;x>95;x-=30)o.push(`${x},-72`);o.push('86,-72');P.D.st[1].p=o.join(' ');P.D.v2=1;}
 // 12/24 j (user: dashes uneven, make them like J's): a straight stem and one true arc through the middle of the font's hook, so
 // the dashes run round it evenly and in the middle of the gray (the chart's points ran off the hook's middle)
 if(P.j&&!P.j.v2){const o=[];for(let y=-378;y<110;y+=30)o.push(`151,${y}`);for(let k=0;k<=29;k++){const t=k*5*Math.PI/180;o.push(`${(46.3+104.7*Math.cos(t)).toFixed(1)},${(127.3+104.7*Math.sin(t)).toFixed(1)}`);}P.j.st[0].p=o.join(' ');P.j.v2=1;}
 for(const c of ['f','s'])if(P[c]&&!P[c].st[0].smooth){P[c].st[0].p=smoothPts(P[c].st[0].p);P[c].st[0].smooth=1;}
 // 12/22 L as one stroke (prompt): down, then right along the bottom
 if(P.L&&P.L.st.length===2){P.L.st=[{p:'90,-808 90,-72 533,-72',w:P.L.st[0].w}];}
 // 12/22 R: the loop comes back along the middle and turns straight into the leg at the join (no back-and-forth on the bar)
 // 12/22 O, o, Q: start at the right side, middle (user mark) - the closed loop's points are turned to begin at the rightmost one
 for(const c of ['O','o','Q'])if(P[c]&&!P[c].st[0].rot){let q=P[c].st[0].p.trim().split(/\s+/);if(q[0]===q[q.length-1])q.pop();
  let m=0;q.forEach((v,k)=>{if(+v.split(',')[0]>+q[m].split(',')[0])m=k;});m=(m-(c==='Q'?2:1)+q.length)%q.length;   // Q: a little lower (user mark)
  q=q.slice(m).concat(q.slice(0,m));q.push(q[0]);P[c].st[0].p=q.join(' ');P[c].st[0].rot=1;}
 // 12/24 (user: q's start bends up the stem and the paint marks that bend): from the start dot the line runs up along the
 // bowl's own round (an ellipse through the bowl's points), not straight up the stem, so the bowl paints as a round 'o'
 // and the stem is left for the way up and down it (a g q: same dot; d: on the round at the same height)
 const START_ARC={a:-240,d:-307,g:-250,q:-250};
 for(const c in START_ARC)if(P[c]&&!P[c].st[0].fixed){const q=P[c].st[0].p.trim().split(/\s+/).map(v=>v.split(',').map(Number));
  let mx=-1e9,lo=0;q.forEach((v,k)=>{if(v[0]<q[lo][0])lo=k;});let hi=q.length-1;for(let k=lo+1;k<q.length-1;k++)if(q[k][0]-q[lo][0]>200&&Math.abs(q[k+1][0]-q[k][0])<1.5){hi=k;break;}   // (the bowl: round to where it turns straight up the stem)
  const B=q.slice(0,hi+1),x0=Math.min(...B.map(v=>v[0])),y0=Math.min(...B.map(v=>v[1])),y1=Math.max(...B.map(v=>v[1]));
  for(const v of B)mx=Math.max(mx,v[0]);const cx=(x0+mx)/2,cy=(y0+y1)/2,rx=(mx-x0)/2,ry=(y1-y0)/2,o=[];
  for(let y=START_ARC[c];y>q[0][1]+6;y-=15){const t=Math.max(0,1-((y-cy)/ry)**2);o.push(`${(cx+rx*Math.sqrt(t)).toFixed(1)},${y.toFixed(1)}`);}
  if(c==='d'){o.length=0;o.push('411,-331');}   // (12/24 user mark: d's dot a little higher, on the stem's left half)
  START_FIX[c]=o.join(' ')+' ';P[c].ring={cx,cy,rx,ry};}   // (12/24 ver2: the round itself kept for drawing the bowl)
 for(const c in START_FIX)if(P[c]&&!P[c].st[0].fixed){P[c].st[0].p=START_FIX[c]+P[c].st[0].p.trim();P[c].st[0].fixed=1;}
 for(const c in P)strokes[c]=P[c].st.map(s=>s.dot?{dot:s.dot}:{d:'M'+s.p.trim().split(/\s+/).join('L')});
 const box={};
 // Horizontal extent read straight from the path data (absolute M/L/H/V commands), so it also works while the lesson is hidden.
 function bbox(c){
  if(box[c])return box[c];
  const xs=[],ys=[];let cmd='';
  for(const t of P[c].d.match(/[A-Za-z]|-?\d*\.?\d+/g)){
   if(/[A-Za-z]/.test(t)){cmd=t.toUpperCase();if(cmd==='M'||cmd==='L')cmd+='x';continue;}
   if(cmd==='H'){xs.push(+t);}
   else if(cmd==='V'){ys.push(+t);}
   else if(cmd.endsWith('x')){xs.push(+t);cmd=cmd[0]+'y';}
   else if(cmd.endsWith('y')){ys.push(+t);cmd=cmd[0]+'x';}
  }
  const x=Math.min(...xs),y=Math.min(...ys);return box[c]={x,width:Math.max(...xs)-x,y,height:Math.max(...ys)-y};
 }
 pairLayout=function(ch){
  const U=bbox(ch.toUpperCase()),L=bbox(ch.toLowerCase());
  const wu=U.width*K,wl=L.width*K,avail=RIGHT-LEFT;
  const gap=Math.max(MIN_GAP,Math.min(GAP,avail-wu-wl));
  const left=640-(wu+gap+wl)/2;
  return {xu:left-U.x*K,xl:left+wu+gap-L.x*K};
 };
 // 12/21 (feedback 1-1: no paint outside a stroke, no unpainted gaps): the letter is split into one region per stroke and each
 // stroke's ink is masked to its own region, so it never paints a part another stroke has not written yet.
 // A pixel belongs to the first stroke whose band (centre line +- stroke half width) covers it - joins and crossings go to
 // the stroke written first - otherwise to the nearest centre line. The brush is made wide enough to reach every pixel of
 // its region (round ends of C, G, S, e, s ... were left gray before), and the mask keeps it inside the region.
 const MS=2;   // mask resolution (canvas px per board px)
 const maskCache=new Map();
 function placeMask(m,mid,defs){
  const el=add('mask',{id:mid,maskUnits:'userSpaceOnUse',x:m.x,y:m.y,width:m.w,height:m.h,style:'mask-type:alpha'},defs);
  add('image',{href:m.href,x:m.x,y:m.y,width:m.w,height:m.h,preserveAspectRatio:'none'},el);
  return {id:mid,brush:m.brush};
 }
 function strokeMasks(char,d,x0,data,defs,id){
  const gl=new Path2D(d);
  // the mask only has to cover the letter shape (brush outside it is hidden anyway): letter box + 3px
  const gb=bbox(char);
  const bx0=Math.floor(x0+gb.x*K-3),by0=Math.floor(BASE+gb.y*K-3),bx1=Math.ceil(x0+(gb.x+gb.width)*K+3),by1=Math.ceil(BASE+(gb.y+gb.height)*K+3);
  const key=`${char}|${bx0}|${by0}`;
  if(maskCache.has(key))return maskCache.get(key).map((ps,i)=>ps.map((m,n)=>({...placeMask(m,`${id}-m${i}-${n}`,defs),a:m.a,b:m.b,d:m.d})));
  const W=(bx1-bx0)*MS,H=(by1-by0)*MS;
  const cv=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.setTransform(MS,0,0,MS,-bx0*MS,-by0*MS);return [c,x];};
  const [gc,gx]=cv();gx.save();gx.translate(x0,BASE);gx.scale(K,K);gx.fill(gl);gx.restore();
  const G=gx.getImageData(0,0,W,H).data;
  const lines=data.map(s=>s.pts);
  const bands=data.map((s,i)=>{const [c,x]=cv();x.lineCap='round';x.lineJoin='round';x.lineWidth=(s.dot?76:s.w/1.35)+6;x.strokeStyle='#fff';
   x.beginPath();lines[i].forEach(([px,py],k)=>k?x.lineTo(px,py):x.moveTo(px,py));if(lines[i].length===1)x.lineTo(lines[i][0][0]+.1,lines[i][0][1]);x.stroke();return x.getImageData(0,0,W,H).data;});
  const dist2=(i,px,py)=>{const L=lines[i];if(L.length===1)return (L[0][0]-px)**2+(L[0][1]-py)**2;let m=1e12;
   for(let k=1;k<L.length;k++){const [ax,ay]=L[k-1],[cx,cy]=L[k],dx=cx-ax,dy=cy-ay,l2=dx*dx+dy*dy||1;let t=((px-ax)*dx+(py-ay)*dy)/l2;t=t<0?0:t>1?1:t;const ex=ax+t*dx-px,ey=ay+t*dy-py,q=ex*ex+ey*ey;if(q<m)m=q;}return m;};
  const owner=new Int8Array(W*H).fill(-1),maxD=data.map(()=>0);
  for(let p=0,q=3;p<W*H;p++,q+=4){
   if(G[q]===0)continue;
   let o=-1;for(let i=0;i<bands.length;i++)if(bands[i][q]>127){o=i;break;}
   const px=bx0+(p%W+.5)/MS,py=by0+((p/W|0)+.5)/MS;
   if(o<0){let best=1e12;for(let i=0;i<lines.length;i++){const d2=dist2(i,px,py);if(d2<best){best=d2;o=i;}}}
   owner[p]=o;
   if(G[q]>40&&(p%3===0)){const d2=dist2(o,px,py);if(d2>maxD[o])maxD[o]=d2;}
  }
  // a later stroke also covers a 1.5px rim of the earlier stroke next to it (already painted, so it shows nothing)
  // - closes the faint anti-aliasing seam where two regions meet
  const extra=data.map(()=>new Uint8Array(W*H)),R=3,offs=[];
  for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++)if(dx*dx+dy*dy<=R*R)offs.push(dy*W+dx);
  for(let p=0;p<W*H;p++){const o=owner[p];if(o<0)continue;for(const d of offs){const k=owner[p+d];if(k!==undefined&&k>o)extra[k][p]=1;}}
  // 12/22: inside one stroke the region is split again at sharp turns (e: bar -> curve, a/b/d: stem retrace), each pixel going
  // to the nearest piece, so writing the first piece never paints the part of the letter the later piece goes through
  const made=data.map((s,i)=>{
   const P=lines[i],cum=[0];for(let k=1;k<P.length;k++)cum.push(cum[k-1]+Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]));
   const cuts=[0];
   for(let k=1;k<P.length-1;k++){
    const back=P.findIndex((q,m)=>m<k&&cum[k]-cum[m]<=12)??k-1,fwd=P.findIndex((q,m)=>m>k&&cum[m]-cum[k]>=12);
    const b0=P[Math.max(0,back)],f0=P[fwd<0?P.length-1:fwd],ux=P[k][0]-b0[0],uy=P[k][1]-b0[1],vx=f0[0]-P[k][0],vy=f0[1]-P[k][1];
    const lu=Math.hypot(ux,uy),lv=Math.hypot(vx,vy);if(lu<2||lv<2)continue;
    const cos=(ux*vx+uy*vy)/(lu*lv);if(cos<0.2&&cum[k]-cum[cuts[cuts.length-1]]>20&&cum[P.length-1]-cum[k]>20)cuts.push(k);
   }
   cuts.push(P.length-1);
   // long pieces are cut again into parts of about 150px (e's curve starts and ends close to each other)
   const cuts2=[cuts[0]];for(let n=1;n<cuts.length;n++){const A=cum[cuts[n-1]],B=cum[cuts[n]],m=Math.max(1,Math.round((B-A)/150));
    for(let j=1;j<m;j++){const t=A+(B-A)*j/m;let k=cuts[n-1];while(k<cuts[n]&&cum[k]<t)k++;if(k>cuts2[cuts2.length-1]&&k<cuts[n])cuts2.push(k);}cuts2.push(cuts[n]);}
   const pieces=[];for(let n=0;n<cuts2.length-1;n++)pieces.push({a:cum[cuts2[n]],b:cum[cuts2[n+1]],pts:P.slice(cuts2[n],cuts2[n+1]+1)});
   const total=cum[P.length-1]||1;
   const dseg=(pts,px,py)=>{if(pts.length===1)return (pts[0][0]-px)**2+(pts[0][1]-py)**2;let m=1e12;
    for(let k=1;k<pts.length;k++){const [ax,ay]=pts[k-1],[cx,cy]=pts[k],dx=cx-ax,dy=cy-ay,l2=dx*dx+dy*dy||1;let t=((px-ax)*dx+(py-ay)*dy)/l2;t=t<0?0:t>1?1:t;const ex=ax+t*dx-px,ey=ay+t*dy-py,q=ex*ex+ey*ey;if(q<m)m=q;}return m;};
   const which=new Int8Array(W*H).fill(-1),pmax=pieces.map(()=>0),hb2=((s.dot?76:s.w/1.35)/2+3)**2;
   for(let p=0,q=3;p<W*H;p++,q+=4){if(!(owner[p]===i||extra[i][p]))continue;
    const px=bx0+(p%W+.5)/MS,py=by0+((p/W|0)+.5)/MS;let b=0,bd=1e12;
    // the first piece whose band (centre line +- half the stroke) covers the pixel paints it - a round start or a corner is
    // filled by the piece that gets there first, like a real pen; anything else goes to the nearest piece
    if(pieces.length>1){let f=-1;for(let n=0;n<pieces.length;n++){const d2=dseg(pieces[n].pts,px,py);if(d2<bd){bd=d2;b=n;}if(f<0&&d2<=hb2)f=n;}
     if(f>=0){b=f;bd=dseg(pieces[f].pts,px,py);}}else bd=dseg(pieces[0].pts,px,py);
    which[p]=b;if(G[q]>40&&p%3===0&&bd>pmax[b])pmax[b]=bd;}
   return pieces.map((pc,n)=>{
    const [c,x]=cv();const img=x.createImageData(W,H),A=img.data;
    // plus a 1.5px rim of the earlier pieces next to it (already painted, so nothing shows early) - no seams
    for(let p=0,q=0;p<W*H;p++,q+=4){let on=which[p]===n;if(!on&&which[p]>=0&&which[p]<n)for(const d of offs){if(which[p+d]===n){on=true;break;}}
     if(on){A[q]=A[q+1]=A[q+2]=255;A[q+3]=G[q+3];}}
    x.putImageData(img,0,0);
    return {href:c.toDataURL(),x:bx0,y:by0,w:bx1-bx0,h:by1-by0,brush:Math.max(s.w,2*Math.sqrt(pmax[n])+6),a:pc.a/total,b:pc.b/total,d:pc.pts.length<2?`M${pc.pts[0][0]} ${pc.pts[0][1]}v.1`:pc.pts.map((q,k)=>`${k?'L':'M'}${q[0]} ${q[1]}`).join(' ')};   // (i, j dot: a tiny line so the round cap shows)
   });
  });
  maskCache.set(key,made);
  return made.map((ps,i)=>ps.map((m,n)=>({...placeMask(m,`${id}-m${i}-${n}`,defs),a:m.a,b:m.b,d:m.d})));
 }
 document.head.insertAdjacentHTML('beforeend','<style>#lesson .ink.ink-driver{visibility:hidden}#lesson .ink.ink-full{fill:url(#magic-ink-deep)}</style>');
 (function syncPieces(){
  // each stroke's progress (its hidden driver line: demo animation or tracing) -> the letter's painter (12/23)
  const gop=new Map();
  for(const p of paths){if(!p._group)continue;const cs=getComputedStyle(p),P=1-(parseFloat(cs.strokeDashoffset)||0),op=parseFloat(cs.opacity);
   p._P=P>0.001&&op>0?Math.min(1,P):0;if(p._P&&p._shown!=null&&typeof drag!=='undefined'&&drag&&drag.p===p)p._P=p._shown;p._done=p.classList.contains('ink-complete');
   if(P>0.001&&op>0)gop.set(p._group,Math.max(gop.get(p._group)||0,op));else if(!gop.has(p._group))gop.set(p._group,0);}
  gop.forEach((v,g)=>{if(!g)return;g.style.opacity=v;if(g._painter&&g.isConnected)g._painter.draw(g._drivers.map(d=>d._P),g._drivers.map(d=>d._done));});
  // a finished letter is filled solid to its outline
  document.querySelectorAll('#lesson .ink-case').forEach(g=>{if(!g._full)return;const dr=g._drivers||[],done=dr.length&&dr.every(p=>p.classList.contains('ink-complete'));
   g._full.style.opacity=done?1:0;g._full.classList.toggle('ink-complete',done);});
  requestAnimationFrame(syncPieces);
 })();
 // 12/24 stroke letters (method A, the user's choice; ?stroke=0 shows the earlier font-outline letters): the gray letter and the blue
 // paint are drawn from the SAME stroke lines with the SAME widths, so the paint can never leave the gray or leave gray behind.
 // No masks, no pixel sharing: the paint is the stroke line drawn from its start up to the progress (front cut straight across),
 // a finished stroke gets its round end. Widths are measured on the font (each stroke, and parts of a stroke split at corners
 // when they differ - e's bar), dots keep the font's size. A stroke that starts in the middle of a part written later (a d g q
 // on the stem, O o Q on the loop's own end) starts flat, so nothing behind the start dot turns blue early.
 const SMODE=!/[?&]stroke=0\b/.test(location.search)&&window.ABC_STROKE_LETTERS!==false;
 const RECENTER=new Set(['S','e','c','C','J']),BOXFIT=new Set(['s']);
 const geoCache={};window.__GEO=geoCache;
 function strokeGeo(c){
  if(geoCache[c])return geoCache[c];
  const L=P[c],cx=document.createElement('canvas').getContext('2d'),gp=new Path2D(L.d),inside=(x,y)=>cx.isPointInPath(gp,x,y);
  const edge=(x,y,ux,uy,max)=>{let t=0;while(t<max&&inside(x+ux*(t+2),y+uy*(t+2)))t+=2;let a=t,b=Math.min(max,t+2);for(let k=0;k<4;k++){const m=(a+b)/2;if(inside(x+ux*m,y+uy*m))a=m;else b=m;}return a;};
  const dClamp=(px,py,Q,lo,hi,cu)=>{let m=1e9;for(let k=1;k<Q.length;k++){if(cu&&(cu[k]<lo||cu[k-1]>hi))continue;const a=Q[k-1],b=Q[k],dx=b[0]-a[0],dy=b[1]-a[1],l2=dx*dx+dy*dy||1;let t=((px-a[0])*dx+(py-a[1])*dy)/l2;t=t<0?0:t>1?1:t;
   const d=Math.hypot(a[0]+dx*t-px,a[1]+dy*t-py);if(d<m)m=d;}return m;};
  const st=L.st.map(s=>s.dot?{dot:s.dot.slice()}:{Q:s.p.trim().split(/\s+/).map(q=>q.split(',').map(Number)),w0:s.w});if(c==='E')st[2].shared=true;   // (E: the middle bar as thick as the others)
  // (12/24 ver2) a chart point that steps back over a short way (S's spine: 345 -> 330 -> 356) is dropped; a long turn straight
  // back (a retraced stem) is kept
  st.forEach(s=>{if(s.dot)return;let ch=true;while(ch&&s.Q.length>3){ch=false;for(let k=1;k<s.Q.length-1;k++){const A=s.Q[k-1],B=s.Q[k],C=s.Q[k+1],ux=B[0]-A[0],uy=B[1]-A[1],vx=C[0]-B[0],vy=C[1]-B[1],lu=Math.hypot(ux,uy),lv=Math.hypot(vx,vy);
   if(lu<1e-6||lv<1e-6){s.Q.splice(k,1);ch=true;break;}if(Math.min(lu,lv)<s.w0*.35&&(ux*vx+uy*vy)/(lu*lv)<-.5){s.Q.splice(k,1);ch=true;break;}}}});
  // (12/24 ver2) where two strokes start/end at one corner (E D P R B F tops and feet), the earlier stroke's end is moved along
  // its own line to the later one's end, so the two round ends are one (no dent at the corner)
  st.forEach((A,i)=>{if(A.dot||A.Q.length<2)return;st.forEach((B,j)=>{if(j<=i||B.dot||B.Q.length<2)return;
   for(const ea of [0,1])for(const eb of [0,1]){const PA=ea?A.Q[A.Q.length-1]:A.Q[0],PB=eb?B.Q[B.Q.length-1]:B.Q[0],w=Math.min(A.w0,B.w0);if(Math.hypot(PA[0]-PB[0],PA[1]-PB[1])>w*.3)continue;A.shared=B.shared=true;if(Math.hypot(PA[0]-PB[0],PA[1]-PB[1])<.5)continue;
    const N=ea?A.Q[A.Q.length-2]:A.Q[1],dx=PA[0]-N[0],dy=PA[1]-N[1],l=Math.hypot(dx,dy)||1,t=((PB[0]-PA[0])*dx+(PB[1]-PA[1])*dy)/l;
    const np=[PA[0]+dx/l*t,PA[1]+dy/l*t];if(ea)A.Q[A.Q.length-1]=np;else A.Q[0]=np;}});});
  // (12/24 ver2) a d g q: the bowl drawn on the true round through the chart's points (an ellipse), from the start dot all the
  // way round to where it turns up the stem - the chart's hand-set points are not quite round, which showed as a point at the
  // counter's right side
  if(L.ring&&st[0]&&!st[0].dot){const R0=L.ring,Q=st[0].Q;let lo=0;Q.forEach((v,k)=>{if(v[0]<Q[lo][0])lo=k;});let hi=-1;for(let k=lo+1;k<Q.length-1;k++)if(Q[k][0]-Q[lo][0]>200&&Math.abs(Q[k+1][0]-Q[k][0])<1.5){hi=k;break;}
   if(hi>0){const ts=Math.atan2((Q[0][1]-R0.cy)/R0.ry,(Q[0][0]-R0.cx)/R0.rx),te=-2*Math.PI,N=Math.ceil(Math.abs(te-ts)*Math.max(R0.rx,R0.ry)/6),E=[];
    for(let j=0;j<=N;j++){const t=ts+(te-ts)*j/N;E.push([R0.cx+R0.rx*Math.cos(t),R0.cy+R0.ry*Math.sin(t)]);}E[0]=Q[0].slice();E[E.length-1]=[Q[hi][0],Q[hi][1]];
    st[0].Q=E.concat(Q.slice(hi+1));st[0].ringEnd=E.length-1;st[0].ringJ=[Q[hi][0],Q[hi][1]];
    const C=[];for(let j=0;j<=12;j++){const t=ts*j/12;C.push([R0.cx+R0.rx*Math.cos(t),R0.cy+R0.ry*Math.sin(t)]);}C[0]=[Q[hi][0],Q[hi][1]];st[0].ringArc=C;}}   // (the round's own short piece from the stem up to the start dot)   // (where the round meets the stem: the evening-out below stops there, so neither is bent)
  // s: its chart line is drawn narrower than the font's s - stretched to the font's own box (less half the width all round)
  if(BOXFIT.has(c)){const b=bbox(c);st.forEach(s=>{if(s.dot)return;const h=s.w0/2,xs=s.Q.map(v=>v[0]),ys=s.Q.map(v=>v[1]),lx0=Math.min(...xs),lx1=Math.max(...xs),ly0=Math.min(...ys),ly1=Math.max(...ys);
   const tx0=b.x+h,tx1=b.x+b.width-h,ty0=b.y+h,ty1=b.y+b.height-h;s.Q=s.Q.map(v=>[tx0+(v[0]-lx0)*(tx1-tx0)/((lx1-lx0)||1),ty0+(v[1]-ly0)*(ty1-ty0)/((ly1-ly0)||1)]);});}
  // the line each stroke is drawn on: the chart line evened out (its chords and small wobbles would show on a thick stroke's
  // edges); corners (turns of 25 deg or more, and turns straight back) stay sharp, straight runs stay as they are
  st.forEach(s=>{if(s.dot)return;const Q=s.Q,w=s.w0,n=Q.length;if(n<2)return;const cu=[0];for(let k=1;k<n;k++)cu.push(cu[k-1]+Math.hypot(Q[k][0]-Q[k-1][0],Q[k][1]-Q[k-1][1]));
   const pAt=a=>{let k=1;while(k<n-1&&cu[k]<a)k++;const f=Math.max(0,Math.min(1,(a-cu[k-1])/Math.max(1e-6,cu[k]-cu[k-1])));return [Q[k-1][0]+(Q[k][0]-Q[k-1][0])*f,Q[k-1][1]+(Q[k][1]-Q[k-1][1])*f];};
   const brk=[0],bcs=[1];for(let k=1;k<n-1;k++){const A=pAt(Math.max(0,cu[k]-w*.3)),B=pAt(Math.min(cu[n-1],cu[k]+w*.3)),ux=Q[k][0]-A[0],uy=Q[k][1]-A[1],vx=B[0]-Q[k][0],vy=B[1]-Q[k][1],lu=Math.hypot(ux,uy),lv=Math.hypot(vx,vy);
    if(lu<w*.1||lv<w*.1)continue;const cs=(ux*vx+uy*vy)/(lu*lv);if(cs>=.9)continue;
    {const e=Math.max(6,w*.06),A2=pAt(Math.max(0,cu[k]-e)),B2=pAt(Math.min(cu[n-1],cu[k]+e)),px=Q[k][0]-A2[0],py=Q[k][1]-A2[1],qx=B2[0]-Q[k][0],qy=B2[1]-Q[k][1],lp=Math.hypot(px,py),lq=Math.hypot(qx,qy);
     if(lp>1e-6&&lq>1e-6&&(px*qx+py*qy)/(lp*lq)>.97)continue;}   // (a corner turns at the point itself; a curve turns along the way)
    if(cs>.5&&Math.min(cu[k]-cu[k-1],cu[k+1]-cu[k])<w*.6)continue;   // (a mild bend is a corner only between two long straight legs - Y's arm into its stem; S's spine running into its curves is a curve)
    if(brk.length>1&&cu[k]-cu[brk[brk.length-1]]<w*.3){if(cs<bcs[bcs.length-1]){brk[brk.length-1]=k;bcs[bcs.length-1]=cs;}}else{brk.push(k);bcs.push(cs);}}   // (one corner: its sharpest point)
   if(s.ringEnd>0&&s.ringEnd<n-1&&!brk.includes(s.ringEnd)){brk.push(s.ringEnd);brk.sort((x1,x2)=>x1-x2);}
   brk.push(n-1);
   const out=[];
   for(let r=0;r<brk.length-1;r++){const a0=cu[brk[r]],a1=cu[brk[r+1]],m=Math.max(2,Math.ceil((a1-a0)/4)),R=[];
    // (12/24 ver2: the chart's points joined by a smooth curve, not straight chords - the chords' bends showed on the thick
    // stroke's edges near ends and corners, where the evening-out below is held back: a's counter, j's hook)
    const V=Q.slice(brk[r],brk[r+1]+1);
    const sV=(()=>{const A=V[0],B=V[V.length-1],dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1;return Math.max(...V.map(v=>Math.abs((v[0]-A[0])*dy-(v[1]-A[1])*dx)/l))<Math.max(3.5,l*.015);})();   // (straight: its own points on one line - e's bar with its tiny end hook)
    if(V.length<3||sV){for(let j=0;j<=m;j++){const a=a0+(a1-a0)*j/m;R.push({a,p:pAt(a)});}}
    else{const dense=[V[0]];for(let k=0;k<V.length-1;k++){const p1=V[k],p2=V[k+1],p0=k>0?V[k-1]:[2*p1[0]-p2[0],2*p1[1]-p2[1]],p3=k<V.length-2?V[k+2]:[2*p2[0]-p1[0],2*p2[1]-p1[1]];
      const dd=(x,y)=>Math.max(1e-3,Math.sqrt(Math.hypot(y[0]-x[0],y[1]-x[1]))),t1=dd(p0,p1),t2=t1+dd(p1,p2),t3=t2+dd(p2,p3),ns=Math.max(1,Math.ceil(Math.hypot(p2[0]-p1[0],p2[1]-p1[1])/2));
      const Lr=(x,y,ta,tb,t)=>[0,1].map(i=>(tb-t)/(tb-ta)*x[i]+(t-ta)/(tb-ta)*y[i]);
      for(let j=1;j<=ns;j++){if(j===ns){dense.push(p2);break;}const t=t1+(t2-t1)*j/ns,A1=Lr(p0,p1,0,t1,t),A2=Lr(p1,p2,t1,t2,t),A3=Lr(p2,p3,t2,t3,t),B1=Lr(A1,A2,0,t2,t),B2=Lr(A2,A3,t1,t3,t);dense.push(Lr(B1,B2,t1,t2,t));}}
     const dc=[0];for(let k=1;k<dense.length;k++)dc.push(dc[k-1]+Math.hypot(dense[k][0]-dense[k-1][0],dense[k][1]-dense[k-1][1]));const DL=dc[dc.length-1]||1;
     let k2=1;for(let j=0;j<=m;j++){const t=DL*j/m;while(k2<dense.length-1&&dc[k2]<t)k2++;const f=Math.max(0,Math.min(1,(t-dc[k2-1])/Math.max(1e-6,dc[k2]-dc[k2-1])));
      R.push({a:a0+(a1-a0)*j/m,p:[dense[k2-1][0]+(dense[k2][0]-dense[k2-1][0])*f,dense[k2-1][1]+(dense[k2][1]-dense[k2-1][1])*f]});}}
    const A=R[0].p,B=R[R.length-1].p,dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1,straight=sV||Math.max(...R.map(q=>Math.abs((q.p[0]-A[0])*dy-(q.p[1]-A[1])*dx)/l))<Math.max(1.5,l*.01);
    if(RECENTER.has(c)){   // (S e c C j J: the chart line runs off the middle of the font's stroke - moved to it, measured across)
     R.forEach((q,k)=>{const b2=R[Math.max(0,k-2)].p,f2=R[Math.min(R.length-1,k+2)].p;let ux=f2[0]-b2[0],uy=f2[1]-b2[1];const l2=Math.hypot(ux,uy)||1;q.ux=ux/l2;q.uy=uy/l2;q.sh=null;const [x,y]=q.p;
      if(q.a<w*.35||q.a>cu[n-1]-w*.35||!inside(x,y)||st.some(o=>o!==s&&!o.dot&&dClamp(x,y,o.Q)<o.w0*.5+4))return;
      for(let j=1;j<n;j++){if(Math.abs((cu[j]+cu[j-1])/2-q.a)<w*1.6)continue;if(dClamp(x,y,[Q[j-1],Q[j]])<w*.5+4)return;}
      const r1=edge(x,y,-q.uy,q.ux,w*1.2),r2=edge(x,y,q.uy,-q.ux,w*1.2);if(r1<w*.2||r2<w*.2||r1+r2>w*1.6)return;q.sh=Math.max(-w*.3,Math.min(w*.3,(r1-r2)/2));});
     if(r>0)R[0].sh=0;if(r<brk.length-2)R[R.length-1].sh=0;
     const idx=R.map((q,k)=>q.sh===null?-1:k).filter(k=>k>=0);
     R.forEach((q,k)=>{if(q.sh!==null)return;if(!idx.length){q.sh=0;return;}let lo=-1,hi=-1;for(const t of idx){if(t<k)lo=t;else{hi=t;break;}}q.sh=lo<0?R[hi].sh:hi<0?R[lo].sh:R[lo].sh+(R[hi].sh-R[lo].sh)*(k-lo)/(hi-lo);});
     if(straight){const v=R.map(q=>q.sh).sort((x1,x2)=>x1-x2),md=v[v.length>>1];R.forEach(q=>q.sh=md);}
     const g3=w*.3,sh=R.map(q=>{let t=0,s0=0;for(const o of R){const d=o.a-q.a;if(Math.abs(d)>g3*2.5)continue;const g=Math.exp(-d*d/(2*g3*g3));t+=g*o.sh;s0+=g;}return t/s0;});
     R.forEach((q,k)=>{q.p=[q.p[0]-q.uy*sh[k],q.p[1]+q.ux*sh[k]];});}
    const exact=s.ringEnd>0&&brk[r]===0&&brk[r+1]===s.ringEnd;   // (the bowl's round is exact already)
    const sg=w*.2,ease=q=>straight||exact?0:Math.min(1,Math.min(q.a-a0,a1-q.a)/(sg*1.2));   // (near a corner or an end the evened point eases back, so corners and ends stay put)
    // (12/24 ver2) evened without shrinking: twice-smoothed correction (2G - GG) takes out wobbles but keeps the curve's size, so
    // the parts near ends (held back) do not stand out from the rest
    const Gs=arr=>R.map((q,k)=>{let t0=0,t1=0,s0=0;for(let j=0;j<R.length;j++){const d=R[j].a-q.a;if(Math.abs(d)>sg*2.5)continue;const g=Math.exp(-d*d/(2*sg*sg));t0+=g*arr[j][0];t1+=g*arr[j][1];s0+=g;}return [t0/s0,t1/s0];});
    const g1=Gs(R.map(q=>q.p)),g2=Gs(g1);
    R.forEach((q,k)=>{const f=ease(q);if(!f){q.c=q.p;return;}const t=[2*g1[k][0]-g2[k][0],2*g1[k][1]-g2[k][1]];q.c=[q.p[0]+(t[0]-q.p[0])*f,q.p[1]+(t[1]-q.p[1])*f];});
    (r?R.slice(1):R).forEach(q=>out.push(q.c));}
   // a curve tighter than half the stroke width would pinch the inner edge (f's hook): eased until it is not
   {const rid=new Int16Array(out.length);let acc=0;for(let r=0;r<brk.length-1;r++){const m=Math.max(2,Math.ceil((cu[brk[r+1]]-cu[brk[r]])/4));for(let j=acc;j<=acc+m&&j<out.length;j++)rid[j]=r;acc+=m;}
    const isEnd=k=>k<=0||k>=out.length-1||rid[k-1]!==rid[k+1];   // (a corner point or an end: never moved)
    for(let it=0;it<400;it++){let ch=false;for(let k=2;k<out.length-2;k++){if(isEnd(k)||isEnd(k-1)||isEnd(k+1))continue;let cross=false;for(let j=k-1;j<=k+1;j++)if(isEnd(j))cross=true;
     if(cross||rid[k-2]!==rid[k]&&!isEnd(k-2)||rid[k+2]!==rid[k]&&!isEnd(k+2))continue;const A=out[k-2],B=out[k],C=out[k+2];
     const ux=B[0]-A[0],uy=B[1]-A[1],vx=C[0]-B[0],vy=C[1]-B[1],lu=Math.hypot(ux,uy),lv=Math.hypot(vx,vy);if(lu<1e-6||lv<1e-6)continue;
     const ang=Math.acos(Math.max(-1,Math.min(1,(ux*vx+uy*vy)/(lu*lv))));if(ang<1e-3)continue;if((lu+lv)/2/ang<w*.7){out[k]=[(out[k-1][0]+2*out[k][0]+out[k+1][0])/4,(out[k-1][1]+2*out[k][1]+out[k+1][1])/4];ch=true;}}if(!ch)break;}
    // (12/24 ver2) a small zigzag - the turn at one point quite unlike the turns beside it - is evened out
    const turn=k=>{const A=out[k-1],B=out[k],C=out[k+1];return Math.atan2((B[0]-A[0])*(C[1]-B[1])-(B[1]-A[1])*(C[0]-B[0]),(B[0]-A[0])*(C[0]-B[0])+(B[1]-A[1])*(C[1]-B[1]));};
    for(let it=0;it<200;it++){let ch=false;for(let k=2;k<out.length-2;k++){if(isEnd(k)||isEnd(k-1)||isEnd(k+1))continue;const d=turn(k)-(turn(k-1)+turn(k+1))/2;
     if(Math.abs(d)>.012){out[k]=[(out[k-1][0]+2*out[k][0]+out[k+1][0])/4,(out[k-1][1]+2*out[k][1]+out[k+1][1])/4];ch=true;}}if(!ch)break;}}
   // fewer points, same line (within a quarter unit): quick to draw, to lay the guide on and to time
   const keep=new Uint8Array(out.length);keep[0]=keep[out.length-1]=1;
   const dp=(i,j)=>{if(j<=i+1)return;const A=out[i],B=out[j],dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy);let m=-1,md=0;
    for(let k=i+1;k<j;k++){const d=l>1e-6?Math.abs((out[k][0]-A[0])*dy-(out[k][1]-A[1])*dx)/l:Math.hypot(out[k][0]-A[0],out[k][1]-A[1]);if(d>md){md=d;m=k;}}
    if(md>.25){keep[m]=1;dp(i,m);dp(m,j);}};
   dp(0,out.length-1);s.Q=out.filter((v,k)=>keep[k]);});
  st.forEach(s=>{if(s.dot)return;const cu=[0];for(let k=1;k<s.Q.length;k++)cu.push(cu[k-1]+Math.hypot(s.Q[k][0]-s.Q[k-1][0],s.Q[k][1]-s.Q[k-1][1]));s.cum=cu;s.L=cu[cu.length-1]||1;});
  const at=(s,a)=>{const Q=s.Q,cu=s.cum;let k=1;while(k<Q.length-1&&cu[k]<a)k++;const f=Math.max(0,Math.min(1,(a-cu[k-1])/Math.max(1e-6,cu[k]-cu[k-1])));
   const dx=Q[k][0]-Q[k-1][0],dy=Q[k][1]-Q[k-1][1],l=Math.hypot(dx,dy)||1;return [Q[k-1][0]+dx*f,Q[k-1][1]+dy*f,dx/l,dy/l];};
  // corners (sharp turns, also a turn straight back): a stroke's parts may have their own width
  st.forEach(s=>{if(s.dot)return;const w=s.w0,cn=[];
   for(let k=1;k<s.Q.length-1;k++){const a=at(s,Math.max(0,s.cum[k]-w*.3)),b=at(s,Math.min(s.L,s.cum[k]+w*.3)),q=s.Q[k],ux=q[0]-a[0],uy=q[1]-a[1],vx=b[0]-q[0],vy=b[1]-q[1],lu=Math.hypot(ux,uy),lv=Math.hypot(vx,vy);
    if(lu<w*.15||lv<w*.15)continue;const cs=(ux*vx+uy*vy)/(lu*lv);if(cs<.55&&(!cn.length||s.cum[k]-cn[cn.length-1].a>w*.5))cn.push({a:s.cum[k],k,cs});else if(cs<.55&&cs<cn[cn.length-1].cs)cn[cn.length-1]={a:s.cum[k],k,cs};}
   s.cn=cn;});
  // width samples: away from the ends, corners, other strokes and the stroke's own other parts (joins and retraces)
  st.forEach((s,i)=>{if(s.dot)return;const w=s.w0,samp=[];
   for(let a=w*.3;a<=s.L-w*.3;a+=Math.max(6,w*.1)){if(s.cn.some(c=>Math.abs(c.a-a)<w*.8))continue;const [x,y,ux,uy]=at(s,a);if(!inside(x,y))continue;
    if(st.some((o,j)=>j!==i&&!o.dot&&dClamp(x,y,o.Q)<o.w0*.5+4))continue;
    {let bad=false;for(let k=1;k<s.Q.length&&!bad;k++){if(Math.abs((s.cum[k]+s.cum[k-1])/2-a)<w*1.6)continue;const A=s.Q[k-1],B=s.Q[k];if(dClamp(x,y,[A,B])<w*.5+4){const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1;if((dx*ux+dy*uy)/l>-.9)bad=true;}}if(bad)continue;}   // (a retraced stem is measured too)
    const r1=edge(x,y,-uy,ux,w*1.2),r2=edge(x,y,uy,-ux,w*1.2);if(r1<w*.2||r2<w*.2||r1+r2>w*1.6)continue;samp.push({a,t:r1+r2});}
   // parts between corners: each its own width when it differs clearly (e: the bar is thinner than the bowl)
   const cuts=[0,...s.cn.map(c=>c.a),s.L],med=v=>{const q=v.slice().sort((p,r)=>p-r);return q[Math.floor(q.length/2)];};
   const all=samp.map(v=>v.t),wAll=all.length>=2?med(all):w;
   let secs=[];for(let k=0;k<cuts.length-1;k++){const v=samp.filter(o=>o.a>=cuts[k]&&o.a<=cuts[k+1]).map(o=>o.t);secs.push({a:cuts[k],b:cuts[k+1],w:v.length>=3?med(v):wAll});}
   secs=secs.reduce((o,q)=>{const l=o[o.length-1];if(l&&Math.abs(l.w-q.w)<Math.max(l.w,q.w)*.1){l.w=(l.w*(l.b-l.a)+q.w*(q.b-q.a))/((l.b-l.a)+(q.b-q.a)||1);l.b=q.b;}else o.push({...q});return o;},[]);
   secs.forEach(q=>{const pts=[at(s,q.a).slice(0,2)];s.Q.forEach((v,k)=>{if(s.cum[k]>q.a+.01&&s.cum[k]<q.b-.01)pts.push(v);});pts.push(at(s,q.b).slice(0,2));q.pts=pts;});
   s.secs=secs;s.w=Math.min(...secs.map(q=>q.w));});
  // (12/24 ver2) one width for the letter's strokes (bars as thick as stems: no bumps where they meet); a stroke whose parts
  // differ (e's bar and bowl) keeps its own
  {const one=st.filter(s=>!s.dot&&s.secs.length===1);if(one.length>1){const main=one.reduce((x1,x2)=>x2.L>x1.L?x2:x1),m=main.secs[0].w;
    one.forEach(s=>{const w2=s.shared?m:Math.min(m,s.secs[0].w);s.secs[0].w=w2;s.w=w2;});}}   // (strokes meeting at a corner - E's top and foot, D P R B bowls - as thick as the stem; the rest - f t bars - as measured, never thicker)
  // dots: the font's own size
  st.forEach(s=>{if(!s.dot)return;const r=[];for(let k=0;k<16;k++){const t=k*Math.PI/8;r.push(edge(s.dot[0],s.dot[1],Math.cos(t),Math.sin(t),200));}r.sort((p,q)=>p-q);s.r=r[8]||45;});
  // a start inside a part that is written later (not at its end): flat start
  st.forEach((s,i)=>{if(s.dot)return;const w0=s.secs[0].w,[x,y,ux,uy]=at(s,0);
   const later=[];st.forEach((o,j)=>{if(o.dot||j<i)return;if(j>i){if(Math.hypot(o.Q[0][0]-x,o.Q[0][1]-y)>w0*.6)later.push({Q:o.Q,w:o.w});}else{const a0=w0*1.5;if(o.L>a0){const q=[at(o,a0).slice(0,2)];o.Q.forEach((v,k)=>{if(o.cum[k]>a0)q.push(v);});later.push({Q:q,w:o.w});}}});
   const inner=(px,py,Q,w)=>{for(let k=1;k<Q.length;k++){const a=Q[k-1],b=Q[k],dx=b[0]-a[0],dy=b[1]-a[1],l2=dx*dx+dy*dy||1,t=((px-a[0])*dx+(py-a[1])*dy)/l2;if(t<0||t>1)continue;
     if(Math.hypot(a[0]+dx*t-px,a[1]+dy*t-py)<w/2-2)return true;}return false;};
   let n=0;for(const ang of [0,.9,-.9]){const c=Math.cos(ang),sn=Math.sin(ang),bx=-(ux*c-uy*sn),by=-(ux*sn+uy*c),px=x+bx*w0*.45,py=y+by*w0*.45;if(later.some(o=>inner(px,py,o.Q,o.w)))n++;}
   s.flat=n>=2&&!'TJIe'.includes(c);});   // (12/24 user picture: T J I - the stem's paint is round from the very start, so the bar around the start dot is painted too)
  st.forEach(s=>{if(s.dot||!s.ringArc)return;s.ringA=0;let bd=1e9;for(let k=0;k<s.Q.length;k++){const d=Math.hypot(s.Q[k][0]-s.ringJ[0],s.Q[k][1]-s.ringJ[1]);if(d<bd){bd=d;s.ringA=s.cum[k];}}});
  // free ends fitted to the font: the round end reaches just as far as the letter's own end (e's tail keeps its gap, f t bars
  // their length, S c s J ends their place); an end running on into another part is left as it is
  st.forEach(s=>{if(s.dot)return;
   const fit=(end)=>{const q=end?s.secs[s.secs.length-1]:s.secs[0],w=q.w,a0=end?s.L:0,sg=end?1:-1;
    let a=a0,[x,y]=at(s,a);
    {const [ex,ey]=at(s,a0);if(st.some(o=>o!==s&&!o.dot&&(Math.hypot(o.Q[0][0]-ex,o.Q[0][1]-ey)<w*.3||Math.hypot(o.Q[o.Q.length-1][0]-ex,o.Q[o.Q.length-1][1]-ey)<w*.3)))return 0;}   // (12/24 ver2: a corner two strokes share - E D P R B F tops - keeps both ends together)
    for(let k=0;k<40&&!inside(x,y)&&Math.abs(a-a0)<w;k++){a-=sg*2;[x,y]=at(s,a);}if(!inside(x,y))return 0;
    {const host=st.find(o=>o!==s&&!o.dot&&dClamp(x,y,o.Q)<o.w0*.5);if(host){const ow=Math.min(...host.secs.map(q2=>q2.w));return s.shared?0:-Math.max(0,(w-ow)/2);}}   // (12/24 ver2: an end inside a thinner stroke - T's stem in its bar - goes back so its round end stays inside)
    if(dClamp(x,y,s.Q,end?-1:a0+w*1.5,end?a0-w*1.5:1e9,s.cum)<w*.5)return 0;   // (ends inside another part: y's short stroke stops at the long one)
    const b=at(s,Math.max(0,Math.min(s.L,a-sg*w*.3))),ux=x-b[0],uy=y-b[1],l=Math.hypot(ux,uy)||1,r=edge(x,y,ux/l,uy/l,w*1.2);
    if(r>=w*1.19)return 0;
    for(let t=4;t<r;t+=4){const px=x+ux/l*t,py=y+uy/l*t;if(st.some(o=>o!==s&&!o.dot&&dClamp(px,py,o.Q)<o.w0*.5)||dClamp(px,py,s.Q,end?-1:a0+w*1.5,end?a0-w*1.5:1e9,s.cum)<w*.5)return 0;}   // (the way to the edge runs through another part: b's bowl end at the stem)
    return (a-a0)*sg+(r-w/2);};   // (+: carried on, -: cut back)
   s.e1=fit(true);s.e0=s.flat||c==='e'?0:fit(false);
   const S=s.secs;S[0].a=Math.min(S[0].b-1,-s.e0);S[S.length-1].b=Math.max(S[S.length-1].a+1,s.L+s.e1);
   // where the width changes at a corner, the wider part's round end is moved back by half the difference, so it meets the
   // thinner part's edge instead of bulging past it (e: the bar's end and the bowl)
   for(let k=1;k<S.length;k++){const A=S[k-1],B=S[k],d=Math.abs(A.w-B.w)/2;if(d<1)continue;if(B.w>A.w){B.a=Math.min(B.b-1,B.a+d);A.extE=d;}else{A.b=Math.max(A.a+1,A.b-d);B.extS=d;}}   // (12/24 ver2: and the thinner part runs on straight by as much, so its round end is flush with the wider part's outer side - e's bar end)
   S.forEach(q=>{const pts=[];if(q.a<0){const p=at(s,0);pts.push([p[0]-p[2]*(-q.a),p[1]-p[3]*(-q.a)],p.slice(0,2));}else pts.push(at(s,q.a).slice(0,2));
    s.Q.forEach((v,k)=>{if(s.cum[k]>Math.max(0,q.a)+.01&&s.cum[k]<Math.min(s.L,q.b)-.01)pts.push(v);});
    if(q.b>s.L){const p=at(s,s.L);pts.push(p.slice(0,2),[p[0]+p[2]*(q.b-s.L),p[1]+p[3]*(q.b-s.L)]);}else pts.push(at(s,q.b).slice(0,2));
    // (the direction taken from a point well back along the part, not from a tiny hook at its very end)
    const back=(arr,fromEnd)=>{const P0=fromEnd?arr[arr.length-1]:arr[0];for(let j=1;j<arr.length;j++){const v=fromEnd?arr[arr.length-1-j]:arr[j];if(Math.hypot(v[0]-P0[0],v[1]-P0[1])>=Math.max(12,q.w*.3))return v;}return fromEnd?arr[0]:arr[arr.length-1];};
    const run=(P0,P1,d)=>{const dx=P0[0]-P1[0],dy=P0[1]-P1[1],l=Math.hypot(dx,dy)||1;return [P0[0]+dx/l*d,P0[1]+dy/l*d];};
    if(q.extE&&pts.length>1){while(pts.length>2&&Math.hypot(pts[pts.length-1][0]-pts[pts.length-2][0],pts[pts.length-1][1]-pts[pts.length-2][1])<6)pts.pop();   // (the tiny end hook dropped)
     {const A0=pts[0],B1=pts[1],lx=B1[0]-A0[0],ly=B1[1]-A0[1],ll=Math.hypot(lx,ly)||1;while(pts.length>2&&Math.abs((pts[pts.length-1][0]-A0[0])*ly-(pts[pts.length-1][1]-A0[1])*lx)/ll>1.5)pts.pop();}   // (and any end point off the part's own straight line)
     const B0=back(pts,true),E=pts[pts.length-1];pts.push(run(E,B0,q.extE));}
    if(q.extS&&pts.length>1){const B0=back(pts,false),E=pts[0];pts.unshift(run(E,B0,q.extS));}q.pts=pts;});
   // (12/24 ver2) the wider part's round start sits at least half the width difference from the thinner part's line, measured
   // across that line (e: the corner point lies a little below the bar, so the bowl's start goes back a little further)
   for(let k=1;k<S.length;k++){const A=S[k-1],B=S[k];if(!(B.w>A.w+1)||A.pts.length<2)continue;const d=(B.w-A.w)/2,E=A.pts[A.pts.length-1],P0=A.pts[0],dx=E[0]-P0[0],dy=E[1]-P0[1],l=Math.hypot(dx,dy)||1;
    const off=pt=>Math.abs((pt[0]-P0[0])*dy-(pt[1]-P0[1])*dx)/l;let moved=false;while(B.a<B.b-2&&off(at(s,B.a))<d){B.a+=1;moved=true;}
    if(moved){const p0=at(s,B.a).slice(0,2),rest=B.pts.filter((v,j)=>j>0&&s.Q.indexOf(v)>=0&&s.cum[s.Q.indexOf(v)]>B.a);B.pts=[p0,...rest,B.pts[B.pts.length-1]].filter((v,j,arr)=>j===0||v!==arr[j-1]);}}
   // (12/24 ver2) and the thinner part's straight run-on reaches the wider part's outer side exactly (measured from where that
   // part now starts, not from the corner point)
   for(let k=1;k<S.length;k++){const A=S[k-1],B=S[k];if(!A.extE||A.pts.length<3)continue;const E=A.pts[A.pts.length-2],X=A.pts[A.pts.length-1],ux=X[0]-E[0],uy=X[1]-E[1],l=Math.hypot(ux,uy)||1;
    const d=((B.pts[0][0]-E[0])*ux+(B.pts[0][1]-E[1])*uy)/l+B.w/2-A.w/2;if(d>0&&d<A.w)A.pts[A.pts.length-1]=[E[0]+ux/l*d,E[1]+uy/l*d];}});
  // (12/24 user picture) e: the bar's round end sits inside the bowl's round start, both touching the bar's lower edge at the same
  // place - the outer corner is one round line, without the bar's end showing as a bump beside the bowl
  if(c==='e'&&st[0].secs.length>1){const A=st[0].secs[0],B=st[0].secs[1],x1=B.pts[0][0],y0=A.pts[0][1];
   B.pts[0]=[x1,y0+A.w/2-B.w/2];while(B.pts.length>2&&B.pts[1][1]>B.pts[0][1]-1)B.pts.splice(1,1);
   A.pts=[A.pts[0],[x1,y0]];st.corner={x:x1,y:y0};st[0].corner=1;}
  // (12/24 user) m: where the pen turns straight back at a stem's foot the browser leaves a hair line across the one path; a
  // short piece of the same stem laid over it (just inside the edge) closes it
  if(c==='m')st.forEach(s=>{s.backs=[];for(let k=1;k<s.Q.length-1;k++){const [x,y]=s.Q[k],p=s.Q[k-1],n=s.Q[k+1],ax=p[0]-x,ay=p[1]-y,bx=n[0]-x,by=n[1]-y,l=Math.hypot(ax,ay),m=Math.hypot(bx,by);
   if(l>1&&m>1&&(ax*bx+ay*by)/(l*m)>.99)s.backs.push({a:s.cum[k],pts:[[x+ax/l*30,y+ay/l*30],[x,y]]});}});
  // (12/24 user) R: the same kind of line where the bar turns down into the leg - the leg's first bit laid over it
  if(c==='R')st.forEach(s=>{if(s.dot)return;s.backs=[];for(let k=1;k<s.Q.length-1;k++){const [x,y]=s.Q[k],p=s.Q[k-1],n=s.Q[k+1],ax=x-p[0],ay=y-p[1],bx=n[0]-x,by=n[1]-y,l=Math.hypot(ax,ay),m=Math.hypot(bx,by),d=(ax*bx+ay*by)/(l*m||1);
   if(l>1&&m>40&&d<.8&&d>-.9)s.backs.push({a:s.cum[k]+40,pts:[[x,y],[x+bx/m*40,y+by/m*40]]});}});
  return geoCache[c]=st;
 }
 const dOfQ=Q=>Q.map((q,k)=>`${k?'L':'M'}${q[0].toFixed(2)} ${q[1].toFixed(2)}`).join('');
 // the same shapes for the gray letter and for the paint (+pad: covers the gray's soft edge): each part of a stroke a line with
 // round ends and round joins (no corner pieces: two parts meeting at a corner overlap there)
 function strokeShapes(parent,geo,pad){
  return geo.map(s=>{const g=add('g',{},parent);
   if(s.dot){const c=add('circle',{cx:s.dot[0],cy:s.dot[1],r:(s.r+pad).toFixed(2),style:'stroke:none'},g);return {g,dot:c};}
   const secs=s.secs.map(q=>{const p=add('path',{d:dOfQ(q.pts),style:`fill:none;stroke-width:${(q.w+pad*2).toFixed(2)};stroke-linecap:round;stroke-linejoin:round`},g);return {p,a:q.a,len:p.getTotalLength(),r:q.w/2+pad};});
   const ca=s.ringArc?add('path',{d:dOfQ(s.ringArc),style:`fill:none;stroke-width:${(s.secs[0].w+pad*2).toFixed(2)};stroke-linecap:round;stroke-linejoin:round`},g):null;
   const backs=(s.backs||[]).map(v=>({a:v.a,p:add('path',{d:dOfQ(v.pts),style:`fill:none;stroke-width:${(s.secs[0].w+pad*2-2).toFixed(2)};stroke-linecap:round`},g)}));
   return {g,secs,backs,L:s.L,flat:s.flat,ca,caA:s.ringA||0,caR:s.secs[0].w/2};});
 }
 // the paint: the pen's round tip reaches just to the progress point (nothing ahead of it, no spikes where the line turns);
 // a stroke starting on a part written later grows from its start line (nothing behind the start); a finished stroke is whole
 function makeStrokePainter(inkGroup,geo,tr,inkId){
  const root=add('g',{transform:tr,class:'ink-strokes'},inkGroup),parts=strokeShapes(root,geo,.5/K);
  const show=(e,on)=>{if(e)e.style.display=on?'':'none';};
  // (12/24) a part wider than the one before it (e: the bowl after the bar) grows out of that one's round end, instead of
  // appearing at once as a big ball: it starts as wide as fits inside and reaches its own width GROW units on
  const GROW=80;parts.forEach((pt,i)=>{if(!pt.secs)return;for(let k=1;k<pt.secs.length;k++){const A=pt.secs[k-1],B=pt.secs[k];if(B.r<=A.r+1)continue;const Q=geo[i].secs[k-1].pts,q0=geo[i].secs[k].pts[0],a0=Q[0],a1=Q[Q.length-1],dx=a1[0]-a0[0],dy=a1[1]-a0[1],l=Math.hypot(dx,dy)||1;
   B.from=A.a+A.len+A.r;B.rs=Math.max(4,A.r-Math.abs((q0[0]-a0[0])*dy-(q0[1]-a0[1])*dx)/l);}});
  parts.forEach(pt=>{pt.g.querySelectorAll('*').forEach(e=>show(e,false));if(pt.secs&&pt.flat){pt.c0=add('circle',{style:'stroke:none;display:none'},pt.g);}});
  // 12/24 e (user picture): at the corner the paint is the gray's own shape - it fills out to the outer round, its top level with
  // the bar, and then rises to the bowl's full round tip (no small ball growing there with gray left beside it)
  let ball=null,cut=null;if(geo.corner){const id=inkId+'-corner',cp=add('clipPath',{id},parts[0].g);cut=add('rect',{x:-2000,width:6000,height:4000},cp);ball=add('circle',{cx:geo.corner.x,style:'stroke:none;display:none','clip-path':`url(#${id})`},parts[0].g);}
  let last='',order='';
  return {ensure(){return this;},parts,draw(prog,done){const key=prog.map(v=>(v||0).toFixed(4)).join()+'|'+done.map(Number).join('');if(key===last)return;last=key;
   parts.forEach((pt,i)=>{const p=prog[i]||0,col=done[i]?'url(#magic-ink-deep)':`url(#${inkId})`;
    if(pt.dot){show(pt.dot,p>0);pt.dot.style.fill=col;return;}
    const full=p>=.9999,a=p*pt.L;
    pt.secs.forEach((q,k)=>{const e=q.p;e.style.stroke=col;
     if(q.from!=null&&ball){const x=a-q.from,A=pt.secs[k-1],dr=q.r-A.r,x2=q.a+q.r-q.from,on=!full&&p>0&&x>0&&x<x2;show(ball,on);
      if(on){const d=Math.min(x,dr),up=x<dr?0:2*dr*(x-dr)/(x2-dr);ball.setAttribute('cy',(geo.corner.y-d).toFixed(2));ball.setAttribute('r',(A.r+d).toFixed(2));cut.setAttribute('y',(geo.corner.y-A.r-up).toFixed(2));ball.style.fill=col;}
      if(!full&&x<x2){show(e,false);return;}}
     else if(q.from!=null){const x=a-q.from,t=full?1:x/GROW;e.style.strokeWidth=(2*(t<1?q.rs+(q.r-q.rs)*Math.max(0,t):q.r)).toFixed(2);
      if(t<1){if(p<=0||x<=0){show(e,false);return;}show(e,true);e.style.strokeDasharray=`${Math.max(.01,(q.from+GROW-q.a-q.r)*t).toFixed(2)} 100000`;e.style.strokeDashoffset='0';return;}}
     if(full){show(e,true);e.style.strokeDasharray='none';e.style.strokeDashoffset='0';return;}
     const rev=a-q.a;
     if(k===0&&pt.flat){const D=Math.min(q.len-q.r,rev-2*q.r);
      if(p>0&&D>=0){show(e,true);e.style.strokeDasharray=`${D.toFixed(2)} 100000`;e.style.strokeDashoffset=(-q.r).toFixed(2);}else show(e,false);
      const c=pt.c0;if(p>0&&rev>0&&rev<2*q.r){const m=e.getPointAtLength(Math.min(q.len,rev/2));c.setAttribute('cx',m.x.toFixed(2));c.setAttribute('cy',m.y.toFixed(2));c.setAttribute('r',(rev/2).toFixed(2));c.style.fill=col;show(c,true);}else show(c,false);
      return;}
     const D=Math.min(q.len,rev-q.r);
     if(p<=0||rev<=0||(k>0&&D<0)){show(e,false);return;}
     show(e,true);e.style.strokeDasharray=`${Math.max(.01,D).toFixed(2)} 100000`;e.style.strokeDashoffset='0';});
    pt.backs.forEach(v=>{show(v.p,full||(p>0&&a-pt.secs[0].a-pt.secs[0].r>=v.a));v.p.style.stroke=col;});
    if(pt.c0&&full)show(pt.c0,false);if(pt.ca){show(pt.ca,full||(p>0&&a>pt.caA+pt.caR));pt.ca.style.stroke=col;}});
   // finished strokes on top: where a later stroke crosses one already done, the done one keeps its deep colour
   const o=done.map(Number).join('');if(o!==order){order=o;parts.forEach((pt,i)=>{if(!done[i])root.appendChild(pt.g);});parts.forEach((pt,i)=>{if(done[i])root.appendChild(pt.g);});}}};
 }
 // 12/24 while tracing: where the paint's tip is for a finger at `best` (0..1 of the guide line). The paint is a round brush
 // centred on the finger; at a corner it stops as that leg's own clean round end (no bump into the next leg) and moves on
 // slowly at first. The guide's corners and the drawn stroke's corners are matched one to one, so the end is never short (q).
 function brushOf(s){const L=s.L,len=q=>{let t=0;for(let k=1;k<q.pts.length;k++)t+=Math.hypot(q.pts[k][0]-q.pts[k-1][0],q.pts[k][1]-q.pts[k-1][1]);return t;};
  const rAt=a=>{const q=s.secs.find(v=>a<=v.b)||s.secs[s.secs.length-1];return q.w/2;},EASE=95;
  return (best,turns)=>{const same=turns.length===s.cn.length,C=turns.map((t,k)=>same?s.cn[k].a:t.f*L);
   const xs=[0,...turns.map(t=>t.f),1],ys=[0,...C,L];let k=1;while(k<xs.length-1&&best>xs[k])k++;const a=ys[k-1]+(ys[k]-ys[k-1])*(best-xs[k-1])/Math.max(1e-6,xs[k]-xs[k-1]);
   let tip=a+rAt(a);
   turns.forEach((t,j)=>{const c=C[j],n=s.secs.findIndex((q,m)=>m>0&&Math.abs(q.a-c)<q.w*.4),A=n>0?s.secs[n-1]:null,hold=A?A.a+len(A)+A.w/2+.5/K+(s.corner?(s.secs[n].w-A.w)/2:0):c+rAt(c)+.5/K;
    if(best>=t.f-t.near&&best<t.f)tip=Math.max(tip,hold);
    else if(best>=t.f&&a-c<EASE){const x=(a-c)/EASE,e=hold+(c+EASE+rAt(c+EASE)-hold)*x*x;const next=turns[j+1];tip=next&&best>=next.f-next.near?tip:e;}});
   return Math.max(0,Math.min(.999,tip/L));};}
 let clipN=0;const painterCache=new Map();
 const SMOOTH12=new Set(['e','a','b','d','g','k','o','p','q','s','u','x','z','O','Y']);   // letters the user named on 12/23 for the smoother paint rules
 drawLetter=function(char,lower){
  const before=group.children.length;let inkGroup=null;curChar=char;
  const L=P[char],PL=pairLayout(char),x0=lower?PL.xl:PL.xu;
  const tx=(x,y)=>[x0+x*K,BASE+y*K];
  const defs=svg.querySelector('defs');
  const id='poly-clip-'+(lower?'l':'u')+'-'+(++clipN);
  defs.querySelectorAll(`[id^="poly-clip-${lower?'l':'u'}-"]`).forEach(e=>e.remove());   // old clip + stroke masks of this case
  const clip=add('clipPath',{id},defs);
  const tr=`translate(${x0} ${BASE}) scale(${K})`;
  add('path',{d:L.d,transform:tr},clip);
  // the letter shape (class "track" keeps the demo hotspots measuring it)
  add('path',{class:'track poly-glyph',d:L.d,transform:tr,style:'fill:url(#track-surface);stroke:none'+(SMODE?';opacity:0':'')});   // (stroke letters: kept only for measuring)
  const geo=SMODE?strokeGeo(char):null,inkId=id+'-ink';
  const data=L.st.map((s,i)=>{
   if(s.dot){const [x,y]=tx(s.dot[0],s.dot[1]);return {dot:true,pts:[[x,y]],d:`M${x} ${y}v.1`,w:76};}
   const pts=s.p.trim().split(/\s+/).map(q=>tx(...q.split(',').map(Number)));   // (guide and timing on the chart line; the gray and the paint on its evened copy, by the same fraction)
   return {dot:false,pts,d:pts.map((p,i)=>`${i?'L':'M'}${p[0]} ${p[1]}`).join(' '),w:s.w*K*1.35};
  });
  // stroke letters: the gray letter drawn from the stroke lines (letter units, the gray's own gradient)
  if(SMODE){add('linearGradient',{id:inkId,gradientUnits:'userSpaceOnUse',x1:((120-x0)/K).toFixed(2),y1:((100-BASE)/K).toFixed(2),x2:((1080-x0)/K).toFixed(2),y2:((620-BASE)/K).toFixed(2)},defs).innerHTML='<stop stop-color="#6cacf4"/><stop offset=".55" stop-color="#4e94eb"/><stop offset="1" stop-color="#377bd2"/>';
   const gg=add('g',{transform:tr,class:'poly-gray',style:'fill:url(#track-surface);stroke:url(#track-surface)'});strokeShapes(gg,geo,0);}
  const chart=CHART_STYLE.has(char);   // 12/21: reference-chart look (yellow start dot, number on the stroke, bold dashes, arrow head at the end)
  if(!chart)data.filter(s=>!s.dot).forEach(s=>add('path',{class:'guide',d:s.d}));
  // 12/22 (user rule, always): the paint is a stroke along the same centre line as the guide, filled in path order with the
  // progress, as wide as the letter's stroke (+2px against anti-aliasing seams) and clipped to the letter outline, so it never
  // runs ahead into a part not yet reached and the round caps never stick out of the letter. Each free end of a stroke is
  // carried out along its direction until the round cap meets the letter's end (C, S, e ... ends are filled, no gap).
  const glyphEl=[...group.querySelectorAll('.poly-glyph')].pop(),gpt=svg.createSVGPoint();
  const inGlyph=(x,y)=>{gpt.x=(x-x0)/K;gpt.y=(y-BASE)/K;return glyphEl.isPointInFill(gpt);};
  const reach=(x,y,ux,uy,max)=>{let d=0;while(d<max&&inGlyph(x+ux*(d+2),y+uy*(d+2)))d+=2;return d;};
  // 12/23 paint (user: "the blue must follow the gray exactly"): the gray letter is shared out, pixel by pixel, to the point of
  // the stroke lines (the same lines that time the demo and the tracing) it belongs to, and a pixel turns blue when its stroke's
  // progress reaches that point. So the blue always has the gray letter's own shape, never shows ahead of the progress (the
  // front is cut straight across the line), and leaves no gap when the letter is done; the outline edge is the vector letter
  // shape (clip), so it stays smooth. Sharing out: a pixel inside a stroke's band (half its width from the line) belongs to the
  // part written FIRST there (a later stroke starting on, crossing or running into an earlier one - M N A tops, E F t bars,
  // x, Y - and a stroke going back over itself - b d h m n p stems); otherwise, and between the legs of one corner, to the
  // nearest point (corner tips, round ends, fillets).
  const fontBox=d=>{const tk=d.match(/[MLHVZmlhvz]|-?\d*\.?\d+/g)||[];let cmd='M',x=0,y=0,k=0,a=1e9,b=1e9,c=-1e9,e=-1e9;
   while(k<tk.length){const t=tk[k];if(/[A-Za-z]/.test(t)){cmd=t.toUpperCase();k++;continue;}
    if(cmd==='H'){x=+t;k++;}else if(cmd==='V'){y=+t;k++;}else if(cmd==='Z'){k++;continue;}else{x=+t;y=+tk[k+1];k+=2;}
    a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);e=Math.max(e,y);}return [a,b,c,e];};
  const makePainter=()=>{let built=null;const build=()=>{
   const ctm=svg.getScreenCTM(),sc=Math.max(1.5,Math.min(3,((ctm&&ctm.a>0)?ctm.a:1)*(window.devicePixelRatio||1)));
   const key=[char,lower?1:0,x0.toFixed(1),sc.toFixed(2)].join('|');
   let pre=painterCache.get(key);
   if(!pre){
    const fb=fontBox(L.d),pad=4,bx0=Math.floor(x0+fb[0]*K)-pad,by0=Math.floor(BASE+fb[1]*K)-pad,gw=Math.ceil((fb[2]-fb[0])*K)+pad*2,gh=Math.ceil((fb[3]-fb[1])*K)+pad*2;
    // the stroke lines as short segments (board px): start, end, stroke, arc length at the start, length, stroke width, weak
    // (12/23) - plus each free end carried on to the letter's edge when it is close (I: the stem fills square up through the
    // bars, stem feet, bar ends), and the short lead-in of a d g q (from the dot on the stem to the bowl) marked weak: it never
    // takes a place another line reaches, so the stem is not painted before the pen goes down it
    // 12/23 (user list e a b d g k o p q s u x z O Y): the paint starts at the dot and follows the gray from there - a stroke's
    // round start/end is not taken where another part reaches (O o: nothing behind the dot; Y: the arm ends square at the stem),
    // the lead-in of a d g q paints (a: from the dot up the stem), no start carried past the dot into another part (e), bands
    // measured lower and to half a pixel, not across a corner (k p e: no bump at the joins), a stem foot or the stem beside a
    // bowl timed by the nearest point of the bowl/curve already written (u d a g q: one straight front, no wedge or steps), a
    // corner shared by its two legs only as far as its tip reaches (e: the bar's start is not a leg of its far end)
    const SM=SMOOTH12.has(char);
    const Ls=[],SG=[],CN=[],LA=[],LEAD=[];
    const leadN=(START_FIX[char]||'').trim()?START_FIX[char].trim().split(/\s+/).length:0;
    data.forEach((s,i)=>{const W=s.dot?s.w/2:s.w/1.35;
     if(s.dot){Ls[i]=0;SG.push([s.pts[0][0],s.pts[0][1],s.pts[0][0],s.pts[0][1],i,0,0,W,0]);return;}
     const P=s.pts,cum=[0];for(let k=1;k<P.length;k++)cum.push(cum[k-1]+Math.hypot(P[k][0]-P[k-1][0],P[k][1]-P[k-1][1]));const L0=cum[cum.length-1]||1;Ls[i]=L0;
     const leadArc=i===0&&leadN?cum[Math.min(leadN,P.length-1)]:0;LA[i]=SM?0:leadArc;LEAD[i]=leadArc;
     for(let k=1;k<P.length;k++){const l=cum[k]-cum[k-1];if(l<=0||(SM&&l<2.5&&k>1&&k<P.length-1))continue;const n=Math.ceil(l/24);   // (SM: no 1-px hook - e's bar end - taking the corner as a line gone back over)
      for(let j=0;j<n;j++){const u0=j/n,u1=(j+1)/n;SG.push([P[k-1][0]+(P[k][0]-P[k-1][0])*u0,P[k-1][1]+(P[k][1]-P[k-1][1])*u0,P[k-1][0]+(P[k][0]-P[k-1][0])*u1,P[k-1][1]+(P[k][1]-P[k-1][1])*u1,i,cum[k-1]+l*u0,l/n,W,!SM&&cum[k-1]+l*u1<=leadArc+.01?1:0]);}}
     // corners of the line (sharp turns): their two legs share the corner by nearness
     const at=a=>{let k=1;while(k<P.length-1&&cum[k]<a)k++;const f=(a-cum[k-1])/Math.max(1e-6,cum[k]-cum[k-1]);return [P[k-1][0]+(P[k][0]-P[k-1][0])*f,P[k-1][1]+(P[k][1]-P[k-1][1])*f];};
     let last=null;for(let k=1;k<P.length-1;k++){const a=at(Math.max(0,cum[k]-W*.4)),b=at(Math.min(L0,cum[k]+W*.4)),q=P[k],ux=q[0]-a[0],uy=q[1]-a[1],vx=b[0]-q[0],vy=b[1]-q[1],lu=Math.hypot(ux,uy),lv=Math.hypot(vx,vy);
      if(lu<W*.2||lv<W*.2)continue;const cs=(ux*vx+uy*vy)/(lu*lv);if(cs<.45&&cs>-.97){/* (not a turn straight back: that is the same line gone over again) */if(last&&cum[k]-last.arc<W*.6){if(cs<last.cs)Object.assign(last,{arc:cum[k],x:q[0],y:q[1],cs});}else{last={i,arc:cum[k],x:q[0],y:q[1],cs,W};CN.push(last);}}}
     // free ends carried to the edge (not a closed loop, not the lead-in start)
     const closed=Math.hypot(P[0][0]-P[P.length-1][0],P[0][1]-P[P.length-1][1])<W*.8;
     const ext=(q,o,dirSign,arc0)=>{const l=Math.hypot(q[0]-o[0],q[1]-o[1])||1,ux=(q[0]-o[0])/l,uy=(q[1]-o[1])/l;if(!inGlyph(q[0],q[1]))return;const r=reach(q[0],q[1],ux,uy,W*1.2);
      // (not into the middle of a stroke written later running the same way: y's short arm stops at the long stroke; crossing a bar
      // square - I - or where a later stroke just starts - M's top - is fine)
      const into=e=>data.some((o,j)=>{if(j<=i||o.dot)return false;const Q=o.pts;let bd=1e9,ba=0,bu=[0,0],acc=0;
       for(let k=1;k<Q.length;k++){const dx=Q[k][0]-Q[k-1][0],dy=Q[k][1]-Q[k-1][1],l2=dx*dx+dy*dy||1,l=Math.sqrt(l2);let t=((e[0]-Q[k-1][0])*dx+(e[1]-Q[k-1][1])*dy)/l2;t=t<0?0:t>1?1:t;
        const d=Math.hypot(Q[k-1][0]+dx*t-e[0],Q[k-1][1]+dy*t-e[1]);if(d<bd){bd=d;ba=acc+l*t;bu=[dx/l,dy/l];}acc+=l;}
       const wj=o.w/1.35;return bd<wj*.6&&ba>wj&&Math.abs(bu[0]*ux+bu[1]*uy)>.5;});
      if(r>2&&r<W*.85&&!into([q[0]+ux*r,q[1]+uy*r])&&!into([q[0]+ux*r*.5,q[1]+uy*r*.5])){const e=[q[0]+ux*r,q[1]+uy*r];SG.push(dirSign<0?[e[0],e[1],q[0],q[1],i,arc0-r,r,W,0]:[q[0],q[1],e[0],e[1],i,arc0,r,W,0]);}};
     const ownNear=e=>SM&&P.some((q,k)=>cum[k]>W*2&&Math.hypot(q[0]-e[0],q[1]-e[1])<W*.6);
     if(!closed){if(!leadArc){const q0=P[0],q1=at(Math.min(L0,W*.4)),l=Math.hypot(q0[0]-q1[0],q0[1]-q1[1])||1,ux=(q0[0]-q1[0])/l,uy=(q0[1]-q1[1])/l;if(!ownNear([q0[0]+ux*W*.4,q0[1]+uy*W*.4]))ext(q0,q1,-1,0);}ext(P[P.length-1],at(Math.max(0,L0-W*.4)),1,L0);}});
    // board-px grid: the segment each pixel belongs to. Rules (used again per screen pixel below):
    //  - a lead-in never takes a place another line reaches
    //  - the same line gone over again (b d h m n p r stems, B's middle) -> the first pass (if it is about as near)
    //  - inside a stroke's band (out to the letter's own edge on each side, see below) beats outside
    //  - in bands: the earlier stroke; in one stroke the part written first (its whole width: no notch where an arch, a bowl
    //    or a loop leaves it), except the two legs of a corner, which share it by nearness
    //  - outside the bands: the nearer line
    const NS_=SG.length,gI=new Int16Array(NS_),gA=new Float32Array(NS_),gL=new Float32Array(NS_),gW=new Float32Array(NS_),gX=new Float32Array(NS_),gY=new Float32Array(NS_),gU=new Float32Array(NS_),gV=new Float32Array(NS_),gK=new Uint8Array(NS_);
    SG.forEach((g,n)=>{gI[n]=g[4];gA[n]=g[5];gL[n]=g[6];gW[n]=g[7];gX[n]=g[0];gY[n]=g[1];gU[n]=g[6]>0?(g[2]-g[0])/g[6]:0;gV[n]=g[6]>0?(g[3]-g[1])/g[6]:0;gK[n]=g[8];});
    // each segment's band on each side = the letter's own edge measured across the line there (the middle value over 2.5 stroke
    // widths either way along the line, so a join next to it does not widen it, kept between .3 and .75 of the width): a line a little off the middle still owns its whole stem
    // (m n h r p b), a thin bar (e) only its own thickness
    const gBR=new Float32Array(NS_),gBL=new Float32Array(NS_),rawR=new Float32Array(NS_),rawL=new Float32Array(NS_);
    // (SM: the edge found to half a pixel, so the band meets a thin bar's edge exactly - e: no sliver along the gap below the bar)
    const reachB=(x,y,ux,uy,max)=>{let d=reach(x,y,ux,uy,max);if(SM&&d<max){for(let st=1;st>=.5;st/=2)if(inGlyph(x+ux*(d+st),y+uy*(d+st)))d+=st;}return d;};
    for(let n=0;n<NS_;n++){const W=gW[n];if(gL[n]<=0){rawR[n]=rawL[n]=W;continue;}const mx=gX[n]+gU[n]*gL[n]/2,my=gY[n]+gV[n]*gL[n]/2,nx=-gV[n],ny=gU[n];
     if(!inGlyph(mx,my)){rawR[n]=rawL[n]=W*.5;continue;}rawR[n]=reachB(mx,my,nx,ny,W*.75);rawL[n]=reachB(mx,my,-nx,-ny,W*.75);}
    for(let n=0;n<NS_;n++){const W=gW[n];if(gL[n]<=0){gBR[n]=gBL[n]=W;continue;}const am=gA[n]+gL[n]/2,R=[],Lf=[];
     for(let k=0;k<NS_;k++)if(gI[k]===gI[n]&&gL[k]>0&&Math.abs(gA[k]+gL[k]/2-am)<=W*2.5&&!(SM&&CN.some(c=>c.i===gI[n]&&(c.arc-am)*(c.arc-gA[k]-gL[k]/2)<0))){R.push(rawR[k]);Lf.push(rawL[k]);}   // (SM: not across a corner - e's bowl starting up from the bar keeps its own width)
     R.sort((a,b)=>a-b);Lf.sort((a,b)=>a-b);const md=a=>a[Math.floor(a.length*(SM?.2:.35))];   // (a low middle value: a join beside the line pulls it less)
     gBR[n]=Math.max(W*.3,Math.min(W*.75,md(R)));gBL[n]=Math.max(W*.3,Math.min(W*.75,md(Lf)));}
    // the band runs on smoothly from one segment to the next (no comb-like edge where the segments change)
    const bR0=new Float32Array(NS_),bR1=new Float32Array(NS_),bL0=new Float32Array(NS_),bL1=new Float32Array(NS_);
    for(let n=0;n<NS_;n++){const pv=n>0&&gI[n-1]===gI[n]&&Math.abs(gA[n-1]+gL[n-1]-gA[n])<.5?n-1:-1,nx=n<NS_-1&&gI[n+1]===gI[n]&&Math.abs(gA[n]+gL[n]-gA[n+1])<.5?n+1:-1;
     bR0[n]=pv<0?gBR[n]:(gBR[n]+gBR[pv])/2;bL0[n]=pv<0?gBL[n]:(gBL[n]+gBL[pv])/2;bR1[n]=nx<0?gBR[n]:(gBR[n]+gBR[nx])/2;bL1[n]=nx<0?gBL[n]:(gBL[n]+gBL[nx])/2;}
    const segFirst={},segLast={};for(let n=0;n<NS_;n++){const i=gI[n];if(segFirst[i]==null||gA[n]<gA[segFirst[i]])segFirst[i]=n;if(segLast[i]==null||gA[n]+gL[n]>gA[segLast[i]]+gL[segLast[i]])segLast[i]=n;}
    // (u d: the stem foot below where the way up began is gone over only by the way back down, at the very end; it is filled
    // when the way up begins instead - a segment running straight back along an earlier one, or on past its start by up to
    // 1.5 widths, takes the earlier one's time)
    const remap=new Float32Array(NS_).fill(-1e9);
    if(SM)for(let n=0;n<NS_;n++){if(gL[n]<=0)continue;const cx=gX[n],cy=gY[n],W=gW[n];let best=1e9;   // (remap = the earlier pass's time at this segment's start; along the segment it runs back from there)
     for(let m=0;m<NS_;m++){if(m===n||gI[m]!==gI[n]||gL[m]<=0||gA[m]+gL[m]>gA[n]-1.5*W||gA[m]<(LEAD[gI[m]]||0)-.5)continue;if(gU[n]*gU[m]+gV[n]*gV[m]>-.97)continue;   // (not the lead-in: a g q's stem below the dot waits for the way down)
      const t=(cx-gX[m])*gU[m]+(cy-gY[m])*gV[m],lat=Math.abs((cx-gX[m])*(-gV[m])+(cy-gY[m])*gU[m]);if(lat>W*.3||t<-1.5*W||t>gL[m]+1.5*W)continue;
      const over=t<0?-t:t>gL[m]?t-gL[m]:0,score=over+lat*3;if(score<best){best=score;remap[n]=gA[m]+t;}}}   // (the earlier pass at the same place along the line: the nearest one, beside it as closely as possible)
    const rawT=(n,px,py)=>(px-gX[n])*gU[n]+(py-gY[n])*gV[n];
    // (the time such a pixel takes: the nearest point of the earlier part of its stroke (not the lead-in), so its front lines up
    // with the bowl's / the curve's own front - a g q u d foot beside a round part - instead of running on ahead straight down the stem)
    const nearEarlier=(n,px,py)=>{const i=gI[n],lim=gA[n]-1.5*gW[n],lo=(LEAD[i]||0)-.5;let bA=1e9,bd=(2.5*gW[n])**2;
      for(let m=0;m<NS_;m++){if(gI[m]!==i||gL[m]<=0||gA[m]<lo||gA[m]+gL[m]>lim)continue;let t=rawT(m,px,py);t=t<0?0:t>gL[m]?gL[m]:t;
       const dx=gX[m]+gU[m]*t-px,dy=gY[m]+gV[m]*t-py,d2=dx*dx+dy*dy;if(d2<bd){bd=d2;bA=gA[m]+t;}}
      const ex=remap[n]-Math.min(gL[n]+gW[n],rawT(n,px,py));return bA<1e8&&bA>ex?bA:ex;};   // (never before the straight run-back's own time either: u's stem top)
    const inBand=(n,px,py,d2)=>{if(SM&&gL[n]>0){const i=gI[n],f=segFirst[i],l=segLast[i],rt=rawT(n,px,py);
      // behind a stroke's start / past its end (looked at from the first / last segment, and from the segments near them too:
      // O's start - the round start of the 2nd segment must not take what lies behind the dot)
      if(rt<-.5&&gA[n]-gA[f]<2*gW[n]&&gL[f]>0&&rawT(f,px,py)<-.5)return 0;
      if(rt>gL[n]+.5&&gA[l]+gL[l]-gA[n]-gL[n]<2*gW[n]&&gL[l]>0&&rawT(l,px,py)>gL[l]+.5)return 0;}
     const sd=(px-gX[n])*(-gV[n])+(py-gY[n])*gU[n],f=gL[n]>0?cT/gL[n]:0,b=(sd>=0?bR0[n]+(bR1[n]-bR0[n])*f:bL0[n]+(bL1[n]-bL0[n])*f)+(SM?1:2.5);return d2<=b*b?1:0;};   // (+2.5: out to the outline itself, the edge measured in 2 px steps)
    let cD=0,cT=0;const evalSeg=(n,px,py)=>{const ax=gX[n],ay=gY[n],ux=gU[n],uy=gV[n],l=gL[n];let t=(px-ax)*ux+(py-ay)*uy;t=t<0?0:t>l?l:t;const dx=px-ax-ux*t,dy=py-ay-uy*t;cD=dx*dx+dy*dy;cT=t;};
    if(SM)for(const c of CN)c.k=Math.min(4,Math.max(1.5,1+Math.sqrt((1-c.cs)/(1+c.cs))));
    const HB=.6,cornerOf=(i,a,b,W)=>{const lo=Math.min(a,b),hi=Math.max(a,b);for(const c of CN){const R=SM?W*c.k:4*W;if(c.i===i&&c.arc>=lo-2&&c.arc<=hi+2&&c.arc-lo<=R&&hi-c.arc<=R)return c;}return null;};   // (SM: the legs share the corner only as far along as its tip reaches - wider for a sharp V, about a width for a right angle: e's bar start is not a leg of its far end)
    // (weak: the lead-in, and the round start just behind where the real path begins after it - d's bowl start on the stem)
    const weak=(n,arc)=>gK[n]||(LA[gI[n]]>0&&arc<=LA[gI[n]]+.5)?1:0;
    const beats=(n,d2,arc,inb,m,md2,marc,minb,px,py)=>{if(m<0)return true;{const kn=weak(n,arc),km=weak(m,marc);if(kn!==km)return kn<km;}const i=gI[n],r=gI[m],W=gW[n];
     const dot=gU[n]*gU[m]+gV[n]*gV[m],far=Math.abs(arc-marc)>1.5*W,same=i===r&&((dot<-0.97&&(far||Math.abs(d2-md2)<1.5))||(!SM&&dot>0.97&&far));
     if(same){const a=Math.sqrt(d2),b=Math.sqrt(md2),tol=(SM?1.2:.9)*W;return arc<marc?a<=b+tol:a+tol<b;}   // (.9: the foot of u's right stem fills as the pen turns up into it)
     if(inb!==minb)return inb>minb;
     if(inb){if(i!==r)return i<r;
      // the two legs of one corner: a sharp turn (not a turn straight back) between the two points, both within 4 widths of it
      const c=cornerOf(i,arc,marc,W);
      if(c||!far)return d2<md2;                                  // corner legs / one stretch of line: the nearer
      return arc<marc;}                                                                         // a part coming back past (a bowl at its stem, e's loop at its bar): the first
     return d2<md2;};
    // choosing among several lines for one point: every candidate is matched against every other and the one that wins most is
    // taken (the rules above are not strictly ordered, so taking them one by one made ragged borders); a draw: the nearer
    const TN=new Int32Array(12),TD=new Float32Array(12),TA=new Float32Array(12),TB=new Uint8Array(12);
    const pick=(cnt,px,py)=>{let best=-1,bw=-1,bd=1e18;for(let a=0;a<cnt;a++){let w=0;for(let b=0;b<cnt;b++)if(a!==b&&beats(TN[a],TD[a],TA[a],TB[a],TN[b],TD[b],TA[b],TB[b],px,py))w++;
     if(w>bw||(w===bw&&TD[a]<bd)){bw=w;bd=TD[a];best=a;}}return best;};
    // the letter shape (a little wider than the outline, so the clip makes the edge)
    const mk=(w,h,s)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;const cx=cv.getContext('2d');cx.setTransform(s*K,0,0,s*K,(x0-bx0)*s,(BASE-by0)*s);
     const pth=new Path2D(L.d);cx.fillStyle='#000';cx.fill(pth);cx.lineWidth=3/(s*K);cx.strokeStyle='#000';cx.stroke(pth);return cx.getImageData(0,0,w,h).data;};
    const gin=mk(gw,gh,1);
    // a pixel only belongs to a line it reaches through the letter itself (s: the tail's top edge is not given to the curve
    // above it across the white gap)
    const seen0=(px,py,n)=>{const fx=gX[n]+gU[n]*cT,fy=gY[n]+gV[n]*cT,K2=Math.max(2,Math.ceil(Math.hypot(fx-px,fy-py)/1.5));for(let k=1;k<K2;k++){const x=Math.floor(px+(fx-px)*k/K2-bx0),y=Math.floor(py+(fy-py)*k/K2-by0);if(x<0||y<0||x>=gw||y>=gh||!gin[(y*gw+x)*4+3])return false;}return true;};
    // (SM, same answer sooner: each board pixel knows how far the nearest pixel outside the letter is, so the check skips the
    // samples that cannot be outside - a conservative octagonal distance, pixel centre to centre, less 1.43 for where in its pixel a sample lies)
    let clr=null;if(SM){clr=new Float32Array(gw*gh);const BIG=1e6,R2=Math.SQRT2;
     for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const p=y*gw+x;clr[p]=gin[p*4+3]?Math.min(BIG,x+1,y+1,gw-x,gh-y):0;}
     for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const p=y*gw+x;let v=clr[p];if(!v)continue;if(x>0)v=Math.min(v,clr[p-1]+1);if(y>0){v=Math.min(v,clr[p-gw]+1);if(x>0)v=Math.min(v,clr[p-gw-1]+R2);if(x<gw-1)v=Math.min(v,clr[p-gw+1]+R2);}clr[p]=v;}
     for(let y=gh-1;y>=0;y--)for(let x=gw-1;x>=0;x--){const p=y*gw+x;let v=clr[p];if(!v)continue;if(x<gw-1)v=Math.min(v,clr[p+1]+1);if(y<gh-1){v=Math.min(v,clr[p+gw]+1);if(x<gw-1)v=Math.min(v,clr[p+gw+1]+R2);if(x>0)v=Math.min(v,clr[p+gw-1]+R2);}clr[p]=v;}
     for(let p=0;p<gw*gh;p++)clr[p]=clr[p]/1.0824-1.43;}
    const seen=!SM?seen0:(px,py,n)=>{const fx=gX[n]+gU[n]*cT,fy=gY[n]+gV[n]*cT,dx=fx-px,dy=fy-py,K2=Math.max(2,Math.ceil(Math.hypot(dx,dy)/1.5)),st=Math.hypot(dx,dy)/K2;
     for(let k=1;k<K2;){const x=Math.floor(px+dx*k/K2-bx0),y=Math.floor(py+dy*k/K2-by0);if(x<0||y<0||x>=gw||y>=gh||!gin[(y*gw+x)*4+3])return false;const c=clr[y*gw+x];k+=c>st?Math.floor(c/st)+1:1;}return true;};   // (every 1.5 px: a thin white gap is not stepped over)
    const N=gw*gh,bg=new Int32Array(N).fill(-1),bd=new Float32Array(N),ba=new Float32Array(N),bb=new Uint8Array(N);
    for(let n=0;n<NS_;n++){const W=gW[n],R=Math.max(gBR[n],gBL[n])+W*.15+2,R2=R*R,ex=gX[n]+gU[n]*gL[n],ey=gY[n]+gV[n]*gL[n];
     const xa=Math.max(0,Math.floor(Math.min(gX[n],ex)-bx0-R)),xb=Math.min(gw-1,Math.ceil(Math.max(gX[n],ex)-bx0+R)),ya=Math.max(0,Math.floor(Math.min(gY[n],ey)-by0-R)),yb=Math.min(gh-1,Math.ceil(Math.max(gY[n],ey)-by0+R));
     const mB=SM?(Math.max(bR0[n],bR1[n],bL0[n],bL1[n])+1)**2:0;   // (SM: beyond this the pixel is outside this segment's band for sure)
     for(let y=ya;y<=yb;y++){const py=y+by0+.5;for(let x=xa,p=y*gw+xa;x<=xb;x++,p++){if(!gin[p*4+3])continue;evalSeg(n,x+bx0+.5,py);if(cD>R2)continue;
      if(SM&&cD>mB&&bb[p]){const o=bg[p];if(gI[o]!==gI[n]||gU[n]*gU[o]+gV[n]*gV[o]>=-.97)continue;}   // (held in a band, not this line gone back over: the outside one loses anyway)
      const inb=inBand(n,x+bx0+.5,py,cD),arc=gA[n]+cT;
      if(beats(n,cD,arc,inb,bg[p],bd[p],ba[p],bb[p],x+bx0+.5,py)&&seen(x+bx0+.5,py,n)){bg[p]=n;bd[p]=cD;ba[p]=arc;bb[p]=inb;}}}}
    for(let p=0;p<N;p++)if(gin[p*4+3]>0&&bg[p]<0){const px=p%gw+.5+bx0,py=(p/gw|0)+.5+by0;let vn=-1,vd=1e18,vt=0,an=-1,ad=1e18,at=0;   // far corners: the nearest line it reaches through the letter (else the nearest)
     for(let n=0;n<NS_;n++){evalSeg(n,px,py);if(cD<ad){ad=cD;an=n;at=cT;}if(cD<vd&&seen(px,py,n)){vd=cD;vn=n;vt=cT;}}
     if(vn<0){vn=an;vd=ad;vt=at;}bg[p]=vn;bd[p]=vd;ba[p]=gA[vn]+vt;bb[p]=0;}
    // one more pass on the board grid: each pixel picks again among the lines its 3x3 neighbours got
    {const nb=new Int32Array(bg),na=new Float32Array(ba),nd=new Float32Array(bd),nbb=new Uint8Array(bb);
     for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const p=y*gw+x;if(bg[p]<0)continue;const px=x+bx0+.5,py=y+by0+.5;let cnt=0;
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=gw||yy>=gh)continue;const n=bg[yy*gw+xx];if(n<0)continue;let dup=false;for(let k=0;k<cnt;k++)if(TN[k]===n){dup=true;break;}if(dup)continue;
       evalSeg(n,px,py);if(n!==bg[p]&&(cD>(Math.max(gBR[n],gBL[n])+gW[n]*.15+2)**2||!seen(px,py,n)))continue;TN[cnt]=n;TD[cnt]=cD;TA[cnt]=gA[n]+cT;TB[cnt]=inBand(n,px,py,cD);cnt++;}
      if(cnt>1){const k=pick(cnt,px,py);nb[p]=TN[k];nd[p]=TD[k];na[p]=TA[k];nbb[p]=TB[k];}}
     bg.set(nb);ba.set(na);bd.set(nd);bb.set(nbb);}
    // screen resolution: the same rule again at each screen pixel among the segments of the 4 board pixels around it, so the
    // borders between parts are smooth; the point is the exact spot on that segment
    const dw=Math.ceil(gw*sc),dh=Math.ceil(gh*sc),din=mk(dw,dh,sc),cap=dw*dh,idx=new Int32Array(cap),own=new Uint8Array(cap),T=new Float32Array(cap),cl=new Uint32Array(cap),cd=new Uint32Array(cap);let m=0;
    const LI=[0x6c,0xac,0xf4,0x4e,0x94,0xeb,0x37,0x7b,0xd2],DE=[0x3f,0x86,0xe3,0x2a,0x6f,0xd2,0x1d,0x58,0xb0];
    const col=(t,A)=>{t=t<0?0:t>1?1:t;const lo=t<.55,f=lo?t/.55:(t-.55)/.45,o=lo?0:3;return Math.round(A[o]+(A[o+3]-A[o])*f)|Math.round(A[o+1]+(A[o+4]-A[o+1])*f)<<8|Math.round(A[o+2]+(A[o+5]-A[o+2])*f)<<16;};
    const GD=960*960+520*520,cand=new Int32Array(4);
    for(let y=0;y<dh;y++){const fy=(y+.5)/sc-.5,y1=Math.max(0,Math.min(gh-2,Math.floor(fy))),py=by0+(y+.5)/sc;
     for(let x=0;x<dw;x++){const q=y*dw+x;if(!din[q*4+3])continue;
      const fx=(x+.5)/sc-.5,x1=Math.max(0,Math.min(gw-2,Math.floor(fx))),p0=y1*gw+x1,px=bx0+(x+.5)/sc;
      cand[0]=bg[p0];cand[1]=bg[p0+1];cand[2]=bg[p0+gw];cand[3]=bg[p0+gw+1];
      // (the same reach limit and the same 'through the letter' rule as on the board grid, so borders set by them are smooth too;
      // with no candidate left, the nearest)
      let cnt=0;for(let pass=0;pass<2&&cnt===0;pass++)for(let c=0;c<4;c++){const n=cand[c];if(n<0)continue;let dup=false;for(let k=0;k<cnt;k++)if(TN[k]===n){dup=true;break;}if(dup)continue;
       evalSeg(n,px,py);if(!pass&&(cD>(Math.max(gBR[n],gBL[n])+gW[n]*.15+2)**2||!seen(px,py,n)))continue;TN[cnt]=n;TD[cnt]=cD;TA[cnt]=gA[n]+cT;TB[cnt]=inBand(n,px,py,cD);cnt++;}
      if(!cnt)continue;const kk=cnt>1?pick(cnt,px,py):0,bn=TN[kk],bA=TA[kk];const o=gI[bn];
      const rA=remap[bn]>-1e8?nearEarlier(bn,px,py):1e9;   // (where along the line the pixel really is, also just before the segment)
      idx[m]=q;own[m]=o;T[m]=Ls[o]>0?Math.max(0,Math.min(1,(rA<bA?rA:bA)/Ls[o])):0;   // light: board space (as the strokes were); deep: the letter's own space (as the finished fill)
      cl[m]=col(((px-120)*960+(py-100)*520)/GD,LI);cd[m]=col((((px-x0)/K-120)*960+((py-BASE)/K-100)*520)/GD,DE);m++;}}
    pre={bx0,by0,gw,gh,dw,dh,idx:idx.slice(0,m),own:own.slice(0,m),T:T.slice(0,m),cl:cl.slice(0,m),cd:cd.slice(0,m),Ls};
    if(painterCache.size>12)painterCache.delete(painterCache.keys().next().value);painterCache.set(key,pre);}
   // on the board: a canvas in the letter's ink group, clipped to the letter shape
   const g0=add('g',{'clip-path':`url(#${id})`,class:'ink-paint'},inkGroup);
   const fo=add('foreignObject',{x:pre.bx0,y:pre.by0,width:pre.gw,height:pre.gh},g0);
   const cv=document.createElementNS('http://www.w3.org/1999/xhtml','canvas');cv.width=pre.dw;cv.height=pre.dh;cv.style.cssText='display:block;width:100%;height:100%';fo.appendChild(cv);
   const cx=cv.getContext('2d'),img=cx.createImageData(pre.dw,pre.dh),buf=new Uint32Array(img.data.buffer),LsS=pre.Ls.map(l=>l>0?l*sc:1e9);let last='';
   return {pre,canvas:cv,draw(prog,done){const k=prog.map(v=>v.toFixed(4)).join()+'|'+done.map(Number).join('');if(k===last)return;last=k;
    const {idx,own,T,cl,cd}=pre;
    for(let n=0;n<idx.length;n++){const s=own[n],p=prog[s]||0;let v=0;if(p>0){let a=p>=.9999?1:(p-T[n])*LsS[s]+.5;if(a>0){if(a>1)a=1;   /* a finished stroke is solid to its round end */v=((Math.round(a*255)<<24)|(done[s]?cd[n]:cl[n]))>>>0;}}buf[idx[n]]=v;}
    cx.putImageData(img,0,0);}};};
   // built in a quiet moment after the letter is shown (or at once when the first paint is needed): changing letters stays quick
   const ensure=()=>built||(built=build());const tm=setTimeout(()=>{if(inkGroup.isConnected)ensure();},120);
   return {ensure,draw(prog,done){if(!built&&!prog.some(v=>v>0))return;if(!inkGroup.isConnected){clearTimeout(tm);return;}ensure().draw(prog,done);}};
  };
  const badges=[],placed=[];
  // sample points of every stroke, so an arrow is not put where another stroke crosses (t, f, x, H, A ...)
  const samples=data.map(s=>{if(s.dot)return [];const o=[];for(let k=1;k<s.pts.length;k++){const [x1,y1]=s.pts[k-1],[x2,y2]=s.pts[k],n=Math.max(1,Math.ceil(Math.hypot(x2-x1,y2-y1)/6));for(let j=0;j<=n;j++)o.push([x1+(x2-x1)*j/n,y1+(y2-y1)*j/n]);}return o;});
  data.forEach((s,i)=>{
   // the stroke's ink path drives the timing (demo animation, tracing, sparkles) but is not seen; what is seen are its pieces,
   // each masked to its own region and filled in step with the driver (12/22)
   const ink=add('path',{class:'ink ink-driver',d:s.d,pathLength:1,style:`stroke-width:${s.w}px`});paths.push(ink);
   // all pieces of the letter sit in one group that carries the see-through opacity, so where pieces overlap there is no
   // darker seam (12/22)
   if(!inkGroup){inkGroup=add('g',{class:'ink-case'});inkGroup._drivers=[];}
   inkGroup._drivers.push(ink);ink._group=inkGroup;if(SMODE&&!s.dot)ink._brush=brushOf(geo[i]);
   if(!inkGroup._full){inkGroup._full=SMODE?add('g',{class:'ink-full-none'},inkGroup):add('path',{class:'ink ink-full',d:L.d,transform:tr,style:'stroke:none;opacity:0'},inkGroup);}   // (stroke letters: the finished strokes are the full letter)
   if(!inkGroup._painter)inkGroup._painter=SMODE?makeStrokePainter(inkGroup,geo,tr,inkId):makePainter();
   if(chart)return;
   const len=ink.getTotalLength(),start=ink.getPointAtLength(0);
   let x=start.x,y=start.y,offset=0;
   while(badges.some(p=>Math.hypot(p.x-x,p.y-y)<38)&&offset<len){offset+=40;const at=ink.getPointAtLength(Math.min(offset,len));x=at.x;y=at.y;}
   // 12/15: arrows follow the stroke: the stroke is split where it changes direction (corner or retrace) and every
   // part gets one arrow (long curves two). Arrows keep clear of number badges and of each other, so a retraced
   // stem (m, n, h, b, d ...) shows its down and up arrows apart.
   if(!s.dot){
    const P2=s.pts,cum=[0];for(let k=1;k<P2.length;k++)cum.push(cum[k-1]+Math.hypot(P2[k][0]-P2[k-1][0],P2[k][1]-P2[k-1][1]));
    const ang=(a,b)=>Math.abs(((a-b+Math.PI*3)%(Math.PI*2))-Math.PI);
    const seg=[];for(let k=1;k<P2.length;k++)if(cum[k]-cum[k-1]>.5)seg.push({a:cum[k-1],b:cum[k],d:Math.atan2(P2[k][1]-P2[k-1][1],P2[k][0]-P2[k-1][0])});
    // 1) split at corners and retraces; 2) inside each piece, straight runs and curved runs become separate parts
    const pieces=[];let pc=null;
    for(const sg of seg){
     const turn=pc?ang(sg.d,pc.segs[pc.segs.length-1].d):0;
     if(!pc||turn>Math.PI*.28){if(pc)pieces.push(pc);pc={segs:[sg],back:turn>Math.PI*.9};}else pc.segs.push(sg);
    }
    if(pc)pieces.push(pc);
    const parts=[];
    for(const pcs of pieces){
     const S=pcs.segs,st=S.map((sg,k)=>sg.b-sg.a>=25||((k===0||ang(sg.d,S[k-1].d)<.03)&&(k===S.length-1||ang(sg.d,S[k+1].d)<.03)));   // long chords are straight lines; arcs are drawn in short chords
     let runs=[];for(let k=0;k<S.length;k++){const r=runs[runs.length-1];if(r&&r.straight===st[k])r.b=S[k].b;else runs.push({a:S[k].a,b:S[k].b,straight:st[k]});}
     // short runs join the neighbouring curve
     runs=runs.reduce((o,r)=>{const L=o[o.length-1];if(L&&(r.b-r.a<30||L.b-L.a<30)){L.b=r.b;L.straight=L.straight&&r.straight;}else o.push({...r});return o;},[]);
     runs.forEach((r,k)=>parts.push({...r,back:pcs.back&&k===0}));
    }
    // merge tiny curve bits into neighbours of the same kind
    const arrow=(at,side)=>{const a=ink.getPointAtLength(Math.max(0,at-14)),b=ink.getPointAtLength(Math.min(len,at+14));if(b.y<a.y)return; // feedback: remove arrows that point upward
     let nx=0,ny=0;if(side){const L2=Math.hypot(b.x-a.x,b.y-a.y)||1;nx=-(b.y-a.y)/L2*side;ny=(b.x-a.x)/L2*side;}
     add('path',{class:'arrow',d:`M${a.x+nx} ${a.y+ny}L${b.x+nx} ${b.y+ny}`});const m=ink.getPointAtLength(at);placed.push({x:m.x+nx,y:m.y+ny});};
    const free=q=>badges.concat([{x,y}]).every(b=>Math.hypot(b.x-q.x,b.y-q.y)>34)&&placed.every(b=>Math.hypot(b.x-q.x,b.y-q.y)>40)
     &&samples.every((o,j)=>j===i||o.every(([px,py])=>Math.hypot(px-q.x,py-q.y)>30));
    parts.forEach((p,k)=>{
     const start=k===0?Math.max(p.a,offset+26):p.a,L=p.b-start;if(p.b-p.a<45||L<30)return;
     // a stroke that begins with a curve (a c d e g o q s ...) shows its direction right after the badge, then along the curve
     const lead=k===0&&!p.straight;
     if(lead){const at=start+16;if(at<p.b-16){arrow(at,0);}}
     const from=lead?start+60:start,LL=p.b-from;
     const n=p.straight?1:Math.max(lead?0:1,Math.round(LL/420));
     for(let m=0;m<n;m++){
      const base=from+LL*(m+.5)/n;let done=false;
      for(const d of (p.straight?[-.1,.1,-.22,.22,0,-.3,.3]:[0,-.12,.12,-.24,.24])){   // straight parts avoid the exact middle (crossings in t, f, x ...)
       const at=base+d*LL/n;if(at<from+12||at>p.b-16)continue;
       const q=ink.getPointAtLength(at);if(free(q)){arrow(at,0);done=true;break;}}
      if(!done&&p.back){const q=ink.getPointAtLength(base),q2=ink.getPointAtLength(Math.min(len,base+5)),L2=Math.hypot(q2.x-q.x,q2.y-q.y)||1,nx=-(q2.y-q.y)/L2,ny=(q2.x-q.x)/L2;
        const gl=[...group.querySelectorAll('.poly-glyph')].pop(),inv=gl.getCTM().inverse(),pt=svg.createSVGPoint();pt.x=q.x+nx*20;pt.y=q.y+ny*20;
        arrow(base,gl.isPointInFill(pt.matrixTransform(inv))?20:-20);}   // retraced stem: the second arrow sits beside the first one
     }
    });
   }
   badges.push({x,y});add('circle',{cx:x,cy:y,r:17,fill:'#ffe277',stroke:'#b78b38','stroke-width':2});
   add('text',{x,y:y+6,class:'number'}).textContent=i+1;
  });
  if(chart){curChar=char;(GUIDE_V3.has(char)?chartMarksV3:chartMarks)(data);}
  // 12/21: everything this letter drew carries its case, so the numbers, arrows and dots can go once the letter is complete
  [...group.children].slice(before).forEach(e=>e.setAttribute('data-case',lower?'l':'u'));
 };
 // 12/21 chart look, letters done so far (the rest keep the old badges until their turn)
 const CHART_STYLE=new Set(['A','a','B','b','C','c','D','d','E','e','F','f','G','g','H','h','I','i','J','j','K','k','L','l','M','m','N','n','O','o','P','p','Q','q','R','r','S','s','T','t','U','u','V','v','W','w','X','x','Y','y','Z','z']);
 const CHART_GRAY='#5c6067';
 // per-letter tuning against the chart
 const DOT_SHIFT={};             // start dot moved along the stroke (not used now)
 const DOT_AT={};                // start dot at a fixed place, letter units (not used now)
 const DOT_TO_END=new Set(['C','c']);   // start dot sits out on the round end of the letter (C, c: no empty end before the dot)
 const NUM_MIN={A:96};          // number further from the start (A: 1 and 2 lower down the legs)
 document.head.insertAdjacentHTML('beforeend',`<style>
  #lesson .guide2{fill:none;stroke:#fff;stroke-width:7;stroke-dasharray:15 12;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
  #lesson .arrow2{fill:none;stroke:#fff;stroke-width:7;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
  #lesson .start-dot{fill:#ffd21f;stroke:#e0a800;stroke-width:1.5}
  #lesson .num2{fill:#fff;stroke:#d5d8dd;stroke-width:1}
  #lesson text.num2t{font:900 22px Arial,sans-serif;fill:#1f2328;text-anchor:middle}
 </style>`);
 let curChar='';
 // 12/21 user spec (Aa first): guideline exactly on the centre of each stroke; a yellow round start dot; after it thick white
 // round-cap dashes evenly spaced along the straight and curved parts; at the end of each dashed line an open, round V head of
 // the same thickness showing the way; on the dashes a white round badge with a bold black number.
 const RETRACE_FIRST=new Set(['B','b','h','m','n','p','r','R']);
 const NUM_NEAR_START=new Set([]);
 const NUM_AT_TOP=new Set(['e']);
 const NO_TURN_HEAD=new Set(['R','u']);
 const CROSS_OK=new Set(['t','f','X','x']);
 const END_EXT=new Set(['S','s']);   // the end runs on to the middle of the letter's round end
 const ZIGZAG=new Set(['V','v','W','w','X','x','Y','y','Z','z','M','N']);   // N (user picture 12/23): diagonal, round turn, up the right stem
 const BADGE_BEFORE_CROSS=new Set(['F','f','G','g','H','h','I','i','J','j','K','k','L','l','M','m','N','n','O','o','P','p','Q','q','R','r','S','s','T','t','U','u','V','v','W','w','X','x','Y','y','Z','z']);   // badge between the start and where another stroke starts/crosses (F 1, f 1)   // e: badge at the top of the curve (user mark)
 const CENTRE_ON_SHAPE=new Set(['C','c','G','S']);   // guide re-centred on the letter outline and carried out to the round end (stroke data runs off-centre there)   // badge on the first free dash after the start dot instead of the middle
 const GUIDE_V3=new Set(['A','a','B','b','C','c','D','d','E','e','F','f','G','g','H','h','I','i','J','j','K','k','L','l','M','m','N','n','O','o','P','p','Q','q','R','r','S','s','T','t','U','u','V','v','W','w','X','x','Y','y','Z','z']);
 function chartMarksV3(data){
  const ink=paths.slice(-data.length),STEP=3,DASH=18,GAP=14,HEAD=17,SPREAD=.75;
  const smp=ink.map(p=>{const L=p.getTotalLength(),o=[];for(let t=0;t<=L;t+=STEP){const q=p.getPointAtLength(t);o.push({x:q.x,y:q.y,t});}const q=p.getPointAtLength(L);o.push({x:q.x,y:q.y,t:L});return o;});
  // 12/22: guides follow the letter shape itself - every point is moved across the stroke to the middle between its two edges
  // (where the stroke is a single band), and a line starting short of the letter's round end is carried out to that end, so
  // the yellow dot sits in the middle of the end (C, c)
  const gl=[...group.querySelectorAll('.poly-glyph')].pop(),[gx,gy,gk]=gl.getAttribute('transform').match(/-?[\d.]+/g).map(Number),gp=svg.createSVGPoint();
  const inside=(x,y)=>{gp.x=(x-gx)/gk;gp.y=(y-gy)/gk;return gl.isPointInFill(gp);};
  const edge=(x,y,ux,uy,max)=>{let d=0;while(d<max&&inside(x+ux*(d+4),y+uy*(d+4)))d+=4;let lo=d,hi=d+4;for(let k=0;k<5;k++){const m=(lo+hi)/2;if(inside(x+ux*m,y+uy*m))lo=m;else hi=m;}return lo;};
  const raw=(i,t)=>{const p=ink[i],L=p.getTotalLength();if(t>L){const a=p.getPointAtLength(L),b=p.getPointAtLength(Math.max(0,L-4)),l=Math.hypot(a.x-b.x,a.y-b.y)||1;return {x:a.x+(a.x-b.x)/l*(t-L),y:a.y+(a.y-b.y)/l*(t-L)};}if(t<0){const a=p.getPointAtLength(0),b=p.getPointAtLength(Math.min(L,4)),l=Math.hypot(a.x-b.x,a.y-b.y)||1;return {x:a.x+(a.x-b.x)/l*(-t),y:a.y+(a.y-b.y)/l*(-t)};}
   const q=p.getPointAtLength(Math.min(L,t));return {x:q.x,y:q.y};};
  // 12/24 e, J (user pictures): the line's last stretch runs in the middle of the gray and its arrow tip sits in the middle of the
  // round end, with the same margin as the other letters (the chart's own end was off the middle: e above it, J close to the edge)
  const tail=SMODE&&'eJ'.includes(curChar)?(()=>{const s=strokeGeo(curChar)[0];return {P:s.secs[s.secs.length-1].pts,end:ink[0].getTotalLength()+s.e1*gk};})():null;
  const tailAt=d=>{const Q=tail.P;let k=Q.length-1;for(;k>0;k--){const A=Q[k],B=Q[k-1],l=Math.hypot(A[0]-B[0],A[1]-B[1])*gk;if(d<=l||k===1){const f=Math.min(1,d/(l||1));return {x:gx+(A[0]+(B[0]-A[0])*f)*gk,y:gy+(A[1]+(B[1]-A[1])*f)*gk};}d-=l;}};
  const cache=new Map();
  const at=(i,t)=>{const key=i+':'+Math.round(t*2);if(cache.has(key))return {...cache.get(key),t};
   const L=ink[i].getTotalLength(),q=raw(i,t),q1=raw(i,Math.max(-40,Math.min(L,t-3))),q2=raw(i,Math.min(L,t+3));let tx=q2.x-q1.x,ty=q2.y-q1.y;const tl=Math.hypot(tx,ty)||1;tx/=tl;ty/=tl;
   let r={x:q.x,y:q.y};
   if(CENTRE_ON_SHAPE.has(curChar)&&inside(q.x,q.y)){const nx=-ty,ny=tx,e1=edge(q.x,q.y,nx,ny,80),e2=edge(q.x,q.y,-nx,-ny,80),w=e1+e2;
    const hw=hwOf[i]||hwMax;if(w>hw*1.6&&w<hw*2.5){const sh=(e1-e2)/2;if(Math.abs(sh)<14)r={x:q.x+nx*sh,y:q.y+ny*sh};}}   // only on a plain single band, not at joins
   if(tail&&i===0&&tail.end-t<90){const d=Math.max(0,tail.end-t),u=1-d/90,w=Math.min(1,u*u*(3-2*u)*1.6),m=tailAt(d);r={x:r.x+(m.x-r.x)*w,y:r.y+(m.y-r.y)*w};}
   cache.set(key,r);return {...r,t};};
  chartAt=at;
  const hwOf=data.map(s=>s.dot?38:s.w/1.35/2*1.0),hwMax=Math.max(...hwOf);
  const dots=[],heads=[],nums=[],dashPts=[],dotBadges=[];
  const parts=[],ext=[];
  data.forEach((s,i)=>{const p=ink[i],L=p.getTotalLength();
   // carry the start out to the letter's end: back along the line until the round end is a half stroke width away
   let d0=0;if(!s.dot&&CENTRE_ON_SHAPE.has(curChar)){const a=raw(i,0),b=raw(i,4),l=Math.hypot(a.x-b.x,a.y-b.y)||1,ux=(a.x-b.x)/l,uy=(a.y-b.y)/l,E=edge(a.x,a.y,ux,uy,120);
    const hw=(edge(a.x,a.y,-uy,ux,80)+edge(a.x,a.y,uy,-ux,80))/2;d0=Math.max(0,E-hw);if(d0>40)d0=0;
    const clr=t=>{const q=at(i,-t);for(let k=0;k<12;k++){const an=k*Math.PI/6;if(!inside(q.x+Math.cos(an)*13,q.y+Math.sin(an)*13))return false;}return true;};
    while(d0>-30&&!clr(d0))d0-=2;if(d0<0){p.dataset.start=-d0;}}   // dot at the centre of the round end (local half width)   // only a short way (C, c); a, d start inside the letter on purpose
   ext[i]=d0;const a0=at(i,-d0);p.dataset.start=Math.max(0,-d0);
   // a dot stroke (i, j): yellow dot on the left of the round dot, its number badge on the right, both inside it
   // a dot stroke (i, j): only its number badge, in the middle of the dot - no yellow dot (12/22)
   if(s.dot){dotBadges.push({x:a0.x,y:a0.y,i});p.dataset.sx=a0.x;p.dataset.sy=a0.y;return;}
   p.dataset.sx=a0.x;p.dataset.sy=a0.y;
   let dot=dots.find(d=>Math.hypot(d.x-a0.x,d.y-a0.y)<14);if(!dot){dot={x:a0.x,y:a0.y,strokes:[]};dots.push(dot);}dot.strokes.push(paths.indexOf(p));
   if(s.dot)return;
   // where a stroke goes back over itself (a: up the stem, later down it) only the last pass is shown
   // where a stroke goes back over itself only one pass is shown: the last one for a (the long way down the stem), the first one
   // for B and b (B: the middle goes into the stem, b: the stem down), so every line appears once
   const S=smp[i],R=20,first=RETRACE_FIRST.has(curChar);
   // a pass counts as going back over another only when it runs the opposite way (b stem up vs down), not at a sharp corner
   // where the two legs just meet (K, k, M, N, V ...)
   const tan=k=>{const u=S[Math.max(0,k-2)],w=S[Math.min(S.length-1,k+2)],l=Math.hypot(w.x-u.x,w.y-u.y)||1;return [(w.x-u.x)/l,(w.y-u.y)/l];};
   const T=S.map((q,k)=>tan(k)),anti=(k,m)=>T[k][0]*T[m][0]+T[k][1]*T[m][1]<(ZIGZAG.has(curChar)?-0.97:-0.7);   // W, w: legs meeting at a sharp tip are not a retrace
   const vis=first?S.map((q,k)=>!S.some((r,m)=>m<k&&r.t<q.t-40&&Math.hypot(r.x-q.x,r.y-q.y)<R&&anti(k,m)))
                  :S.map((q,k)=>!S.some((r,m)=>r.t>q.t+40&&Math.hypot(r.x-q.x,r.y-q.y)<R&&anti(k,m)));
   // a shown line also ends where the stroke turns back on itself (b: the bottom of the stem), so its arrow points the way
   // the line was going (down), not the first few px of the way back up
   const turn=k=>{if(k<4||k>S.length-5||curChar==='M')return false;if('Kk'.includes(curChar)){const u=S[k-4],v=S[k],w=S[k+4],a1=Math.atan2(v.y-u.y,v.x-u.x),a2=Math.atan2(w.y-v.y,w.x-v.x),dd=Math.abs(Math.atan2(Math.sin(a2-a1),Math.cos(a2-a1)));return dd>1.2&&!(k>4&&(()=>{const u2=S[k-5],v2=S[k-1],w2=S[k+3],b1=Math.atan2(v2.y-u2.y,v2.x-u2.x),b2=Math.atan2(w2.y-v2.y,w2.x-v2.x);return Math.abs(Math.atan2(Math.sin(b2-b1),Math.cos(b2-b1)))>dd;})());}const u=S[k-4],v=S[k],w=S[k+4];return (v.x-u.x)*(w.x-v.x)+(v.y-u.y)*(w.y-v.y)<-0.95*Math.hypot(v.x-u.x,v.y-u.y)*Math.hypot(w.x-v.x,w.y-v.y);};
   let cur=null;S.forEach((q,k)=>{if(vis[k]){if(!cur){cur={i,a:k===0?-d0:q.t,b:q.t};parts.push(cur);}cur.b=q.t;if(turn(k))cur=null;}else cur=null;});
  });
  if(END_EXT.has(curChar))ink.forEach((p,i)=>{const L=p.getTotalLength(),a=raw(i,L),b=raw(i,L-4),l=Math.hypot(a.x-b.x,a.y-b.y)||1,ux=(a.x-b.x)/l,uy=(a.y-b.y)/l;
   const E=edge(a.x,a.y,ux,uy,120),hw=(edge(a.x,a.y,-uy,ux,80)+edge(a.x,a.y,uy,-ux,80))/2,d1=Math.max(0,Math.min(40,E-hw));
   const last=parts.filter(x=>x.i===i).pop();if(last&&last.b>L-4)last.b=L+d1;});
  if(tail){const last=parts.filter(x=>x.i===0).pop();if(last)last.b=tail.end+1;}   // (+1: the head is set 1px before the end)
  // a closed loop (O, o, Q) ends where it began: its line stops short of the start dot so the arrow head stands clear of it
  parts.forEach(x=>{const L=ink[x.i].getTotalLength(),e=at(x.i,L),st=at(x.i,0);if(Math.hypot(e.x-st.x,e.y-st.y)<25){const cut=18;if(x.b>L-cut)x.b=L-cut;}});
  const shown=parts.filter(x=>x.b-x.a>=40);
  // V head geometry at path length t (tip at t, legs back along the stroke)
  const headAt=(i,t)=>{const tip=at(i,t),bk=at(i,t-10);if(!END_EXT.has(curChar)&&!'NOoQJjWwVvUgec'.includes(curChar)&&tip.y<bk.y&&Math.abs(tip.y-bk.y)>Math.abs(tip.x-bk.x))return null;   /* only steep upward heads are left out (S, s end ← stays) */ // feedback: remove arrows that point upward
   const ang=Math.atan2(tip.y-bk.y,tip.x-bk.x);
   const l1={x:tip.x-HEAD*Math.cos(ang-SPREAD),y:tip.y-HEAD*Math.sin(ang-SPREAD)},l2={x:tip.x-HEAD*Math.cos(ang+SPREAD),y:tip.y-HEAD*Math.sin(ang+SPREAD)};
   const pts=[tip,l1,l2];for(let f=.25;f<1;f+=.25)pts.push({x:tip.x+(l1.x-tip.x)*f,y:tip.y+(l1.y-tip.y)*f},{x:tip.x+(l2.x-tip.x)*f,y:tip.y+(l2.y-tip.y)*f});
   return {tip,l1,l2,pts};};
  // the end of a line steps back while its head would touch another stroke's line or another head (A: the bar stops before the right leg)
  // lines that end straight (stems) keep their end; a curve that ends beside one steps back (a: the bowl before the stem)
  const bend=x=>{const p0=at(x.i,x.b-90),p1=at(x.i,x.b-45),p2=at(x.i,x.b);const d=Math.atan2(p2.y-p1.y,p2.x-p1.x)-Math.atan2(p1.y-p0.y,p1.x-p0.x);return Math.abs(Math.atan2(Math.sin(d),Math.cos(d)));};
  const others=x=>shown.filter(y=>y!==x&&!('Kk'.includes(curChar)&&y.i===x.i)).flatMap(y=>smp[y.i].filter(r=>r.t>=y.a&&r.t<=y.b)).concat(smp.flatMap((S,j)=>shown.some(y=>y.i===j)?[]:S));
  shown.slice().sort((x,y)=>bend(x)-bend(y)).forEach(x=>{let t=x.b-1;const O=others(x);if(curChar==='E'&&x.i===0)while(t>x.a+60&&dots.some(d=>!d.strokes.includes(paths.indexOf(ink[0]))&&Math.hypot(d.x-at(0,t).x,d.y-at(0,t).y)<24))t-=1;   // (12/24 user: E 1's arrow stands clear of the start dot of 4)
   
   const bad=g=>g.pts.some(q=>heads.some(h=>h.pts.some(r=>Math.hypot(r.x-q.x,r.y-q.y)<22))||O.some(r=>Math.hypot(r.x-q.x,r.y-q.y)<14));
   // R: the loop's way back along the middle runs right up to the stem with no head there (it turns back into the leg)
   const nextSame=shown.find(y=>y!==x&&y.i===x.i&&y.a>x.b-1);
   if(NO_TURN_HEAD.has(curChar)&&nextSame){let te=x.b;while(te>x.a+30&&O.some(r=>{const q=at(x.i,te);return Math.hypot(r.x-q.x,r.y-q.y)<(curChar==='u'?24:curChar==='R'?15:12);}))te-=2;x.end=te;x.head=null;return;}
   let g=headAt(x.i,t);while(g&&curChar!=='u'&&t>x.a+60&&bad(g)){t-=3;g=headAt(x.i,t);}x.end=t;x.head=g;if(g)heads.push(g);});
  // dashes: whole dashes of one length from just after the start dot to the tip, the gap evened out a little so the line
  // ends with a dash that runs into the V head
  shown.forEach(x=>{const own=dots.find(d=>Math.hypot(d.x-at(x.i,x.a).x,d.y-at(x.i,x.a).y)<4);
   // dashes start right after the start dot: step on only until clear of every yellow dot and of another stroke's dashes
   // (N 2 leaves N 1 at the shared dot, n/p/r arch leaves the stem) - no larger gap
   // ... and, for a line that comes out of the stem (q, g, a bowl), until it is clear of the stem's own line, so its first
   // dash does not bend into the stem
   const sib=[];shown.forEach(y=>{if(y!==x&&y.i===x.i&&y.a>x.a)for(let t=y.a;t<=y.b;t+=4)sib.push(at(y.i,t));});
   const sibAll=[];if('KkR'.includes(curChar))shown.forEach(y=>{if(y!==x&&y.i===x.i&&y.a<x.a)for(let t=y.a;t<=y.end;t+=4)sibAll.push(at(y.i,t));});
   let t0=x.a;for(let k=0;k<60;k++){const q=at(x.i,t0);if(heads.some(h=>h!==x.head&&'Kk'.includes(curChar)&&h.pts.some(r=>Math.hypot(r.x-q.x,r.y-q.y)<16))||sibAll.some(r=>Math.hypot(r.x-q.x,r.y-q.y)<(curChar==='R'?32:0))||dots.some(d=>Math.hypot(d.x-q.x,d.y-q.y)<17)||dashPts.some(r=>r.i!==x.i&&Math.hypot(r.x-q.x,r.y-q.y)<12)||(x.a>2&&sib.some(r=>Math.hypot(r.x-q.x,r.y-q.y)<26)))t0+=2;else break;}if(x.end-t0<DASH)return;   // a line coming back past its own start dot (m, n, h arch) keeps clear of the dot
   // a dash never bends round a sharp corner (it would look like an arrow head, K, k, M, N ...): the line is laid out in
   // runs between corners, each with whole dashes, and the corner itself is left as a gap
   const dirAt=t=>{const a=at(x.i,t-5),b=at(x.i,t+5);return Math.atan2(b.y-a.y,b.x-a.x);};
   const corners=[],turnAt={};for(let t=t0+12;t<x.end-12;t+=3){const d=dirAt(t+6)-dirAt(t-6),dd=Math.abs(Math.atan2(Math.sin(d),Math.cos(d)));if(dd>0.9){const L=corners[corners.length-1];if(L!=null&&t-L<=20){if(dd>turnAt[L]){corners[corners.length-1]=t;delete turnAt[L];turnAt[t]=dd;}}else{corners.push(t);turnAt[t]=dd;}}}   // a corner sits where the line turns most (M top right was caught at the turn's first step, too slight to round)
   // a free corner (the tip of a V: M, N, V, W - no other stroke near it) gets one V-shaped dash centred on it, so the line
   // runs on smoothly round the tip; a corner at a join with another stroke (K, k) stays a gap
   const VH=curChar==='M'?24:17;const free=c=>{if(c-t0<VH+GAP+6||x.end-c<VH+GAP+6||turnAt[c]<0.95||curChar==='R')return false;   // only a real tip (R's bend into the leg stays straight)
   const q=at(x.i,c);return smp.every((S,j)=>j===x.i||S.every(r=>Math.hypot(r.x-q.x,r.y-q.y)>40));};
   const vdash=[];
   if('Xx'.includes(curChar)&&x.i===1){let ct=null,bd=1e9;for(let tt=t0;tt<x.end;tt+=2){const q=at(x.i,tt);smp[0].forEach(r=>{const dd=Math.hypot(r.x-q.x,r.y-q.y);if(dd<bd){bd=dd;ct=tt;}});}
    if(bd<6)x.crossAt=ct;}   // X: a gap of stroke 2 right at the crossing, stroke 1 runs through it
   const runs=[];let r0=t0;corners.forEach(c=>{if(free(c)){runs.push([r0,c-VH-GAP]);r0=c+VH+GAP;vdash.push(c);}else{const hg=turnAt[c]===0?12:7;runs.push([r0,c-hg]);r0=c+hg;}});runs.push([r0,x.end]);
   // the tip dash is a smooth little curve (quadratic through the corner), not a sharp V (12/22)
   // (12/24 user: tidied) straight along both legs, with an even round just at the corner - no more little hook
   vdash.forEach(c=>{const RT=curChar==='e'?VH:11,A0=at(x.i,c-VH),B0=at(x.i,c+VH),A=at(x.i,c-RT),C=at(x.i,c),B=at(x.i,c+RT),seg=[{x:A0.x,y:A0.y}];for(let k=0;k<=16;k++){const u=k/16;seg.push({x:(1-u)*(1-u)*A.x+2*u*(1-u)*C.x+u*u*B.x,y:(1-u)*(1-u)*A.y+2*u*(1-u)*C.y+u*u*B.y});}seg.push({x:B0.x,y:B0.y});
    seg.forEach(q=>dashPts.push({x:q.x,y:q.y,i:x.i}));
    const el=add('path',{class:'guide2',d:seg.map((q,k)=>`${k?'L':'M'}${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join('')});el.style.strokeDasharray='none';});
   x.dashes=[];x.els=[];x.runs=runs;
   const drawDash=(c0,c1)=>{x.dashes.push((c0+c1)/2);const seg=[];for(let t=c0;t<=c1+.01;t+=3)seg.push(at(x.i,Math.min(t,c1)));
    seg.forEach(q=>dashPts.push({x:q.x,y:q.y,i:x.i}));const el=add('path',{class:'guide2',d:seg.map((q,k)=>`${k?'L':'M'}${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join('')});el.style.strokeDasharray='none';x.els.push({c:(c0+c1)/2,el,seg});};
   if(x.crossAt!=null){   // X, x stroke 2: dashes laid out from the crossing (stroke 1 runs through the gap there) out to both ends;
    const CG=9;x.dashes=[];x.runs=[[t0,x.end]];   // an end piece shorter than a dash becomes a shorter dash, so no gap is left near the dot or the arrow
    for(let c0=x.crossAt+CG;c0<x.end-4;c0+=DASH+GAP){const c1=Math.min(c0+DASH,x.end);if(c1-c0>=7)drawDash(c0,c1);}
    for(let c1=x.crossAt-CG;c1>t0+4;c1-=DASH+GAP){const c0=Math.max(c1-DASH,t0);if(c1-c0>=7)drawDash(c0,c1);}
    return;}
   runs.forEach(([ra,rb])=>{const L=rb-ra;if(L<DASH)return;
   let D=DASH,n=Math.max(1,Math.round((L+GAP)/(DASH+GAP)));
   // z, w (user picture 12/24): a tight run keeps all its dashes, each a little shorter, instead of losing one (that left a hole)
   if('zw'.includes(curChar)&&n>1&&(L-n*D)/(n-1)<GAP*.8){const d=(L-(n-1)*GAP*.8)/n;if(d>=11)D=d;else n--;}
   else if(n>1&&(L-n*D)/(n-1)<GAP*.7)n--;const g=n>1?(L-n*D)/(n-1):0;   // (12/23: a gap is never squeezed below .7 of the usual one - z's bottom bar ends like Z's)
   for(let m=0;m<n;m++){const c0=ra+m*(D+g);x.dashes.push(c0+D/2);
    const seg=[];for(let t=c0;t<c0+D;t+=3)seg.push(at(x.i,t));seg.push(at(x.i,c0+D));
    if(curChar==='Q'&&x.i===0&&smp[1]&&seg.some(q=>smp[1].some(r=>Math.hypot(r.x-q.x,r.y-q.y)<14)))continue;   // Q: circle steps aside for the tail
    if(!CROSS_OK.has(curChar)&&!(curChar==='Q'&&x.i===1)&&seg.some(q=>dashPts.some(r=>r.i!==x.i&&Math.hypot(r.x-q.x,r.y-q.y)<11)))continue;   // (Q, t, f, X, x: a straight crossing keeps its dashes)   // no dash across another stroke's dash (f, t crossings)
    seg.forEach(q=>dashPts.push({x:q.x,y:q.y,i:x.i}));
    const el=add('path',{class:'guide2',d:seg.map((q,k)=>`${k?'L':'M'}${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join('')});el.style.strokeDasharray='none';x.els.push({c:c0+D/2,el,seg});}
   });
  });
  shown.forEach(x=>{const g=x.head;if(!g)return;add('path',{class:'arrow2',d:`M${g.l1.x.toFixed(1)} ${g.l1.y.toFixed(1)}L${g.tip.x.toFixed(1)} ${g.tip.y.toFixed(1)}L${g.l2.x.toFixed(1)} ${g.l2.y.toFixed(1)}`});});
  // number badge: on the dashes of the stroke's first shown line, on the dash nearest its middle (it covers that dash whole),
  // away from the dots, the other badges and the other strokes
  const firstOf={};shown.forEach(x=>{if(!firstOf[x.i])firstOf[x.i]=x;});
  Object.values(firstOf).forEach(x=>{if(!x.dashes)return;
   // the badge goes half way between the start and the first place where another stroke starts on this line (A 1 above 3's
   // dot, F 1 between the top and 3's dot, f 1 above the bar), otherwise half way along the line
   let lim=x.end;if(BADGE_BEFORE_CROSS.has(curChar))for(let t=x.a+30;t<x.end;t+=3){const q=at(x.i,t);if(dots.some(d=>!d.strokes.includes(paths.indexOf(ink[x.i]))&&Math.hypot(d.x-q.x,d.y-q.y)<16)
     ||smp.some((S,j)=>j<x.i&&S.some(r=>Math.hypot(r.x-q.x,r.y-q.y)<6))&&false){lim=t;break;}}
   if(BADGE_BEFORE_CROSS.has(curChar))for(let t=x.a+30;t<lim;t+=3){const q=at(x.i,t);if(smp.some((S,j)=>("XxYy".includes(curChar)?j!==x.i:j>x.i)&&S[0]&&Math.hypot(S[0].x-q.x,S[0].y-q.y)>20&&S.some(r=>Math.hypot(r.x-q.x,r.y-q.y)<5))){lim=t;break;}}
   // a stroke that turns a sharp corner (K 2, L, M 2, N 2): the badge goes on its first leg
   {const dirAt=t=>{const a=at(x.i,t-5),b=at(x.i,t+5);return Math.atan2(b.y-a.y,b.x-a.x);};
    for(let t=x.a+40;t<lim-20;t+=3){const d=dirAt(t+6)-dirAt(t-6);if(Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))>0.9){lim=t-10;break;}}}
   const mid=(x.a+lim)/2;
   const roomy=(c,r)=>{for(let k=0;k<12;k++){const a=k*Math.PI/6;if(!inside(c.x+Math.cos(a)*r,c.y+Math.sin(a)*r))return false;}return true;};   // badge inside the letter
   const ok=c=>roomy(c,15)&&dots.concat(nums).every(d=>Math.hypot(d.x-c.x,d.y-c.y)>44)&&smp.every((S,j)=>j===x.i||S.every(r=>Math.hypot(r.x-c.x,r.y-c.y)>30))&&heads.every(h=>h.pts.every(r=>Math.hypot(r.x-c.x,r.y-c.y)>28));
   const top=()=>{let bt=x.a,by=1e9;for(let t=x.a;t<=x.end;t+=3){const q=at(x.i,t);if(q.y<by){by=q.y;bt=t;}}return [bt];};
   const order=NUM_NEAR_START.has(curChar)?x.dashes.slice():NUM_AT_TOP.has(curChar)?top():x.dashes.slice().sort((a,b)=>Math.abs(a-mid)-Math.abs(b-mid));let t=order.find(c=>ok(at(x.i,c)));
   // z: a smaller badge right in the middle of its short top bar (user mark)
   if(curChar==='z'&&x.i===0){t=null;const q0=at(x.i,mid+10);order.length=0;var zq=q0;}
   if(curChar==='s'){let bt=null,bx=1e9;for(let tt=x.a;tt<(x.a+x.end)/2;tt+=2){const qq=at(x.i,tt);if(qq.x<bx){bx=qq.x;bt=tt;}}if(bt!=null)t=bt-10;}
   // no room on a short line (f bar): a smaller badge on the line right after its dot, still inside the letter
   // Y, y: badge 2 at the same height as badge 1 on the other arm (user mark)
   if(curChar==='H'&&x.i===2)t=ink[2].getTotalLength()/2;
   // 12/24 U (user mark): badge 1 at the bottom of the bowl, half way between the two stems
   if(curChar==='U'){const xm=(at(0,0).x+at(0,ink[0].getTotalLength()).x)/2;let bd=1e9;for(let tt=x.a+20;tt<x.end-20;tt+=1){const dd=Math.abs(at(0,tt).x-xm);if(dd<bd){bd=dd;t=tt;}}}
   // 12/24 A: badges 1 and 2 level with each other, half way from the top dot down to the bar; badge 3 in the middle of the bar
   if(curChar==='A'){if(x.i===2)t=ink[2].getTotalLength()/2;else{const y=(at(x.i,0).y+at(2,0).y)/2;let bd=1e9;for(let tt=x.a+20;tt<x.end-20;tt+=1){const dd=Math.abs(at(x.i,tt).y-y);if(dd<bd){bd=dd;t=tt;}}}}
   // f bar (user picture): a full-size badge 2 just past the dot, a little over half way to the crossing
   if(curChar==='f'&&x.i===1){let tc=null,bd=1e9;for(let tt=x.a;tt<x.end;tt+=1){const qq=at(1,tt);smp[0].forEach(r=>{const dd=Math.hypot(r.x-qq.x,r.y-qq.y);if(dd<bd){bd=dd;tc=tt;}});}if(tc!=null)t=Math.max(0,x.a)+(tc-Math.max(0,x.a))*.53;}
   // x (user mark): badge 1 full size half way between its dot and the crossing (badge 2 then sits level with it)
   if(curChar==='x'&&x.i===0){let tc=null,bd=1e9;for(let tt=Math.max(0,x.a);tt<x.end;tt+=1){const qq=at(0,tt);smp[1].forEach(r=>{const dd=Math.hypot(r.x-qq.x,r.y-qq.y);if(dd<bd){bd=dd;tc=tt;}});}if(tc!=null)t=Math.max(0,x.a)+(tc-Math.max(0,x.a))*.46;}
   if('YyXxHD'.includes(curChar)&&x.i===1&&nums.length){let bt=null,bd=1e9;for(let tt=x.a+20;tt<x.end-20;tt+=2){const dd=Math.abs(at(x.i,tt).y-nums[0].y);if(dd<bd){bd=dd;bt=tt;}}if(bt!=null){t=bt;}}
   if(t!=null&&x.els&&x.runs&&(!x.dashes.some(c=>Math.abs(c-t)<3)||curChar==='H'&&x.i===2))relay(x,t);
   x.badgeT=t;
   let q,small=false;if(typeof zq!=='undefined'&&zq&&curChar==='z'&&x.i===0){q=zq;small=true;}else if(t!=null)q=at(x.i,t);else{for(let tt=x.a+24;tt<x.end-20;tt+=2){const c=at(x.i,tt);
     if(roomy(c,11)&&dots.every(d=>Math.hypot(d.x-c.x,d.y-c.y)>=25)&&heads.every(h=>h.pts.every(r=>Math.hypot(r.x-c.x,r.y-c.y)>=20))){q=c;small=true;break;}}
    if(!q)q=at(x.i,order[0]);}let rr=small?14:18;if(curChar==='x')rr=15;if(curChar==='e'){const e1=edge(q.x,q.y,0,-1,80),e2=edge(q.x,q.y,0,1,80);q={x:q.x,y:q.y+(e2-e1)/2};rr=Math.min(rr,(e1+e2)/2-4);}   // e (user mark): badge in the middle of the band, clear of both edges
    nums.push(q);add('circle',{class:'num2',cx:q.x,cy:q.y,r:rr});const tx=add('text',{x:q.x,y:q.y+rr*.42,class:'number num2t'});if(rr<18&&!small)tx.style.fontSize=Math.round(rr*1.25)+'px';tx.textContent=x.i+1;if(small)tx.style.fontSize='17px';});
  // 12/23 f (user picture): the stem and the bar each have a dash centred on the crossing, so the two lines run through it
  // as a "+"; between the badge and the crossing the dashes are spread evenly, so no gap opens beside either
  if(curChar==='f'){const bar=shown.find(x=>x.i===1),stem=shown.filter(x=>x.i===0).pop();
   if(bar&&stem&&bar.runs&&stem.runs){const near=(x,y)=>{let bt=null,bd=1e9;for(let t=x.a;t<=x.end;t+=1){const q=at(x.i,t);const dd=Math.hypot(q.x-y.x,q.y-y.y);if(dd<bd){bd=dd;bt=t;}}return [bt,bd];};
    let best=null;for(let t=stem.a;t<=stem.end;t+=2){const q=at(0,t);const [tb,dd]=near(bar,q);if(!best||dd<best[2])best=[t,tb,dd];}
    if(best&&best[2]<4){stem.fixT=[best[0]];relay2(stem,[stem.badgeT,best[0]].filter(v=>v!=null));relay2(bar,[bar.badgeT,best[1]].filter(v=>v!=null));
     const g0=bar.els[0]&&bar.els[0].el.parentNode;if(g0)g0.querySelectorAll('.num2:not([data-case]),.num2t:not([data-case])').forEach(e=>g0.appendChild(e));}}}
  // 12/24 A, E, F: where another stroke's dot sits on the first stroke, that stroke's dashes are laid evenly from its badge to
  // the dot and none lies half under it
  if('AEF'.includes(curChar)){const x=shown.find(v=>v.i===0),own=paths.indexOf(ink[0]);if(x&&x.badgeT!=null&&x.runs){const ts=[];
    dots.forEach(d=>{if(d.strokes.includes(own))return;let bt=null,bd=8;for(let t=x.a;t<x.end-14;t+=1){const q=at(0,t),dd=Math.hypot(q.x-d.x,q.y-d.y);if(dd<bd){bd=dd;bt=t;}}if(bt!=null)ts.push(bt);});
    if(ts.length){x.fixT=ts;relay2(x,[x.badgeT,...ts]);x.els=x.els.filter(o=>{if(ts.some(t=>Math.abs(o.c-t)<4)){o.el.remove();return false;}return true;});
     const g0=x.els[0]&&x.els[0].el.parentNode;if(g0)g0.querySelectorAll('.arrow2:not([data-case]),.num2:not([data-case]),.num2t:not([data-case])').forEach(e=>g0.appendChild(e));}}}
  // 12/24 (user picture): every arrow is one piece - a dash runs right into the head. Where the last dash stopped short of the
  // tip (A 3, E 1, F 1, f 1, s, x, Y 2) the dashes after the last fixed place (badge, crossing, another dot) are spread again
  shown.forEach(x=>{if(!x.head||!x.els||!x.els.length)return;const tip=x.head.tip;
   if(x.els.some(o=>{const q=o.seg[o.seg.length-1];return Math.hypot(q.x-tip.x,q.y-tip.y)<4;}))return;
   let an=Math.max(x.badgeT!=null?x.badgeT:x.a,...(x.fixT||[]));
   if(x.crossAt!=null)an=x.crossAt-14;   // (stroke 2 of x leaves a gap at the crossing: its next dash starts 9 past it)
   else if(curChar==='x'){let bt=null,bd=1e9;x.els.forEach(o=>{const q=at(x.i,o.c);smp[1].forEach(r=>{const d=Math.hypot(r.x-q.x,r.y-q.y);if(d<bd){bd=d;bt=o.c;}});});if(bt!=null&&bt>an)an=bt;}
   const P=an+9,S=x.end-P;let n=Math.max(1,Math.round(S/32));if(n>1&&S/n<26)n--;const g=Math.min(20,Math.max(11,S/n*14/32)),d=S/n-g;
   x.els=x.els.filter(o=>{if(o.c>an+1){o.el.remove();return false;}return true;});
   for(let m=0;m<n;m++){const c0=P+m*(d+g)+g,c1=m===n-1?x.end:c0+d,seg=[];for(let v=c0;v<c1;v+=3)seg.push(at(x.i,v));seg.push(at(x.i,c1));
    const el=add('path',{class:'guide2',d:seg.map((q,k)=>`${k?'L':'M'}${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join('')});el.style.strokeDasharray='none';x.els.push({c:(c0+c1)/2,el,seg});}
   const g0=x.els[0].el.parentNode;g0.querySelectorAll('.arrow2:not([data-case]),.num2:not([data-case]),.num2t:not([data-case])').forEach(e=>g0.appendChild(e));});
  dotBadges.forEach(b=>{add('circle',{class:'num2',cx:b.x,cy:b.y,r:18});add('text',{x:b.x,y:b.y+7.5,class:'number num2t'}).textContent=b.i+1;});
  dots.forEach(d=>add('circle',{class:'start-dot',cx:d.x,cy:d.y,r:10,'data-strokes':d.strokes.join(' '),'data-key':`${curChar}${d.strokes[0]}`}));
 }
 // 12/23: lay a line's dashes again so one dash is centred under its badge (no uneven gap beside a moved badge);
 // the run holding the badge is filled outward from it, a short end piece stays as a shorter dash
 function relay(x,t){
  const run=x.runs.find(([a,b])=>t>=a-2&&t<=b+2);if(!run)return;const [ra,rb]=run;
  x.els=x.els.filter(o=>{if(o.c>=ra-1&&o.c<=rb+1){o.el.remove();return false;}return true;});
  x.dashes=x.dashes.filter(c=>c<ra-1||c>rb+1);
  const cg=x.crossAt;
  const lay=(c0,c1)=>{if(cg!=null){if(c0<cg+9&&c1>cg-9){if(c0<cg-9)c1=cg-9;else if(c1>cg+9)c0=cg+9;else return;}}
   if(c1-c0<7)return;x.dashes.push((c0+c1)/2);const seg=[];for(let u=c0;u<=c1+.01;u+=3)seg.push(chartAt(x.i,Math.min(u,c1)));
   const el=add('path',{class:'guide2',d:seg.map((q,k)=>`${k?'L':'M'}${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join('')});el.style.strokeDasharray='none';x.els.push({c:(c0+c1)/2,el,seg});};
  const D=18,G=14;
  lay(Math.max(ra,t-D/2),Math.min(rb,t+D/2));
  if(curChar==='U'){   // 12/24: from the badge at the bottom both sides alike, the last dash running into the arrow head
   for(const [len,f] of [[rb-t-D/2,(a,b)=>lay(t+D/2+a,t+D/2+b)],[t-D/2-ra,(a,b)=>lay(t-D/2-b,t-D/2-a)]]){const n=Math.max(1,Math.round(len/(D+G))),g=(len-n*D)/n;for(let m=0;m<n;m++)f(m*(D+g)+g,(m+1)*(D+g));}return;}
  if(curChar==='H'&&x.i===2){   // 12/24 (user picture): the bar's arrow like all the others - a whole dash runs right to its tip, the dashes before it evenly spread
   const B=rb-t-D/2-D,n=Math.max(1,Math.round((B-G)/(D+G))),d=D-2,g=(B-n*d)/(n+1);for(let m=0;m<n;m++)lay(t+D/2+g+m*(d+g),t+D/2+(m+1)*(d+g));lay(rb-D,rb);
   const W=t-D/2-ra,k=Math.max(1,Math.round(W/(D+G))),e=D-3,h=(W-k*e)/k;for(let m=0;m<k;m++)lay(ra+m*(e+h),ra+m*(e+h)+e);return;}   // (and the first dash starts right after the start dot, no hole there)
  else for(let c0=t+D/2+G;c0<rb-3;c0+=D+G)lay(c0,Math.min(rb,c0+D));
  if(curChar==='s'||(curChar==='A'&&x.i===2)){   // 12/24 (user picture): from the badge back to the start dot the dashes are spread evenly, so no wide gap is left after the dot
   const B=t-D/2-(ra+2),n=Math.max(1,Math.round(B/(D+G))),g=Math.min(G,Math.max(9,(B-n*D)/n)),d=(B-n*g)/n;for(let m=0;m<n;m++)lay(ra+2+m*(d+g),ra+2+m*(d+g)+d);return;}
  for(let c1=t-D/2-G;c1>ra+3;c1-=D+G)lay(Math.max(ra,c1-D),c1);
 }
 // dashes centred on each anchor (badge, crossing); evenly spread between anchors, the usual pitch outside them
 function relay2(x,an){an=an.slice().sort((a,b)=>a-b);const run=x.runs.find(([a,b])=>an[0]>=a-2&&an[0]<=b+2);if(!run)return;const [ra,rb]=run;
  x.els=x.els.filter(o=>{if(o.c>=ra-1&&o.c<=rb+1){o.el.remove();return false;}return true;});x.dashes=x.dashes.filter(c=>c<ra-1||c>rb+1);
  const D=18,G=14,cs=[];
  an.forEach((a,k)=>{cs.push(a);if(k<an.length-1){const L=an[k+1]-a,n=Math.max(1,Math.round(L/(D+G)));for(let m=1;m<n;m++)cs.push(a+L*m/n);}});
  for(let c=an[an.length-1]+D+G;c-D/2<rb-3;c+=D+G)cs.push(c);for(let c=an[0]-D-G;c+D/2>ra+3;c-=D+G)cs.push(c);
  cs.forEach(c=>{const c0=Math.max(ra,c-D/2),c1=Math.min(rb,c+D/2);if(c1-c0<7)return;x.dashes.push((c0+c1)/2);const seg=[];for(let u=c0;u<=c1+.01;u+=3)seg.push(chartAt(x.i,Math.min(u,c1)));
   const el=add('path',{class:'guide2',d:seg.map((q,k)=>`${k?'L':'M'}${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join('')});el.style.strokeDasharray='none';x.els.push({c:(c0+c1)/2,el,seg});});
 }
 let chartAt=null;
 function chartMarks(data){
  // 12/21 (B, b feedback): the dashed guide is cut wherever an earlier stroke - or an earlier part of the same stroke
  // (b's retraced stem) - already runs, so dashes and arrows never lie on top of each other. Every visible piece ends with
  // an arrow head (B 2: one after each bowl, like the chart). The number sits right after its stroke's start (chart).
  const ink=paths.slice(-data.length),first=ink[0];
  const glL=[...group.querySelectorAll('.poly-glyph')].pop(),[lgx,lgy,lgk]=glL.getAttribute('transform').match(/-?[\d.]+/g).map(Number),ptL=svg.createSVGPoint();
  const insideL=(x,y)=>{ptL.x=(x-lgx)/lgk;ptL.y=(y-lgy)/lgk;return glL.isPointInFill(ptL);};
  const dots=[],nums=[],heads=[],shownPts=[],pieceList=[],numJobs=[];
  const starts=ink.map(p=>p.getPointAtLength(0));
  const STEP=3;
  const smp=ink.map(p=>{const L=p.getTotalLength(),o=[];for(let t=0;t<=L;t+=STEP){const q=p.getPointAtLength(t);o.push({x:q.x,y:q.y,t});}const q=p.getPointAtLength(L);o.push({x:q.x,y:q.y,t:L});return o;});
  const hw=data.map(s=>(s.dot?76:s.w/1.35)/2);
  const under=(el)=>group.insertBefore(el,first);   // guides go under the paint
  data.forEach((s,i)=>{
   const p=ink[i],L=p.getTotalLength();let sh=Math.min(L/3,DOT_SHIFT[curChar]||0);const a=p.getPointAtLength(sh);
   p.dataset.start=sh;   // tracing also starts here
   let ext0=0;
   if(DOT_AT[curChar]&&i===0){const [fx,fy]=DOT_AT[curChar],nx=lgx+fx*lgk,ny=lgy+fy*lgk;ext0=Math.hypot(nx-a.x,ny-a.y);a.x=nx;a.y=ny;p.dataset.sx=a.x;p.dataset.sy=a.y;}
   else if(DOT_TO_END.has(curChar)){   // walk back from the path start, staying 16px inside the letter edge
    const b0=p.getPointAtLength(Math.min(6,L)),ux=a.x-b0.x,uy=a.y-b0.y,ul=Math.hypot(ux,uy)||1;
    const clear=(x,y)=>{for(let k=0;k<12;k++){const t=k*Math.PI/6;if(!insideL(x+Math.cos(t)*(curChar==='c'?24:20),y+Math.sin(t)*(curChar==='c'?24:20)))return false;}return true;};   // dot r10 + 10px all round (c 14px: its end is thin)
    while(ext0<60&&clear(a.x+ux/ul*(ext0+3),a.y+uy/ul*(ext0+3)))ext0+=3;
    if(!ext0&&!clear(a.x,a.y)){let t=0;while(t<60&&!clear(p.getPointAtLength(t).x,p.getPointAtLength(t).y))t+=3;sh=t;const q=p.getPointAtLength(t);a.x=q.x;a.y=q.y;p.dataset.start=sh;}
    a.x+=ux/ul*ext0;a.y+=uy/ul*ext0;p.dataset.sx=a.x;p.dataset.sy=a.y;}
   // one dot per start place; it remembers its strokes and hides once they are all written (12/21)
   let dot=dots.find(d=>Math.hypot(d.x-a.x,d.y-a.y)<14);if(!dot){dot={x:a.x,y:a.y,strokes:[]};dots.push(dot);}dot.strokes.push(paths.indexOf(p));
   if(s.dot)return;
   // covered = on a dashed guide already shown: an earlier stroke's, or an earlier part of this stroke that the stroke
   // comes back over (path distance much longer than the straight distance: b's retraced stem, a's stem over its bowl start)
   const S2=smp[i],cov=[],why=[];let lead=true;const visIdx=[];
   for(let k=0;k<S2.length;k++){const q=S2[k];
    const byOther=shownPts.some(r=>Math.hypot(r.x-q.x,r.y-q.y)<r.hw*(r.par?.45:.9));
    const bySelf=!byOther&&visIdx.some(m=>{const r=S2[m],d=Math.hypot(r.x-q.x,r.y-q.y);return d<hw[i]*.9&&q.t-r.t>d*1.5+12;});
    let c=byOther||bySelf;
    if(lead&&c)c=false;else if(!c)lead=false;   // the start always shows, even where it begins inside another stroke (B 2, A 2)
    cov.push(c);why.push(c&&bySelf);if(!c)visIdx.push(k);
   }
   const byO=S2.map((q,k)=>cov[k]&&!why[k]);
   for(let k=0;k<S2.length;){
    if(!cov[k]){k++;continue;}let e=k;while(e<S2.length&&cov[e])e++;
    // only when the whole hidden stretch is another stroke's (nothing of its own, unlike B's middle)
    if(k>2&&e<S2.length-3&&byO.slice(k,e).every(Boolean)){const d1=Math.atan2(S2[k].y-S2[k-3].y,S2[k].x-S2[k-3].x),d2=Math.atan2(S2[e+2].y-S2[e-1].y,S2[e+2].x-S2[e-1].x);
     if(Math.abs(((d1-d2+Math.PI*3)%(Math.PI*2))-Math.PI)<Math.PI/3)for(let m=k;m<e;m++)cov[m]=false;}   // goes straight through
    k=e;
   }
   // a retrace shows its long pass: when the hidden later pass is much longer than the earlier pass it lies on
   // (a: short way up the stem, long way down), show the later one and hide the earlier one instead (b keeps its stem)
   for(let k=0;k<S2.length;){
    if(!why[k]){k++;continue;}let e=k;while(e<S2.length&&why[e])e++;
    const run=S2.slice(k,e),under=[];
    for(let m=0;m<k;m++)if(!cov[m]&&run.some(r=>Math.hypot(r.x-S2[m].x,r.y-S2[m].y)<hw[i]*.35))under.push(m);
    const runLen=run[run.length-1].t-run[0].t,underLen=under.length*STEP;
    if(underLen>0&&(runLen>=underLen*1.5||(runLen>=underLen*.75&&runLen>150))){   // the later pass is clearly longer, or a long stem (a, d: down the stem) - show it; b's way back up and B's middle keep the first pass
     // show the long later pass; inside it, a part that is gone over again later (a: up the stem, then down) stays hidden
     for(let m=k;m<e;m++){const q=S2[m];
      cov[m]=false;for(let n=m+1;n<e;n++){const r=S2[n],d=Math.hypot(r.x-q.x,r.y-q.y);if(d<hw[i]*.5&&r.t-q.t>d*1.5+12){cov[m]=true;break;}}
      why[m]=false;}
     // the earlier pass right underneath it is not drawn twice (a: from the start dot up the stem to the bowl)
     if(runLen>150)under.forEach(m=>{if(S2[m].t<S2[k].t&&run.some(r=>Math.hypot(r.x-S2[m].x,r.y-S2[m].y)<hw[i]*.3))cov[m]=true;});
    }
    k=e;
   }
   S2.forEach((q,k)=>{if(!cov[k])shownPts.push({x:q.x,y:q.y,hw:hw[i],par:curChar==='d'});});
   const pieces=[];let cur=null;
   smp[i].forEach((q,k)=>{if(!cov[k]&&q.t>=sh){if(!cur){cur=[];pieces.push(cur);}cur.push(q);}else cur=null;});   // nothing before a moved start dot (C, c)
   // a piece that starts where the stroke turns back (a: top of the stem) reaches up to the end of the letter shape
   const gl=[...group.querySelectorAll('.poly-glyph')].pop(),[gx,gy,gk]=gl.getAttribute('transform').match(/-?[\d.]+/g).map(Number),pt=svg.createSVGPoint();
   const inside=(x,y)=>{pt.x=(x-gx)/gk;pt.y=(y-gy)/gk;return gl.isPointInFill(pt);};   // board point -> letter units
   pieces.forEach(pc=>{if(pc.length<12)return;
    // where the piece (or the hidden part just before it) turns back within its first steps, start it at the turn
    const k0=S2.indexOf(pc[0]);let turn=-1;
    for(let j=Math.max(0,k0-8);j<k0+8&&j+2<S2.length;j++){const u=S2[Math.max(0,j-1)],v=S2[j],w=S2[j+2];
     if((v.x-u.x)*(w.x-v.x)+(v.y-u.y)*(w.y-v.y)<0){turn=j;break;}}
    if(turn<0)return;
    const tk=pc.findIndex(q=>q.t>=S2[turn].t);if(tk<0)return;pc.splice(0,tk);
    const a0=pc[0],a1=pc[Math.min(3,pc.length-1)],dout=Math.atan2(a1.y-a0.y,a1.x-a0.x);
    const ux=-Math.cos(dout),uy=-Math.sin(dout);let ext=0;while(ext<30&&inside(a0.x+ux*(ext+3+16),a0.y+uy*(ext+3+16)))ext+=3;
    if(ext>0)pc.unshift({x:a0.x+ux*ext,y:a0.y+uy*ext,t:a0.t-ext});});
   if(ext0&&pieces[0]&&pieces[0][0].t<8)pieces[0].unshift({x:a.x,y:a.y,t:-ext0});   // dashes begin at the dot out on the end
   const shown=pieces.filter(pc=>pc[pc.length-1].t-pc[0].t>=24);
   shown.forEach((pc,n)=>{
    add('path',{class:'guide2',d:pc.map((q,k)=>`${k?'L':'M'}${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join('')});   // above the paint (reference game)
    pieceList.push({pc,i,next:shown[n+1]});
   });
   numJobs.push({i,sh});
  });
  // arrow heads: the last stroke first, so a later stroke keeps its head at its end (d, a: the stem's ↓ at the bottom)
  // and an earlier one steps back along its own path when it would sit on it
  const head=(pc,k)=>{const e=pc[k],b=pc[Math.max(0,k-9)];if(e.y<b.y)return; // feedback: remove arrows that point upward
   const ang=Math.atan2(e.y-b.y,e.x-b.x);
   const tip={x:e.x-Math.cos(ang)*3,y:e.y-Math.sin(ang)*3},hl=17,spread=.72;heads.push(e);
   add('path',{class:'arrow2',d:`M${tip.x-hl*Math.cos(ang-spread)} ${tip.y-hl*Math.sin(ang-spread)}L${tip.x} ${tip.y}L${tip.x-hl*Math.cos(ang+spread)} ${tip.y-hl*Math.sin(ang+spread)}`});};
  // order: pieces that end in a long straight run (stems) place their head first - B 1, b, a, d keep the stem's ↓ at the bottom
  const straightRun=(pc,n)=>{if(n<4)return 0;const d0=Math.atan2(pc[n].y-pc[n-3].y,pc[n].x-pc[n-3].x);let k=n-3;
   while(k>3){const d=Math.atan2(pc[k].y-pc[k-3].y,pc[k].x-pc[k-3].x);if(Math.abs(((d-d0+Math.PI*3)%(Math.PI*2))-Math.PI)>.18)break;k-=3;}return pc[n].t-pc[k].t;};
  const straightEnd=pc=>{let m=0;for(let n=pc.length-1;n>=Math.max(4,pc.length-13);n--)m=Math.max(m,straightRun(pc,n));return m;};   // (b: a few samples may already turn back up)
  pieceList.map(o=>({...o,st:straightEnd(o.pc)})).sort((x,y)=>y.st-x.st).forEach(({pc,i,next})=>{
   const end=pc[pc.length-1];
   if(next&&Math.hypot(next[0].x-end.x,next[0].y-end.y)<hw[i]*2.2){
    // the stroke runs straight on into its next piece - no head here; a long curve shows its way in the middle
    if(end.t-pc[0].t>220){const k=Math.round(pc.length*.55);head(pc,k);}
    return;
   }
   let k=pc.length-1;while(k>6&&(heads.some(h=>Math.hypot(h.x-pc[k].x,h.y-pc[k].y)<46)||starts.some((st,j)=>j!==i&&Math.hypot(st.x-pc[k].x,st.y-pc[k].y)<30)))k-=3;
   head(pc,k);
  });
  // numbers right after each start (chart), on the first free spot along the stroke
  numJobs.forEach(({i,sh})=>{
   const free=q=>dots.concat(nums).every(d=>Math.hypot(d.x-q.x,d.y-q.y)>44)&&heads.every(h=>Math.hypot(h.x-q.x,h.y-q.y)>40)
     &&smp.every((o,j)=>j===i||o.every(r=>Math.hypot(r.x-q.x,r.y-q.y)>Math.max(34,hw[j]*.9)))
     &&smp[i].every(r=>Math.abs(r.t-q.t)<80||Math.hypot(r.x-q.x,r.y-q.y)>36);
   let at=null;for(const q of smp[i]){if(q.t<Math.max(48,sh+40,NUM_MIN[curChar]||0))continue;if(free(q)){at=q;break;}}
   if(!at){const st=smp[i][0],nx=smp[i][Math.min(smp[i].length-1,6)],ang=Math.atan2(nx.y-st.y,nx.x-st.x);
    for(const off of [Math.PI/2,-Math.PI/2,Math.PI]){const q={x:st.x+Math.cos(ang+off)*36,y:st.y+Math.sin(ang+off)*36,t:0};
     if(dots.concat(nums).every(d=>Math.hypot(d.x-q.x,d.y-q.y)>30)&&smp.every((o,j)=>j===i||o.every(r=>Math.hypot(r.x-q.x,r.y-q.y)>30))){at=q;break;}}}
   if(!at)at=smp[i][Math.min(smp[i].length-1,20)];
   nums.push(at);
   add('circle',{class:'num2',cx:at.x,cy:at.y,r:18});
   add('text',{x:at.x,y:at.y+7.5,class:'number num2t'}).textContent=i+1;
  });
  dots.forEach(d=>add('circle',{class:'start-dot',cx:d.x,cy:d.y,r:10,'data-strokes':d.strokes.join(' '),'data-key':`${curChar}${d.strokes[0]}`}));
 }
 // 12/15: demo hotspots. alphabet.js sizes them from the old per-stroke tracks (one track per stroke); here each
 // letter is a single shape, so the tap areas are recomputed from the letter outlines (SVG 1280x800 -> %).
 const baseRender=render;
 render=function(n){
  baseRender(n);
  const c=alphabet[n],PL=pairLayout(c),pad=30;
  [[c,PL.xu,'.upper'],[c.toLowerCase(),PL.xl,'.lower']].forEach(([ch,x0,sel])=>{
   const b=bbox(ch),l=x0+b.x*K,t=BASE+b.y*K,w=b.width*K,h=b.height*K;
   Object.assign(document.querySelector(sel).style,{left:(l-pad)/12.8+'%',top:(t-pad)/8+'%',width:(w+2*pad)/12.8+'%',height:(h+2*pad)/8+'%',margin:'0'});
  });
 };
 render(typeof index==='number'?index:0);
})();
