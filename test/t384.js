const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join('../docs',q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':f.endsWith('.png')?'image/png':'text/html'});r.end(d)}})}).listen(8501);
const R=[];
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:844,deviceScaleFactor:2});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
const cl=await pg.target().createCDPSession();fs.mkdirSync('/tmp/dl384',{recursive:true});await cl.send('Page.setDownloadBehavior',{behavior:'allow',downloadPath:'/tmp/dl384'});
await pg.goto('http://localhost:8501/index.html');await new Promise(r=>setTimeout(r,700));
// seed: complete A1, srs with overdue/today/future
await pg.evaluate(()=>{const a1=window.DATA.find(l=>l.id==='A1');const S=JSON.parse(localStorage.getItem('khatwa.v1')||'{}');
 S.name='محمد ماجد';S.done=S.done||{};a1.lessons.forEach(l=>S.done[l.id]=1);
 S.srs=S.srs||{};const ws=a1.lessons.flatMap(l=>l.v.map(w=>w[0]));const d=Math.floor(Date.now()/864e5);
 ws.forEach((w,i)=>{S.srs[w]={box:i%6,due:d+(i%4===0?-2:i%4===1?0:i%4===2?1:5)}});
 localStorage.setItem('khatwa.v1',JSON.stringify(S))});
await pg.reload();await new Promise(r=>setTimeout(r,1000));
const homeTxt=await pg.evaluate(()=>document.getElementById('app').innerText);
R.push(['home overdue banner', /كلمة فات موعدها/.test(homeTxt)]);
R.push(['home quick review', /مراجعة سريعة/.test(homeTxt)]);
await pg.screenshot({path:'/tmp/t384-home.png'});
// review/5
await pg.goto('http://localhost:8501/index.html#/review/5');await new Promise(r=>setTimeout(r,900));
const r5=await pg.evaluate(()=>document.getElementById('app').innerText.slice(0,200));
R.push(['review/5 size', /جلسة من 5 سؤال/.test(r5)]);
R.push(['forecast card', /المراجعة الجاية ٧ أيام/.test(await pg.evaluate(()=>document.getElementById('app').innerText))]);
const bars=await pg.evaluate(()=>document.querySelectorAll('.fc .fcb').length);
R.push(['forecast 7 bars', bars===7]);
await pg.screenshot({path:'/tmp/t384-review.png'});
// answer questions; track prompts to detect repeat
const prompts=[];
for(let i=0;i<6;i++){
 const t=await pg.evaluate(()=>{const q=document.querySelector('.q');return q?q.textContent:''});
 prompts.push(t);
 await pg.evaluate(()=>{const o=document.querySelector('.opt');if(o){o.click();return}const inp=document.querySelector('#in');if(inp){inp.value='zzz';document.querySelector('#chk').click();return}const pool=document.querySelector('#pool');if(pool){document.querySelector('#chk').click()}});
 await new Promise(r=>setTimeout(r,250));
 await pg.evaluate(()=>{const n=document.getElementById('nq');if(n)n.click()});await new Promise(r=>setTimeout(r,250));
}
R.push(['retry repeats a question', new Set(prompts).size<prompts.length]);
const acc=await pg.evaluate(()=>{const S=JSON.parse(localStorage.getItem('khatwa.v1'));const t=new Date();const k=t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2);return S.acc&&S.acc[k]?S.acc[k]:null});
R.push(['accuracy logged', !!acc && acc.n>0]);
// review/all
await pg.goto('http://localhost:8501/index.html#/review/all');await new Promise(r=>setTimeout(r,900));
const rall=await pg.evaluate(()=>document.getElementById('app').innerText.slice(0,200));
R.push(['review/all size', /جلسة من \d+ سؤال/.test(rall) && !/جلسة من 15/.test(rall)]);
// lesson steps bar
await pg.goto('http://localhost:8501/index.html#/lesson/a1-2/vocab');await new Promise(r=>setTimeout(r,700));
await pg.goto('http://localhost:8501/index.html#/lesson/a1-2/grammar');await new Promise(r=>setTimeout(r,700));
const steps=await pg.evaluate(()=>{const S=JSON.parse(localStorage.getItem('khatwa.v1'));return S.steps&&S.steps['a1-2']?Object.keys(S.steps['a1-2']).length:0});
R.push(['lesson steps tracked', steps>=2]);
await pg.screenshot({path:'/tmp/t384-lesson.png'});
// level card mastered
await pg.goto('http://localhost:8501/index.html#/levels');await new Promise(r=>setTimeout(r,800));
R.push(['level mastered count', /متقنة/.test(await pg.evaluate(()=>document.getElementById('app').innerText))]);
// CSV export
await pg.goto('http://localhost:8501/index.html#/progress');await new Promise(r=>setTimeout(r,900));
await pg.click('#csv');await new Promise(r=>setTimeout(r,1500));
const csv=fs.existsSync('/tmp/dl384')?fs.readdirSync('/tmp/dl384'):[];
R.push(['csv downloaded', csv.some(f=>f.endsWith('.csv'))]);
let csvHead='';if(csv.length){csvHead=fs.readFileSync('/tmp/dl384/'+csv[0],'utf8').split('\n').slice(0,2).join(' | ')}
R.push(['csv content', /Word,Arabic,Level,Box,Due/.test(csvHead)]);
await pg.screenshot({path:'/tmp/t384-progress.png'});
// lesson quiz wrong words -> srs today
await pg.evaluate(()=>{const S=JSON.parse(localStorage.getItem('khatwa.v1'));delete S.done['a2-1'];delete S.steps['a2-1'];localStorage.setItem('khatwa.v1',JSON.stringify(S))});
await pg.goto('http://localhost:8501/index.html#/lesson/a2-1/quiz');await new Promise(r=>setTimeout(r,800));
await pg.click('#go');await new Promise(r=>setTimeout(r,600));
for(let i=0;i<12;i++){
 await pg.evaluate(()=>{const o=[...document.querySelectorAll('.opt')];if(o.length){o[o.length-1].click();return}const inp=document.querySelector('#in');if(inp){inp.value='zzz';document.querySelector('#chk').click();return}if(document.querySelector('#pool')){document.querySelector('#chk').click()}});
 await new Promise(r=>setTimeout(r,200));
 const nx=await pg.evaluate(()=>{const n=document.getElementById('nq');if(n){n.click();return true}return false});
 await new Promise(r=>setTimeout(r,250));
 if(!nx)break;
}
const afterQuiz=await pg.evaluate(()=>{const S=JSON.parse(localStorage.getItem('khatwa.v1'));const t=new Date();const k=Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5);
 const a2=window.DATA.find(l=>l.id==='A2');const ids=a2.lessons.find(l=>l.id==='a2-1').v.map(w=>w[0]);
 const todayDue=ids.filter(w=>S.srs[w]&&S.srs[w].due===k);return {n:todayDue.length,txt:document.getElementById('app').innerText.slice(0,400)}});
R.push(['lesson wrong words into review today', afterQuiz.n>0]);
await pg.screenshot({path:'/tmp/t384-quiz.png'});
console.log(R.map(r=>[r[0],r[1]?'PASS':'FAIL'].join(': ')).join('\n'));
console.log('errors',JSON.stringify(errs.slice(0,5)));
console.log('csvHead',csvHead);
await b.close();process.exit()})();
