global.window={};const fs=require('fs');
for(const f of fs.readdirSync('docs/data'))if(/^(a1|a2|b1|b2|c1|alphabet|dialogues|extra\d*|verbs|pairs|reading\d*|more[12])\.js$/.test(f))try{require('./docs/data/'+f)}catch(e){console.error(f,e.message)}
try{require('./docs/data/idioms.js')
try{require('./docs/data/phrases.js')
try{require('./docs/data/fixes.js')
try{require('./docs/data/colloc.js')
try{require('./docs/data/nums.js')
try{require('./docs/data/tr.js')
try{require('./docs/data/fam.js')
try{require('./docs/data/adv.js');require('./docs/data/adv2.js');require('./docs/data/adv3.js')}catch(e){console.error('adv',e.message)}}catch(e){console.error('fam',e.message)}}catch(e){console.error('tr',e.message)}}catch(e){console.error('nums',e.message)}}catch(e){console.error('colloc',e.message)}}catch(e){console.error('fixes',e.message)}}catch(e){console.error('phrases',e.message)}}catch(e){console.error('idioms',e.message)}
try{require('./docs/data/c2.js');require('./docs/data/more3.js');require('./docs/data/more4.js');require('./docs/data/more5.js');require('./docs/data/more6.js');require('./docs/data/more7.js');require('./docs/data/more8.js');require('./docs/data/more9.js');require('./docs/data/more10.js');require('./docs/data/more11.js');require('./docs/data/more12.js');require('./docs/data/c2x.js');require('./docs/data/c2y.js');require('./docs/data/c2z.js');require('./docs/data/c2w.js');require('./docs/data/c2v.js');require('./docs/data/c1x.js')}catch(e){console.error('c2',e.message)}
const T=new Set();
for(const l of window.DATA||[])for(const x of l.lessons){x.v.forEach(w=>T.add(w[0]));x.g.ex.forEach(e=>T.add(e[0]));(x.dlg||[]).forEach(d=>T.add(d[1]));(x.read?[x.read.en]:[]).forEach(t=>T.add(t))}
for(const k in (window.DLG||{}))window.DLG[k].forEach(l=>T.add(l[1]));
for(const a of window.ALPHA||[]){T.add(a[1]);T.add(a[2]);T.add(a[1]+". "+a[0]+" for "+a[2]);T.add(a[1]+". "+a[2])}
for(const s of window.SOUNDS||[])s[2].split(",").forEach(w=>T.add(w.trim()));
for(const x of window.EXTRA_TEXTS||[])T.add(x);
// video-slide lines
for(const l of window.DATA||[])for(const x of l.lessons){T.add(x.en);}
for(const it of (window.IDIOMS||[])){T.add(it[2])}
for(const g of (window.PHRASES||[]))for(const it of g.items)T.add(it[0])
for(const it of (window.FIXES||[]))T.add(it.o[0])
for(const g of (window.COLLOC||[]))for(const it of g.items)T.add(it[2])
for(const it of (window.NUMS||[]))T.add(it[1])
for(const it of (window.TRANS||[]))T.add(it.o[0])
for(const it of (window.FAMS||[]))for(const f of it.f)T.add(f[0])
for(const d of (window.ADV||[]))for(const l of d.l)T.add(l[1])
T.add("Well done! See you in the next lesson.");T.add("Hello! This is how I sound.");
for(const r of window.READ||[])T.add(r[4]);
fs.writeFileSync('/tmp/texts.json',JSON.stringify([...T]));console.log(T.size);
