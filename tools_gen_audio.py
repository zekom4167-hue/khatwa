import json,hashlib,subprocess,sys,os,wave,re
from piper import PiperVoice
try:
    from piper import SynthesisConfig
except Exception: SynthesisConfig=None
texts=json.load(open('/tmp/texts.json'))
out='docs/audio';os.makedirs(out,exist_ok=True)
mp=json.load(open('docs/data/audiomap.json')) if os.path.exists('docs/data/audiomap.json') else {}
v=PiperVoice.load(os.path.expanduser('~/voices/l.onnx'))
def h(t): return hashlib.md5(t.encode()).hexdigest()[:10]
n=0
for t in texts:
    k=h(t)
    for pre,ls in (('n',1.0),('s',1.45)):
        f=f'{out}/{pre}_{k}.mp3'
        if os.path.exists(f): continue
        w=f'/tmp/a_{pre}.wav'
        with wave.open(w,'wb') as wf:
            v.synthesize_wav(t,wf,syn_config=SynthesisConfig(length_scale=ls,noise_scale=0.5,noise_w_scale=0.6)) if SynthesisConfig else v.synthesize_wav(t,wf)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-ac','1','-ar','22050','-b:a','40k',f],check=True)
        n+=1
    mp[t]=k
json.dump(mp,open('docs/data/audiomap.json','w'),ensure_ascii=False)
open('docs/data/audiomap.js','w').write('window.AUDIO='+json.dumps(mp,ensure_ascii=False)+';')
print('generated',n,'total texts',len(mp))
