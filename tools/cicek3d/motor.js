// Stüdyo: tek mesh, çok sayıda yumuşak ışık örneği, yarı saydam yaprak
import * as T from './three.js';
export const lerp=(a,b,t)=>a+(b-a)*t, cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
export const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const lin=h=>{const c=new T.Color(h);return [c.r,c.g,c.b]};
export const mix=(a,b,t)=>'#'+new T.Color(a).convertLinearToSRGB().lerp(new T.Color(b).convertLinearToSRGB(),t).convertSRGBToLinear().getHexString();
export const sat=(h,s,l=0)=>{const c=new T.Color(h),o={};c.getHSL(o);c.setHSL(o.h,cl(o.s*s),cl(o.l+l));return '#'+c.getHexString()};
export class G{
  constructor(){this.p=[];this.n=[];this.uv=[];this.a=[];this.b=[];this.q=[];this.s=[];this.i=[]}
  // fn(u[-1,1],v[0,1]) -> [x,y,z]; mat:{a,b,vein,spot,trans,gloss,fuzz}
  grid(nu,nv,fn,mat,M){
    const base=this.p.length/3,P=[],A=lin(mat.a),B=lin(mat.b||mat.a),sd=mat.seed??base*.013;
    const v3=new T.Vector3();
    for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu*2-1,v=mat.uc?1-Math.pow(1-j/nv,1.7):j/nv;const r=fn(u,v);v3.set(r[0],r[1],r[2]);if(M)v3.applyMatrix4(M);P.push([v3.x,v3.y,v3.z]);
      this.p.push(v3.x,v3.y,v3.z);this.uv.push(u,v);this.a.push(...A);this.b.push(...B);this.q.push(mat.vein??.5,mat.spot??0,mat.trans??.5,mat.gloss??.25);this.s.push(sd%97,mat.fuzz??0)}
    const at=(i,j)=>P[j*(nu+1)+i];
    for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const l=at(Math.max(0,i-1),j),r=at(Math.min(nu,i+1),j),d=at(i,Math.max(0,j-1)),t=at(i,Math.min(nv,j+1));
      const ax=r[0]-l[0],ay=r[1]-l[1],az=r[2]-l[2],bx=t[0]-d[0],by=t[1]-d[1],bz=t[2]-d[2];
      let x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx,m=Math.hypot(x,y,z);if(m<1e-12){x=0;y=1;z=0;m=1;if(M){v3.set(0,1,0).transformDirection(M);x=v3.x;y=v3.y;z=v3.z}}
      this.n.push(x/m,y/m,z/m)}
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=base+j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;this.i.push(a,b,d,a,d,c)}
  }
  // serbest yaprak: tabandan dışa uzanan, kıvrılan, çukurlaşan
  petal(o,M){
    const N=o.nv||18,len=o.len,r0=o.r0||0,y0=o.y0||0,C=[];let r=r0,y=y0;const S=60;
    const th=v=>(o.open||0)+(o.curve||0)*v+(o.tip||0)*Math.pow(v,o.tipP||4)+(o.th?o.th(v):0);
    for(let k=0;k<=S;k++){const v=k/S,t=th(v);C.push([r,y,t]);r+=Math.sin(t)*len/S;y+=Math.cos(t)*len/S}
    const cy=Math.cos(o.yaw||0),sy=Math.sin(o.yaw||0),cup=o.cup||.001,sd=o.seed||0;
    const prof=o.prof||(v=>Math.sin(Math.PI*Math.pow(v,.75))**.7);
    this.grid(o.nu||8,N,(u,v)=>{
      const e=o.edge?o.edge(u):1,vv=cl(v*e)*S,k=Math.min(S-1,Math.floor(vv)),f=vv-k,a=C[k],b=C[k+1];
      const R=lerp(a[0],b[0],f),Y=lerp(a[1],b[1],f),t=lerp(a[2],b[2],f);
      const w=o.wid*prof(v),lat=w*Math.sin(u*cup)/cup;
      let h=w*(1-Math.cos(u*cup))/cup+(o.fold||0)*w*Math.abs(u);
      if(o.ruf)h+=o.ruf*Math.min(1,w/o.wid*1.3)*Math.pow(Math.abs(v),o.rufP||2)*(Math.sin(u*(o.rf||5)+sd*9+v*2)*.7+Math.sin(u*(o.rf||5)*1.9+sd*17)*.35);
      if(o.twist)h+=lat*Math.sin(o.twist*v);
      const x=R-Math.cos(t)*h,yy=Y+Math.sin(t)*h;
      return [x*cy-lat*sy,yy,x*sy+lat*cy]},{seed:sd*31+1,uc:1,...o.mat},M)}
  // saran yaprak (gül/lale): dönel yüzey parçası
  wrap(o,M){
    const S=70,C=[];let r=o.r0||.01,y=o.y0||0;
    for(let k=0;k<=S;k++){const v=k/S,t=o.th(v);C.push([r,y]);r=Math.max(.004,r+Math.sin(t)*o.len/S);y+=Math.cos(t)*o.len/S}
    const sd=o.seed||0;
    this.grid(o.nu||18,o.nv||22,(u,v)=>{
      const e=1-(o.point||0)-(o.round??.2)*Math.pow(Math.abs(u),o.rp||2.6)+(o.point||0)*Math.exp(-u*u*9)-(o.notch||0)*Math.max(0,Math.sin(u*7+sd*5))*.5;
      const vv=cl(v*e)*S,k=Math.min(S-1,Math.floor(vv)),f=vv-k;
      let R=lerp(C[k][0],C[k+1][0],f)+(o.spiral||0)*u*ss(0,.4,v),Y=lerp(C[k][1],C[k+1][1],f);
      const rr=(o.ruf||0)*v*v*v*(Math.sin(u*(o.rf||4)+sd*13)+.5*Math.sin(u*(o.rf||4)*2.3+sd*5));R+=rr;Y+=rr*.5;
      R=Math.max(.004,R);const az=(o.yaw||0)+u*o.half*(o.hp?o.hp(v):1);
      return [R*Math.cos(az),Y,R*Math.sin(az)]},{seed:sd*31+1,...o.mat},M)}
  tube(pts,rad,mat,M,seg=9,n=20){
    const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),F=c.computeFrenetFrames(n,false);
    this.grid(seg,n,(u,v)=>{const j=Math.round(v*n),p=c.getPoint(v),a=u*Math.PI,R=typeof rad==='function'?rad(v):rad;
      const N=F.normals[j],B=F.binormals[j],x=-Math.cos(a)*R,y=Math.sin(a)*R;return [p.x+N.x*x+B.x*y,p.y+N.y*x+B.y*y,p.z+N.z*x+B.z*y]},{vein:.15,trans:.1,gloss:.35,...mat},M);return c}
  ball(c,r,mat,M,nu=10,nv=8,sq=1,disp){
    this.grid(nu,nv,(u,v)=>{const a=u*Math.PI,b=v*Math.PI,x=-Math.sin(b)*Math.cos(a),y=Math.cos(b),z=Math.sin(b)*Math.sin(a),k=r*(disp?disp(x,y,z):1);return [c[0]+x*k,c[1]+y*k*sq,c[2]+z*k]},{vein:0,trans:.15,...mat},M)}
}
export const mat4=(pos,rx=0,ry=0,rz=0,s=1)=>new T.Matrix4().compose(new T.Vector3(...pos),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'XYZ')),new T.Vector3(s,s,s));
export const alongM=(pos,dir,s=1,spin=0)=>{const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(...dir).normalize());q.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),spin));return new T.Matrix4().compose(new T.Vector3(...pos),q,new T.Vector3(s,s,s))};
export const mul=(a,b)=>a.clone().multiply(b);

const VS=`attribute vec3 aA,aB;attribute vec4 aQ;attribute vec2 aS;varying vec3 vP,vN,vA,vB;varying vec4 vQ;varying vec2 vU,vS;
void main(){vP=position;vN=normal;vA=aA;vB=aB;vQ=aQ;vS=aS;vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
const FS=`precision highp float;varying vec3 vP,vN,vA,vB;varying vec4 vQ;varying vec2 vU,vS;
uniform vec3 uL,uC,uEye;uniform float uAmb;uniform sampler2D uSh;uniform mat4 uSM;uniform vec2 uJ;
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y);float b=mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y);return mix(a,b,f.z);}
float sh(vec3 p,float bias){vec4 q=uSM*vec4(p,1.);vec3 c=q.xyz*.5+.5;c.xy+=uJ;float d=texture2D(uSh,c.xy).r;return c.z-bias>d?0.:1.;}
float vein(vec2 u,float s){float fan=u.x*(1.+.5*(1.-u.y));float w=fan*17.+(no(vec2(fan*5.+s,u.y*4.))-.5)*1.6;float l=abs(fract(w)-.5)*2.;float a=smoothstep(.62,1.,l);float w2=fan*41.+(no(vec2(fan*9.+s,u.y*9.))-.5)*1.4;a+=.45*smoothstep(.55,1.,abs(fract(w2)-.5)*2.);return a;}
void main(){
 vec3 N=normalize(vN);vec3 V=normalize(uEye-vP);
 float g=smoothstep(0.,1.,vU.y);vec3 al=mix(vA,vB,g);
 float vn=vein(vU,vS.x);float fade=smoothstep(0.,.25,vU.y)*(1.-smoothstep(.86,1.,vU.y)*.6);
 al*=1.-vQ.x*.26*vn*fade;al*=.95+.1*no(vU*vec2(6.,5.)+vS.x);al*=.97+.06*no(vU*vec2(40.,34.)+vS.x);
 if(vQ.y>0.){vec2 c=vU*vec2(5.,13.)+vS.x;vec2 i=floor(c),f=fract(c)-.5;f-=(vec2(h1(i),h1(i+7.))-.5)*.5;float r=.16+.14*h1(i+3.);float s=1.-smoothstep(r*.6,r,length(f*vec2(1.6,vQ.y>1.5?.55:1.)));s*=smoothstep(.12,.25,vU.y)*(1.-smoothstep(.5,.74,vU.y))*(1.-smoothstep(.5,.85,abs(vU.x)));al=mix(al,al*vec3(.42,.10,.14),s*.85);}
 // damar ve kadife kabartısı
 float e=.004;float b0=vn;vec3 dx=dFdx(vP),dy=dFdy(vP);float bx=dFdx(b0),by=dFdy(b0);vec3 r1=cross(dy,N),r2=cross(N,dx);float det=dot(dx,r1);
 vec3 gr=sign(det)*(bx*r1+by*r2);N=normalize(abs(det)*N+gr*vQ.x*.0026);
 if(vS.y>0.){vec3 q=vP*26.;vec3 gn=vec3(n3(q+vec3(.6,0,0))-n3(q-vec3(.6,0,0)),n3(q+vec3(0,.6,0))-n3(q-vec3(0,.6,0)),n3(q+vec3(0,0,.6))-n3(q-vec3(0,0,.6)));N=normalize(N-gn*vS.y);al*=.9+.16*n3(q*1.7);}
 if(dot(N,V)<0.)N=-N;
 float nl=dot(N,uL);vec3 c;
 float mx=max(max(al.r,al.g),al.b)+.001;vec3 sat=mx*pow(al/mx,vec3(1.95));float gri=1.-smoothstep(.03,.16,1.-min(min(al.r,al.g),al.b)/mx);sat*=mix(vec3(1.),vec3(1.03,1.,.95),gri);
 if(nl>0.){float s=sh(vP+N*.022+uL*.006,.005);vec3 bounce=mix(al,sat,.75)*(.32+.42*vQ.z)*mix(1.,1.28,smoothstep(.35,.85,min(min(al.r,al.g),al.b)/mx))+.015;c=al*nl*mix(bounce,vec3(1.),s);
   vec3 H=normalize(uL+V);float nh=max(dot(N,H),0.);c+=s*nl*vQ.w*(pow(nh,26.)*.55+pow(nh,7.)*.12);
   float fr=pow(1.-max(dot(N,V),0.),3.);c+=s*nl*fr*al*.35;
 }else{float s=sh(vP+uL*.045,.004);c=mix(al,sat*1.3,.7)*(-nl)*vQ.z*mix(.34,1.15,s);}
 gl_FragColor=vec4(c*uC,1.);}`;
export class Stüdyo{
  constructor(sz){this.sz=sz;const r=this.r=new T.WebGLRenderer({antialias:false,alpha:true,preserveDrawingBuffer:true});r.setSize(sz,sz,false);r.autoClear=false;r.outputColorSpace=T.LinearSRGBColorSpace;
    const o={minFilter:T.NearestFilter,magFilter:T.NearestFilter,type:T.FloatType,format:T.RGBAFormat};
    this.shT=new T.WebGLRenderTarget(1400,1400,o);this.bT=new T.WebGLRenderTarget(sz,sz,{...o,type:T.HalfFloatType});this.aT=new T.WebGLRenderTarget(sz,sz,{...o,depthBuffer:false});
    this.cam=new T.PerspectiveCamera(20,1,.1,50);this.lc=new T.OrthographicCamera(-1,1,1,-1,.1,20);
    this.m=new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,side:T.DoubleSide,uniforms:{uL:{value:new T.Vector3},uC:{value:new T.Vector3},uEye:{value:new T.Vector3},uAmb:{value:0},uSh:{value:this.shT.texture},uSM:{value:new T.Matrix4},uJ:{value:new T.Vector2}}});
    this.d=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:`void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;void main(){gl_FragColor=vec4(gl_FragCoord.z);}`});
    this.sc=new T.Scene;this.mesh=new T.Mesh(new T.BufferGeometry,this.m);this.mesh.frustumCulled=false;this.sc.add(this.mesh);
    const q=new T.PlaneGeometry(2,2);this.qc=new T.OrthographicCamera(-1,1,1,-1,0,1);
    this.add=new T.Mesh(q,new T.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendEquation:T.AddEquation,uniforms:{t:{value:this.bT.texture}},vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 u;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,u);}`}));
    this.qs=new T.Scene;this.qs.add(this.add);
    this.L=[]}
  işıklar(n,on){const L=[],V=(x,y,z)=>new T.Vector3(x,y,z).normalize();
    const cone=(d,sp,k,c)=>{const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),d);for(let i=0;i<k;i++){const r=Math.sqrt((i+.5)/k)*sp,a=i*2.399963;L.push({d:new T.Vector3(Math.cos(a)*Math.sin(r),Math.sin(a)*Math.sin(r),Math.cos(r)).applyQuaternion(q),c:c.map(x=>x/k)})}};
    const nk=Math.round(n*.36),nr=Math.round(n*.14),nd=n-nk-nr;
    if(on)cone(V(-.35,.12,1),.38,nk,[1.45,1.41,1.36]);else cone(V(-.55,.95,.75),.30,nk,[2.05,1.96,1.82]);cone(V(.75,.55,-.75),.28,nr,[1.05,.98,.86]);
    for(let i=0;i<nd;i++){const y=1-(i+.5)/nd*1.45,a=i*2.399963,r=Math.sqrt(Math.max(0,1-y*y));const up=y>0?1:.55;L.push({d:new T.Vector3(r*Math.cos(a),y,r*Math.sin(a)),c:[1.86,1.80,1.78].map(x=>x*up*(1+.35*r*Math.sin(a))/nd)})}
    return L}
  çek(g,n,view){
    const B=new T.BufferGeometry,f=(a,k)=>new T.Float32BufferAttribute(a,k);B.setAttribute('position',f(g.p,3));B.setAttribute('normal',f(g.n,3));B.setAttribute('uv',f(g.uv,2));B.setAttribute('aA',f(g.a,3));B.setAttribute('aB',f(g.b,3));B.setAttribute('aQ',f(g.q,4));B.setAttribute('aS',f(g.s,2));B.setIndex(g.i);
    this.mesh.geometry.dispose();this.mesh.geometry=B;B.computeBoundingSphere();const bs=B.boundingSphere;
    const {r,cam,lc}=this,el=view.el??.32,D=9;cam.fov=2*Math.atan(view.half/D)*180/Math.PI;const tg=new T.Vector3(...view.at);
    cam.position.set(tg.x,tg.y+Math.sin(el)*D,tg.z+Math.cos(el)*D);cam.lookAt(tg);cam.updateMatrixWorld();this.m.uniforms.uEye.value.copy(cam.position);
    r.setRenderTarget(this.aT);r.setClearColor(0,0);r.clear();const L=this.işıklar(n,view.onIsik);
    L.forEach((l,i)=>{const R=bs.radius*1.02;lc.left=lc.bottom=-R;lc.right=lc.top=R;lc.near=.1;lc.far=R*2+1;lc.position.copy(bs.center).addScaledVector(l.d,R+.5);lc.up.set(Math.abs(l.d.y)>.9?1:0,Math.abs(l.d.y)>.9?0:1,0);lc.lookAt(bs.center);lc.updateProjectionMatrix();lc.updateMatrixWorld();
      this.mesh.material=this.d;r.setRenderTarget(this.shT);r.setClearColor(0xffffff,1);r.clear();r.render(this.sc,lc);
      this.mesh.material=this.m;const u=this.m.uniforms;u.uL.value.copy(l.d);u.uC.value.set(...l.c);u.uSM.value.multiplyMatrices(lc.projectionMatrix,lc.matrixWorldInverse);u.uJ.value.set((rnd(i*3)-.5)/420,(rnd(i*3+1)-.5)/420);
      cam.setViewOffset(this.sz,this.sz,((i+.5)*.754877666%1)-.5,((i+.5)*.569840296%1)-.5,this.sz,this.sz);cam.updateProjectionMatrix();
      r.setRenderTarget(this.bT);r.setClearColor(0,0);r.clear();r.render(this.sc,cam);
      r.setRenderTarget(this.aT);r.render(this.qs,this.qc)});
    const sz=this.sz,F=new Float32Array(sz*sz*4);r.readRenderTargetPixels(this.aT,0,0,sz,sz,F);r.setRenderTarget(null);
    const I=new ImageData(sz,sz),d=I.data,N=L.length;
    // yumuşak film eğrisi; renk tonunu korur
    for(let y=0;y<sz;y++)for(let x=0;x<sz;x++){const s=((sz-1-y)*sz+x)*4,o=(y*sz+x)*4,a=F[s+3]/N;if(a<=.002)continue;
      let c=[F[s]/a,F[s+1]/a,F[s+2]/a].map(v=>v*(view.exp??.56));const m=Math.max(...c,1e-5),k=m<.6?m:.6+.4*(1-Math.exp(-(m-.6)/.4));c=c.map(v=>v*k/m);const Y=.3*c[0]+.59*c[1]+.11*c[2];c=c.map(v=>Math.max(0,Y+(v-Y)*1.06));
      for(let j=0;j<3;j++){const v=cl(c[j]);d[o+j]=255*(v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055)}d[o+3]=255*cl(a)}
    return I}
}
