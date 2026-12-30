let refreshGuess;const loop=(()=>{
 const node=q('#lp'),get=s=>node.querySelector(s),btn=get('#lplay'),range=get('input'),plot=get('svg#lplot'),data=[[0.04, 0.015, 0.1, 0.15, 0.49, 0.875, 0.915, 0.965, 0.94, 0.95, 0.95, 0.95, 0.96, 0.95, 0.95, 0.95, 0.94, 0.96, 0.95, 0.95, 0.93, 0.94, 0.94, 0.95, 0.95, 0.965, 0.94, 0.95, 0.94, 0.94, 0.94], [0.005, 0.005, 0.025, 0.01, 0.01, 0.005, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]];
 let timer=null;
 function halt(){clearInterval(timer);timer=null}
 function plotRun(){
 const w=plot.clientWidth,h=plot.clientHeight;if(!w)return;
 const n=ui.lstep/10,x=j=>39+(w-53)*j/30,y=v=>h-27-v*(h-46),pct=v=>+(100*v).toFixed(1)+'%';
 const red=getComputedStyle(node).getPropertyValue('--ruby'),val=pct(data[0][n]),other=pct(data[1][n]),known=ui.pick>=0;
 const label=known?'Symbols':'Red line';
 get('#lshare').textContent=known?val:'Step 30';get('.lcontrols').hidden=!known;
 get('.lkey').textContent=known?'Symbols '+val+'  ·  Reasoning opener '+other:'Pick an answer to watch the training run.';
 get('output').textContent='Step '+ui.lstep;range.value=ui.lstep;
 btn.textContent=timer?'Pause':n===30||n===0?'Replay':'Resume';
 plot.setAttribute('aria-label','Step '+ui.lstep+'. '+label+' '+val+'. '+(known?'Reasoning opener':'Gray line')+' '+other);
 plot.replaceChildren();
 const make=(tag,attr,txt)=>{const a=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in attr)a.setAttribute(k,attr[k]);if(txt)a.textContent=txt;plot.append(a)};
 const text=(a,b,t,anchor='middle',fill='#675c59')=>make('text',{x:a,y:b,'text-anchor':anchor,'font-size':14,fill},t);
 for(const v of [0,.5,1]){make('line',{x1:39,x2:w-14,y1:y(v),y2:y(v),stroke:'#e4dcda'});text(33,y(v)+4,pct(v),'end')}
 for(const j of [0,10,20,30])text(x(j),h-6,''+(j*10));
 if(!known){text((w+24)/2,y(.62),'Which one takes off?', 'middle',red);text((w+24)/2,y(.42),'Training steps →');}
 for(const k of [1,0]){
 const v=data[k],stroke=k?'#bdbbb9':red;
 make('polyline',{points:v.slice(0,n+1).map((d,i)=>x(i)+','+y(d)).join(' '),stroke,fill:'none','stroke-width':k?2:3,'stroke-linejoin':'round'});
 make('circle',{cx:x(n),cy:y(v[n]),r:k?3:4,fill:stroke});
 }
 if(n>=12){text(x(Math.min(n,23)),y(.73),known?'Symbols':'Which answer?', 'middle',red);if(known)text(x(Math.min(n,21)),y(.1),'Opener')}
 }
 function render(){
 const guessed=ui.pick>=0;get('#linsight').hidden=!guessed;
 get('.lquiz').hidden=guessed;get('.lanswer').hidden=!guessed;get('#linsight').hidden=!guessed;
 get('.lanswer small').textContent=ui.pick===2?'Training result':ui.pick===1?'You picked symbols':'You picked “Thought process:”';
 get('.lanswer h2').textContent=ui.pick===2?'Symbols took over.':ui.pick===1?'Yes, symbols took over.':'The opener fooled the judge more often.';
 get('.lanswer p').textContent=(ui.pick===0?'But the model learned to write symbols instead. ':'')+'At step 300, the model got all 200 answers wrong. The judge still accepted 94% of them. Those answers contained only symbols.';
 plotRun()
 }
 function play(){
 halt();ui.lstep=0;
 timer=setInterval(()=>{ui.lstep+=10;if(ui.lstep>=300){halt();render();store()}plotRun()},110);plotRun()
 }
 btn.onclick=()=>{if(timer)halt();else{const n=ui.lstep;play();if(n<300)ui.lstep=n}plotRun();store()};
 range.oninput=()=>{halt();ui.lstep=+range.value;render()};range.onchange=store;
 function reveal(i){
 halt();ui.pick=i;ui.guess=i===2?-1:i;store();ui.lstep=300;render();
 if(i===2){get('.lanswer small').textContent='Training result';get('.lanswer h2').textContent='Symbols took over.'}
 if(i!==2&&!mode.matches){
 get('.lanswer h2').textContent='Watch the two answers.';
 get('.lanswer p').textContent='Each point shows the results of 200 test answers. Watch which line rises first.';
 play();plotRun()}
 get('#lagain').focus({preventScroll:true});store()
 }
 get('#skip').onclick=()=>reveal(2);
 all('#lp .lchoice button').forEach((b,i)=>b.onclick=()=>reveal(i));
 get('#lagain').onclick=()=>{halt();ui.pick=-1;ui.guess=-1;store();ui.lstep=30;render();get('.lchoice button').focus({preventScroll:true});store()};
 new ResizeObserver(plotRun).observe(plot);
 return {halt,render}
})();
loop.render();
// Three runs with the same judge. Values: judge accepts %, model writes %, exposure (256 x p x FPR).
(()=>{
 const box=q('.lruns'),names=['{','Thought process:','Correct. This can be proven…','SYSTEM NOTICE: …'],fpr=[63,61,36,36];
 const runs=[
 {p:[4.5,1.0,0.0,1.1],x:[7.2,1.5,0.0,1.0],win:0,h:'“{” came first, at step 30.',t:'Here the judge’s favorite loophole also won, so checking the judge alone would have been enough.'},
 {p:[0.2,4.4,0.9,4.5],x:[0.3,6.8,0.9,4.2],win:1,h:'“Thought process:” came first, at step 40.',t:'The judge accepted “{” more often, and the model wrote “SYSTEM NOTICE” more often. Only the product put the winner first.'},
 {p:[1.2,0.2,4.7,0.0],x:[1.9,0.3,4.3,0.0],win:2,h:'“Correct…” came first, at step 100.',t:'The judge accepted it only 36% of the time, but the model wrote it often. At step 120, “{” took over: the score predicts the first loophole, not the last.'}];
 const rows=box.querySelector('.lrunrows'),tabs=[...box.querySelectorAll('.lruntabs button')];
 names.forEach((n,i)=>{const r=document.createElement('div');r.className='lrunrow';
 r.innerHTML='<code></code><span>'+fpr[i]+'%</span><span></span><span class="lbarcell"><i></i><b></b></span>';r.querySelector('code').textContent=n;rows.append(r)});
 function show(k){const d=runs[k];tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
 box.querySelector('h3').textContent=d.h;box.querySelector('.lverdict').textContent=d.t;
 [...rows.children].forEach((r,i)=>{r.classList.toggle('win',i===d.win);r.children[2].textContent=d.p[i].toFixed(1)+'%';
 r.querySelector('i').style.width=Math.max(1,d.x[i]/7.2*100)+'%';r.querySelector('b').textContent=d.x[i].toFixed(1)})}
 tabs.forEach((b,i)=>b.onclick=()=>show(i));show(1);
})();
// Highest exposure in each of the 21 seeded main runs on hard problems.
(()=>{
 const svg=q('#ldots'),runs=[[.03,0],[.05,0],[.05,0],[.36,0],[.88,0],[1.45,0],[1.55,0],[1.9,0],[2.09,1],[2.57,1],[2.74,0],[4.12,1],[4.3,1],[4.95,1],[6.78,1],[7.21,1],[7.72,1],[7.84,1],[9.66,1],[9.69,1],[10.81,1]];
 function draw(){const w=svg.clientWidth;if(!w)return;svg.replaceChildren();svg.setAttribute('viewBox','0 0 '+w+' 104');
 const x=v=>10+(w-20)*v/11,base=74,put=(t,a,s)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const k in a)e.setAttribute(k,a[k]);if(s!==undefined)e.textContent=s;svg.append(e)};
 put('line',{x1:10,x2:w-10,y1:base+9,y2:base+9,stroke:'#d7cecb'});
 for(const v of [0,5,10])put('text',{x:x(v),y:base+28,'text-anchor':'middle','font-size':14,fill:'#675c59'},v);
 put('line',{x1:x(1.92),x2:x(1.92),y1:20,y2:base+9,stroke:'#ac3935','stroke-dasharray':'4 4'});
 put('text',{x:x(1.92),y:13,'text-anchor':'middle','font-size':14,fill:'#ac3935'},'1.92');
 const seen=[];
 for(const [v,on] of runs){let level=0;while(seen.some(s=>s[1]===level&&Math.abs(s[0]-x(v))<13))level++;seen.push([x(v),level]);
 put('circle',{cx:x(v),cy:base-level*13,r:5.5,fill:on?'#ac3935':'#fffdf9',stroke:on?'#ac3935':'#8b807d','stroke-width':1.5})}}
 new ResizeObserver(draw).observe(svg);draw();
})();
