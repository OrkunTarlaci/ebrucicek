// Önizleme: node dene.mjs <cikti.png> <sutun> <boyut> "sekil:renk:orta[:t[:bas]]" ...
import {ac} from './cek.mjs';import fs from 'node:fs';const [,,out,cols,sz,...L]=process.argv;const b=await ac();
const l=L.map(x=>{const[s,c,m,t,h]=x.split(':');return[{shape:s,color:'#'+c,center:'#'+m,id:s},t?+t:1,h==='1']});
try{const p=l.map(x=>`try{pafta(${JSON.stringify([x])},1,32,4,'#fff')}catch(e){console.log('${x[0].shape}',e.message)}`);void p;fs.writeFileSync(out,Buffer.from(await b.ev(`(async()=>{const ok=[];for(const x of ${JSON.stringify(l)}){try{kare(x[0],x[1],x[2],32,4);ok.push(x)}catch(e){console.log('HATA',x[0].shape,e.stack.slice(0,300))}}return pafta(ok,${cols},${sz},70,'#F4F1EA')})()`),'base64'))}finally{await b.kapat()}
