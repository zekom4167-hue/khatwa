const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8163);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8163/index.html#/standards');await new Promise(r=>setTimeout(r,3000));
const t=await pg.evaluate(()=>document.body.innerText);console.log('HAS:',['أطلب الطعام','أصف أعراضي','أميّز الأسلوب'].map(x=>t.indexOf(x)>=0).join(','));
console.log('ERRS:',errs);await b.close();process.exit()})();
