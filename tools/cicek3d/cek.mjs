import os from 'node:os';import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {spawn} from 'node:child_process';
const D=import.meta.dirname,sl=t=>new Promise(r=>setTimeout(r,t));
export async function ac(){
 const sv=http.createServer((q,r)=>{const f=path.join(D,q.url==='/'?'index.html':decodeURIComponent(q.url.split('?')[0]).slice(1));if(!f.startsWith(D)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':f.endsWith('js')?'text/javascript; charset=utf-8':'text/html; charset=utf-8','cache-control':'no-store'});r.end(fs.readFileSync(f))});
 await new Promise(r=>sv.listen(0,'127.0.0.1',r));const u='http://127.0.0.1:'+sv.address().port+'/';const port=20000+Math.floor(Math.random()*20000);
 const c=spawn(process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--no-first-run','--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist','--remote-debugging-port='+port,'--user-data-dir='+os.tmpdir()+'/cicek3d-'+port,'about:blank'],{stdio:'ignore'});
 let t;for(let i=0;i<50&&!t;i++){await sl(200);try{t=(await(await fetch('http://127.0.0.1:'+port+'/json')).json()).find(x=>x.type==='page')}catch{}}
 const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const p={};ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.method==='Runtime.exceptionThrown')console.log('HATA',m.params.exceptionDetails.exception?.description);if(m.method==='Runtime.consoleAPICalled')console.log(m.params.args.map(a=>a.value).join(' ').slice(0,1500));if(p[m.id])p[m.id](m.result||m)};
 const s=(method,params={})=>new Promise(r=>{p[++n]=r;ws.send(JSON.stringify({id:n,method,params}))});await s('Runtime.enable');await s('Page.navigate',{url:u});
 const ev=async x=>{const r=await s('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description);return r.result.value};
 for(let i=0;i<40;i++){if(await ev('window.hazir'))break;await sl(150)}
 return{ev,kapat:async()=>{await s('Browser.close').catch(()=>{});c.kill();sv.close();await sl(500);try{fs.rmSync(os.tmpdir()+'/cicek3d-'+port,{recursive:true,force:true})}catch{}}}}
export const F=JSON.parse(fs.readFileSync(path.join(D,'../../urunler.json'),'utf8')).flowers;
