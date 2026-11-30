/* Reálne okolie pre ukážky mimo kit.js: 360° fotografia premietnutá na zem a kupolu, z nej aj odrazy. */
window.AdlifyEnv=(function(){const SRC=(document.currentScript&&document.currentScript.src||"").replace(/[^/]*$/,"");return function(THREE,renderer,scene,place,wide){
  const BASE=SRC,TL=new THREE.TextureLoader(),WIDE={matches:wide};
  const ENV_R=30,ENV_H=2.1,ENV_ROT=-0.572,SUN_AZ=1.2,SUN_EL=0.72;
  const envT=TL.load(BASE+"env/"+(WIDE.matches?"meadow.jpg":"meadow-m.jpg"),()=>{mkEnv();place()});envT.generateMipmaps=false;envT.minFilter=envT.magFilter=THREE.LinearFilter;envT.wrapS=THREE.RepeatWrapping;
  const domeMat=(h,linear)=>new THREE.ShaderMaterial({uniforms:{map:{value:envT},h:{value:h},rot:{value:ENV_ROT},lin:{value:linear?1:0}},side:THREE.BackSide,depthWrite:false,toneMapped:false,fog:false,
    vertexShader:"varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",
    fragmentShader:"uniform sampler2D map;uniform float h,rot,lin;varying vec3 wp;void main(){vec3 d=normalize(wp-vec3(0.,h,0.));float a=atan(d.z,d.x)+rot;vec2 uv=vec2(a/6.28318530718+.5,asin(clamp(d.y,-1.,1.))/3.14159265359+.5);vec3 c=sRGBToLinear(texture2D(map,uv)).rgb;if(lin>.5){c*=1.+7.*smoothstep(.86,1.,max(c.r,max(c.g,c.b)));}gl_FragColor=vec4(c,1.);\n#include <encodings_fragment>\n}"});
  const dg=new THREE.SphereGeometry(ENV_R,96,48),dp=dg.attributes.position;for(let i=0;i<dp.count;i++)if(dp.getY(i)<0)dp.setY(i,0);
  const domeMesh=new THREE.Mesh(dg,domeMat(ENV_H,false));domeMesh.renderOrder=-10;domeMesh.frustumCulled=false;scene.add(domeMesh);
  const mkEnv=()=>{try{const pm=new THREE.PMREMGenerator(renderer),es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.SphereGeometry(20,48,24),domeMat(0,true)));const old=scene.environment;scene.environment=pm.fromScene(es,0.012).texture;pm.dispose();if(old)old.dispose()}catch(e){}};
  let bgOn=false;try{bgOn=localStorage.getItem("adlBg")==="1"}catch(e){}domeMesh.visible=bgOn;
  return{get bg(){return domeMesh.visible},setBg(v){domeMesh.visible=!!v;try{localStorage.setItem("adlBg",v?"1":"0")}catch(e){}place()},R:ENV_R,sun:new THREE.Vector3(Math.cos(SUN_AZ)*Math.cos(SUN_EL),Math.sin(SUN_EL),Math.sin(SUN_AZ)*Math.cos(SUN_EL))}}})();
