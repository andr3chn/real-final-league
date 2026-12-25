# cues.py: word timings + voice -> v/<id>/time.js (lines, captions, lip movement)
import json,re,subprocess,numpy as np,os,sys
from scripts import S
PAD=.3;AL=json.load(open('v/al.json'))
def chunks(ws):
    out=[];cur=[]
    for w in ws:
        n=sum(len(x[0])+1 for x in cur)+len(w[0])
        if cur and (n>17 or re.search(r'[.!?,:]["”]?$',cur[-1][0]) and n>9 or re.search(r'[.!?]["”]?$',cur[-1][0])):out.append(cur);cur=[]
        cur.append(w)
    if cur:out.append(cur)
    i=1
    while i<len(out): # no lonely tiny words, unless they are a sentence
        a,b=out[i-1],out[i]
        if len(b)==1 and len(b[0][0])<8 and sum(len(x[0])+1 for x in a+b)<22 and not re.search(r'[.!?]["”]?$',a[-1][0]):out[i-1]=a+b;out.pop(i)
        else:i+=1
    return out
for ID in (sys.argv[1:] or S):
    A=AL[ID]['w'];k=0;lines=[]
    for ln in S[ID].split('\n'):
        ws=[]
        for tok in ln.split():
            parts=re.sub(r"[^a-z'-]",'',tok.lower().replace('a.d','ay-dee')).strip('-').split('-');parts=[p for p in parts if p.strip("'")]
            if not parts:continue
            a=A[k];assert a[0]==parts[0],(ID,tok,a);z=A[k+len(parts)-1];k+=len(parts);ws.append([tok,round(a[1]+PAD,2),round(z[2]+PAD,2)])
        lines.append(ws)
    assert k==len(A),(ID,k,len(A))
    cues=[];q=0
    fl=[(c) for ws in lines for c in chunks(ws)]
    for i,c in enumerate(fl):
        t=[]
        for tok,_,_ in c:
            hot=re.search(r"[A-Z]{2}|^\W*[A-Z]\.D",tok);s=tok
            for ch in'"':
                if ch in s:
                    s=s.replace('"','“',1) if s.startswith('"') else s
                    s=s.replace('"','”')
            t.append(('*' if hot else '')+(s.upper() if hot else s).replace('...','…'))
        e=c[-1][2]+.25;nx=fl[i+1][0][1] if i+1<len(fl) else 1e9;cues.append([c[0][1],' '.join(t),round(nx if nx-e<.45 else e+.15,2)])
    raw=subprocess.run(['ffmpeg','-v','error','-i',f'v/{ID}/voice.wav','-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout
    x=np.abs(np.frombuffer(raw,np.float32));x=np.concatenate([np.zeros(int(PAD*16000)),x]);n=16000/30;e=np.array([x[int(i*n):int((i+1)*n)].mean() for i in range(int(len(x)/n))]);e=np.clip(e/np.percentile(e,92),0,1)**.8
    end=lines[-1][-1][2]
    T={'id':ID,'lines':[{'a':w[0][1],'b':w[-1][2],'w':w} for w in lines],'cues':cues,'env':[round(float(v),2) for v in e],'end':round(end,2),'dur':round(end+1.6,2)}
    open(f'v/{ID}/time.js','w').write('const TIME='+json.dumps(T,ensure_ascii=False)+';')
    open(f'v/{ID}/lines.txt','w').write('\n'.join(f'{i:2d}  {w[0][1]:6.2f}-{w[-1][2]:6.2f}  '+' '.join(x[0] for x in w) for i,w in enumerate(lines))+f'\n\nvoice ends {end:.2f}\n\ncaptions:\n'+'\n'.join(f'{c[0]:6.2f} {c[1]}' for c in cues)+'\n')
    print(ID,round(end,1),max(len(c[1]) for c in cues))
