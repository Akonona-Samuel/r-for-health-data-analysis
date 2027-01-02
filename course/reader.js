// Progressive enhancements. Quarto still provides full pages, anchored links, search and print.
(() => {
'use strict';
const main=document.querySelector('main.content'), cfg=window.courseContent;
if (!main || !cfg) return;
const {weeks,links,hints,glossary}=cfg;
const offset=document.querySelector('meta[name="quarto:offset"]')?.content || './';
const file=decodeURIComponent(location.pathname.split('/').pop()||'index.html');
const week=weeks.findIndex(w=>w.file===file);
const home=!!main.querySelector('.welcome');
const all=(s,node=document)=>Array.from(node.querySelectorAll(s));
const el=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
function icon(name){
 const i=el('i','bi bi-'+name);i.setAttribute('aria-hidden','true');return i;
}
function link(text,url,cls=''){
 const a=el('a',cls,text);a.href=url;return a;
}
function button(text,cls,handler){
 const b=el('button',cls,text);b.type='button';b.addEventListener('click',handler);return b;
}
function url(i,j=0){return offset+weeks[i].file+(j?'#'+weeks[i].sections[j].ids[0]:'')}
const flat=weeks.flatMap((w,i)=>w.sections.map((part,j)=>({i,j,id:i+'/'+part.ids[0],label:part.label})));
const key='saive.r-health.reader.v1';
let state={done:[],last:'',whole:false}, persistent=true;
function load(){
 try{
  const saved=JSON.parse(localStorage.getItem(key)||'{}');
  const done=new Set(Array.isArray(saved.done)?saved.done:[]);
  state={last:saved.last||'',whole:saved.whole===true,done:flat.filter(p=>done.has(p.id)).map(p=>p.id)};
 }catch{persistent=false}
}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{persistent=false}}
load();
const count=i=>flat.filter(p=>p.i===i&&state.done.includes(p.id)).length;
const summary=()=>state.done.length+' of '+flat.length+' sections complete';
function meter(){
 const box=el('div','study-meter');
 const line=el('div','meter-line');
 line.append(el('b','','Your progress'),el('span','percent'));
 const progress=el('progress');progress.max=flat.length;progress.setAttribute('aria-label','Course progress');
 box.append(line,progress,el('div','meter-copy'));
 return box;
}
function refresh(){
 for(const box of all('.study-meter')){
  box.querySelector('progress').value=state.done.length;
  box.querySelector('.percent').textContent=Math.round(100*state.done.length/flat.length)+'%';
  box.querySelector('.meter-copy').textContent=summary();
 }
 for(const a of all('[data-part]')){
  const finished=state.done.includes(a.dataset.part);
  a.classList.toggle('finished',finished);
  if(finished)a.setAttribute('aria-label',a.textContent+' (complete)');else a.removeAttribute('aria-label');
 }
 for(const node of all('[data-week-count]')){
  const i=+node.dataset.weekCount,n=count(i),total=weeks[i].sections.length;
  node.textContent=n===total?'Complete':n?n+' / '+total:'';
 }
}
function headerNavigation(){
 // Quarto groups all pages under the same sidebar, including the handouts.
 const menu=document.querySelector('#quarto-header .navbar-collapse');
 if(!menu)return;
 const section=home||week>=0?'course':file===links.data[1].split('/').pop()?'data':'handouts';
 for(const a of all('.nav-link',menu)){
  const path=a.getAttribute('href')||'';
  const tab=path.includes('handouts/')?'handouts':path.includes('data/')?'data':
   path.endsWith('index.html')?'course':'';
  const current=tab===section;
  a.classList.toggle('active',current);
  if(current)a.setAttribute('aria-current',home||file==='index.html'||section==='data'?'page':'location');
  else a.removeAttribute('aria-current');
 }
 // Keep the search control outside the collapsed menu on small screens.
 const search=document.getElementById('quarto-search'),right=menu.querySelector('.navbar-nav.ms-auto');
 if(!search||!right)return;
 const position=document.createComment('Search on narrow screens');
 search.before(position);
 const wide=matchMedia('(min-width: 992px)');
 function placeSearch(){
  if(wide.matches)right.before(search);
  else position.after(search);
 }
 wide.addEventListener('change',placeSearch);
 placeSearch();
}
function decorate(){
 headerNavigation();
 const brand=document.querySelector('.navbar-brand');
 if(brand)brand.prepend(icon('book'));
 document.querySelector('.navbar a[href*="github.com/"]')?.setAttribute('aria-label','GitHub repository');
 for(const scaffold of all('main .code-copy-outer-scaffold')){
  const pre=scaffold.querySelector('pre'),b=scaffold.querySelector('.code-copy-button');
  if(!pre||!b)continue;
  const language=pre.matches('.r')?'R':pre.matches('.yaml')?'YAML':pre.matches('.bash,.sh')?'Shell':pre.matches('.markdown,.qmd')?'Quarto':'Code';
  scaffold.prepend(el('div','code-head',language));
  b.setAttribute('aria-label','Copy '+language+' to clipboard');
 }
}
function landing(){
 const data=all('.course-outline tbody tr').map(tr=>all('td',tr).map(td=>td.textContent.trim()));
 if(data.length!==6)return;
 data.unshift(['Setup','Install R and RStudio or use the browser option.','Create your project, download the data and check the files.','An RStudio project ready for Week 1.']);
 const symbols=['laptop','terminal','table','bar-chart-line','graph-up','file-earmark-text','mortarboard'];
 const list=el('div','week-list');
 weeks.forEach((w,i)=>{
  const row=el('div','week-row'),entry=link('',url(i),'week-entry'),badge=el('span','week-icon');
  badge.append(icon(symbols[i]));
  const name=el('span','week-name');
  name.append(el('small','','Week '+i),el('b','',w.title));
  const counter=el('span','week-count');counter.dataset.weekCount=i;
  entry.append(badge,name,counter);
  const more=el('div','week-description');more.id='week-details-'+i;more.hidden=true;
  const disclosure=button('','reveal-week',()=>{
   more.hidden=!more.hidden;
   disclosure.setAttribute('aria-expanded',String(!more.hidden));
  });
  disclosure.append(icon('chevron-down'));disclosure.setAttribute('aria-expanded','false');
  disclosure.setAttribute('aria-controls',more.id);disclosure.setAttribute('aria-label','Week '+i+' outline');
  const labels=i?['Session A','Session B','Your work']:['Software','Files','Your work'];
  labels.forEach((label,k)=>{
   const item=el('p');item.append(el('b','',label),el('span','',data[i][k+1]));more.append(item);
  });
  const visit=link('Open Week '+i,url(i));visit.append(icon('arrow-right'));more.append(visit);
  row.append(entry,disclosure,more);list.append(row);
 });
 main.querySelector('.course-outline').after(list);
 main.classList.add('with-path');
 const pane=main.querySelector('#progress-overview'),start=main.querySelector('.start-course');
 const last=flat.find(p=>p.id===state.last);
 const reset=button('Reset progress','small-action',()=>{
  if(!window.confirm('Clear your completed sections and saved reading position on this browser?'))return;
  state.done=[];state.last='';save();location.reload();
 });
 const note=el('p','save-note',persistent?'Saved in this browser. No account needed.':'Storage is unavailable in this browser.');
 pane.append(meter());
 if(last){
  const dest=state.done.includes(last.id)?flat.find(p=>!state.done.includes(p.id)&&flat.indexOf(p)>flat.indexOf(last))||flat.find(p=>!state.done.includes(p.id))||last:last;
  const resume=link('Week '+dest.i+' · '+dest.label,url(dest.i,dest.j),'resume-link');
  resume.append(icon('arrow-right'));pane.append(resume);
  start.firstChild.textContent=state.done.length===flat.length?'Review course ':'Resume learning ';
  start.href=resume.href;
 }
 pane.append(note);if(last||state.done.length)pane.append(reset);
 all('.home-links li a',main).forEach((a,i)=>{a.prepend(icon(['journal-text','database','book','life-preserver'][i]));a.append(icon('arrow-up-right'))});
 refresh();
}
function reference(){
 const back=link('Course overview',offset+'index.html','return-course');
 back.prepend(icon('arrow-left'));
 main.prepend(back);
 if(file==='index.html'){
  const list=main.querySelector(':scope > ol');
  list?.classList.add('reference-list');
  all('a',list).forEach((a,i)=>{a.prepend(el('span','number',String(i+1).padStart(2,'0')));a.append(icon('arrow-right'))});
 }
 if(file==='08-glossary.html'){
  const input=el('input','gloss-search');
  input.type='search';input.placeholder='Find a term or definition';input.setAttribute('aria-label',input.placeholder);
  const rows=all('tbody tr',main),status=el('p','gloss-status');status.setAttribute('role','status');
  input.oninput=()=>{const q=input.value.toLowerCase().trim();let n=0;
   for(const tr of rows){tr.hidden=!tr.textContent.toLowerCase().includes(q);if(!tr.hidden)n++}
   status.textContent=q?n+' of '+rows.length+' terms':'';
  };
  main.querySelector('.glossary')?.before(input,status);
 }
}
function practice(){
 for(const [id,text] of Object.entries(hints)){
  const target=all('main section[id^="'+id+'-"]')[0];
  const solution=target?.querySelector('.callout-tip');
  if(!solution)continue;
  const hint=el('details','study-hint'),head=el('summary','','Hint');
  head.prepend(icon('lightbulb'));hint.append(head,el('p','',text));solution.before(hint);
 }
 for(const hdr of all('main .callout-header[aria-expanded]')){
  hdr.tabIndex=0;hdr.setAttribute('role','button');
  hdr.setAttribute('aria-label',hdr.querySelector('.callout-title-container')?.textContent.trim()||'Details');
  hdr.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();hdr.click()}});
 }
 for(const [id,question,correct,...choices] of (window.courseChecks||[])){
  const section=document.getElementById(id);if(!section)continue;
  const box=el('fieldset','study-check'),title=el('legend','','Quick check'),ask=el('p','',question);
  title.prepend(icon('patch-question'));box.append(title,ask);
  const feedback=el('div','feedback');feedback.setAttribute('role','status');
  const opts=choices.map(([text,why],n)=>{
   const b=button(text,'choice',()=>{
    for(const option of opts){option.setAttribute('aria-pressed',String(option===b));option.classList.remove('right','retry')}
    b.classList.add(n===correct?'right':'retry');
    feedback.replaceChildren(el('b','',n===correct?'Correct. ':'Try again. '),document.createTextNode(why));
   });
   b.prepend(el('span','letter',String.fromCharCode(65+n)));b.setAttribute('aria-pressed','false');box.append(b);return b;
  });
  box.append(feedback);section.append(box);
 }
}
function definitions(){
 const popup=el('div','term-pop');popup.id='term-definition';popup.hidden=true;
 document.body.append(popup);
 let owner;
 function hide(){
  popup.hidden=true;owner?.setAttribute('aria-expanded','false');owner=null;
 }
 function show(b,term){
  hide();owner=b;b.setAttribute('aria-expanded','true');popup.hidden=false;
  popup.replaceChildren(el('strong','',term),el('span','',glossary[term]));
  const r=b.getBoundingClientRect(),h=popup.offsetHeight;
  popup.style.left=Math.max(12,Math.min(innerWidth-popup.offsetWidth-12,r.left-10))+'px';
  popup.style.top=(r.bottom+h+14<innerHeight?r.bottom+7:Math.max(8,r.top-h-7))+'px';
 }
 const terms=Object.keys(glossary).sort((a,b)=>b.length-a.length);
 const re=new RegExp('\\b('+terms.join('|')+')\\b','i');
 const seen=new Set();
 for(const p of all('main section p')){
  if(p.closest('.callout,.study-check,.study-hint,figure,table'))continue;
  const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),nodes=[];
  while(walker.nextNode())if(!walker.currentNode.parentElement.closest('a,code,button,pre,math'))nodes.push(walker.currentNode);
  for(const node of nodes){
   const match=node.data.match(re);if(!match)continue;
   const term=terms.find(t=>t.toLowerCase()===match[0].toLowerCase()),key=p.closest('section').id+'/'+term;
   if(seen.has(key))continue;
   seen.add(key);
   const b=button(match[0],'term',e=>{if(owner===b&&e.detail===0)hide();else show(b,term)});
   b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',popup.id);
   b.setAttribute('aria-label',term+' — show definition');
   b.onpointerenter=e=>{if(e.pointerType==='mouse')show(b,term)};
   b.onpointerleave=e=>{if(e.pointerType==='mouse'&&owner===b&&document.activeElement!==b)hide()};
   b.onblur=()=>{if(owner===b)hide()};
   node.splitText(match.index).splitText(match[0].length);node.nextSibling.replaceWith(b);break;
  }
 }
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.term,.term-pop'))hide()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
 addEventListener('scroll',hide,{passive:true});addEventListener('resize',hide);addEventListener('hashchange',hide);
}
function rail(){
 const bar=el('aside','course-rail');bar.id='course-rail';
 const heading=link('Course outline',offset+'index.html#outline','rail-title');
 heading.prepend(icon('grid'));bar.append(heading);
 const nav=el('nav','study-nav');nav.setAttribute('aria-label','Course sections');
 weeks.forEach((w,i)=>{
  const detail=el('details','unit'),title=el('summary','','Week '+i+' — '+w.title);
  detail.open=week===i;
  if(week===i)detail.classList.add('active-week');
  detail.append(title);
  const choices=el('div','topics');
  w.sections.forEach((s,j)=>{
   const a=link(s.label,i===week?'#'+s.ids[0]:url(i,j));
   a.dataset.part=i+'/'+s.ids[0];choices.append(a);
  });
  detail.append(choices);nav.append(detail);
 });
 const refs=el('details','unit'),label=el('summary','','Handouts'),choices=el('div','topics');
 refs.open=week<0&&file!=='data_dictionary.html';refs.append(label,choices);
 for(const [k,[name,path]] of Object.entries(links)){
  if(k==='home'||k==='data')continue;
  const a=link(name,offset+path);if(path.endsWith('/'+file))a.setAttribute('aria-current','page');choices.append(a);
 }
 const data=link('Data dictionary',offset+links.data[1],'rail-data');data.prepend(icon('database'));
 if(file==='data_dictionary.html')data.setAttribute('aria-current','page');
 nav.append(refs,data);bar.append(nav,meter());
 main.before(bar);
 const mobile=button('Course outline','rail-toggle',()=>toggle(!bar.classList.contains('opened')));
 mobile.prepend(icon('list'));mobile.setAttribute('aria-controls',bar.id);mobile.setAttribute('aria-expanded','false');bar.before(mobile);
 function toggle(open){
  bar.classList.toggle('opened',open);mobile.setAttribute('aria-expanded',String(open));
  if(open){const current=bar.querySelector('[aria-current]')||heading;current.focus({preventScroll:true});revealActive()}
 }
 const desktop=matchMedia('(min-width: 992px)');
 function revealActive(){
  const a=bar.querySelector('[aria-current]');if(!a||bar.clientHeight===0)return;
  const r=a.getBoundingClientRect(),b=bar.getBoundingClientRect();
  if(r.bottom>b.bottom-24||r.top<b.top)bar.scrollTop+=r.top-b.top-95;
 }
 bar.addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('opened')){toggle(false);mobile.focus()}});
 document.addEventListener('click',e=>{if(!desktop.matches&&!bar.contains(e.target)&&!mobile.contains(e.target))toggle(false)});
 bar.addEventListener('focusout',e=>{if(e.relatedTarget&&!bar.contains(e.relatedTarget)&&e.relatedTarget!==mobile)toggle(false)});
 desktop.addEventListener('change',()=>toggle(false));
 return {bar,revealActive};
}
function lesson(outline){
 const {bar,revealActive}=outline,w=weeks[week],parts=w.sections;
 const top=main.querySelector('#title-block-header');
 const sections=all('section[id]',main);
 const lookup=new Map();
 for(const [index,p] of parts.entries())for(const id of p.ids)lookup.set(id,index);
 lookup.set('lesson',1);
 // If a maintainer adds an unmapped heading, keep the full lesson readable.
 if(sections.some(n=>!lookup.has(n.id))||parts.some(p=>!document.getElementById(p.ids[0]))){pageTop.remove();refresh();return}
 const lead=Array.from(main.children).filter(n=>!['SECTION','SCRIPT','STYLE'].includes(n.tagName)&&n!==top);
 const pageTop=el('div','reader-top'),trail=el('nav','reader-crumbs'),tools=el('div','reading-tools');
 trail.setAttribute('aria-label','Lesson location');pageTop.append(trail,tools);main.prepend(pageTop);
 let index=0,active;
 const view=button('','mode-button',()=>{
  state.whole=!state.whole;save();draw(false);jump(document.getElementById(parts[index].ids[0]));
 });
 tools.append(view);
 const end=el('div','reader-bottom'),done=button('','complete',()=>{
  load();
  if(state.done.includes(active.id))state.done=state.done.filter(x=>x!==active.id);
  else state.done.push(active.id);
  state.last=active.id;save();updateDone();
 });
 const counter=el('span','step-count');
 const pager=el('nav','study-pager');pager.setAttribute('aria-label','Next and previous sections');
 const row=el('div','section-done');row.append(counter,done);end.append(row,pager);main.append(end);
 function updateDone(){
  const marked=state.done.includes(active.id);
  done.setAttribute('aria-pressed',String(marked));
  done.replaceChildren(icon(marked?'check-circle-fill':'circle'),document.createTextNode(marked?'Completed':'Mark complete'));
  counter.textContent='Section '+(index+1)+' of '+parts.length+(persistent?'':' · Progress unavailable');
  refresh();
 }
 function track(){
  active=flat.find(p=>p.i===week&&p.j===index);
  if(state.last!==active.id){state.last=active.id;save()}
  const match=bar.querySelector('[data-part="'+active.id+'"]');
  for(const a of all('[aria-current]',bar))a.removeAttribute('aria-current');
  match.setAttribute('aria-current','location');revealActive();
  updateDone();
 }
 function draw(){
  const part=parts[index],first=document.getElementById(part.ids[0])||top,whole=state.whole;
  main.classList.toggle('by-section',!whole);
  top.classList.toggle('step-hide',index>0&&!whole);
  for(const n of lead)n.classList.toggle('step-hide',index>0&&!whole);
  // Keep parents in the original DOM so anchors, callouts and R output stay intact.
  for(const n of sections){
   const belongs=n.id!=='lesson'&&lookup.get(n.id)===index;
   const parent=n!==first&&n.contains(first);
   n.classList.toggle('step-hide',!whole&&!belongs&&!parent);
   n.classList.toggle('step-shell',!whole&&parent&&!belongs);
   n.classList.remove('step-first');
  }
  if(!whole&&index>0)first.classList.add('step-first');
  trail.replaceChildren(link('Week '+week,url(week)),icon('chevron-right'),el('span','',w.title));
  const session=first.closest('section[id^="session-"]');
  if(session&&!whole)trail.append(icon('chevron-right'),el('span','',session.id.startsWith('session-a')?'Session A':'Session B'));
  view.replaceChildren(icon(whole?'layout-split':'file-text'),document.createTextNode(whole?'Section view':'Whole week'));
  view.setAttribute('title',whole?'Read one section at a time':'Read or print the entire week');
  track();
  const pos=flat.indexOf(active),prev=flat[pos-1],next=flat[pos+1];
  const before=link(prev?(prev.i===week?prev.label:'Week '+prev.i):'Course overview',prev?url(prev.i,prev.j):offset+'index.html');
  const after=link(next?(next.i===week?next.label:'Week '+next.i+' — '+weeks[next.i].title):'Course overview',next?url(next.i,next.j):offset+'index.html');
  before.prepend(icon('arrow-left'));after.append(icon('arrow-right'));pager.replaceChildren(before,after);
  row.hidden=whole;
  if(whole){
   const previous=link(week?'Week '+(week-1):'Course overview',week?url(week-1):offset+'index.html');
   const following=link(week<6?'Week '+(week+1):'Course overview',week<6?url(week+1):offset+'index.html');
   previous.prepend(icon('arrow-left'));following.append(icon('arrow-right'));pager.replaceChildren(previous,following);
  }
 }
 function jump(node){
  if(!state.whole&&(!node||node.id===parts[index].ids[0]||node.id==='lesson')){
   window.scrollTo({top:0,behavior:'instant'});return;
  }
  if(node)node.scrollIntoView({block:'start',behavior:'instant'});
 }
 function route(initial=false){
  let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}
  const target=id?document.getElementById(id):null;
  const section=target?.closest('main section[id]');
  if(id&&!section&&!main.contains(target)&&id!=='top'&&!initial)return;
  index=section?lookup.get(section.id)??0:0;
  draw();
  if(target){
   for(let p=target;p&&p!==main;p=p.parentElement){
    if(p.tagName==='DETAILS')p.open=true;
    if(p.classList.contains('callout-collapse')&&!p.classList.contains('show'))p.previousElementSibling?.click();
   }
  }
  if(!initial){
   const title=main.querySelector('.step-first > :is(h2,h3,h4)')||top.querySelector('h1');
   if(title){title.tabIndex=-1;title.focus({preventScroll:true})}
  }
  if(!initial||target)requestAnimationFrame(()=>jump(target));
 }
 // Section links use the original fragment identifiers and browser history.
 addEventListener('hashchange',()=>route());
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented)return;
  if(a.pathname===location.pathname&&a.search===location.search&&a.hash&&a.origin===location.origin&&a.hash===location.hash){e.preventDefault();route()}
 });
 let frame;
 addEventListener('scroll',()=>{
  if(!state.whole||frame)return;
  frame=requestAnimationFrame(()=>{
   frame=0;let current=0;
   parts.forEach((p,i)=>{if(document.getElementById(p.ids[0])?.getBoundingClientRect().top<165)current=i});
   if(current!==index){index=current;track()}
  });
 },{passive:true});
 // Quarto indexes the whole Lesson heading. If search matched a nested topic,
 // show its own section rather than the first item of the lesson.
 const fromSearch=()=>{
  if(location.hash!=='#lesson')return;
  const match=main.querySelector('#lesson mark');
  const section=match?.closest('section[id]');
  if(section&&section.id!=='lesson'&&lookup.has(section.id)){
   history.replaceState(history.state,'','#'+section.id);
   route(true);
   if(!state.whole)requestAnimationFrame(()=>match.scrollIntoView({block:'center',behavior:'instant'}));
  }
 };
 route(true);
 if(document.readyState==='loading'||document.readyState==='interactive')document.addEventListener('DOMContentLoaded',fromSearch,{once:true});
 else fromSearch();
 addEventListener('storage',e=>{if(e.key===key){const mode=state.whole;load();state.whole=mode;updateDone()}});
}
decorate();
if(home){
 document.body.classList.add('course-home');landing();
 addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 addEventListener('storage',e=>{if(e.key===key)location.reload()});
}else{
 document.body.classList.add('study-page',week>=0?'week-page':'reference-page');
 const outline=rail();
 if(week>=0){practice();definitions();lesson(outline)}else{reference();refresh();outline.revealActive()}
}
})();
