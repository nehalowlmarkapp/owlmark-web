// Random play through the real app: node tools/random-play.cjs SEED SECONDS parent|kid|guest, with BASE=http://localhost:PORT (tools/local-server.mjs). Odd seed = computer, even = phone.
const { chromium } = require('playwright'); const B=process.env.BASE||'http://localhost:8822';
let seed=+process.argv[2]||1; const secs=+process.argv[3]||45, who=process.argv[4]||'parent', wide=seed%2; const st0=seed;
const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff}; const pick=a=>a[Math.floor(rnd()*a.length)];
(async()=>{const b=await chromium.launch(),bad=new Map(),trail=[];const note=(m)=>{if(!bad.has(m))bad.set(m,trail.slice(-6).join(' > '))};
const c=await b.newContext(wide?{viewport:{width:1280,height:800}}:{viewport:{width:390,height:780},hasTouch:true,isMobile:true});
await c.addInitScript(()=>{window.OWL_DEBUG=1;window.print=()=>{}});
if(who!=='guest')await c.addCookies([{name:'owl_sid',value:who==='kid'?'ksid':'psid',url:B}]);
const p=await c.newPage();p.on('pageerror',async e=>{console.log('STACK',String(e.stack).split('\n').slice(0,9).map(x=>x.trim().replace(/http:\S+app.js/,'')).join(' < '));try{console.log(await p.evaluate(()=>{const z=OWL_DEBUG().st;return JSON.stringify({...z,ans:0,tl:0,sig:0}).slice(0,700)+' ITEMS '+OWL_DEBUG().items.length+' BY '+Object.keys(OWL_DEBUG().byId).length}))}catch(x){}});p.on('pageerror',e=>note('ERR '+e.message.slice(0,160)+' @ '+((e.stack||'').split('\n')[1]||'').trim().slice(0,90)));
p.on('response',r=>{if(r.status()>=500&&!/voice|checkout/.test(r.url()))note('HTTP '+r.status()+' '+r.url())});p.on('dialog',d=>d.dismiss());
c.on('page',x=>{if(x!==p)x.close().catch(()=>{})});
const start=async()=>{await p.goto(B+'/'+(who==='guest'?'':'#family'));await p.waitForTimeout(700)};await start();
const end=Date.now()+secs*1000;let n=0,same=0,last='',seen=new Map();
while(Date.now()<end){n++;
 let r;try{r=await p.evaluate(([dead])=>{
  const vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>3&&r.height>3&&s.visibility!=='hidden'&&!e.disabled&&e.closest('[inert],[hidden]')==null&&(e.checkVisibility?e.checkVisibility():true)};
  const top=document.querySelector('dialog[open],.modal.on,[role=dialog]:not([hidden])');
  let root=top&&vis(top)?top:document;
  const all=[...root.querySelectorAll('button,a[href^="#"],select,input,label.opt,[role=button],textarea,.opt,.choice')].filter(vis);
  document.querySelectorAll('[data-mk]').forEach(e=>e.removeAttribute('data-mk'));
  const out=all.map((e,i)=>{e.setAttribute('data-mk',i);return{i,t:(e.tagName+' '+(e.id||'')+' '+(e.getAttribute('aria-label')||e.innerText||e.value||'').trim().replace(/\s+/g,' ').slice(0,38)),tag:e.tagName,type:e.type,o:e.tagName==='SELECT'?[...e.options].map(o=>o.value):null}});
  const over=document.documentElement.scrollWidth-innerWidth;
  const txt=document.body.innerText;const odd=(txt.match(/[^\n]{0,30}(\bundefined|\bNaN|\[object Object\]|<\/?(?:b|i|u|br|strong|em)>)[^\n]{0,30}/)||[])[0];
  return{out,over,odd,where:location.hash+'|'+(document.querySelector('h1,h2')||{}).innerText,len:txt.length,sig:txt.length+location.hash}},[0])}catch(e){await p.waitForTimeout(200);continue}
 if(r.over>2)note('OVERFLOW '+r.over+'px at '+r.where.slice(0,60));if(r.odd)note('ODD TEXT '+r.odd);
 let opts=r.out.filter(o=>!/delete|sign out|log out|remove|erase|cancel plan|checkout|manage billing/i.test(o.t));
 if(!opts.length||rnd()<0.012){await start();trail.push('RELOAD');continue}
 // prefer things not clicked before
 const w=o=>1/(1+(seen.get(o.t)||0)*2);let s=opts.reduce((a,o)=>a+w(o),0)*rnd(),o=opts[0];for(const x of opts){s-=w(x);if(s<=0){o=x;break}}
 seen.set(o.t,(seen.get(o.t)||0)+1);trail.push(o.t.slice(0,44));
 const L=p.locator(`[data-mk="${o.i}"]`).first();
 try{if(o.o)await L.selectOption(pick(o.o),{timeout:900});else if(o.tag==='TEXTAREA'||(o.tag==='INPUT'&&!/checkbox|radio|button|submit|range|date/.test(o.type)))await L.fill(o.type==='number'?'3':pick(['4','12','1/2','three apples','-3.5','zz']),{timeout:900});else await L.click({timeout:900})}
 catch(e){const m=e.message;if(/intercepts pointer events/.test(m)&&!/tpanel|type="radio"/.test(m)&&!/Line reader/i.test(o.t)){const by=(m.match(/<[^>]{0,90}>[^\n]{0,30} intercepts|<[^\n]{0,110}intercepts/)||[''])[0];note('COVERED '+o.t.slice(0,40)+' by '+by.slice(0,110))}}
 await p.waitForTimeout(40);
}
console.log(`## seed ${st0} ${who} ${wide?'computer':'phone'}: ${n} steps, ${seen.size} different controls`);for(const [m,t] of bad)console.log('- '+m+'\n     after: '+t.slice(0,230));await b.close();process.exit(0)})().catch(e=>{console.log('failed',e.message.slice(0,300));process.exit(1)});
