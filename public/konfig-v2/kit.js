"use strict";
/* Adlify demo kit: shared shell for configurator demos (steps, price bar, share, undo, 3D or SVG stage). */
const Kit=(()=>{
const LOC={sk:"sk-SK",cs:"cs-CZ",en:"en-GB",de:"de-DE",hu:"hu-HU"},D2R=Math.PI/180,WIDE=matchMedia("(min-width:1000px)");
let lang=(new URLSearchParams(location.search).get("lang")||(navigator.language||"sk").slice(0,2));if(!LOC[lang])lang="sk";
const CT={
sk:{bgT:"Zapnúť alebo vypnúť pozadie",v2d:"2D",to3d:"Zobraziť v 3D",tag:"Ukážka konfigurátora",all:"Všetky ukážky",cta:"Chcem takýto pre svoju firmu",demoBar:"Ukážka od Adlify. Každý konfigurátor robíme na mieru podľa požiadaviek klienta.",shareB:"Zdieľať",total:"Orientačná cena s DPH",toInq:"Poslať dopyt",yours:"Vaša konfigurácia",prog:"{a} z {b} hotových",nextL:"Ďalej: {s}",backL:"Späť",fullL:"Na celú obrazovku",reset:"Začať odznova",share:"Zdieľať odkaz",copied:"Odkaz je skopírovaný",copyFail:"Odkaz nájdete v adresnom riadku",undo:"Krok späť",redo:"Krok dopredu",sumT:"Súhrn a dopyt",priceNote:"Ceny a pravidlá sú vymyslené, slúžia len na ukážku. V ostrom konfigurátore sa načítajú z vášho cenníka alebo e-shopu.",s6:"Odoslať dopyt",fName:"Meno a priezvisko",fContact:"E-mail alebo telefón",send:"Odoslať dopyt",pdf:"Uložiť ako PDF",sentH:"Toto je ukážka, dopyt sa neodoslal. Takto by prišiel vašej firme:",foot:"Toto je len ukážka, sortiment, ceny a pravidlá sú vymyslené. Každý konfigurátor robíme na mieru podľa požiadaviek klienta: vaše výrobky, vaše pravidlá a ceny, váš vzhľad.",vFront:"Spredu",vTop:"Zhora",pcs:"ks"},
cs:{bgT:"Zapnout nebo vypnout pozadí",v2d:"2D",to3d:"Zobrazit ve 3D",tag:"Ukázka konfigurátoru",all:"Všechny ukázky",cta:"Chci takový pro svou firmu",demoBar:"Ukázka od Adlify. Každý konfigurátor děláme na míru podle požadavků klienta.",shareB:"Sdílet",total:"Orientační cena s DPH",toInq:"Poslat poptávku",yours:"Vaše konfigurace",prog:"{a} z {b} hotových",nextL:"Dále: {s}",backL:"Zpět",fullL:"Na celou obrazovku",reset:"Začít znovu",share:"Sdílet odkaz",copied:"Odkaz je zkopírovaný",copyFail:"Odkaz najdete v adresním řádku",undo:"Krok zpět",redo:"Krok vpřed",sumT:"Souhrn a poptávka",priceNote:"Ceny a pravidla jsou smyšlené, slouží jen jako ukázka. V ostrém konfigurátoru se načítají z vašeho ceníku nebo e-shopu.",s6:"Odeslat poptávku",fName:"Jméno a příjmení",fContact:"E-mail nebo telefon",send:"Odeslat poptávku",pdf:"Uložit jako PDF",sentH:"Toto je ukázka, poptávka se neodeslala. Takto by přišla vaší firmě:",foot:"Toto je jen ukázka, sortiment, ceny a pravidla jsou smyšlené. Každý konfigurátor děláme na míru podle požadavků klienta: vaše výrobky, vaše pravidla a ceny, váš vzhled.",vFront:"Zepředu",vTop:"Shora",pcs:"ks"},
en:{bgT:"Turn the background on or off",v2d:"2D",to3d:"View in 3D",tag:"Configurator demo",all:"All demos",cta:"I want one for my company",demoBar:"A demo by Adlify. We build every configurator to measure, around each client's requirements.",shareB:"Share",total:"Indicative price incl. VAT",toInq:"Send enquiry",yours:"Your configuration",prog:"{a} of {b} done",nextL:"Next: {s}",backL:"Back",fullL:"Full screen",reset:"Start over",share:"Share link",copied:"Link copied",copyFail:"The link is in the address bar",undo:"Undo",redo:"Redo",sumT:"Summary and enquiry",priceNote:"Prices and rules are made up for this demo. In a live configurator they come from your price list or online shop.",s6:"Send enquiry",fName:"Full name",fContact:"E-mail or phone",send:"Send enquiry",pdf:"Save as PDF",sentH:"This is a demo, nothing was sent. This is what your company would receive:",foot:"This is only a demo; the products, prices and rules are made up. We build every configurator to measure, around each client's requirements: your products, your rules and prices, your look.",vFront:"Front",vTop:"Top",pcs:"pcs"},
de:{bgT:"Hintergrund ein- oder ausschalten",v2d:"2D",to3d:"In 3D ansehen",tag:"Konfigurator-Demo",all:"Alle Demos",cta:"So einen will ich für meine Firma",demoBar:"Eine Demo von Adlify. Jeden Konfigurator bauen wir nach Maß, nach den Anforderungen des Kunden.",shareB:"Teilen",total:"Richtpreis inkl. MwSt.",toInq:"Anfrage senden",yours:"Ihre Konfiguration",prog:"{a} von {b} erledigt",nextL:"Weiter: {s}",backL:"Zurück",fullL:"Vollbild",reset:"Neu beginnen",share:"Link teilen",copied:"Link kopiert",copyFail:"Der Link steht in der Adresszeile",undo:"Rückgängig",redo:"Wiederholen",sumT:"Übersicht und Anfrage",priceNote:"Preise und Regeln sind für diese Demo erfunden. Im echten Konfigurator kommen sie aus Ihrer Preisliste oder Ihrem Onlineshop.",s6:"Anfrage senden",fName:"Vor- und Nachname",fContact:"E-Mail oder Telefon",send:"Anfrage senden",pdf:"Als PDF speichern",sentH:"Das ist eine Demo, es wurde nichts gesendet. So käme die Anfrage bei Ihrer Firma an:",foot:"Dies ist nur eine Demo; Sortiment, Preise und Regeln sind erfunden. Jeden Konfigurator bauen wir nach Maß, nach den Anforderungen des Kunden: Ihre Produkte, Ihre Regeln und Preise, Ihr Design.",vFront:"Vorne",vTop:"Oben",pcs:"Stk."},
hu:{bgT:"Háttér be- vagy kikapcsolása",v2d:"2D",to3d:"Megtekintés 3D-ben",tag:"Konfigurátor bemutató",all:"Összes bemutató",cta:"Ilyet szeretnék a cégemnek",demoBar:"Az Adlify bemutatója. Minden konfigurátort egyedileg, az ügyfél igényei szerint készítünk.",shareB:"Megosztás",total:"Tájékoztató ár áfával",toInq:"Ajánlatkérés küldése",yours:"Az Ön konfigurációja",prog:"{a} / {b} kész",nextL:"Tovább: {s}",backL:"Vissza",fullL:"Teljes képernyő",reset:"Újrakezdés",share:"Hivatkozás megosztása",copied:"A hivatkozás a vágólapra került",copyFail:"A hivatkozást a címsorban találja",undo:"Visszavonás",redo:"Újra",sumT:"Összegzés és ajánlatkérés",priceNote:"Az árak és a szabályok kitaláltak, csak bemutatásra szolgálnak. Az éles konfigurátor az Ön árlistájából vagy webáruházából tölti be őket.",s6:"Ajánlatkérés küldése",fName:"Vezeték- és keresztnév",fContact:"E-mail vagy telefon",send:"Ajánlatkérés küldése",pdf:"Mentés PDF-ként",sentH:"Ez bemutató, az ajánlatkérés nem lett elküldve. Így érkezne meg az Ön cégéhez:",foot:"Ez csak bemutató, a választék, az árak és a szabályok kitaláltak. Minden konfigurátort egyedileg, az ügyfél igényei szerint készítünk: az Ön termékei, szabályai és árai, az Ön arculata.",vFront:"Elölről",vTop:"Felülről",pcs:"db"}};
let C,S,DEF,hist=[],hi=-1,M=null,B=null;const ui={step:0,done:0,view:"iso"};
const $=s=>document.querySelector(s);
const t=(k,v)=>{let s=(C.T[lang]&&C.T[lang][k])??CT[lang][k]??k;if(v)for(const a in v)s=s.replace("{"+a+"}",v[a]);return s};
const nf=(n,d=0,dmax)=>n.toLocaleString(LOC[lang],{minimumFractionDigits:d,maximumFractionDigits:dmax??d});
const m1=n=>nf(n,1,2)+" m";
const eur=n=>n.toLocaleString(LOC[lang],{style:"currency",currency:"EUR",maximumFractionDigits:0});
const mk=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
const SV=(d,vb="0 0 24 24")=>`<svg viewBox="${vb}">${d}</svg>`;

/* ---------- control helpers (each change calls render) ---------- */
function stepper(el,o){el.classList.add("step");el.innerHTML="";const m=mk("button",null,"−"),i=mk("input"),p=mk("button",null,"+");m.type=p.type="button";m.setAttribute("aria-label",(o.label||"")+" −");p.setAttribute("aria-label",(o.label||"")+" +");i.inputMode="decimal";if(o.label)i.setAttribute("aria-label",o.label);
  const fmt=o.fmt||m1;i.value=fmt(o.get());const ap=v=>{if(isNaN(v))v=o.get();o.set(Math.min(o.max,Math.max(o.min,Math.round(v*100)/100)));render()};
  m.onclick=()=>ap(o.get()-o.inc);p.onclick=()=>ap(o.get()+o.inc);i.onfocus=()=>{i.value=nf(o.get(),0,2);i.select()};i.onblur=()=>{i.value=fmt(o.get())};i.onchange=()=>ap(parseFloat(i.value.replace(",",".")));el.append(m,i,p);return el}
const field=(label,child)=>{const f=mk("label","f");f.append(mk("span",null,label),child);return f};
function row(par,label,child,sub){const r=mk("div","row");r.append(mk("span","lbl",label+(sub?`<span class="sub">${sub}</span>`:"")),child);par.appendChild(r);return r}
function h3(par,text){par.appendChild(mk("h3",null,text))}
function note(par,text,cls){par.appendChild(mk("p",cls||"note0",text))}
function chips(par,opts,get,set){const el=mk("div","chips");opts.forEach(o=>{const b=mk("button",null,o.l);b.type="button";b.setAttribute("aria-pressed",String(get()===o.v));b.onclick=()=>{set(o.v);render()};el.appendChild(b)});par.appendChild(el);return el}
function cards(par,opts,get,set,cls){const el=mk("div",cls||"cards2");opts.forEach(o=>{const b=mk("button","ty"+(o.icon?" ic":""),`${o.badge?`<em>${o.badge}</em>`:""}${o.icon?`<svg viewBox="0 0 54 36">${o.icon}</svg>`:""}<b>${o.l}</b>${o.s?`<small>${o.s}</small>`:""}`);b.type="button";b.setAttribute("aria-pressed",String(get&&get()===o.v));b.onclick=()=>{set(o.v);if(o.then)o.then();else render()};el.appendChild(b)});par.appendChild(el);return el}
function tiles(par,opts,get,set){const el=mk("div","tiles");opts.forEach(o=>{const b=mk("button","tile",`<i class="${o.wood?"wood":""}" style="background-color:${o.color||"#2b2f33"}">${o.svg||""}</i><span>${o.l}</span>`);b.type="button";b.title=o.title||o.l;b.setAttribute("aria-label",o.title||o.l);b.setAttribute("aria-pressed",String(get()===o.v));b.onclick=()=>{set(o.v);render()};el.appendChild(b)});par.appendChild(el);return el}
function slider(par,o){const top=mk("div","row"),big=mk("span","big",o.fmt(o.get()));top.append(big,mk("span","sub",o.sub||""));top.lastChild.style.textAlign="right";const r=mk("input");r.type="range";r.min=o.min;r.max=o.max;r.step=o.step;r.value=o.get();r.setAttribute("aria-label",o.label||"");
  r.oninput=()=>{o.set(+r.value);big.textContent=o.fmt(o.get());update()};r.onchange=()=>render();par.append(top,r);return r}
function toggle(par,label,get,set,sub){const tg=mk("button","toggle");tg.type="button";tg.setAttribute("role","switch");tg.setAttribute("aria-checked",String(!!get()));tg.setAttribute("aria-label",label);tg.onclick=()=>{set(!get());render()};return row(par,label,tg,sub)}

/* ---------- 3D stage ---------- */
let G=null; // {renderer,scene,cam,grp,O,...}
function init3d(canvas){
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setClearColor(0,0);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=0.9;
  const lin=c=>new THREE.Color(c).convertSRGBToLinear();
  const scene=new THREE.Scene();const cam=new THREE.PerspectiveCamera(36,1,0.1,400);
  /* real surroundings: a 360° photo projected on the ground and on a dome; the same photo lights the model */
  const BASE=(document.currentScript&&document.currentScript.src||"").replace(/[^/]*$/,"")||"../",TL=new THREE.TextureLoader(),MAXA=renderer.capabilities.getMaxAnisotropy();
  const ENV_R=30,ENV_H=2.1,ENV_ROT=-0.572,SUN_AZ=1.2,SUN_EL=0.72;
  const envT=TL.load(BASE+"env/"+(WIDE.matches?"meadow.jpg":"meadow-m.jpg"),()=>{mkEnv();place()});envT.generateMipmaps=false;envT.minFilter=envT.magFilter=THREE.LinearFilter;envT.wrapS=THREE.RepeatWrapping;
  const domeMat=(h,linear)=>new THREE.ShaderMaterial({uniforms:{map:{value:envT},h:{value:h},rot:{value:ENV_ROT},lin:{value:linear?1:0}},side:THREE.BackSide,depthWrite:false,toneMapped:false,fog:false,
    vertexShader:"varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",
    fragmentShader:"uniform sampler2D map;uniform float h,rot,lin;varying vec3 wp;void main(){vec3 d=normalize(wp-vec3(0.,h,0.));float a=atan(d.z,d.x)+rot;vec2 uv=vec2(a/6.28318530718+.5,asin(clamp(d.y,-1.,1.))/3.14159265359+.5);vec3 c=sRGBToLinear(texture2D(map,uv)).rgb;if(lin>.5){c*=1.+7.*smoothstep(.86,1.,max(c.r,max(c.g,c.b)));}gl_FragColor=vec4(c,1.);\n#include <encodings_fragment>\n}"});
  const dg=new THREE.SphereGeometry(ENV_R,96,48),dp=dg.attributes.position;for(let i=0;i<dp.count;i++)if(dp.getY(i)<0)dp.setY(i,0);
  const domeMesh=new THREE.Mesh(dg,domeMat(ENV_H,false));domeMesh.renderOrder=-10;domeMesh.frustumCulled=false;scene.add(domeMesh);
  const mkEnv=()=>{try{const pm=new THREE.PMREMGenerator(renderer),es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.SphereGeometry(20,48,24),domeMat(0,true)));const old=scene.environment;scene.environment=pm.fromScene(es,0.012).texture;pm.dispose();if(old)old.dispose()}catch(e){}};
  scene.add(new THREE.HemisphereLight(0xe6efff,0x8fa070,0.85));const sun=new THREE.DirectionalLight(0xfff1dc,1.9);sun.castShadow=true;const SM=WIDE.matches?4096:2048;sun.shadow.mapSize.set(SM,SM);sun.shadow.bias=-0.0004;sun.shadow.normalBias=0.03;sun.shadow.radius=3;scene.add(sun);scene.add(sun.target);
  const SUNV=new THREE.Vector3(Math.cos(SUN_AZ)*Math.cos(SUN_EL),Math.sin(SUN_EL),Math.sin(SUN_AZ)*Math.cos(SUN_EL));
  const shd=new THREE.Mesh(new THREE.CircleGeometry(ENV_R,48),new THREE.ShadowMaterial({opacity:0.5}));shd.rotation.x=-Math.PI/2;shd.position.y=0.012;shd.receiveShadow=true;scene.add(shd);
  let bgOn=false;try{bgOn=localStorage.getItem("adlBg")==="1"}catch(e){}
  if(C.scene.studio){domeMesh.visible=false;shd.material.opacity=0.3}else domeMesh.visible=bgOn;
  const scenery=()=>{};
  const RMAX=25;
  const cam0=(C.scene.cam||{th:-0.5,ph:1.2});const O={th:cam0.th,ph:cam0.ph,r:14,tx:0,ty:1,tz:0,cx:0,cz:0,cy:1,bb:null,user:false};
  const LB=[];let grp=new THREE.Group();scene.add(grp);
  const labels=()=>{const w=canvas.clientWidth,h=canvas.clientHeight,v=new THREE.Vector3();LB.forEach(l=>{v.copy(l.v).project(cam);const ok=v.z<1&&Math.abs(v.x)<1.02&&Math.abs(v.y)<1.02;l.e.style.display=ok?"":"none";if(ok)l.e.style.transform=`translate(-50%,-50%) translate(${((v.x+1)/2*w).toFixed(1)}px,${((1-v.y)/2*h).toFixed(1)}px)`})};
  const place=()=>{const sp=Math.sin(O.ph);cam.position.set(O.tx+O.r*sp*Math.sin(O.th),O.ty+O.r*Math.cos(O.ph),O.tz+O.r*sp*Math.cos(O.th));cam.lookAt(O.tx,O.ty,O.tz);renderer.render(scene,cam);labels()};
  const fitR=()=>{if(!O.bb)return 14;const P=[];for(const x of[O.bb.min.x,O.bb.max.x])for(const y of[0,O.bb.max.y])for(const z of[O.bb.min.z,O.bb.max.z])P.push(new THREE.Vector3(x,y,z));
    const E=document.body.classList.contains("embed"),lx=E?0.8:WIDE.matches?0.8:0.72,ly=E?0.68:WIDE.matches?0.62:0.46,v=new THREE.Vector3();let lo=2,hi2=400;for(let i=0;i<22;i++){const r=(lo+hi2)/2,sp=Math.sin(O.ph);cam.position.set(O.tx+r*sp*Math.sin(O.th),O.ty+r*Math.cos(O.ph),O.tz+r*sp*Math.cos(O.th));cam.lookAt(O.tx,O.ty,O.tz);cam.updateMatrixWorld();
      let ok=true;for(const p of P){v.copy(p).project(cam);if(v.z>1||Math.abs(v.x)>lx||Math.abs(v.y)>ly){ok=false;break}}if(ok)hi2=r;else lo=r}return hi2};
  const resize=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(!O.user)O.r=fitR();place()};
  const WOOD={},TEX={},TW={};let raf=0;
  const tex=(n,sz)=>{if(TEX[n])return TEX[n];const mkT=(f,srgb)=>{const x=TL.load(BASE+"tex/"+n+"_"+f+".jpg",()=>place());x.wrapS=x.wrapT=THREE.RepeatWrapping;x.repeat.set(1/sz,1/sz);x.anisotropy=MAXA;if(srgb)x.encoding=THREE.sRGBEncoding;return x};return TEX[n]={d:mkT("d",true),n:mkT("n")}};
  /* box whose texture is laid out in metres, so plaster or paving keeps its real size on every face */
  const uvBox=(w,h,d)=>{const g=new THREE.BoxGeometry(w,h,d),u=g.attributes.uv,f=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let i=0;i<24;i++){const q=f[i>>2];u.setXY(i,u.getX(i)*q[0],u.getY(i)*q[1])}return g};
  const ease=p=>p<0.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
  const tick=()=>{raf=0;const now=performance.now();let live=false;for(const k in TW){const w=TW[k];if(w.t0==null||!w.fn)continue;const p=Math.min(1,(now-w.t0)/w.dur);w.v=w.from+(w.to-w.from)*ease(p);w.fn(w.v);if(p<1)live=true;else w.t0=null}place();if(live)raf=requestAnimationFrame(tick)};
  const MATS={};
  const ctx={THREE,
    plaster(c){const k="pl"+c;return MATS[k]||(MATS[k]=new THREE.MeshStandardMaterial({color:lin(c),normalMap:tex("white_plaster_02",1.6).n,normalScale:new THREE.Vector2(0.55,0.55),roughness:0.94,metalness:0,envMapIntensity:0.5}))},
    roofM(){return MATS.roof||(MATS.roof=new THREE.MeshStandardMaterial({color:lin(0x74787d),map:tex("grey_roof_tiles_02",1.9).d,normalMap:tex("grey_roof_tiles_02",1.9).n,roughness:0.78,metalness:0.05,envMapIntensity:0.6}))},
    paving(){return MATS.pav||(MATS.pav=new THREE.MeshStandardMaterial({color:lin(0xe2ddd4),map:tex("concrete_tiles_02",1.5).d,normalMap:tex("concrete_tiles_02",1.5).n,roughness:0.9,metalness:0,envMapIntensity:0.45}))},
    metal(c,rough){return new THREE.MeshStandardMaterial({color:lin(c),metalness:1,roughness:rough==null?0.28:rough,envMapIntensity:1.25})},
    pane(){return MATS.pane||(MATS.pane=new THREE.MeshPhysicalMaterial({color:lin(0x8fa9b8),transparent:true,opacity:0.42,roughness:0.02,metalness:0,reflectivity:1,clearcoat:1,clearcoatRoughness:0.02,envMapIntensity:2.4,depthWrite:false}))},
    tbox(w,h,d,mat,x,y,z,par,noShadow){const m=new THREE.Mesh(uvBox(w,h,d),mat);m.position.set(x,y,z);m.castShadow=!noShadow;m.receiveShadow=true;(par||grp).add(m);return m},
    tween(key,target,fn,dur){let w=TW[key];if(!w)w=TW[key]={v:target,to:target,t0:null};w.fn=fn;if(w.to!==target){w.from=w.v;w.to=target;w.t0=performance.now();w.dur=dur||1100;if(!raf)raf=requestAnimationFrame(tick)}fn(w.v);return w.v},
    /* a whole bungalow: plastered walls with real openings in the front wall, plinth, hipped tile roof, gutters, paved terrace */
    house(o){const w=o.w,d=o.d||6.4,h=o.h||2.85,T=0.4,g=ctx.group(o.x||0,0,o.z||0,0),al=ctx.L(0x383e42,{roughness:0.45}),pl=ctx.plaster(o.color||0xe7e1d6),dark=ctx.L(0x3a3e43),zinc=ctx.metal(0x8f969c,0.45);
      (o.patio||[]).forEach(q=>{o.openings=(o.openings||[]).concat([{x:q.x,y:q.y||0.06,w:q.w,h:q.h||2.15,patio:1}])});const sh=new THREE.Shape();sh.moveTo(-w/2,0);sh.lineTo(w/2,0);sh.lineTo(w/2,h);sh.lineTo(-w/2,h);sh.lineTo(-w/2,0);(o.openings||[]).forEach(q=>{const p=new THREE.Path();p.moveTo(q.x-q.w/2,q.y);p.lineTo(q.x-q.w/2,q.y+q.h);p.lineTo(q.x+q.w/2,q.y+q.h);p.lineTo(q.x+q.w/2,q.y);p.lineTo(q.x-q.w/2,q.y);sh.holes.push(p)});
      const fw=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:T,bevelEnabled:false}),pl);fw.position.z=-T;fw.castShadow=true;fw.receiveShadow=true;g.add(fw);if(o.nofit)g.userData.nofit=true;else g.userData.fitBox=new THREE.Box3(new THREE.Vector3(-w/2,0,-1.2),new THREE.Vector3(w/2,h+0.9,0.6));
      (o.openings||[]).filter(q=>q.patio).forEach(q=>{const pg=ctx.group(q.x,q.y,-0.2,0,g),k=q.w>1.4?2:1,pw=q.w/k;[[q.w,0.06,0,0.03],[q.w,0.06,0,q.h-0.03]].forEach(([a,b,dx,y])=>ctx.box(a,b,0.1,al,dx,y,0,pg));for(let i=0;i<=k;i++)ctx.box(0.06,q.h,0.1,al,-q.w/2+i*pw+(i===0?0.03:i===k?-0.03:0),q.h/2,0,pg);ctx.box(q.w-0.1,q.h-0.1,0.02,ctx.pane(),0,q.h/2,0,pg,true)});
      ctx.tbox(T,h,d-T,pl,-w/2+T/2,h/2,-T-(d-T)/2,g);ctx.tbox(T,h,d-T,pl,w/2-T/2,h/2,-T-(d-T)/2,g);ctx.tbox(w-2*T,h,T,pl,0,h/2,-d+T/2,g);
      /* room behind the openings: dark, with a floor and a faint back wall so the glass has depth */
      ctx.box(w-2*T,h-0.1,0.05,ctx.L(0xa39e95,{roughness:1,envMapIntensity:0.35}),0,h/2,-T-3.0,g,true);ctx.box(w-2*T,0.05,3,ctx.L(0xcfcbc4,{roughness:1,envMapIntensity:0.3}),0,h-0.05,-T-1.5,g,true);ctx.box(w-2*T,0.04,2.6,o.garage?ctx.L(0x8f8c86,{roughness:0.95}):ctx.wood("#8a6a4a",false),0,o.garage?-0.02:0.05,-T-1.3,g,true);
      /* plinth */
      const pm=ctx.plaster(0x9c9a95),cuts=(o.openings||[]).filter(q=>q.y<0.36).map(q=>[q.x-q.w/2,q.x+q.w/2]).sort((p,q)=>p[0]-q[0]);let px=-w/2-0.03;cuts.concat([[w/2+0.03,0]]).forEach(q=>{if(q[0]-px>0.02)ctx.tbox(q[0]-px,0.36,0.04,pm,(q[0]+px)/2,0.18,0.02,g);px=q[1]});
      ctx.tbox(0.04,0.36,d,pm,-w/2-0.02,0.18,-d/2,g);ctx.tbox(0.04,0.36,d,pm,w/2+0.02,0.18,-d/2,g);
      /* roof */
      const ov=0.65,RW=w+2*ov,RD=d+2*ov,rh=RD/2*Math.tan(0.4),y0=h+0.1,zc=-d/2,hx=RW/2,hz=RD/2,rx=Math.max(0,hx-hz),P=[],U=[];
      const tri=(a,b,c2,ua,ub,uc)=>{P.push(...a,...b,...c2);U.push(...ua,...ub,...uc)},sl=Math.hypot(hz,rh);
      const A=[-hx,y0,zc+hz],B=[hx,y0,zc+hz],C2=[hx,y0,zc-hz],D=[-hx,y0,zc-hz],R1=[-rx,y0+rh,zc],R2=[rx,y0+rh,zc];
      tri(A,B,R2,[0,0],[RW,0],[hx+rx,sl]);tri(A,R2,R1,[0,0],[hx+rx,sl],[hx-rx,sl]);tri(C2,D,R1,[0,0],[RW,0],[hx+rx,sl]);tri(C2,R1,R2,[0,0],[hx+rx,sl],[hx-rx,sl]);
      tri(B,C2,R2,[0,0],[RD,0],[hz,sl]);tri(D,A,R1,[0,0],[RD,0],[hz,sl]);
      const rg=new THREE.BufferGeometry();rg.setAttribute("position",new THREE.Float32BufferAttribute(P,3));rg.setAttribute("uv",new THREE.Float32BufferAttribute(U,2));rg.computeVertexNormals();const rm=new THREE.Mesh(rg,ctx.roofM());rm.castShadow=true;rm.receiveShadow=true;g.add(rm);
      ctx.box(RW,0.16,RD,dark,0,h+0.02,zc,g);ctx.box(RW-0.3,0.02,RD-0.3,ctx.L(0xe9e7e2),0,h-0.065,zc,g,true);
      [zc+hz+0.07,zc-hz-0.07].forEach(z=>{const gu=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,RW+0.1,14),zinc);gu.rotation.z=Math.PI/2;gu.position.set(0,h+0.03,z);gu.castShadow=true;g.add(gu)});
      [-1,1].forEach(q=>{const dp2=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,h,12),zinc);dp2.position.set(q*(w/2-0.12),h/2,0.07);dp2.castShadow=true;g.add(dp2);const el=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,ov,12),zinc);el.rotation.x=Math.PI/2;el.position.set(q*(w/2-0.12),h,0.07+ov/2-0.02);g.add(el)});
      /* terrace and a side window so the other walls are not blank */
      if(o.terrace!==0)ctx.nofit(ctx.tbox(o.terraceW||w+1.4,0.06,o.terrace||2.6,ctx.paving(),0,0.03,(o.terrace||2.6)/2,g,true));
      return{g,T,w,d,h}},
    L:(c,o)=>{const col=lin(c),hsl={h:0,s:0,l:0};new THREE.Color(c).getHSL(hsl);const dark=hsl.l<0.36&&hsl.s<0.35;return new THREE.MeshStandardMaterial(Object.assign({color:col,roughness:dark?0.52:hsl.l>0.82?0.9:0.74,metalness:dark?0.12:0.03,envMapIntensity:dark?0.5:0.5},o||{}))},
    glass:(c,op)=>new THREE.MeshPhysicalMaterial({color:lin(c),transparent:true,opacity:Math.min(0.92,op*0.75+0.12),roughness:0.04,metalness:0,reflectivity:0.9,clearcoat:1,clearcoatRoughness:0.03,envMapIntensity:1.8,side:THREE.DoubleSide,depthWrite:false}),
    glow:c=>new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false}),
    box(w,h,d,mat,x,y,z,par,noShadow){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=!noShadow;m.receiveShadow=true;(par||grp).add(m);return m},
    group(x,y,z,ry,par){const g2=new THREE.Group();g2.position.set(x,y,z);g2.rotation.y=ry||0;(par||grp).add(g2);return g2},
    nofit(o){o.userData.nofit=true;return o},
    label(x,y,z,txt,cls){const e=mk("div","l"+(cls?" "+cls:""));e.textContent=txt;$("#lbls").appendChild(e);LB.push({v:new THREE.Vector3(x,y,z),e})},
    wood(hex,vert){const k=hex+(vert?"v":"h");if(WOOD[k])return WOOD[k];const c2=document.createElement("canvas");c2.width=512;c2.height=256;const q=c2.getContext("2d");q.fillStyle=hex;q.fillRect(0,0,512,256);let s2=7;const r2=()=>(s2=(s2*16807)%2147483647)/2147483647;
      for(let i=0;i<10;i++){q.fillStyle=r2()>0.5?"rgba(255,235,200,.07)":"rgba(40,20,5,.07)";q.fillRect(0,r2()*256,512,10+r2()*40)}
      for(let i=0;i<230;i++){const y=r2()*256,a=0.05+r2()*0.2;q.strokeStyle=r2()>0.32?`rgba(45,22,6,${a})`:`rgba(255,236,205,${a*0.8})`;q.lineWidth=0.4+r2()*1.6;q.beginPath();q.moveTo(0,y);q.bezierCurveTo(170,y+r2()*10-5,340,y+r2()*10-5,512,y);q.stroke()}
      for(let i=0;i<5;i++){const x=r2()*512,y=r2()*256;for(let j=1;j<6;j++){q.strokeStyle=`rgba(45,22,6,${0.22-j*0.03})`;q.lineWidth=1;q.beginPath();q.ellipse(x,y,j*5,j*1.6,0,0,6.3);q.stroke()}}
      const x=new THREE.CanvasTexture(c2);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.encoding=THREE.sRGBEncoding;x.anisotropy=renderer.capabilities.getMaxAnisotropy();if(vert){x.center.set(.5,.5);x.rotation=Math.PI/2}
      const bm=new THREE.CanvasTexture(c2);bm.wrapS=bm.wrapT=THREE.RepeatWrapping;if(vert){bm.center.set(.5,.5);bm.rotation=Math.PI/2}
      return WOOD[k]=new THREE.MeshStandardMaterial({map:x,bumpMap:bm,bumpScale:0.006,roughness:0.62,metalness:0,envMapIntensity:0.6})}};
  const build=()=>{for(const k in TW)TW[k].fn=null;scene.remove(grp);grp.traverse(o=>{if(o.geometry)o.geometry.dispose()});grp=new THREE.Group();scene.add(grp);LB.length=0;$("#lbls").innerHTML="";
    C.scene.build(M,S,ctx);const bb=new THREE.Box3();grp.children.forEach(o=>{if(o.userData.fitBox)bb.union(o.userData.fitBox);else if(!o.userData.nofit)bb.expandByObject(o)});if(bb.isEmpty())return place();
    const c=bb.getCenter(new THREE.Vector3()),sz=bb.getSize(new THREE.Vector3());O.bb=bb;scenery(bb);O.cx=c.x;O.cz=c.z;O.cy=sz.y*0.45;if(!O.user){O.tx=c.x;O.tz=c.z;O.ty=O.cy;O.r=fitR()}
    const d=Math.max(Math.hypot(sz.x,sz.y,sz.z),4);sun.target.position.set(c.x,0,c.z);sun.position.set(c.x+SUNV.x*(d*1.4+10),SUNV.y*(d*1.4+10),c.z+SUNV.z*(d*1.4+10));const sc=sun.shadow.camera;sc.left=sc.bottom=-d*0.75;sc.right=sc.top=d*0.75;sc.near=0.5;sc.far=d*3+20;sc.updateProjectionMatrix();place()};
  const view=v=>{O.user=false;O.tx=O.cx;O.tz=O.cz;O.ty=O.cy;if(v==="iso"){O.th=cam0.th;O.ph=cam0.ph}if(v==="front"){O.th=0;O.ph=1.45}if(v==="top"){O.th=0;O.ph=0.06}O.r=fitR();place()};
  const pts=new Map();let d0=0,m0=null;
  const pan=(dx,dy)=>{const k=O.r*0.0016;O.tx-=dx*k*Math.cos(O.th)+dy*k*Math.sin(O.th)*Math.cos(O.ph);O.tz-=-dx*k*Math.sin(O.th)+dy*k*Math.cos(O.th)*Math.cos(O.ph);O.ty=Math.max(0,O.ty+dy*k*Math.sin(O.ph));O.user=true};
  canvas.addEventListener("pointerdown",e=>{canvas.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY,b:e.button,sh:e.shiftKey});canvas.style.cursor="grabbing"});
  canvas.addEventListener("pointermove",e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
    if(pts.size===1){if(p.b===2||p.sh)pan(dx,dy);else{O.th-=dx*0.008;O.ph=Math.min(1.52,Math.max(0.06,O.ph-dy*0.006))}}
    else if(pts.size===2){const[a,b]=[...pts.values()];const d=Math.hypot(a.x-b.x,a.y-b.y),m={x:(a.x+b.x)/2,y:(a.y+b.y)/2};if(d0){O.r=Math.min(RMAX,Math.max(2.5,O.r*d0/d));pan(m.x-m0.x,m.y-m0.y)}d0=d;m0=m}place()});
  const up=e=>{pts.delete(e.pointerId);d0=0;canvas.style.cursor="grab"};canvas.addEventListener("pointerup",up);canvas.addEventListener("pointercancel",up);canvas.addEventListener("contextmenu",e=>e.preventDefault());
  canvas.addEventListener("wheel",e=>{e.preventDefault();O.r=Math.min(RMAX,Math.max(2.5,O.r*(e.deltaY>0?1.1:0.9)));O.user=true;place()},{passive:false});
  new ResizeObserver(resize).observe(canvas);
  return{get bg(){return domeMesh.visible},setBg(v){domeMesh.visible=!!v;try{localStorage.setItem("adlBg",v?"1":"0")}catch(e){}place()},scene,renderer,sun,place:()=>place(),build,view,resize,O,spin:d=>{O.th+=d;place()},fit:(lx,ly)=>{O.r=fitR();place()}};
}

/* ---------- shell ---------- */
const IC={trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',full:'<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>',undo:'<path d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>',redo:'<path d="M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3"/>',back:'<path d="M15 5l-7 7 7 7"/>',next:'<path d="M9 5l7 7-7 7"/>',mail:'<path d="M3 6h18v12H3zM3 7l9 6 9-6"/>',chev:'<path d="M6 9l6 6 6-6"/>',ok:'<path d="M5 12l5 5 9-10"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>'};
function shell(){
  const is3=C.scene.type==="3d",n=C.steps.length;
  document.body.innerHTML=`
<header><a class="brand" href="https://adlify.eu" aria-label="Adlify"><img src="../logo.webp" alt="Adlify" width="68" height="30"></a><a class="tag" href="../" id="allL"></a><span class="sp"></span><div class="langs" id="langs"></div><a class="cta sm" href="https://adlify.eu/kontakt" data-t="cta"></a></header>
<div class="demo"><b>Demo</b><span data-t="demoBar"></span></div>
<div class="tbar"><div><h1 id="h1"></h1><div class="ts" id="tSub"></div></div><span class="sp"></span><button class="tbtn" id="bShare2" type="button">${SV(IC.link)}<span data-t="shareB"></span></button><div class="tprice"><span data-t="total"></span><b id="sumTop"></b></div><button class="cta" id="toInq" type="button">${SV(IC.mail).replace("<svg",'<svg style="width:18px;height:18px;stroke:#fff;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round"')}<span data-t="toInq"></span></button></div>
<div class="app"><div class="stage one" id="stage" data-mode="3d"><div class="stagein${is3?"":" flat"}" id="s3d">
  ${is3?'<canvas id="c"></canvas><div id="lbls"></div>'+(C.scene.draw?'<svg id="draw" class="d2"></svg><button class="go3d" id="go3d" type="button"><span data-t="to3d"></span></button>':''):'<svg id="draw"></svg>'}
  <div class="float tl"><div class="pill"><button class="tb" id="bReset" type="button">${SV(IC.trash)}</button><button class="tb" id="bShare" type="button">${SV(IC.link)}</button>${is3&&!C.scene.studio?`<button class="tb" id="bBg" type="button">${SV('<path d="M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4"/><circle cx="15.5" cy="9" r="1.3"/>')}</button>`:""}</div></div>
  <div class="float tr">${C.scene.toggle?'<button class="tgl" id="tgl" type="button"></button>':''}<button class="ico" id="full" type="button">${SV(IC.full)}</button></div>
  <div class="float bc"><div class="pill" id="views">${is3?`${C.scene.draw?'<button data-view="2d" type="button" data-t="v2d"></button>':''}<button data-view="iso" type="button">3D</button><button data-view="front" type="button" data-t="vFront"></button><button data-view="top" type="button" data-t="vTop"></button><span class="sepv"></span>`:""}<button class="tb" id="bUndo" type="button">${SV(IC.undo)}</button><button class="tb" id="bRedo" type="button">${SV(IC.redo)}</button></div></div>
  <a class="wm" href="https://adlify.eu" target="_blank" rel="noopener"><img src="../logo.webp" alt="Adlify"><span data-t="tag"></span></a><div class="toast" id="toast"></div>
</div></div>
<div class="panel" id="panel"><div class="prog"><span data-t="yours"></span><span id="progT"></span></div><div class="progbar"><i id="progB"></i></div><div id="warn"></div><div id="acc">
${C.steps.map((s,i)=>`<section class="st" data-st="${i}"><button class="sth" type="button"></button><div class="stb"></div></section>`).join("")}
<section class="st" data-st="${n}"><button class="sth" type="button"></button><div class="stb"><div class="kpis" id="kpis"></div><div id="sumx"></div><table id="bom"></table><div class="totrow"><span data-t="total"></span><b id="sum2"></b></div><p class="note" data-t="priceNote"></p>
  <div id="inq"><h3 data-t="s6"></h3><form id="f"><input name="name" data-ph="fName" autocomplete="name"><input name="contact" data-ph="fContact" autocomplete="email"><div class="add"><button class="cta" type="submit" data-t="send"></button><button class="btn2" type="button" id="pdf" data-t="pdf"></button></div></form><div id="sent"></div></div>
  <div class="card promo"><p data-t="foot"></p><a class="cta" href="https://adlify.eu/kontakt" data-t="cta"></a></div></div></section>
</div></div></div>
<div class="bar-b"><div class="t"><span data-t="total"></span><b id="sum"></b></div><button class="back" id="bBack" type="button">${SV(IC.back)}</button><button class="nx" id="bNext" type="button"></button></div>`;
}
const NS=()=>C.steps.length+1;
function update(){
  M=C.model(S);B=C.bom(M,S);B.rows.forEach(r=>{r.u=r.u||t("pcs");r.t=r.q*r.p});B.rows=B.rows.filter(r=>r.q>0);B.total=B.rows.reduce((s,r)=>s+r.t,0);
  $("#warn").innerHTML=(M.warns||[]).map(w=>`<div class="warn">${w}</div>`).join("");
  $("#kpis").innerHTML=(B.kpis||[]).map(k=>`<div class="kpi"><b>${k[0]}</b><span>${k[1]}</span></div>`).join("");$("#sumx").innerHTML=B.extra||"";
  let h="";C.groups.forEach(g=>{const rs=B.rows.filter(r=>r.g===g);if(!rs.length)return;h+=`<tr class="g"><td colspan="2">${t(g)}</td><td class="num">${eur(rs.reduce((s,r)=>s+r.t,0))}</td></tr>`+rs.map(r=>`<tr><td>${r.n}</td><td class="num">${nf(r.q,0,1)} ${r.u}</td><td class="num">${eur(r.t)}</td></tr>`).join("")});
  $("#bom").innerHTML=h;$("#sum").textContent=$("#sum2").textContent=$("#sumTop").textContent=eur(B.total);
  if(G){G.build();if(ui.view==="2d")drawSvg()}else drawSvg();window.__state={M,B,S,ui};
}
function setView(v){ui.view=v;$("#stage").dataset.mode=v==="2d"?"2d":"3d";if(v==="2d")drawSvg();else{G.view(v);G.resize()}buildUI()}
function drawSvg(){const sv=$("#draw"),r=sv.getBoundingClientRect();if(!r.width)return;const mob=!WIDE.matches;sv.setAttribute("viewBox",`0 0 ${r.width} ${r.height}`);sv.innerHTML=C.scene.draw(M,S,{W:r.width,H:r.height,top:mob?54:20,bottom:mob?(document.body.classList.contains("full")?76:96):70})}
function buildUI(){
  document.documentElement.lang=lang;document.title=t("title")+" · Adlify";const n=C.steps.length;
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));
  $("#allL").textContent="‹ "+t("all");$("#allL").href="../?lang="+lang;{const w=t("title").split(" ");$("#h1").innerHTML=(w.length>1?w.slice(0,-1).join(" ")+" ":"")+`<span class="grad">${w[w.length-1]}</span>`}$("#tSub").textContent=C.sub?C.sub(S):"";
  const lg=$("#langs");lg.innerHTML="";Object.keys(LOC).forEach(l=>{const b=mk("button",null,l.toUpperCase());b.type="button";b.setAttribute("aria-pressed",String(l===lang));b.onclick=()=>{lang=l;render()};lg.appendChild(b)});
  document.querySelectorAll(".st").forEach(sec=>{const i=+sec.dataset.st,open=ui.step===i,done=i<ui.done&&!open,st=C.steps[i];sec.classList.toggle("open",open);sec.classList.toggle("done",i<ui.done);
    const hd=sec.querySelector(".sth"),val=done?(st?st.val(S,M):eur(B.total)):"";hd.setAttribute("aria-expanded",String(open));
    hd.innerHTML=`<span class="si">${SV(st?st.icon:IC.list)}</span><span class="stt">${st?t(st.t):t("sumT")}</span>${done?`<span class="sv">${SV(IC.ok)}${val}</span>`:""}${SV(IC.chev).replace("<svg",'<svg class="ch"')}`;hd.onclick=()=>go(i);
    if(st){const b=sec.querySelector(".stb");if(open||!b.childElementCount){b.innerHTML="";st.render(b,S,M)}}});
  $("#progT").textContent=t("prog",{a:Math.min(ui.done,NS()),b:NS()});$("#progB").style.width=Math.min(ui.done,NS())/NS()*100+"%";
  document.querySelectorAll("[data-view]").forEach(b=>{b.setAttribute("aria-pressed",String(ui.view===b.dataset.view));b.onclick=()=>setView(b.dataset.view)});if($("#bBg")){const bb=$("#bBg");bb.title=t("bgT");bb.setAttribute("aria-label",t("bgT"));bb.setAttribute("aria-pressed",String(G.bg));bb.onclick=()=>{G.setBg(!G.bg);bb.setAttribute("aria-pressed",String(G.bg))}}if($("#go3d"))$("#go3d").onclick=()=>setView("iso");if($("#tgl")){const tg=$("#tgl");const TG=C.scene.toggle,on=TG.state?!!TG.state(S):!!ui.tg;tg.style.display=TG.show&&!TG.show(S)?"none":"";tg.textContent=t(on?TG.on:TG.off);tg.setAttribute("aria-pressed",String(on));tg.onclick=()=>{if(TG.click)TG.click(S);else ui.tg=!ui.tg;if(ui.view==="2d"){ui.view="iso";$("#stage").dataset.mode="3d";G.view("iso");G.resize()}update();buildUI()}}
  [["#bReset","reset"],["#bShare","share"],["#bShare2","share"],["#bUndo","undo"],["#bRedo","redo"],["#bBack","backL"],["#full","fullL"]].forEach(([id,k])=>{$(id).title=t(k);$(id).setAttribute("aria-label",t(k))});
  $("#bUndo").disabled=hi<=0;$("#bRedo").disabled=hi>=hist.length-1;
  const nx=$("#bNext"),last=ui.step>=n;nx.classList.toggle("fin",last);nx.innerHTML=`<span>${last?t("send"):t("nextL",{s:ui.step+1<n?t(C.steps[ui.step+1].t):t("sumT")})}</span>${SV(IC.next)}`;$("#bBack").disabled=ui.step<=0;
}
const core=()=>JSON.stringify(S);
function snap(){const c=core();if(hist[hi]===c)return;hist=hist.slice(0,hi+1);hist.push(c);if(hist.length>80)hist.shift();hi=hist.length-1;$("#bUndo").disabled=hi<=0;$("#bRedo").disabled=true}
function restore(c){const o=JSON.parse(c);if(!o||typeof o!=="object"||Object.keys(DEFO).some(k=>typeof o[k]!==typeof DEFO[k]))throw new Error("bad state");Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,o)}
let DEFO=null;
function render(){update();buildUI();snap()}
function toast(msg){const e=$("#toast");e.textContent=msg;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),1800)}
function go(i){i=Math.max(0,Math.min(NS()-1,i));ui.step=i;ui.done=Math.max(ui.done,i);document.body.classList.remove("full");render();const sec=document.querySelector(`.st[data-st="${i}"]`),p=$("#panel");requestAnimationFrame(()=>{p.scrollTop=Math.max(0,sec.offsetTop-(WIDE.matches?14:8))})}
function init(cfg){
  C=cfg;S=cfg.state;DEF=core();DEFO=JSON.parse(DEF);shell();if(C.scene.type==="3d")G=init3d($("#c"));if(G&&C.scene.draw&&C.scene.start2d&&WIDE.matches&&!/[?&]embed=1/.test(location.search)){ui.view="2d";$("#stage").dataset.mode="2d"}if(/[?&]embed=1/.test(location.search)){document.body.classList.add("embed");if(G&&!/[?&]still=1/.test(location.search)){let on=true;addEventListener("pointerdown",()=>on=false);setInterval(()=>{if(on&&!document.hidden)G.spin(0.0035)},33)}}
  const toForm=()=>{$("#inq").scrollIntoView({behavior:"smooth",block:"start"});setTimeout(()=>$("#f input").focus({preventScroll:true}),350)};
  $("#bNext").onclick=()=>{if(ui.step<NS()-1)go(ui.step+1);else toForm()};$("#bBack").onclick=()=>go(ui.step-1);$("#toInq").onclick=()=>{go(NS()-1);setTimeout(toForm,80)};
  $("#bUndo").onclick=()=>{if(hi>0){hi--;restore(hist[hi]);render()}};$("#bRedo").onclick=()=>{if(hi<hist.length-1){hi++;restore(hist[hi]);render()}};
  $("#bReset").onclick=()=>{restore(DEF);ui.step=0;ui.done=0;ui.view="iso";if(G){G.O.user=false;G.view("iso")}render()};
  $("#bShare").onclick=$("#bShare2").onclick=async()=>{const url=location.origin+location.pathname+"?lang="+lang+"#c="+btoa(unescape(encodeURIComponent(core())));try{history.replaceState(null,"",url)}catch(e){}
    try{if(navigator.share&&!WIDE.matches){await navigator.share({title:t("title"),url});return}await navigator.clipboard.writeText(url);toast(t("copied"))}catch(e){toast(t("copyFail"))}};
  $("#full").onclick=()=>{document.body.classList.toggle("full");setTimeout(()=>{if(G)G.resize();else drawSvg()},280)};
  $("#pdf").onclick=()=>window.print();
  $("#f").onsubmit=e=>{e.preventDefault();const fd=new FormData(e.target);const lines=[`${t("fName")}: ${fd.get("name")||"—"}`,`${t("fContact")}: ${fd.get("contact")||"—"}`,"",...C.lines(M,B,S),"",...B.rows.map(r=>`${nf(r.q,0,1)} ${r.u}  ${r.n}`),"",`${t("total")}: ${eur(B.total)}`];
    $("#sent").innerHTML=`<div class="warn" style="color:#0a0a0a;background:#F5F4F1;border-color:rgba(0,0,0,.09);margin-top:10px">${t("sentH")}</div><pre></pre>`;$("#sent pre").textContent=lines.join("\n")};
  if(!G||C.scene.draw)new ResizeObserver(()=>{if(M&&(!G||ui.view==="2d"))drawSvg()}).observe($("#stage"));
  WIDE.addEventListener("change",()=>render());
  if(location.hash.startsWith("#c=")){try{restore(decodeURIComponent(escape(atob(location.hash.slice(3)))));ui.step=NS()-1;ui.done=NS()}catch(e){}}
  render();if(G)G.resize();
}
const d2=(()=>{const f=v=>(+v).toFixed(1),ink="#16181b",dim="#E8623B",sub="#6c6e73";return{f,ink,dim,sub,
  defs:'<defs><pattern id="hat" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v7" stroke="#d9d5cc" stroke-width="1.4"/></pattern></defs>',
  rect:(x,y,w,h,fill,sw)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(Math.max(0,w))}" height="${f(Math.max(0,h))}" fill="${fill||"none"}" stroke="${ink}" stroke-width="${sw==null?1.2:sw}"/>`,
  line:(x1,y1,x2,y2,o)=>`<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" fill="none" stroke="${(o&&o.c)||ink}" stroke-width="${(o&&o.w)||1}"${o&&o.dash?` stroke-dasharray="${o.dash}"`:""}/>`,
  text:(x,y,s,o)=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${(o&&o.a)||"middle"}" font-size="${(o&&o.s)||12}" font-weight="${(o&&o.b)?650:450}" fill="${(o&&o.c)||sub}">${s}</text>`,
  tag:(x,y,s)=>{const w=s.length*6.6+18;return `<rect x="${f(x-w/2)}" y="${f(y-11)}" width="${f(w)}" height="22" rx="11" fill="${ink}"/><text x="${f(x)}" y="${f(y+4)}" text-anchor="middle" font-size="12" font-weight="650" fill="#fff">${s}</text>`},
  dimH:(x1,x2,y,s)=>`<path d="M${f(x1)} ${f(y)}H${f(x2)}M${f(x1)} ${f(y-5)}v10M${f(x2)} ${f(y-5)}v10" stroke="${dim}" stroke-width="1.2" fill="none"/><text x="${f((x1+x2)/2)}" y="${f(y+17)}" text-anchor="middle" font-size="12.5" font-weight="650" fill="${dim}">${s}</text>`,
  dimV:(x,y1,y2,s)=>`<path d="M${f(x)} ${f(y1)}V${f(y2)}M${f(x-5)} ${f(y1)}h10M${f(x-5)} ${f(y2)}h10" stroke="${dim}" stroke-width="1.2" fill="none"/><text x="${f(x-8)}" y="${f((y1+y2)/2)}" text-anchor="middle" font-size="12.5" font-weight="650" fill="${dim}" transform="rotate(-90 ${f(x-8)} ${f((y1+y2)/2)})">${s}</text>`,
  /* fit a wm × hm metre drawing into the stage; returns scale and the pixel position of its top-left corner */
  fit:(o,wm,hm)=>{const sm=o.W<560,px=sm?34:96,top=o.top+(sm?40:70),bot=o.bottom+(sm?44:70),sc=Math.max(8,Math.min((o.W-2*px)/wm,(o.H-top-bot)/hm));return{sm,sc,x0:(o.W-wm*sc)/2,y0:top+Math.max(0,(o.H-top-bot-hm*sc)/2)}}}})();
return{get G(){return G},d2,init,t,nf,eur,m1,mk,stepper,field,row,h3,note,chips,cards,tiles,slider,toggle,render:()=>render(),update:()=>update(),go:i=>go(i),ui,get lang(){return lang},WIDE,D2R};
})();
