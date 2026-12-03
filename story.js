(()=>{
 const $=id=>document.getElementById(id), all=(q,root=document)=>[...root.querySelectorAll(q)], g=window.gsap, mot=()=>g&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 const stages=all('.scene'), score=$('score'), sound=$('sound'); let active=0, fires=0, landed=0, opening=false, stack=[], replyTimer=0, musicPref=null;
 score.volume=.4;
 function soundState(){const on=!score.paused;sound.setAttribute('aria-pressed',String(on));sound.querySelector('span').textContent=on?'Music on':'Music off'}
 async function music(on){try{if(on)await score.play();else score.pause()}catch{}soundState()}
 sound.addEventListener('click',()=>{musicPref=score.paused;music(musicPref)});
 function revealReset(){
   clearTimeout(replyTimer);for(const id of ['ask-again','proposal','reply-controls'])$(id).hidden=true;
   for(const id of ['reveal','ask']){$(id).hidden=false;$(id).setAttribute('aria-expanded','false')}
 }
 function show(k,remember=true){
   if(k===active)return;
   if(remember)stack.push(active);active=k;opening=false;
   stages.forEach((el,i)=>el.hidden=i!==k);$('home').hidden=k===0;$('back').hidden=k<=1;
   if(g)g.set(all('.gate,.arch-art,.cover-copy'),{clearProps:'transform,opacity'});
   if(k===3)revealReset();else clearTimeout(replyTimer);
   document.dispatchEvent(new CustomEvent('story:scene',{detail:k===3?4:k}));
   $('h'+k).focus({preventScroll:true});window.scrollTo(0,0);
   if(mot()&&k>0)g.fromTo(stages[k],{opacity:.63,y:22,rotateY:k===1?-8:0},{opacity:1,y:0,rotateY:0,duration:.7,ease:'expo.out',clearProps:'transform,opacity'});
 }
 function open(on){
   if(opening||active!==0)return;opening=true;
   if(!on)musicPref=false;music(on&&musicPref!==false);
   if(!mot()){show(1);return}
   g.timeline({onComplete:()=>show(1)})
   .to('.gate-left',{rotateY:-67,x:-24,opacity:.32,duration:.82,ease:'power3.inOut'},0)
   .to('.gate-right',{rotateY:67,x:24,opacity:.32,duration:.82,ease:'power3.inOut'},0)
   .to('.arch-art',{scale:1.1,y:-9,duration:.87,ease:'power2.inOut'},0);
 }
 function sync(){
   $('lantern').dataset.fires=String(landed);$('lantern').style.setProperty('--lit',landed);
   $('fire-count').textContent=landed===3?'3 / 3. The lantern is lit.':landed+' / 3 fireflies';
   $('fire-next').hidden=landed<3;
 }
 function reset(){
   stack=[];fires=0;landed=0;
   all('.fly').forEach(n=>{n.disabled=false;n.classList.remove('caught')});if(g)g.killTweensOf(all('.travel-light'));all('.travel-light').forEach(n=>n.remove());
   sync();show(0,false);
 }
 $('enter').addEventListener('click',()=>open(true));$('silent').addEventListener('click',()=>open(false));
 $('home').addEventListener('click',reset);$('back').addEventListener('click',()=>show(stack.pop()??0,false));
 all('[data-go]').forEach(b=>b.addEventListener('click',()=>+b.dataset.go===0?reset():show(+b.dataset.go)));
 all('.fly').forEach(button=>button.addEventListener('click',()=>{
   if(button.disabled)return;
   const a=button.getBoundingClientRect(), l=$('lantern').getBoundingClientRect();
   button.disabled=true;button.classList.add('caught');fires++;
   function finish(){landed++;sync();if(landed===3&&active===2)$('fire-next').focus({preventScroll:true})}
   if(mot()){
     const dot=document.createElement('span');dot.className='travel-light';dot.setAttribute('aria-hidden','true');dot.style.left=a.left+a.width/2+'px';dot.style.top=a.top+a.height/2+'px';document.body.append(dot);
     g.to(dot,{x:l.left+l.width/2-a.left-a.width/2,y:l.top+l.height*.61-a.top-a.height/2,scale:.45,duration:.60,ease:'power2.inOut',onComplete:()=>{dot.remove();finish()}});
   }else finish();
   if(fires<3)all('.fly').find(f=>!f.disabled)?.focus({preventScroll:true});
 }));
 $('reveal').addEventListener('click',()=>{$('reveal').hidden=true;$('reveal').setAttribute('aria-expanded','true');$('ask-again').hidden=false;$('reunion').focus()});
 $('ask').addEventListener('click',()=>{
   $('ask').hidden=true;$('ask').setAttribute('aria-expanded','true');$('proposal').hidden=false;$('proposal-line').focus();
   const reveal=()=>{if(active===3){$('reply-controls').hidden=false;if(mot())g.fromTo($('reply-controls'),{y:8,opacity:.35},{y:0,opacity:1,duration:.48,clearProps:'transform,opacity'});}};
   if(mot())replyTimer=setTimeout(reveal,790);else reveal();
 });
})();
