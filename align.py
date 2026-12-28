# align.py <id> <voice.wav> "<spoken words>" : when is each word said? Runs in the Higgsfield sandbox (needs a machine that can download the torchaudio model).
# setup there (XL, in the background): unset PYTHONPATH; python3 -m venv /tmp/ve; /tmp/ve/bin/pip install torch==2.5.1 torchaudio==2.5.1 --index-url https://download.pytorch.org/whl/cpu; /tmp/ve/bin/pip install numpy soundfile; export TORCH_HOME=/home/user/th
import sys,re,json,subprocess,torch,torchaudio,numpy as np
ID,wav,text=sys.argv[1:4];B=torchaudio.pipelines.MMS_FA;M=B.get_model();T=B.get_tokenizer();A=B.get_aligner()
raw=subprocess.run(['ffmpeg','-v','error','-i',wav,'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout
x=torch.from_numpy(np.frombuffer(raw,np.float32).copy())[None]
W=[] # must split exactly like cues.py
for tok in text.split():W+=[p for p in re.sub(r"[^a-z'-]",'',tok.lower().replace('a.d','ay-dee')).strip('-').split('-') if p.strip("'")]
with torch.inference_mode():
    e,_=M(x);sp=A(e[0],T([w.replace('ñ','n') for w in W]))
r=x.shape[1]/e.shape[1]/16000
print('ALIGN '+json.dumps({ID:{'w':[[w,round(s[0].start*r,3),round(s[-1].end*r,3),round(float(np.mean([q.score for q in s])),2)] for w,s in zip(W,sp)]}}))
