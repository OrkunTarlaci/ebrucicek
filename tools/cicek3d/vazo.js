// Cam vazo: yan kesiti R(y) olan dönel cam. Piksel piksel hesaplanır (yarı saydam olduğu için motor.js yerine burada).
// Birim = önizleme pikseli. Çerçeve: x 100..220, y 214..334
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lerp=(a,b,t)=>a+(b-a)*t;
export const V={x:100,y:214,w:120,h:120,agiz:224,boyun:245,su:268,taban:327};
const N=[[224,37],[232,29.5],[245,23],[256,27.5],[272,39],[290,44],[308,41],[320,35],[327,31]];
export function R(y){if(y<=N[0][0])return N[0][1];if(y>=327)return 31;let i=0;while(y>N[i+1][0])i++;const p=k=>N[cl(k,0,N.length-1)],a=p(i),b=p(i+1),h=b[0]-a[0],t=(y-a[0])/h,m=(k)=>{const l=p(k-1),r=p(k+1);return (r[1]-l[1])/(r[0]-l[0]||1)},t2=t*t,t3=t2*t;
  return (2*t3-3*t2+1)*a[1]+(t3-2*t2+t)*h*m(i)+(-2*t3+3*t2)*b[1]+(t3-t2)*h*m(i+1)}
// üst üste binen katman: c rengi, a örtme
const ust=(p,c,a)=>{a=cl(a);const A=a+p[3]*(1-a);if(A<=0)return;for(let i=0;i<3;i++)p[i]=(c[i]*a+p[i]*p[3]*(1-a))/A;p[3]=A};
const elips=(x,y,cy,rx,ry)=>Math.hypot(x/rx,(y-cy)/ry),
// elips çizgisi: gerçek uzaklığa göre, her yerde aynı kalınlıkta
cizgi=(x,y,cy,rx,ry,k)=>{const e=Math.max(.05,elips(x,y,cy,rx,ry)),g=Math.hypot(x/rx/rx,(y-cy)/ry/ry)/e;return Math.exp(-Math.pow((e-1)/g/k,2))};
const W=[255,255,255],KEN=[112,146,148],SU=[176,212,216],KOYU=[82,116,120];
function arka(x,y,p){const r=R(y),n=Math.abs(x)/r;
  const ag=elips(x,y,V.agiz,37,5.2),sr=R(V.su)-1.6,su=elips(x,y,V.su,sr,5);
  if(ag<1)ust(p,[222,234,234],.30);
  if(y>V.agiz&&y<V.taban&&n<1)ust(p,[228,238,238],.26);
  if(y>V.su&&y<V.taban&&n<.96||su<1)ust(p,SU,.30);
  if(su<1)ust(p,[236,247,248],.42+.25*ss(.2,-1,(y-V.su)/5));
  if(y<=V.agiz)ust(p,KEN,.55*cizgi(x,y,V.agiz,37,5.2,.8))}
function on(x,y,p){
  const tb=elips(x,y,V.taban,31,4.6),ic=y<=V.taban||tb<1,r=R(y),n=x/r,an=Math.abs(n);
  if(y>=V.agiz-1&&ic&&an<1){
    const nz=Math.sqrt(1-n*n),f=Math.pow(1-nz,2.4),sl=(R(y+.5)-R(y-.5)),d=(1-an)*r;
    ust(p,[206,224,224],.05+.20*f);
    // kalın cam kenarı: koyu dış çizgi, içinde parlak kırılma
    ust(p,KEN,.62*Math.exp(-Math.pow((d-1)/1.5,2)));ust(p,W,.55*Math.exp(-Math.pow((d-4)/1.3,2)));ust(p,KEN,.22*Math.exp(-Math.pow((d-7)/2.2,2)));
    if(y>V.su){const q=ss(V.su,V.su+4,y);ust(p,SU,.13*q);ust(p,KOYU,.20*q*ss(.72,.98,an)*ss(V.taban,V.su,y))}
    // pencere yansımaları: gövdeyi izleyen yumuşak ışıklar
    const g=ss(V.boyun+10,V.boyun+22,y)*(1-ss(303,316,y)),pn=ss(-.80,-.74,n)*(1-ss(-.55,-.46,n));
    const kay=Math.abs(y-(284+n*4))<.7?.45:1;
    ust(p,W,.74*pn*g*kay*(1-.35*ss(262,312,y)));ust(p,W,.36*ss(.60,.66,n)*(1-ss(.76,.82,n))*g);
    ust(p,W,.50*ss(-.74,-.62,n)*(1-ss(-.50,-.36,n))*ss(V.agiz+2,V.agiz+6,y)*(1-ss(V.boyun-6,V.boyun+2,y)));
    ust(p,W,.22*cl(-sl)*Math.exp(-Math.pow((n+.1)/.5,2)));
    // kalın taban
    const t=ss(315,321,y+Math.sqrt(1-n*n)*-3);ust(p,[196,220,220],.42*t);ust(p,KOYU,.34*Math.exp(-Math.pow((y-317-3.2*nz)/1.0,2)));ust(p,W,.75*Math.exp(-Math.pow((y-319.6-3.2*nz)/1.0,2))*ss(1,.4,an));
    ust(p,W,.55*Math.exp(-Math.pow((x+9)/8,2)-Math.pow((y-325)/2,2)))}
  if(y>V.taban-1)ust(p,KEN,.7*cizgi(x,y,V.taban,31,4.6,.8));
  // su yüzeyi ve ağız halkası (öndeki yarı)
  const sr=R(V.su)-1.6,su=elips(x,y,V.su,sr,5);if(y>V.su&&an<.97){ust(p,W,.75*cizgi(x,y,V.su,sr,5,.6));ust(p,KOYU,su>1?.22*cizgi(x,y,V.su,sr,5,1.3):0)}
  const ag=elips(x,y,V.agiz,37,5.2);if(y>=V.agiz-.5){ust(p,KEN,.55*cizgi(x,y,V.agiz,37,5.2,1.2));ust(p,W,.95*cizgi(x,y,V.agiz,37,5.2,.55)*(.45+.55*Math.exp(-Math.pow((x+14)/16,2))))}}
export function vazo(kat,o=5){const w=V.w*o,h=V.h*o,I=new ImageData(w,h),f=kat==='on'?on:arka,A=2;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){let s=[0,0,0,0];for(let a=0;a<A;a++)for(let b=0;b<A;b++){const p=[0,0,0,0];f(V.x+(i+(a+.5)/A)/o-160,V.y+(j+(b+.5)/A)/o,p);s[0]+=p[0]*p[3];s[1]+=p[1]*p[3];s[2]+=p[2]*p[3];s[3]+=p[3]}
    const k=(j*w+i)*4;if(s[3]>0){for(let c=0;c<3;c++)I.data[k+c]=s[c]/s[3];I.data[k+3]=255*s[3]/(A*A)}}
  return I}
