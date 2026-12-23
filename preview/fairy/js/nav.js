// ABC Magic navigation (상세기획 updated #2, #4, #6) using "FPR K_Navigation List.xlsx".
// Lesson list = sheet "Lesson", column "Lessons Menu (Letter Writing)".
// Short a/i/o/e/u lessons write Aa/Ii/Oo/Ee/Uu; Lesson 24 is shown and written as Qq (12/10 decision).
// Lessons 27-30 are "비활성화" in the sheet and are left out entirely (12/10 decision). Current lesson comes from ?lesson=N (default 1)
// until the platform tells us how it passes the lesson.
(function(){
  const LESSONS=[
    [1,'Mm','M'],[2,'Short a','A'],[3,'Ss','S'],[4,'Tt','T'],[5,'Pp','P'],
    [6,'Nn','N'],[7,'Short i','I'],[8,'Cc','C'],[9,'Ff','F'],[10,'Dd','D'],
    [11,'Hh','H'],[12,'Short o','O'],[13,'Rr','R'],[14,'Bb','B'],[15,'Ll','L'],
    [16,'Kk','K'],[17,'Short e','E'],[18,'Gg','G'],[19,'Ww','W'],[20,'Xx','X'],
    [21,'Vv','V'],[22,'Short u','U'],[23,'Jj','J'],[24,'Qq','Q'],[25,'Yy','Y'],
    [26,'Zz','Z'],
  ].map(([n,title,letter])=>({n,title,letter}));
  const enabled=LESSONS.filter(l=>l.letter);              // Lesson 1-26
  const byN=n=>LESSONS.find(l=>l.n===n);
  const ROWS=5;                                            // up to 5 rows visible, then scroll (#2)

  const q=new URLSearchParams(location.search);
  let lessonNo=parseInt(q.get('lesson')||'1',10);
  if(!byN(lessonNo)||!byN(lessonNo).letter)lessonNo=1;
  let navMode='lessons';                                   // which tab ◀▶ follow (#6)

  document.head.insertAdjacentHTML('beforeend',`<style>
    #lessons-panel{width:clamp(150px,19%,250px);padding:8px}
    #lessons-panel .nav-list,#alphabet-panel .nav-list{max-height:calc(${ROWS} * 2.7em + 6px);overflow-y:auto;scrollbar-gutter:stable;font-size:clamp(11px,1.35vw,17px)}
    #lessons-panel .nav-list::-webkit-scrollbar,#alphabet-panel .nav-list::-webkit-scrollbar{width:9px}
    #lessons-panel .nav-list::-webkit-scrollbar-thumb,#alphabet-panel .nav-list::-webkit-scrollbar-thumb{background:#9ed4ee;border-radius:6px}
    #lessons-panel .nav-list::-webkit-scrollbar-track,#alphabet-panel .nav-list::-webkit-scrollbar-track{background:#eef8fd;border-radius:6px}
    .nav-item{display:flex;align-items:center;gap:.5em;width:100%;height:2.5em;min-height:0;margin:0 0 .2em;padding:0 .7em;border:0;border-radius:10px;background:transparent;color:#354d70;font:inherit;font-weight:700;text-align:left;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .nav-item span{color:#3a7eaf;font-weight:600}
    .nav-item:hover{background:#eef8fd}
    .nav-item[aria-selected=true]{background:#327ab4;color:#fff}
    .nav-item[aria-selected=true] span{color:#fff}
    .nav-item:disabled{display:flex;opacity:.4;cursor:default}
    #alphabet-panel .nav-item{min-height:0;font-size:inherit;background:transparent;color:#354d70}
    #alphabet-panel .nav-item[aria-selected=true]{background:#327ab4;color:#fff}
    #alphabet-panel{display:block;max-height:none;overflow:visible;width:clamp(120px,14%,190px);padding:8px;grid-template-columns:none}
    #alphabet-panel[hidden]{display:none}
    .tabs button[aria-pressed=true]{background:#327ab4;color:#fff}
  </style>`);

  const lessonsTab=document.querySelector('#lessons-tab'),abcTab=document.querySelector('#abc-tab');
  const lessonsPanel=document.querySelector('#lessons-panel'),abcPanel=document.querySelector('#alphabet-panel');
  const currentLetter=()=>alphabet[index];

  function goLetter(ch){render(alphabet.indexOf(ch));}

  function setTab(tab){navMode=tab;lessonsTab.setAttribute('aria-pressed',tab==='lessons');abcTab.setAttribute('aria-pressed',tab==='abc');}

  // Lessons list: Lesson 1 .. current lesson only (L1 shows L1, L2 shows L1-L2, ... ; L5 shows L1-L5).
  function buildLessons(){
    const list=document.createElement('div');list.className='nav-list';list.setAttribute('role','listbox');
    const linked=LESSONS.find(l=>l.n<=lessonNo&&l.letter===currentLetter());
    let sel=0;
    LESSONS.filter(l=>l.n<=lessonNo).forEach((l,i)=>{
      const b=document.createElement('button');b.className='nav-item';b.setAttribute('role','option');
      b.innerHTML=`Lesson ${l.n}: <span>${l.title}</span>`;
      const on=linked&&linked.n===l.n;b.setAttribute('aria-selected',!!on);if(on)sel=i;
      if(!l.letter)b.disabled=true;
      else b.onclick=e=>{e.stopPropagation();lessonNo=l.n;setTab('lessons');closeMenus();goLetter(l.letter);};
      list.append(b);
    });
    lessonsPanel.replaceChildren(list);
    list.scrollTop=list.scrollHeight;                     // current lesson at the bottom, previous 4 above
    return sel;
  }
  // ABC list: Aa-Zz, selected letter and the 4 before it visible (Aa-Dd start from Aa).
  function buildAbc(){
    const list=document.createElement('div');list.className='nav-list';list.setAttribute('role','listbox');
    alphabet.split('').forEach((c,i)=>{
      const b=document.createElement('button');b.className='nav-item';b.setAttribute('role','option');
      b.textContent=c+c.toLowerCase();b.setAttribute('aria-selected',c===currentLetter());
      b.onclick=e=>{e.stopPropagation();setTab('abc');closeMenus();render(i);};
      list.append(b);
    });
    abcPanel.replaceChildren(list);
    const top=list.children[Math.max(0,index-(ROWS-1))];
    list.scrollTop=(top.getBoundingClientRect().top-list.firstChild.getBoundingClientRect().top)/(window.ABC_FIT||1);
  }

  // Tabs: switching only changes the list; the active tab decides how ◀▶ move.
  lessonsTab.onclick=e=>{e.stopPropagation();const show=lessonsPanel.hidden;closeMenus();setTab('lessons');if(show){lessonsPanel.hidden=false;buildLessons();lessonsTab.setAttribute('aria-expanded',true);}updateArrows();};
  abcTab.onclick=e=>{e.stopPropagation();const show=abcPanel.hidden;closeMenus();setTab('abc');if(show){abcPanel.hidden=false;buildAbc();abcTab.setAttribute('aria-expanded',true);}updateArrows();};

  // #2 바깥 클릭 시 기존 화면 유지: while a menu is open, a touch outside it only closes the menu
  // (it must not start a demo, move letters or start tracing).
  let swallowClick=false;
  const menuOpen=()=>!lessonsPanel.hidden||!abcPanel.hidden;
  const inMenu=t=>t.closest('.tabs,#lessons-panel,#alphabet-panel');
  document.addEventListener('pointerdown',e=>{if(menuOpen()&&!inMenu(e.target)){e.stopPropagation();e.preventDefault();closeMenus();swallowClick=true;}},true);
  document.addEventListener('click',e=>{if(swallowClick){swallowClick=false;if(!inMenu(e.target)){e.stopPropagation();e.preventDefault();}}},true);

  // ◀▶: Lessons tab -> lesson order (L1 ◀ off, last enabled lesson L26 ▶ off); ABC tab -> alphabet order.
  function lessonStep(d){const i=enabled.findIndex(l=>l.n===lessonNo);return enabled[i+d]||null;}
  function updateArrows(){
    if(navMode==='abc'){previous.disabled=index===0;next.disabled=index===25;}
    else{previous.disabled=!lessonStep(-1);next.disabled=!lessonStep(1);}
  }
  function move(d){
    if(navMode==='abc'){const n=index+d;if(n>=0&&n<26)render(n);}
    else{const l=lessonStep(d);if(l){lessonNo=l.n;goLetter(l.letter);}}
  }
  next.onclick=()=>move(1);previous.onclick=()=>move(-1);

  const baseRender=render;
  render=function(n){baseRender(n);updateArrows();};

  // START -> the current lesson's target letter (#4).
  const letterParam=/^[a-z]$/i.test(q.get('letter')||'')?q.get('letter').toUpperCase():null;
  showLesson=function(){cover.hidden=true;lesson.hidden=false;SND.startBgm();
    if(letterParam){setTab('abc');goLetter(letterParam);}else{setTab('lessons');goLetter(byN(lessonNo).letter);}
    lesson.focus();};

  setTab('lessons');
  if(q.get('letter')&&/^[a-z]$/i.test(q.get('letter'))){setTab('abc');}
  const startLetter=navMode==='abc'?q.get('letter').toUpperCase():byN(lessonNo).letter;
  const traceHash=location.hash==='#trace';
  goLetter(startLetter);if(traceHash)setMode('trace');

  window.ABC_NAV={LESSONS,get lesson(){return lessonNo},get mode(){return navMode}};
})();
