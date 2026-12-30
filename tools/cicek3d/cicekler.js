import * as T from './three.js';
import {G,lerp,cl,ss,rnd,mix,sat,mat4,alongM,mul} from './motor.js';
const PI=Math.PI,GA=2.399963;
const YES={a:'#497A3C',b:'#7FAE5B',vein:.9,trans:.45,gloss:.35},YESK={a:'#4C7A3C',b:'#87AE63',vein:.5,trans:.4,gloss:.3},SAP={a:'#5E8B45',b:'#6F9C52'};
const oval=(p=.8,q=.75)=>v=>Math.pow(Math.sin(PI*Math.pow(cl(v,.0001,.9999),p)),q);
const kasik=(tb=.25,round=.28)=>v=>lerp(tb,1,ss(0,.62,v))*Math.sqrt(cl(1-Math.pow(cl((v-(1-round))/round),2.2),.0004,1));
const beyaz=c=>{const k=new T.Color(c);return Math.min(k.r,k.g,k.b)>.82};
// çanak yaprakları
function canak(g,M,n,len,wid,open,s,o=1,R=0){for(let i=0;i<n;i++)g.petal({len:len*s,wid:wid*s*(R?lerp(1.9,1,ss(0,.6,o)):1),r0:.03*s,y0:(R?-.13:-.06)*s,open,th:R?(v=>(1-ss(0,.7,o))*(1.30*(1-ss(.26,.66,v))-.34*ss(.4,1,v))):null,curve:.2,cup:.8,yaw:i*2*PI/n+.3,seed:i,prof:v=>Math.pow(1-v,.7)*(.6+.8*v)+.02,mat:YESK,nu:5,nv:9},M)}

/* ---------- GÜL ---------- */
function gul(g,M,o,c){
  const n=33,w=beyaz(c.color),deep=w?mix(c.center,'#E6D3A0',.5):c.center,uc=c.color;
  for(let i=0;i<n;i++){const q=i/(n-1),oi=o*ss(-.2,.7,q*.7+o*.45),dis=ss(.42,1,q),j=rnd(i),j2=rnd(i+40);
    const thm=lerp(-.30,lerp(-.16,.34,Math.pow(q,1.5))+(j-.5)*.10,oi),curl=lerp(.05,lerp(.55,1.75,dis)*(.85+.3*j2),oi);
    g.wrap({len:lerp(.70,1.12,Math.pow(q,.75))*(1+.05*(j-.5)),y0:-.02-.07*q*q,yaw:i*GA+(j-.5)*.3,half:lerp(1.9,.98,Math.pow(q,.6))*(1+.10*(j2-.5)),spiral:lerp(.035,.075,q)*(j>.5?1:.7),
      th:v=>lerp(1.40,thm,ss(0,lerp(.10,.60,Math.pow(q,.85)),v))+curl*ss(lerp(.84,.60,dis),1.04,v),
      round:lerp(.10,.30,q),rp:2.3,point:lerp(0,.05,dis)*oi,ruf:lerp(.004,.022,q)*oi,rf:1.6+1.2*j,seed:i,nu:30,nv:34,
      mat:{a:mix(deep,uc,.05+.25*q),b:mix(uc,deep,lerp(.55,0,ss(0,.6,q))),vein:.20,trans:.72,gloss:.09}},M)}
  canak(g,M,5,lerp(.92,.62,ss(.3,1,o)),.15,lerp(.16,1.85,ss(.1,1,o)),1,o,1)}

/* ---------- ŞAKAYIK ---------- */
function sakayik(g,M,o,c){const n=68;
  for(let i=0;i<n;i++){const q=i/(n-1),dis=ss(.66,.84,q),oi=o*ss(-.2,.7,q*.6+o*.45),j=rnd(i),j2=rnd(i+70);
    const thm=lerp(-.36,lerp(-.10,.50,Math.pow(q,1.5)),oi),len=lerp(.66,1.10,Math.pow(q,.7))*(.95+.10*j);
    g.wrap({len,y0:-.06*q,yaw:i*GA+j*.4,half:lerp(.80,1.02,dis)*(.9+.2*rnd(i+4)),spiral:(rnd(i+8)-.5)*.09,
      th:v=>lerp(1.42,thm,ss(0,lerp(.22,.74,Math.pow(q,.8)),v))+oi*lerp(lerp(-.55,-.2,q),-.40,dis)*ss(.5,1,v)+(j2-.5)*.22*oi,
      round:.26,rp:2.2,notch:lerp(.07,.03,dis),ruf:lerp(.040,.022,dis)*(.3+.7*o),rf:2.4+1.6*rnd(i+2),seed:i,nu:26,nv:26,
      mat:{a:mix(c.center,'#E88FA2',.35),b:mix(c.color,c.center,lerp(.55,.0,ss(.1,.85,q))*rnd(i+31)),vein:.22,trans:.78,gloss:.07}},M)}
  canak(g,M,5,lerp(.82,.56,ss(.3,1,o)),.2,lerp(.22,1.75,ss(.1,1,o)),1,o,1)}

/* ---------- LALE ---------- */
function lale(g,M,o,c){const w=beyaz(c.color);
  for(let k=1;k>=0;k--)for(let i=0;i<3;i++){const y=i*2*PI/3+k*PI/3+.32,oi=o;
    g.wrap({len:1.42+.05*k,r0:.02,y0:-.5,yaw:y,half:lerp(1.12,.98,oi)+.04*k,spiral:k?.02:0,
      th:v=>lerp(1.5,lerp(-.22,.02+.05*(1-k),oi),ss(0,.52,v))-lerp(.34,.12,oi)*ss(.4,.85,v)+oi*.42*ss(.80,1,v),
      round:.36,rp:1.75,point:.05,hp:v=>1-.12*ss(.5,1,v),ruf:.018*oi,rf:3,seed:i+k*3,nu:26,nv:34,
      mat:{a:w?'#E9EBC8':mix(c.center,'#E9C75A',c.color.toUpperCase()==='#FFD166'?0:.22),b:mix(c.color,c.center,.12*k),vein:.26,trans:.6,gloss:.40}},M)}
  // içteki erkek organlar
  for(let i=0;i<6;i++)g.tube([[.05*Math.cos(i),-.45,.05*Math.sin(i)],[.13*Math.cos(i*1.05),-.05,.13*Math.sin(i*1.05)]],v=>v>.6?.032:.014,{a:'#5B4A3A'},M,6,8)}

/* ---------- PAPATYA AİLESİ ---------- */
function gobek(g,M,R,h,n,col,sz,dome=1,kapali=0){ // fibonacci dizili minik çiçekçikler
  g.ball([0,0,0],R*.97,{a:col[0],vein:0},mul(M,new T.Matrix4().makeScale(1,h/R,1)),18,12);
  for(let i=0;i<n;i++){const q=Math.sqrt((i+.5)/n),a=i*GA,r=q*R,y=h*Math.sqrt(Math.max(0,1-q*q*.96))*dome;const cc=typeof col[2]==='function'?col[2](q,i):[mix(col[0],col[1],q),mix(col[0],col[1],Math.min(1,q+.3))];
    const s=sz*(.8+.35*q);const N=[Math.cos(a)*q*.9,1,Math.sin(a)*q*.9];g.ball([0,0,0],s,{a:cc[0],b:cc[1],vein:0,trans:.3,gloss:.2},mul(M,alongM([Math.cos(a)*r,y,Math.sin(a)*r],N)),6,5,1.7)}}
function halka(g,M,o,k){ // k:{n,len,wid,open,y,r,mat,...}
  for(let i=0;i<k.n;i++){const j=rnd(i+k.sd),j2=rnd(i*3+k.sd+7),d=cl(o*1.25-.25*rnd(i*7+k.sd));
    g.petal({len:k.len*(.93+.12*j)*lerp(.62,1,d),wid:k.wid*(.92+.16*j2),r0:k.r*lerp(k.kr||.62,1,ss(0,.6,d)),y0:k.y,open:lerp(k.kap??.62,k.open+(j-.5)*.16,d),curve:lerp(k.kc??-1.7,k.curve??.12,d)+(j2-.5)*.12,tip:(k.tip??.25)*d,cup:k.cup??.7,yaw:(i+(k.of||0))*2*PI/k.n+(j2-.5)*.09,
      seed:i+k.sd,prof:k.prof||kasik(.45,.2),ruf:(k.ruf??.01),rf:3,edge:k.edge,mat:k.mat(i,j),nu:k.nu||7,nv:k.nv||16},M)}}
function papatya(g,M,o,c){const w=beyaz(c.color);
  const m=(i,j)=>({a:w?'#F4DCE3':mix(c.color,c.center,.3),b:w?(j>.6?'#FFF3F6':'#FFFFFF'):c.color,vein:.5,trans:.6,gloss:.1});
  const e=null;
  halka(g,M,o,{n:21,len:.74,wid:.115,open:1.42,y:-.05,r:.22,mat:m,sd:1,edge:e});halka(g,M,o,{n:21,len:.70,wid:.11,open:1.27,y:-.01,r:.20,mat:m,sd:40,of:.5,edge:e});
  gobek(g,M,.285*lerp(.5,1,o),.16,210,['#D98E1F','#F7C948',(q)=>[mix('#B9B34A',mix(c.center,'#E79A1F',.35),ss(.0,.5,q)),mix('#D9CC5A','#FFD65C',ss(.1,.6,q))]],.021);
  for(let i=0;i<13;i++)g.petal({len:.40,wid:.075,r0:lerp(.13,.05,o),y0:-.09,open:lerp(.75,1.5,o),curve:lerp(-1.9,.2,ss(0,.7,o)),yaw:i*2*PI/13+.2,seed:i,cup:.8,prof:v=>Math.pow(1-v,.7)*(.6+.8*v)+.02,mat:YESK,nu:5,nv:9},M)}
function gerbera(g,M,o,c){const p=c.color;
  const m=t=>(i,j)=>({a:mix(p,sat(p,1.1,-.16),.75),b:mix(mix(p,sat(p,1.05,-.05),t),'#FFFFFF',.05*j),vein:.75,trans:.5,gloss:.12});
  halka(g,M,o,{n:30,len:.80,wid:.098,open:1.50,y:-.07,r:.18,mat:m(.35),sd:3,prof:kasik(.5,.16),tip:.35,cup:.9});
  halka(g,M,o,{n:28,len:.70,wid:.092,open:1.33,y:-.02,r:.18,mat:m(.1),sd:90,of:.5,prof:kasik(.5,.16),tip:.3,cup:.9});
  halka(g,M,o,{n:30,len:.34,wid:.045,open:1.10,y:.03,r:.17,mat:m(.0),sd:140,prof:kasik(.5,.25),nv:9,nu:5});
  halka(g,M,o,{n:42,len:.17,wid:.02,open:.75,y:.05,r:.17,mat:()=>({a:mix(p,c.center,.35),b:mix(p,'#FFF1D8',.45),vein:.1,trans:.5}),sd:200,nv:6,nu:4});
  gobek(g,M,.2*lerp(.55,1,o),.10,150,[c.center,c.center,(q)=>q>.72?[mix(c.center,'#E9C27A',.55),'#F3DCA0']:[c.center,mix(c.center,'#A9744F',.5)]],.019);
  for(let i=0;i<13;i++)g.petal({len:.40,wid:.075,r0:lerp(.13,.05,o),y0:-.09,open:lerp(.75,1.5,o),curve:lerp(-1.9,.2,ss(0,.7,o)),yaw:i*2*PI/13+.2,seed:i,cup:.8,prof:v=>Math.pow(1-v,.7)*(.6+.8*v)+.02,mat:YESK,nu:5,nv:9},M)}
function aycicegi(g,M,o,c){const p='#F8B51C',m=t=>(i,j)=>({a:mix('#D9780F',c.color,.12),b:mix(mix(p,c.color,.25),'#FFD84A',.55*j+t),vein:.85,trans:.55,gloss:.12});
  const pr=v=>Math.pow(Math.sin(PI*Math.pow(cl(v,.001,.999),.72)),.8)*(1-.12*v)+.05*(1-v);
  halka(g,M,o,{n:20,len:.68,wid:.135,kap:.75,kc:-2.6,kr:.72,open:1.46,y:-.06,r:.42,mat:m(0),sd:5,prof:pr,tip:.3,curve:.05,cup:.8,ruf:.02});
  halka(g,M,o,{n:20,len:.62,wid:.13,kap:.62,kc:-2.6,kr:.72,open:1.24,y:-.02,r:.41,mat:m(.2),sd:60,of:.5,prof:pr,tip:.35,curve:.05,cup:.8,ruf:.02});
  gobek(g,M,.455*lerp(.62,1,o),.13,520,['#3A2113','#6B4423',(q,i)=>q<.36?[mix('#6E7A35','#5A4A22',q*2.4),mix('#8C9A48','#7A5A28',q*2)]:q<.74?['#2E190E','#5B3720']:['#7A4516',i%3?'#D9962B':'#A8641C']],.024);
  for(let i=0;i<16;i++)g.petal({len:.52,wid:.14,r0:lerp(.27,.3,o),y0:-.1,open:lerp(1.0,1.75,o),curve:lerp(-2.7,.1,ss(0,.7,o)),yaw:i*2*PI/16,seed:i,prof:v=>Math.pow(1-v,.8)*(.7+.6*v),mat:YESK,nu:5,nv:8},M)}

/* ---------- LİLYUM / ALSTROEMERYA ---------- */
function zambak(g,M,o,c,k={}){const w=beyaz(c.color),al=k.al;
  const pr=wd=>v=>Math.pow(Math.sin(PI*Math.pow(cl(v,.001,.9995),al?.95:.70)),al?.85:.78)+.10*(1-v);
  for(let r=0;r<2;r++)for(let i=0;i<3;i++){const ic=r===1;const d=cl(o*1.15-.15*(ic?1:0));
    const A=w?'#C9DB86':al?(ic?'#FFE08A':mix(c.color,c.center,.35)):mix(c.color,'#D83A74',.42),B=w?'#FFFFFF':al?c.color:mix(c.color,'#FFE9F0',.30);
    g.petal({len:al?1.0:1.16,wid:(ic?.335:.245)*(al?(ic?.72:1.12):1),r0:.03,y0:-.34,open:lerp(.03,al?.62:.55,d),curve:lerp(.05,al?.55:.62,d),tip:(al?.25:1.0)*d,tipP:2.4,cup:lerp(1.5,.62,d),fold:-.10*d,ruf:al?.015:.045*d,rf:4.5,
      yaw:i*2*PI/3+r*PI/3+PI/6,seed:i+r*3,prof:pr(),nu:16,nv:34,mat:{a:A,b:B,vein:.55,spot:al?(ic?2:0):(w?0:1),trans:.6,gloss:.22}},M);
    if(!al)g.petal({len:.72,wid:.028,r0:.035,y0:-.325,open:lerp(.03,.55,d),curve:lerp(.03,.40,d),tip:.45*d,tipP:2.4,yaw:i*2*PI/3+r*PI/3+PI/6,seed:i,prof:oval(.6,.5),mat:{a:w?'#BFD27A':mix(c.color,'#C2185B',.5),b:w?'#F3F7DC':c.color,vein:0,trans:.4},nu:4,nv:14},M)}
  for(let i=0;i<6;i++){const a=i*PI/3+.2,e=lerp(.06,al?.20:.36,o),y=lerp(.2,al?.34:.52,o);const p1=[e*Math.cos(a),y,e*Math.sin(a)];
    g.tube([[.02*Math.cos(a),-.32,.02*Math.sin(a)],[e*.45*Math.cos(a),y*.45,e*.45*Math.sin(a)],p1],.0115,{a:w?'#D8E6A6':mix(c.color,'#DDEBB0',.6)},M,6,12);
    if(o>.25)g.ball([0,0,0],.036*ss(.25,.6,o)*(al?.8:1),{a:al?'#8C7A55':'#9A4A1C',b:al?'#6E6040':'#B9652A',fuzz:.5},mul(M,alongM(p1,[Math.cos(a+1.4),.25,Math.sin(a+1.4)])),7,6,2.3)}
  g.tube([[0,-.32,0],[.03,.2,.02],[.07,lerp(.3,al?.4:.66,o),.03]],.016,{a:'#C9DC8E'},M,7,12);g.ball([.07,lerp(.3,al?.4:.66,o),.03],.036,{a:w?'#8A9A5A':'#A8456B'},M,8,6,.7)}

/* ---------- ORKİDE ---------- */
function orkide(g,M,o,c){const w=beyaz(c.color),B=c.color,A=w?'#EBD6EE':mix(c.color,c.center,.4),L=mix(c.center,'#8E1F8A',.35);
  const m={a:A,b:B,vein:.55,trans:.62,gloss:.14};
  const P=(ang,len,wid,z,pr,cup,d,mt)=>{ // yüz düzleminde açılan yaprak: eksen +Y yüzün normali
    g.petal({len,wid,r0:.05,y0:z,open:lerp(.12,1.46,d),curve:lerp(.2,.10,d),tip:.22*d,cup:lerp(1.6,cup,d),yaw:ang,seed:ang*3,ruf:.02,rf:3,prof:pr,mat:mt||m,nu:16,nv:22},M)};
  const sep=oval(.72,.72),pet=v=>Math.pow(Math.sin(PI*Math.pow(cl(v,.001,.9995),.70)),.52)*lerp(.55,1,ss(0,.35,v));
  const Y=-PI/2; // yüzün "yukarı" yönü -Z
  P(Y,.90,.27,-.05,sep,.5,o);P(Y+2.25,.86,.26,-.05,sep,.5,o);P(Y-2.25,.86,.26,-.05,sep,.5,o);
  P(Y+1.28,.95,.50,.0,pet,.45,o);P(Y-1.28,.95,.50,.0,pet,.45,o);
  const lm={a:'#F2C230',b:L,vein:.9,trans:.45,gloss:.25,spot:0},d=o;
  for(const s of[-1,1])g.petal({len:.40,wid:.17,r0:.04,y0:.05,open:lerp(.05,.62,d),curve:-.7,cup:1.2,yaw:Y+PI+s*1.05,seed:s+4,prof:oval(.8,.6),mat:{...lm,a:mix(L,'#FFFFFF',.35)},nu:10,nv:14},M);
  g.petal({len:.56,wid:.17,r0:.05,y0:.05,open:lerp(.05,1.12,d),curve:.5,tip:.5*d,cup:1.1,yaw:Y+PI,seed:9,prof:v=>Math.pow(Math.sin(PI*Math.pow(cl(v,.001,.999),.8)),.7)*lerp(.6,1.1,v),mat:lm,nu:10,nv:18},M);
  for(const s of[-1,1])g.tube([[0,.10,.42],[s*.05,.16,.50],[s*.10,.24,.47]].map(p=>p.map(x=>x*d)),v=>.013*(1-v*.8),{a:L},M,5,8);
  g.ball([0,.10,-.01],.075,{a:'#FFFFFF',b:mix(c.center,'#FFFFFF',.35)},M,10,8,1.5);g.ball([0,.09,.09],.05,{a:'#F6C945',b:'#E39A1F'},M,8,6)}

/* ---------- KARANFİL ---------- */
function karanfil(g,M,o,c){const n=58,rag=(sd)=>u=>1-.10*u*u-.055*Math.abs(Math.sin(u*13+sd))-.03*Math.sin(u*3+sd*3);
  for(let i=0;i<n;i++){const q=i/(n-1),d=o*ss(-.25,.6,q*.5+o*.5);const j=rnd(i+3);
    g.petal({len:lerp(.62,.93,Math.pow(q,.7))*(.94+.12*j),wid:lerp(.26,.46,q),r0:.02,y0:-.40,open:lerp(.03,lerp(.10,.72,q),d),curve:lerp(0,lerp(.25,.95,q),d)+(j-.5)*.3*d,tip:lerp(0,lerp(.25,.55,q),d),tipP:3,cup:lerp(2.2,1.0,d),yaw:i*GA,seed:i,
      prof:v=>lerp(.10,1,Math.pow(ss(.12,.98,v),1.05)),edge:rag(i),ruf:lerp(.03,.068,d),rufP:3,rf:5.5+2*j,nu:40,nv:20,
      mat:{a:mix(c.center,'#5E1520',beyaz(c.color)?0:.12),b:mix(c.color,c.center,.38*(1-q)*rnd(i+20)),vein:.45,trans:.55,gloss:.06}},M)}
  // boru çanak
  g.grid(18,10,(u,v)=>{const a=u*PI,r=lerp(.09,.185,ss(0,.8,v))+(v>.85?.02:0),y=-.70+.60*v+(v>.95?.05*Math.cos(a*5):0);return[r*Math.cos(a),y,r*Math.sin(a)]},{...YESK,vein:.6},M)}

/* ---------- ORTANCA ---------- */
function ortanca(g,M,o,c){const n=128;g.ball([0,-.05,0],lerp(.40,.69,ss(0,.8,o)),{a:mix(c.center,'#4D6B45',.45),b:mix(c.center,'#4D6B45',.6)},M,18,14);
  for(let i=0;i<n;i++){const y=1-(i+.5)/n*1.78,r=Math.sqrt(Math.max(0,1-y*y)),a=i*GA,D=[r*Math.cos(a),y,r*Math.sin(a)];
    const d=cl(o*1.5-.5*rnd(i+5)-.12*(1-y)*.5),R=lerp(.44,.80,ss(0,.8,o))*(1+.075*(rnd(i)-.5)*2),s=.232*lerp(.52,1,d)*(.9+.2*rnd(i+9)),N=alongM(D.map((x,k)=>x*R-(k===1?.05:0)),[D[0]+(rnd(i+1)-.5)*.35,D[1]+(rnd(i+2)-.5)*.35,D[2]+(rnd(i+3)-.5)*.35],s,rnd(i+7)*6);
    const col=mix(mix(c.color,c.center,rnd(i+30)),/7FA6D3/i.test(c.center)?'#8E8FD6':'#C96FA0',.38*rnd(i+61)),t=mix(col,'#FFFFFF',.30*rnd(i+12));
    for(let k=0;k<4;k++)g.petal({len:.98,wid:.50,r0:.03,y0:0,open:lerp(.35,1.14,d),curve:lerp(-.6,.34,d),tip:.3*d,cup:.6,yaw:k*PI/2,seed:i+k*.3,ruf:.03,prof:v=>Math.pow(Math.sin(PI*Math.pow(cl(v,.001,.999),.72)),.62),mat:{a:mix(col,mix(c.center,'#FFFFFF',.35),.5),b:t,vein:.55,trans:.6,gloss:.1},nu:8,nv:10},mul(M,N));
    g.ball([0,.08,0],.12,{a:mix(c.center,'#F5F0D0',.55)},mul(M,N),6,5)}}

/* ---------- PAMUK ---------- */
function koza(g,M,o,sd){const d=o;
  for(let i=0;i<5;i++){const a=i*2*PI/5+.4;g.petal({len:.62,wid:.20,r0:.03,y0:-.36,open:lerp(.25,1.05,d),curve:lerp(-.9,.05,d),tip:.5*d,cup:1.0,yaw:a+PI/5,seed:i+sd,prof:v=>Math.pow(1-v,.65)*(.75+.7*v)+.01,mat:{a:'#6B4A2E',b:'#A9794A',vein:1.1,trans:.12,gloss:.2},nu:7,nv:12},M)}
  if(d>.02)for(let i=0;i<5;i++){const a=i*2*PI/5+.4,e=ss(0,1,d),r=.225*e;g.ball([Math.cos(a)*r,-.03+.05*e,Math.sin(a)*r],lerp(.05,.285,e),{a:'#F6F1E8',b:'#FFFFFF',fuzz:.62,trans:.75,gloss:0},M,30,24,1.08,(x,y,z)=>{const k=sd*3+i*5;return 1+.055*Math.sin(x*7+k)*Math.sin(y*6+k*2)+.04*Math.sin(z*11+k)*Math.sin(x*13+y*9)+.018*Math.sin(x*27+k)*Math.sin(z*25)*Math.sin(y*23)})}
  if(d>.02)g.ball([0,.13*d,0],.20*ss(0,1,d),{a:'#F6F1E8',b:'#FFFFFF',fuzz:.62,trans:.75,gloss:0},M,26,20,1,(x,y,z)=>1+.06*Math.sin(x*8+sd)*Math.sin(y*7)+.04*Math.sin(z*13))}

/* ---------- LAVANTA başağı: M tabanı, +Y yönünde ---------- */
function basak(g,M,o,c,sd,H=1.25){const rows=12;g.tube([[0,-.15,0],[.01,H*.5,0],[0,H,0]],.013,{a:'#7C9A6C'},M,6,10);
  for(let j=0;j<rows;j++){const q=j/(rows-1),y=.04+(H-.05)*Math.pow(q,.93)+(j<2?-.06*(2-j):0),n=q>.92?3:6,d=cl(o*1.7-.7*q);
    for(let i=0;i<n;i++){const a=i*2*PI/n+j*.45+rnd(i+j*7+sd)*.3,e=lerp(.55,1.12,rnd(i*3+j+sd)*.4+.3),s=lerp(.062,.042,q)*lerp(.6,1.1,d)*(1+.25*rnd(i+j*3))*lerp(.3,1,cl(H/1.0));
      const m=alongM([Math.cos(a)*.035,y,Math.sin(a)*.035],[Math.cos(a)*Math.sin(e+.25),Math.cos(e+.25),Math.sin(a)*Math.sin(e+.25)],s);
      g.ball([0,.9,0],.62,{a:mix(c.center,'#5E4A86',.55),b:mix(c.center,c.color,.35),vein:.3,fuzz:.25,trans:.3},mul(M,m),7,6,1.75);
      if(d>.35){const t=ss(.35,1,d);for(let k=0;k<4;k++)g.petal({len:.80*t,wid:.34*t,r0:.12,y0:1.75,open:lerp(.2,1.0,t),curve:.5,cup:.5,yaw:k*PI/2,seed:k,prof:oval(.7,.55),mat:{a:mix(c.center,'#6B4FB0',.35),b:mix(c.color,c.center,rnd(i+k)*.5),vein:.2,trans:.6},nu:4,nv:5},mul(M,m))}}}}

/* ---------- YAPRAK ve SAP ---------- */
const yaprakP=v=>Math.pow(Math.sin(PI*Math.pow(cl(v,.001,.999),.72)),.95);
function yaprak(g,p,yaw,d,k={}){if(d<.02)return;g.petal({len:(k.len||.8)*lerp(.25,1,d),wid:(k.wid||.2)*lerp(.25,1,d),open:lerp(.12,k.open||.85,d),curve:lerp(0,k.curve??.65,d),tip:k.tip??.2,cup:lerp(2.2,k.cup||.75,d),fold:.12,ruf:k.ruf??.02,rf:4,yaw,seed:yaw,prof:k.prof||yaprakP,nu:12,nv:26,mat:k.mat||{...YES}},mat4(p))}
const sapEg=(tip,taban=-2.15,kav=.12)=>[[.05,taban,0],[kav,lerp(taban,tip[1],.45),-.04],[kav*.5,lerp(taban,tip[1],.8),-.03],[tip[0],tip[1],tip[2]]];

/* ---------- TÜR AYARLARI ---------- */
// eg: başın kameraya eğimi, s: baş ölçeği, alt: baş merkezinin altındaki sap payı
export const TUR={
  rose:{f:gul,eg:.60,s:1.22,dy:.60,hs:1.30,heg:.84}, peony:{f:sakayik,eg:.62,s:1.24,dy:.52,hs:1.30,heg:.86},
  tulip:{f:lale,eg:.20,s:1.12,dy:.42,hs:1.12,heg:.42}, daisy:{f:papatya,eg:1.02,s:1.08,dy:.0,hs:1.16,heg:1.12},
  gerbera:{f:gerbera,eg:1.05,s:1.06,dy:0,hs:1.14,heg:1.14}, sun:{f:aycicegi,eg:1.08,s:1.0,dy:0,hs:1.08,heg:1.14},
  lily:{f:zambak,eg:.98,s:1.02,dy:.1,hs:1.06,heg:1.12}, orchid:{f:orkide,eg:1.25,s:1.06,dy:0,hs:1.12,heg:1.25},
  carn:{f:karanfil,eg:.60,s:1.12,dy:.30,hs:1.26,heg:.86}, ball:{f:ortanca,eg:.35,s:1.04,dy:0,hs:1.14,heg:.55}};
export function sahne(c0,t,bas){const w=beyaz(c0.color)&&/^#f+$/i.test(c0.color);const c=w?{...c0,color:'#FDFBF7'}:c0;const r=sahne0(c,t,bas);if(w)r.view.exp=c.shape==='cotton'?.49:.495;return r}
function sahne0(c,t,bas){
  if(EK[c.shape])return EK[c.shape](new G,c,t,c.shape,bas);
  const g=new G,T0=TUR[c.shape],ys=T0?.yap||c.shape,al=/alstro/i.test(c.id||'')||/alstro/i.test(c.name||'');
  const ac=ss(.40,1,t),buy=ss(.02,.62,t);
  if(c.shape==='leaf')return okaliptus(g,c,t,bas); if(c.shape==='lavender')return lavanta(g,c,t,bas); if(c.shape==='cotton')return pamuk(g,c,t,bas);
  if(al)return alstro(g,c,t,bas);
  if(bas){const s=T0.hs*lerp(.16,1,buy)*lerp(.86,1,ac);const M=mul(mat4([0,0,0],T0.heg,.25,0,s),mat4([0,-T0.dy,0]));
    T0.f(g,M,ac,c);return{g,view:{at:[0,0,0],half:1.24,el:.20}}}
  const uz=ss(0,.58,t),tip=[lerp(.05,0,uz),lerp(-1.72,-.02,uz),0],s=T0.s*lerp(.10,1,buy)*lerp(.84,1,ac);
  const eg=T0.eg*ss(.25,.85,t),M=mul(mat4(tip,eg,.25,0,s),mat4([0,-T0.dy,0]));
  T0.f(g,M,ac,c);
  const b=new T.Vector3(0,T0.by??(c.shape==='tulip'?-.5:c.shape==='lily'?-.33:-.06),0).applyMatrix4(M),tb=-2.1;
  const kal={sun:.06,gerbera:.045,tulip:.05,ball:.055,peony:.05,rose:.046}[c.shape]||T0.kal||.038;
  const eks=new T.Vector3(0,-1,0).transformDirection(M),yy=lerp(.12,.42,uz);
  const pts=[[.05,tb,0],[.10,lerp(tb,b.y,.42),-.06],[b.x+eks.x*yy+.03,b.y+eks.y*yy,b.z+eks.z*yy],[b.x,b.y,b.z]];
  const eğ=g.tube(pts,v=>kal*lerp(1.12,.95,v)*lerp(.45,1,uz),SAP,null,10,26);
  const nk=v=>{const p=eğ.getPoint(v);return[p.x,p.y,p.z]},ly=(a,z)=>ss(a,a+.42,t)*z;
  if(T0.yf)T0.yf(g,nk,ly,tb,c);else if(ys==='yok'){}
  else if(ys==='tulip'){for(const[y,l,o,x]of[[.35,1.75,.42,.10],[2.75,1.55,.50,.16],[1.5,1.2,.7,.12]])yaprak(g,[0,tb,0],y,ly(.06,1),{len:l,wid:.19,open:.10+o*.5,curve:.55,cup:1.3,ruf:.03,prof:v=>Math.pow(Math.sin(PI*Math.pow(cl(v,.03,.999),.62)),.8),mat:{a:'#4E7F56',b:'#86AE7C',vein:.7,trans:.45,gloss:.3}})}
  else if(ys==='gerbera'||ys==='daisy'){for(const[v,y,l]of[[.12,.45,.85],[.2,2.7,.8],[.36,.0,.5]])yaprak(g,nk(v),y,ly(.08+v*.4,1),{len:l,wid:.17,open:.75,curve:.7,ruf:.05,prof:v=>yaprakP(v)*(1+.22*Math.sin(v*26))})}
  else if(ys==='sun'){for(const[v,y]of[[.30,.35],[.42,2.85]])yaprak(g,nk(v),y,ly(.12+v*.3,1),{len:.95,wid:.36,open:.95,curve:.75,cup:.6,ruf:.04})}
  else if(ys==='lily'){for(const[v,y,l]of[[.18,.3,.85],[.30,2.75,.85],[.44,.1,.7],[.56,3.0,.62]])yaprak(g,nk(v),y,ly(.08+v*.4,1),{len:l,wid:.10,open:.72,curve:.85})}
  else if(ys==='orchid'){for(const[y,l]of[[.35,1.15],[2.8,1.1],[1.5,.7]])yaprak(g,[0,tb+.1,0],y,ly(.06,1),{len:l,wid:.24,open:.7,curve:1.0,cup:.8,mat:{a:'#3C6B38',b:'#6FA05A',vein:.35,trans:.3,gloss:.6}});
    for(const[x,y,z,s]of[[.62,-.72,.0,.12],[.72,-1.0,.0,.095]]){const k=ss(.3,.8,t);if(k>.05){const p=[x*k,y,z];g.tube([nk(.62-(y<-.8?.12:0)),[x*.5*k,y-.05,z],p],.018,SAP,null,6,10);g.ball(p,s*k,{a:'#CFE0B0',b:mix(c.color,'#E8D5EE',.4)},null,12,10,1.25)}}}
  else if(ys==='carn'){for(const[v,y,l]of[[.22,.4,.75],[.23,3.5,.75],[.48,.0,.6],[.49,3.1,.6]])yaprak(g,nk(v),y,ly(.1+v*.4,1),{len:l,wid:.045,open:.5,curve:1.1,cup:1.2,mat:{a:'#5D8A6A',b:'#93B596',vein:.4,trans:.4,gloss:.25}})}
  else if(ys==='ball'){for(const[v,y,l]of[[.36,.35,.98],[.38,2.8,.98],[.40,1.55,.7]])yaprak(g,nk(v),y,ly(.1+v*.3,1),{len:l,wid:.33,open:.95,curve:.6,ruf:.03,prof:v=>yaprakP(v)*(1+.03*Math.sin(v*60))})}
  else{ // gül, şakayık: üçlü bileşik yaprak
    for(const[v,y,l]of[[.26,.38,.74],[.42,2.78,.74],[.56,.1,.46]]){const d=ly(.1+v*.4,1),p=nk(v);if(d<.02)continue;const D=[Math.cos(y),.55,Math.sin(y)],e=.30*d*l/.74,q=[p[0]+D[0]*e,p[1]+D[1]*e,p[2]+D[2]*e];g.tube([p,q],.016,SAP,null,6,6);
      const pr=v=>yaprakP(v)*(1+(ys!=='peony'?.045*Math.sin(v*75):0));
      yaprak(g,q,y,d,{len:l,wid:l*.31,open:1.0,curve:.55,prof:pr});for(const s of[-1,1])yaprak(g,[lerp(p[0],q[0],.7),lerp(p[1],q[1],.7),lerp(p[2],q[2],.7)],y+s*1.15,d,{len:l*.68,wid:l*.21,open:1.05,curve:.5,prof:pr})}}
  return{g,view:{at:[0,-.42,0],half:1.52,el:.24}}}
function alstro(g,c,t,bas){const uz=bas?1:ss(0,.55,t),buy=ss(.05,.62,t),tb=-2.1;
  const B=[[0,.28,.25,.62,1,0],[-.62,-.10,.10,.60,.9,.10],[.64,-.12,.12,.60,.92,.06],[.10,-.52,.42,.56,.8,.16]];const kok=[.03,lerp(-1.75,bas?-1.0:-1.05,uz),-.05];
  if(!bas){const e=g.tube([[.05,tb,0],[.09,lerp(tb,kok[1],.5),-.04],kok],.042,SAP,null,9,18);
    for(const[v,y]of[[.3,.4],[.45,2.8],[.7,.1],[.85,3.2]]){const p=e.getPoint(v);yaprak(g,[p.x,p.y,p.z],y,ss(.08+v*.2,.5+v*.2,t),{len:.72,wid:.11,open:.8,curve:.8})}}
  for(const[x,y,z,s,ac0,ge]of B){const o=ss(.42+ge,1,t)*ac0,k=lerp(.08,1,buy),p=[kok[0]+(x-kok[0])*k,kok[1]+(y-kok[1])*k,kok[2]+(z-kok[2])*k];
    const M=mat4(p,.95-y*.35,.3+x,-x*.55,s*lerp(.25,1.08,buy)*(bas?1.14:1.0));const b=new T.Vector3(0,-.34,0).applyMatrix4(M);
    g.tube([kok,[lerp(kok[0],b.x,.6),lerp(kok[1],b.y,.45),lerp(kok[2],b.z,.7)-.04],[b.x,b.y,b.z]],.022,SAP,null,7,12);zambak(g,M,o,c,{al:1})}
  return{g,view:bas?{at:[0,-.08,0],half:1.24,el:.2}:{at:[0,-.42,0],half:1.52,el:.24}}}
function lavanta(g,c,t,bas){const n=bas?9:9,tb=bas?-1.25:-2.25;
  for(let i=0;i<n;i++){const a=(i-(n-1)/2)/((n-1)/2),gec=.10*rnd(i+3),u=ss(gec,.62+gec*.6,t),o=ss(.38+gec,1,t),yk=lerp(.12,1,u);
    const H=(bas?1.05:1.10)*(.9+.2*rnd(i+9))*lerp(.25,1,ss(.1,.75,t)),L=(bas?.72:1.45)*(1-.20*a*a)*yk*(.80+.32*rnd(i*5+1)),eg=a*(bas?.60:.43)*(1+.12*(rnd(i+20)-.5)),z=(i%2?.16:-.12);
    const p=[a*.05+Math.sin(eg)*L,tb+Math.cos(eg)*L,z*u];g.tube([[a*.05,tb,0],[a*.05+Math.sin(eg*.7)*L*.5,tb+Math.cos(eg)*L*.5,z*.4],p],.018,{a:'#7C9A6C',b:'#8FAE7C'},null,7,14);
    basak(g,alongM(p,[Math.sin(eg*1.15),Math.cos(eg*1.15),z*.25]),o,c,i*13,H)}
  if(!bas)for(let i=0;i<12;i++){const y=i*GA,d=ss(.05+.02*i,.45+.02*i,t);yaprak(g,[.03*Math.cos(y),tb+.05*(i%4),.03*Math.sin(y)],y,d,{len:.75,wid:.035,open:.42,curve:.5,mat:{a:'#6F8F6B',b:'#A3BC98',vein:.2,trans:.4,gloss:.15}})}
  return{g,view:bas?{at:[0,-.12,0],half:1.24,el:.12}:{at:[0,-.42,0],half:1.6,el:.14}}}
function okaliptus(g,c,t,bas){const tb=bas?-1.2:-2.3,dal=[[[.0,tb,0],[-.10,-.75,.05],[-.02,.15,0],[.14,bas?.95:.86,.05]],[[-.05,tb+.45,0],[-.35,-.5,.12],[-.66,.02,.15],[-.80,.52,.12]],[[-.03,tb+.65,0],[.30,-.45,.12],[.62,-.10,.15],[.86,.28,.1]]];
  dal.forEach((d,k)=>{const u=ss(.08*k,.72+.1*k,t);const f=d.map(p=>[lerp(d[0][0],p[0],u),lerp(lerp(tb,d[0][1],ss(.05,.4,t)),p[1],u),lerp(d[0][2],p[2],u)]);const e=g.tube(f,v=>.026*(1-.55*v),{a:'#8A6F5A',b:'#9DAE8E'},null,8,24);
    const n=k?7:11;for(let j=0;j<n;j++){const v=lerp(k?.28:.22,.97,j/(n-1)),p=e.getPoint(v),T1=e.getTangent(v),o=ss(.15+.5*v+.06*k,.55+.45*v,t);if(o<.02)continue;const s=lerp(.50,.20,Math.pow(v,1.2))*lerp(.25,1,o)*(k?.86:1);
      for(const q of[-1,1]){const M=mul(alongM([p.x,p.y,p.z],[T1.x*.8,T1.y,T1.z+.15],s,(j%2?1:-1)*.45+(rnd(j+k*5)-.5)*.5+(q>0?PI:0)),new T.Matrix4().makeRotationX((q>0?1:-1)*(-1.05+.5*(rnd(j*2+q+k)-.5))));
        g.petal({len:1.0,wid:.54,r0:.05,open:lerp(.15,1.15+.2*rnd(j),o),curve:.25,tip:.15,cup:.5,yaw:0,seed:j+k*9+q,prof:v=>Math.pow(Math.sin(PI*Math.pow(cl(v,.001,.9995),.86)),.55),ruf:.02,nu:12,nv:16,mat:{a:mix(c.center,'#6F9080',.45),b:mix(c.color,c.center,.1+.6*rnd(j*3+q+k)),vein:.55,trans:.4,gloss:.14}},M)}}
    const p=e.getPoint(1),T1=e.getTangent(1);for(let i=0;i<3;i++)g.petal({len:.17*lerp(.4,1,u),wid:.05,open:.3,curve:.2,cup:1.4,yaw:i*2.1,seed:i,prof:oval(.7,.7),mat:{a:'#A7B99A',b:'#C98F86',vein:.2},nu:5,nv:8},alongM([p.x,p.y,p.z],[T1.x,T1.y,T1.z]))});
  return{g,view:bas?{at:[0,-.05,0],half:1.24,el:.15}:{at:[0,-.45,0],half:1.52,el:.18}}}
function pamuk(g,c,t,bas){const tb=bas?-1.2:-2.05,u=ss(0,.58,t),D={a:'#6B4C33',b:'#8A6B4A',vein:.6};const B=[[-.56,.06,.10,.92],[.60,.16,.05,.90],[.02,.60,-.12,.96],[.05,-.42,.35,.90]].slice(0,4);
  const M0=[.02,lerp(tb+.2,-.75,u),0];g.tube([[.04,tb,0],[-.03,lerp(tb,M0[1],.5),.02],M0],.045,D,null,9,16);
  B.forEach(([x,y,z,s],i)=>{const p=[lerp(0,x,u),lerp(M0[1],y,u),z*u],o=ss(.42+.05*i,.96,t),k=s*lerp(.18,1,ss(.08,.62,t));const dir=[x*.7,.9,z+.35];const M=alongM(p,dir,k*(bas?1.02:1),i);const b=new T.Vector3(0,-.34,0).applyMatrix4(M);
    g.tube([M0,[lerp(M0[0],b.x,.65),lerp(M0[1],b.y,.45),lerp(M0[2],b.z,.6)],[b.x,b.y,b.z]],v=>.034*(1-.3*v),D,null,8,14);koza(g,M,o,i+1)});
  if(!bas)for(const[y,l]of[[.4,.62],[2.75,.62]])yaprak(g,[0,-1.25,0],y,ss(.12,.55,t),{len:l,wid:.17,open:.9,curve:.6,mat:{a:'#7A7B45',b:'#A8A266',vein:.9,trans:.35,gloss:.15}});
  return{g,view:bas?{at:[0,-.02,0],half:1.24,el:.22}:{at:[0,-.42,0],half:1.52,el:.24}}}

/* ---------- AMBALAJ: 1 birim = önizlemede 100 piksel, tam karşıdan ---------- */
const KG={at:[0,0,0],half:1.7,el:.0,onIsik:1,exp:.66},DUG=-.98;
function kagit(g,az,yar,ust,R1,mat,k={}){ // az: orta açı (0=öne bakan), yar: yarım açı, ust(u): üst kenar yüksekliği
  g.grid(64,44,(u,v)=>{const a=az+u*yar,q=v,Y=lerp(DUG,ust(u),q);const op=Math.pow(q,.82);
    let r=lerp(k.r0||.12,R1,op)+(k.kat||.022)*Math.sin(u*(k.f||9)+(k.s||0))*ss(.05,.6,q)+.012*Math.sin(u*23+(k.s||0)*3)*q;
    r+=(k.kiv||0)*Math.pow(q,7)+(k.dz||0);r-=.05*Math.pow(q,3)*Math.cos(u*PI*1.5+(k.s||0));
    return[Math.sin(a)*r,Y+.02*Math.sin(u*14+(k.s||0))*q*q,Math.cos(a)*r*.62]},{vein:0,trans:.42,gloss:.10,...mat})}
function etek(g,az,yar,mat,s){g.grid(40,16,(u,v)=>{const a=az+u*yar,r=lerp(.11,.40+.05*Math.sin(u*5+s),Math.pow(v,1.2))+.028*Math.sin(u*13+s)*v;return[Math.sin(a)*r,DUG-.02-v*(.50+.05*Math.cos(u*4+s)),Math.cos(a)*r*.7]},{vein:0,trans:.4,gloss:.1,...mat})}
function serit(g,c,w,yon,mat,n=60){g.grid(8,n,(u,v)=>{const p=c(v),W=w(v),d=yon(v);const k=.022*(1-u*u);return[p[0]+d[0]*u*W,p[1]+d[1]*u*W,p[2]+d[2]*u*W+k]},{vein:0,trans:.18,gloss:.85,...mat})}
// saten fiyonk. R: sarılan yerin yarıçapı, uz: uçların boyu, on: uçların öne gelmesi
function fiyonk(g,rb,R,uz,on=0){const kr=mix(rb,'#000000',.10),H=mix(rb,'#FFFFFF',.16),Y=DUG+.01,Z=R*.86+.05;
  const M={a:rb,b:H,vein:0,trans:.22,gloss:.75},UC={a:kr,b:rb,vein:0,trans:.22,gloss:.7};
  // boyna sarılan bant: ince kıvrımlı
  g.grid(64,20,(u,v)=>{const a=u*PI,r=R+.012+.010*Math.sin(v*PI*5+Math.sin(a)*1.5)+.010*Math.sin(v*PI);return[Math.sin(a)*r*1.12,DUG+.01+(v-.5)*.13+.018*Math.cos(a)*-1,Math.cos(a)*r*.86]},M);
  for(const s of[-1,1]){const eg=s<0?.30:.22,L=s<0?.60:.57,ca=Math.cos(eg),sa=Math.sin(eg);
    // halka: düğümden yukarı açılır, dışta yumuşakça döner, alttan geri gelir
    g.grid(22,96,(u,v)=>{const q=Math.sin(v*PI),x=L*Math.pow(q,.92),y=.155*Math.sin(v*2*PI)*Math.pow(q,.55),W=lerp(.045,.150,Math.pow(q,.75));
      const kv=(1-ss(.25,.85,q)),kiv=(.020*Math.sin(u*8+1)+.012*Math.sin(u*15+s))*kv+.010*Math.sin(u*5+v*9)*q;
      const X=x+u*W*-.34*Math.cos(v*PI),yy=y+u*W*.80+kiv*.6,z=.10*Math.cos(v*PI)*(.3+q)+u*W*-.55+kiv+.05*q;
      return[s*(X*ca-yy*sa),Y+X*sa+yy*ca,Z+z]},M);
    // uç: kıvrılarak sarkar, ucu çatal kesik
    const B=(s<0?.66:.58)*uz;g.grid(16,60,(u,v)=>{const t=v*(1-.13*(1-Math.abs(u))),W=lerp(.035,.088,ss(0,.35,t)),a=.55*Math.sin(t*5.2+(s<0?.2:1.1));
      const x=.02+.30*Math.pow(t,.9)+.045*Math.sin(t*6.5+(s<0?0:.8)),k=.012*Math.sin(u*7)*(1-ss(0,.5,t));
      return[s*(x+u*W*Math.cos(a)*.95),Y-.03-B*t+u*W*.30,Z+.02+on*t+.05*Math.sin(t*6+s)+u*W*Math.sin(a)+k]},UC)}
  // düğüm: dikey kıvrımlı küçük sarım
  g.ball([0,Y,Z+.06],.078,{a:rb,b:H,gloss:.75,trans:.15},null,40,24,1.12,(x,y,z)=>1+.045*Math.sin(x*11+y*2)*(1-y*y))}
function ambalaj(g,c,on){const w=c.color,rb=c.center,ac=mix(w,'#FFFFFF',.35),ko=mix(w,rb,.10);
  if(!on){ // arka kâğıtlar + içteki ince tül kâğıt
    const siv=(t,d)=>u=>t-d*Math.pow(Math.abs(u),1.5)+.05*Math.sin(u*11);
    kagit(g,PI-.62,.95,siv(.66,.36),1.20,{a:mix(ko,'#000000',.05),b:w},{s:1,f:7});
    kagit(g,PI+.62,.95,siv(.64,.36),1.22,{a:mix(ko,'#000000',.05),b:w},{s:4,f:7,dz:-.02});
    kagit(g,PI-1.25,.62,siv(.70,.46),1.32,{a:ko,b:ac},{s:2,f:5,kiv:.10});kagit(g,PI+1.25,.62,siv(.70,.46),1.32,{a:ko,b:ac},{s:5,f:5,kiv:.10});
    kagit(g,PI,1.35,u=>.48+.05*Math.sin(u*17)+.03*Math.sin(u*31),1.02,{a:mix(w,'#FFFFFF',.55),b:mix(w,'#FFFFFF',.72),trans:.7},{s:3,f:15,kat:.03});
  }else{
    etek(g,-.9,1.5,{a:ko,b:w},1);etek(g,1.0,1.5,{a:ko,b:ac},3);
    kagit(g,-.88,1.02,u=>lerp(.12,-.42,ss(-1,1,u))+.03*Math.sin(u*9),.98,{a:ko,b:w},{s:2,f:6,kiv:.05});
    kagit(g,.80,1.10,u=>lerp(-.52,.12,ss(-1,1,u))+.03*Math.sin(u*8+1),1.01,{a:ko,b:ac},{s:6,f:6,kiv:.06,dz:.035});
    fiyonk(g,rb,.155,1,.34)}
  return{g,view:KG}}
/* ---------- ARA YEŞİLLİK (tabanı görüntünün alt ortasında) ---------- */
function dal(g,c,t,tur){const tb=-1.62;const e=g.tube([[0,tb,0],[.05,-.6,.03],[-.03,.3,0],[.04,1.14,.04]],v=>.030*(1-.6*v),tur==='_dal1'?SAP:{a:'#8A7A63',b:'#9DAE8E'},null,8,24);
  if(tur==='_dal1'){for(let j=0;j<19;j++){const v=lerp(.30,1,j/18),p=e.getPoint(v),T1=e.getTangent(v),s=j%2?1:-1;const M=mul(alongM([p.x,p.y,p.z],[T1.x,T1.y,T1.z],1,s>0?0:PI),new T.Matrix4().makeRotationX(s*(-1.0+.4*(rnd(j)-.5))));
      const l=lerp(.62,.36,v)*(.9+.2*rnd(j+3));if(j===18)g.petal({len:.42,wid:.10,open:.1,curve:.3,cup:.7,prof:yaprakP,mat:YES,nu:8,nv:16},alongM([p.x,p.y,p.z],[T1.x,T1.y,T1.z]));else
      g.petal({len:l,wid:l*.24,open:.85,curve:.45,cup:.7,fold:.12,seed:j,prof:yaprakP,nu:10,nv:20,mat:{...YES,a:mix('#497A3C','#5F9150',rnd(j)),b:mix('#7FAE5B','#9BC27A',rnd(j+9))}},M)}}
  else if(tur==='_dal2'){for(let j=0;j<13;j++){const v=lerp(.26,.98,j/12),p=e.getPoint(v),T1=e.getTangent(v),s=lerp(.44,.20,v);for(const q of[-1,1]){const M=mul(alongM([p.x,p.y,p.z],[T1.x,T1.y,T1.z],s,(rnd(j)-.5)*.6+(q>0?PI:0)),new T.Matrix4().makeRotationX((q>0?1:-1)*(-1.05+.5*(rnd(j*2+q)-.5))));
      g.petal({len:1,wid:.54,r0:.05,open:1.2,curve:.25,tip:.15,cup:.5,seed:j+q,prof:v=>Math.pow(Math.sin(PI*Math.pow(cl(v,.001,.9995),.86)),.55),nu:12,nv:16,mat:{a:'#7F9F90',b:mix('#C5D5CB','#93AF9F',rnd(j*3+q)),vein:.55,trans:.4,gloss:.14}},M)}}}
  else{for(let j=0;j<78;j++){const v=lerp(.38,1,rnd(j)),p=e.getPoint(v),a=j*GA,l=lerp(.75,.25,(v-.38)/.62)*(.35+.75*rnd(j+5)),q=[p.x+Math.cos(a)*l,p.y+.28+.35*l*rnd(j+7),p.z+Math.sin(a)*l*.6];
      g.tube([[p.x,p.y,p.z],[lerp(p.x,q[0],.5),lerp(p.y,q[1],.4),lerp(p.z,q[2],.5)],q],.0085,{a:'#8FAF7F'},null,5,7);
      const M=mat4(q,.95+(rnd(j)-.5)*.8,0,(rnd(j+2)-.5)*.9,.15*(.7+.6*rnd(j+4)));for(let r=0;r<2;r++)for(let k=0;k<6;k++)g.petal({len:.9-.25*r,wid:.34,open:1.25-.55*r,curve:.2,cup:.6,yaw:k*PI/3+r*.5,seed:k,prof:oval(.7,.6),mat:{a:'#EEF1E2',b:'#FFFFFF',vein:.1,trans:.6},nu:4,nv:5},M)}}
  return{g,view:{at:[0,0,0],half:1.7,el:.05,exp:tur==='_cipso'?.5:undefined}}}
export const EK={_kurdele:(g,c)=>{fiyonk(g,c.center,.29,.84);return{g,view:KG}},_arka:(g,c)=>ambalaj(g,c,0),_on:(g,c)=>ambalaj(g,c,1),_dal1:dal,_dal2:dal,_cipso:dal};

export {YES,YESK,SAP,GA,PI,oval,kasik,beyaz,canak,gobek,halka,yaprak,yaprakP,zambak,orkide,karanfil,papatya,sakayik,gul};
