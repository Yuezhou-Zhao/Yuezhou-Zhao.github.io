const model=window.RESEARCH;
const availableKeys=['full','partial','none'].filter(key=>model.runs[key]);
const initialKey=availableKeys.includes(model.featured)?model.featured:availableKeys[0];
let runData=model.runs[initialKey];
function initialClaim(){
 const first=runData.claims.findIndex(c=>c.removed);
 return first<0?runData.claims.length-1:first;
}
function element(tag,text){const e=document.createElement(tag);e.textContent=text;return e}
function makeButtons(parent,items,label,fn){
 const target=q(parent);target.replaceChildren();
 return items.map((item,i)=>{const b=element('button',label(item));b.onclick=()=>fn(i);target.append(b);return b})
}
function claimsAt(parent,fn){
 const items=runData.claims;
 const buttons=makeButtons(parent,items,()=>'',fn);
 buttons.forEach((b,i)=>{
 const c=items[i];b.append(element(c.removed&&parent==='.sentences'?'del':'span',c.text));
 if(c.source)b.append(element('sup','\u00a0['+c.source+']'));
 b.classList.toggle('removed',!!c.removed)
 });
 if(!buttons.length)q(parent).textContent=runData.answer;
 return buttons
}
function selectedButton(list,index){list.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))}
// The evidence behind one sentence: the recorded quote, its source, and any other cited sources.
function showEvidence(box,c){
 box.replaceChildren();if(!c||!c.quote||!c.source)return;
 const link=(n,text)=>{const a=element('a',text);a.href=runData.sources[n-1];a.target='_blank';a.rel='noopener';a.className='out';return a};
 if(c.removed)box.append(element('small','Closest passage in the source'));
 box.append(element('blockquote','“'+c.quote+'”'),link(c.source,'Open source ['+c.source+'] ↗'));
 const more=[...new Set((c.original||'').match(/\[(\d+)\]/g)||[])].map(x=>+x.slice(1,-1)).filter(n=>n!==c.source);
 if(more.length){const s=element('small','Also cited: ');more.forEach(n=>s.append(link(n,'['+n+']'),' '));box.append(s)}
}
