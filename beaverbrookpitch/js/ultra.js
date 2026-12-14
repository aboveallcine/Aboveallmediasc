/* Beaver Brook · ultra renderer (photoreal layer on top of course.js)
   Layers: USGS NAIP aerial (summer-graded, 6 px/yd with grass grain, mow stripes, sand grain, canopy
   texture and baked terrain occlusion) draped on USGS 3DEP elevation at 1-yd mesh resolution, plus a
   tiled micro-detail layer, real-time sun shadows, filmic tone mapping, sky dome with haze, layered
   Smoky Mountain ridges and instanced 3D tree canopies coloured from the aerial. */
(function(){
'use strict';
const BB=window.BB;if(!BB)return;
const cr=(p0,p1,p2,p3,t)=>p1+.5*t*(p2-p0+t*(2*p0-5*p1+4*p2-p3+t*(3*(p1-p2)+p3-p0)));
function elevC(g,x,y){const n=g.gx+1,E=g.elev;const c=Math.max(1,Math.min(g.gx-2.001,(x+g.W/2)/g.res)),r=Math.max(1,Math.min(g.gy-2.001,(g.yb-y)/g.res));
 const c0=Math.floor(c),r0=Math.floor(r),fx=c-c0,fy=r-r0;const row=k=>cr(E[k*n+c0-1],E[k*n+c0],E[k*n+c0+1],E[k*n+c0+2],fx);
 return cr(row(r0-1),row(r0),row(r0+1),row(r0+2),fy)/10;}
function ctxE(c,x,y){const n=c.gx+1,E=c.elev;const cc=Math.max(0,Math.min(c.gx-.001,(x+c.W/2)/c.res)),r=Math.max(0,Math.min(c.gy-.001,(c.yb-y)/c.res));const c0=Math.floor(cc),r0=Math.floor(r),fx=cc-c0,fy=r-r0;
 return ((E[r0*n+c0]*(1-fx)+E[r0*n+c0+1]*fx)*(1-fy)+(E[(r0+1)*n+c0]*(1-fx)+E[(r0+1)*n+c0+1]*fx)*fy)/10;}
let _detail=null;
function detailTex(THREE){if(_detail)return _detail;const S=256,cv=document.createElement('canvas');cv.width=cv.height=S;const x=cv.getContext('2d');const im=x.createImageData(S,S);
 const r=BB.mulberry(99);const base=new Float32Array(S*S);for(let i=0;i<S*S;i++)base[i]=r();
 const at=(a,b)=>base[((b+S)%S)*S+((a+S)%S)];
 for(let j=0;j<S;j++)for(let i=0;i<S;i++){let v=at(i,j)*.5+(at(i+1,j)+at(i,j+1)+at(i-1,j)+at(i,j-1))*.125;v+=(at(i>>2,j>>2)-.5)*.35+(at(i>>4,j>>4)-.5)*.25;
  const k=(j*S+i)*4;const g=Math.max(0,Math.min(255,128+(v-.5)*110));im.data[k]=g*.97;im.data[k+1]=g;im.data[k+2]=g*.94;im.data[k+3]=255}
 x.putImageData(im,0,0);const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;_detail=t;return t;}
function treeGeo(THREE,nl){const r=BB.mulberry(4242);const lobes=[[0,0,0,.95]];for(let i=0;i<(nl||10);i++){const a=r()*6.283,el=(r()-.35)*1.3,d=.45+r()*.35;lobes.push([Math.cos(a)*d*Math.cos(el),Math.sin(el)*d*.8,Math.sin(a)*d*Math.cos(el),.42+r()*.3])}
 const pos=[],nor=[],col=[];lobes.forEach((l,li)=>{const g=new THREE.IcosahedronGeometry(l[3],1);const p=g.attributes.position,nn=g.attributes.normal;const tint=.82+r()*.3;
  for(let i=0;i<p.count;i++){const k=.88+r()*.2;const X=p.getX(i)*k+l[0],Y=p.getY(i)*k+l[1],Z=p.getZ(i)*k+l[2];pos.push(X,Y,Z);
   let ox=X,oy=Y+.25,oz=Z;const ol=Math.hypot(ox,oy,oz)||1;const bx=nn.getX(i)*.35+ox/ol*.65,by=nn.getY(i)*.35+oy/ol*.65,bz=nn.getZ(i)*.35+oz/ol*.65;const bl=Math.hypot(bx,by,bz)||1;nor.push(bx/bl,by/bl,bz/bl);
   const ao=(.5+.5*Math.max(0,Math.min(1,(Y+1)/1.9)))*tint;col.push(ao*.96,ao,ao*.92);}g.dispose();});
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));return geo;}
function makeUltra(THREE,h,opt){opt=opt||{};const g=h.geo;const res=opt.res||1;const grp=new THREE.Group();const L=g.yb-g.ya;
 const nx=Math.round(g.W/res),ny=Math.round(L/res);const geo=new THREE.PlaneGeometry(g.W,L,nx,ny);geo.rotateX(-Math.PI/2);geo.translate(0,0,-(g.ya+g.yb)/2);
 const C=(window.BB_CTX||{})[h.n];const pos=geo.attributes.position;let mn=1e9;for(let i=0;i<g.elev.length;i++)if(g.elev[i]/10<mn)mn=g.elev[i]/10;const base=mn-3,taper=24/res;
 for(let i=0;i<pos.count;i++){const c=i%(nx+1),r=(i/(nx+1))|0;const x=pos.getX(i),y=-pos.getZ(i);let e=elevC(g,x,y);const ed=Math.min(c,nx-c,r,ny-r);if(ed<taper){let t=ed/taper;t=t*t*(3-2*t);const to=C?ctxE(C,x,y)-1.2:base;e=to+(e-to)*t}pos.setY(i,e)}
 geo.computeVertexNormals();
 const tl=new THREE.TextureLoader();const tex=tl.load((opt.base||'')+'geo/u'+h.n+'.jpg',t=>opt.onload&&opt.onload(t));tex.encoding=THREE.sRGBEncoding;tex.anisotropy=opt.aniso||16;
 const det=detailTex(THREE);const mat=new THREE.MeshStandardMaterial({map:tex,roughness:.93,metalness:0});
 mat.onBeforeCompile=sh=>{sh.uniforms.detailMap={value:det};sh.uniforms.detailRep={value:new THREE.Vector2(g.W/3,L/3)};
  sh.fragmentShader=sh.fragmentShader.replace('#include <map_pars_fragment>','#include <map_pars_fragment>\nuniform sampler2D detailMap;uniform vec2 detailRep;')
   .replace('#include <map_fragment>','#include <map_fragment>\n{vec3 d1=texture2D(detailMap,vUv*detailRep).rgb;vec3 d2=texture2D(detailMap,vUv*detailRep*5.3).rgb;diffuseColor.rgb*=mix(vec3(1.0),d1*2.0,.28)*mix(vec3(1.0),d2*2.0,.18);}');};
 const ground=new THREE.Mesh(geo,mat);ground.receiveShadow=true;grp.add(ground);
 if(C){const cg=new THREE.PlaneGeometry(C.W,C.yb-C.ya,C.gx,C.gy);cg.rotateX(-Math.PI/2);cg.translate(0,0,-(C.ya+C.yb)/2);const cp=cg.attributes.position;
  for(let i=0;i<cp.count;i++){const x=cp.getX(i),y=-cp.getZ(i);const inside=Math.abs(x)<g.W/2-2&&y>g.ya+2&&y<g.yb-2;cp.setY(i,C.elev[i]/10-(inside?4:.6))}cg.computeVertexNormals();
  const ct=tl.load((opt.base||'')+'geo/c'+h.n+'.jpg');ct.encoding=THREE.sRGBEncoding;ct.anisotropy=opt.aniso||16;
  const cm=new THREE.MeshStandardMaterial({map:ct,roughness:.95});cm.onBeforeCompile=sh=>{sh.uniforms.detailMap={value:det};sh.uniforms.detailRep={value:new THREE.Vector2(C.W/4,(C.yb-C.ya)/4)};
   sh.fragmentShader=sh.fragmentShader.replace('#include <map_pars_fragment>','#include <map_pars_fragment>\nuniform sampler2D detailMap;uniform vec2 detailRep;').replace('#include <map_fragment>','#include <map_fragment>\n{vec3 d1=texture2D(detailMap,vUv*detailRep).rgb;diffuseColor.rgb*=mix(vec3(1.0),d1*2.0,.3);}');};
  const cmesh=new THREE.Mesh(cg,cm);cmesh.receiveShadow=true;grp.add(cmesh);
  if(opt.trees!==false&&C.trees.length){const ci=new THREE.InstancedMesh(treeGeo(THREE,4),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9}),C.trees.length);const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=new THREE.Vector3(),S=new THREE.Vector3(),Cc=new THREE.Color(),up=new THREE.Vector3(0,1,0);
   C.trees.forEach((t,i)=>{const e=ctxE(C,t[0],t[1])-.6;const r=t[2]*1.15;Q.setFromAxisAngle(up,i*2.39);V.set(t[0],e+t[3]-r*1.1,-t[1]);S.set(r,r*1.2,r);M.compose(V,Q,S);ci.setMatrixAt(i,M);Cc.set('#'+t[4]);Cc.convertSRGBToLinear();ci.setColorAt(i,Cc)});ci.castShadow=false;grp.add(ci);}
 }
 const ap=new THREE.Mesh(new THREE.PlaneGeometry(5000,5000),new THREE.MeshStandardMaterial({color:0x3a5a2c,roughness:1}));ap.rotation.x=-Math.PI/2;ap.position.set(0,base-(C?30:.05),-(g.ya+g.yb)/2);ap.receiveShadow=true;grp.add(ap);
 if(opt.trees!==false){const L0=h.y[0];const T=g.trees.filter(t=>!((t[1]<18&&Math.abs(t[0])<24)||(t[1]<L0-10&&Math.abs(t[0])<9+t[2])||Math.hypot(t[0],t[1]-L0)<20));
  const im=new THREE.InstancedMesh(treeGeo(THREE),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.88,metalness:0}),T.length);im.castShadow=true;im.receiveShadow=true;
  const tg=new THREE.CylinderGeometry(.22,.38,1,6);tg.translate(0,.5,0);const tm=new THREE.InstancedMesh(tg,new THREE.MeshStandardMaterial({color:0x241a13,roughness:1}),T.length);tm.castShadow=true;
  const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=new THREE.Vector3(),S=new THREE.Vector3(),C=new THREE.Color(),up=new THREE.Vector3(0,1,0);
  T.forEach((t,i)=>{const e=elevC(g,t[0],t[1]);const r=t[2]*1.08,ht=t[3];Q.setFromAxisAngle(up,i*2.39);V.set(t[0],e+ht-r*1.15,-t[1]);S.set(r,r*1.2,r);M.compose(V,Q,S);im.setMatrixAt(i,M);
   C.set('#'+t[4]);C.convertSRGBToLinear();C.multiplyScalar(1.1);im.setColorAt(i,C);V.set(t[0],e-.3,-t[1]);S.set(1.2,Math.max(1,ht-r*1.9),1.2);M.compose(V,Q,S);tm.setMatrixAt(i,M);});
  grp.add(tm);grp.add(im);}
 const pin=BB.pinXY(h,opt.pin||'middle');const pe=elevC(g,pin[0],pin[1]);
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,7,8),new THREE.MeshStandardMaterial({color:0xf4f1ea,roughness:.4}));pole.position.set(pin[0],pe+3.5,-pin[1]);pole.castShadow=true;grp.add(pole);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.5,8,1),new THREE.MeshStandardMaterial({color:opt.flag||0xd6b26a,side:THREE.DoubleSide,roughness:.7}));fl.position.set(pin[0]+1.2,pe+6.25,-pin[1]);fl.castShadow=true;grp.add(fl);grp.userData.flag=fl;
 const cup=new THREE.Mesh(new THREE.CircleGeometry(.6,24),new THREE.MeshBasicMaterial({color:0x111111}));cup.rotation.x=-Math.PI/2;cup.position.set(pin[0],pe+.06,-pin[1]);grp.add(cup);
 grp.userData.pin=pin;grp.userData.geo=true;grp.userData.ground=ground;grp.userData.center=[0,(g.ya+g.yb)/2];grp.userData.size=Math.max(g.W,L);return grp;}
function ridges(THREE){const grp=new THREE.Group();const r=BB.mulberry(1956);
 const lay=[[1500,0x5f7d74,120,0],[2100,0x7c97a0,190,1.3],[2900,0x9fb3bd,260,2.6]];
 lay.forEach(([R,col,amp,ph],k)=>{const seg=220,pos=[],idx=[];const off=[r()*9,r()*9,r()*9];
  for(let i=0;i<=seg;i++){const a=i/seg*Math.PI*2;const n=Math.sin(a*3+off[0])*.45+Math.sin(a*7+off[1])*.3+Math.sin(a*17+off[2])*.15+Math.sin(a*41+ph)*.06;const hgt=amp*(.55+n*.6);
   pos.push(Math.cos(a)*R,-80,Math.sin(a)*R, Math.cos(a)*R,hgt,Math.sin(a)*R);if(i<seg){const b=i*2;idx.push(b,b+1,b+2,b+1,b+3,b+2)}}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);
  const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:col,fog:false,side:THREE.DoubleSide,toneMapped:false}));m.renderOrder=-2+k*-1;grp.add(m);});
 return grp;}
function sky(THREE,sunDir){const geo=new THREE.SphereGeometry(5200,48,24);const mat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,toneMapped:false,
 uniforms:{sun:{value:sunDir.clone().normalize()}},vertexShader:'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 sun;varying vec3 vD;void main(){float h=clamp(vD.y,0.,1.);vec3 top=vec3(.30,.50,.78),hor=vec3(.80,.86,.88);vec3 c=mix(hor,top,pow(h,.55));float s=max(dot(vD,sun),0.);c+=vec3(1.,.86,.62)*(pow(s,600.)*2.5+pow(s,12.)*.18);c=mix(c,vec3(.84,.86,.84),smoothstep(.06,-.04,vD.y));gl_FragColor=vec4(c,1.);}'});
 const m=new THREE.Mesh(geo,mat);m.renderOrder=-10;return m;}
function setup(THREE,R,S,opt){opt=opt||{};R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=opt.exposure||.95;
 R.shadowMap.enabled=opt.shadows!==false;R.shadowMap.type=THREE.PCFSoftShadowMap;R.physicallyCorrectLights=false;
 const sunDir=new THREE.Vector3(-.55,.62,.56).normalize();
 S.fog=new THREE.FogExp2(0xc9d6d8,opt.fog||.0007);S.background=null;
 const skyM=sky(THREE,sunDir);S.add(skyM);const rid=ridges(THREE);S.add(rid);
 const hemi=new THREE.HemisphereLight(0xcfe3ff,0x3c4a2a,.55);S.add(hemi);
 const sun=new THREE.DirectionalLight(0xfff0d8,1.55);sun.castShadow=R.shadowMap.enabled;sun.shadow.mapSize.set(opt.shadowSize||4096,opt.shadowSize||4096);sun.shadow.bias=-.0004;sun.shadow.normalBias=.4;sun.shadow.radius=3;S.add(sun);S.add(sun.target);
 function fit(grp){const c=grp.userData.center||[0,0],sz=(grp.userData.size||500)*.62;sun.target.position.set(c[0],0,-c[1]);sun.position.set(c[0]+sunDir.x*600,sunDir.y*600,-c[1]+sunDir.z*600);
  const cam=sun.shadow.camera;cam.left=-sz;cam.right=sz;cam.top=sz;cam.bottom=-sz;cam.near=10;cam.far=1600;cam.updateProjectionMatrix();rid.position.set(c[0],0,-c[1]);skyM.position.set(c[0],0,-c[1]);}
 return {sun,fit,sunDir};}
/* drone flight path: glide from behind the tee down the line, then bank round the green */
function drone(THREE,h){const g=h.geo,L=h.y[0];const E=(x,y)=>elevC(g,Math.max(-g.W/2+3,Math.min(g.W/2-3,x)),Math.max(g.ya+3,Math.min(g.yb-3,y)));const p3=L<250;
 const sd=h.n===7?1:-1;const ty=Math.max(g.ya+10,-55);const yEnd=p3?L*.38:L*.55;const H=p3?50:60;
 const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};const io=t=>t<.5?2*t*t:1-((-2*t+2)**2)/2;
 function A(f){const a=io(Math.min(1,f/.64));const y=ty+(yEnd-ty)*a;const x=-sd*(8+6*Math.sin(a*Math.PI));const ly=Math.min(L,y+(p3?L*.95:175));
  return {p:[x,E(x,y)+H+4*Math.sin(a*Math.PI),y],l:[0,E(0,ly),ly]}}
 const a1=A(1);const th0=Math.atan2(a1.p[0],a1.p[2]-L);const R0=Math.hypot(a1.p[0],a1.p[2]-L);
 function B(f){const b=io(Math.max(0,Math.min(1,(f-.5)/.5)));const th=th0+sd*b*1.7;const R=R0+(95-R0)*b;const x=Math.sin(th)*R,y=L+Math.cos(th)*R;
  return {p:[x,Math.max(E(x,y),E(0,L))+H*(1-.25*b),y],l:[0,E(0,L)+1,L]}}
 return {at(f){f=Math.max(0,Math.min(1,f));const w=sm(.5,.68,f);const a=A(f),b=B(f);const mix=(u,v)=>u.map((q,i)=>q+(v[i]-q)*w);const p=mix(a.p,b.p),l=mix(a.l,b.l);
  return {pos:new THREE.Vector3(p[0],p[1],-p[2]),look:new THREE.Vector3(l[0],l[1],-l[2])}}};}
BB.ultra={makeUltra,setup,drone,elevC,ridges};
})();
