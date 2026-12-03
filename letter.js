(()=>{
const $=id=>document.getElementById(id), scenes=['cover','apology','petals','letter'], g=window.gsap;
const motion=()=>g&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
let history=[], page='cover', preference=null, opening=false, catchCount=0, pending=0, revealTimer=0;
const score=$('score'), sound=$('sound'), petals=[...document.querySelectorAll('.petal')], pocket=document.querySelector('.pocket');
score.volume=.38;
function ui(){sound.textContent=score.paused?'Music off':'Music on';sound.setAttribute('aria-pressed',String(!score.paused))}
async function play(on){try{if(on)await score.play();else score.pause()}catch{}ui()}
sound.addEventListener('click',()=>{preference=score.paused;play(preference)});
score.addEventListener('pause',ui);score.addEventListener('playing',ui);
function resetReveal(){clearTimeout(revealTimer);$('closing').hidden=true;$('proposal').hidden=true;$('ask').hidden=false;$('answer').hidden=true;$('reveal').hidden=false;$('reveal').setAttribute('aria-expanded','false')}
function go(dest, track=true){
 if(track&&dest!==page)history.push(page);
 opening=false;clearTimeout(revealTimer);document.querySelectorAll('.petal-flight').forEach(x=>x.remove());
 page=dest; scenes.forEach(id=>{$(id).hidden=id!==dest});$('back').hidden=page==='cover';
 if(dest==='cover'){if(g)g.set(['.mailer-flap','.riso-note','.wax'],{clearProps:'transform,opacity'});}
 if(dest==='letter')resetReveal();
 if(dest==='petals')syncPetals();
 window.scrollTo(0,0);$(dest).querySelector('h1,h2').focus({preventScroll:true});
 if(motion()&&dest!=='cover')g.fromTo($(dest),{y:19,rotateX:4,opacity:.78},{y:0,rotateX:0,opacity:1,duration:.65,ease:'expo.out',clearProps:'transform,opacity'});
}
function open(withMusic){
 if(opening)return;opening=true;if(!withMusic)preference=false;play(withMusic&&preference!==false);
 if(!motion()){go('apology');return}
 g.timeline({onComplete:()=>go('apology')})
 .to('.wax',{rotate:22,y:5,opacity:0,duration:.25},0)
 .to('.mailer-flap',{rotateX:158,duration:.78,ease:'power3.inOut'},.07)
 .to('.riso-note',{y:-43,rotate:2,duration:.67,ease:'power2.inOut'},.23);
}
$('open').addEventListener('click',()=>open(true));$('silent').addEventListener('click',()=>open(false));
$('back').addEventListener('click',()=>go(history.pop()||'cover',false));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
function syncPetals(){$('count').textContent=catchCount+' of 3 tucked in';pocket.dataset.count=String(catchCount);$('petals').dataset.tucked=String(catchCount);$('next').hidden=catchCount<3}
petals.forEach(b=>b.addEventListener('click',()=>{
 if(b.disabled)return;b.disabled=true;
 const rect=b.getBoundingClientRect(), to=pocket.getBoundingClientRect(), d=b.cloneNode(true);b.classList.add('used');++pending;
 function settle(){--pending;catchCount++;if(page==='petals'){syncPetals();if(catchCount===3)$('next').focus({preventScroll:true});}}
 if(motion()){d.className='petal petal-flight';d.disabled=true;d.setAttribute('aria-hidden','true');Object.assign(d.style,{left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px'});document.body.append(d);g.to(d,{x:to.left+to.width/2-rect.left-rect.width/2,y:to.top+to.height/2-rect.top-rect.height/2,scale:.21,rotate:24,duration:.56,ease:'power2.inOut',onComplete:()=>{d.remove();settle()}})}else settle();
 if(catchCount+pending<3)petals.find(p=>!p.disabled)?.focus({preventScroll:true});
}));
$('reveal').addEventListener('click',()=>{
 if(!$('closing').hidden)return;
 $('reveal').setAttribute('aria-expanded','true');$('reveal').hidden=true;$('closing').hidden=false;
 $('question').focus({preventScroll:true});$('question').scrollIntoView({block:'nearest'});
 if(motion())g.fromTo($('closing'),{y:11,opacity:.18},{y:0,opacity:1,duration:.53,clearProps:'transform,opacity'});
});
$('ask').addEventListener('click',()=>{
 if(!$('proposal').hidden)return;
 $('ask').hidden=true;$('proposal').hidden=false;
 $('proposal-title').focus({preventScroll:true});$('proposal-title').scrollIntoView({block:'nearest'});
 const finish=()=>{if(page!=='letter')return;$('answer').hidden=false;if(motion())g.fromTo($('answer'),{y:6,opacity:.2},{y:0,opacity:1,duration:.55,clearProps:'transform,opacity'});};
 if(motion()){g.fromTo($('proposal-title'),{y:9,opacity:.15},{y:0,opacity:1,duration:.65,clearProps:'transform,opacity'});revealTimer=setTimeout(finish,1050)}else finish();
});
})();
