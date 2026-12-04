const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8151);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push('PE: '+e.message));pg.on('console',m=>errs.push(m.type()+': '+m.text()));
await pg.goto('http://localhost:8151/index.html#/level/a1');await new Promise(r=>setTimeout(r,4000));
console.log('BODY:',(await pg.evaluate(()=>document.body.innerText)).slice(0,300).replace(/\n/g,' | '));
console.log('HAS:',await pg.evaluate(()=>!!document.querySelector('a[href="#/vocab/a1"]')));
console.log('LINKS:',await pg.evaluate(()=>[].map.call(document.querySelectorAll('a'),a=>a.getAttribute('href')).slice(0,15).join(',')));
console.log('ERRS:',errs.slice(0,8));
await b.close();process.exit()})();
