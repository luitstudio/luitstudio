import { writeFile } from 'node:fs/promises';
const target = await (await fetch('http://127.0.0.1:9229/json/new?about:blank',{method:'PUT'})).json();
const socket = new WebSocket(target.webSocketDebuggerUrl); await new Promise(r=>socket.addEventListener('open',r,{once:true}));
let id=0; const pending=new Map(); socket.addEventListener('message',e=>{const m=JSON.parse(e.data); if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}});
async function call(method,params={}){const n=++id; socket.send(JSON.stringify({id:n,method,params})); const result=await new Promise(r=>pending.set(n,r)); if(result.error)throw new Error(JSON.stringify(result.error)); return result.result;}
await call('Page.enable'); await call('Runtime.enable');
for(const slug of ['web-development','ui-ux-design','ai-automation']) for(const width of [360,390,430,768,1440]) {
  await call('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<768});
  await call('Page.navigate',{url:`http://localhost:3107/services/${slug}`});
  await new Promise(r=>setTimeout(r,1800));
  const v=await call('Runtime.evaluate',{expression:`JSON.stringify({url:location.href,title:document.title,viewport:innerWidth,scroll:document.documentElement.scrollWidth,body:document.body.scrollWidth,offenders:[...document.querySelectorAll('body *')].filter(e=>{let r=e.getBoundingClientRect();return r.width && (r.right>innerWidth+1||r.left < -1) && getComputedStyle(e).position!=='fixed'}).slice(0,8).map(e=>({tag:e.tagName,cls:String(e.className).slice(0,150),rect:[e.getBoundingClientRect().left,e.getBoundingClientRect().right]}))})`,returnByValue:true});
  const info=JSON.parse(v.result.value); console.log(slug,width,JSON.stringify(info));
  if(info.url.includes(slug)&&info.title.includes('Luit Studio')) {const image=await call('Page.captureScreenshot',{format:'png'}); await writeFile(`phase2-verified-${slug}-${width}.png`,Buffer.from(image.data,'base64'));}
}
socket.close();
