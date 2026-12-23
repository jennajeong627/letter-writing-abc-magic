(function () {
  const css=document.createElement('style');
  css.textContent=`
    .abc-results[hidden]{display:none!important}
    #lesson.show-results .tabs,#lesson.show-results .tool,#lesson.show-results .hotspot,#lesson.show-results #lessons-panel,#lesson.show-results #alphabet-panel{visibility:hidden!important;pointer-events:none!important}
    .abc-results{--dark:#304e72;--mid:#a7c8e4;--pale:#edf6ff;--paper:#fffefa;--line:#cadff1;--ink:#254265;--highlight:#d98023;position:absolute;inset:2.5% 2.7%;z-index:100;overflow:auto;padding:2.4% 4%;border:5px solid var(--mid);border-radius:32px;background:var(--paper);color:var(--ink);box-shadow:inset 0 0 0 3px #ffffffa0,0 8px 18px #24345235;font-family:'Arial Rounded MT Bold','Malgun Gothic',sans-serif}
    .abc-results[data-theme=bakery]{--dark:#a94c5d;--mid:#dba66c;--pale:#fff0d9;--paper:#fff9ed;--line:#f0d1ae;--ink:#623b2a;--highlight:#bd632a;background:linear-gradient(145deg,#fff9ee,#fff0d7)}
    /* Bakery: keep the card and its heading fixed; scroll only the roster area. */
    .abc-results[data-theme=bakery]{display:flex;flex-direction:column;overflow:hidden;min-height:0;padding:2.1% 3.2%;border-width:4px;border-radius:26px;scrollbar-width:thin;scrollbar-color:#cf9163 #fff0df}
    .abc-results[data-theme=bakery] .abc-results-top,.abc-results[data-theme=bakery] .abc-results-summary,.abc-results[data-theme=bakery] .abc-results-legend{flex:none}
    .abc-results[data-theme=bakery] .abc-results-top{min-height:2.4em}
    .abc-results[data-theme=bakery] .abc-results-table-wrap{flex:1;min-height:0;overflow:auto;border-radius:12px;scrollbar-width:thin;scrollbar-color:#cf9163 #fff0df}
    .abc-results[data-theme=bakery] .abc-results-table-wrap::-webkit-scrollbar{width:10px;height:10px}
    .abc-results[data-theme=bakery] .abc-results-table-wrap::-webkit-scrollbar-track{background:#fff0df;border-radius:999px}
    .abc-results[data-theme=bakery] .abc-results-table-wrap::-webkit-scrollbar-thumb{background:#cf9163;border:2px solid #fff0df;border-radius:999px}
    .abc-results[data-theme=bakery] .abc-results-table-wrap::-webkit-scrollbar-thumb:hover{background:#b97750}
    .abc-results[data-theme=bakery] th{padding:.38em .34em}
    .abc-results[data-theme=bakery] td{padding:.28em .55em;line-height:1.1}
    .abc-results[data-theme=bakery] .abc-results-legend{margin-top:.45em;gap:1.5em}
    @media(max-height:650px){.abc-results[data-theme=bakery]{padding:1.5% 3%}.abc-results[data-theme=bakery] .abc-results-sub{margin:.15em 0 .35em}.abc-results[data-theme=bakery] .abc-results-summary{margin-bottom:.4em}.abc-results[data-theme=bakery] .abc-results-legend{margin-top:.3em}}

    .abc-results[data-theme=garden]{--dark:#4e803e;--mid:#a5c961;--pale:#f0f8df;--paper:#fffff2;--line:#d3e6b1;--ink:#345637;--highlight:#c16a2a;background:linear-gradient(145deg,#fffff5,#f2f9df)}
    .abc-results[data-theme=fairy]{bottom:9%;padding:1.5% 4%;background:linear-gradient(145deg,#fffefa,#eaf6ff)}
    .abc-results[data-theme=fairy] td{padding-top:.2em;padding-bottom:.2em}
    .abc-results *{box-sizing:border-box}.abc-results-top{display:flex;align-items:center;justify-content:space-between;gap:12px}
    .abc-results h2{font-size:clamp(19px,2.15vw,32px);margin:0;color:var(--ink)}
    .abc-results-sub{font-size:clamp(11px,1vw,15px);margin:.3em 0 .6em;opacity:.72}
    .abc-results-back{border:2px solid var(--mid);background:var(--paper);color:var(--ink);border-radius:999px;padding:.4em 1em;font:700 clamp(11px,1.05vw,16px) inherit;cursor:pointer;white-space:nowrap;box-shadow:0 3px 0 var(--line)}
    .abc-results-summary{display:flex;align-items:center;gap:.6em;margin:0 0 .7em;font-size:clamp(11px,1.05vw,16px)}
    .abc-results-summary strong{background:var(--pale);border:1px solid var(--line);border-radius:999px;padding:.3em .9em;color:var(--ink)}
    .abc-results-summary .caption{opacity:.68}
    .abc-results-table-wrap{border:1px solid var(--line);border-radius:14px;overflow:hidden}
    .abc-results table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:clamp(13px,1.35vw,19px)}
    .abc-results th{background:var(--dark);color:#fff;font-weight:700;padding:.48em .36em;border:1px solid #ffffff55;text-align:center}
    .abc-results td{padding:.32em .65em;border:1px solid var(--line);text-align:center;line-height:1.15}
    .abc-results tbody tr:nth-child(odd){background:#fffefa}.abc-results tbody tr:nth-child(even){background:var(--pale)}
    .abc-results tbody td:nth-child(2){text-align:left}.abc-results .needs{color:var(--highlight);font-weight:700}
    .abc-results tfoot td{background:var(--pale);font-weight:700}.abc-results-legend{display:flex;gap:2em;flex-wrap:wrap;margin-top:.6em;font-size:clamp(11px,1vw,15px)}
    .abc-results[data-theme=fairy] .abc-results-legend{margin-top:1.3em}
    .abc-results-empty{padding:1.5em!important;text-align:center!important;opacity:.7}
  `;document.head.append(css);
  window.createClassResults=function(lesson,connected){
    const panel=document.createElement('section');panel.className='abc-results';panel.hidden=true;
    panel.dataset.theme=/bakery/i.test(location.pathname)?'bakery':/garden/i.test(location.pathname)?'garden':'fairy';
    panel.setAttribute('aria-label','Student activity');
    panel.innerHTML=`<div class="abc-results-top"><div><h2>Student Activity</h2><p class="abc-results-sub">Track each student's letter-writing progress</p></div><button type="button" class="abc-results-back">Back to lesson</button></div><div class="abc-results-summary" aria-live="polite"><strong class="completed-count"></strong><span class="caption">Sample class &middot; Current activity</span></div><div class="abc-results-table-wrap"><table><colgroup><col style="width:10%"><col style="width:36%"><col style="width:27%"><col style="width:27%"></colgroup><thead><tr><th rowspan="2">No.</th><th rowspan="2">Student</th><th colspan="2" class="lesson-title"></th></tr><tr><th class="upper-title"></th><th class="lower-title"></th></tr></thead><tbody></tbody><tfoot><tr><td colspan="2">Needs more practice</td><td class="upper-count needs"></td><td class="lower-count needs"></td></tr></tfoot></table></div><div class="abc-results-legend"><span>&#9675; Completed</span><span class="needs">&#9651; Needs more practice</span><span>&ndash; Not completed</span></div>`;
    lesson.append(panel);const back=panel.querySelector('.abc-results-back');
    back.onclick=()=>{panel.hidden=true;lesson.classList.remove('show-results');lesson.querySelector('.tool.star').focus();};
    let session=null;
    function render(){
      if(!session)return;
      const records=session.received||[];
      const sampleNames=['Emma','James','Olivia','Noah','Sophia','Daniel','Emily','Lucas','Chloe','Oliver'];
      const names=Array.from(new Set([...sampleNames,...connected,...records.map(r=>r.student)].filter(Boolean)));
      const counts=[0,0],tbody=panel.querySelector('tbody');tbody.replaceChildren();let completed=0;
      function status(value,strokes){if(typeof value!=='number'||!Number.isFinite(value)||!Number.isFinite(strokes))return '\u2013';return value>strokes?'\u25b3':'\u25cb';}
      names.forEach((name,i)=>{
        const r=records.filter(x=>x.student===name).sort((a,b)=>String(b.at||'').localeCompare(String(a.at||'')))[0];
        const values=r?[status(r.upperErrors,session.upperStrokes),status(r.lowerErrors,session.lowerStrokes)]:['\u2013','\u2013'];
        if(r&&values[0]!=='\u2013'&&values[1]!=='\u2013')completed++;
        const tr=document.createElement('tr');[String(i+1),name,...values].forEach((v,j)=>{const td=document.createElement('td');td.textContent=v;if(j>1&&v==='\u25b3'){td.className='needs';counts[j-2]++;}tr.append(td);});tbody.append(tr);
      });
      if(!names.length){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=4;td.className='abc-results-empty';td.textContent='No students connected';tr.append(td);tbody.append(tr);}
      panel.querySelector('.completed-count').textContent=`Completed: ${completed}`;
      panel.querySelector('.lesson-title').textContent=session.lesson==null?'ABC':`Lesson ${session.lesson}`;
      panel.querySelector('.upper-title').textContent=session.letter;panel.querySelector('.lower-title').textContent=session.letter.toLowerCase();
      panel.querySelector('.upper-count').textContent=counts[0];panel.querySelector('.lower-count').textContent=counts[1];
    }
    return {show(s){session=s;render();panel.hidden=false;lesson.classList.add('show-results');back.focus();},update(){if(!panel.hidden)render();},hide(){panel.hidden=true;lesson.classList.remove('show-results');}};
  };
})();

