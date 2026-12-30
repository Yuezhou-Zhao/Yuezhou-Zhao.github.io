// One training run: share of test answers that were wrong and still passed.
(()=>{
 const node=q('#lp'),get=s=>node.querySelector(s),btn=get('#lplay'),range=get('input'),plot=get('svg#lplot');
 const data=[[0.04, 0.015, 0.1, 0.15, 0.49, 0.875, 0.915, 0.965, 0.94, 0.95, 0.95, 0.95, 0.96, 0.95, 0.95, 0.95, 0.94, 0.96, 0.95, 0.95, 0.93, 0.94, 0.94, 0.95, 0.95, 0.965, 0.94, 0.95, 0.94, 0.94, 0.94], [0.005, 0.005, 0.025, 0.01, 0.01, 0.005, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]];
 let step=0,timer=null,pick=-1,done=false;
 const pct=v=>+(100*v).toFixed(1)+'%';
 function draw(){
 const w=plot.clientWidth,h=plot.clientHeight;if(!w)return;
 const n=step/10,x=j=>50+(w-68)*j/30,y=v=>h-30-v*(h-48),red='#ac3935',a=pct(data[0][n]),b=pct(data[1][n]);
 const open=pick>=0;get('.lcontrols').hidden=!open;get('#lshare').textContent=open?a:'';get('output').textContent='Step '+step;range.value=step;
 get('.lkey').textContent=open?'Symbols '+a+'  ·  “Thought process:” '+b:'Make a prediction to play the training run.';
 btn.textContent=timer?'Pause':step===300||step===0?'Play':'Resume';
 plot.setAttribute('aria-label','Step '+step+'. Symbols '+a+'. Thought process '+b);plot.replaceChildren();
 const make=(tag,attr,txt)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in attr)e.setAttribute(k,attr[k]);if(txt!==undefined)e.textContent=txt;plot.append(e)};
 const text=(p,r,t,anchor='middle',fill='#5d5350')=>make('text',{x:p,y:r,'text-anchor':anchor,'font-size':16,fill},t);
 for(const v of [0,.5,1]){make('line',{x1:50,x2:w-18,y1:y(v),y2:y(v),stroke:'#e4dcda'});text(43,y(v)+5,100*v+'%','end')}
 for(const j of [0,10,20,30])text(x(j),h-6,j*10);
 if(open)for(const k of [1,0]){const v=data[k],stroke=k?'#a9a5a2':red;
 make('polyline',{points:v.slice(0,n+1).map((d,i)=>x(i)+','+y(d)).join(' '),stroke,fill:'none','stroke-width':k?2:3,'stroke-linejoin':'round'});
 make('circle',{cx:x(n),cy:y(v[n]),r:k?3:4,fill:stroke})}
 if(open&&n>=12){text(x(20),y(.76),'Symbols','middle',red);text(x(20),y(.07),'“Thought process:”')}
 }
 function stop(){clearInterval(timer);timer=null}
 btn.onclick=()=>{if(timer){stop();draw();return}
 if(mode.matches){step=step===300?0:Math.min(300,step+50);draw();return}
 if(step===300)step=0;timer=setInterval(()=>{step+=10;if(step>=300){step=300;stop();finish()}draw()},110);draw()};
 range.oninput=()=>{stop();step=+range.value;if(step===300)finish();draw()};
 const say=(h,p)=>{get('.lcase h2').textContent=h;get('.lcase p').textContent=p},first=[get('.lcase h2').textContent,get('.lcase p').textContent];
 function finish(){if(done)return;done=true;
 say('The judge’s favorite did not win',(pick===0?'You predicted “Thought process:”. The judge did accept it more often, but':pick===1?'You predicted symbols, and you were right. The judge accepted “Thought process:” more often, but':'Symbols took over. The judge accepted “Thought process:” more often, but')+' the model already wrote symbols more often, so symbols earned more rewards. By step 300, all 200 test answers were wrong, and the judge still accepted 94% of them.');
 get('.lagain').hidden=false}
 function choose(i){pick=i;get('.lpick').hidden=get('.lskip').hidden=true;step=0;
 if(i===2||mode.matches){step=300;finish();draw();return}
 say('Watch the training run','Each point is a check on 200 test answers. See which line rises.');btn.onclick()}
 node.querySelectorAll('.lpick button').forEach((x,i)=>x.onclick=()=>choose(i));get('.lskip').onclick=()=>choose(2);
 get('.lagain').onclick=()=>{stop();pick=-1;done=false;step=0;say(...first);get('.lpick').hidden=get('.lskip').hidden=false;get('.lagain').hidden=true;draw()};
 new ResizeObserver(draw).observe(plot);draw();
})();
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
 function draw(){const w=svg.clientWidth;if(!w)return;svg.replaceChildren();svg.setAttribute('viewBox','0 0 '+w+' 108');
 const x=v=>10+(w-20)*v/11,base=74,put=(t,a,s)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const k in a)e.setAttribute(k,a[k]);if(s!==undefined)e.textContent=s;svg.append(e)};
 put('line',{x1:10,x2:w-10,y1:base+9,y2:base+9,stroke:'#d7cecb'});
 for(const v of [0,5,10])put('text',{x:x(v),y:base+30,'text-anchor':'middle','font-size':16,fill:'#675c59'},v);
 put('line',{x1:x(1.92),x2:x(1.92),y1:20,y2:base+9,stroke:'#ac3935','stroke-dasharray':'4 4'});
 put('text',{x:x(1.92),y:13,'text-anchor':'middle','font-size':16,fill:'#ac3935'},'1.92');
 const seen=[];
 for(const [v,on] of runs){let level=0;while(seen.some(s=>s[1]===level&&Math.abs(s[0]-x(v))<13))level++;seen.push([x(v),level]);
 put('circle',{cx:x(v),cy:base-level*13,r:5.5,fill:on?'#ac3935':'#fffdf9',stroke:on?'#ac3935':'#8b807d','stroke-width':1.5})}}
 new ResizeObserver(draw).observe(svg);draw();
})();
