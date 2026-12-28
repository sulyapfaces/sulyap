// The live watch face, drawn with the same numbers as the app.
window.SulyapFace=(()=>{const P=[
 {k:"Ifugao",f:"ifugao",min:444,bg:"#1b3a20",c:"#d9ecb0",sun:"#ffd86a",h:"The rice terraces.",t:"Stone walls stepping up the mountainside, with native houses below.",a:"rice terraces stepping up a mountainside, with two native houses"},
 {k:"Pangasinan",f:"pangasinan",min:608,bg:"#0b3a3e",c:"#dbeae1",sun:"#ffc44b",h:"The Hundred Islands.",t:"Limestone islets off Alaminos, and a paraw sailboat.",a:"the Hundred Islands and a paraw sailboat"},
 {k:"Bohol",f:"bohol",min:810,bg:"#3e2415",c:"#f3dfc1",sun:"#f4a741",h:"The Chocolate Hills.",t:"Wide, rounded cones rising from a plain of trees.",a:"the Chocolate Hills above a plain of trees"},
 {k:"Albay",f:"albay",min:1005,bg:"#35192c",c:"#f6d3c4",sun:"#ff8653",h:"Mayon Volcano.",t:"The near-perfect cone and the old Cagsawa belfry.",a:"Mayon Volcano and the Cagsawa belfry"},
 {k:"Palawan",f:"palawan",min:1040,bg:"#063f5a",c:"#c9f0ee",sun:"#ffa17f",h:"Limestone cliffs.",t:"Karst cliffs over clear water, and a bangka.",a:"limestone cliffs and an island-hopping bangka"},
 {k:"Batanes",f:"batanes",min:1215,bg:"#1d3354",c:"#d6deea",sun:"#e8eef6",moon:1,h:"Stone house and lighthouse.",t:"An Ivatan stone house, Basco Lighthouse and a faluwa boat.",a:"an Ivatan stone house, Basco Lighthouse and a faluwa boat"},
 {k:"Ilocos Norte",f:"ilocosnorte",min:1840,bg:"#4a1f1a",c:"#f5cdb8",sun:"#ffc04d",next:1,a:"wind turbines along the Bangui shore"}
];
const WK=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],MO=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const today=()=>{const d=new Date();return WK[d.getDay()]+" "+d.getDate()+" "+MO[d.getMonth()]};
// Live face. Numbers match the app: 480 px face, same text sizes, colors and dimming.
const NEON={"ifugao":"#b8ff5c","pangasinan":"#4dffd2","bohol":"#ffb347","albay":"#ff7a9c","palawan":"#4fe3ff","batanes":"#a3b6ff"},DY={"ifugao":8,"pangasinan":-5,"bohol":9,"albay":0,"palawan":-5,"batanes":0,"ilocosnorte":0},COL=[null,"#000000","#24282b","#33434d","#1d3354","#063f5a","#0b3a3e","#0a4a35","#1b3a20","#3a3d14","#543c10","#3e2415","#66301c","#5a1626","#5c2145","#35192c","#32265c"],CN=["Province color","Black","Charcoal","Slate","Night blue","Ocean","Teal","Jade","Forest","Olive","Bronze","Cacao","Clay","Wine","Rose","Plum","Violet"];
const mul=(a,b,k=1)=>{const x=hex(a),y=hex(b);return"rgb("+x.map((v,i)=>Math.round(v*y[i]/255*k)).join(",")+")"},dim=(a,k)=>mul(a,"#ffffff",k);
const ICO={b:'<path d="M7 3h8v2h3v15H4V5h3z"/>',n:'<path d="M11 2a2 2 0 0 1 2 2c3 1 4 3 4 6v5l2 2v1H3v-1l2-2v-5c0-3 1-5 4-6a2 2 0 0 1 2-2zM9 19h4a2 2 0 0 1-4 0z"/>'};
const mkFace=(host,ks)=>{const el=host.classList.contains("face")?host:host.appendChild(Object.assign(document.createElement("div"),{className:"face"}));
 el.innerHTML=ks.map(k=>`<div class="art m-${k}" data-k="${k}" style="--dy:${DY[k]}"><i></i></div>`).join("")+`<svg viewBox="0 0 480 480" aria-hidden="true" focusable="false"><g text-anchor="middle"><text class="date" x="240" font-size="26"></text><text class="time" x="240"></text><g class="q top"><g class="gold" font-size="20"><text x="185" y="189">BPM</text><text x="295" y="189">Steps</text></g><text x="185" y="216" font-size="28">72</text><text class="st" x="295" y="216" font-size="28"></text></g><text class="q name" x="240" y="452" font-size="23" font-weight="500"></text></g><g class="q bot" font-size="25"><g class="gold"><g transform="translate(158 436)">${ICO.b}</g><g transform="translate(264 436)">${ICO.n}</g></g><text x="184" y="456">100</text><text x="290" y="456">0</text></g><circle class="sun"/></svg>`;
 const q=s=>el.querySelector(s),arts=[...el.querySelectorAll(".art")],tx=q(".time"),dt=q(".date"),nm=q(".name"),st=q(".st"),top=q(".top"),bot=q(".bot"),gold=[...el.querySelectorAll(".gold")],svg=q("svg");let key="";
 return{sun:q(".sun"),time(m,h24=true){const s=fmt(m,h24);if(tx.textContent!==s){tx.textContent=s;st.textContent=Math.max(0,Math.round((Math.min(m%1440,1320)-360)*7)).toLocaleString("en-US")}},
 look(p,{lay=0,sty=0,col=0,night=false,aod=false}={}){const k=[p.f,lay,sty,col,night,aod].join();if(k===key)return;key=k;dt.textContent=today();
  const low=sty===1&&!aod,glow=sty===2&&night&&!aod,bg=COL[col]||p.bg,line=p.c,ne=NEON[p.f]||line,L2=lay===2?({pangasinan:22,bohol:16}[p.f]||0):0;
  el.style.setProperty("--fb",aod?"#000":low?dim(bg,.455):glow?dim(bg,.55):bg);el.style.setProperty("--fl",aod?(sty===1?mul("#e0a060","#ffffff",.67):"#ababab"):low?mul(line,"#d98a4a",.7):glow?mixw(ne):line);el.style.setProperty("--gl",ne);el.classList.toggle("glow",glow);
  arts.forEach(a=>{const on=a.dataset.k===p.f;a.classList.toggle("on",on);if(on&&p.f==="ifugao"){a.classList.toggle("m-ifugaoL",glow||aod);a.classList.toggle("m-ifugao",!(glow||aod))}});
  svg.style.fill=low?dim("#e0a060",.7):aod&&sty===1?"#e0a060":"#fff";gold.forEach(e=>e.style.fill=low?dim("#e0a060",.7):"#e8b04b");
  dt.setAttribute("y",(lay===2?101:83)+L2);tx.setAttribute("y",(lay===2?202:162)+L2);tx.setAttribute("font-size",lay===2?118:96);dt.style.opacity=aod?.78:1;tx.style.opacity=aod?.88:1;
  top.style.opacity=lay===2||aod?0:1;bot.style.opacity=lay===1&&!aod?1:0;nm.style.opacity=lay===1?0:aod?.67:1;nm.textContent=p.k;nm.style.fill=aod?(sty===1?"#e0a060":"#fff"):low?mul(line,"#d98a4a",.7):glow?ne:line}}};
const mixw=c=>"rgb("+hex(c).map(v=>Math.round(v+(255-v)*.28)).join(",")+")";
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>{const x=hex(a),y=hex(b);return"rgb("+x.map((v,i)=>Math.round(v+(y[i]-v)*t)).join(",")+")"};
const fmt=(m,h24)=>{m=Math.round(m)%1440;const H=Math.floor(m/60),h=h24?H:H%12||12;return String(h).padStart(2,"0")+":"+String(m%60).padStart(2,"0")};
const SC=240,SR=214;
const put=(el,ang,col,r,fillO,strokeW,op)=>{const a=ang*Math.PI/180;el.setAttribute("cx",(SC+SR*Math.cos(a)).toFixed(1));el.setAttribute("cy",(SC-SR*Math.sin(a)).toFixed(1));el.setAttribute("r",r.toFixed(2));el.setAttribute("fill",col);el.setAttribute("stroke",col);el.setAttribute("fill-opacity",fillO.toFixed(3));el.setAttribute("stroke-width",strokeW.toFixed(2));el.setAttribute("opacity",op.toFixed(3))};
const arc=f=>165-125*f-(f>=.5?25:0);

// Draw one look: province 0-5, layout, style, color, minute of the day.
const show=(F,{prov,lay=0,sty=0,col=0},m,h24=true,aod=false)=>{const p=P[prov],day=m>=360&&m<1080,f=((m-(day?360:1080)+1440)%1440)/720,low=sty===1&&!aod;F.look(p,{lay,sty,col,night:!day,aod});F.time(m,h24);
 put(F.sun,arc(f),aod?(sty===1?"#b07e4b":"#c8c8c8"):low?dim("#e0a060",.7):day?(p.moon?"#ffd86a":p.sun):"#e8eef6",day?13.5:11.25,day?1:0,day?0:2.7,1)};
return{P:P.slice(0,6),COL,CN,mkFace,show,fmt}})();
