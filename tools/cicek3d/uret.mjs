// Panelde ve sitede bulunan bütün çiçeklerin 3D karelerini assets/cicek3d/ içine üretir, listeleri günceller.
// node tools/cicek3d/uret.mjs           -> yalnızca eksik ya da rengi değişmiş olanlar (yarıda kesilirse kaldığı yerden devam eder)
// node tools/cicek3d/uret.mjs liste     -> görsel üretmeden yalnızca listeleri yazar
// SURE=saniye: bu süreden sonra yeni çiçeğe başlamaz
import {ac,F} from './cek.mjs';import fs from 'node:fs';import path from 'node:path';import {createHash} from 'node:crypto';import {LISTE,TURLER,SEKIL_ADLARI} from './liste.mjs';
const K=path.join(import.meta.dirname,'../..'),D=path.join(K,'assets/cicek3d'),KAYIT=path.join(import.meta.dirname,'uretilen.json'),sade=process.argv[2]==='liste',bas0=Date.now(),SURE=+(process.env.SURE||1e6)*1000,norm=s=>s.toLocaleLowerCase('tr-TR').trim();
// paneldeki ilk hazır liste ve tür listesi
const adm=fs.readFileSync(path.join(K,'admin.html'),'utf8');
const dizi=ad=>{const i=adm.indexOf('var '+ad+' = ['),b=adm.indexOf('[',i),e=adm.indexOf('];',b);return new Function('G','P','L','D','X','Y','return '+adm.slice(b,e+1))('Güller','Şakayık & Karanfil','Lale & Lilyum','Papatya & Gerbera','Egzotik & Orkide','Dolgu & Yeşillik')};
const LIB=dizi('FLOWER_LIB'),SP=dizi('FLOWER_SPECIES');
const adlar=new Set(LIB.map(x=>norm(x[0]))),kim=new Set(LIB.map(x=>x[6])),yeni=LISTE.filter(x=>!adlar.has(norm(x[0]))&&!kim.has(x[6]));
const turAd=new Set(TURLER.map(x=>norm(x[0]))),lat=new Set(TURLER.map(x=>x[1])),eskiTur=SP.filter(x=>!turAd.has(norm(x[0]))&&!lat.has(x[1])),turler=[...TURLER,...eskiTur].sort((a,b)=>a[0].localeCompare(b[0],'tr'));
fs.writeFileSync(path.join(K,'assets/cicek-kutuphane.js'),`/* Yönetim panelindeki hazır çiçekler. Elle değiştirmeyin: tools/cicek3d/liste.mjs dosyasından üretilir. */\nwindow.CICEK_KUTUPHANE = {\n  sekiller: ${JSON.stringify(SEKIL_ADLARI)},\n  turler: [\n${turler.map(x=>'    '+JSON.stringify(x)).join(',\n')}\n  ],\n  liste: [\n${yeni.map(x=>'    '+JSON.stringify(x)).join(',\n')}\n  ]\n};\n`);
// istenen görseller: yeterince yakın renkler aynı görseli paylaşır
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),uz=(a,b)=>{const x=rgb(a),y=rgb(b);return Math.hypot(...x.map((v,i)=>v-y[i]))};
const is=[],ekle=(ad,s,c,m,ada,kesin)=>{c=c.toUpperCase();m=m.toUpperCase();if(is.some(x=>x.s===s&&(kesin?x.c===c&&x.m===m:uz(x.c,c)<14&&uz(x.m,m)<40)))return;is.push({ad:ad.replace(/^f_/,''),s,c,m,n:ada})};
F.forEach(f=>ekle(f.id,f.shape,f.color,f.center,f.name,1));LIB.forEach(x=>ekle(x[6],x[1],x[2],x[3],x[0]));yeni.forEach(x=>ekle(x[6],x[1],x[2],x[3],x[0]));eskiTur.forEach(x=>ekle('tur_'+norm(x[0]).normalize('NFD').replace(/[^a-z]+/g,'_'),x[2],x[3],x[4],x[0]));
{const g={};for(const x of is){if(g[x.ad])x.ad+='_'+(++g[x.ad]);else g[x.ad]=1}}
const kay=fs.existsSync(KAYIT)?JSON.parse(fs.readFileSync(KAYIT,'utf8')):{},anh=x=>[x.s,x.c,x.m].join('|');
const eksik=is.filter(x=>kay[x.ad]!==anh(x)||!fs.existsSync(path.join(D,x.ad+'-son.webp')));console.log('görsel',is.length,'eksik',eksik.length);
let dal=null,sek=null;
{const N=sade?1:Math.min(+(process.env.N||3),Math.max(1,eksik.length)),kuyruk=sade?[]:eksik.slice();
 await Promise.all(Array.from({length:N},async(_,w)=>{const b=await ac();try{if(!w){[dal,sek]=await b.ev('[DALLI,SEKILLER]')}
  for(let x;(x=kuyruk.shift());){if(Date.now()-bas0>SURE)break;const f={id:'f_'+x.ad,name:x.n,shape:x.s,color:x.c,center:x.m},L=(n,k)=>Array.from({length:n},(_,i)=>[f,i/(n-1),k]);
   for(const[ek,l,k,sz,n,q]of[['',L(40,false),8,224,64,.60],['-bas',L(24,true),6,208,56,.60],['-son',[[f,1,true]],1,320,200,.84]])fs.writeFileSync(path.join(D,x.ad+ek+'.webp'),Buffer.from(await b.ev(`pafta(${JSON.stringify(l)},${k},${sz},${n},null,${q})`),'base64'));
   kay[x.ad]=anh(x);fs.writeFileSync(KAYIT,JSON.stringify(kay,null,0).replace(/","/g,'",\n"'))}}finally{await b.kapat()}}))}
// site listesi: tür -> "ANA ORTA ad,..."
const m={};let var_=0;for(const x of is)if(kay[x.ad]===anh(x)&&fs.existsSync(path.join(D,x.ad+'-son.webp'))){var_++;(m[x.s]=m[x.s]||[]).push(x.c.slice(1)+' '+x.m.slice(1)+' '+x.ad)}
for(const k in m)m[k]=m[k].join(',');
const h=createHash('sha1');for(const x of fs.readdirSync(D).filter(x=>x.endsWith('.webp')).sort()){h.update(x+fs.statSync(path.join(D,x)).size)}
const J=path.join(K,'assets/cicek3d.js'),s=fs.readFileSync(J,'utf8').replace(/var V = '.*?', M = \{.*?\}(, DAL = \[.*?\])?;/,()=>`var V = '${h.digest('hex').slice(0,8)}', M = ${JSON.stringify(m)}, DAL = ${JSON.stringify(dal)};`);
fs.writeFileSync(J,s);console.log('hazır',var_,'/',is.length,Math.round((Date.now()-bas0)/1000)+' sn. Şimdi: npm run build');
for(const x of is)if(!sek.includes(x.s))console.log('3D modeli yok:',x.s,x.n);
