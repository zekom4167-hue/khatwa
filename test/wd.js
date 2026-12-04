const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8161);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8161/index.html#/');await new Promise(r=>setTimeout(r,3000));
console.log('WOTD:',await pg.evaluate(()=>{var c=[].filter.call(document.querySelectorAll('.card'),x=>x.innerText.indexOf('كلمة اليوم')>=0)[0];return c?c.innerText.replace(/\n/g,' | '):'MISSING'}));
await pg.screenshot({path:'/downloads/wotd.png'});console.log('ERRS:',errs);await b.close();process.exit()})();
