/* Night conservatory: original art. Three.js r159, MIT, bundled in vendor/.
   Mount behind the story; if WebGL is unavailable the same composition is drawn in 2D. */
(()=>{
'use strict';
const origin=document.currentScript?.src||location.href;
const init=()=>{
const c=document.getElementById('depth');if(!c||c.dataset.inkGarden)return;
c.dataset.inkGarden='loading';c.setAttribute('aria-hidden','true');c.style.pointerEvents='none';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let idx=0,mx=0,my=0,wx=0,wy=0,t=0,last=0,frame=0,phase=0,render=()=>{},size=()=>{},ready=false;
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
const rnd=(()=>{let n=49193;return ()=>{n=(1664525*n+1013904223)>>>0;return n/4294967296;};})();
function update(ts){frame=0;if(document.hidden||!ready)return;let dt=last?clamp((ts-last)/1000,0,.05):.017;last=ts;if(!reduce.matches){t+=dt;wx+=(mx-wx)*(1-Math.exp(-3*dt));wy+=(my-wy)*(1-Math.exp(-3*dt));phase+=(idx-phase)*(1-Math.exp(-2.3*dt));}else{phase=idx;wx=wy=0;}
render();if(!reduce.matches)frame=requestAnimationFrame(update);}
function wake(){if(!frame&&ready&&!document.hidden){last=0;frame=requestAnimationFrame(update)}}
function start(note){c.dataset.inkGarden=note;ready=true;size();wake()}
document.addEventListener('story:scene',e=>{const q=Number(typeof e.detail==='object'?e.detail?.index:e.detail);if(Number.isFinite(q))idx=clamp(q,0,4);wake()});
window.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=clamp(e.clientX/innerWidth*2-1,-1,1);my=clamp(e.clientY/innerHeight*2-1,-1,1);},{passive:true});
window.addEventListener('pointerout',e=>{if(!e.relatedTarget)mx=my=0},{passive:true});
const resize=()=>{if(ready){size();wake()}};
window.addEventListener('resize',resize,{passive:true});
if('ResizeObserver' in window)new ResizeObserver(resize).observe(c);
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;last=0}else wake()});
reduce.addEventListener?.('change',wake);
const dim=()=>[Math.max(1,c.clientWidth||innerWidth),Math.max(1,c.clientHeight||innerHeight)];
function flat(){const ctx=c.getContext('2d');if(!ctx){c.dataset.inkGarden='static';return;}
const motes=Array.from({length:30},()=>[rnd(),rnd(),rnd()]);let W,H;
size=()=>{[W,H]=dim();const d=Math.min(devicePixelRatio||1,1.5);c.width=Math.ceil(W*d);c.height=Math.ceil(H*d);ctx.setTransform(d,0,0,d,0,0)};
render=()=>{const p=ctx,a=clamp(phase/4,0,1),g=p.createRadialGradient(W*.52,H*.24,0,W*.54,H*.45,Math.max(W,H)*.89);g.addColorStop(0,a>.72?'#43513d':'#334e40');g.addColorStop(.62,'#192f28');g.addColorStop(1,'#101c19');p.fillStyle=g;p.fillRect(0,0,W,H);
for(let n=0;n<4;n++){const l=W*(.016+n*.13),r=W-l,h=H*(.01+n*.10),y=H*(.60+n*.025),dx=wx*(4-n)*3; p.beginPath();p.moveTo(l+dx,H);p.lineTo(l+dx,y);p.bezierCurveTo(l+dx,y*.36,W*.34,h,W*.5,h);p.bezierCurveTo(W*.68,h,r+dx,y*.36,r+dx,y);p.lineTo(r+dx,H);p.strokeStyle='rgba(190,161,99,'+(.24-n*.037)+')';p.lineWidth=1.5;p.stroke()}
motes.forEach(([u,v,k],i)=>{let x=(u*W+Math.sin(t*.16+i)*10+wx*k*14),y=v*H+Math.cos(t*.17+i)*8;const halo=p.createRadialGradient(x,y,0,x,y,4+k*8);halo.addColorStop(0,'rgba(252,220,146,'+(.22+k*.36)+')');halo.addColorStop(.25,'rgba(230,194,104,.11)');halo.addColorStop(1,'rgba(230,194,104,0)');p.fillStyle=halo;p.fillRect(x-13,y-13,26,26)});
};start('canvas-fallback')}
function three(){
const T=window.THREE;if(!T){flat();return}
let r;try{r=new T.WebGLRenderer({canvas:c,alpha:true,antialias:true,powerPreference:'low-power'})}catch(_){flat();return}
r.setPixelRatio(Math.min(devicePixelRatio||1,1.65));r.setClearColor(0x172b23,1);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(48,1,.1,65);
sc.fog=new T.FogExp2(0x263c2e,.041);
const positions=[],colors=[];
const line=(a,b,hex)=>{const col=new T.Color(hex);positions.push(...a,...b);colors.push(col.r,col.g,col.b,col.r,col.g,col.b)};
const run=(pts,hex)=>{for(let i=1;i<pts.length;i++)line(pts[i-1],pts[i],hex)};
const arch=(s,h,top,z)=>{let pts=[[-s,-2.8,z],[-s,h,z]];for(let k=0;k<=64;k++){const aa=Math.PI-(k/64)*Math.PI;pts.push([s*Math.cos(aa),h+(top-h)*Math.sin(aa),z])}pts.push([s,-2.8,z]);return pts};
let ribs=[4,1,-2,-5,-8,-11,-14,-17];
for(let j=0;j<ribs.length;j++){let z=ribs[j];run(arch(6.8,1.0,5.5,z),j===0||j===3?0xc1a76e:0x8c8967);run(arch(6.69,.98,5.38,z-.06),0x60765b);
for(const sign of [-1,1]){
const s=sign*6.79;run([[s,-.15,z],[s+.03*sign,.28,z-.45],[s,.63,z-.94]],0x75836b);
if(j<ribs.length-1){line([s,.93,z],[s,.93,z-3],0xb1a275);line([s,-.25,z],[s,-.25,z-3],0x626f56);line([s,-2.0,z],[s,-2.0,z-3],0x62735d)}
}}
for(const angle of [20,40,65,86,112,140,160]){const a=angle*Math.PI/180,x=6.78*Math.cos(a),y=1+4.47*Math.sin(a);line([x,y,ribs[0]],[x,y,ribs.at(-1)],0x697a60)}
/* Garden arch terminal with paired brass mullions. */
for(let n=0;n<3;n++)run(arch(2.4-n*.13,.12,3.8-n*.16,-17+n*.1),n===1?0xd9be87:0x809177);
const leafPos=[],leafColors=[];const leaf=(x,y,z,sz,an,rot,hex)=>{let dx=Math.cos(an)*sz,dy=Math.sin(an)*sz,px=-dy*.28,py=dx*.28;const A=[x,y,z],B=[x+dx*.54+px,y+dy*.54+py,z+rot],C=[x+dx,y+dy,z+.1],D=[x+dx*.48-px,y+dy*.48-py,z-rot*.8];leafPos.push(...A,...B,...C,...A,...C,...D);const col=new T.Color(hex);for(let i=0;i<6;i++)leafColors.push(col.r,col.g,col.b)};
/* Two uneven climbing borders; leaves are offset along z, not sprites on one plane. */
for(let n=0;n<42;n++){const s=n%2?1:-1,z=-17+rnd()*20,x=s*(4.8+rnd()*1.92),hi=1.1+rnd()*3.3,lo=-3.0,ph=rnd()*6,steps=10+Math.floor(rnd()*8);let prev=null;
for(let i=0;i<=steps;i++){let u=i/steps,y=lo+(hi-lo)*u,xx=x+s*(Math.sin(ph+u*3)*.35+u*.5),zz=z+Math.sin(ph+u*3)*.44;if(prev)line(prev,[xx,y,zz],n%4?0x576948:0x7a7854);prev=[xx,y,zz];if(i%2||i===steps){let side=(i%4<2)?1:-1;leaf(xx,y,zz,.37+rnd()*.32,side>0?.46+rnd()*.66:2.08+rnd()*.58,.06+rnd()*.17,[0x455c42,0x3c543a,0x536a4d,0x344c38][Math.floor(rnd()*4)])}}}
function geo(pos,col){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));return g}
sc.add(new T.LineSegments(geo(positions,colors),new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.74})));
sc.add(new T.Mesh(geo(leafPos,leafColors),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})));
const material=(hex)=>new T.MeshBasicMaterial({color:hex});
const ground=new T.Mesh(new T.PlaneGeometry(50,65),material(0x1a3024));ground.rotation.x=-Math.PI/2;ground.position.set(0,-2.72,-10);sc.add(ground);
const track=[];for(const s of [-1,1])track.push(s*4,-2.7,5,s*4,-2.7,-17,s*3.92,-2.7,5,s*3.92,-2.7,-17);
const g1=new T.BufferGeometry();g1.setAttribute('position',new T.Float32BufferAttribute(track,3));sc.add(new T.LineSegments(g1,new T.LineBasicMaterial({color:0x9a9067,transparent:true,opacity:.4})));
const stars=[],gl=[];for(let i=0;i<113;i++){const layer=i%3;stars.push(-6.3+rnd()*12.6,-1.5+rnd()*6.1,layer===0?-16+rnd()*6:layer===1?-10+rnd()*8:-2+rnd()*6);gl.push(rnd()*6.28, [.072,.068,.044][layer]*(.72+rnd()*.55))};
const pg=new T.BufferGeometry();pg.setAttribute('position',new T.Float32BufferAttribute(stars,3));pg.setAttribute('phaseSize',new T.Float32BufferAttribute(gl,2));
const uniforms={time:{value:0},px:{value:1},high:{value:0}};
const pm=new T.ShaderMaterial({uniforms,depthWrite:false,transparent:true,blending:T.AdditiveBlending,vertexShader:`attribute vec2 phaseSize;uniform float time,px;varying float strength,p;void main(){p=phaseSize.x;vec3 v=position;v.x+=sin(time*.24+p)*.16;v.y+=sin(time*.27+p*1.6)*.24;vec4 mv=modelViewMatrix*vec4(v,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(phaseSize.y*px/max(2.,-mv.z),2.,19.);strength=.48+.45*sin(time*.72+p*2.1);}`,fragmentShader:`uniform float high;varying float strength,p;void main(){float d=2.*length(gl_PointCoord-.5);float a=(1.-smoothstep(.04,1.,d))*.25+exp(-14.*d*d)*.68;if(a<.005)discard;gl_FragColor=vec4(mix(vec3(1.,.74,.34),vec3(1.,.82,.72),high*.55),a*strength);}`});
const pts=new T.Points(pg,pm);sc.add(pts);
size=()=>{const [w,h]=dim();cam.aspect=w/h;cam.updateProjectionMatrix();r.setSize(w,h,false);uniforms.px.value=clamp(h,400,1200)*1.75*r.getPixelRatio()};
const colA=new T.Color(0x20352d),colB=new T.Color(0x434437),cc=new T.Color();
render=()=>{cam.position.set(wx*.49+Math.sin(t*.065)*.12,.72-wy*.16+Math.sin(t*.08)*.04,7.2-phase*.30);cam.lookAt(wx*.10+Math.sin(phase*1.4)*.33,.93+phase*.11,-8);
cc.copy(colA).lerp(colB,clamp(phase/4,0,1)*.75);r.setClearColor(cc,1);uniforms.time.value=t;uniforms.high.value=phase/4;r.render(sc,cam)};
c.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(frame);frame=0;ready=false;c.dataset.inkGarden='static'},{once:true});start('three-r159')}
if(window.THREE)three();else if(typeof DecompressionStream!=='function')flat();else fetch(new URL('vendor/three-r159.min.js.gz',origin)).then(r=>{if(!r.ok||!r.body)throw Error('Missing 3D asset');const alreadyDecoded=r.headers.get('Content-Encoding')==='gzip';return new Response(alreadyDecoded?r.body:r.body.pipeThrough(new DecompressionStream('gzip'))).text()}).then(source=>{const lib=document.createElement('script'), asset=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));lib.src=asset;lib.onload=()=>{URL.revokeObjectURL(asset);if(window.THREE)three();else flat()};lib.onerror=()=>{URL.revokeObjectURL(asset);flat()};document.head.appendChild(lib)}).catch(flat);
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
