const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8231);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.goto('http://localhost:8231/index.html#/');await new Promise(r=>setTimeout(r,2500));
console.log(await pg.evaluate(()=>{var miss=[],n=0,no=[];window.DATA.forEach(l=>l.lessons.forEach(x=>{if(!(x.vid||[]).length)no.push(x.id);(x.vid||[]).forEach(i=>{n++;if(!window.VIDEOS[i])miss.push(x.id+':'+i)})}));return JSON.stringify({refs:n,missing:miss,novideo:no})}));
await pg.screenshot({path:'/downloads/vid4.png'});await b.close();process.exit()})();
