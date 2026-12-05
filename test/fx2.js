const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8373);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8373/index.html#/fix');await new Promise(r=>setTimeout(r,2200));
for(let k=0;k<11;k++){
 const info=await pg.evaluate(()=>{const chip=document.querySelector('.chip');const el=document.querySelector('#fw');return {chip:chip?chip.innerText:'-',w:el?el.innerText:'-',n:document.querySelectorAll('#fo button').length}});
 console.log(k,JSON.stringify(info));
 if(!info.w||info.w==='-')break;
 if(k===0)await pg.screenshot({path:'/downloads/fix_q.png'});
 const r=await pg.evaluate((w)=>{const it=window.FIXES.find(x=>x.w===w);if(!it)return 'nofix';const bs=[].slice.call(document.querySelectorAll('#fo button'));const b=bs.find(x=>x.textContent===it.o[0]);if(!b)return 'nobtn:'+bs.map(x=>x.textContent).join('|');b.click();return 'ok'},info.w);
 console.log('  click',r);
 await new Promise(r=>setTimeout(r,2200));
}
await pg.screenshot({path:'/downloads/fix_end.png'});
console.log('FINAL:',await pg.evaluate(()=>document.querySelector('#app').innerText.replace(/\n+/g,' | ').slice(0,140)));
console.log('ERRS:',errs);await b.close();process.exit()})();
