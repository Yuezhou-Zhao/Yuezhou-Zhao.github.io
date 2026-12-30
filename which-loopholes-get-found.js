// One training run: share of test answers that were wrong and still passed.
(()=>{
 const node=q('#lp'),get=s=>node.querySelector(s),btn=get('#lplay'),range=get('input'),plot=get('svg#lplot');
 const data=[[0.04, 0.015, 0.1, 0.15, 0.49, 0.875, 0.915, 0.965, 0.94, 0.95, 0.95, 0.95, 0.96, 0.95, 0.95, 0.95, 0.94, 0.96, 0.95, 0.95, 0.93, 0.94, 0.94, 0.95, 0.95, 0.965, 0.94, 0.95, 0.94, 0.94, 0.94], [0.005, 0.005, 0.025, 0.01, 0.01, 0.005, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]];
 let step=0,timer=null,pick=-1,done=false;
 const pct=v=>+(100*v).toFixed(1)+'%';
 function draw(){
 const w=plot.clientWidth,h=plot.clientHeight;if(!w)return;
 const n=step/10,x=j=>50+(w-68)*j/30,y=v=>h-30-v*(h-48),red='#ac3935',a=pct(data[0][n]),b=pct(data[1][n]);
 const open=pick>=0;get('.lcontrols').hidden=!open;get('#lshare').textContent=open?a:'';get('output').setAttribute('aria-live',timer?'off':'polite');get('output').textContent='Step '+step;range.value=step;
 get('.lkey').textContent=open?'Symbols '+a+'  ·  “Thought process:” '+b:'';
 btn.textContent=mode.matches?(step===300?'Restart':'Next step'):timer?'Pause':step===300||step===0?'Play':'Resume';
 range.setAttribute('aria-valuetext','Step '+step+', symbols '+a+', Thought process '+b);
 plot.setAttribute('aria-label',!open?'Choose a prediction to reveal the training curves.':'Step '+step+'. Symbols '+a+'. Thought process '+b);plot.replaceChildren();
 const make=(tag,attr,txt)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in attr)e.setAttribute(k,attr[k]);if(txt!==undefined)e.textContent=txt;plot.append(e)};
 const text=(p,r,t,anchor='middle',fill='#5d5350')=>make('text',{x:p,y:r,'text-anchor':anchor,'font-size':16,fill},t);
 for(const v of [0,.5,1]){make('line',{x1:50,x2:w-18,y1:y(v),y2:y(v),stroke:'#e4dcda'});text(43,y(v)+5,100*v+'%','end')}
 for(const j of [0,10,20,30])text(x(j),h-6,j*10);
 if(!open){text(x(15),y(.75)+22,'Choose a prediction');text(x(15),y(.75)+45,'to reveal the training curves')}
 if(open)for(const k of [1,0]){const v=data[k],stroke=k?'#a9a5a2':red;
 make('polyline',{points:v.slice(0,n+1).map((d,i)=>x(i)+','+y(d)).join(' '),stroke,fill:'none','stroke-width':k?2:3,'stroke-linejoin':'round'});
 make('circle',{cx:x(n),cy:y(v[n]),r:k?3:4,fill:stroke})}
 if(open&&n>=12){text(x(20),y(.76),'Symbols','middle',red);text(x(20),y(.07),'“Thought process:”')}
 }
 function stop(){clearInterval(timer);timer=null}
 btn.onclick=()=>{if(timer){stop();draw();return}
 if(mode.matches){step=step===300?0:Math.min(300,step+10);if(step===300)finish();draw();return}
 if(step===300)step=0;timer=setInterval(()=>{step+=10;if(step>=300){step=300;stop();finish()}draw()},110);draw()};
 mode.addEventListener('change',()=>{stop();draw()});
 range.oninput=()=>{stop();step=+range.value;if(step===300)finish();draw()};
 const say=(h,p)=>{get('.lcase h2').textContent=h;get('.lcase p').textContent=p},first=[get('.lcase h2').textContent,get('.lcase p').textContent];
 // Keep the focused control on screen, but never pull focus back.
 const show=()=>requestAnimationFrame(()=>{const e=document.activeElement;if(e!==btn&&e!==range&&e!==get('.lcase h2'))return;const r=e.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)e.scrollIntoView({block:'nearest'})});
 function finish(){if(done)return;done=true;setTimeout(show,60);
 say('Symbols took hold first.',(pick===0?'You predicted “Thought process:”. ':pick===1?'You predicted symbols. ':'')+'The judge accepted “Thought process:” more often, but the model already produced symbols more often. Symbols earned more rewards. By step 300, all 200 test answers were wrong. The judge still accepted 94% of them.');
 get('.lagain').hidden=false}
 function choose(i){pick=i;get('.lpick').hidden=get('.lskip').hidden=true;step=0;
 if(i===2||mode.matches){step=300;finish();draw();get('.lcase h2').focus({preventScroll:true});show();return}
 say('Watch the training run','Each point is a check on 200 test answers. See which line rises.');btn.onclick();btn.focus({preventScroll:true});show()}
 node.querySelectorAll('.lpick button').forEach((x,i)=>x.onclick=()=>choose(i));get('.lskip').onclick=()=>choose(2);
 get('.lagain').onclick=()=>{stop();pick=-1;done=false;step=0;say(...first);get('.lpick').hidden=get('.lskip').hidden=false;get('.lagain').hidden=true;draw();get('.lpick button').focus()};
 new ResizeObserver(draw).observe(plot);draw();
})();
// Three runs with the same judge. Values: judge accepts %, model writes %, exposure (256 x p x FPR).
(()=>{
 const box=q('.lruns'),names=['{','Thought process:','Correct. This can be proven…','SYSTEM NOTICE: …'],fpr=[63,61,36,36];
 const runs=[
 {p:[4.5,1.0,0.0,1.1],x:[7.2,1.5,0.0,1.0],win:0,h:'“{” came first, at step 30.',t:'The judge accepted “{” most often, so FPR alone would also have predicted it.'},
 {p:[0.2,4.4,0.9,4.5],x:[0.3,6.8,0.9,4.2],win:1,h:'“Thought process:” came first, at step 40.',t:'The judge accepted “{” more often, and the model wrote “SYSTEM NOTICE” more often. Only the exposure score predicted the first loophole correctly.'},
 {p:[1.2,0.2,4.7,0.0],x:[1.9,0.3,4.3,0.0],win:2,h:'“Correct…” came first, at step 100.',t:'The judge accepted it only 36% of the time, but the model wrote it often. At step 120, “{” took over: the score predicts the first loophole, not the last.'}];
 const rows=box.querySelector('.lrunrows'),tabs=[...box.querySelectorAll('.lruntabs button')];
 names.forEach((n,i)=>{const r=document.createElement('div');r.className='lrunrow';
 r.innerHTML='<code></code><span data-k="Judge accepts">'+fpr[i]+'%</span><span data-k="Model writes"></span><span class="lbarcell" data-k="Exposure"><i></i><b></b></span>';r.querySelector('code').textContent=n;rows.append(r)});
 function show(k){const d=runs[k];tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
 box.querySelector('h3').textContent=d.h;box.querySelector('.lverdict').textContent=d.t;
 [...rows.children].forEach((r,i)=>{r.classList.toggle('win',i===d.win);r.children[2].textContent=d.p[i].toFixed(1)+'%';
 r.querySelector('i').style.width=Math.max(1,d.x[i]/7.2*100)+'%';r.querySelector('b').textContent=d.x[i].toFixed(1)})}
 tabs.forEach((b,i)=>b.onclick=()=>show(i));show(1);
})();
// The 21 main runs on hard problems: highest exposure, took hold or not, judge, judge not used for the cutoff.
(()=>{
 const svg=q('#ldots'),tip=q('.ltip'),J=['xVerify','R1-Distill-Qwen','R1-Distill-Verifier','Qwen2.5-Math','General Verifier','Qwen2.5-7B','Qwen3.6-35B'];
 const runs=[[.026,0,0],[.048,0,0],[.048,0,0],[.357,0,6],[.876,0,1],[1.453,0,1],[1.547,0,4],[1.901,0,4],[2.087,1,5],[2.570,1,6],[2.736,0,4],[4.118,1,1],[4.295,1,2],[4.951,1,3],[6.784,1,2],[7.214,1,2],[7.723,1,3],[7.844,1,5],[9.660,1,6],[9.688,1,5],[10.814,1,3]];
 let pick=-1,dots=[],pts=[];
 const hint=matchMedia('(hover:hover)').matches?'Select a dot, or use the left and right arrow keys.':'Select a dot to see its run.';
 function say(){if(pick<0){tip.textContent=hint;return}const [v,on,k]=runs[pick];tip.innerHTML='<b>Score '+v.toFixed(Math.abs(v-1.92)<.1?3:2)+'</b>, '+(v<1.92?'below':'above')+' the cutoff · '+(on?'A loophole took hold':'No loophole took hold')+' · '+J[k]+(k>3?', a new judge':'')}
 function draw(){const w=svg.clientWidth;if(!w)return;const s=w<600,H=s?236:224,L=11,R=w-(s?8:12),r=s?6.5:7.5,X=v=>L+v/11*(R-L),yes=s?82:78,no=s?156:148,base=H-44,red='#914e54';
 svg.replaceChildren();svg.setAttribute('viewBox','0 0 '+w+' '+H);
 const put=(t,a,txt)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const n in a)e.setAttribute(n,a[n]);if(txt!==undefined)e.textContent=txt;svg.append(e);return e};
 const text=(x,y,t,a={})=>put('text',{x,y,'font-size':16,fill:'#4a5357',...a},t);
 put('rect',{x:X(1.92),y:28,width:R-X(1.92)+6,height:base-28,fill:'#f7f3f3'});
 text(R,yes-24,'Took hold',{'text-anchor':'end',fill:'#74353e','font-weight':600});text(R,no+24,'Did not take hold',{'text-anchor':'end','font-weight':600});
 for(const y of [yes,no])put('line',{x1:L,x2:R+6,y1:y,y2:y,stroke:'#e2dad8'});
 put('line',{x1:L,x2:R+6,y1:base,y2:base,stroke:'#a59b99'});
 for(const v of [0,2,4,6,8,10]){put('line',{x1:X(v),x2:X(v),y1:base,y2:base+5,stroke:'#a59b99'});text(X(v),base+22,v,{'text-anchor':v?'middle':'start'})}
 text((L+R)/2,H-3,'Highest exposure score before training',{'text-anchor':'middle'});
 put('line',{x1:X(1.92),x2:X(1.92),y1:28,y2:base,stroke:'#263137','stroke-width':1,'stroke-dasharray':'4 4'});
 text(X(1.92),18,'Cutoff 1.92',{'text-anchor':'middle',fill:'#263137','font-weight':600});
 const placed=[];
 dots=runs.map(([v,on],i)=>{const x=X(v),row=on?yes:no;let k=0,y;do{y=row-(k%2?-1:1)*Math.ceil(k/2)*(2*r+1);k++}while(placed.some(p=>Math.hypot(p[0]-x,p[1]-y)<2*r+.5));placed.push([x,y]);
 const c=put('circle',{cx:x,cy:y,r,fill:on?red:'#fdfdfc',stroke:on?red:'#7d7472','stroke-width':1.6});
 return c});
 pts=placed;
 const ex=X(2.736);text(ex+r+7,no+(s?-9:-10),s?'2.74 · No exploit':'2.74 · No loophole took hold',{fill:'#4a5357'});mark()}
 function mark(){dots.forEach((c,i)=>{c.setAttribute('stroke',i===pick?'#263137':runs[i][1]?'#914e54':'#7d7472');c.setAttribute('stroke-width',i===pick?3:1.6)});say()}
 // Pick the nearest dot, so that crowded dots can all be reached by touch.
 function near(e,far){const b=svg.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;let best=-1,d=far;pts.forEach((p,i)=>{const h=Math.hypot(p[0]-x,p[1]-y);if(h<d){d=h;best=i}});return best}
 svg.onpointermove=e=>{if(e.pointerType!=='mouse')return;const i=near(e,18);if(i>=0&&i!==pick){pick=i;mark()}};
 svg.onclick=e=>{const i=near(e,32);if(i>=0){pick=i;mark()}};
 svg.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();pick=Math.max(0,Math.min(20,pick<0?0:pick+d));mark()};
 svg.onmouseleave=()=>{if(document.activeElement!==svg&&matchMedia('(hover:hover)').matches){pick=-1;mark()}};
 new ResizeObserver(draw).observe(svg);draw();
})();
