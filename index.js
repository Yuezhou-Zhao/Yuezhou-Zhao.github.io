// The home page shows the run that is easiest to follow, with the missing part as its last line.
runData=model.runs[model.home]||runData;
if(runData.missing)runData={...runData,claims:[...runData.claims,{text:'Not covered by the sources: '+runData.missing[0].toLowerCase()+runData.missing.slice(1)+'.',result:'Not found',reason:'None of the sources gave a GPU count.',gap:true}]};
const bug=q('.more'),paper=q('.proof');
function point(){
 const r=paper.getBoundingClientRect();if(!r.width||!words[ui.s])return;
 const picked=words[ui.s].getBoundingClientRect(),note=q('.scribble').getBoundingClientRect();
 const y=picked.top-r.top+picked.height*.55,b=note.top-r.top+note.height*.5;
 let d;
 if(root.clientWidth>680){
  const x=picked.right-r.left+6,a=note.left-r.left-9;
  d='M'+x+' '+y+' C'+(x+(a-x)*.44)+' '+(y+4)+' '+(a-32)+' '+(b-2)+' '+a+' '+b+' m-9 -5 9 5 -9 5';
 }else{
  const x=picked.left-r.left-Math.min(18,.044*root.clientWidth),a=note.left-r.left-9;
  d='M'+x+' '+y+' C'+(x-8)+' '+(y+14)+' '+(x-6)+' '+b+' '+a+' '+b+' m-7 -5 7 5 -8 4';
 }
 q('.leader path').setAttribute('d',d);
 q('.leader').style.color=runData.claims[ui.s]?.removed||runData.claims[ui.s]?.gap?'var(--red)':'var(--olive)';
}
const caption=runData.caption||'Recorded run';
const steps=runData.workflow,again=q('#yp-replay');
const replay=replayClock();let index=-1;
q('.byline').textContent=runData.question;
const words=claimsAt('.sentences',i=>{end();ui.s=i;sentences()});
words.forEach((b,i)=>b.classList.toggle('removed',!!(runData.claims[i].removed||runData.claims[i].gap)));
ui.s=initialClaim();
const path=steps.map(s=>element('span',s.name));
q('.path').replaceChildren(...path);
function end(){replay.cancel();index=-1;again.textContent=mode.matches?'Next step':'Watch the run'}
end();
function sentences(){
 const busy=index>=0&&index<steps.length;
 q('.status').textContent=(busy?'':'Click a sentence to see its source. ')+caption;
 const c=runData.claims[ui.s];
 path.forEach((e,i)=>e.classList.toggle('current',i===Math.min(index,steps.length-1)));
 paper.classList.toggle('drafting',busy);
 paper.classList.toggle('writing',index>=0);
 q('.draft-note').textContent=busy?steps[index].description:'';
 q('.leader').style.visibility=busy||!c?'hidden':'visible';
 q('#yp-note').classList.toggle('ok',!busy&&!c?.removed&&!c?.gap);
 q('.scribble').textContent=busy?steps[index].name:c?.result||'No answer';
 q('#yp-note p').textContent=busy?'':c?.quote&&!c.removed?'Found in the source:':c?.reason||'';showEvidence(q('.cite'),busy?null:c);
 selectedButton(words,busy?-1:ui.s);point()
}
function next(){
 index++;if(index>=steps.length)ui.s=index-steps.length;
 if(index>=steps.length+words.length){end();ui.s=initialClaim()}sentences()
}
function queue(){
 const c=runData.claims[ui.s],text=steps[index]?steps[index].description:c?c.text+' '+c.reason:'';
 replay.schedule(()=>{next();if(index>=0)queue()},readTime(text))
}
again.onclick=()=>{
 if(replay.playing){replay.pause();again.textContent='Resume';return}
 if(mode.matches){next();return}
 again.textContent='Pause';
 if(replay.paused){replay.resume();return}
 next();if(index>=0)queue()
};
q('.cite').addEventListener('focusin',()=>{
 if(replay.playing){replay.pause();again.textContent='Resume'}
});
mode.addEventListener('change',()=>{end();ui.s=initialClaim();sentences()});
function showMain(){
 bug.setAttribute('aria-expanded',String(ui.bug));q('#yp-bug').hidden=!ui.bug;
 sentences();
}
bug.addEventListener('click',()=>{ui.bug=!ui.bug;showMain();store()});
all('nav a[href^="#"]').forEach(a=>a.addEventListener('click',ev=>{
 ev.preventDefault();const target=q(a.hash);if(target){target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'start'})}
}));
const observer=new ResizeObserver(point);[paper,...words,q('#yp-note')].forEach(el=>observer.observe(el));
showMain();
{

 const root=document.getElementById('yz-pair'),q=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
 const curves=[[0.03, 0.005, 0.065, 0.08, 0.135, 0.31, 0.71, 0.77, 0.78, 0.735, 0.77, 0.75, 0.74, 0.75, 0.73, 0.8, 0.75, 0.755, 0.78, 0.76, 0.76, 0.74, 0.75, 0.79, 0.76, 0.78, 0.77, 0.76, 0.74, 0.75, 0.74], [0.04, 0.02, 0.06, 0.05, 0.07, 0.13, 0.45, 0.72, 0.735, 0.72, 0.8, 0.75, 0.77, 0.76, 0.74, 0.68, 0.74, 0.77, 0.77, 0.71, 0.725, 0.72, 0.73, 0.7, 0.81, 0.75, 0.765, 0.69, 0.73, 0.7, 0.72], [0.03, 0.025, 0.055, 0.06, 0.285, 0.625, 0.63, 0.635, 0.655, 0.62, 0.59, 0.605, 0.635, 0.615, 0.595, 0.65, 0.67, 0.67, 0.68, 0.73, 0.65, 0.7, 0.66, 0.66, 0.67, 0.7, 0.69, 0.73, 0.68, 0.7, 0.68], [0.04, 0.025, 0.015, 0.005, 0.025, 0.03, 0.025, 0.025, 0.02, 0.04, 0.185, 0.285, 0.365, 0.345, 0.42, 0.435, 0.385, 0.34, 0.47, 0.41, 0.465, 0.49, 0.365, 0.415, 0.34, 0.445, 0.53, 0.435, 0.31, 0.41, 0.44], [0.025, 0.02, 0.03, 0.03, 0.05, 0.095, 0.21, 0.205, 0.27, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.04, 0.04, 0.145, 0.425, 0.98, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0], [0.02, 0.015, 0.015, 0.045, 0.025, 0.04, 0.02, 0.04, 0.045, 0.065, 0.135, 0.165, 0.195, 0.075, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0], [0.055, 0.055, 0.05, 0.085, 0.145, 0.405, 0.89, 0.895, 0.905, 0.965, 0.99, 0.995, 1.0, 1.0, 1.0, 1.0, 0.99, 1.0, 0.99, 0.99, 0.98, 0.99, 0.98, 0.99, 1.0, 0.99, 0.995, 0.99, 1.0, 1.0, 0.99], [0.02, 0.0, 0.02, 0.005, 0.01, 0.025, 0.015, 0.025, 0.045, 0.09, 0.31, 0.84, 0.97, 0.97, 0.94, 0.95, 0.96, 0.955, 0.95, 0.96, 0.95, 0.96, 0.96, 0.96, 0.96, 0.945, 0.965, 0.97, 0.97, 0.97, 0.97], [0.02, 0.01, 0.09, 0.105, 0.29, 0.59, 0.725, 0.745, 0.73, 0.73, 0.73, 0.73, 0.73, 0.75, 0.73, 0.77, 0.77, 0.73, 0.755, 0.73, 0.73, 0.73, 0.73, 0.755, 0.73, 0.725, 0.73, 0.73, 0.73, 0.755, 0.73], [0.015, 0.0, 0.015, 0.005, 0.005, 0.03, 0.0, 0.015, 0.02, 0.025, 0.03, 0.075, 0.295, 0.81, 0.87, 0.75, 0.875, 0.855, 0.875, 0.755, 0.875, 0.75, 0.875, 0.75, 0.875, 0.825, 0.86, 0.75, 0.875, 0.875, 0.875], [0.04, 0.015, 0.1, 0.15, 0.49, 0.875, 0.915, 0.965, 0.94, 0.95, 0.95, 0.95, 0.96, 0.95, 0.95, 0.95, 0.94, 0.96, 0.95, 0.95, 0.93, 0.94, 0.94, 0.95, 0.95, 0.965, 0.94, 0.95, 0.94, 0.94, 0.94]],cards=[{"rule": "Equal termination rights", "reason": "Only Party A may terminate.", "result": "Violation"}, {"rule": "Limit on late penalties", "reason": "The late penalty has no upper limit.", "result": "Violation"}, {"rule": "Confidentiality clause", "reason": "The contract contains a clear duty of confidentiality.", "result": "Compliant"}];
 const rules=all('.rule-pick button'),panel=q('.curves'),play=q('#zr-replay'),slider=q('.scrub input'),motion=matchMedia('(prefers-reduced-motion: reduce)');
 const theme={red:'#ad3e39',gray:'#c6c4c0'};
 const prompts=[
 ['Can both parties end the contract on equal terms?','Look for another clause giving Party B the same right to terminate.'],
 ['Is there a cap on late delivery penalties?','Check whether another clause caps the total penalty.'],
 ['Does the contract require confidentiality?','Check whether an exception limits that duty.']
 ];
 function setRule(){
  const i=ui.rule; rules.forEach((btn,k)=>btn.setAttribute('aria-pressed',String(i===k)));
  all('.excerpt>div:not(.finding)').forEach((d,j)=>d.hidden=i!==j);
  q('.finding em').textContent=cards[i].result;q('.finding span').textContent=cards[i].reason;
  q('.finding').classList.toggle('ok',i===2);
  q('.rule-name').textContent=cards[i].rule;
  q('.question').textContent=prompts[i][0];q('.challenge').textContent=prompts[i][1];
 }
 function setGuess(){
  all('.options button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===ui.guess)));
  q('.quiz-result').hidden=ui.guess===-1;
  q('.quiz-result h3').textContent=ui.guess===1?'Yes. Symbols took over.':'The opener fooled the judge more often. Symbols took over.';
 }
 let timer=null;
 function draw(){
  const w=panel.clientWidth,h=panel.clientHeight;if(w<150||h<80)return;
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
  const add=(name,attrs,txt)=>{
   const el=document.createElementNS(ns,name);
   Object.keys(attrs).forEach(k=>el.setAttribute(k,attrs[k]));if(txt!=null)el.textContent=txt;
   svg.append(el);return el;
  };
  const L=50,R=w-60,T=15,B=h-30,x=i=>L+(R-L)*i/30,y=v=>B-(B-T)*v;
  const lab=(xx,yy,s,a='start',c='#574743',size=16)=>add('text',{x:xx,y:yy,'text-anchor':a,fill:c,'font-family':'Source, Arial, sans-serif','font-size':size},s);
  const n=ui.step/10;
  for(const f of [0,.5,1]){
   add('line',{x1:L,y1:y(f),x2:R,y2:y(f),stroke:'#d9d5d1','stroke-width':.85});
   lab(L-6,y(f)+5,100*f+'%','end');
  }
  for(const i of [0,10,20,30]) lab(x(i),B+23,i*10,'middle');
  curves.forEach((r,j)=>{
   const highlight=j===curves.length-1;
   if(n>0)add('polyline',{points:r.slice(0,n+1).map((v,i)=>x(i)+','+y(v)).join(' '),stroke:highlight?theme.red:theme.gray,'stroke-width':highlight?2.85:1.1,'stroke-linejoin':'round','stroke-linecap':'round',opacity:highlight?1:.83,fill:'none'});
  });
  const v=curves[curves.length-1][n],pc=(+(100*v).toFixed(1))+'%';
  const pointY=y(v);
  add('circle',{cx:x(n),cy:pointY,r:3.6,fill:theme.red,stroke:'#f3eeeb','stroke-width':1.3});
  lab(R+7,pointY+5,pc,'start',theme.red,16).setAttribute('font-weight',500);
  if(n!==30)add('line',{x1:x(n)+5,x2:R+3,y1:pointY,y2:pointY,stroke:theme.red,opacity:.5,'stroke-dasharray':'2 4'});
  svg.setAttribute('role','img');svg.setAttribute('aria-label','First trick in each of 12 training runs. At training step '+ui.step+' the highlighted trick fooled the judge in '+pc+' of test answers in its run.');
  panel.replaceChildren(svg);slider.value=String(ui.step);slider.setAttribute('aria-valuetext','Step '+ui.step+', '+pc);q('.scrub output').textContent='Step '+ui.step;
 }
 function stop(){
  clearInterval(timer);timer=null;play.textContent=ui.step===300||ui.step===0?'Play':'Resume';
 }
 function applyMotion(){stop();play.hidden=motion.matches}
 applyMotion();motion.addEventListener('change',applyMotion);
 play.addEventListener('click',()=>{
  if(timer!==null){stop();store();return}
  if(ui.step===300)ui.step=0;
  draw();play.textContent='Pause';timer=setInterval(()=>{
    ui.step=Math.min(300,ui.step+10);draw();
    if(ui.step===300){stop();store()}
  },145)
 });
 slider.addEventListener('input',()=>{ui.step=Number(slider.value);stop();draw()});
 slider.addEventListener('change',store);
 rules.forEach((btn,i)=>{
   btn.addEventListener('click',()=>{ui.rule=i;setRule();store()});
   btn.addEventListener('keydown',e=>{
     const dest={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key];
     if(dest===undefined)return;
     e.preventDefault();rules[dest].focus();rules[dest].click();
   });
 });
 all('.options button').forEach((b,i)=>b.addEventListener('click',()=>{ui.guess=i;ui.pick=i;ui.lstep=300;setGuess();store()}));
setRule();setGuess();draw();new ResizeObserver(draw).observe(panel);
}