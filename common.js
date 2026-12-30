const root=document.getElementById('yp'),q=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s)),mode=matchMedia('(prefers-reduced-motion: reduce)');
const ui={cr:0,cp:3,cm:1,cf:2,ci:1,rule:0,step:300,guess:-1,pick:-1,lstep:30,bug:false};
function store(){try{sessionStorage.setItem('yzGuess',ui.guess);sessionStorage.setItem('yzRule',ui.rule)}catch{}}
try{ui.guess=Number(sessionStorage.getItem('yzGuess')??-1);ui.cr=ui.rule=Number(sessionStorage.getItem('yzRule')??0);ui.pick=ui.guess;if(ui.pick>=0)ui.lstep=300}catch{}
const projects=['yp-work','auditor','loopholes'];
if(q('.yp-inner')){
 const open=all('.open-case');
 open.forEach((a,i)=>a.addEventListener('click',()=>{history.replaceState({section:projects[i]},'', '#'+projects[i])}));
 q('.history a').onclick=()=>history.replaceState({section:'loopholes'},'','#loopholes');
 window.addEventListener('pageshow',async()=>{
 await document.fonts.ready;
 const id=location.hash.slice(1);
 if(projects.includes(id)){const section=document.getElementById(id);section.tabIndex=-1;section.focus({preventScroll:true});section.scrollIntoView({block:'start'})}
 })
}else{
 const back=q('.return');
 all('.lhome,.back-c,.ra-home').forEach(a=>a.href=back.href)
}
// How long a replay step stays: longer texts stay longer.
function readTime(text){return Math.min(8000,Math.max(3500,1200+280*text.trim().split(/\s+/).length))}
// Play buttons show a pause icon while something is playing.
all('.playbtn').forEach(b=>{const set=()=>b.classList.toggle('playing',b.textContent==='Pause');new MutationObserver(set).observe(b,{childList:true,characterData:true,subtree:true});set()});

// Preserve the unread part of the current step when pausing a recorded run.
function replayClock() {
 let id=null, due=0, remaining=0, action=null;
 function schedule(fn,ms) {
  cancel();
  action=fn;
  due=performance.now()+ms;
  id=setTimeout(()=>{id=null;action=null;fn()},ms);
 }
 function cancel(){clearTimeout(id);id=null;action=null}
 function pause(){
  if(id===null)return;
  clearTimeout(id);id=null;
  remaining=Math.max(0,due-performance.now());
 }
 return {schedule,cancel,pause,
  get playing(){return id!==null},
  get paused(){return id===null&&action!==null},
  resume(){if(this.paused)schedule(action,remaining)}
 };
}
function keepFocusVisible(target) {
 requestAnimationFrame(()=>{
  if(!target||target!==document.activeElement)return;
  const r=target.getBoundingClientRect();
  if(r.top<4||r.bottom>innerHeight-4)target.scrollIntoView({block:'nearest'});
 });
}
