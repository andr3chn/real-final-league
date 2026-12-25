# mix.py <id>: voice + groove + sound cues -> v/<id>/a.wav
import numpy as np,subprocess,sys,json
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
ID=sys.argv[1];sr=44100;J=json.load(open(f'v/{ID}/sfx.json'));M=J['mus'];D=J['dur'];N=int(D*sr);fx=np.zeros(N);mu=np.zeros(N);rg=np.random.default_rng(4)
tt=lambda d:np.arange(int(d*sr))/sr
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
def put(x,v,g=1,b=None):
    b=fx if b is None else b;i=int(v*sr)
    if i<0:x=x[-i:];i=0
    x=x[:max(0,N-i)];b[i:i+len(x)]+=x*g
def sweep(f0,f1,d,k=6):
    t=tt(d);f=f0*(f1/f0)**(t/d);return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-k*t/d)*np.minimum(1,t*300)
noise=lambda d:rg.standard_normal(int(d*sr))
nb=lambda d,a,b,k:bp(noise(d),a,b)*np.exp(-k*tt(d))
def bell(f,d=.7,k=6):return sum(np.sin(2*np.pi*f*r*tt(d))*np.exp(-q*k*tt(d))*g for r,q,g in[(1,1,1),(2.01,1.5,.4),(3.02,2.3,.2)])
def tone(f,d,h=(1,2,3,4),k=0):
    t=tt(d);return sum(np.sin(2*np.pi*f*n*t)/n**1.4 for n in h)*np.exp(-k*t)*np.minimum(1,np.minimum(t*200,(d-t)*60).clip(0))
def seq(*a): # (sound, start)
    n=max(int(s*sr)+len(x) for x,s in a);o=np.zeros(n)
    for x,s in a:i=int(s*sr);o[i:i+len(x)]+=x
    return o
thud=lambda f=95:sweep(f*1.8,f*.5,.35,6)+bp(noise(.35),80,900)*np.exp(-22*tt(.35))*.8
def boing():
    t=tt(.5);return np.sin(2*np.pi*np.cumsum(170+90*np.sin(2*np.pi*11*t)*np.exp(-4*t)+120*t)/sr)*np.exp(-6*t)
def buzz(f,d,m=0,md=0):
    t=tt(d);return np.tanh(3*np.sin(2*np.pi*np.cumsum(f+md*np.sin(2*np.pi*m*t))/sr))*np.minimum(1,np.minimum(t*80,(d-t)*30).clip(0))
def crowd(d,up=1):
    t=tt(d);return (bp(noise(d),500,2400)*(.7+.3*np.sin(2*np.pi*5*t+rg.random()*6))+bp(noise(d),250,900)*.6)*np.sin(np.pi*np.linspace(0,1,len(t)))**.6*up
def steel(ns,st=.13):return seq(*[(bell(440*2**((n-69)/12),.6,5)+.3*bell(440*2**((n-57)/12),.6,8),i*st) for i,n in enumerate(ns)])
def cricket():
    c=np.sin(2*np.pi*4300*tt(.035))*np.sin(np.pi*tt(.035)/.035);return seq(*[(c,k*.36+j*.055) for k in range(4) for j in range(3)])
LIB={ # name: (sound, base loudness)
'pop':(lambda o:sweep(o.get('f',420),o.get('f',420)*2.3,.11,4),.34),'ding':(lambda o:bell(o.get('f',1320)),.2),'dingding':(lambda o:seq((bell(1568,.5),0),(bell(1568,.6),.17)),.24),
'thud':(lambda o:thud(o.get('f',95)),.6),'boom':(lambda o:thud(62)*1.2+nb(.35,200,900,14),.95),'boing':(lambda o:boing(),.36),'whoosh':(lambda o:bp(noise(o.get('d',.4)),400,3200)*np.sin(np.pi*np.linspace(0,1,int(o.get('d',.4)*sr)))**2,.75),
'step':(lambda o:thud(o.get('f',130))*.5,.35),'steps':(lambda o:seq(*[(thud(125+15*(i%2))*.5,i*o.get('gap',.26)) for i in range(int(o.get('n',6)))]),.35),
'knock':(lambda o:seq(*[(thud(170)+nb(.35,300,1600,40),i*.17) for i in range(int(o.get('n',2)))]),.75),'bam':(lambda o:seq(*[(thud(95)+nb(.35,200,1800,26),i*.34) for i in range(int(o.get('n',3)))]),.95),
'creak':(lambda o:buzz(190,.45,23,30)*np.linspace(.4,1,int(.45*sr)),.08),'slam':(lambda o:thud(80)*1.2+nb(.35,700,3500,18),.85),'screech':(lambda o:(buzz(1150,.7,37,60)*.25+bp(noise(.7),1500,4500)*.6)*np.exp(-2.6*tt(.7)),.5),
'engine':(lambda o:buzz(66,o.get('d',1.4))*np.linspace(.2,1,int(o.get('d',1.4)*sr)),.17),'idle':(lambda o:buzz(48,o.get('d',2),9,5)*(.7+.3*np.sin(2*np.pi*9*tt(o.get('d',2)))),.12),'horn':(lambda o:tone(392,.32)+tone(494,.32),.16),'hornhorn':(lambda o:seq((tone(392,.18)+tone(494,.18),0),(tone(392,.42)+tone(494,.42),.26)),.16),
'reverse':(lambda o:tone(1180,.32,(1,3)),.17),'bingbong':(lambda o:seq((bell(784,1.1,3),0),(bell(622,1.3,3),.42)),.3),'whistle':(lambda o:buzz(2350,.45,24,120)*.6+bp(noise(.45),2000,3200)*.3,.16),'plane':(lambda o:bp(noise(o.get('d',2.2)),120,900)*np.sin(np.pi*np.linspace(0,1,int(o.get('d',2.2)*sr)))**1.5,.75),
'phone':(lambda o:seq(*[(seq((buzz(155,.2)*.5,0),(tone(1400,.09),0)),i*.3) for i in range(2)]),.2),'ring':(lambda o:seq(*[(tone(1318,.06)+tone(1568,.06),i*.075) for i in range(12)]),.12),'cash':(lambda o:seq((nb(.1,2000,8000,40),0),(bell(1760,.7),.08),(bell(2217,.7),.13)),.24),
'bonk':(lambda o:sum(np.sin(2*np.pi*f*tt(.4))*np.exp(-k*tt(.4))*g for f,k,g in[(410,13,1),(1130,22,.5),(205,9,.7)]),.5),'crunch':(lambda o:seq(*[(nb(.09,500,4500,45),i*.055) for i in range(5)]),.5),'splat':(lambda o:nb(.3,150,1200,14)+sweep(300,80,.3,5)*.5,.6),'scratch':(lambda o:bp(noise(.32),900,5200)*np.abs(np.sin(2*np.pi*7*tt(.32))),.38),'stamp':(lambda o:thud(150)+nb(.35,400,2500,50),.75),'paper':(lambda o:bp(noise(.3),2500,9000)*np.sin(np.pi*np.linspace(0,1,int(.3*sr)))*rg.random(int(.3*sr)),.35),
'cheer':(lambda o:crowd(o.get('d',1.8)),.4),'gasp':(lambda o:bp(noise(.5),900,3500)*np.linspace(0,1,int(.5*sr))**2,.4),'aww':(lambda o:sum(tone(f*(1),1,k=1.2) for f in(220,277,330))*np.linspace(1,.6,sr),.06),'sad':(lambda o:seq((buzz(294,.3),0),(buzz(277,.3),.32),(buzz(262,.3),.64),(buzz(247,.95,6,7)*np.exp(-1.2*tt(.95)),.96)),.09),
'tada':(lambda o:seq((tone(392,.14)+tone(494,.14)+tone(587,.14),0),(tone(523,.8,k=2)+tone(659,.8,k=2)+tone(784,.8,k=2),.17)),.12),'slide':(lambda o:sweep(o.get('a',900),o.get('b',250),o.get('d',.7),1.6),.13),'slideup':(lambda o:sweep(300,1100,.6,1.6),.12),
'tick':(lambda o:seq(*[(nb(.05,2500 if i%2 else 1800,7000,90),i*.5) for i in range(int(o.get('n',4)))]),.45),'cricket':(lambda o:cricket(),.06),'steel':(lambda o:steel(o.get('n',[76,79,84,79,76,72,74,79]),o.get('st',.13)),.13),'wedding':(lambda o:steel([72,72,77,76,77,72,72,79,77,79],.16),.13),
'zap':(lambda o:buzz(300,.7,18,220)*np.linspace(.3,1,int(.7*sr)),.11),'drop':(lambda o:sweep(700,70,.6,2),.25),'sting':(lambda o:sum(tone(f,1.4,k=2.2) for f in(110,131,156,220)),.13),'riser':(lambda o:sweep(200,900,o.get('d',1),.6)*np.linspace(0,1,int(o.get('d',1)*sr))**2,.12),'sparkle':(lambda o:seq(*[(bell(f,.4,8),i*.06) for i,f in enumerate((1568,1976,2349,2637,3136))]),.1),'yawn':(lambda o:sweep(330,180,.8,1.4)*(1+.2*np.sin(2*np.pi*5*tt(.8))),.1),'sniff':(lambda o:seq((nb(.12,1200,4000,18),0),(nb(.16,1200,4000,14),.2)),.4),'water':(lambda o:bp(noise(.8),1200,6000)*(.6+.4*np.abs(np.sin(2*np.pi*6*tt(.8)))),.22),'siren':(lambda o:tone(1,1)*0+np.sin(2*np.pi*np.cumsum(700+250*np.sign(np.sin(2*np.pi*2*tt(1))))/sr)*np.minimum(1,(1-tt(1))*8),.07),'click':(lambda o:nb(.05,1500,8000,110),.6),'zip':(lambda o:bp(noise(.35),1500,7000)*np.linspace(.3,1,int(.35*sr))*(np.sin(2*np.pi*60*tt(.35))>0),.25)}
if '--list' in sys.argv:
    for k,(f,b) in LIB.items():f({})
    print(' '.join(LIB));sys.exit()
for n,t,g,o in J['sfx']:
    if n not in LIB:print('UNKNOWN SOUND',n);sys.exit(1)
    f,b=LIB[n];x=f(o);x=x/max(1e-9,np.abs(x).max());put(x,t,b*g)
# groove: plucked bass, off-beat chops, light kit
bpm=M['bpm'];b=60/bpm;mid=lambda n:440*2**((n-69+M['key'])/12)
def pluck(n,d,k):
    t=tt(d);f=mid(n);return sum(np.sin(2*np.pi*f*h*t)/h**1.4 for h in(1,2,3,4))*np.exp(-k*t)*np.minimum(1,t*400)
PR={'minor':[(40,[64,67,71]),(40,[64,67,71]),(45,[64,69,72]),(47,[63,66,71])],'major':[(41,[65,69,72]),(46,[65,70,74]),(48,[64,67,72]),(48,[64,67,70])],'sneaky':[(40,[64,67,71]),(39,[63,66,71]),(38,[62,66,69]),(47,[63,66,71])]}[M['feel']]
inn=lambda L,t:any(a<=t<z for a,z in L);n=0;v=0;end=J.get('end',D)-.4
while v<end:
    r,ch=PR[(n//8)%4];s=n%8
    if not inn(M['stop'],v):
        q=inn(M['hush'],v);g=.35 if q else 1
        if s in(0,3,5,6):put(pluck(r+(7 if s==5 else 12 if s==6 else 0),.45,7),v,.26*g,mu)
        if not q:
            if s%2:[put(pluck(c,.16,22),v,.055,mu) for c in ch]
            if s==4:put(sweep(130,45,.18,5),v,.55,mu);put(nb(.12,900,6000,32),v,.2,mu)
            put(nb(.04,6000,12000,90),v,.12,mu)
    n+=1;v+=b/2
raw=subprocess.run(['ffmpeg','-v','error','-i',f'v/{ID}/voice.wav','-af','highpass=f=70,loudnorm=I=-16:TP=-2','-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True).stdout
PAD=.3;vo=np.zeros(N);x=np.frombuffer(raw,np.float32).astype(float);x/=np.abs(x).max();put(x,PAD,.9,vo)
env=sosfilt(butter(1,6,fs=sr,output='sos'),np.abs(vo));env=np.clip(env/np.percentile(env,90),0,1)
bed=mu*.6*(1-.5*env)+fx*.6*(1-.35*env);m=np.tanh((vo+bed)*1.05)*.98;k=int(.35*sr);m[-k:]*=np.linspace(1,0,k)
wavfile.write(f'v/{ID}/a.wav',sr,(np.clip(m,-1,1)*32000).astype(np.int16))
sp=env>.35;print('voice above everything else by',round(20*np.log10(np.sqrt((vo[sp]**2).mean())/np.sqrt((bed[sp]**2).mean())),1),'dB')
