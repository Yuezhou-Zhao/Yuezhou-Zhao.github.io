function diagram(){
 const panel=q('.flowpic'),svg=q('.routesvg'),rect=panel.getBoundingClientRect();if(!rect.width||!runData)return;
 const pts=all('.chain button').map(b=>{const r=b.getBoundingClientRect();return {x:r.left+r.width/2-rect.left,y:r.top+r.height/2-rect.top,l:r.left-rect.left,r:r.right-rect.left,t:r.top-rect.top,b:r.bottom-rect.top}});
 svg.replaceChildren();
 const small=getComputedStyle(q('.chain')).flexDirection==='column';
 const add=(tag,attrs,txt)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(txt)e.textContent=txt;svg.append(e)};
 const path=(d,c='#527186')=>add('path',{d,stroke:c,fill:'none','stroke-width':1.4});
 for(let j=0;j<pts.length-1;j++){
 const a=pts[j],b=pts[j+1];
 path(small?'M'+a.x+' '+(a.b+1)+' V'+(b.t-3)+' m-4 -5 4 5 4 -5':'M'+(a.r+1)+' '+a.y+' H'+(b.l-4)+' m-5 -4 5 4 -5 4')
 }
 for(let j=1;j<pts.length;j++){if(!runData.workflow[j].retry)continue;
 const a=pts[j],b=pts[j-1],txt=runData.workflow[j].retry;
 if(small){
 const xx=a.r+17;path('M'+a.r+' '+a.y+' H'+xx+' V'+b.y+' H'+(b.r+3)+' m5 -4 -5 4 5 4');
 add('text',{x:xx+6,y:(a.y+b.y)/2+4,fill:'#345369','font-size':16},txt)
 }else{
 const yy=Math.max(a.b,b.b)+22;path('M'+a.x+' '+a.b+' V'+yy+' H'+b.x+' V'+(b.b+3)+' m-4 5 4 -5 4 5');
 add('text',{x:(a.x+b.x)/2,y:yy+19,fill:'#345369','text-anchor':'middle','font-size':16},txt)
 }
 }
}
new ResizeObserver(diagram).observe(q('.flowpic'));
function linkRA(){
 const box=q('.ra-spread').getBoundingClientRect();
 if(!box.width||!line.length)return;
 const a=line[selected].getBoundingClientRect(),n=q('#ra-note h3').getBoundingClientRect();
 const mobile=root.clientWidth<=680;
 const x=mobile?a.left-box.left-root.clientWidth*.044:a.right-box.left+4,y=a.top-box.top+a.height/2;
 const u=n.left-box.left-8,v=n.top-box.top+n.height/2;
 q('.ra-arrow path').setAttribute('d','M'+x+' '+y+' C'+(x+(mobile?-6:28))+' '+y+' '+(u-(mobile?15:28))+' '+v+' '+u+' '+v+' m-8 -5 8 5 -8 5');
}
let line=[],selected=0,timer=null,stage=-1,flow=[],tabs=[],chain=[];
const play=q('.ra-play'),outcomes=all('.ra-ends button'),keys=['full','partial','none'];
function stop(){clearInterval(timer);timer=null;play.textContent=mode.matches?'Next step':'Watch the run'}
function inspect(i){selectedButton(chain,i);q('.branch').textContent=flow[i].path;q('.inspect').textContent=flow[i].description}
function draw(){
 const step=flow[stage],claim=runData.claims[selected],done=!step;
 selectedButton(tabs,done?tabs.length-1:stage);selectedButton(line,done?selected:-1);
 q('.ra-draft').hidden=!done;q('.ra-stage').hidden=done;
 if(step){q('.ra-stage .ra-cap').textContent='Workflow';q('.ra-stage h3').textContent=step.name;q('.ra-stage p').textContent=step.description}
 q('.ra-arrow').hidden=!done||!claim;q('.ra-arrow').style.display=done&&claim?'block':'none';
 q('.ra-source').textContent=step?'Step '+(stage+1):claim?.source?'Source '+claim.source:'Outcome';
 const color=claim?.removed&&!step?'#964334':'#315945';
 q('.ra-arrow').style.color=color;q('#ra-note h3').style.color=color;
 q('#ra-note h3').textContent=step?'Workflow':claim?.result||'No answer';
 q('#ra-note p').textContent=step?step.path:claim?.quote&&!claim.removed?'Found in the source:':claim?.reason||runData.answer;showEvidence(q('#ra-note .cite'),step?null:claim);
 q('.ra-caption span').textContent=step?step.name:claim?'Click a sentence to see its source.':'No claims returned.';
 if(done&&claim)linkRA()
}
function selectClaim(i){stop();stage=-1;selected=i;draw()}
function advance(){
 if(++stage>=flow.length){selected=stage-flow.length;if(selected>=line.length){stop();selected=initialClaim();stage=-1}}
 draw()
}
function queue(){
 const c=runData.claims[selected],text=flow[stage]?flow[stage].description:c?c.text+' '+c.reason:'';
 timer=setTimeout(()=>{advance();if(timer)queue()},readTime(text))
}
play.onclick=()=>{
 if(timer){stop();play.textContent='Resume';return}
 if(mode.matches){advance();return}
 timer=-1;play.textContent='Pause';advance();if(timer)queue()
};
function showView(i){stop();selectedButton(all('.switcher button'),i);q('.arch').hidden=!i;q('.ra-lab').hidden=!!i;if(!i)draw();else diagram()}
all('.switcher button').forEach((b,i)=>b.onclick=()=>showView(i));
function pick(i){
 stop();runData=model.runs[keys[i]];selectedButton(outcomes,i);
 q('#run').hidden=!runData;q('#pending').hidden=!!runData;q('.evidence').hidden=!runData;
 if(!runData){q('#pending').textContent=outcomes[i].textContent+' · Recording pending.';return}
 flow=runData.workflow;
 q('#record').open=false;stage=-1;
 q('.ra-question h2').textContent=runData.question;
 q('.ra-caption em').textContent=runData.caption||'Recorded run';
 q('.ra-draft .ra-cap').textContent=outcomes[i].textContent;
 q('.ra-missing').hidden=!runData.missing;q('.ra-missing').textContent=runData.missing?'Not covered by the sources: '+runData.missing:'';
 line=claimsAt('.ra-lines',selectClaim);selected=initialClaim();
 line.forEach((b,k)=>b.classList.toggle('cut',!!runData.claims[k].removed));
 chain=makeButtons('.chain',flow,s=>s.name,inspect);inspect(0);
 tabs=makeButtons('.ra-steps',flow,s=>s.name,k=>{stop();stage=k;draw()});
 tabs.forEach(b=>{b.innerHTML=b.innerHTML.replace(' evidence','<span class="lg"> evidence</span>')});
 q('.arch small').textContent=model.workflowNote;
 const links=q('.runlinks');links.textContent=runData.calls+' model calls · '+runData.seconds+' s';
 runData.sources.forEach((url,j)=>{const a=element('a','Source ['+(j+1)+'] ↗');a.href=url;a.className='out';a.target='_blank';a.rel='noopener';links.append(' · ',a)});
 const record=q('#record div');record.replaceChildren();
 if(runData.answer)record.append(element('p',runData.answer));
 for(const c of runData.claims)record.append(element('p',(c.removed?'Removed':'Kept')+' · '+(c.original||c.text)),element('blockquote',c.quote||''),element('p',c.detail||c.reason));
 showView(0)
}
outcomes.forEach((b,i)=>b.onclick=()=>pick(i));
q('.evidence').onclick=()=>q('#record').open=true;
for(const [key,label] of [['code','Code'],['demo','Live demo']])if(model.links[key]){const a=element('a',label+' ↗');a.href=model.links[key];a.className='out';q('#tools').append(a,'　')}
if(model.results.length){q('#run-results').hidden=false;model.results.forEach((row,i)=>{const tr=document.createElement('tr');row.forEach(v=>tr.append(element(i?'td':'th',v)));q('#run-results table').append(tr)})}
outcomes.forEach((button,i)=>{
 button.hidden=!availableKeys.includes(keys[i]);
 button.classList.toggle('separated',availableKeys.indexOf(keys[i])>0);
});
q('.ra-ends').hidden=availableKeys.length<2;
pick(keys.indexOf(initialKey));
new ResizeObserver(()=>{if(runData&&stage===-1)linkRA()}).observe(q('.ra-spread'));
