const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced&&window.IntersectionObserver){
 const io=new IntersectionObserver(items=>items.forEach(i=>{if(i.isIntersecting){i.target.classList.add('arrive');io.unobserve(i.target)}}),{threshold:.14});
 $$('.intro,.textureGrid,.specs').forEach(el=>io.observe(el))
}
// Two moving bundles of filaments, with small travelling packets of characters.
const loom=$('#loom'),g=loom.getContext('2d');
let w,h,phase=0,rAF=0,last=0,paused=reduced,dx=0,dy=0,tx=0,ty=0;
function fit(){
 const ratio=Math.min(devicePixelRatio,1.7);
 w=loom.clientWidth;h=loom.clientHeight;loom.width=w*ratio;loom.height=h*ratio;g.setTransform(ratio,0,0,ratio,0,0);paint()
}
function paint(){
 g.clearRect(0,0,w,h);
 const {sin,cos,PI}=Math,t=phase;
 for(let bundle=0;bundle<2;bundle++){
 const n=bundle?74:46;
 const ramp=g.createLinearGradient(0,0,w,0);
 const cols=bundle?['#ff6500','#ff970e','#ff5100','#ffa923','#ff6300']:['#114ea1','#65bbff','#165dd7','#7abcf8','#2061cb'];
 cols.forEach((c,i)=>ramp.addColorStop(i/4,c));
 const count=Math.ceil(w/6),base=[],sinA=[],cosA=[];
 for(let j=0;j<=count;j++){
 const u=j/count,x=u*w,angle=(u*2.38+.2)*PI;
 const drift=sin(t*.7+u*5)*.034;
 const dist=(u-.5-dx)*5;
 const curve=bundle?.69+.115*sin(u*6.2-1.25+.22*cos(t))-.06*cos(u*10+.5+t*.25):.733+.109*cos(u*7-.5+.22*sin(t));
 const lift=(u-.5)**2;
 base.push(h*(curve+drift-.38*lift+dy*.16*Math.exp(-dist*dist)));
 const a=angle*(bundle?1:-1)+t*.5;
 const thick=h*(.058+.26*lift)*(bundle?1:.81);
 sinA.push(thick*sin(a));cosA.push(thick*cos(a));
 }
 for(let i=0;i<n;i++){
 const f=i/n,rot=f*2*PI,rx=cos(rot),ry=sin(rot)*(.55+.3*cos(t*.5));
 const Y=j=>base[j]+rx*sinA[j]+ry*cosA[j];
 g.strokeStyle=ramp;g.lineWidth=i%9===0?1.35:.77;
 g.globalAlpha=(bundle?.53:.33)+.21*sin(rot+t);
 g.beginPath();
 for(let j=0;j<=count;j++)g.lineTo(j*w/count,Y(j));
 g.stroke();
 if(i%5===0){
 const q=(f*.87+t*.088+bundle*.32)%1;
 const j=Math.floor(q*count),x=j*w/count,y=Y(j);
 g.globalAlpha=.9;g.fillStyle=i%3===0?'white':cols[0];
 g.beginPath();g.arc(x,y,1.8,0,PI*2);g.fill()
 }
 }
 g.font='10px Consolas, monospace';g.fillStyle=cols[0];g.globalAlpha=.64;
 for(let j=0;j<count;j+=2){
 let u=j/count;
 let y=base[j]+sinA[j]*1.26+cosA[j]*.55;
 if((j+bundle*11)%34<17)g.fillText('01+·'[Math.floor(t*2+j/2)%4],u*w,y)
 }
 }
 g.globalAlpha=1
}
function play(now){
 rAF=0;if(paused||document.hidden||scrollY>h+75)return;
 if(now-last>31){phase+=Math.min(60,now-last)*.00076;last=now;dx+=(tx-dx)*.08;dy+=(ty-dy)*.08;paint()}
 rAF=requestAnimationFrame(play)
}
function wake(){if(!paused&&!rAF)rAF=requestAnimationFrame(play)}
$('#start').onpointermove=e=>{tx=e.clientX/w-.5;ty=e.clientY/h-.63};
$('#start').onpointerleave=()=>{tx=ty=0};
new ResizeObserver(fit).observe(loom);addEventListener('resize',fit);addEventListener('scroll',wake,{passive:true});document.addEventListener('visibilitychange',wake);fit();wake();

const records=[[[16,'4790360053','2022.04'],[18,'4790350202','2022.04'],[24,'4790360053','2022.04']],[[16,'4790620533','2022.11'],[17,'4791499926','2024.10'],[19,'4791499926','2024.10'],[28,'4790920970','2023.07']]];
function tab(i){
 $$('.models button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
 $('#samples').innerHTML=records[i].map(([n,r,d])=>'<div><b>'+n+' AWG</b><span>'+T('报告')+' '+r+'</span><span>'+d+'</span></div>').join('')
}
$$('.models button').forEach((b,i)=>b.onclick=()=>tab(i));tab(0);
const micro=$('#micro');
$('#enlarge').onclick=e=>{const active=micro.classList.toggle('focus');e.currentTarget.textContent=active?'−':'＋';e.currentTarget.setAttribute('aria-pressed',active);e.currentTarget.setAttribute('aria-label',T(active?'缩小纹理':'放大纹理'))};
micro.onpointermove=e=>{if(micro.classList.contains('focus')){let a=micro.getBoundingClientRect();micro.style.setProperty('--x',100*(e.clientX-a.x)/a.width+'%');micro.style.setProperty('--y',80*(e.clientY-a.y)/a.height+'%')}};
$('#testLink').onclick=$('#compare').onclick=()=>$('#heat').showModal();


const foot=$('#contact'),spot=$('#spot');
const letters=$$('#word path'),centers=letters.map(el=>{let b=el.getBBox();return (b.x+b.width/2)/1200});
let power=0,goal=0;
let ax=.75,ay=.72,x=ax,y=ay,anim=0;
function glow(){
 x+=(ax-x)*.095;y+=(ay-y)*.095;
 foot.style.setProperty('--x',x*100+'%');foot.style.setProperty('--y',y*100+'%');
 spot.setAttribute('cx',1200*x);spot.setAttribute('cy',85+(y-.7)*210);
 power+=(goal-power)*.12;
 letters.forEach((el,i)=>{
 const dist=(centers[i]-x)*7.4;
 const influence=power*Math.exp(-dist*dist*.45);
 el.setAttribute('transform','translate(0 '+(36-33*influence)+') scale(1 '+(1+.062*influence)+')')
 });
 anim=Math.abs(goal-power)+Math.abs(x-ax)+Math.abs(y-ay)>.0006?requestAnimationFrame(glow):0
}
function follow(a,b,strength=1){if(reduced)return;goal=strength;ax=a;ay=b;if(!anim)anim=requestAnimationFrame(glow)}
function point(e){const r=foot.getBoundingClientRect();follow((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)}
foot.addEventListener('pointermove',point);foot.addEventListener('pointerdown',point);
foot.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')follow(.75,.72,0)});
foot.addEventListener('pointerleave',()=>follow(.75,.72,0));
$('#copy').onclick=async e=>{
 const button=e.currentTarget,mail='sales@szlinewell.com';
 try{await navigator.clipboard.writeText(mail);button.textContent=T('已复制')}
 catch{
 const field=document.createElement('textarea');field.value=mail;field.style.cssText='position:fixed;left:-100vw';document.body.append(field);field.select();
 button.textContent=document.execCommand('copy')?T('已复制'):T('请手动复制邮箱');field.remove()
 }
 setTimeout(()=>button.textContent=T('复制邮箱'),2200)
};


const row=$('.logos'),brands=$$('.logos button');
let distance=0,over=false,focused=false,picked=null,visible=false,handle=0,tick=0;
function layoutBrands(){
 if(reduced)return;
 const step=brands[0].offsetWidth,total=brands.length*step;
 brands.forEach((button,i)=>{
 const pos=((i+1)*step-distance%total+total)%total-step;
 button.style.transform='translate3d('+pos+'px,0,0)'
 })
}
function moveBrands(now){
 handle=0;
 if(!visible||over||focused||picked||document.hidden||reduced)return;
 distance+=Math.min(48,now-tick)*.038;tick=now;layoutBrands();
 handle=requestAnimationFrame(moveBrands)
}
function resume(){if(!handle&&!reduced){tick=performance.now();handle=requestAnimationFrame(moveBrands)}}
function pick(button){
 picked=button;brands.forEach(b=>b.setAttribute('aria-pressed',b===button));resume()
}
if(!reduced){
 row.classList.add('running');layoutBrands();
 new ResizeObserver(layoutBrands).observe(row);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()}).observe(row);
 document.addEventListener('visibilitychange',resume)
}
brands.forEach((button,i)=>{
 button.onpointerenter=e=>{if(e.pointerType==='mouse')over=true};
 button.onpointerleave=e=>{if(e.pointerType==='mouse'){over=false;resume()}};
 button.onfocus=()=>{if(!button.matches(':focus-visible'))return;
 focused=true;
 if(!reduced){
 const rect=button.getBoundingClientRect();
 if(rect.left<innerWidth*.05||rect.right>innerWidth*.95){
 distance=(i+brands.length)*button.offsetWidth-(row.clientWidth-button.offsetWidth)/2;layoutBrands()
 }}
 };
 button.onblur=()=>{focused=false;resume()};
 button.onclick=e=>{if(e.pointerType!=='mouse')pick(button===picked?null:button)};
});
document.addEventListener('click',e=>{if(picked&&!row.contains(e.target))pick(null)});
row.addEventListener('keydown',e=>{if(e.key==='Escape'){pick(null);document.activeElement.blur()}});



const reel=$('#reel'),scene=$('.scene'),tabs=$$('.track button'),slides=$$('.gallery figure');
const captions=[
 ['12V-2×6 整流环模组线','为华硕 ROG 打造。供电集中在少数导线时，整流环让更多接触点分担电流，减少局部发热。'],
 ['显卡端的紫色标记','紫色插头与黑色插座形成对比，便于观察 12V-2×6 接头是否完全插入。'],
 ['编织层下的多股铜芯','单线载流能力达到 17 A，为显卡短时电流峰值留出余量。'],
 ['三枚可调线梳','按机箱空间调整线梳的位置，让并排线材沿走线路径整齐转弯。']
];
let page=0;
function showPage(n,force=false){
 if(n===page&&!force)return;
 page=n;
 tabs.forEach((b,k)=>{b.setAttribute('aria-pressed',k===n);slides[k].classList.toggle('active',k===n);slides[k].setAttribute('aria-hidden',k!==n)});
 $('#copySlide h3').textContent=T(captions[n][0]);$('#copySlide p').textContent=T(captions[n][1]);
 if(!reduced)$('#copySlide').animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:460,easing:'ease-out'})
}
function travel(){return reel.offsetHeight-scene.offsetHeight}
function syncROG(){
 if(reduced||travel()<=0)return;
 const p=(scene.getBoundingClientRect().top-reel.getBoundingClientRect().top)/travel();
 showPage(Math.min(3,Math.max(0,Math.floor(4*p))))
}
function jump(n){
 if(reduced||travel()<=0){showPage(n);return}
 const y=reel.getBoundingClientRect().top+scrollY-$('header').offsetHeight;
 scrollTo({top:y+(n===0?0:(n+.42)/4)*travel(),behavior:'smooth'})
}
tabs.forEach((b,i)=>b.onclick=()=>jump(i));
let finger;
scene.addEventListener('touchstart',e=>finger=e.touches[0],{passive:true});
scene.addEventListener('touchend',e=>{
 if(!finger)return;
 const a=e.changedTouches[0],delta=finger.clientX-a.clientX;
 if(Math.abs(delta)>44&&Math.abs(delta)>Math.abs(finger.clientY-a.clientY))jump(Math.max(0,Math.min(3,page+Math.sign(delta))))
},{passive:true});
addEventListener('scroll',syncROG,{passive:true});addEventListener('resize',syncROG);syncROG();
$$('dialog').forEach(d=>{d.querySelector('.dismiss').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()}});

const pinModels=[
 ['W4201','H4202','T4202','PA6T',9,2],
 ['W3001','H3002','T3002','PA66',5,2],
 ['W5081','H5082','T5082','PA66',4,1]
];
// Coordinates in millimetres. Z=0 is the mating plane, -Z faces the PCB.
const viewer=$('#socket'),pen=viewer.getContext('2d'),tau=2*Math.PI;
let mesh=[],model,unit,focusZ;
function tri(a,b,c,m=0){mesh.push([a,b,c,m])}
function join(a,b,m=0){
 for(let j=0;j<a.length;j++){
  const k=(j+1)%a.length;
  tri(a[j],a[k],b[k],m);tri(a[j],b[k],b[j],m)
 }
}
function lid(a,m){for(let i=1;i<a.length-1;i++)tri(a[0],a[i],a[i+1],m)}
function rect(x,y,z,w,h,c=.001,key=c){
 const l=x-w/2,r=x+w/2,d=y-h/2,u=y+h/2;
 return [[l+c,d,z],[r-c,d,z],[r,d+c,z],[r,u-key,z],[r-key,u,z],[l+key,u,z],[l,u-key,z],[l,d+c,z]]
}
function block(x,y,z,w,h,depth,c=.08,m=0){
 const near=rect(x,y,z,w-1.2*c,h-1.2*c,c*.45),a=rect(x,y,z-c,w,h,c),b=rect(x,y,z-depth+c,w,h,c),far=rect(x,y,z-depth,w-c,h-c,c*.5);
 lid(near,m);join(near,a,m);join(a,b,m);join(b,far,m);lid(far,m)
}
function circle(x,y,z,r){return Array.from({length:48},(_,i)=>[x+r*Math.cos(tau*i/48),y+r*Math.sin(tau*i/48),z])}
function terminal(x,y,d,len,side,round){
 if(round){
  let prev;
  for(const [z,r] of [[-1.37,.03],[-1.46,.43],[-1.68,.76],[-2,.95],[-2.4,1.03],[-d+2,1.03],[-d+1,1.55],[-d+.1,1.55],[-d+.1,.68],[-d-len+.32,.68],[-d-len,.51]]){
   const a=circle(x,y,z,r);if(prev)join(prev,a,2);else lid(a,2);prev=a
  }
  lid(prev,2);return
 }
 let prev;
 for(const [z,k] of [[-1.65,.37],[-1.65-side*.74,1],[-d-len+.54,1],[-d-len,.52]]){
  const a=rect(x,y,z,side*k,side*k,.042);if(prev)join(prev,a,2);else lid(a,2);prev=a
 }
 lid(prev,2)
}
function build(i){
 model=i;mesh=[];
 const [p,n,w,h,d,len,pin]=[[4.2,9,39.8,10.1,12.9,3.4,1.14],[3,5,17.6,6.85,11,.0+3,.64],[5.08,4,23.5,8.5,10.5,4.2,1.3]][i];
 focusZ=-d*.47;
 const edge=(z,inset)=>rect(0,0,z,w-2*inset,h-2*inset,.2,i===2?2.02:.2);
 join(edge(0,.12),edge(-.12,0));join(edge(-.12,0),edge(-d+.12,0));join(edge(-d+.12,0),edge(-d,.12));
 lid(edge(-d,.12),0);
 if(i===2){
  const inside=rect(0,0,-.13,w-1.7,h-1.65,.1,1.5);
  join(edge(0,.12),rect(0,0,0,w-1.42,h-1.37,.1,1.58));
  join(rect(0,0,0,w-1.42,h-1.37,.1,1.58),inside,1);
  const back=inside.map(([x,y])=>[x,y,-8.7]);join(inside,back,1);lid(back,3);
  for(let j=0;j<4;j++)terminal((j-1.5)*p,-.25,d,len,1.3,true);
  for(let x of [-6,6])for(let y of [-3.47,3.47])block(x,y,-.2,3.4,.72,8.6,.06,1)
 }else{
  const keyed=i?['01001','10110']:['100110010','011001101'];
  const face=rect(0,0,0,w-.24,h-.24,.2);
  join(face,rect(0,0,0,p*n,2*p));
  for(let r=0;r<2;r++)for(let j=0;j<n;j++){
   const x=(j-(n-1)/2)*p,y=(.5-r)*p,side=p*(i?.84:.868),cut=keyed[r][j]==='1'?side*.265:.07;
   const mouth=rect(x,y,0,side+.21,side+.21,.12,cut+.04);
   const throat=rect(x,y,-.17,side,side,.06,cut);
   const well=rect(x,y,-d*.76,side-.17,side-.17,.06,cut);
   join(rect(x,y,0,p,p),mouth);join(mouth,throat,4);join(throat,well,1);lid(well,3);
   terminal(x,y,d,len,pin,false);
   block(x,y,-d+.05,pin*1.8,pin*1.8,.26,.08,1)
  }
  // Moulded guide rails, board stand-offs and a ramped retention tab.
  for(const sign of [-1,1]){
   block(sign*(w/2-.57),h/2,-.27,.54,.5,d-.29,.07);
   block(sign*(w/2-.45),0,-d+.13,.82,h-.46,.63,.09);
   if(i)for(const y of [-1.9,1.9])block(sign*(w/2),y,-.65,1.08,1.24,d-.84,.1)
  }
  const a=p*.48,z=-p*.11,b=-p*.91,v=-h/2+.04;
  const ridge=[[ -a,v,z],[a,v,z],[a,v-p*.32,b],[-a,v-p*.32,b]];
  lid(ridge,0);join(ridge,ridge.map(([x,y,z])=>[x,v+.05,z]));
  block(0,v-p*.15,b+.12,a*2,p*.34,.34,.055)
 }
 unit=0;renderPart(true)
}

// Software z-buffer so local file previews also work without a GPU.
function renderPart(final){
 const W=final?Math.min(2000,Math.max(920,Math.round(viewer.clientWidth*2.1))):650,H=Math.round(W*.66);
 viewer.width=W;viewer.height=H;
 const frame=pen.createImageData(W,H),out=frame.data;
 const zbuf=new Float32Array(W*H).fill(-1e5),mat=new Uint8Array(W*H);
 const C=Math.cos,S=Math.sin;
 let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;
 function transform([x,y,z]){
  z-=focusZ;
  const u=x,k=-y,depth=z;
  l=Math.min(l,u);r=Math.max(r,u);t=Math.min(t,k);b=Math.max(b,k);
  return [u,k,depth,z+focusZ]
 }
 const list=mesh.map(([a,b,c,m])=>[transform(a),transform(b),transform(c),m]);
 const fit=Math.min(.916/(r-l),.53/(b-t));
 if(!unit)unit=fit;
 const scale=W*Math.min(unit,fit),ox=W/2-scale*(l+r)/2,oy=H*.47-scale*(t+b)/2;
 for(const [A,B,D,m] of list){
  const x0=A[0]*scale+ox,y0=A[1]*scale+oy,ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=D[0]-A[0],vy=D[1]-A[1],vz=D[2]-A[2];
  let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
  if(Math.abs(nz)<1e-8)continue;
  const inv=1/(nz*scale),f=Math.sign(nz)/Math.hypot(nx,ny,nz);
  nx*=f;ny*=f;nz*=f;
  const key=Math.max(0,-.37*nx-.79*ny+.47*nz);
  const rim=Math.max(0,.87*nx-.45*ny+.19*nz);
  const refl=Math.pow(Math.max(0,-.42*nx-.38*ny+.82*nz),24);
  const high=Math.pow(Math.max(0,.54*nx-.55*ny+.637*nz),18);
  let value=21+43*key+25*rim+44*refl+52*high+16*(1-nz)**3;
  if(m===1)value*=.53;if(m===3)value=8;if(m===4)value+=10;
  if(m===2)value=96+120*key+45*rim+55*refl+98*high;
  const x1=Math.max(0,Math.floor(x0+Math.min(0,ux,vx)*scale)),x2=Math.min(W-1,Math.ceil(x0+Math.max(0,ux,vx)*scale));
  const y1=Math.max(0,Math.floor(y0+Math.min(0,uy,vy)*scale)),y2=Math.min(H-1,Math.ceil(y0+Math.max(0,uy,vy)*scale));
  for(let y=y1;y<=y2;y++)for(let x=x1;x<=x2;x++){
   const a=((x-x0)*vy-(y-y0)*vx)*inv,k=((y-y0)*ux-(x-x0)*uy)*inv;
   if(a<-.00001||k<-.00001||a+k>1.00001)continue;
   const z=A[2]+a*uz+k*vz,i=y*W+x;
   if(z<zbuf[i])continue;
   zbuf[i]=z;mat[i]=m;
   const zz=A[3]+a*(B[3]-A[3])+k*(D[3]-A[3]);
   const grad=.83+.16*x/W+.12*Math.sin(x/W*5-y/H*2)+.24*Math.exp(-((x/W+.6*y/H-.55)**2)/.018);
   let lum=value*grad;
   if(m===1)lum*=Math.max(.28,1+zz*.08);
   if(m===2){
    lum*=.93+.14*Math.sin(x/W*29+y/H*12);
    if(zz>-9)lum*=Math.max(.43,1+zz*.055)
   }
   const gold=m===2&&model!==2;
   out[4*i]=lum*(gold?1.14:.91);out[4*i+1]=lum*(gold?.87:1);out[4*i+2]=lum*(gold?.46:1.13);out[4*i+3]=255
  }
 }
 if(final){
  const samples=[];
  for(let i=0;i<22;i++){
   const rad=1.5+(i/22)**2*scale*2.3,theta=i*2.4;
   samples.push([Math.round(rad*C(theta))+W*Math.round(rad*S(theta)),rad/scale])
  }
  for(let i=0;i<zbuf.length;i++){
   if(zbuf[i]<-1e4)continue;
   let oc=0;
   for(let j=0;j<samples.length;j++){
    const dz=zbuf[i+samples[j][0]]-zbuf[i];
    if(dz>samples[j][1]*.73&&dz<9)oc+=1-dz*.055
   }
   const shade=Math.max(.25,1-oc*.04);
   const grain=(((Math.imul(i^i>>>12,1580030173)>>>24)/255)-.5)*(mat[i]===2?5:9);
   for(let c=4*i;c<4*i+3;c++)out[c]=out[c]*shade+grain
  }
 }
 pen.putImageData(frame,0,0)
}
function socket(i){
 const [id,shell,tip,material,cols,rows]=pinModels[i];
 $$('.pitch button').forEach((el,k)=>el.setAttribute('aria-pressed',i===k));
 $('#pinData').innerHTML=[['针座系列',id],['配套塑壳',shell],['配套端子',tip],['绝缘材料',material]].map(([a,b])=>'<div>'+T(a)+'<b>'+b+'</b></div>').join('');
 $$('#drawings img').forEach((im,k)=>im.hidden=k!==i);$('#drawings h3').textContent=id+T(' 系列 · 针座工程图');
 viewer.setAttribute('aria-label',id+T(' 针座正视图'));build(i);
 if(!reduced)$('#socket').animate([{opacity:.7,translate:'22px 10px'},{opacity:1,translate:'0 0'}],{duration:500,easing:'ease-out'})
}
$$('.pitch button').forEach((b,i)=>b.onclick=()=>socket(i));socket(0);
$('#diagram').onclick=()=>$('#drawings').showModal();
if(!reduced&&matchMedia('(pointer:fine)').matches){
 for(const zone of [scene,$('#texture'),$('#pins')]){
 zone.onpointermove=e=>{
 const box=zone.getBoundingClientRect(),u=(e.clientX-box.left)/box.width,v=(e.clientY-box.top)/box.height;
 const prop=(name,val)=>zone.style.setProperty('--'+name,val);
 if(zone===scene){
 prop('px',100*u+'%');prop('py',100*v+'%');
 prop('moveX',(u-.5)*20+'px');prop('moveY',(v-.5)*16+'px')
 }else{
 prop('mx',u*100+'%');prop('my',v*100+'%');
 prop('rx',(v-.5)*-19+'deg');prop('ry',(u-.5)*20+'deg')
 }}
 zone.onpointerleave=()=>zone.removeAttribute('style')
 }
}



const langToggle=$('#language'),langPanel=$('#locales'),langChoices=$$('#locales button');
function toggleLang(open){
 langPanel.hidden=!open;langToggle.setAttribute('aria-expanded',open);
 if(open)langChoices[locale].focus({preventScroll:true})
}
langToggle.onclick=()=>toggleLang(langPanel.hidden);
langChoices.forEach((choice,i)=>choice.onclick=()=>{
 toggleLang(false);langToggle.focus({preventScroll:true});
 if(i===locale)return;
 locale=i;
 try{localStorage.setItem('linewell-lang',languages[i])}catch{}
 translateStatic();
 showPage(page,true);
 const selection=q=>$$(q+' button').findIndex(b=>b.getAttribute('aria-pressed')==='true');
 tab(selection('.models'));socket(selection('.pitch'));
 $('#enlarge').setAttribute('aria-label',T(micro.classList.contains('focus')?'缩小纹理':'放大纹理'));
});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.tools'))toggleLang(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('#language,#locales'))toggleLang(false)});
document.addEventListener('keydown',e=>{
 if(langPanel.hidden)return;
 if(e.key==='Escape'){toggleLang(false);langToggle.focus({preventScroll:true})}
 if(e.key==='ArrowUp'||e.key==='ArrowDown'){
  e.preventDefault();langChoices[(langChoices.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:3))%4].focus()
 }
});
const bar=$('header');
function tintBar(){bar.classList.toggle('scrolled',scrollY>12)}
addEventListener('scroll',tintBar,{passive:true});tintBar();
if(!reduced){
 const toolsBar=$('.tools');
 toolsBar.onpointermove=e=>toolsBar.style.setProperty('--light',e.clientX-toolsBar.getBoundingClientRect().left+'px');
 toolsBar.onpointerleave=()=>toolsBar.style.removeProperty('--light')
}