const audit=(()=>{
 const box=q('#ca'), el=s=>box.querySelector(s), list=s=>Array.from(box.querySelectorAll(s));
 const cards=[{"rule": "Equal termination rights", "result": "Violation", "clause": "Article 3.3", "reason": "Only Party A may terminate."}, {"rule": "Limit on late penalties", "result": "Violation", "clause": "Article 4.1", "reason": "The late penalty has no upper limit."}, {"rule": "Confidentiality clause", "result": "Compliant", "clause": "Article 5.1", "reason": "The contract contains a clear duty of confidentiality."}], prompts=[
 ['Can both parties end the contract on equal terms?','Look for another clause giving Party B the same right to terminate.'],
 ['Is there a cap on late delivery penalties?','Check whether another clause caps the total penalty.'],
 ['Does the contract require confidentiality?','Check whether an exception limits that duty.']
 ], excerpts=["Party A may terminate this contract alone at any time, effective when the notice reaches Party B. Party B may not object or claim compensation for any reason.", "If Party B delivers late, it shall pay Party A 0.5% of the total contract price for each day of delay. There is no upper limit on the total penalty until Party B completes delivery.", "Both parties shall keep confidential the other party’s trade secrets…"];
 const modes=['Standard','Strict','Max'], depths=['One assessment, then the quote check.','Challenge the first answer if it is a violation, unclear or low-confidence.','Then validate violations, low-confidence results and changed verdicts again.'];
 const phases=['Initial assessment','Quote check','Adversarial challenge','Independent validation','Result'];
 const passes=i=>cards[i].result==='Compliant';
 const active=()=>[0,1,...(ui.cm&&!passes(ui.cr)?[2]:[]),...(ui.cm===2&&!passes(ui.cr)?[3]:[]),4];
 const replay=replayClock();
 function stop(){replay.cancel()}
 function manual(fn){stop();fn();display();ui.rule=ui.cr;store()}
 function group(sel,key,labels,action){
  if(labels)el(sel).innerHTML=labels.map(t=>'<button>'+t+'</button>').join('');
  list(sel+' button').forEach((b,i)=>b.onclick=()=>manual(()=>{ui[key]=i;action?.(i)}))
 }
 group('.csteps','cp',null,i=>{if(i===2)ui.cf=0});
 group('.cmodes','cm',null,()=>ui.cf=0);
 group('.cswitch','ci');
 for(const s of ['.crules','.cclauses','.cfindings'])group(s,'cr',cards.map(x=>x.rule));
 list('[data-do]').forEach(b=>b.onclick=()=>{manual(()=>{ui.cp=+b.dataset.do;ui.cf=ui.cp===3?4:0});if(ui.cp===2&&!mode.matches){run();display()}list('.csteps button')[ui.cp].focus()});
 function display(){
 const i=ui.cr,c=cards[i], steps=active();
 if(!steps.includes(ui.cf))ui.cf=0;
 const notes=[prompts[i][0],'Check that the cited words appear in '+c.clause+'.',prompts[i][1],'In a new conversation, the same model checks the finding without seeing the earlier reasoning.',c.result+' · '+c.reason+(ui.cm&&passes(i)?' A confident pass skips the other reviews.':'')];
 list('.cpage').forEach((p,j)=>p.hidden=ui.cp!==j);
 for(const [s,key] of Object.entries({csteps:'cp',cmodes:'cm',cswitch:'ci',crules:'cr',cclauses:'cr',cfindings:'cr'}))
 list('.'+s+' button').forEach((b,j)=>b.setAttribute('aria-pressed',j===ui[key]));
 list('.cclauses button').forEach((b,j)=>{
 let t=excerpts[j], phrase=['Party A may terminate this contract alone at any time','There is no upper limit on the total penalty','Both parties shall keep confidential'][j];
 b.innerHTML='<span class="ccap">'+cards[j].clause+'</span>　'+(j===i?t.replace(phrase,'<mark>'+phrase+'</mark>'):(j===2?'Both parties shall keep confidential…':t.split(' ').slice(0,7).join(' ')+'…'))
 });
 list('.cfindings button').forEach((b,j)=>{let r=cards[j];b.innerHTML='<b>'+r.rule+'</b><span><em>'+r.result+'</em>'+r.clause+'</span>'+(i===j?'<small>'+r.reason+'</small>':'')});
 el('.cdepth').textContent=depths[ui.cm];
 el('.cprogress').innerHTML=cards.map((r,j)=>'<div>'+r.rule+'<span>'+(ui.cf===4||(ui.cf>1&&passes(j))?r.result:phases[ui.cf])+' · '+r.clause+'</span></div>').join('');
 el('.cphase').textContent=phases[ui.cf]+' · '+c.rule;
 el('.cwhy').textContent=notes[ui.cf];
 el('.chint').textContent=ui.cp===3?'Select a finding or a clause.':modes[ui.cm]+' · '+(ui.cf===4&&ui.cp===2&&ui.cm!==1?'Result from the saved Strict run':'Illustrative replay');
 el('.cfrom').textContent=ui.cp===3&&ui.cm!==1?'Showing the saved Strict report.'+(ui.cm===2?' The Max verdict was not recorded.':''):'Three saved findings · Synthetic contract translated from Chinese.';
 list('.czoom img').forEach((b,j)=>b.hidden=j!==ui.ci);
 flow(ui.cm);
 el('#cplay').textContent=mode.matches?'Next step':replay.playing?'Pause':replay.paused?'Resume':'Watch the review';
 }
 // The same rule in each mode. Only Strict was saved, so Max shows no result for the last step.
 function flow(m){const li=list('.rflow.modes li');list('.fmodes button').forEach((b,i)=>b.setAttribute('aria-pressed',i===m));
 li[1].className=m?'':'skip';li[1].lastElementChild.textContent=m?'No clause gives Party B an equal right, so the verdict stays':'Skipped in Standard mode';
 li[2].className=m===2?'plan':'skip';li[2].lastElementChild.textContent=m===2?'Would run for this violation':'Skipped in '+modes[m]+' mode';
 el('.fstate').textContent=modes[m]+' · '+(m===1?'Recorded example':'Illustrative workflow');
 el('.fnote').textContent=['This example was recorded in Strict mode. Standard would stop after the first review.','Recorded on a synthetic contract. This rule used 2 model calls.','This example was recorded in Strict mode. Max would ask the same model to review the finding in a new conversation. Its verdict was not recorded.'][m]}
 list('.fmodes button').forEach((b,i)=>b.onclick=()=>manual(()=>{ui.cm=i;ui.cf=ui.cp===3?4:0}));
 function run(){
 replay.schedule(()=>{
 const previous=ui.cp;
 const moveFocus=list('.cpage')[previous].contains(document.activeElement);
 if(ui.cp<2){ui.cp++;ui.cf=0}
 else if(ui.cf===4){ui.cp=3;stop();store()}
 else ui.cf=active()[active().indexOf(ui.cf)+1];
 display();
 if(moveFocus&&ui.cp!==previous)list('.csteps button')[ui.cp].focus();
 if(ui.cp!==3)run();
 },readTime((list('.cpage')[ui.cp].querySelector('.cexplain')||el('.cwhy')).textContent));
 el('#cplay').textContent='Pause';
 }
 el('#cplay').onclick=()=>{
 if(replay.playing)replay.pause();
 else if(mode.matches){const a=active();if(ui.cp===2&&ui.cf!==4)ui.cf=a[a.indexOf(ui.cf)+1];else{ui.cp=(ui.cp+1)%4;ui.cf=0}}
 else if(replay.paused)replay.resume();
 else{ui.cp=0;ui.cf=0;display();run()}
 display();store()
 };
 mode.addEventListener('change',()=>{stop();display()});
 const dialog=el('dialog');
 el('.czoom').onclick=()=>{let img=list('.czoom img')[ui.ci];el('dialog img').src=img.src;el('dialog img').alt=img.alt;dialog.showModal();el('.viewer-scroll').scrollTo(0,0)};
 el('dialog button').onclick=()=>dialog.close();
 return {display,stop}
})();
audit.display();
{const b=all('.cviews button');b.forEach((x,i)=>x.onclick=()=>{audit.stop();audit.display();b.forEach((y,j)=>y.setAttribute('aria-pressed',i===j));q('.clab').hidden=i===1;q('.cproduct').hidden=i===0})}
