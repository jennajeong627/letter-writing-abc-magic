// ABC Magic 별 내리기 (상세기획 updated #11·#12, 수업 플로어 A영역) - demo without the real platform link.
//
// Teacher screen (the theme HTML, e.g. B안_ABC Bakery.html): the star sends the current letter to the student tablets and then shows
// "completed / total" (12/11 decision: the teacher only sees how many students finished, e.g. 3 / 10).
// Pressing the star again ends the activity. No star sound (12/11 decision).
//
// Student tablet (<theme HTML>?view=student&student=Emma):
//   writing screen for the sent letter (same rules as the teacher screen, no menu / arrows / pencil / star)
//   ->  Complete  ->  saved. The waiting screen is the platform's own (12/11).
//   Saved per student and letter (#12): upper / lower error counts, in localStorage "abcmagic.results".
//
// Until the platform link exists, teacher and student talk through BroadcastChannel (same browser,
// separate tabs or windows). Students without an open tab are sample data and finish on their own.
(function(){
  const ROSTER=['Emma','James','Olivia','Noah','Sophia','Daniel','Emily','Lucas','Chloe','Oliver']; // #14 sample names
  const q=new URLSearchParams(location.search);
  const isStudent=(window.ABC_VIEW||q.get('view'))==='student';   // (12/24: the student page sets ABC_VIEW itself)
  const me=q.get('student')||ROSTER[0];
  let channel=null;
  try{channel=new BroadcastChannel('abc-magic-class');}catch(e){}
  const send=msg=>{try{channel&&channel.postMessage(msg);}catch(e){}};

  document.head.insertAdjacentHTML('beforeend',`<style>
    .class-pill{position:absolute;z-index:6;display:none;align-items:center;gap:.35em;padding:.25em .7em;border-radius:999px;
      background:#fff;border:3px solid #9ed4ee;color:#24376b;font-weight:800;font-size:clamp(14px,2vw,26px);
      box-shadow:0 4px 0 #cdeaf6,0 8px 16px #28466722;white-space:nowrap;pointer-events:none}
    .class-pill.show{display:flex}
    .class-pill .tick{display:grid;place-items:center;width:1.2em;height:1.2em;border-radius:50%;background:#47bd8f;color:#fff;font-size:.8em}
    .class-pill.all{border-color:#8fe0c4;background:#f1fcf7}
    @keyframes star-drop{0%{transform:translateY(0)}45%{transform:translateY(35%) scale(.85);opacity:.4}100%{transform:translateY(0);opacity:1}}
    .tool.star.dropping{animation:star-drop .7s ease-in-out}
    .tool.star.sent{filter:drop-shadow(0 0 10px #ffd34d) drop-shadow(0 0 18px #ffe58a)!important}
    #lesson .tool.star{cursor:pointer;opacity:1}
    /* student tablet */
    #lesson.student .tabs,#lesson.student #lessons-panel,#lesson.student #alphabet-panel,#lesson.student .prev,
    #lesson.student .play,#lesson.student .pencil,#lesson.student .star,#lesson.student .hotspot{display:none!important}
    .complete-btn{position:absolute;z-index:7;right:3.5%;bottom:5%;display:none;padding:.45em 1.2em;border:0;border-radius:999px;
      font:inherit;font-weight:800;font-size:clamp(18px,2.6vw,34px);color:#fff;cursor:pointer;
      background:linear-gradient(#5cd0f5,#1c9ed8);box-shadow:0 6px 0 #117db0,0 10px 18px #117db033}
    .complete-btn.show{display:block}
    .complete-btn:disabled{background:#c9d3dc;box-shadow:0 6px 0 #a8b4bf;cursor:default}
  </style>`);

  const RESULTS_KEY='abcmagic.results';
  function saveResult(r){try{const all=JSON.parse(localStorage.getItem(RESULTS_KEY)||'[]');all.push(r);localStorage.setItem(RESULTS_KEY,JSON.stringify(all));}catch(e){}}

  /* ---------------- student tablet ---------------- */
  // The waiting screen ("Look at the teacher.") is provided separately by the platform (12/11),
  // so this page opens straight on the writing screen.
  if(isStudent){
    lesson.classList.add('student');
    const done=document.createElement('button');done.className='complete-btn show';done.textContent='Complete';done.disabled=true;
    lesson.append(done);
    let active=null;   // {letter, lesson}
    function open(msg){
      active={letter:msg.letter,lesson:msg.lesson??null};render(alphabet.indexOf(msg.letter));setMode('trace');
      if(window.ABC_ERRORS)ABC_ERRORS.upper=ABC_ERRORS.lower=0;
      done.disabled=true;done.textContent='Complete';
    }
    // Complete becomes available once the whole pair (upper + lower) is written (#11).
    const baseFinish=finishStroke;
    finishStroke=function(p){baseFinish(p);if(active&&current>=paths.length)done.disabled=false;};
    const baseReset=document.querySelector('.reset').onclick;
    document.querySelector('.reset').onclick=e=>{baseReset&&baseReset(e);if(active)done.disabled=true;};
    done.onclick=()=>{
      if(!active||done.disabled)return;
      const r={student:me,letter:active.letter,lesson:active.lesson,upperErrors:ABC_ERRORS.upper,lowerErrors:ABC_ERRORS.lower,at:new Date().toISOString()};
      saveResult(r);send({type:'complete',...r});SND.done&&SND.done();
      done.disabled=true;active=null;   // label stays "Complete" (12/24: no check mark)
    };
    if(channel)channel.onmessage=({data:m})=>{
      if(m.to&&m.to!==me)return;
      if(m.type==='send')open(m);
      else if(m.type==='roll')send({type:'hello',student:me});
    };
    // open on the writing screen with the current letter (?letter= or the lesson's letter), skip the title
    cover.hidden=true;lesson.hidden=false;
    open({letter:alphabet[index],lesson:window.ABC_NAV?ABC_NAV.lesson:null});
    send({type:'hello',student:me});
    addEventListener('pagehide',()=>send({type:'bye',student:me}));
    window.ABC_CLASS={role:'student',student:me};
    return;
  }

  /* ---------------- teacher screen ---------------- */
  const star=document.querySelector('.tool.star');
  star.disabled=false;star.removeAttribute('disabled');
  const pill=document.createElement('div');pill.className='class-pill';pill.setAttribute('aria-live','polite');
  lesson.append(pill);
  const connected=new Set();
  let session=null;   // {letter, lesson, done:Set, timers:[]}
  const resultsView=window.createClassResults(lesson,connected);

  function placePill(){
    const L=lesson.getBoundingClientRect(),T=lesson.querySelector('.tabs').getBoundingClientRect();
    pill.style.right=(L.right-T.right)+'px';pill.style.top=(T.bottom-L.top+8)+'px';pill.style.bottom='auto';
  }
  function updatePill(){ pill.classList.remove('show','all'); resultsView.update(); }
  function markDone(name){if(session&&name&&!session.done.has(name)){session.done.add(name);updatePill();}}
  function startActivity(){
    const letter=alphabet[index];
    session={letter,lesson:window.ABC_NAV?ABC_NAV.lesson:null,done:new Set(),timers:[],received:[],upperStrokes:upperCount,lowerStrokes:paths.length-upperCount};
    star.classList.remove('dropping');void star.offsetWidth;star.classList.add('dropping','sent');
    star.setAttribute('aria-pressed','true');
    send({type:'send',letter,lesson:session.lesson});
    // Sample-only progress for the teacher preview. Connected students supply their own results.
    const activity=session;
    ROSTER.forEach((student,i)=>{
      const upperDelay=1800+i*1900, lowerDelay=upperDelay+1300;
      activity.timers.push(setTimeout(()=>{
        if(session!==activity||connected.has(student))return;
        activity.received.push({student,letter,lesson:activity.lesson,upperErrors:i%4===1?activity.upperStrokes+1:0,lowerErrors:null,at:new Date().toISOString(),sample:true});
        resultsView.update();
      },upperDelay));
      activity.timers.push(setTimeout(()=>{
        if(session!==activity||connected.has(student))return;
        activity.received=activity.received.filter(r=>!(r.student===student&&r.sample));
        activity.received.push({student,letter,lesson:activity.lesson,upperErrors:i%4===1?activity.upperStrokes+1:0,lowerErrors:i%5===2?activity.lowerStrokes+1:0,at:new Date().toISOString(),sample:true});
        markDone(student);resultsView.update();
      },lowerDelay));
    });
    updatePill();resultsView.show(session);
  }
  function endActivity(){
    if(!session)return;session.timers.forEach(clearTimeout);session=null;
    star.classList.remove('sent');star.setAttribute('aria-pressed','false');send({type:'end'});updatePill();
  }
  star.onclick=e=>{e.stopPropagation();if(session && (session.letter!==alphabet[index] || session.lesson!==(window.ABC_NAV?ABC_NAV.lesson:null)))endActivity();session?resultsView.show(session):startActivity();};
  if(channel)channel.onmessage=({data:m})=>{
    if(m.type==='hello'&&m.student){connected.add(m.student);if(session&&session.received.some(r=>r.student===m.student&&r.sample)){session.received=session.received.filter(r=>!(r.student===m.student&&r.sample));session.done.delete(m.student);}resultsView.update();if(session&&!session.done.has(m.student))send({type:'send',to:m.student,letter:session.letter,lesson:session.lesson});}
    else if(m.type==='bye'){connected.delete(m.student);resultsView.update();}
    else if(m.type==='complete' && session && m.letter===session.letter && (m.lesson??null)===(session.lesson??null)){session.received.push(m);markDone(m.student);resultsView.update();}
  };
  send({type:'roll'});
  addEventListener('resize',()=>session&&placePill());
  window.ABC_CLASS={role:'teacher',get session(){return session},connected,ROSTER};
})();
