import re,json,glob,urllib.request,urllib.parse
ids=set()
for f in glob.glob('docs/data/*.js'):
    for m in re.finditer(r'vid:\[([^\]]*)\]',open(f).read()): ids|=set(re.findall(r'"([^"]+)"',m.group(1)))
old={}
try: old=json.loads(open('docs/data/videos.js').read()[len('window.VIDEOS='):-1])
except Exception: pass
out={};bad=[]
for i in sorted(ids):
    if i in old: out[i]=old[i];continue
    try:
        d=json.load(urllib.request.urlopen("https://www.youtube.com/oembed?format=json&url="+urllib.parse.quote("https://www.youtube.com/watch?v="+i),timeout=15));out[i]={"t":d["title"],"c":d["author_name"]}
    except Exception as e: bad.append((i,str(e)))
open('docs/data/videos.js','w').write("window.VIDEOS="+json.dumps(out,ensure_ascii=False)+";")
print(len(ids),len(out),bad)
