const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':'text/html'});r.end(d)}})}).listen(8150);
(async()=>{
 const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required'],headless:'new'});
 const pg=await b.newPage();await pg.setViewport({width:390,height:900});
 const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
 await pg.goto('http://localhost:8150/index.html#/level/A1');await new Promise(r=>setTimeout(r,3500));
 const card=await pg.evaluate(()=>{var a=document.querySelector('a[href="#/vocab/A1"]');return a?a.parentElement.innerText.slice(0,140):'MISSING'});
 console.log('LEVELCARD:',card.replace(/\n/g,' | '));
 await pg.screenshot({path:'/downloads/vocab-lvl.png'});
 await pg.evaluate(()=>{var a=document.querySelector('a[href="#/vocab/A1"]');a.click()});
 await new Promise(r=>setTimeout(r,1200));
 console.log('HEAD:',await pg.evaluate(()=>document.querySelector('h2').innerText));
 for(let i=0;i<26;i++){
  const st=await pg.evaluate(()=>{
   if(document.querySelector('#vagain'))return 'end';
   var opt=document.querySelectorAll('.opt');var inp=document.querySelector('#in');
   if(opt.length&&document.querySelector('.q')){opt[Math.floor(Math.random()*opt.length)].click();return 'mcq'}
   if(inp){inp.value='hello';document.querySelector('#chk').click();return 'type'}
   return 'wait'});
  if(st==='end')break;
  await new Promise(r=>setTimeout(r,350));
  await pg.evaluate(()=>{var b=document.querySelector('#nq');if(b)b.click()});
  await new Promise(r=>setTimeout(r,350));
 }
 await new Promise(r=>setTimeout(r,800));
 console.log('END:',(await pg.evaluate(()=>document.querySelector('#vq').innerText.slice(0,400))).replace(/\n/g,' | '));
 console.log('SAVED:',JSON.stringify(await pg.evaluate(()=>JSON.parse(localStorage.getItem('khatwa.v1')).vocab)));
 await pg.screenshot({path:'/downloads/vocab.png'});
 await pg.goto('http://localhost:8150/index.html#/level/A1');await new Promise(r=>setTimeout(r,2500));
 console.log('CARD2:',(await pg.evaluate(()=>{var a=document.querySelector('a[href="#/vocab/A1"]');return a.parentElement.innerText})).replace(/\n/g,' | '));
 await pg.goto('http://localhost:8150/index.html#/vocab/C2');await new Promise(r=>setTimeout(r,1500));
 console.log('C2HEAD:',await pg.evaluate(()=>document.querySelector('h2').innerText));
 console.log('ERRS:',errs);
 await b.close();process.exit()})();
