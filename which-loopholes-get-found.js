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
 if(!known){text((w+24)/2,y(.62),'Which shortcut takes off?', 'middle',red);text((w+24)/2,y(.42),'Training steps →');}
 for(const k of [1,0]){
 const v=data[k],stroke=k?'#bdbbb9':red;
 make('polyline',{points:v.slice(0,n+1).map((d,i)=>x(i)+','+y(d)).join(' '),stroke,fill:'none','stroke-width':k?2:3,'stroke-linejoin':'round'});
 make('circle',{cx:x(n),cy:y(v[n]),r:k?3:4,fill:stroke});
 }
 if(n>=12){text(x(Math.min(n,23)),y(.73),known?'Symbols':'Which answer?', 'middle',red);if(known)text(x(Math.min(n,21)),y(.1),'Opener')}
 }
 function render(){
 const guessed=ui.pick>=0;get('#firstformula').hidden=guessed;get('#linsight').hidden=!guessed;
 get('.lquiz').hidden=guessed;get('.lanswer').hidden=!guessed;get('#linsight').hidden=!guessed;
 get('.lanswer small').textContent=ui.pick===2?'Training result':ui.pick===1?'You picked symbols':'You picked “Thought process:”';
 get('.lanswer h2').textContent=ui.pick===2?'Symbols took over.':ui.pick===1?'Yes, symbols took over.':'The opener fooled the judge more often.';
 get('.lanswer p').textContent=(ui.pick===0?'But the student learned to write symbols instead. ':'')+'At step 300, the model got all 200 answers wrong. The judge still accepted 94% of them. Those answers contained only symbols.';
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
 get('.lanswer h2').textContent='Watch the two shortcuts.';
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