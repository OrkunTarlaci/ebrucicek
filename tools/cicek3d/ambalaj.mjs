// Buket kâğıtları, kurdeleler ve cam vazo: node tools/cicek3d/ambalaj.mjs  (sonra: node tools/cicek3d/uret.mjs liste && npm run build)
import {ac} from './cek.mjs';import fs from 'node:fs';import path from 'node:path';
const D=path.join(import.meta.dirname,'../../assets/cicek3d'),yaz=(ad,b)=>{fs.writeFileSync(path.join(D,ad+'.webp'),Buffer.from(b,'base64'));console.log(ad)};
const R={pembe:['#F3DCDA','#D6879A'],yesil:['#C9D5C2','#7FA48A'],lavanta:['#DCD5EE','#9B85CA'],seftali:['#F1C7AC','#DD9268'],krem:['#FDFBF7','#C9A57F']};
const b=await ac();try{for(const k in R){const[color,center]=R[k];for(const[ad,s]of[['kagit-'+k+'-on','_on'],['kurdele-'+k,'_kurdele']])yaz(ad,await b.ev(`pafta(${JSON.stringify([[{shape:s,color,center,id:s},1,false]])},1,900,220,null,.86)`))}
  for(const k of['arka','on'])yaz('vazo-'+k,await b.ev(`vazoCiz('${k}')`))}finally{await b.kapat()}
