// Moving faces behind the words. Each <section data-scene> names a shape; the faces blend to the next shape as sections change.
{const still=matchMedia("(prefers-reduced-motion: reduce)").matches,secs=[...document.querySelectorAll("[data-scene]")];
document.body.insertAdjacentHTML("afterbegin",'<div id="view" aria-hidden="true"><div class="stage"><div id="world"></div></div><div id="shade"></div></div><div class="fade"></div><div class="foot"><button class="btn" type="button" id="stop">Pause</button><span><a href="testers.html">Tester guide</a><a href="privacy.html">Privacy</a></span></div>');
const fw=document.getElementById("world"),view=document.getElementById("view"),sh=document.getElementById("shade"),fb=document.getElementById("stop"),sun=document.getElementById("navSun");
const TINT={ifugao:"#1b3a20",pangasinan:"#0b3a3e",bohol:"#3e2415",albay:"#35192c",palawan:"#063f5a",batanes:"#1d3354",neon:"#063f5a",time:"#5a1626",live:"var(--live,#0b3a3e)"};
const names=secs.map(s=>s.dataset.scene),lead=[...new Set(names.filter(n=>n in TINT))];
let W=0,H=0,D=0,n=0,C=0,Q=0,G=0,R=0,BIG=0,PX=0,PY=0,YS=0,small=false,its=[],OF=[],HT=[],AT=[],T=1,wait=0,touch=false,ready=false,t=0,lt=0,q=0,on=false,paused=still,ly=scrollY,scene=-1,kk=0;
const MID=6,main=document.querySelector("main"),K=secs.length;history.scrollRestoration="manual";
const cl=(x,a=0,b=1)=>Math.min(Math.max(x,a),b),ez=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2,rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)},mix=(a,b,k)=>a+(b-a)*k,mod=(a,b)=>((a%b)+b)%b,near=(a,b)=>{const d=mod(b-a,360);return d>180?d-360:d};
const set=(o,...v)=>{for(let j=0;j<8;j++)o[j]=v[j]}; // x y z rotX rotY rotZ scale opacity
const SH={
 // Three arcs of faces that rise on the left and set on the right, like the sun on the watch.
 arc(i,o){const u=i%3,m=n/3,p=mod((i/3|0)/m+t*.00003*(1+u*.25)+u*.11,1),a=Math.PI*(1-p),r=[1,.85,.7][u]*(small?Math.min(W*.5,H*.27):Math.min(W*.48,H*.88)),s=(small?[.56,.44,.34]:[.7,.56,.44])[u];
  set(o,Math.cos(a)*r,(small?-H*.17:H*.5)-Math.sin(a)*r,-u*50,0,Math.cos(a)*-22,(p-.5)*36,s,cl(Math.min(p,1-p)*9)*(1-u*.18))},
 loose(i,o){const w=t*.0004,r=rnd(i),a=i*2.39996+.5,k=.68+.4*r;let x=Math.cos(a)*W*.5*k,y=Math.sin(a)*H*.5*k;if(small){x=(mod(i*.618,1)-.5)*W*1.05;y=(i%2?1:-1)*(.24+.27*mod(i*.38,1))*H}
  const hid=i>=(small?14:22);set(o,hid?0:x+Math.sin(w+i)*16,hid?0:y+Math.cos(w*1.2+i*2)*18,hid?-900:(rnd(i+50)-.5)*300,Math.sin(w+i*3)*12,Math.sin(w*.8+i*1.7)*26,(rnd(i+90)-.5)*30,small?.62:.6+.35*rnd(i+20),hid?0:1)},
 ring(i,o){const h=n/2,u=i%2,a=(i>>1)/h*Math.PI*2+(u?-1:1)*t*.00022+u*.17,s=Math.min(R*2*Math.PI/h/D*.95,1);set(o,Math.sin(a)*R+PX,(u?.54:-.54)*D*s*1.1+YS,Math.cos(a)*R,-8,a*180/Math.PI,0,s,.28+.72*cl(Math.cos(a)*.75+.5))},
 // A turning double spiral that climbs forever.
 helix(i,o){const u=i%2,p=mod((i>>1)/(n/2)+t*.000028,1),a=p*Math.PI*4+u*Math.PI+t*.00025,r=R*.86;set(o,Math.sin(a)*r+PX,(.5-p)*H*1.35,Math.cos(a)*r,0,a*180/Math.PI,0,.62,(.25+.75*cl(Math.cos(a)*.75+.5))*cl(Math.min(p,1-p)*10))},
 wall(i,o){const c=i%C,r=i/C|0,T=Q*G,y=mod((r+(c%2)*.5)*G+t*.028*(c%2?1:1),T)-T/2,x=(c-(C-1)/2)*G,k=.93;set(o,PX+(x*k-y*.28),YS+(y*.84+x*.24),x*.12-y*.35,26,0,-14,G*.92/D,cl((T/2-Math.abs(y))/(G*.55)))},
 wave(i,o){const T=n/2*D*1.02,u=i%2,x=mod(((i>>1)+u*.5)*D*1.02+t*.03*(u?-1:1),T)-T/2;set(o,x,(u?H*.36:-H*.33)+Math.sin(x/W*4+t*.0006)*H*.05,Math.cos(x/W*3)*70,0,cl(x/W*2,-1,1)*-24,Math.cos(x/W*4+t*.0006)*5,small?.8:.92,cl((T/2-Math.abs(x))/(D*.6)))}};
const solo=k=>(i,o)=>{if(i===k)return set(o,PX,PY+Math.sin(t*.0007)*6,0,Math.sin(t*.0005)*3,Math.sin(t*.0006+k)*8,0,BIG/D,1);
 const u=i%3,a=i/n*Math.PI*2+t*(u===1?-.00009:.00012)+u*.4,r=BIG*(.72+u*.19);set(o,PX+Math.cos(a)*r,PY+Math.sin(a)*r,-160-u*90,0,Math.sin(a+t*.0003)*20,0,BIG*.2/D,.32-u*.05)};
const shapes=names.map(k=>k in TINT?solo(lead.indexOf(k)):SH[k]),mids=secs.map(s=>s.classList.contains("mid"));
const lay=()=>{W=view.clientWidth;H=view.clientHeight;small=W<=820;const m=small?24:36;D=small?Math.min(W*.3,150):Math.min(W*.115,H*.23,165);C=4;Q=m/C;G=small?W*.33:Math.min(W*.135,H*.23);R=small?W*.36:Math.min(W*.2,H*.42);
 BIG=small?Math.min(W*.72,H*.42):Math.min(W*.35,H*.62,480);PX=small?0:-W*.23;PY=small?-H/2+72+BIG*.55:6;YS=small?-H*.18:10;
 if(m!==n){n=m;fw.replaceChildren(...Array.from({length:n},(_,i)=>{const e=document.createElement("i"),l=(i%C*2+(i/C|0)*5)%12;if(i<lead.length){e.className="big";if(lead[i]==="live")e.id="tstage"}else e.style.backgroundPosition=`${l%4*100/3}% ${(l/4|0)*50}%`;return e}));its=[...fw.children];paint()}
 fw.style.setProperty("--d",D+"px");fw.style.setProperty("--b",BIG+"px");
 // One tall page: every section slides along to whichever loop you are in, so there is no last screen.
 const keep=ready?scrollY/T:0;OF=secs.map(s=>s.offsetTop);HT=secs.map(s=>s.offsetHeight);T=OF[K-1]+HT[K-1];main.style.height=(2*MID+1)*T+"px";AT=[];if(ready)scrollTo(0,keep*T);place()};
const place=()=>{const y=scrollY+H/2;for(let i=0;i<K;i++){const l=Math.round((y-OF[i]-HT[i]/2)/T);if(l!==AT[i]){AT[i]=l;secs[i].style.transform=l?`translateY(${l*T}px)`:"none"}}};
const recenter=()=>{const l=Math.floor(scrollY/T)-MID;if(!l||touch)return;kk+=l;scrollTo(0,scrollY-l*T);ly=scrollY;place()};
const go=h=>{const e=h&&document.getElementById(h),i=e?secs.findIndex(s=>s===e||s.contains(e)):-1;return i<0?0:OF[i]+(small&&!mids[i]?H*.16:(HT[i]-H)/2>0?0:0)};
const pic=new Image();pic.src="faces.webp";
const paint=()=>pic.decode().catch(()=>{}).then(()=>its.forEach((e,i)=>{if(i>=lead.length)e.style.backgroundImage="url(faces.webp)"})).then(()=>lead.reduce((w,k,i)=>k==="live"?w:w.then(async()=>{const m=new Image();m.src=`face-${k}.webp`;await m.decode().catch(()=>{});its[i].style.backgroundImage=`url(${m.src})`;await new Promise(z=>setTimeout(z,60))}),Promise.resolve()));
// Where we are, counted in sections: a whole number while reading, in between while one section gives way to the next.
const goal=()=>{const y=scrollY+H*.62,z=H*.34,l=Math.floor(y/T),x=y-l*T,at=c=>cl((x-c+z)/(2*z));let g=(l-MID+kk)*K-1+at(0)+at(T);for(let i=1;i<K;i++)g+=at(OF[i]);return g};
const A=new Float64Array(8),B=new Float64Array(8);
const draw=()=>{const z=still?Math.round(q):q,k0=Math.floor(z),k=mod(k0,K),b=mod(k0+1,K),f=z-k0;sh.style.opacity=mix(+!mids[k],+!mids[b],ez(f)).toFixed(3);
 for(let i=0;i<n;i++){shapes[k](i,A);if(f>0){shapes[b](i,B);const g=ez(cl(f*1.5-.5*rnd(i+7))),r=Math.sin(g*Math.PI);A[4]+=near(A[4],B[4])*g;for(const j of[0,1,2,3,5,6,7])A[j]=mix(A[j],B[j],g);A[2]+=r*140*(rnd(i+3)-.3);A[1]-=r*60*(rnd(i+11)-.2)}
  if(i<lead.length)A[6]*=D/BIG;const s=its[i].style;s.transform=`translate3d(${A[0].toFixed(1)}px,${A[1].toFixed(1)}px,${A[2].toFixed(1)}px) rotateX(${A[3].toFixed(2)}deg) rotateY(${A[4].toFixed(2)}deg) rotateZ(${A[5].toFixed(2)}deg) scale(${(Math.cos(A[4]*Math.PI/180)<0?-A[6]:A[6]).toFixed(3)},${A[6].toFixed(3)})`;s.opacity=A[7].toFixed(3)}
 const v=mod(Math.round(z),K);if(v!==scene){scene=v;const c=TINT[names[v]];document.body.style.setProperty("--bg",c?`color-mix(in srgb,${c} 24%,#0a0c0d)`:"#0a0c0d")}
 const th=Math.PI-(.6435+mod(scrollY/T,1)*1.8546);sun.setAttribute("cx",(120+70*Math.cos(th)).toFixed(1));sun.setAttribute("cy",(82-70*Math.sin(th)).toFixed(1))};
// Scrolling also pushes the shapes along, so they turn faster the faster you scroll.
const loop=c=>{place();const d=Math.min(c-lt,50);lt=c;const g=goal(),mv=Math.abs(g-q)>.0005,dy=scrollY-ly;ly=scrollY;q=mv?q+(g-q)*(1-Math.exp(-d/110)):g;if(!still)t+=(paused?0:d)+cl(Math.abs(dy),0,90)*2.2;draw();if(paused&&!mv&&!dy||document.hidden){on=false;return}requestAnimationFrame(loop)};
const start=()=>{if(!on&&!document.hidden){on=true;lt=performance.now();requestAnimationFrame(loop)}};
const boot=()=>{scrollTo(0,MID*T+go(location.hash.slice(1)));kk=0;ly=scrollY;place();q=goal();ready=true;draw();start()};
lay();boot();const re=()=>{lay();draw();start()};document.fonts?.ready.then(()=>{lay();if(location.hash)boot()});addEventListener("load",()=>{if(Math.abs(scrollY-MID*T)>T)boot()});
const ro=new ResizeObserver(()=>{if(view.clientWidth!==W||view.clientHeight!==H||secs.some((s,i)=>s.offsetHeight!==HT[i]))re()});ro.observe(view);secs.forEach(s=>ro.observe(s));
addEventListener("scroll",()=>{start();place();clearTimeout(wait);const p=scrollY/T;if(p<1||p>2*MID-.5)recenter();else wait=setTimeout(recenter,400)},{passive:true});addEventListener("hashchange",boot);
addEventListener("touchstart",()=>{touch=true},{passive:true});for(const e of["touchend","touchcancel"])addEventListener(e,()=>{touch=false},{passive:true});document.addEventListener("visibilitychange",start);
fb.addEventListener("click",()=>{paused=!paused;fb.textContent=paused?"Play":"Pause";start()})}
