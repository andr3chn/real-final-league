import numpy as np,subprocess
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
sr=44100;J=__import__('json').load(open('time.json'));D=J['d'];WO,WN=zip(*J['w']);fw=lambda v:np.interp(v,WO,WN);bw=lambda n:np.interp(n,WN,WO);N=int(D*sr);fx=np.zeros(N);mu=np.zeros(N);rg=np.random.default_rng(4)
tt=lambda d:np.arange(int(d*sr))/sr
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
def put(x,v,g=1,bus=None,raw=0):
    b=fx if bus is None else bus;i=int(((fw(v) if bus is None and not raw else v)+.12)*sr)
    if i<0:x=x[-i:];i=0
    x=x[:max(0,N-i)];b[i:i+len(x)]+=x*g
def sweep(f0,f1,d,k=6):
    t=tt(d);f=f0*(f1/f0)**(t/d);return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-k*t/d)*np.minimum(1,t*300)
pop=lambda f=420:sweep(f,f*2.3,.11,4)
boing=lambda:(lambda t:np.sin(2*np.pi*np.cumsum(170+90*np.sin(2*np.pi*11*t)*np.exp(-4*t)+120*t)/sr)*np.exp(-6*t))(tt(.5))
noise=lambda d:rg.standard_normal(int(d*sr))
whoosh=lambda d=.4:bp(noise(d),400,3200)*np.sin(np.pi*np.linspace(0,1,int(d*sr)))**2
thud=lambda f=95:sweep(f*1.8,f*.5,.35,6)+bp(noise(.35),80,900)*np.exp(-22*tt(.35))*.8
def screech():
    t=tt(.75);f=1250-350*t+40*np.sin(2*np.pi*37*t);return (np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/sr))*.25+bp(noise(.75),1500,4500)*.6)*np.minimum(1,t*20)*np.exp(-2.6*t)
def bonk():
    t=tt(.4);return sum(np.sin(2*np.pi*f*t)*np.exp(-k*t)*g for f,k,g in[(410,13,1),(1130,22,.5),(205,9,.7)])
pluck_=lambda n,d,k:sum(np.sin(2*np.pi*440*2**((n-69)/12)*h*tt(d))/h**1.4 for h in(1,2,3,4))*np.exp(-k*tt(d))*np.minimum(1,tt(d)*400)
ding=lambda f=1320:sum(np.sin(2*np.pi*f*r*tt(.7))*np.exp(-k*tt(.7))*g for r,k,g in[(1,6,1),(2.01,9,.4),(3.02,14,.2)])
for i in range(4):put(pop(380+i*70),2.64+i*.22,.35);put(pop(420+i*70),8.36+i*.12,.28)
put(ding(),1.75,.16)
t=tt(1.3);eng=np.tanh(3*np.sin(2*np.pi*np.cumsum(62+30*t)/sr))*np.linspace(.1,1,len(t))**2;put(eng,4.6,.2);put(screech(),5.55,.5);put(thud(),6.0,.6);put(boing(),6.35,.4)
for i in range(3):put(boing(),10.45+i*.2,.24)
put(whoosh(.5),12.95,.8);put(bp(noise(.12),1500,7000)*np.exp(-30*tt(.12)),13.5,.4)
t=tt(.35);put(np.tanh(4*np.sin(2*np.pi*np.cumsum(190+160*t+30*np.sin(2*np.pi*23*t))/sr))*np.sin(np.pi*t/.35),13.72,.09)
for i in range(4):
    for k in range(5):put(thud(120)*.5,14.0+i*.42+k*.24,.22)
for i in range(46):
    a=15.9+i*.115+.95+5.15;(put(thud(130),a,.1,raw=1),put(ding([1047,1319,1568][i%3]),a,.03,raw=1)) if i%3!=2 else put(thud(170),a,.1,raw=1)
put(whoosh(.35),21.2,.4);put(thud(300),21.72,.45);put(bonk(),21.72,.13);put(bonk(),22.12,.5);put(ding(990),22.76,.16)
put(sweep(520,110,.8,2.2),24.24,.28)
cr=np.zeros(int(3.2*sr))
for k in range(9):
    for j in range(3):
        c=np.sin(2*np.pi*4300*tt(.035))*np.sin(np.pi*tt(.035)/.035);i=int((k*.36+j*.055)*sr);cr[i:i+len(c)]+=c
put(cr,25.2,.05);put(cr,28.0,.05);put(cr[:int(1.5*sr)],29.6,.07)
for k in range(7):put(sweep(900,700,.05,5),25.7+k*.26,.12)
put(whoosh(.3),28.5,.7);put(thud(80)*1.2+bp(noise(.35),700,3500)*np.exp(-18*tt(.35)),28.62,.8)
for k in range(7):put(thud(130),29.1+k*.2,.25)
put(thud(75),31.1,.8);put(ding(1568),31.12,.25);put(thud(65),31.45,.9);put(sweep(300,90,.9,2),31.5,.35)
put(np.sum([np.pad(pluck_(m,1.7,2.2),(0,0)) for m in(40,52,64,68,71)],0),31.45,.16);put(bp(noise(.12),300,900)*np.exp(-28*tt(.12)),31.45,.9);put(bp(noise(.12),300,900)*np.exp(-28*tt(.12)),31.1,.7)
put(sweep(420,1500,.85,.6),21.42,.05,raw=1)
for k,(a,b) in enumerate([(697,1209),(770,1336),(697,1336)]):put((np.sin(2*np.pi*a*tt(.09))+np.sin(2*np.pi*b*tt(.09)))*np.hanning(len(tt(.09)))**.3,14.1+k*.14,.07,raw=1)
put(np.sin(2*np.pi*440*tt(.35))*np.sin(2*np.pi*480*tt(.35))*np.hanning(len(tt(.35)))**.3,14.52,.05,raw=1)
put(sweep(330,220,.7,1.5),29.0,.12,raw=1)
for k in range(11):put(bp(noise(.06),200,1400)*np.exp(-50*tt(.06)),39.85+k*.16,.7,raw=1)
put(ding(1760),43.6,.1,raw=1)
for a in(44.3,44.7,45.0):put(thud(110),a,.3,raw=1)
# pocket-sized groove: plucked bass, off-beat chops, light kit
bpm=104;b=60/bpm;mid=lambda n:440*2**((n-69)/12)
def pluck(n,d,k):
    t=tt(d);f=mid(n);return sum(np.sin(2*np.pi*f*h*t)/h**1.4 for h in(1,2,3,4))*np.exp(-k*t)*np.minimum(1,t*400)
prog=[(40,[64,67,71]),(40,[64,67,71]),(45,[64,69,72]),(47,[63,66,71])]
n=0;v=0
while v<fw(30.9):
    bar=n//8;r,ch=prog[bar%4];s=n%8;o=bw(v);quiet=25.1<o<28.55 or 29.95<o;gray=19.95<o<25.1;g=.35 if quiet else .75 if gray else 1
    if not(28.45<o<28.62):
        if s in(0,3,5,6):put(pluck(r+(7 if s==5 else 12 if s==6 else 0),.45,7),v,.26*g,mu)
        if not quiet:
            if s%2:[put(pluck(c-(1 if gray and c in(64,67) else 0),.16,22),v,.055,mu) for c in ch]
            if s==4:put(sweep(130,45,.18,5),v,.55*g,mu)
            if s==4:put(bp(noise(.12),900,6000)*np.exp(-32*tt(.12)),v,.2*g,mu)
            put(bp(noise(.04),6000,12000)*np.exp(-90*tt(.04)),v,.12*g,mu)
    n+=1;v+=b/2
raw=subprocess.run(['ffmpeg','-v','error','-i','v2.wav','-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True).stdout
vo=np.zeros(N);x=np.frombuffer(raw,np.float32).astype(float);x=x/np.abs(x).max();put(x,0,.9,vo)
env=sosfilt(butter(1,6,fs=sr,output='sos'),np.abs(vo));env=np.clip(env/np.percentile(env,90),0,1)
mix=vo+mu*.62*(1-.5*env)+fx*.62*(1-.3*env);mix=np.tanh(mix*1.05)*.98;mix[-int(.5*sr):]*=np.linspace(1,0,int(.5*sr))
wavfile.write('a.wav',sr,(np.clip(mix,-1,1)*32000).astype(np.int16));print(np.abs(mix).max(),[round(float(np.sqrt((z**2).mean())),3) for z in(vo,mu,fx)])
