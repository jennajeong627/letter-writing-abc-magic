// Teacher learning screen top bar (Fairy).
// 12/18 feedback (Letter_Writing_피드백_1차): same set as Word Gacha / Wake the Capybara, drawn in the Fairy style -
//   menu (≡: Lessons list + ABC list), sound on/off, X (takes the place of Complete). The Back button is removed.
// X opens the old Complete popup "Do you want to complete this activity?"; Yes / No only close it for now
// (what happens after Yes is not decided).
// The learning content is scaled down slightly to make room for the bar.
(function(){
  if((window.ABC_VIEW||new URLSearchParams(location.search).get('view'))==='student')return;   // teacher screen only
  const lesson=document.querySelector('#lesson');if(!lesson)return;

  const BAR=8.5;      // bar height in % of the stage height
  // 12/18 (2nd round): book a bit higher and smaller so its top clears the top-bar buttons and the star sits outside it
  const STAGE_TOP=9.5;  // % of the screen height where the scaled content starts
  const SCALE=0.9;    // content scale

  // Fairy jelly circle (same palette as fairy-next-button.svg) with an icon drawn in the 100x100 box
  const jelly=(id,icon)=>`<svg viewBox="0 0 100 100" aria-hidden="true"><defs>
      <radialGradient id="tbj-${id}" cx="42%" cy="30%" r="75%"><stop stop-color="#f7fcff"/><stop offset=".55" stop-color="#d7edfc"/><stop offset="1" stop-color="#a9d4f5"/></radialGradient>
      <linearGradient id="tbg-${id}" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <circle cx="50" cy="53" r="44" fill="#6fa9dc"/>
    <circle cx="50" cy="49" r="44" fill="url(#tbj-${id})" stroke="#8cc3ec" stroke-width="3.5"/>
    <ellipse cx="45" cy="23" rx="24" ry="9" fill="url(#tbg-${id})"/>
    <g fill="none" stroke="#3d7fe0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${icon}</g></svg>`;
  const ICON={
    menu:'<path d="M31 35H69M31 50H69M31 65H69"/>',
    soundOn:'<path d="M28 42H37L49 32V68L37 58H28Z" fill="#3d7fe0" stroke-width="5"/><path d="M58 40Q64 50 58 60M65 33Q75 50 65 67" stroke-width="6"/>',
    soundOff:'<path d="M28 42H37L49 32V68L37 58H28Z" fill="#3d7fe0" stroke-width="5"/><path d="M59 41L73 59M73 41L59 59" stroke-width="6.5"/>',
    close:'<path d="M35 35L65 65M65 35L35 65" stroke-width="9"/>',
  };

  document.head.insertAdjacentHTML('beforeend',`<style>
    #lesson{--u:min(1vw,1.6vh)}
    #lesson-stage{position:absolute;left:0;top:${STAGE_TOP}%;width:100%;height:100%;transform:scale(${SCALE});transform-origin:50% 0}
    #topbar{position:absolute;left:0;top:0;width:100%;height:${BAR}%;z-index:40;display:flex;align-items:flex-start;justify-content:flex-end;
      gap:calc(var(--u)*1);padding:calc(var(--u)*.9) calc(var(--u)*1.8) 0;box-sizing:border-box;pointer-events:none}
    #topbar button{pointer-events:auto;position:relative;display:block;margin:0;padding:0;cursor:pointer;
      width:calc(var(--u)*5);height:calc(var(--u)*5);min-height:0;border:0;border-radius:50%;background:transparent;
      filter:drop-shadow(0 3px 4px #41678830);transition:transform .08s}
    #topbar button svg{display:block;width:100%;height:100%}
    #topbar button:active{transform:translateY(calc(var(--u)*.25))}
    #topbar button:focus-visible{outline:3px solid #24498a;outline-offset:3px}
    #topbar .tb-menu[aria-expanded=true] svg>circle:nth-of-type(2){stroke:#3d7fe0}

    /* ≡ menu: the Lessons / ABC tabs on top, the chosen list below */
    #tb-menu-pop{position:absolute;z-index:41;right:calc(var(--u)*1.8);top:calc(var(--u)*6.4);width:calc(var(--u)*19);
      padding:calc(var(--u)*.8);box-sizing:border-box;background:#f5fbff;border:2px solid #9fc9e6;border-radius:16px;box-shadow:0 5px 16px #28466725}
    #tb-menu-pop[hidden]{display:none}
    #tb-menu-pop .tabs{position:static!important;inset:auto!important;display:flex;width:100%;box-sizing:border-box;margin:0 0 calc(var(--u)*.6)}
    #tb-menu-pop .tabs button{flex:1}
    #tb-menu-pop #lessons-panel,#tb-menu-pop #alphabet-panel{position:static!important;inset:auto!important;width:auto!important;max-height:none;
      margin:0;padding:0;border:0;box-shadow:none;background:transparent}
    #tb-menu-pop #lessons-panel[hidden],#tb-menu-pop #alphabet-panel[hidden]{display:none}
  </style>`);

  // move the existing learning content into a scaled stage; keep overlays that measure the screen outside
  const stage=document.createElement('div');stage.id='lesson-stage';
  for(const el of [...lesson.childNodes]){if(!(el.classList&&el.classList.contains('class-pill')))stage.append(el);}
  lesson.prepend(stage);

  const bar=document.createElement('div');bar.id='topbar';
  bar.innerHTML=`<button class="tb-menu" type="button" aria-label="Menu" aria-expanded="false" aria-controls="tb-menu-pop">${jelly('menu',ICON.menu)}</button>
    <button class="tb-sound" type="button"></button>
    <button class="tb-close" type="button" aria-label="Complete">${jelly('close',ICON.close)}</button>`;
  lesson.append(bar);

  // background music on/off (sound.js keeps the choice; the other sounds always play)
  const soundBtn=bar.querySelector('.tb-sound');
  function drawSound(){const off=!!(window.SND&&SND.muted);
    soundBtn.innerHTML=jelly('sound',off?ICON.soundOff:ICON.soundOn);
    soundBtn.setAttribute('aria-label',off?'Music off':'Music on');soundBtn.setAttribute('aria-pressed',String(!off));}
  drawSound();
  soundBtn.onclick=e=>{e.stopPropagation();if(!window.SND)return;const off=!SND.muted;SND.setMuted(off);if(SND.button)SND.button();drawSound();};

  // ≡ menu: holds the existing Lessons / ABC tabs and lists (nav.js still builds the lists and decides how ◀▶ move)
  const tabs=stage.querySelector('.tabs'),lessonsTab=document.querySelector('#lessons-tab'),abcTab=document.querySelector('#abc-tab');
  const lessonsPanel=document.querySelector('#lessons-panel'),abcPanel=document.querySelector('#alphabet-panel');
  const menuBtn=bar.querySelector('.tb-menu');
  const pop=document.createElement('div');pop.id='tb-menu-pop';pop.hidden=true;pop.setAttribute('role','dialog');pop.setAttribute('aria-label','Menu');
  pop.append(tabs,lessonsPanel,abcPanel);
  lesson.append(pop);
  const listOpen=()=>!lessonsPanel.hidden||!abcPanel.hidden;
  function closePop(){pop.hidden=true;menuBtn.setAttribute('aria-expanded','false');}
  function openPop(){
    pop.hidden=false;menuBtn.setAttribute('aria-expanded','true');
    // show the list of the tab that is active now (Lessons by default)
    const tab=abcTab.getAttribute('aria-pressed')==='true'?abcTab:lessonsTab;
    if(!listOpen())tab.click();
  }
  menuBtn.onclick=e=>{e.stopPropagation();window.SND&&SND.button&&SND.button();pop.hidden?openPop():closePop();};
  // inside the menu a tab always shows its list (nav.js toggles it closed on a second press)
  [lessonsTab,abcTab].forEach(t=>t.addEventListener('click',()=>{if(!pop.hidden&&!listOpen())t.onclick(new MouseEvent('click'));}));
  // picking a lesson / letter (or a touch outside) closes the lists -> close the menu box too
  new MutationObserver(()=>setTimeout(()=>{if(!pop.hidden&&!listOpen())closePop();},0))
    .observe(pop,{subtree:true,attributes:true,attributeFilter:['hidden']});
  pop.addEventListener('pointerdown',e=>e.stopPropagation());
  pop.addEventListener('click',e=>e.stopPropagation());
  document.addEventListener('pointerdown',e=>{if(!pop.hidden&&!pop.contains(e.target)&&!menuBtn.contains(e.target))closePop();},true);
  lesson.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pop.hidden)closePop();});

  // Confirm popup (12/11, same look as the platform's common popup: white card, orange outlined Yes / No).
  document.head.insertAdjacentHTML('beforeend',`<style>
    #tb-modal{position:absolute;inset:0;z-index:100;display:none;place-items:center;background:rgba(90,20,40,.45)}
    #tb-modal.show{display:grid}
    #tb-modal .card{position:relative;width:calc(var(--u)*31.5);padding:calc(var(--u)*2.6) calc(var(--u)*2.2) calc(var(--u)*2.2);box-sizing:border-box;
      background:#fff;border-radius:calc(var(--u)*1.6);box-shadow:0 calc(var(--u)*.8) calc(var(--u)*2.4) rgba(0,0,0,.22);text-align:center;
      font-family:'Nunito','Segoe UI',Arial,sans-serif;color:#333}
    #tb-modal h2{margin:0;font-size:calc(var(--u)*1.45);font-weight:800;white-space:nowrap}
    #tb-modal p{margin:calc(var(--u)*4) 0 calc(var(--u)*4.2);font-size:calc(var(--u)*.95)}
    #tb-modal .btns{display:flex;gap:calc(var(--u)*1.1);justify-content:center}
    #tb-modal .btns button{flex:1;height:calc(var(--u)*3);min-height:0;border-radius:999px;border:1.5px solid #ffab1f;background:#fff;color:#ffab1f;
      font:600 calc(var(--u)*1.25) 'Nunito','Segoe UI',Arial,sans-serif;cursor:pointer}
    #tb-modal .btns button:hover{background:#fff7e8}
    #tb-modal .x{position:absolute;right:calc(var(--u)*1.1);top:calc(var(--u)*.9);width:calc(var(--u)*2);height:calc(var(--u)*2);min-height:0;padding:0;border:0;
      background:transparent;cursor:pointer;display:grid;place-items:center}
    #tb-modal .x svg{width:60%;height:60%}
  </style>`);
  const POPUP={done:{title:'Do you want to complete this activity?',text:'Select YES to complete this activity now.'}};
  const modal=document.createElement('div');modal.id='tb-modal';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');
  modal.innerHTML=`<div class="card"><button class="x" type="button" aria-label="Close"><svg viewBox="0 0 12 12"><path d="M1.5 1.5l9 9M10.5 1.5l-9 9" stroke="#222" stroke-width="1.6" stroke-linecap="round"/></svg></button>
    <h2></h2><p></p><div class="btns"><button class="yes" type="button">Yes</button><button class="no" type="button">No</button></div></div>`;
  lesson.append(modal);
  let openKind=null;
  function openPopup(kind){
    openKind=kind;modal.querySelector('h2').textContent=POPUP[kind].title;modal.querySelector('p').textContent=POPUP[kind].text;
    modal.setAttribute('aria-label',POPUP[kind].title);modal.classList.add('show');modal.querySelector('.no').focus();
  }
  function closePopup(){modal.classList.remove('show');openKind=null;}
  modal.addEventListener('pointerdown',e=>e.stopPropagation());
  modal.addEventListener('click',e=>{e.stopPropagation();
    if(e.target.closest('.x,.no'))closePopup();
    else if(e.target.closest('.yes')){const k=openKind;closePopup();lesson.dispatchEvent(new CustomEvent('abc-topbar-yes',{detail:k}));}  // no screen change yet
  });
  lesson.addEventListener('keydown',e=>{if(e.key==='Escape'&&openKind)closePopup();});
  bar.querySelector('.tb-close').onclick=e=>{e.stopPropagation();closePop();window.SND&&SND.button&&SND.button();openPopup('done');};
})();
