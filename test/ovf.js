const p=require('puppeteer-core');
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:844});
await pg.goto('https://zekom4167-hue.github.io/khatwa/',{waitUntil:'networkidle2'});await new Promise(r=>setTimeout(r,1200));
console.log('live388',JSON.stringify(await pg.evaluate(()=>({docW:document.documentElement.scrollWidth,winW:window.innerWidth,bodyW:document.body.scrollWidth}))));
console.log('wideEls',JSON.stringify(await pg.evaluate(()=>[...document.querySelectorAll('body *')].map(e=>{const r=e.getBoundingClientRect();return {t:e.tagName+(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.split(' ')[0]:''),w:Math.round(r.width),l:Math.round(r.left),r:Math.round(r.right)}}).filter(o=>o.w>window.innerWidth||o.l<0||o.r>window.innerWidth).slice(0,8))));
await b.close()})();
