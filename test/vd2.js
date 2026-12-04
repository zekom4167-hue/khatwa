const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8167);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8167/index.html#/');await new Promise(r=>setTimeout(r,2500));
console.log(await pg.evaluate(()=>{var o=[];window.DATA.forEach(l=>l.lessons.forEach(x=>{if(['nzVjElgPR9c','a1-11','a2-12','b1-12','b2-12','c1-11','c2-9'].indexOf(x.id)>=0)o.push(x.id+':'+JSON.stringify(x.vid)+':'+(x.vid||[]).map(i=>!!window.VIDEOS[i]).join('/'))}));return o.join('\n')}));
console.log(errs);await b.close();process.exit()})();
